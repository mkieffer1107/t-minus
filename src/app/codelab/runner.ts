/**
 * Runs Python for code steps: one Web Worker shared by every step on the page, created on the first
 * run. A run that passes its time limit, or that the reader stops, takes the worker down with it;
 * the next run starts a new one.
 */
import { TIME_LIMIT_MS, type CodePlan, type RunMessage, type RunResult } from "../../core/codelab";

export interface RunOptions {
  timeoutMs?: number;
  /** Lines as they are printed. */
  onOutput?: (lines: { text: string; err?: boolean }[]) => void;
  /** The interpreter has loaded and the code has started (the first load fetches the .wasm). */
  onStarted?: () => void;
}

export interface RunHandle {
  result: Promise<RunResult>;
  stop(): void;
}

/** A cold start fetches and compiles about 450 KB; allow for a slow connection. */
const LOAD_LIMIT_MS = 45000;

let worker: Worker | null = null;
let nextId = 1;
let current: { id: number; finish: (r: RunResult) => void } | null = null;

function spawn(): Worker {
  const w = new Worker(new URL("./py.worker.ts", import.meta.url), { type: "module", name: "python" });
  w.onmessage = (e: MessageEvent<RunMessage>) => handlers.get(e.data.id)?.(e.data);
  w.onerror = (e) => {
    e.preventDefault();
    // A worker that failed (its script did not load, say, on a dropped connection) takes no more
    // messages: drop it, so that the next run starts a new one instead of waiting out the load limit.
    if (worker === w) kill();
    current?.finish({ ok: false, plots: [], axes: {}, crashed: e.message || "the Python worker failed to start", ms: 0 });
  };
  return w;
}

const handlers = new Map<number, (m: RunMessage) => void>();

function kill() {
  worker?.terminate();
  worker = null;
}

export function runPython(plan: CodePlan, opts: RunOptions = {}): RunHandle {
  // One run at a time on the page: a new run stops the old one.
  if (current) {
    const old = current;
    kill();
    old.finish({ ok: false, plots: [], axes: {}, crashed: "stopped", ms: 0 });
  }
  const id = nextId++;
  const limit = opts.timeoutMs ?? TIME_LIMIT_MS;
  let timer: ReturnType<typeof setTimeout>;
  let resolve!: (r: RunResult) => void;
  const result = new Promise<RunResult>((r) => (resolve = r));
  let started = 0;
  const finish = (r: RunResult) => {
    if (current?.id !== id) return;
    current = null;
    clearTimeout(timer);
    handlers.delete(id);
    resolve(r);
  };
  current = { id, finish };
  const expire = (ms: number, loading: boolean) =>
    setTimeout(() => {
      kill();
      finish(
        loading
          ? { ok: false, plots: [], axes: {}, crashed: "Python did not load in time. Check the connection and try again.", ms }
          : { ok: false, plots: [], axes: {}, timedOut: true, ms: Date.now() - started },
      );
    }, ms);
  timer = expire(LOAD_LIMIT_MS, true);
  handlers.set(id, (m) => {
    if (m.type === "started") {
      clearTimeout(timer);
      started = Date.now();
      timer = expire(limit, false);
      opts.onStarted?.();
    } else if (m.type === "out") opts.onOutput?.(m.lines);
    else finish(m.result);
  });
  worker ??= spawn();
  worker.postMessage({ id, plan });
  return {
    result,
    stop: () => {
      if (current?.id !== id) return;
      kill();
      finish({ ok: false, plots: [], axes: {}, crashed: "stopped", ms: started ? Date.now() - started : 0 });
    },
  };
}
