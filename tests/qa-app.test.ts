/**
 * The app's progress store and loaders, without a browser: storage, the server and the clock are
 * stand-ins. Each test builds its own ProgressStore; the app's `store` singleton is never initialised.
 */
import { afterAll, afterEach, beforeEach, describe, expect, test } from "bun:test";
import type { ProgressEvent, ProgressExport } from "../src/core/types";

// ── stand-ins for the browser (restored afterwards: test files share one global scope) ──

class MemStorage {
  private m = new Map<string, string>();
  getItem(k: string) {
    return this.m.has(k) ? this.m.get(k)! : null;
  }
  setItem(k: string, v: string) {
    this.m.set(k, String(v));
  }
  removeItem(k: string) {
    this.m.delete(k);
  }
  clear() {
    this.m.clear();
  }
}

const g = globalThis as unknown as Record<string, unknown>;
const saved = { localStorage: g.localStorage, sessionStorage: g.sessionStorage, location: g.location, fetch: g.fetch, setInterval: g.setInterval };
const local = new MemStorage();
const session = new MemStorage();
g.localStorage = local;
g.sessionStorage = session;
g.location = { search: "", hash: "" };
const intervals: ReturnType<typeof setInterval>[] = [];
const realSetInterval = setInterval;
g.setInterval = ((fn: () => void, ms?: number) => {
  const h = realSetInterval(fn, ms);
  intervals.push(h);
  return h;
}) as typeof setInterval;

/** No server: what the static site sees. */
const noServer = (async () => {
  throw new Error("offline");
}) as unknown as typeof fetch;

const { ProgressStore } = await import("../src/app/store");

const tick = (ms = 0) => new Promise((r) => setTimeout(r, ms));
const channels: { close(): void }[] = [];
async function open(opts: { scratch?: boolean } = {}) {
  if (opts.scratch) session.setItem("tminus.scratch", "1");
  else session.removeItem("tminus.scratch");
  const s = new ProgressStore();
  await s.init();
  const ch = (s as unknown as { channel?: { close(): void } | null }).channel;
  if (ch) channels.push(ch);
  return s;
}

beforeEach(() => {
  local.clear();
  session.clear();
  g.fetch = noServer;
});
afterEach(() => {
  for (const c of channels.splice(0)) c.close();
});
afterAll(() => {
  for (const h of intervals) clearInterval(h);
  for (const [k, v] of Object.entries(saved)) g[k] = v;
});

describe("progress store", () => {
  test("a scratch tab's Erase leaves the real profile alone", async () => {
    // The real profile, in another tab, with some progress.
    const real = await open();
    real.log({ type: "setting", key: "goalDate", value: "2027-01-01" });
    expect(local.getItem("tminus.events.v1")).toContain("goalDate");

    const scratch = await open({ scratch: true });
    scratch.log({ type: "setting", key: "freeRoam", value: true });
    await scratch.eraseAll();
    expect(scratch.getSnapshot().eventCount).toBe(0);
    // Nothing the real profile reads was written: no erase mark, its events untouched.
    expect(local.getItem("tminus.erasedAt")).toBeNull();
    const reloaded = await open();
    expect(reloaded.getSnapshot().eventCount).toBe(1);
  });

  test("an export imported after Erase is still there after a reload", async () => {
    const a = await open();
    a.log({ type: "section_read", lesson: "how-this-works", section: "intro" });
    a.log({ type: "setting", key: "goalDate", value: "2027-01-01" });
    const file: ProgressExport = JSON.parse(JSON.stringify(a.export()));
    await tick(2);
    await a.eraseAll();
    expect(a.getSnapshot().eventCount).toBe(0);
    expect(await a.import(file)).toBe(2);
    expect(a.getSnapshot().eventCount).toBe(2);
    // Reload: the imported events load again.
    const b = await open();
    expect(b.getSnapshot().eventCount).toBe(2);
    expect(b.getSnapshot().state.settings.goalDate).toBe("2027-01-01");
  });

  test("Erase still drops what was there before it", async () => {
    const a = await open();
    a.log({ type: "setting", key: "goalDate", value: "2027-01-01" });
    await tick(2);
    await a.eraseAll();
    await tick(2);
    a.log({ type: "setting", key: "freeRoam", value: true });
    const b = await open();
    expect(b.getSnapshot().eventCount).toBe(1);
    expect(b.getSnapshot().state.settings.goalDate).toBeUndefined();
  });

  test("an event logged while a slow upload is under way still reaches the server", async () => {
    // A server whose first upload is slow; it has stored that upload by the time the store asks again.
    const stored = new Map<string, ProgressEvent>();
    let releaseFirst: (() => void) | null = null;
    let posts = 0;
    g.fetch = (async (url: string, init?: RequestInit) => {
      const u = String(url);
      if (u.endsWith("api/health")) return Response.json({ ok: true, app: "t-minus" });
      if (u.endsWith("api/events") && (!init || !init.method || init.method === "GET")) {
        return Response.json({ events: [...stored.values()], erasedAt: 0 });
      }
      if (init?.method === "POST") {
        const body = JSON.parse(String(init.body)) as { events: ProgressEvent[] };
        for (const e of body.events) stored.set(e.id, e);
        if (posts++ === 0) await new Promise<void>((r) => (releaseFirst = r));
        return Response.json({ added: body.events.length });
      }
      return Response.json({ ok: true });
    }) as unknown as typeof fetch;

    const s = await open();
    await tick(5);
    expect(s.getSnapshot().sync.mode).toBe("server");
    const e1 = s.log({ type: "setting", key: "a", value: 1 });
    await tick(5);
    const e2 = s.log({ type: "setting", key: "b", value: 2 });
    // The periodic retry runs while the first upload is still out.
    await (s as unknown as { connect(): Promise<void> }).connect();
    releaseFirst!();
    await tick(20);
    expect(stored.has(e1.id)).toBe(true);
    expect(stored.has(e2.id)).toBe(true);
    expect(s.getSnapshot().sync.pending).toBe(0);
  });

  test("the GitHub Pages site does not ask for a server; a local one still does", async () => {
    const asked: string[] = [];
    g.fetch = (async (url: string) => {
      asked.push(String(url));
      throw new Error("offline");
    }) as unknown as typeof fetch;
    const loc = g.location;
    try {
      g.location = { search: "", hash: "", hostname: "mkieffer1107.github.io" };
      const pages = await open();
      pages.log({ type: "setting", key: "goalDate", value: "2027-01-01" });
      await tick(5);
      expect(asked).toEqual([]);
      expect(pages.getSnapshot().sync.mode).toBe("local");
      g.location = { search: "", hash: "", hostname: "localhost" };
      await open();
      await tick(5);
      expect(asked.some((u) => u.endsWith("api/health"))).toBe(true);
    } finally {
      g.location = loc;
    }
  });

  test("an event the engine cannot read is left out instead of stopping the app", async () => {
    const a = await open();
    a.log({ type: "setting", key: "goalDate", value: "2027-01-01" });
    // A hand-edited export (or an old server log): a part review without `missed`, a note without `text`.
    const t = Date.now();
    const file = {
      format: "tminus-progress", version: 1, exportedAt: t, course: { id: "t-minus", version: "" },
      events: [
        { id: "bad-frr", t, type: "frr_done", part: "mechanics", score: 1, passed: true },
        { id: "bad-note", t, type: "note", lesson: "how-this-works", kind: "question" },
        { id: "good", t, type: "setting", key: "freeRoam", value: true },
      ],
    };
    // The engine skips such events itself, or (an older engine) the store leaves them out; either way the import goes through.
    expect(await a.import(file)).toBeGreaterThanOrEqual(1);
    expect(a.getSnapshot().state.settings.freeRoam).toBe(true);
    expect(() => a.log({ type: "setting", key: "practiceTerms", value: false })).not.toThrow();
    // Reload: the app still starts, with everything it can read.
    const b = await open();
    expect(b.getSnapshot().ready).toBe(true);
    expect(b.getSnapshot().state.settings.practiceTerms).toBe(false);
    expect(b.getSnapshot().state.settings.goalDate).toBe("2027-01-01");
  });

  test("another tab sees what this one records", async () => {
    if (typeof BroadcastChannel === "undefined") return;
    const a = await open();
    const b = await open();
    a.log({ type: "setting", key: "goalDate", value: "2027-02-02" });
    await tick(30);
    expect(b.getSnapshot().state.settings.goalDate).toBe("2027-02-02");
    // A scratch tab neither hears nor is heard.
    const scratch = await open({ scratch: true });
    scratch.log({ type: "setting", key: "freeRoam", value: true });
    a.log({ type: "setting", key: "practiceTerms", value: false });
    await tick(30);
    expect(a.getSnapshot().state.settings.freeRoam).toBeUndefined();
    expect(b.getSnapshot().state.settings.freeRoam).toBeUndefined();
    expect(scratch.getSnapshot().state.settings.practiceTerms).toBeUndefined();
  });
});

describe("router", () => {
  test("a malformed escape in the address does not stop the app", async () => {
    const { parse } = await import("../src/app/router");
    expect(parse("#/lesson/%E0%A4%A")).toMatchObject({ name: "lesson", params: { id: "%E0%A4%A" } });
    expect(parse("#/glossary/%ZZ?x=%")).toMatchObject({ name: "glossary", params: { id: "%ZZ" } });
    expect(parse("#/lesson/delta-v%20budget")).toMatchObject({ name: "lesson", params: { id: "delta-v budget" } });
    expect(parse("#/part/orbits/review").name).toBe("frr");
    expect(parse("#/nowhere/at/all").name).toBe("notfound");
    expect(parse("").name).toBe("home");
  });
});

describe("content loaders", () => {
  test("a failed glossary or search load is tried again next time", async () => {
    const { loadGlossary, loadSearch } = await import("../src/app/course");
    let up = false;
    g.fetch = (async () => (up ? Response.json([]) : new Response("", { status: 503 }))) as unknown as typeof fetch;
    await expect(loadGlossary()).rejects.toThrow();
    await expect(loadSearch()).rejects.toThrow();
    up = true;
    expect(await loadGlossary()).toEqual([]);
    expect(await loadSearch()).toEqual([]);
  });
});
