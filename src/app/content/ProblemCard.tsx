/**
 * One problem: prompt → answer → feedback → worked solution.
 *
 *  - Numeric answers accept numbers or expressions (`3413*ln(6.66)`).
 *  - Symbolic answers are compared with the reference at random points.
 *    They are written in the equation field (MathField.tsx).
 *  - A problem in steps is answered part by part; its credit is the mean of its parts'.
 *  - Self-graded answers reveal a model answer with a checklist.
 *  - Two tries. First-try right = full credit, second try = half, otherwise none.
 *    Input that cannot be parsed never costs a try, nor does checking the same wrong answer again
 *    (Enter pressed twice).
 */
import { useEffect, useMemo, useRef, useState } from "react";
import { formatNumber } from "../../core/format";
import { serialize } from "../../core/mathfield";
import { answerText, check, evalLearnerNumber } from "../../core/problem";
import type { ProblemInstance } from "../../core/types";
import { Icon } from "../ui/Icon";
import { Blocks } from "./Blocks";
import { EMPTY, MathField, symbolTex, type Field } from "./MathField";
import { Remark, Tex } from "./Tex";

export interface ProblemOutcome {
  credit: number;
  tries: number;
  ms: number;
  given: string;
}

type Phase =
  | { k: "answering"; tries: number; feedback?: string; error?: string; /** the answer just marked wrong */ last?: string }
  | { k: "revealed" } // self-graded: model answer shown, waiting for the self-rating
  | { k: "done"; credit: number; how: "right" | "wrong" | "gave-up" | "self" };

const LEVEL = ["", "Warm-up", "Standard", "Challenge"];

interface CardProps {
  inst: ProblemInstance;
  /** e.g. "Quick check" or "Problem 3 of 7". */
  kicker?: string;
  /** Fired exactly once, when the problem is resolved. */
  onDone?: (o: ProblemOutcome) => void;
  /** If given, a continue button appears once resolved. */
  onNext?: () => void;
  nextLabel?: string;
  autoFocus?: boolean;
  compact?: boolean;
  /** One part of a problem in steps. */
  part?: boolean;
}

export function ProblemCard(props: CardProps) {
  return props.inst.steps ? <StepsCard {...props} steps={props.inst.steps} /> : <SingleCard {...props} />;
}

function Head({ kicker, level }: { kicker: string; level?: number }) {
  return (
    <header className="problem-head">
      <span className="problem-kicker">{kicker}</span>
      {!!level && LEVEL[level] && <span className="problem-level" data-level={level}>{LEVEL[level]}</span>}
    </header>
  );
}

/** Each part opens when the one before it is settled, right or not: a slip early on does not cost the rest. */
function StepsCard({ inst, steps, kicker, onDone, onNext, nextLabel = "Continue", autoFocus = false, compact = false }: CardProps & { steps: ProblemInstance[] }) {
  const [outcomes, setOutcomes] = useState<ProblemOutcome[]>([]);
  const nextBtn = useRef<HTMLButtonElement>(null);
  const done = outcomes.length === steps.length;
  const credit = outcomes.reduce((n, o) => n + o.credit, 0) / steps.length;
  const settle = (o: ProblemOutcome) => {
    const all = [...outcomes, o];
    setOutcomes(all);
    if (all.length < steps.length) return;
    onDone?.({
      credit: all.reduce((n, x) => n + x.credit, 0) / all.length,
      tries: Math.max(...all.map((x) => x.tries)),
      ms: all.reduce((n, x) => n + x.ms, 0),
      given: all.map((x) => x.given).join(" ; ").slice(0, 200),
    });
  };
  useEffect(() => {
    if (done && onNext) nextBtn.current?.focus();
  }, [done, onNext]);
  return (
    <section className={`problem problem-steps${compact ? " problem-compact" : ""}`} data-state={done ? (credit === 1 ? "right" : credit > 0 ? "partial" : "wrong") : undefined}>
      <Head kicker={kicker ?? "Problem"} level={inst.level} />
      <div className="problem-prompt"><Blocks blocks={inst.prompt} /></div>
      {steps.slice(0, outcomes.length + 1).map((s, i) => (
        <SingleCard key={s.id} inst={s} part kicker={`Step ${i + 1} of ${steps.length}`} autoFocus={i > 0 || autoFocus} onDone={settle} />
      ))}
      {done && onNext && (
        <div className="verdict-next">
          <button ref={nextBtn} className="btn btn-primary btn-md" onClick={onNext}>
            <span>{nextLabel}</span>
            <Icon name="arrow-right" size={15} />
          </button>
        </div>
      )}
    </section>
  );
}

function SingleCard({ inst, kicker, onDone, onNext, nextLabel = "Continue", autoFocus = false, compact = false, part = false }: CardProps) {
  const [phase, setPhase] = useState<Phase>({ k: "answering", tries: 0 });
  const [typed, setValue] = useState("");
  const [field, setField] = useState<Field>(EMPTY);
  // A formula is written in the equation field, and so is a number that follows from one.
  const drawn = inst.type === "expression" || (part && inst.type === "numeric");
  const written = useMemo(() => serialize(field.row), [field]);
  const value = drawn ? written.text : typed;
  const [hints, setHints] = useState(0);
  const [showSolution, setShowSolution] = useState(false);
  const started = useRef(performance.now());
  const input = useRef<HTMLInputElement>(null);
  const nextBtn = useRef<HTMLButtonElement>(null);

  const finish = (credit: number, how: Extract<Phase, { k: "done" }>["how"], tries: number) => {
    setPhase({ k: "done", credit, how });
    setShowSolution(how !== "right");
    onDone?.({ credit, tries, ms: Math.round(performance.now() - started.current), given: value.trim().slice(0, 200) });
  };

  const submit = () => {
    if (phase.k !== "answering") return;
    if (phase.last !== undefined && value.trim() === phase.last) {
      setPhase({ ...phase, error: "That is the answer you just tried. Change it, then check again." });
      return;
    }
    if (drawn && written.gap) {
      setPhase({ ...phase, error: "There's an empty box left to fill in." });
      return;
    }
    const r = check(value, inst);
    if (r.error) {
      setPhase({ ...phase, error: r.error });
      return;
    }
    const tries = phase.tries + 1;
    if (r.ok) finish(tries === 1 ? 1 : 0.5, "right", tries);
    else if (tries >= 2) finish(0, "wrong", tries);
    else {
      setPhase({ k: "answering", tries, feedback: r.feedback ?? "Not quite. Check your setup and try once more.", last: value.trim() });
      input.current?.select();
    }
  };

  // Move focus to the continue button once resolved so Enter keeps the flow going.
  const done = phase.k === "done";
  useEffect(() => {
    if (done && onNext) nextBtn.current?.focus();
  }, [done, onNext]);

  // Live read-back: what did the app understand?
  const preview = useMemo(() => {
    const v = value.trim();
    if (!v || phase.k !== "answering") return null;
    if (drawn && written.gap) return null;
    if (inst.type === "numeric" && !/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(v)) {
      try {
        return { text: `= ${formatNumber(evalLearnerNumber(v), "5")}` };
      } catch {
        return null;
      }
    }
    return null;
  }, [value, inst.type, phase.k, drawn, written.gap]);

  const ans = answerText(inst);
  const answering = phase.k === "answering";
  const symbols = Object.keys(inst.exprVars ?? {});

  // The read-back, a slip in the writing, or why it was marked wrong.
  const said = (
    <>
      {preview && (
        <div className="answer-preview">
          <span className="answer-preview-label">Read as</span>
          <span className="mono">{preview.text}</span>
        </div>
      )}
      {answering && phase.error && <div className="answer-note" data-tone="warn">{phase.error}</div>}
      {answering && phase.feedback && (
        <div className="answer-note" data-tone="bad">
          <Remark v={phase.feedback} /> <span className="answer-note-dim">One try left.</span>
        </div>
      )}
    </>
  );

  return (
    <section className={`${part ? "problem-part" : "problem"}${compact ? " problem-compact" : ""}`} data-state={done ? (phase.credit === 1 ? "right" : phase.credit > 0 ? "partial" : "wrong") : undefined}>
      <Head kicker={kicker ?? "Problem"} level={part ? undefined : inst.level} />

      <div className="problem-prompt">
        <Blocks blocks={inst.prompt} />
      </div>

      {inst.type !== "self" && (
        <form
          className="answer"
          onSubmit={(e) => {
            e.preventDefault();
            submit();
          }}
        >
          {drawn && (
            <MathField
              value={field}
              onChange={(f) => {
                setField(f);
                if (answering && phase.error) setPhase({ ...phase, error: undefined });
              }}
              onEnter={submit}
              symbols={symbolTex(symbols, inst.symbols)}
              lhs={inst.lhs}
              unit={inst.unit}
              disabled={!answering}
              invalid={answering && !!phase.error}
              autoFocus={autoFocus}
            >
              {said}
            </MathField>
          )}
          <div className="answer-row">
            {!drawn && <div className="answer-field" data-invalid={(answering && phase.error) || undefined} data-locked={!answering || undefined}>
              <input
                ref={input}
                value={value}
                onChange={(e) => {
                  setValue(e.target.value);
                  if (answering && phase.error) setPhase({ ...phase, error: undefined });
                }}
                disabled={!answering}
                autoFocus={autoFocus}
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="off"
                spellCheck={false}
                placeholder="number or expression"
                aria-label="Your answer"
              />
              {inst.unit && <span className="answer-unit">{inst.unit}</span>}
            </div>}
            {answering && (
              <button type="submit" className="btn btn-primary btn-md answer-check" disabled={!value.trim()}>
                Check
              </button>
            )}
          </div>
          {!drawn && said}
        </form>
      )}

      {inst.type === "self" && phase.k === "answering" && (
        <div className="selfgrade">
          <textarea
            className="selfgrade-text"
            rows={3}
            placeholder="Write your answer here (or on paper), then compare."
            value={value}
            onChange={(e) => setValue(e.target.value)}
            autoFocus={autoFocus}
          />
          <button className="btn btn-default btn-md" onClick={() => setPhase({ k: "revealed" })}>
            Compare with a model answer
          </button>
        </div>
      )}

      {answering && (inst.hints.length > 0 || inst.type !== "self") && (
        <div className="problem-aids">
          {inst.hints.length > hints && (
            <button className="link-btn" onClick={() => setHints(hints + 1)}>
              {hints === 0 ? "Show a hint" : "Another hint"}
              {inst.hints.length > 1 && <span className="dim">({hints + 1} of {inst.hints.length})</span>}
            </button>
          )}
          {inst.type !== "self" && (
            <button className="link-btn" onClick={() => finish(0, "gave-up", phase.tries)}>
              I'm stuck, show me the solution
            </button>
          )}
        </div>
      )}

      {hints > 0 && (
        <div className="hints">
          {inst.hints.slice(0, hints).map((h, i) => (
            <div key={i} className="hint">
              <span className="hint-label">Hint{inst.hints.length > 1 ? ` ${i + 1}` : ""}</span>
              <div><Blocks blocks={h} /></div>
            </div>
          ))}
        </div>
      )}

      {phase.k === "revealed" && (
        <div className="selfgrade-review">
          {value.trim() && (
            <div className="think-mine">
              <span className="think-mine-label">You wrote</span>
              {value}
            </div>
          )}
          <div className="solution">
            <div className="solution-head">Model answer</div>
            <Blocks blocks={inst.solution} />
            {inst.rubric.length > 0 && (
              <>
                <div className="solution-head rubric-head">A complete answer mentions</div>
                <ul className="rubric">
                  {inst.rubric.map((r, i) => (
                    <li key={i}><Blocks blocks={r} /></li>
                  ))}
                </ul>
              </>
            )}
          </div>
          <div className="selfgrade-rate">
            <span>How did yours compare? Be honest; it only tunes what you see next.</span>
            <div className="selfgrade-buttons">
              <button className="btn btn-default btn-md" onClick={() => finish(1, "self", 1)}>Got it</button>
              <button className="btn btn-default btn-md" onClick={() => finish(0.5, "self", 1)}>Partly</button>
              <button className="btn btn-default btn-md" onClick={() => finish(0, "self", 1)}>Missed it</button>
            </div>
          </div>
        </div>
      )}

      {phase.k === "done" && (
        <div className="verdict" data-tone={phase.how === "gave-up" ? "neutral" : phase.credit === 1 ? "good" : phase.credit > 0 ? "partial" : "bad"}>
          <div className="verdict-main">
            <span className="verdict-text">
              {phase.how === "right" && phase.credit === 1 && "Correct."}
              {phase.how === "right" && phase.credit < 1 && "Correct on the second try."}
              {phase.how === "wrong" && "Not this time."}
              {phase.how === "gave-up" && (part ? "Here is how it goes. The next step starts from this result." : "Study the solution; a fresh version will come back later.")}
              {phase.how === "self" && (phase.credit === 1 ? "Marked as got it." : phase.credit > 0 ? "Marked as partly right." : "Marked as missed.")}
            </span>
            {inst.type !== "self" && (
              <span className="verdict-answer">
                Answer: <Tex v={inst.lhs && inst.type === "expression" ? `${inst.lhs} = ${ans.tex}` : ans.tex} />
                {ans.unit && <span className="verdict-unit">{/^°(?!C)/.test(ans.unit) ? "" : " "}{ans.unit}</span>}
              </span>
            )}
          </div>
          {inst.type !== "self" &&
            (showSolution ? (
              <div className="solution">
                <div className="solution-head">Worked solution</div>
                <Blocks blocks={inst.solution} />
              </div>
            ) : (
              <button className="link-btn verdict-show" onClick={() => setShowSolution(true)}>
                <Icon name="chevron-right" size={13} /> Show the worked solution
              </button>
            ))}
          {onNext && (
            <div className="verdict-next">
              <button ref={nextBtn} className="btn btn-primary btn-md" onClick={onNext}>
                <span>{nextLabel}</span>
                <Icon name="arrow-right" size={15} />
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
