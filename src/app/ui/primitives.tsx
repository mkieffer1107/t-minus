import { useEffect, useRef, useState, type ButtonHTMLAttributes, type CSSProperties, type ReactNode } from "react";
import { href } from "../router";
import { Icon, type IconName } from "./Icon";

type Variant = "primary" | "default" | "ghost" | "danger" | "good";

export function Button({
  variant = "default", size = "md", icon, iconRight, children, to, block, ...rest
}: {
  variant?: Variant;
  size?: "sm" | "md" | "lg";
  icon?: IconName;
  iconRight?: IconName;
  children?: ReactNode;
  /** Render as a link to this route. */
  to?: string;
  block?: boolean;
} & ButtonHTMLAttributes<HTMLButtonElement>) {
  const cls = `btn btn-${variant} btn-${size}${block ? " btn-block" : ""}${rest.className ? ` ${rest.className}` : ""}`;
  const inner = (
    <>
      {icon && <Icon name={icon} size={size === "sm" ? 14 : 16} />}
      {children && <span>{children}</span>}
      {iconRight && <Icon name={iconRight} size={size === "sm" ? 14 : 16} />}
    </>
  );
  if (to !== undefined) {
    return (
      <a
        className={cls}
        href={href(to)}
        title={rest.title}
        aria-disabled={rest.disabled || undefined}
        // Disabled: not reachable with Tab, and Enter or a click does not follow it (CSS only stops the pointer).
        tabIndex={rest.disabled ? -1 : undefined}
        onClick={rest.disabled ? (e) => e.preventDefault() : undefined}
      >
        {inner}
      </a>
    );
  }
  return (
    <button type="button" {...rest} className={cls}>
      {inner}
    </button>
  );
}

/** Circular progress: a thin ink arc on a hairline circle. `value` is 0–1. */
export function Ring({
  value, size = 44, stroke = 2, children, color = "var(--accent)", track = "var(--border)",
}: { value: number; size?: number; stroke?: number; children?: ReactNode; color?: string; track?: string }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const v = Math.min(1, Math.max(0, value));
  return (
    <span className="ring" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={track} strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="butt"
          strokeDasharray={`${c * v} ${c}`}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
          style={{ transition: "stroke-dasharray 0.18s var(--ease)" }}
        />
      </svg>
      {children !== undefined && <span className="ring-label">{children}</span>}
    </span>
  );
}

/** A thin progress rule. `value` is 0–1. */
export function Bar({ value, color = "var(--accent)", height = 2 }: { value: number; color?: string; height?: number }) {
  return (
    <span className="bar" style={{ height }} role="progressbar" aria-valuenow={Math.round(value * 100)} aria-valuemin={0} aria-valuemax={100}>
      <span className="bar-fill" style={{ width: `${Math.min(100, Math.max(0, value * 100))}%`, background: color }} />
    </span>
  );
}

export function Badge({ children, tone = "default", title }: { children: ReactNode; tone?: "default" | "accent" | "good" | "warn" | "bad" | "info" | "part" | "think"; title?: string }) {
  return (
    <span className="badge" data-tone={tone} title={title}>
      {children}
    </span>
  );
}

export function Kicker({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return (
    <span className="kicker" style={style}>
      {children}
    </span>
  );
}

/** A quiet loading line. Nothing spins: loads are short. */
export function Spinner({ label = "Loading" }: { label?: string }) {
  return (
    <div className="spinner-wrap" role="status">
      <span className="spinner" />
      <span>{label}</span>
    </div>
  );
}

export function Empty({ icon = "compass", title, children }: { icon?: IconName; title: string; children?: ReactNode }) {
  return (
    <div className="empty">
      <Icon name={icon} size={20} strokeWidth={1.4} />
      <h3>{title}</h3>
      {children && <div className="empty-body">{children}</div>}
    </div>
  );
}

/** Modal dialog with focus return and Escape to close. */
export function Modal({ open, onClose, title, children, wide }: { open: boolean; onClose: () => void; title?: ReactNode; children: ReactNode; wide?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  // The latest onClose, so that a re-render of the page underneath (a new onClose each time) does not
  // re-run the effect, which would pull the focus back to the dialog from the button the reader is on.
  const close = useRef(onClose);
  useEffect(() => {
    close.current = onClose;
  });
  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close.current();
    };
    document.addEventListener("keydown", onKey);
    ref.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      prev?.focus?.();
    };
  }, [open]);
  if (!open) return null;
  return (
    <div className="modal-scrim" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className={`modal${wide ? " modal-wide" : ""}`} role="dialog" aria-modal="true" tabIndex={-1} ref={ref}>
        {title && (
          <header className="modal-head">
            <h2>{title}</h2>
            <button className="icon-btn" onClick={onClose} aria-label="Close">
              <Icon name="x" />
            </button>
          </header>
        )}
        <div className="modal-body">{children}</div>
      </div>
    </div>
  );
}

// ───────────────────────────── theme ─────────────────────────────

export type Theme = "night" | "paper";
/** What the reader chose: a theme, or "system" (follow the device's light/dark setting). Light until they choose. */
export type ThemeChoice = Theme | "system";

const systemTheme = (): Theme => (typeof matchMedia !== "undefined" && matchMedia("(prefers-color-scheme: dark)").matches ? "night" : "paper");

/** The theme on screen now. */
export function getTheme(): Theme {
  return document.documentElement.dataset.theme === "night" ? "night" : "paper";
}

export function getThemeChoice(): ThemeChoice {
  try {
    const t = localStorage.getItem("tminus.theme");
    return t === "night" || t === "system" ? t : "paper";
  } catch {
    return "paper";
  }
}

const THEME_EVENT = "tminus:theme";

export function setThemeChoice(choice: ThemeChoice) {
  const theme = choice === "system" ? systemTheme() : choice;
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "night" ? "#131414" : "#f7f5f0");
  try {
    localStorage.setItem("tminus.theme", choice);
  } catch {
    /* ignore */
  }
  // Every control showing the choice (the sidebar button, the Settings page) follows.
  window.dispatchEvent(new CustomEvent(THEME_EVENT, { detail: choice }));
}

export const setTheme = (t: Theme) => setThemeChoice(t);

/** The reader's theme choice and a setter. While the choice is "system" the page follows the device as it changes. */
export function useThemeChoice(): [ThemeChoice, (c: ThemeChoice) => void] {
  const [choice, set] = useState<ThemeChoice>(() => getThemeChoice());
  useEffect(() => {
    const onChange = (e: Event) => set((e as CustomEvent<ThemeChoice>).detail);
    window.addEventListener(THEME_EVENT, onChange);
    return () => window.removeEventListener(THEME_EVENT, onChange);
  }, []);
  useEffect(() => {
    if (choice !== "system" || typeof matchMedia === "undefined") return;
    const mq = matchMedia("(prefers-color-scheme: dark)");
    const follow = () => setThemeChoice("system");
    mq.addEventListener("change", follow);
    return () => mq.removeEventListener("change", follow);
  }, [choice]);
  return [
    choice,
    (c) => {
      setThemeChoice(c);
      set(c);
    },
  ];
}

/** The theme on screen now, following every change (a choice, or the device while the choice is "system"). */
export function useEffectiveTheme(): Theme {
  const [theme, set] = useState<Theme>(() => getTheme());
  useEffect(() => {
    set(getTheme());
    const obs = new MutationObserver(() => set(getTheme()));
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => obs.disconnect();
  }, []);
  return theme;
}

export function useTheme(): [Theme, (t: Theme) => void] {
  const [theme, set] = useState<Theme>(() => getTheme());
  return [
    theme,
    (t) => {
      setTheme(t);
      set(t);
    },
  ];
}

/** `true` once the element has been on screen. */
export function useSeen<T extends Element>(): [React.RefObject<T | null>, boolean] {
  const ref = useRef<T | null>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || seen) return;
    if (typeof IntersectionObserver === "undefined") {
      setSeen(true);
      return;
    }
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        setSeen(true);
        io.disconnect();
      }
    }, { rootMargin: "200px" });
    io.observe(el);
    return () => io.disconnect();
  }, [seen]);
  return [ref, seen];
}
