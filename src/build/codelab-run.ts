/**
 * Run code-step plans under Bun, each in its own worker with a time limit: what `bun run check`
 * uses to prove every reference solution passes its own checks, and what the tests use.
 */
import { TIME_LIMIT_MS, type CodePlan, type RunMessage, type RunResult } from "../core/codelab";

export interface IsolatedResult extends RunResult {
  /** Every line printed, in order. */
  output: string[];
}

export function runIsolated(plan: CodePlan, timeoutMs = TIME_LIMIT_MS): Promise<IsolatedResult> {
  return new Promise((resolve) => {
    const worker = new Worker(new URL("./codelab-worker.ts", import.meta.url).href);
    const output: string[] = [];
    let settled = false;
    const finish = (r: RunResult) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      worker.terminate();
      resolve({ ...r, output });
    };
    // The clock starts once the interpreter has loaded (a cold load is not the code's fault); a
    // separate, generous limit covers the load itself.
    const timeout = (ms: number) => setTimeout(() => finish({ ok: false, plots: [], axes: {}, timedOut: true, ms }), ms);
    let timer = timeout(timeoutMs + 20000);
    worker.onmessage = (e: MessageEvent<RunMessage>) => {
      const m = e.data;
      if (m.type === "started") {
        clearTimeout(timer);
        timer = timeout(timeoutMs);
      } else if (m.type === "out") for (const l of m.lines) output.push(l.text);
      else finish(m.result);
    };
    worker.onerror = (e) => finish({ ok: false, plots: [], axes: {}, crashed: e.message, ms: 0 });
    worker.postMessage({ id: 1, plan });
  });
}
