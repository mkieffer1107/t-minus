/**
 * A multiple-choice question on one glossary term, for the Practice page: either "which of these describes
 * <term>?" over four short definitions, or "which term is this?" over four names. The other three come from the
 * same lesson, of the same kind where there are enough, so that they are things the learner has met alongside it.
 * Nothing is authored for these: the question is made from the glossary.
 */
import { useEffect, useMemo, useRef, useState } from "react";
import { makeRng } from "../../core/rng";
import type { Block, LessonContent, TermShort } from "../../core/types";
import { href } from "../router";
import { Icon } from "../ui/Icon";
import { Blocks } from "./Blocks";
import type { ProblemOutcome } from "./ProblemCard";
import { capitalize } from "./Term";
import { FormulaLine } from "./Tex";

export interface TermCard {
  term: TermShort;
  /** What the learner picks: the term's meaning among four, or its name among four. */
  ask: "meaning" | "name";
  options: TermShort[];
  answer: number;
}

/** The question for a term, the same every time for the same seed; null if the lesson has too few other terms. */
export function makeTermCard(content: LessonContent, termId: string, seed: number): TermCard | null {
  const term = content.terms[termId];
  if (!term) return null;
  const others = Object.values(content.terms).filter((o) => o.id !== termId && o.term.toLowerCase() !== term.term.toLowerCase());
  if (others.length < 3) return null;
  const rng = makeRng(seed);
  const alike = rng.shuffle(others.filter((o) => o.kind === term.kind));
  const rest = rng.shuffle(others.filter((o) => o.kind !== term.kind));
  const options = rng.shuffle([term, ...[...alike, ...rest].slice(0, 3)]);
  return { term, ask: rng.next() < 0.5 ? "meaning" : "name", options, answer: options.indexOf(term) };
}

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
/** A definition with the term's own name (and its other names) blanked, so that it cannot be matched by eye. */
function blanked(blocks: Block[], t: TermShort): Block[] {
  const names = [t.term, ...(t.aka ?? [])].filter((n) => n.length > 2).sort((a, b) => b.length - a.length);
  if (!names.length) return blocks;
  const re = new RegExp(`\\b(?:${names.map(escape).join("|")})(?:s|es)?\\b`, "gi");
  const walk = (node: unknown): unknown => {
    if (Array.isArray(node)) return node.map(walk);
    if (!node || typeof node !== "object") return node;
    const o = node as Record<string, unknown>;
    if (o.t === "text" && typeof o.v === "string") return { ...o, v: o.v.replace(re, "[…]") };
    return Object.fromEntries(Object.entries(o).map(([k, v]) => [k, walk(v)]));
  };
  return walk(blocks) as Block[];
}

const KEYS = ["A", "B", "C", "D"];

export function TermChoice({
  card, kicker, onDone, onNext, nextLabel = "Continue",
}: {
  card: TermCard;
  kicker?: string;
  onDone?: (o: ProblemOutcome) => void;
  onNext?: () => void;
  nextLabel?: string;
}) {
  const [picked, setPicked] = useState<number | null>(null);
  const started = useRef(performance.now());
  const nextBtn = useRef<HTMLButtonElement>(null);
  const done = picked !== null;
  const right = picked === card.answer;
  const meanings = useMemo(() => card.options.map((o) => blanked(o.short, o)), [card]);
  const shown = useMemo(() => blanked(card.term.short, card.term), [card]);

  const pick = (i: number) => {
    if (done) return;
    setPicked(i);
    onDone?.({ credit: i === card.answer ? 1 : 0, tries: 1, ms: Math.round(performance.now() - started.current), given: card.options[i]!.id });
  };
  // A to D (or 1 to 4) choose; once answered the Next button has the focus, so Enter goes on.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (done || e.metaKey || e.ctrlKey || e.altKey) return;
      // Letters typed into a field (the search box, a note) are not answers.
      const t = e.target as HTMLElement | null;
      if (t && (/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.isContentEditable)) return;
      const i = "abcd".indexOf(e.key.toLowerCase()) >= 0 ? "abcd".indexOf(e.key.toLowerCase()) : "1234".indexOf(e.key);
      if (i >= 0 && i < card.options.length) {
        e.preventDefault();
        pick(i);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [done, card]);
  useEffect(() => {
    if (done) nextBtn.current?.focus();
  }, [done]);

  return (
    <section className="problem choice" data-state={done ? (right ? "right" : "wrong") : undefined}>
      <header className="problem-head">
        <span className="problem-kicker">{kicker ?? "Vocabulary"}</span>
        <span className="problem-level">Vocabulary</span>
      </header>
      <div className="problem-prompt">
        {card.ask === "meaning" ? (
          <p>
            Which of these describes <strong>{card.term.term}</strong>?
          </p>
        ) : (
          <>
            <p>Which term is this?</p>
            <div className="choice-shown">
              <Blocks blocks={shown} />
            </div>
          </>
        )}
      </div>
      <ol className="choice-list">
        {card.options.map((o, i) => (
          <li key={o.id}>
            <button
              type="button"
              className="choice-option"
              disabled={done}
              data-picked={picked === i || undefined}
              data-answer={(done && i === card.answer) || undefined}
              onClick={() => pick(i)}
            >
              <span className="choice-key">{KEYS[i]}</span>
              <span className="choice-body">{card.ask === "meaning" ? <Blocks blocks={meanings[i]!} /> : capitalize(o.term)}</span>
              {done && i === card.answer && <Icon name="check" size={14} strokeWidth={2.2} className="choice-mark" />}
            </button>
          </li>
        ))}
      </ol>
      {done && (
        <div className="verdict" data-tone={right ? "good" : "bad"}>
          <div className="verdict-main">
            <span className="verdict-text">{right ? "Correct." : "Not this time."}</span>
            <span className="verdict-answer">
              {capitalize(card.term.term)}:{" "}
              <a className="lesson-link" href={href(`/glossary/${card.term.id}`)} target="_blank" rel="noreferrer">
                the full entry
              </a>
            </span>
          </div>
          {card.term.formula && card.ask === "meaning" && <FormulaLine v={card.term.formula} />}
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
