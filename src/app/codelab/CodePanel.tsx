/**
 * A code step, live: the editor, Run and Check, the output and plots, the checks one by one, hints,
 * the reference solution and reset. Loaded only when a code step scrolls into view (the editor);
 * Python itself (the worker and its .wasm) is fetched on the first Run or Check.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { referencedNames, type RunResult } from "../../core/codelab";
import type { CodeStepBlock } from "../../core/types";
import { Plot, type Series } from "../../widgets/lib/Plot";
import { Blocks, Inlines } from "../content/Blocks";
import { store } from "../store";
import { Icon } from "../ui/Icon";
import { Editor, type EditorHandle } from "./Editor";
import { runPython, type RunHandle } from "./runner";
import { loadCode, saveCode } from "./storage";

type Line = { text: string; err?: boolean };
type Phase = "idle" | "loading" | "running";

const isMac = typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
const MOD = isMac ? "⌘" : "Ctrl+";

function Code({ children }: { children: string }) {
  return <code>{children}</code>;
}

/** "your `euler_step` from step 1" / "the reference `integrate` from step 2 (until yours passes)". */
function UsesLine({ block, lessonId, tick }: { block: CodeStepBlock; lessonId?: string; tick: number }) {
  const direct = useMemo(() => {
    const refs = referencedNames(block.starter);
    return block.uses.map((u) => ({ ...u, names: u.names.filter((n) => refs.has(n)) })).filter((u) => u.names.length);
  }, [block]);
  void tick;
  if (!direct.length) return null;
  const list = (items: typeof direct) => {
    const names = items.flatMap((u) => u.names.map((n, j) => ({ n, step: u.step, last: j === u.names.length - 1 })));
    return names.map((x, i) => (
      <span key={x.n}>
        {i > 0 && (i === names.length - 1 ? " and " : ", ")}
        <Code>{x.n}</Code>
        {x.last && ` (step ${x.step})`}
      </span>
    ));
  };
  const mine = direct.filter((u) => !!(lessonId && loadCode(lessonId, u.id)?.passed));
  const ref = direct.filter((u) => !mine.includes(u));
  return (
    <p className="cl-uses">
      {mine.length > 0 && <>Uses your {list(mine)}</>}
      {mine.length > 0 && ref.length > 0 && ", and "}
      {ref.length > 0 && (
        <>
          {mine.length ? "the reference " : "Uses the reference "}
          {list(ref)} until yours {ref.length > 1 || ref[0]!.names.length > 1 ? "pass" : "passes"}
        </>
      )}
      .
    </p>
  );
}

/** Short tick labels for logarithmic axes: 1e-5 rather than 1.0 × 10⁻⁵. */
const sci = (v: number) => (v >= 0.01 && v < 1e4 ? String(Number(v.toPrecision(2))) : v.toExponential(0).replace("e+", "e"));

function plotSeries(r: RunResult): { series: Series[]; logx: boolean; logy: boolean } {
  const logx = !!r.axes.logx;
  const logy = !!r.axes.logy;
  const series = r.plots.map((s) => ({
    label: s.label,
    points: s.x
      .map((x, i) => [x, s.y[i]!] as const)
      .filter(([x, y]) => Number.isFinite(x) && (!logx || x > 0) && (!logy || !Number.isFinite(y) || y > 0)),
  }));
  return { series, logx, logy };
}

export default function CodePanel({ block, lessonId }: { block: CodeStepBlock; lessonId?: string }) {
  const saved = useMemo(() => (lessonId ? loadCode(lessonId, block.id) : null), [lessonId, block.id]);
  const [code, setCode] = useState(saved?.code ?? block.starter);
  const passedRef = useRef<string | undefined>(saved?.passed);
  const [phase, setPhase] = useState<Phase>("idle");
  const [mode, setMode] = useState<"run" | "check">("run");
  const [output, setOutput] = useState<Line[]>([]);
  const [result, setResult] = useState<RunResult | null>(null);
  const [hints, setHints] = useState(0);
  const [solution, setSolution] = useState(false);
  const [undo, setUndo] = useState<string | null>(null);
  const [usesTick, setUsesTick] = useState(0);
  const editor = useRef<EditorHandle>(null);
  const frame = useRef<HTMLDivElement>(null);
  const handle = useRef<RunHandle | null>(null);
  const codeRef = useRef(code);
  codeRef.current = code;

  // Save the code a moment after each edit.
  useEffect(() => {
    if (!lessonId) return;
    const t = setTimeout(() => {
      const prev = loadCode(lessonId, block.id);
      if (prev?.code === code || (!prev && code === block.starter)) return;
      saveCode(lessonId, block.id, { code, passed: passedRef.current });
    }, 400);
    return () => clearTimeout(t);
  }, [code, lessonId, block.id, block.starter]);

  // When an earlier step passes, the "uses your …" line changes.
  useEffect(() => {
    const on = (e: Event) => {
      const d = (e as CustomEvent<{ lesson: string; id: string }>).detail;
      if (d?.lesson === lessonId && block.uses.some((u) => u.id === d.id)) setUsesTick((n) => n + 1);
    };
    window.addEventListener("tminus:code-saved", on);
    return () => window.removeEventListener("tminus:code-saved", on);
  }, [lessonId, block.uses]);

  useEffect(() => () => handle.current?.stop(), []);

  const go = useCallback(
    (m: "run" | "check") => {
      handle.current?.stop();
      const source = codeRef.current;
      setMode(m);
      setOutput([]);
      setResult(null);
      setPhase("loading");
      const plan = {
        setup: block.uses.map((u) => ({
          label: `step ${u.step}`,
          code: (lessonId ? loadCode(lessonId, u.id)?.passed : undefined) ?? u.solution,
        })),
        code: source,
        checks: m === "check" ? block.checks.map((c, i) => ({ name: String(i + 1), code: c.code })) : undefined,
      };
      const h = runPython(plan, {
        timeoutMs: (block.timeout ?? 8) * 1000,
        onStarted: () => setPhase("running"),
        onOutput: (lines) => setOutput((o) => [...o, ...lines]),
      });
      handle.current = h;
      void h.result.then((r) => {
        if (handle.current !== h) return;
        handle.current = null;
        setPhase("idle");
        setResult(r);
        const allPass = m === "check" && r.ok && !!r.checks?.length && r.checks.every((c) => c.ok);
        if (allPass && lessonId) {
          passedRef.current = source;
          saveCode(lessonId, block.id, { code: source, passed: source });
          const key = `auto:${block.report}`;
          if (!store.getSnapshot().state.lessons[lessonId]?.steps[key]) {
            store.log({ type: "lab_step", lesson: lessonId, step: key, done: true });
          }
        }
      });
    },
    [block, lessonId],
  );

  const stop = () => handle.current?.stop();
  const busy = phase !== "idle";

  const reset = () => {
    setUndo(codeRef.current);
    editor.current?.setDoc(block.starter);
    setResult(null);
    setOutput([]);
  };
  const restore = () => {
    if (undo === null) return;
    editor.current?.setDoc(undo);
    setUndo(null);
  };
  const takeSolution = () => {
    setUndo(codeRef.current);
    editor.current?.setDoc(block.solution);
  };

  const errorLine = result?.error?.where === "code" ? result.error.line : undefined;
  const checks = result?.checks;
  const passed = checks?.filter((c) => c.ok).length ?? 0;
  const plot = result && result.plots.length ? plotSeries(result) : null;
  const showOut = output.length > 0 || !!result?.error || !!result?.timedOut || !!result?.crashed || !!result?.truncated;

  let status: React.ReactNode = null;
  if (phase === "loading") status = "Starting Python…";
  else if (phase === "running") status = mode === "check" ? "Checking…" : "Running…";
  else if (result?.timedOut) status = <span data-tone="bad">Stopped after {(block.timeout ?? 8)} s</span>;
  else if (result?.crashed === "stopped") status = "Stopped";
  else if (result?.crashed) status = <span data-tone="bad">Python failed</span>;
  else if (result?.error) status = <span data-tone="bad">{result.error.where === "code" && result.error.line ? `Error on line ${result.error.line}` : "Error"}</span>;
  else if (checks) {
    status =
      passed === checks.length ? (
        <span data-tone="good">All {checks.length} checks pass</span>
      ) : (
        <span data-tone="bad">
          {passed} of {checks.length} checks pass
        </span>
      );
  } else if (result) status = `Ran in ${result.ms < 1000 ? `${Math.max(1, Math.round(result.ms))} ms` : `${(result.ms / 1000).toFixed(1)} s`}`;

  return (
    <div className="cl" data-busy={busy || undefined}>
      <UsesLine block={block} lessonId={lessonId} tick={usesTick} />
      <div className="cl-frame" ref={frame} tabIndex={-1} aria-label={`Code for step ${block.step}`}>
        <div className="cl-head">
          <span className="cl-label">Python</span>
          <span className="cl-keys">
            {MOD}Enter runs · Esc leaves the editor
          </span>
        </div>
        <Editor
          ref={editor}
          initial={code}
          onChange={(c) => {
            setCode(c);
            if (undo !== null && c !== block.starter && c !== block.solution) setUndo(null);
          }}
          onRun={() => go("run")}
          onCheck={() => go("check")}
          escapeTo={() => frame.current}
          errorLine={errorLine}
          label={`Python editor, step ${block.step}`}
        />
        <div className="cl-bar">
          {phase === "idle" ? (
            <button type="button" className="btn btn-default btn-sm" onClick={() => go("run")} title={`Run (${MOD}Enter)`}>
              <Icon name="play" size={13} /> Run
            </button>
          ) : (
            <button type="button" className="btn btn-default btn-sm" onClick={stop}>
              <Icon name="x" size={13} /> Stop
            </button>
          )}
          <button type="button" className="btn btn-primary btn-sm" onClick={() => go("check")} disabled={busy} title={`Check (${MOD}Shift+Enter)`}>
            <Icon name="check" size={13} strokeWidth={2} /> Check
          </button>
          <span className="cl-status" role="status" aria-live="polite">
            {status}
          </span>
        </div>
        {showOut && (
          <div className="cl-out">
            {output.length > 0 && (
              <pre className="cl-print">
                {output.map((l, i) => (
                  <span key={i} data-err={l.err || undefined}>
                    {l.text}
                    {"\n"}
                  </span>
                ))}
              </pre>
            )}
            {result?.truncated && <p className="cl-note">Output stopped after {output.length} lines.</p>}
            {result?.error && (
              <div className="cl-error">
                {result.error.where === "setup" ? (
                  <p className="cl-note">
                    The code from {result.error.label} that this step builds on raised an error, so yours did not run. Fix that step first.
                  </p>
                ) : result.error.line ? (
                  <button type="button" className="link-btn cl-goto" onClick={() => editor.current?.focusLine(result.error!.line!)}>
                    Go to line {result.error.line}
                  </button>
                ) : null}
                <pre className="cl-trace">{result.error.traceback}</pre>
              </div>
            )}
            {result?.timedOut && (
              <p className="cl-note" data-tone="bad">
                The code was still running after {(block.timeout ?? 8)} seconds, so Python was stopped. Look for a loop that never ends, or one with far more steps than intended.
              </p>
            )}
            {result?.crashed && result.crashed !== "stopped" && (
              <p className="cl-note" data-tone="bad">
                Python could not run: {result.crashed}
              </p>
            )}
          </div>
        )}
        {plot && (
          <div className="cl-plot">
            <Plot
              series={plot.series}
              height={240}
              x={{ label: result!.axes.xlabel, log: plot.logx, ...(plot.logx ? { format: sci } : {}) }}
              y={{ label: result!.axes.ylabel, log: plot.logy, ...(plot.logy ? { format: sci } : {}) }}
            />
          </div>
        )}
      </div>

      <div className="cl-checks-wrap">
        <span className="cl-label">Checks</span>
        {result?.error && mode === "check" && <span className="cl-checks-note">did not run: the code raised an error first</span>}
        <ol className="cl-checks">
          {block.checks.map((c, i) => {
            const r = checks?.[i];
            return (
              <li key={i} data-state={r ? (r.ok ? "pass" : "fail") : undefined}>
                <span className="cl-mark" aria-label={r ? (r.ok ? "passed" : "failed") : "not run"}>
                  {r ? <Icon name={r.ok ? "check" : "x"} size={13} strokeWidth={2.2} /> : <span className="cl-dot" />}
                </span>
                <span className="cl-check-body">
                  <span className="cl-check-name">
                    <Inlines nodes={c.name} />
                  </span>
                  {r && !r.ok && r.message && (
                    <span className="cl-check-msg">
                      {r.message}
                      {r.line && (
                        <>
                          {" "}
                          <button type="button" className="link-btn" onClick={() => editor.current?.focusLine(r.line!)}>
                            (line {r.line})
                          </button>
                        </>
                      )}
                    </span>
                  )}
                </span>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="problem-aids cl-aids">
        {hints < block.hints.length && (
          <button type="button" className="link-btn" onClick={() => setHints(hints + 1)}>
            {hints === 0 ? "Show a hint" : "Another hint"}
            {block.hints.length > 1 && <span className="dim">({hints + 1} of {block.hints.length})</span>}
          </button>
        )}
        {!solution && (
          <button type="button" className="link-btn" onClick={() => setSolution(true)}>
            Show the reference solution
          </button>
        )}
        {undo !== null ? (
          <button type="button" className="link-btn" onClick={restore}>
            Undo: bring back my code
          </button>
        ) : (
          code !== block.starter && (
            <button type="button" className="link-btn" onClick={reset}>
              Reset to the starter
            </button>
          )
        )}
      </div>
      {hints > 0 && (
        <div className="hints">
          {block.hints.slice(0, hints).map((h, i) => (
            <div key={i} className="hint">
              <span className="hint-label">Hint{block.hints.length > 1 ? ` ${i + 1}` : ""}</span>
              <Blocks blocks={h} />
            </div>
          ))}
        </div>
      )}
      {solution && (
        <div className="cl-solution">
          <div className="cl-solution-head">
            <span className="solution-head">Reference solution</span>
            <button type="button" className="link-btn" onClick={takeSolution}>
              Put it in the editor
            </button>
            <button type="button" className="link-btn" onClick={() => setSolution(false)}>
              Hide
            </button>
          </div>
          <pre className="code-block" data-lang="python">
            <code>{block.solution}</code>
          </pre>
        </div>
      )}
    </div>
  );
}
