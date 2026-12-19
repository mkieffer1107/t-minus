/**
 * The lesson renderer and the code labs' runner, where they can be tested without a browser:
 * when an inline formula may break, and how the Python worker is started again after it fails.
 * (Tap-to-close popovers, keys typed into the search box on a vocabulary question and Enter pressed
 * twice on a problem were checked in headless Chrome.)
 */
import { afterAll, beforeAll, describe, expect, test } from "bun:test";
import type { RunResult } from "../src/core/codelab";
import { formulaWraps } from "../src/app/content/Tex";

describe("inline formulas", () => {
  test("a formula narrower than its line keeps to one piece", () => {
    expect(formulaWraps(120, 358)).toBe(false);
    expect(formulaWraps(353, 358)).toBe(false);
  });

  test("a formula as wide as its line, or wider, may break (with room for a full stop after it)", () => {
    expect(formulaWraps(355, 358)).toBe(true);
    expect(formulaWraps(504, 358)).toBe(true);
  });

  test("a line that is not displayed decides nothing", () => {
    expect(formulaWraps(504, 0)).toBe(false);
  });
});

// ───────────────────────────── the Python runner ─────────────────────────────

/** A stand-in for the browser's Worker: records what it is sent and lets the test fail or answer it. */
class FakeWorker {
  static all: FakeWorker[] = [];
  onmessage: ((e: { data: unknown }) => void) | null = null;
  onerror: ((e: { message: string; preventDefault(): void }) => void) | null = null;
  sent: { id: number }[] = [];
  terminated = false;
  constructor() {
    FakeWorker.all.push(this);
  }
  postMessage(m: { id: number }) {
    this.sent.push(m);
  }
  terminate() {
    this.terminated = true;
  }
  fail(message: string) {
    this.onerror?.({ message, preventDefault() {} });
  }
  answer(id: number, result: RunResult) {
    this.onmessage?.({ data: { type: "started", id } });
    this.onmessage?.({ data: { type: "done", id, result } });
  }
}

describe("code lab runner", () => {
  const real = (globalThis as { Worker?: unknown }).Worker;
  beforeAll(() => {
    (globalThis as { Worker?: unknown }).Worker = FakeWorker;
  });
  afterAll(() => {
    (globalThis as { Worker?: unknown }).Worker = real;
  });

  const plan = { setup: [], code: "print(1)" };
  const ok: RunResult = { ok: true, plots: [], axes: {}, ms: 1 };

  test("a worker that failed to start is replaced on the next run, not waited on", async () => {
    const { runPython } = await import("../src/app/codelab/runner");
    FakeWorker.all = [];
    const first = runPython(plan, { timeoutMs: 1000 });
    expect(FakeWorker.all).toHaveLength(1);
    FakeWorker.all[0]!.fail("network error");
    const r1 = await first.result;
    expect(r1.crashed).toBe("network error");
    expect(FakeWorker.all[0]!.terminated).toBe(true);

    const second = runPython(plan, { timeoutMs: 1000 });
    expect(FakeWorker.all).toHaveLength(2);
    const w = FakeWorker.all[1]!;
    w.answer(w.sent[0]!.id, ok);
    expect((await second.result).ok).toBe(true);
  });

  test("a new run stops the one before it, and a healthy worker is kept", async () => {
    const { runPython } = await import("../src/app/codelab/runner");
    FakeWorker.all = [];
    const a = runPython(plan, { timeoutMs: 1000 });
    const w = FakeWorker.all.at(-1);
    const b = runPython(plan, { timeoutMs: 1000 });
    expect((await a.result).crashed).toBe("stopped");
    const now = FakeWorker.all.at(-1)!;
    now.answer(now.sent.at(-1)!.id, ok);
    expect((await b.result).ok).toBe(true);
    // The stopped run's worker was taken down with it; the next run uses the newest one.
    if (w) expect(w === now || w.terminated).toBe(true);
    const c = runPython(plan, { timeoutMs: 1000 });
    expect(FakeWorker.all.at(-1)).toBe(now);
    now.answer(now.sent.at(-1)!.id, ok);
    expect((await c.result).ok).toBe(true);
  });
});
