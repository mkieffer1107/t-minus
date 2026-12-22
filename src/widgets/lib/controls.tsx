import katex from "katex";
import { isValidElement, useEffect, useId, useMemo, useRef, type CSSProperties, type ReactNode } from "react";
import { typesetNote } from "../../app/content/typeset";
import { formatNumber } from "../../core/format";
import type { Playback } from "./hooks";

/** Inline math for labels: <M>{"I_{sp}"}</M> */
export function M({ children, block = false }: { children: string; block?: boolean }) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(children, { throwOnError: false, displayMode: block, strict: false });
    } catch {
      return children;
    }
  }, [children, block]);
  return <span className={block ? "w-math-block" : "w-math"} dangerouslySetInnerHTML={{ __html: html }} />;
}

export interface FigureProps {
  /** Short title shown above the figure. */
  title?: ReactNode;
  /** One or two sentences: what to try, what to notice. */
  caption?: ReactNode;
  /** Sliders, toggles, buttons. */
  controls?: ReactNode;
  /** Key numbers (use <Readout>). */
  readouts?: ReactNode;
  children: ReactNode;
  /** Kicker label; defaults to "Interactive". */
  kicker?: string;
}

/** The standard frame for every interactive figure. */
export function Figure({ title, caption, controls, readouts, children, kicker = "Interactive" }: FigureProps) {
  // The generic kicker is shown as the book's plain figure tag; meaningful ones (LAB, SIMULATOR) are kept.
  const tag = kicker && kicker.trim().toLowerCase() === "interactive" ? "Fig" : kicker;
  return (
    <figure className="w-figure">
      {(title || kicker) && (
        <header className="w-head">
          {tag && <span className="w-kicker" data-fig={tag === "Fig" ? "" : undefined}>{tag}</span>}
          {title && <span className="w-title">{title}</span>}
        </header>
      )}
      <div className="w-stage">{children}</div>
      {readouts && <div className="w-readouts">{readouts}</div>}
      {controls && <div className="w-controls">{controls}</div>}
      {caption && <figcaption className="w-caption">{typesetNote(caption)}</figcaption>}
    </figure>
  );
}

export interface SliderProps {
  label: ReactNode;
  value: number;
  onChange: (v: number) => void;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  /** Logarithmic slider (min must be > 0). */
  log?: boolean;
  /** Custom value formatter; default is 3–4 significant figures. */
  format?: (v: number) => string;
  disabled?: boolean;
}

/** The unit after a number, spaced as the lessons space it: 8.4 kN and 26 °C, but 40%, 8.4° and 10°/s². */
const unitText = (unit: string) => (/^(%|°(?![CF]))/.test(unit) ? unit : ` ${unit}`);

/** The plain text of a label, for an accessible name: strings as written, TeX from `<M>` without its markup. */
function labelText(node: ReactNode): string {
  if (node == null || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(labelText).join(" ");
  if (isValidElement(node)) return labelText((node.props as { children?: ReactNode }).children);
  return "";
}
const withoutTex = (text: string) => text.replace(/\\(?:text|mathrm|,|;|!)?/g, " ").replace(/[{}_^$]/g, " ").replace(/\s+/g, " ").trim();

export function Slider({ label, value, onChange, min, max, step, unit, log, format, disabled }: SliderProps) {
  const id = useId();
  const toPos = (v: number) => (log ? Math.log(v / min) / Math.log(max / min) : (v - min) / (max - min));
  // A value a log scale cannot place (≤ 0, or NaN) sits at the start rather than giving the thumb a NaN position.
  const at = toPos(value);
  const pos = Number.isNaN(at) ? 0 : Math.min(1, Math.max(0, at));
  const shown = format ? format(value) : formatNumber(value, undefined, { sig: 3 });
  return (
    <div className="w-slider" data-disabled={disabled || undefined}>
      <label htmlFor={id} className="w-slider-label">
        {label}
      </label>
      <input
        id={id}
        type="range"
        className="w-range"
        style={{ "--pos": `${pos * 100}%` } as CSSProperties}
        min={log ? 0 : min}
        max={log ? 1000 : max}
        step={log ? 1 : (step ?? (max - min) / 200)}
        value={log ? Math.round(pos * 1000) : value}
        disabled={disabled}
        // A formula label has no readable text of its own, and a log slider's raw position means nothing:
        // give assistive technology the label in words and the value as shown.
        aria-label={typeof label === "string" ? undefined : withoutTex(labelText(label)) || undefined}
        aria-valuetext={`${shown}${unit ? ` ${unit}` : ""}`}
        onKeyDown={
          log
            ? (e) => {
                // On a log slider one raw position is about half a percent: with a `step` coarser than that an
                // arrow key would snap straight back. Move 1/50 of the range per press, and at least one step.
                const dir = e.key === "ArrowRight" || e.key === "ArrowUp" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowDown" ? -1 : e.key === "PageUp" ? 5 : e.key === "PageDown" ? -5 : 0;
                if (!dir && e.key !== "Home" && e.key !== "End") return;
                e.preventDefault();
                if (e.key === "Home") return onChange(min);
                if (e.key === "End") return onChange(max);
                if (!(value > 0)) return;
                let v = value * Math.pow(max / min, dir / 50);
                if (step) {
                  v = Math.round(v / step) * step;
                  if (v === value) v = value + Math.sign(dir) * step;
                } else v = Number(v.toPrecision(3));
                onChange(Math.min(max, Math.max(min, v)));
              }
            : undefined
        }
        onChange={(e) => {
          const raw = Number(e.target.value);
          if (!log) return onChange(raw);
          let v = min * Math.pow(max / min, raw / 1000);
          if (step) v = Math.round(v / step) * step;
          else v = Number(v.toPrecision(3));
          onChange(Math.min(max, Math.max(min, v)));
        }}
      />
      <output htmlFor={id} className="w-slider-value">
        {shown}
        {unit && <span className="w-unit">{unitText(unit)}</span>}
      </output>
    </div>
  );
}

export function Toggle({ label, checked, onChange }: { label: ReactNode; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="w-toggle">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <span className="w-toggle-track" aria-hidden="true">
        <span className="w-toggle-thumb" />
      </span>
      <span className="w-toggle-label">{label}</span>
    </label>
  );
}

type Option<T extends string | number> = T | { value: T; label: ReactNode };

function normalize<T extends string | number>(options: readonly Option<T>[]) {
  return options.map((o) => (typeof o === "object" ? o : { value: o, label: String(o) }));
}

/** A row of mutually exclusive choices. Prefer this over a dropdown for 2–5 options. */
export function Segmented<T extends string | number>({
  label, value, onChange, options,
}: { label?: ReactNode; value: T; onChange: (v: T) => void; options: readonly Option<T>[] }) {
  return (
    <div className="w-segmented-wrap">
      {label && <span className="w-slider-label">{label}</span>}
      <div className="w-segmented" role="radiogroup">
        {normalize(options).map((o) => (
          <button
            key={String(o.value)}
            type="button"
            role="radio"
            aria-checked={o.value === value}
            className="w-seg"
            data-active={o.value === value || undefined}
            onClick={() => onChange(o.value)}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export function Select<T extends string | number>({
  label, value, onChange, options,
}: { label?: ReactNode; value: T; onChange: (v: T) => void; options: readonly Option<T>[] }) {
  const id = useId();
  const opts = normalize(options);
  return (
    <div className="w-select-wrap">
      {label && (
        <label htmlFor={id} className="w-slider-label">
          {label}
        </label>
      )}
      <select
        id={id}
        className="w-select"
        value={String(value)}
        onChange={(e) => {
          const hit = opts.find((o) => String(o.value) === e.target.value);
          if (hit) onChange(hit.value);
        }}
      >
        {opts.map((o) => (
          <option key={String(o.value)} value={String(o.value)}>
            {typeof o.label === "string" ? o.label : String(o.value)}
          </option>
        ))}
      </select>
    </div>
  );
}

export function Button({
  children, onClick, variant = "default", disabled, title,
}: { children: ReactNode; onClick: () => void; variant?: "default" | "primary" | "ghost"; disabled?: boolean; title?: string }) {
  return (
    <button type="button" className="w-button" data-variant={variant} onClick={onClick} disabled={disabled} title={title}>
      {children}
    </button>
  );
}

const HOLD_DELAY_MS = 400;
const HOLD_EVERY_MS = 40;

/** A "+" or "−" beside a slider: one step for a click, and about 25 a second while it is held down. */
export function StepButton({ children, onStep, title }: { children: ReactNode; onStep: () => void; title?: string }) {
  const step = useRef(onStep);
  step.current = onStep;
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const repeated = useRef(false);
  const stop = () => { clearTimeout(timer.current); timer.current = undefined; };
  useEffect(() => stop, []);
  const again = () => {
    repeated.current = true;
    step.current();
    timer.current = setTimeout(again, HOLD_EVERY_MS);
  };
  return (
    <button
      type="button" className="w-button w-step" data-variant="default" title={title}
      onPointerDown={(e) => {
        if (e.button !== 0) return;
        stop();
        repeated.current = false;
        timer.current = setTimeout(again, HOLD_DELAY_MS);
      }}
      onPointerUp={stop} onPointerCancel={stop} onPointerLeave={stop} onContextMenu={stop}
      onClick={(e) => {
        // The click that ends a hold has had its steps; a click from the keyboard (detail 0) is always one more.
        if (repeated.current && e.detail !== 0) { repeated.current = false; return; }
        step.current();
      }}
    >
      {children}
    </button>
  );
}

/** Play / pause / reset buttons wired to `usePlayback()`. */
export function PlayControls({ playback, label }: { playback: Playback; label?: string }) {
  // Tell the clock whether its figure (the whole frame, not just these buttons) is on screen.
  const ref = useRef<HTMLDivElement | null>(null);
  const setVisible = playback.setVisible;
  useEffect(() => {
    const el = ref.current;
    if (!el || !setVisible || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver((entries) => {
      const e = entries[entries.length - 1];
      if (e) setVisible(e.isIntersecting);
    });
    io.observe(el.closest(".w-figure") ?? el);
    return () => {
      io.disconnect();
      setVisible(true);
    };
  }, [setVisible]);
  return (
    <div className="w-play" ref={ref}>
      <Button variant="primary" onClick={playback.toggle}>
        {playback.playing ? "❚❚ Pause" : `▶ ${label ?? (playback.t > 0 ? "Resume" : "Play")}`}
      </Button>
      <Button onClick={() => playback.reset()} disabled={playback.t === 0 && !playback.playing}>
        ↺ Reset
      </Button>
    </div>
  );
}

export interface ReadoutProps {
  label: ReactNode;
  /** A number (formatted for you) or a ready-made string. */
  value: number | string;
  unit?: string;
  /** Significant figures when `value` is a number (default 4). */
  sig?: number;
  tone?: "default" | "accent" | "good" | "warn" | "bad";
}

/** A labelled number, mission-control style. */
export function Readout({ label, value, unit, sig, tone = "default" }: ReadoutProps) {
  // With an explicit `sig` the value keeps its trailing zeros ("2.40", not "2.4"), so it does not change
  // width as it moves; whole numbers (counts) are always shown exactly. The default is 4 figures, trimmed.
  const text =
    typeof value !== "number" ? value : sig === undefined || Number.isInteger(value) ? formatNumber(value, undefined, { sig: sig ?? 4 }) : formatNumber(value, String(sig));
  return (
    <div className="w-readout" data-tone={tone}>
      <span className="w-readout-label">{label}</span>
      <span className="w-readout-value">
        {text}
        {unit && <span className="w-unit">{unitText(unit)}</span>}
      </span>
    </div>
  );
}

/** Lay controls out in rows. Children wrap responsively. */
export function ControlRow({ children }: { children: ReactNode }) {
  return <div className="w-control-row">{children}</div>;
}
