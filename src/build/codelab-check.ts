/**
 * `bun run check` for coding labs: run every code step's reference solution against its own
 * checks, in the same MicroPython the site ships, and the untouched starter too.
 *
 *   error    the solution raises, times out, or fails one of its checks; the starter does not parse
 *   warning  the starter already passes every check (the step would tick itself unread),
 *            or the solution uses more than half its time limit
 */
import { TIME_LIMIT_MS, type CodePlan } from "../core/codelab";
import type { CodeStepBlock } from "../core/types";
import { runIsolated } from "./codelab-run";
import type { Diagnostics } from "./diagnostics";
import { inlineText } from "./text";

/** The plan for a step as `bun run check` runs it: earlier steps by their reference solutions. */
export function referencePlan(b: CodeStepBlock, code: string): CodePlan {
  return {
    setup: b.uses.map((u) => ({ label: `step ${u.step}`, code: u.solution })),
    code,
    checks: b.checks.map((c) => ({ name: inlineText(c.name), code: c.code })),
  };
}

export async function checkCodeSteps(
  lessons: { file: string; codeSteps: { block: CodeStepBlock; line: number }[] }[],
  diag: Diagnostics,
  concurrency = 4,
): Promise<{ steps: number; ms: number }> {
  const t0 = performance.now();
  const jobs = lessons.flatMap((l) => l.codeSteps.map((c) => ({ file: l.file, ...c })));
  let next = 0;
  const work = async () => {
    while (next < jobs.length) {
      const { file, block: b, line } = jobs[next++]!;
      const limit = (b.timeout ?? TIME_LIMIT_MS / 1000) * 1000;
      const where = `code-step "${b.id}"`;
      const sol = await runIsolated(referencePlan(b, b.solution), limit);
      if (sol.timedOut) diag.error(file, `${where}: the reference solution did not finish within ${limit / 1000} s.`, line);
      else if (sol.crashed) diag.error(file, `${where}: the interpreter failed: ${sol.crashed}`, line);
      else if (sol.error) {
        const who = sol.error.where === "setup" ? `the reference code of ${sol.error.label}` : "the reference solution";
        diag.error(file, `${where}: ${who} raises an error:\n${sol.error.traceback}`, line);
      } else {
        for (const c of sol.checks ?? []) {
          if (!c.ok) diag.error(file, `${where}: the reference solution fails the check "${c.name}": ${c.message}`, line);
        }
        if (sol.ms > limit / 2) {
          diag.warn(file, `${where}: the reference solution takes ${(sol.ms / 1000).toFixed(1)} s of its ${limit / 1000} s limit; a reader's slower code may run out of time (raise \`timeout\`).`, line);
        }
      }
      const start = await runIsolated(referencePlan(b, b.starter), limit);
      if (start.error?.where === "code" && /^(SyntaxError|IndentationError)/.test(start.error.message)) {
        diag.error(file, `${where}: the starter does not parse: ${start.error.message} (line ${start.error.line ?? "?"}).`, line);
      } else if (start.ok && start.checks?.length && start.checks.every((c) => c.ok)) {
        diag.warn(file, `${where}: the untouched starter already passes every check, so the step would tick itself.`, line);
      }
    }
  };
  await Promise.all(Array.from({ length: Math.min(concurrency, jobs.length) }, work));
  return { steps: jobs.length, ms: performance.now() - t0 };
}
