import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { partProgress } from "../core/engine/plan";
import { course, partNumber, partOf } from "./course";
import { Link, useRoute, type RouteName } from "./router";
import { useLearner, useNow, usePlan } from "./store";
import { Icon } from "./ui/Icon";
import { useEffectiveTheme, useThemeChoice } from "./ui/primitives";
import { spreadTheme } from "./ui/themeSwitch";

const NAV: { to: string; label: string; routes: RouteName[] }[] = [
  { to: "/", label: "Home", routes: ["home"] },
  { to: "/contents", label: "Contents", routes: ["contents"] },
  { to: "/map", label: "Map", routes: ["map"] },
  { to: "/review", label: "Review", routes: ["review", "drill"] },
  { to: "/practice", label: "Practice", routes: ["mix"] },
  { to: "/labs", label: "Labs", routes: ["labs"] },
  { to: "/figures", label: "Figures", routes: ["figures"] },
  { to: "/glossary", label: "Glossary", routes: ["glossary"] },
  { to: "/progress", label: "Progress", routes: ["log"] },
];

/**
 * One button switches between the light and dark themes; the new theme spreads from it as a circle.
 * It shows the theme in effect (also while "System" is chosen, which stays on the Settings page) and a
 * click sets the other one explicitly.
 */
function ThemeButton() {
  const [, setChoice] = useThemeChoice(); // also keeps "System" following the device
  const theme = useEffectiveTheme();
  const next = theme === "night" ? "paper" : "night";
  const label = next === "night" ? "Switch to the dark theme" : "Switch to the light theme";
  return (
    <button
      className="icon-btn theme-toggle"
      aria-label={label}
      title={label}
      onClick={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        spreadTheme(() => setChoice(next), r.left + r.width / 2, r.top + r.height / 2);
      }}
    >
      <Icon name={theme === "night" ? "moon" : "sun"} size={16} />
    </button>
  );
}

/** The wordmark, set in the pixel face. */
export function Wordmark({ className = "" }: { className?: string }) {
  return <span className={`wordmark ${className}`}>T-MINUS</span>;
}

const SIDEBAR_KEY = "tminus.sidebar";

function readHidden(): boolean {
  try {
    return localStorage.getItem(SIDEBAR_KEY) === "hidden";
  } catch {
    return false;
  }
}

/**
 * Whether the sidebar is hidden on wide screens; ⌘B / Ctrl+B toggles it and the choice is remembered.
 * On Home the sidebar is an overlay instead, and the shortcut opens and closes that (`overlay`).
 */
function useSidebarHidden(overlay: { current: (() => void) | null }): [boolean, () => void] {
  const [hidden, setHidden] = useState(readHidden);
  const toggle = useCallback(() => {
    setHidden((h) => {
      try {
        localStorage.setItem(SIDEBAR_KEY, h ? "shown" : "hidden");
      } catch {
        /* ignore */
      }
      return !h;
    });
  }, []);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && !e.altKey && !e.shiftKey && e.key.toLowerCase() === "b") {
        if ((e.target as HTMLElement)?.isContentEditable) return;
        e.preventDefault();
        if (overlay.current) overlay.current();
        else toggle();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [toggle, overlay]);
  return [hidden, toggle];
}

const isMac = typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
const MOD = isMac ? "⌘" : "Ctrl ";

export function Shell({ children }: { children: ReactNode }) {
  const route = useRoute();
  const learner = useLearner();
  const plan = usePlan();
  const now = useNow();
  const [menu, setMenu] = useState(false);
  // On Home the picture is the whole window: the sidebar is out of the layout and opens over it.
  const home = route.name === "home";
  const overlay = useRef<(() => void) | null>(null);
  overlay.current = home ? () => setMenu((m) => !m) : null;
  const [hidden, toggleHidden] = useSidebarHidden(overlay);
  const focus = route.name === "practice" || route.name === "frr";
  const id = route.params.id ?? "";
  const currentPart = route.name === "part" ? id : route.name === "lesson" || route.name === "practice" ? partOf(id)?.id : undefined;

  useEffect(() => setMenu(false), [route.path]);
  useEffect(() => {
    const open = () => setMenu(true);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenu(false);
    };
    window.addEventListener("tminus:menu", open);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("tminus:menu", open);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  const openSearch = () => window.dispatchEvent(new CustomEvent("tminus:search"));

  return (
    <div className="shell" data-focus={focus || undefined} data-home={home || undefined} data-menu={menu || undefined} data-collapsed={(hidden && !home) || undefined}>
      <aside className="sidebar" aria-label="Contents and navigation">
        <div className="sidebar-top">
          <div className="sidebar-brand">
            <Link to="/" className="brand" aria-label="T-Minus, home">
              <Wordmark />
            </Link>
            <button className="icon-btn sidebar-hide" onClick={home ? () => setMenu(false) : toggleHidden} aria-label="Hide sidebar" title={`Hide sidebar (${MOD}B)`}>
              <Icon name="sidebar" size={16} />
            </button>
          </div>

          <button className="search-btn" onClick={openSearch}>
            <Icon name="search" size={14} />
            <span>Search</span>
            <kbd>{MOD}K</kbd>
          </button>
        </div>

        <div className="sidebar-scroll">
          <nav className="nav" aria-label="Main">
            {NAV.map((n) => {
              const active = n.routes.includes(route.name);
              const due = n.to === "/review" ? plan.reviews.length : 0;
              return (
                <Link key={n.to} to={n.to} className="nav-item" data-active={active || undefined} aria-current={active ? "page" : undefined}>
                  <span>{n.label}</span>
                  {due > 0 && (
                    <span className="nav-count num" title={`${due} due`}>
                      {due}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          <nav className="toc" aria-label="Parts">
            <div className="kicker toc-head">Parts</div>
            {course.parts.map((p) => {
              const pp = partProgress(course, learner, p.id, now);
              const active = p.id === currentPart;
              return (
                <Link
                  key={p.id}
                  to={`/part/${p.id}`}
                  className="toc-item"
                  data-active={active || undefined}
                  data-done={(pp.total > 0 && pp.mastered === pp.total) || undefined}
                  aria-current={active ? "page" : undefined}
                  title={`Part ${partNumber(p.id)}: ${p.title}`}
                >
                  <span className="toc-num">{partNumber(p.id)}</span>
                  <span className="toc-title">{p.title}</span>
                  <span className="toc-count num">
                    {pp.mastered}/{pp.total}
                  </span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="sidebar-foot">
          <ThemeButton />
          <Link to="/settings" className="foot-link" data-active={route.name === "settings" || undefined}>
            Settings
          </Link>
        </div>
      </aside>

      {!focus && (
        <button className="sidebar-show" onClick={toggleHidden} aria-label="Show sidebar" title={`Show sidebar (${MOD}B)`}>
          <Icon name="sidebar" size={16} />
        </button>
      )}

      <div className="main">
        <header className="topbar">
          <button className="icon-btn" onClick={() => setMenu(!menu)} aria-label={menu ? "Close menu" : "Menu"} aria-expanded={menu}>
            <Icon name={menu ? "x" : "menu"} />
          </button>
          <Link to="/" className="brand" aria-label="T-Minus, home">
            <Wordmark />
          </Link>
          <button className="icon-btn" onClick={openSearch} aria-label="Search">
            <Icon name="search" />
          </button>
        </header>
        <main id="content">{children}</main>
      </div>
      {menu && <div className="scrim" onClick={() => setMenu(false)} />}
    </div>
  );
}
