/**
 * Progress store — local-first.
 *
 * Every action is an immutable event. Events are kept in memory, persisted to
 * IndexedDB (localStorage as a fallback), and — when the optional Bun backend
 * is running — mirrored to its SQLite database. Because events are immutable
 * and uniquely identified, syncing in either direction is a set union.
 *
 *   static site (GitHub Pages)  → progress lives in this browser; export/import to move it
 *   `bun run dev` / `bun start` → the same, plus automatic two-way sync with the local server
 */
import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { computePlan, type Plan } from "../core/engine/plan";
import { reduce, type LearnerState } from "../core/engine/state";
import { uid } from "../core/rng";
import type { ProgressEvent, ProgressEventInput, ProgressExport } from "../core/types";
import { course } from "./course";

const DB_NAME = "tminus";
const STORE = "events";
const LS_KEY = "tminus.events.v1";

export type SyncMode = "local" | "server" | "offline";

export interface Snapshot {
  ready: boolean;
  state: LearnerState;
  /** Bumps on every change. */
  version: number;
  sync: { mode: SyncMode; pending: number; lastSync: number | null };
  eventCount: number;
}

// ───────────────────────────── persistence ─────────────────────────────

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      if (!req.result.objectStoreNames.contains(STORE)) req.result.createObjectStore(STORE, { keyPath: "id" });
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
    req.onblocked = () => reject(new Error("IndexedDB blocked"));
  });
}

interface Backend {
  load(): Promise<ProgressEvent[]>;
  put(events: ProgressEvent[]): Promise<void>;
  clear(): Promise<void>;
}

async function idbBackend(): Promise<Backend> {
  const db = await openDb();
  const tx = <T,>(mode: IDBTransactionMode, fn: (s: IDBObjectStore) => IDBRequest<T> | void) =>
    new Promise<T | undefined>((resolve, reject) => {
      const t = db.transaction(STORE, mode);
      const req = fn(t.objectStore(STORE));
      t.oncomplete = () => resolve(req ? req.result : undefined);
      t.onerror = () => reject(t.error);
      t.onabort = () => reject(t.error);
    });
  return {
    load: async () => ((await tx<ProgressEvent[]>("readonly", (s) => s.getAll())) ?? []) as ProgressEvent[],
    put: async (events) => {
      await tx("readwrite", (s) => {
        for (const e of events) s.put(e);
      });
    },
    clear: async () => {
      await tx("readwrite", (s) => s.clear());
    },
  };
}

function lsBackend(): Backend {
  const read = (): ProgressEvent[] => {
    try {
      return JSON.parse(localStorage.getItem(LS_KEY) ?? "[]");
    } catch {
      return [];
    }
  };
  return {
    load: async () => read(),
    put: async (events) => {
      try {
        const all = read();
        const ids = new Set(all.map((e) => e.id));
        for (const e of events) if (!ids.has(e.id)) all.push(e);
        localStorage.setItem(LS_KEY, JSON.stringify(all));
      } catch {
        /* storage full or unavailable: keep going in memory */
      }
    },
    clear: async () => {
      try {
        localStorage.removeItem(LS_KEY);
      } catch {
        /* ignore */
      }
    },
  };
}

const memoryBackend = (): Backend => ({ load: async () => [], put: async () => {}, clear: async () => {} });

// ───────────────────────────── store ─────────────────────────────

const api = (path: string) => `${import.meta.env.BASE_URL}api/${path}`;

/**
 * Whether a progress server may be behind this page. GitHub Pages never has one: asking there costs every
 * page load a 404 page and a console error, so the static site does not ask.
 */
function serverPossible(): boolean {
  try {
    return !/(^|\.)github\.io$/i.test(location.hostname);
  } catch {
    return true;
  }
}

/**
 * When progress was last erased (ms). Events at or before this moment are gone for good: they are
 * dropped wherever they are found, so an erase cannot be undone by another tab or a stale copy.
 */
const ERASED_KEY = "tminus.erasedAt";
function erasedAt(): number {
  try {
    return Number(localStorage.getItem(ERASED_KEY) ?? 0) || 0;
  } catch {
    return 0;
  }
}
function setErasedAt(t: number) {
  try {
    localStorage.setItem(ERASED_KEY, String(t));
  } catch {
    /* ignore */
  }
}

/** True in a tab opened with `?scratch` in the address (remembered for that tab only). */
function scratchMode(): boolean {
  try {
    if (new URLSearchParams(location.search).has("scratch")) sessionStorage.setItem("tminus.scratch", "1");
    return sessionStorage.getItem("tminus.scratch") === "1";
  } catch {
    return false;
  }
}

/** Exported for tests; the app uses the one `store` below. */
export class ProgressStore {
  private events: ProgressEvent[] = [];
  private ids = new Set<string>();
  private backend: Backend = memoryBackend();
  private listeners = new Set<() => void>();
  private unsynced: ProgressEvent[] = [];
  private flushing = false;
  /** A `?scratch` tab: memory only, and nothing shared with the real profile (storage, other tabs, the server). */
  private scratch = false;
  /** The other tabs of this browser on the real profile: each tells the others what it records. */
  private channel: BroadcastChannel | null = null;
  private snapshot: Snapshot = {
    ready: false, state: reduce(course, []), version: 0, sync: { mode: "local", pending: 0, lastSync: null }, eventCount: 0,
  };

  subscribe = (fn: () => void) => {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  };
  getSnapshot = () => this.snapshot;

  private emit(patch: Partial<Snapshot> = {}, recompute = true) {
    const state = recompute ? this.derive() : this.snapshot.state;
    this.snapshot = {
      ...this.snapshot,
      ...patch,
      state,
      version: this.snapshot.version + 1,
      eventCount: this.events.length,
      sync: { ...(patch.sync ?? this.snapshot.sync), pending: this.unsynced.length },
    };
    for (const fn of this.listeners) fn();
  }

  /**
   * The learner's state from the log. An event the engine cannot read (from a hand-edited export, or a
   * server log written before the server checked events) would otherwise stop the app for good, here and
   * after every reload: such events are left out (they stay in storage, untouched) and the rest is used.
   */
  private derive(): LearnerState {
    try {
      return reduce(course, this.events);
    } catch {
      const unreadable = new Set<string>();
      for (const e of this.events) {
        try {
          reduce(course, [e]);
        } catch {
          unreadable.add(e.id);
        }
      }
      // Their ids stay in `ids`, so they are not taken in again from a server or another copy.
      this.events = this.events.filter((e) => !unreadable.has(e.id));
      this.unsynced = this.unsynced.filter((e) => !unreadable.has(e.id));
      try {
        return reduce(course, this.events);
      } catch {
        return this.snapshot.state;
      }
    }
  }

  private absorb(events: ProgressEvent[]): ProgressEvent[] {
    const fresh: ProgressEvent[] = [];
    for (const e of events) {
      if (!e || typeof e.id !== "string" || typeof e.t !== "number" || typeof e.type !== "string") continue;
      if (this.ids.has(e.id)) continue;
      this.ids.add(e.id);
      this.events.push(e);
      fresh.push(e);
    }
    return fresh;
  }

  async init() {
    // Scratch mode, for reviewing and testing the app: open any page as `/?scratch#/…` and that tab keeps
    // its progress in memory only — nothing is saved in the browser or sent to the server.
    if (scratchMode()) {
      this.scratch = true;
      this.backend = memoryBackend();
      this.emit({ ready: true });
      return;
    }
    try {
      this.backend = typeof indexedDB !== "undefined" ? await idbBackend() : lsBackend();
    } catch {
      try {
        localStorage.setItem("tminus.probe", "1");
        localStorage.removeItem("tminus.probe");
        this.backend = lsBackend();
      } catch {
        this.backend = memoryBackend();
      }
    }
    // What another tab records shows here at once (it has already saved it, and sends it to the server).
    // Listening before the saved log is read, so that nothing recorded meanwhile is missed.
    if (typeof BroadcastChannel !== "undefined") {
      try {
        this.channel = new BroadcastChannel("tminus.events");
        this.channel.onmessage = (m: MessageEvent<{ events?: ProgressEvent[] }>) => {
          const floor = erasedAt();
          const events = Array.isArray(m.data?.events) ? m.data.events.filter((e) => e && e.t > floor) : [];
          if (this.absorb(events).length) this.emit();
        };
      } catch {
        this.channel = null;
      }
    }
    try {
      this.absorb((await this.backend.load()).filter((e) => e.t > erasedAt()));
    } catch {
      /* start empty */
    }
    // An erase in another tab of this browser takes effect here at once.
    if (typeof window !== "undefined") {
      window.addEventListener("storage", (e) => {
        if (e.key === ERASED_KEY && e.newValue) void this.dropBefore(Number(e.newValue));
      });
    }
    this.emit({ ready: true });
    void this.connect();
    // Periodically retry the server if it went away, and flush anything queued.
    setInterval(() => {
      if (this.snapshot.sync.mode === "offline" || this.unsynced.length) void this.connect();
    }, 30_000);
  }

  /** Probe for the optional backend and reconcile both ways. */
  private async connect() {
    if (!serverPossible()) return;
    try {
      const health = await fetch(api("health"), { signal: AbortSignal.timeout(2500) });
      if (!health.ok) throw new Error("no backend");
      const info = await health.json();
      if (info?.app !== "t-minus") throw new Error("not ours");
      const res = await fetch(api("events"));
      if (!res.ok) throw new Error("events failed");
      const body = await res.json();
      // Whichever side erased more recently wins.
      const serverErased = Number(body.erasedAt ?? 0) || 0;
      if (serverErased > erasedAt()) await this.dropBefore(serverErased);
      else if (erasedAt() > serverErased) await fetch(`${api("events")}?before=${erasedAt()}`, { method: "DELETE" });
      const remote: ProgressEvent[] = ((body.events ?? []) as ProgressEvent[]).filter((e) => e.t > erasedAt());
      const remoteIds = new Set(remote.map((e) => e.id));
      const fresh = this.absorb(remote);
      if (fresh.length) await this.backend.put(fresh);
      const missing = this.events.filter((e) => !remoteIds.has(e.id));
      this.unsynced = missing;
      this.emit({ sync: { mode: "server", pending: missing.length, lastSync: Date.now() } }, fresh.length > 0);
      await this.flush();
    } catch {
      // No backend (static site) is the normal case; "offline" only if we had one before.
      const was = this.snapshot.sync.mode;
      if (was !== "local") this.emit({ sync: { ...this.snapshot.sync, mode: "offline" } }, false);
    }
  }

  private async flush() {
    if (this.flushing || !this.unsynced.length || this.snapshot.sync.mode === "local") return;
    this.flushing = true;
    try {
      while (this.unsynced.length) {
        const batch = this.unsynced.slice(0, 500);
        const res = await fetch(api("events"), {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ events: batch }),
        });
        if (!res.ok) throw new Error(`sync failed: ${res.status}`);
        // Drop what was sent by id, not by position: a reconnect meanwhile may have rebuilt the queue.
        const sent = new Set(batch.map((e) => e.id));
        this.unsynced = this.unsynced.filter((e) => !sent.has(e.id));
      }
      this.emit({ sync: { mode: "server", pending: 0, lastSync: Date.now() } }, false);
    } catch {
      this.emit({ sync: { ...this.snapshot.sync, mode: "offline" } }, false);
    } finally {
      this.flushing = false;
    }
  }

  /** Record something the learner did. */
  log(input: ProgressEventInput): ProgressEvent {
    const event = { ...input, id: input.id ?? uid("e"), t: input.t ?? Date.now() } as ProgressEvent;
    this.absorb([event]);
    void this.backend.put([event]);
    if (this.snapshot.sync.mode !== "local") {
      this.unsynced.push(event);
      void this.flush();
    }
    this.share([event]);
    this.emit();
    return event;
  }

  /** Tell this browser's other tabs (none from a scratch tab, which has no channel). */
  private share(events: ProgressEvent[]) {
    try {
      this.channel?.postMessage({ events });
    } catch {
      /* ignore */
    }
  }

  setSetting(key: string, value: unknown) {
    this.log({ type: "setting", key, value });
  }

  export(): ProgressExport {
    return {
      format: "tminus-progress",
      version: 1,
      exportedAt: Date.now(),
      course: { id: course.id, version: course.version },
      events: this.events.slice().sort((a, b) => a.t - b.t),
    };
  }

  /** Merge an exported file into this device's history. Returns how many events were new. */
  async import(data: unknown): Promise<number> {
    const d = data as Partial<ProgressExport> | null;
    if (!d || d.format !== "tminus-progress" || !Array.isArray(d.events)) {
      throw new Error("That file is not a T-Minus progress export.");
    }
    const fresh = this.absorb(d.events);
    if (fresh.length) {
      // A copy brought back after an erase ("Export a copy first if you might want it back"): what it holds
      // from before the erase stays back after a reload too. (A server keeps its own erase mark.)
      if (!this.scratch) {
        let oldest = Infinity;
        for (const e of fresh) if (e.t < oldest) oldest = e.t;
        if (oldest <= erasedAt()) setErasedAt(oldest - 1);
      }
      await this.backend.put(fresh);
      if (this.snapshot.sync.mode !== "local") {
        this.unsynced.push(...fresh);
        void this.flush();
      }
      this.share(fresh);
      this.emit();
      // Count only what the engine could read (see derive).
      if (this.events.length < this.ids.size) {
        const kept = new Set(this.events.map((e) => e.id));
        return fresh.filter((e) => kept.has(e.id)).length;
      }
    }
    return fresh.length;
  }

  /** Delete all progress on this device (and on the local server, if connected). */
  async eraseAll() {
    const at = Date.now();
    // The erase mark is shared by every tab of this browser: a scratch tab's erase is its own.
    if (!this.scratch) setErasedAt(at);
    this.events = [];
    this.ids.clear();
    this.unsynced = [];
    await this.backend.clear();
    if (this.snapshot.sync.mode === "server") {
      try {
        await fetch(`${api("events")}?before=${at}`, { method: "DELETE" });
      } catch {
        /* the next successful sync passes the erase on */
      }
    }
    this.emit();
  }

  /** Forget every event at or before `t`: an erase made in another tab, on another device or on the server. */
  private async dropBefore(t: number) {
    if (!(t > 0)) return;
    if (t > erasedAt()) setErasedAt(t);
    const keep = this.events.filter((e) => e.t > t);
    const queued = this.unsynced.filter((e) => e.t > t);
    if (keep.length === this.events.length && queued.length === this.unsynced.length) return;
    this.events = keep;
    this.ids.clear();
    for (const e of keep) this.ids.add(e.id);
    this.unsynced = queued;
    try {
      await this.backend.clear();
      if (keep.length) await this.backend.put(keep);
    } catch {
      /* ignore */
    }
    this.emit();
  }

  get all(): readonly ProgressEvent[] {
    return this.events;
  }
}

export const store = new ProgressStore();

// ───────────────────────────── hooks ─────────────────────────────

export function useProgress(): Snapshot {
  return useSyncExternalStore(store.subscribe, store.getSnapshot);
}

export function useLearner(): LearnerState {
  return useProgress().state;
}

const getReady = () => store.getSnapshot().ready;
/** Whether the saved progress has loaded. Re-renders only when that changes, not on every event. */
export function useReady(): boolean {
  return useSyncExternalStore(store.subscribe, getReady);
}

/** Current time, re-read every `ms` so due reviews and countdowns stay fresh. */
export function useNow(ms = 60_000): number {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), ms);
    return () => clearInterval(id);
  }, [ms]);
  return now;
}

export function usePlan(): Plan {
  const { state, version } = useProgress();
  const now = useNow();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  return useMemo(() => computePlan(course, state, Date.now()), [version, now]);
}

/**
 * Count focused time on a page: only while the tab is visible and the learner
 * has interacted in the last 90 seconds. Flushed as `time` events every two
 * minutes and when leaving.
 */
export function useActiveTime(scope: "read" | "practice" | "review" | "lab" | "other", lesson?: string) {
  useEffect(() => {
    let acc = 0;
    let last = performance.now();
    let lastInput = performance.now();
    const touch = () => (lastInput = performance.now());
    const tick = () => {
      const now = performance.now();
      const dt = now - last;
      last = now;
      if (document.visibilityState === "visible" && now - lastInput < 90_000 && dt < 5000) acc += dt;
    };
    const flush = () => {
      tick();
      if (acc >= 3000) {
        store.log({ type: "time", scope, lesson, ms: Math.round(acc) });
        acc = 0;
      }
    };
    const iv = setInterval(tick, 1000);
    const fv = setInterval(flush, 120_000);
    const onVis = () => {
      if (document.visibilityState === "hidden") flush();
      else last = performance.now();
    };
    for (const ev of ["pointerdown", "keydown", "wheel", "pointermove", "touchstart"]) window.addEventListener(ev, touch, { passive: true });
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener("pagehide", flush);
    return () => {
      clearInterval(iv);
      clearInterval(fv);
      for (const ev of ["pointerdown", "keydown", "wheel", "pointermove", "touchstart"]) window.removeEventListener(ev, touch);
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("pagehide", flush);
      flush();
    };
  }, [scope, lesson]);
}
