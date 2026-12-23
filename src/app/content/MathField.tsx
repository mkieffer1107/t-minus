/**
 * A field for writing a formula the way it looks on paper: "/" starts a fraction, "^" an exponent, and names such
 * as `sqrt`, `ln` or `m0` turn into their symbols. Under it are keys for the same things, which on a phone take the
 * place of the keyboard. What the keys do is in src/core/mathfield.ts; this file draws it.
 */
import { Fragment, useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import { nameToTex } from "../../core/expr";
import {
  EMPTY, fromText, move, serialize, typeChar, typeFunction, typeSymbol, type Atom, type Field, type Move, type Row, type Slot, type Step,
} from "../../core/mathfield";
import { Tex } from "./Tex";

const KEYS: Record<string, Move> = {
  ArrowLeft: "left", ArrowRight: "right", ArrowUp: "up", ArrowDown: "down", Home: "home", End: "end", Backspace: "backspace", Delete: "delete",
};
const FN_LABEL: Record<string, ReactNode> = {
  log: "ln", asin: <>sin<sup>−1</sup></>, acos: <>cos<sup>−1</sup></>, atan: <>tan<sup>−1</sup></>,
  arcsin: <>sin<sup>−1</sup></>, arccos: <>cos<sup>−1</sup></>, arctan: <>tan<sup>−1</sup></>, log10: <>log<sub>10</sub></>, log2: <>log<sub>2</sub></>,
};

/** Behind "More functions": always the same set, so that it says nothing about the answer. */
const MORE: [string, string][] = [
  ["tan", "tangent"], ["asin", "inverse sine"], ["acos", "inverse cosine"], ["atan", "inverse tangent"],
  ["log10", "logarithm to base 10"], ["log2", "logarithm to base 2"], ["abs", "absolute value"],
];

const KEY_TEX: Record<string, string> = {
  tan: "\\tan", asin: "\\sin^{-1}", acos: "\\cos^{-1}", atan: "\\tan^{-1}", log10: "\\log_{10}", log2: "\\log_2", abs: "|x|",
};

export function MathField({
  value, onChange, onEnter, symbols, lhs, unit, disabled = false, invalid = false, autoFocus = false, label = "Your answer", children,
}: {
  value: Field;
  onChange: (f: Field) => void;
  onEnter: () => void;
  /** The problem's symbols: name → how it is drawn (TeX). */
  symbols: Record<string, string>;
  /** What the answer is equal to, set before the field. */
  lhs?: string;
  unit?: string;
  disabled?: boolean;
  invalid?: boolean;
  autoFocus?: boolean;
  label?: string;
  /** What there is to say about the answer: set right under it, above the keys. */
  children?: ReactNode;
}) {
  const box = useRef<HTMLDivElement>(null);
  const [focus, setFocus] = useState(false);
  /** The keys come with the first visit to the field and stay, so the page does not jump each time it is left. */
  const [keys, setKeys] = useState(autoFocus);
  const [more, setMore] = useState(false);
  const names = Object.keys(symbols);
  // Two keys can come faster than React draws: always work on the newest state.
  const latest = useRef(value);
  latest.current = value;
  const change = (g: (f: Field) => Field) => {
    if (disabled) return;
    const next = g(latest.current);
    if (next === latest.current) return;
    latest.current = next;
    onChange(next);
  };

  useEffect(() => {
    if (autoFocus) box.current?.focus({ preventScroll: true });
  }, [autoFocus]);

  // A long formula scrolls inside its field; keep the cursor in sight.
  useLayoutEffect(() => {
    const el = box.current;
    const caret = el?.querySelector(".mf-caret");
    if (!el || !caret) return;
    const a = el.getBoundingClientRect();
    const b = caret.getBoundingClientRect();
    if (b.left < a.left + 8) el.scrollLeft -= a.left + 8 - b.left;
    else if (b.right > a.right - 8) el.scrollLeft += b.right - a.right + 8;
  });

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.metaKey || e.ctrlKey) {
      if (e.key === "Backspace") change((f) => move(f, "clear"));
      else return;
    } else if (e.key === "Enter") onEnter();
    else if (KEYS[e.key]) change((f) => move(f, KEYS[e.key]!));
    else if (e.key.length === 1) change((f) => typeChar(f, e.key, names));
    else return;
    e.preventDefault();
  };

  const place = (e: PointerEvent) => {
    if (disabled) return;
    const target = e.target as HTMLElement;
    const atom = target.closest<HTMLElement>("[data-atom]");
    const slot = target.closest<HTMLElement>("[data-slot]");
    // The innermost of the two that was hit.
    if (atom && (!slot || slot.contains(atom))) {
      const steps = readPath(atom.dataset.atom!);
      const i = steps.pop()!.i;
      const r = atom.getBoundingClientRect();
      change((f) => ({ row: f.row, path: steps, at: i + (e.clientX > r.left + r.width / 2 ? 1 : 0) }));
    } else if (slot) {
      const steps = readPath(slot.dataset.slot!);
      const r = slot.getBoundingClientRect();
      change((f) => {
        const end = move({ row: f.row, path: steps, at: 0 }, "home");
        const len = steps.reduce<Row>((row, p) => slotRow(row[p.i]!, p.s), f.row).length;
        return { ...end, path: steps, at: e.clientX > r.left + r.width / 2 ? len : 0 };
      });
    } else change((f) => move(f, "end"));
  };

  const press = (g: (f: Field) => Field) => {
    change(g);
    box.current?.focus({ preventScroll: true });
  };
  const type = (s: string) => () => press((f) => [...s].reduce((x, c) => typeChar(x, c, names), f));
  const fn = (v: string) => () => press((f) => typeFunction(f, v));
  const go = (m: Move) => () => press((f) => move(f, m));

  const empty = !value.row.length;
  return (
    <div className="mf-wrap">
      <div className="mf-line">
        {lhs && <span className="mf-lhs"><Tex v={`${lhs} =`} /></span>}
        <div
          ref={box}
          className="mf"
          role="textbox"
          aria-label={label}
          aria-disabled={disabled || undefined}
          tabIndex={disabled ? -1 : 0}
          data-focus={(focus && !disabled) || undefined}
          data-invalid={invalid || undefined}
          data-locked={disabled || undefined}
          onFocus={() => { setFocus(true); setKeys(true); }}
          onBlur={() => setFocus(false)}
          onKeyDown={onKeyDown}
          onPointerDown={place}
          onPaste={(e) => {
            const f = fromText(e.clipboardData.getData("text"));
            if (f && empty) change(() => f);
            e.preventDefault();
          }}
        >
          <span className="sr-only">{serialize(value.row).text}</span>
          <span aria-hidden="true" className="mf-root">
            <RowView row={value.row} path={[]} caret={focus && !disabled ? value : null} symbols={symbols} />
            {empty && !focus && <span className="mf-placeholder">Tap here and write a formula</span>}
          </span>
        </div>
        {unit && <span className="answer-unit">{unit}</span>}
      </div>
      {children}
      {keys && !disabled && (
        // The field keeps the focus while the keys are used.
        <div className="mf-keys" onPointerDown={(e) => e.preventDefault()}>
          {names.length > 0 && (
            <div className="mf-symbols">
              {names.map((n) => (
                <button key={n} type="button" tabIndex={-1} className="mf-key" aria-label={n} onClick={() => press((f) => typeSymbol(f, n))}>
                  <Tex v={symbols[n]!} />
                </button>
              ))}
            </div>
          )}
          <div className="mf-pad">
            <Key on={type("7")}>7</Key><Key on={type("8")}>8</Key><Key on={type("9")}>9</Key>
            <Key on={type("/")} label="fraction"><i className="mf-k-frac"><b /><b /></i></Key>
            <Key on={type("²")} label="squared"><Tex v="x^2" /></Key><Key on={type("^")} label="to a power"><Tex v="x^y" /></Key><Key on={fn("sqrt")} label="square root"><Tex v="\sqrt{x}" /></Key>
            <Key on={type("4")}>4</Key><Key on={type("5")}>5</Key><Key on={type("6")}>6</Key>
            <Key on={type("*")} label="times">×</Key><Key on={type("(")} label="open bracket">(</Key><Key on={type(")")} label="close bracket">)</Key><Key on={fn("exp")} label="e to a power"><Tex v="e^x" /></Key>
            <Key on={type("1")}>1</Key><Key on={type("2")}>2</Key><Key on={type("3")}>3</Key>
            <Key on={type("-")} label="minus">−</Key><Key on={fn("ln")}>ln</Key><Key on={fn("sin")}>sin</Key><Key on={fn("cos")}>cos</Key>
            <Key on={type("0")}>0</Key><Key on={type(".")}>.</Key><Key on={type("π")} label="pi"><Tex v="\pi" /></Key>
            <Key on={type("+")} label="plus">+</Key><Key on={go("left")} label="move left">←</Key><Key on={go("right")} label="move right">→</Key><Key on={go("backspace")} label="delete">⌫</Key>
          </div>
          {more && (
            <div className="mf-pad">
              {MORE.map(([v, name]) => <Key key={v} on={fn(v)} label={name}><Tex v={KEY_TEX[v]!} /></Key>)}
            </div>
          )}
          <button type="button" tabIndex={-1} className="link-btn mf-more" aria-expanded={more} onClick={() => { setMore(!more); box.current?.focus({ preventScroll: true }); }}>
            {more ? "Fewer functions" : "More functions"}
          </button>
          <div className="mf-tip">
            <kbd>/</kbd> makes a fraction and <kbd>^</kbd> an exponent. <kbd>→</kbd> steps out of either one.
          </div>
        </div>
      )}
    </div>
  );
}

function Key({ on, label, children }: { on: () => void; label?: string; children: ReactNode }) {
  return <button type="button" tabIndex={-1} className="mf-key" aria-label={label} onClick={on}>{children}</button>;
}

const slotRow = (a: Atom, s: Slot): Row => (a.k === "frac" ? a[s] : (a as { a: Row }).a);
const writePath = (p: Step[]) => p.map((s) => `${s.i}${s.s}`).join(".");
const readPath = (s: string): Step[] => (s ? s.split(".").map((x) => ({ i: parseInt(x, 10), s: x.endsWith("b") ? "b" : "a" })) : []);

/** Symbols drawn as the problem writes them, for names it gives no TeX for. */
export function symbolTex(names: string[], given: Record<string, string> = {}): Record<string, string> {
  return Object.fromEntries(names.map((n) => [n, given[n] ?? nameToTex(n)]));
}

function RowView({ row, path, caret, symbols }: { row: Row; path: Step[]; caret: Field | null; symbols: Record<string, string> }) {
  const mine = caret && writePath(caret.path) === writePath(path) ? caret.at : -1;
  const slot = (i: number, s: Slot, r: Row, cls: string) => {
    const p = [...path, { i, s }];
    return (
      <span className={`mf-slot ${cls}`} data-slot={writePath(p)} data-empty={!r.length || undefined}>
        <RowView row={r} path={p} caret={caret} symbols={symbols} />
      </span>
    );
  };
  return (
    <>
      {row.map((a, i) => (
        <Fragment key={i}>
          {mine === i && <span className="mf-caret" />}
          <span data-atom={writePath([...path, { i, s: "a" }])} className={`mf-${a.k}`}>
            {a.k === "ch" && <Char v={a.v} unary={i === 0 || isOp(row[i - 1]!)} />}
            {a.k === "sym" && <Tex v={symbols[a.v] ?? nameToTex(a.v)} />}
            {a.k === "frac" && <>{slot(i, "a", a.a, "mf-num")}{slot(i, "b", a.b, "mf-den")}<span className="mf-strut">&#8203;</span></>}
            {a.k === "sup" && slot(i, "a", a.a, "mf-exp")}
            {a.k === "par" && <Brackets>{slot(i, "a", a.a, "mf-in")}</Brackets>}
            {a.k === "fn" && a.v === "sqrt" && (
              <><svg className="mf-radical" viewBox="0 0 10 20" preserveAspectRatio="none"><path d="M0 12 L2.5 10.5 L6 19 L10 0.5" /></svg>{slot(i, "a", a.a, "mf-under")}</>
            )}
            {a.k === "fn" && a.v !== "sqrt" && <><span className="mf-name">{FN_LABEL[a.v] ?? a.v}</span><Brackets>{slot(i, "a", a.a, "mf-in")}</Brackets></>}
          </span>
        </Fragment>
      ))}
      {mine === row.length && <span className="mf-caret" />}
      {!row.length && path.length > 0 && <span className="mf-hole" />}
    </>
  );
}

const isOp = (a: Atom) => a.k === "ch" && /[-+*=,]/.test(a.v);

function Char({ v, unary }: { v: string; unary: boolean }) {
  if (/[-+*=]/.test(v)) return <span className={unary ? undefined : "mf-op"}>{v === "-" ? "−" : v === "*" ? "·" : v}</span>;
  return /[A-Za-z]/.test(v) ? <span className="mf-letter">{v}</span> : <>{v}</>;
}

/** Brackets as tall as what they hold. */
function Brackets({ children }: { children: ReactNode }) {
  return (
    <span className="mf-brackets">
      <svg className="mf-bracket" viewBox="0 0 6 20" preserveAspectRatio="none"><path d="M5 0.5 Q-1.5 10 5 19.5" /></svg>
      {children}
      <svg className="mf-bracket mf-bracket-r" viewBox="0 0 6 20" preserveAspectRatio="none"><path d="M1 0.5 Q7.5 10 1 19.5" /></svg>
    </span>
  );
}

export { EMPTY };
export type { Field };
