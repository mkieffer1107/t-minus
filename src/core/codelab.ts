/**
 * Coding labs: the part of running a reader's Python that does not care where the interpreter lives.
 *
 * A code step (```code-step in a lab lesson, see AUTHORING.md §8) is run as a *plan*:
 *
 *   1. the prelude (the built-in `plot`),
 *   2. the code of earlier steps this one builds on, silently,
 *   3. the reader's code, with its `print` output shown,
 *   4. optionally the step's hidden checks, one at a time, each in the same namespace.
 *
 * `runPlan` does this against anything with MicroPython's `runPython`/`globals` interface. The
 * browser calls it inside a Web Worker (src/app/codelab/py.worker.ts), `bun run check` and the tests
 * inside a Bun worker (src/build/codelab-run.ts); both kill the worker when the time limit passes,
 * which is the only reliable way to stop `while True: pass`.
 *
 * Pure TypeScript, no DOM: it is shared by the app, the content check and the tests.
 */

// ───────────────────────────── plans and results ─────────────────────────────

export interface CodeCheck {
  /** What the check verifies, shown to the reader ("one step from x = 1 gives 0.9"). */
  name: string;
  /** Hidden Python, run after the reader's code in the same namespace; fails by raising (usually `assert … , "message"`). */
  code: string;
}

export interface CodePlan {
  /** Code that runs first, in order and with its output hidden: earlier steps this step builds on. */
  setup: { label: string; code: string }[];
  /** The reader's code. */
  code: string;
  /** Run these after the code (Check); omit for a plain Run. */
  checks?: CodeCheck[];
}

export interface CheckResult {
  name: string;
  ok: boolean;
  /** Why it failed: the assertion's message, or the error the check ran into. */
  message?: string;
  /** Line of the reader's code where the failure was raised, when it came from there. */
  line?: number;
}

export interface PlotSeries {
  x: number[];
  /** `NaN` where the reader's value was not finite (the line breaks there). */
  y: number[];
  label?: string;
}

export interface PlotAxes {
  xlabel?: string;
  ylabel?: string;
  logx?: boolean;
  logy?: boolean;
}

export interface CodeError {
  /** Which part raised it: the reader's code, or an earlier step's code it builds on. */
  where: "code" | "setup";
  /** For `setup`: whose code it was ("your code from step 1"). */
  label?: string;
  /** The last line of the traceback, e.g. `ZeroDivisionError: divide by zero`. */
  message: string;
  /** Line in the reader's code, when the error passed through it. */
  line?: number;
  /** The traceback, tidied: frames in "your code" / "step 1" / "check"; repeated frames collapsed. */
  traceback: string;
}

export interface RunResult {
  /** The code ran to the end without raising. */
  ok: boolean;
  error?: CodeError;
  /** Present for a Check whose code ran: one result per check, in order. */
  checks?: CheckResult[];
  plots: PlotSeries[];
  axes: PlotAxes;
  /** Stopped by the time limit (set by the host, which killed the interpreter). */
  timedOut?: boolean;
  /** Output beyond the cap was dropped. */
  truncated?: boolean;
  /** Something went wrong outside Python (the interpreter failed to load, …). */
  crashed?: string;
  ms: number;
}

/** Messages a host sends to the page while a plan runs. */
export type RunMessage =
  /** The interpreter is loaded and the code is about to run: the host starts its clock here. */
  | { type: "started"; id: number }
  | { type: "out"; id: number; lines: { text: string; err?: boolean }[] }
  | { type: "done"; id: number; result: RunResult };

/** The slice of MicroPython's JS API that the runner needs. */
export interface PyLike {
  runPython(code: string): unknown;
  globals: { get(key: string): unknown; set(key: string, value: unknown): void };
}

export const USER_FILE = "your code";
export const CHECK_FILE = "check";
/** Default and largest time limits for one Run or Check, in milliseconds. */
export const TIME_LIMIT_MS = 8000;
export const MAX_TIME_LIMIT_MS = 30000;
/** Output caps: more than this is dropped, with a note. */
export const MAX_OUTPUT_LINES = 400;
export const MAX_OUTPUT_CHARS = 40000;
/** Plot caps. */
export const MAX_PLOT_SERIES = 8;
export const MAX_PLOT_POINTS = 2000;
/** Interpreter heap. Floats are boxed in MicroPython: 16 MB holds several hundred thousand. */
export const HEAP_BYTES = 16 * 1024 * 1024;

// ───────────────────────────── the prelude ─────────────────────────────

/**
 * Built-ins the reader can call. Names starting `_tm_` are the runner's own.
 * `plot(xs, ys, label=None)` adds a curve; `plot_axes(...)` names and scales the axes.
 */
export const PRELUDE = `
import math as _tm_math
_tm_plots = []
_tm_axes = {}
def _tm_num(v, what):
    try:
        return float(v)
    except Exception:
        raise TypeError("plot: %s must be numbers, but one of them is %s" % (what, type(v).__name__))
def plot(xs, ys, label=None):
    """Draw ys against xs under the editor. Call it once per curve."""
    xs = [_tm_num(v, "xs") for v in xs]
    ys = [_tm_num(v, "ys") for v in ys]
    if len(xs) != len(ys):
        raise ValueError("plot: xs has %d values but ys has %d" % (len(xs), len(ys)))
    _tm_plots.append((xs, ys, None if label is None else str(label)))
def plot_axes(xlabel=None, ylabel=None, logx=False, logy=False):
    """Label the plot's axes, and choose logarithmic scales."""
    _tm_axes.clear()
    if xlabel is not None: _tm_axes["xlabel"] = str(xlabel)
    if ylabel is not None: _tm_axes["ylabel"] = str(ylabel)
    _tm_axes["logx"] = bool(logx)
    _tm_axes["logy"] = bool(logy)
def _tm_export():
    import json
    out = []
    for xs, ys, label in _tm_plots[:${MAX_PLOT_SERIES}]:
        n = len(xs)
        stride = max(1, (n + ${MAX_PLOT_POINTS} - 1) // ${MAX_PLOT_POINTS})
        keep = list(range(0, n, stride))
        if n and keep[-1] != n - 1: keep.append(n - 1)
        fx = [xs[i] for i in keep]
        fy = [ys[i] if (ys[i] == ys[i] and abs(ys[i]) != _tm_math.inf) else None for i in keep]
        out.append({"x": fx, "y": fy, "label": label})
    return json.dumps({"series": out, "axes": _tm_axes})
`;

// ───────────────────────────── output ─────────────────────────────

/**
 * Collects interpreter output into lines, drops it while muted, caps it, and hands lines to the
 * host in batches (at most every `everyMs`, so a tight loop of prints does not flood the page).
 */
export class OutputSink {
  private buf: Record<"out" | "err", number[]> = { out: [], err: [] };
  private pending: { text: string; err?: boolean }[] = [];
  private lines = 0;
  private chars = 0;
  private last = 0;
  private decoder = new TextDecoder();
  muted = false;
  truncated = false;

  constructor(
    private emit: (lines: { text: string; err?: boolean }[]) => void,
    private everyMs = 60,
    private now: () => number = () => Date.now(),
  ) {}

  /** For MicroPython's `stdout`/`stderr` options with `linebuffer: false`: called with raw bytes. */
  write(bytes: Uint8Array, stream: "out" | "err" = "out") {
    if (this.muted) return;
    const b = this.buf[stream];
    for (const c of bytes) {
      if (c === 10) this.line(stream);
      else if (b.length < 4000) b.push(c);
    }
  }

  private line(stream: "out" | "err") {
    const b = this.buf[stream];
    const text = this.decoder.decode(new Uint8Array(b));
    b.length = 0;
    if (this.truncated) return;
    if (this.lines >= MAX_OUTPUT_LINES || this.chars + text.length > MAX_OUTPUT_CHARS) {
      this.truncated = true;
      return;
    }
    this.lines++;
    this.chars += text.length + 1;
    this.pending.push(stream === "err" ? { text, err: true } : { text });
    const t = this.now();
    if (t - this.last >= this.everyMs) this.flush();
  }

  /** End any unfinished line and hand over everything pending. */
  end() {
    const was = this.muted;
    this.muted = false;
    if (this.buf.out.length) this.line("out");
    if (this.buf.err.length) this.line("err");
    this.muted = was;
    this.flush();
  }

  flush() {
    this.last = this.now();
    if (!this.pending.length) return;
    const batch = this.pending;
    this.pending = [];
    this.emit(batch);
  }

  /** Throw away a half-written line (used when switching between muted and shown code). */
  discardPartial() {
    this.buf.out.length = 0;
    this.buf.err.length = 0;
  }
}

// ───────────────────────────── tracebacks ─────────────────────────────

const FRAME = /^\s*File "([^"]*)", line (\d+)/;

/** Tidy a MicroPython traceback: drop the runner's own frame, collapse repeats, find the reader's line. */
export function parseTraceback(raw: string): { traceback: string; message: string; line?: number; type: string } {
  const lines = raw.replace(/\s+$/, "").split("\n");
  const kept: string[] = [];
  let line: number | undefined;
  for (const l of lines) {
    const m = FRAME.exec(l);
    if (m && m[1] === "<stdin>") continue;
    if (m && m[1] === USER_FILE) line = Number(m[2]);
    kept.push(l);
  }
  // Collapse runs of the same frame (deep recursion prints hundreds).
  const out: string[] = [];
  for (let i = 0; i < kept.length; ) {
    let j = i + 1;
    while (j < kept.length && kept[j] === kept[i] && FRAME.test(kept[i]!)) j++;
    out.push(kept[i]!);
    if (j - i > 2) out.push(`  [the line above repeats ${j - i - 1} more times]`);
    else if (j - i === 2) out.push(kept[i]!);
    i = j;
  }
  const message = (out[out.length - 1] ?? "").trim() || "Error";
  const type = /^([A-Za-z_][A-Za-z0-9_.]*)(?::|$)/.exec(message)?.[1] ?? "Error";
  const tb = out.length === 1 ? message : out.join("\n");
  return { traceback: tb === "Traceback (most recent call last):" ? message : tb, message, line, type };
}

function errorText(e: unknown): string {
  if (e && typeof e === "object" && "message" in e) return String((e as { message: unknown }).message);
  return String(e);
}

function isPythonError(e: unknown): boolean {
  // MicroPython sets `name` on its error class (the class name itself is minified in a production build).
  return !!e && typeof e === "object" && (e as { name?: unknown }).name === "PythonError";
}

// ───────────────────────────── running a plan ─────────────────────────────

/** Run `source` as if it were a file named `file`, in the interpreter's global namespace. */
function execAs(mp: PyLike, source: string, file: string) {
  mp.globals.set("_tm_src", source);
  mp.globals.set("_tm_file", file);
  mp.runPython("exec(compile(_tm_src, _tm_file, 'exec'))");
}

/**
 * Run one plan in a fresh interpreter. Throws only for faults outside Python; everything the
 * reader's code does (errors, failed checks) comes back in the result.
 */
export function runPlan(mp: PyLike, sink: OutputSink, plan: CodePlan, now: () => number = () => Date.now()): RunResult {
  const t0 = now();
  const result: RunResult = { ok: false, plots: [], axes: {}, ms: 0 };
  const done = () => {
    sink.end();
    result.truncated = sink.truncated || undefined;
    result.ms = now() - t0;
    return result;
  };

  sink.muted = true;
  mp.runPython(PRELUDE);

  for (const s of plan.setup) {
    try {
      execAs(mp, s.code, s.label);
    } catch (e) {
      if (!isPythonError(e)) throw e;
      const tb = parseTraceback(errorText(e));
      result.error = { where: "setup", label: s.label, message: tb.message, traceback: tb.traceback };
      return done();
    }
  }
  sink.discardPartial();
  mp.runPython("_tm_plots.clear()\n_tm_axes.clear()");

  sink.muted = false;
  try {
    execAs(mp, plan.code, USER_FILE);
    result.ok = true;
  } catch (e) {
    if (!isPythonError(e)) throw e;
    const tb = parseTraceback(errorText(e));
    result.error = { where: "code", message: tb.message, line: tb.line, traceback: tb.traceback };
  }
  sink.end();
  sink.muted = true;

  try {
    mp.runPython("_tm_last = _tm_export()");
    const data = JSON.parse(String(mp.globals.get("_tm_last") ?? "{}")) as {
      series?: { x: number[]; y: (number | null)[]; label: string | null }[];
      axes?: PlotAxes;
    };
    result.plots = (data.series ?? []).map((s) => ({
      x: s.x,
      y: s.y.map((v) => (v === null ? NaN : v)),
      ...(s.label ? { label: s.label } : {}),
    }));
    result.axes = data.axes ?? {};
  } catch {
    /* a plot that cannot be exported is not worth failing the run over */
  }

  if (plan.checks && result.ok) {
    result.checks = plan.checks.map((c) => {
      try {
        execAs(mp, c.code, CHECK_FILE);
        return { name: c.name, ok: true };
      } catch (e) {
        if (!isPythonError(e)) throw e;
        const tb = parseTraceback(errorText(e));
        let message: string;
        if (tb.type === "AssertionError") {
          const m = tb.message.replace(/^AssertionError:?\s*/, "");
          message = m || "This check failed.";
        } else {
          message = tb.message;
        }
        return { name: c.name, ok: false, message, ...(tb.line !== undefined && tb.type !== "AssertionError" ? { line: tb.line } : {}) };
      }
    });
  }
  sink.discardPartial();
  return done();
}

/** What a worker passes to MicroPython's `loadMicroPython`, wired to a sink. */
export function interpreterOptions(sink: OutputSink) {
  return {
    heapsize: HEAP_BYTES,
    linebuffer: false,
    stdout: (b: Uint8Array) => sink.write(b, "out"),
    stderr: (b: Uint8Array) => sink.write(b, "err"),
  };
}

/**
 * The body of a worker: load a fresh interpreter (so nothing leaks from one run to the next), run
 * the plan, and post output batches and the result back. The host owns the time limit.
 */
export async function executePlan(
  load: (sink: OutputSink) => Promise<PyLike>,
  id: number,
  plan: CodePlan,
  post: (m: RunMessage) => void,
): Promise<void> {
  const sink = new OutputSink((lines) => post({ type: "out", id, lines }));
  const t0 = Date.now();
  let result: RunResult;
  try {
    const mp = await load(sink);
    post({ type: "started", id });
    result = runPlan(mp, sink, plan);
  } catch (e) {
    sink.end();
    result = { ok: false, plots: [], axes: {}, crashed: errorText(e), ms: Date.now() - t0 };
  }
  post({ type: "done", id, result });
}

// ───────────────────────────── names a step defines and uses ─────────────────────────────

/**
 * The functions and classes a piece of code defines at top level (`def f`, `class C`). These are
 * what later steps build on; top-level variables are not counted, so that a later step's `dt` or
 * `x0` does not tie it to an earlier step that happened to use the same name.
 */
export function providedNames(code: string): string[] {
  const out = new Set<string>();
  for (const l of code.split("\n")) {
    const m = /^(?:def|class)\s+([A-Za-z_]\w*)/.exec(l);
    if (m && !m[1]!.startsWith("_tm_")) out.add(m[1]!);
  }
  return [...out];
}

/**
 * Which earlier code steps a step needs, in lesson order: those that provide a function or class it
 * mentions, and, transitively, those that those steps' solutions mention. A step's own definitions
 * shadow earlier ones.
 */
export function resolveUses<S extends { id: string; solution: string; provides: string[] }>(
  earlier: S[],
  current: { code: string[]; provides: string[] },
): { step: S; names: string[] }[] {
  const needed = new Set<string>();
  for (const c of current.code) for (const n of referencedNames(c)) needed.add(n);
  for (const n of current.provides) needed.delete(n);
  const picked: { step: S; names: string[] }[] = [];
  for (let i = earlier.length - 1; i >= 0; i--) {
    const s = earlier[i]!;
    const names = s.provides.filter((n) => needed.has(n));
    if (!names.length) continue;
    for (const n of names) needed.delete(n);
    for (const n of referencedNames(s.solution)) if (!s.provides.includes(n)) needed.add(n);
    picked.unshift({ step: s, names });
  }
  return picked;
}

/** Identifiers a piece of code mentions (comments and strings removed). */
export function referencedNames(code: string): Set<string> {
  // One pass, so whichever opens first wins: a # inside a string is not a comment (`f("#") + g(y)` mentions g),
  // and a quote inside a comment opens no string.
  const stripped = code.replace(/"""[\s\S]*?"""|'''[\s\S]*?'''|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|#[^\n]*/g, " ");
  return new Set(stripped.match(/[A-Za-z_]\w*/g) ?? []);
}
