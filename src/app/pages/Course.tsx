/** The Map (the prerequisite graph, and the same course as a list) and the Part pages. */
import { useEffect, useMemo, useRef, useState } from "react";
import { partProgress, type PartProgress } from "../../core/engine/plan";
import { isDue, lessonStatus, missingPrereqs, readFraction, type LearnerState, type LessonStatus } from "../../core/engine/state";
import { formatMinutes } from "../../core/format";
import type { LessonMeta, PartMeta } from "../../core/types";
import { course, getPart, lessonNumber, partNumber } from "../course";
import { Link, navigate } from "../router";
import { useLearner, useNow } from "../store";
import { Icon } from "../ui/Icon";
import { Button, Empty } from "../ui/primitives";

export const STATUS_LABEL: Record<LessonStatus, string> = {
  locked: "Locked", available: "Open", "in-progress": "In progress", cooldown: "Resting before a retry", retry: "Ready to retry", mastered: "Mastered",
};

/** The words shown for a part's state (the engine calls these STANDBY, IN WORK, FRR and GO). */
export const PART_STATUS: Record<PartProgress["poll"], string> = {
  STANDBY: "Not started", "IN WORK": "In progress", FRR: "Ready for review", GO: "Complete",
};

/** A part's name, shortened for tags and tight spaces: "Propulsion", "Orbits". */
const SHORT: Record<string, string> = {
  preflight: "Introduction", mechanics: "Mechanics", math: "Mathematics", propulsion: "Propulsion", flight: "Flight", structures: "Structures",
  thermal: "Thermal", electronics: "Electronics", attitude: "Attitude", control: "Control", orbits: "Orbits", gnc: "Guidance",
  comms: "Communications", systems: "Systems", capstone: "Capstone",
};
export const partShortTitle = (p: PartMeta): string => SHORT[p.id] ?? p.title.split(/[:,&]/)[0]!.trim();

const hue = (h: number | undefined) => ({ "--h": h }) as React.CSSProperties;

// ───────────────────────────── the mark for a lesson ─────────────────────────────

type Look = "locked" | "open" | "progress" | "mastered";
const look = (s: LessonStatus): Look => (s === "mastered" ? "mastered" : s === "locked" ? "locked" : s === "available" ? "open" : "progress");

/**
 * A lesson drawn as a small inked mark, centred on 0,0: a circle (lesson), square (lab) or diamond (project).
 * Mastered is filled with a tick; open is a firm ring with a solid centre; in progress is half filled; locked is a thin ring.
 * Colour comes from `--part` on an ancestor.
 */
function Glyph({ kind, status, r, deep }: { kind: LessonMeta["kind"]; status: LessonStatus; r: number; deep?: boolean }) {
  const l = look(status);
  const s = r * 0.88;
  const d = r * 1.14;
  const shape =
    kind === "lab" ? <rect x={-s} y={-s} width={2 * s} height={2 * s} /> : kind === "project" ? <path d={`M0,${-d}L${d},0L0,${d}L${-d},0Z`} /> : <circle r={r} />;
  const half =
    kind === "lab" ? `M${-s},0H${s}V${s}H${-s}Z` : kind === "project" ? `M${-d},0L0,${d}L${d},0Z` : `M${-r},0A${r},${r} 0 0 0 ${r},0Z`;
  return (
    <g className="glyph" data-look={l} data-deep={deep || undefined}>
      <g className="glyph-shape">{shape}</g>
      {l === "progress" && <path d={half} className="glyph-fill" />}
      {l === "open" && <circle r={r * 0.3} className="glyph-fill" />}
      {l === "mastered" && <path d={`M${-r * 0.42},${r * 0.04}l${r * 0.28},${r * 0.29}L${r * 0.45},${-r * 0.3}`} className="glyph-tick" />}
    </g>
  );
}

/** The same mark at text size, for lists and the legend. */
export function LessonMark({ kind = "lesson", status, size = 14, deep }: { kind?: LessonMeta["kind"]; status: LessonStatus; size?: number; deep?: boolean }) {
  const r = 5.4;
  return (
    <svg className="mark" width={size} height={size} viewBox="-8 -8 16 16" aria-hidden="true">
      <Glyph kind={kind} status={status} r={r} deep={deep} />
    </svg>
  );
}

// ───────────────────────────── lesson rows (list view, part page, labs) ─────────────────────────────

export function LessonRow({ meta, learner, now }: { meta: LessonMeta; learner: LearnerState; now: number }) {
  const status = lessonStatus(course, learner, meta.id, now);
  const due = isDue(learner, meta.id, now);
  const read = readFraction(meta, learner.lessons[meta.id]);
  return (
    <Link
      to={`/lesson/${meta.id}`}
      className="lesson-row tint"
      style={hue(getPart(meta.part)?.hue)}
      data-status={status}
      data-stub={!meta.ready || undefined}
      title={STATUS_LABEL[status]}
    >
      <span className="lesson-row-num">{lessonNumber(meta.id)}</span>
      <LessonMark kind={meta.kind} status={status} deep={meta.tier === "deep"} />
      <span className="lesson-row-main">
        <span className="lesson-row-title">{meta.title}</span>
        <span className="lesson-row-summary">{meta.summary}</span>
      </span>
      <span className="lesson-row-tags">
        {meta.kind !== "lesson" && <span className="tag">{meta.kind}</span>}
        {meta.tier === "deep" && <span className="lesson-row-note">Deep dive</span>}
        {status === "in-progress" && read > 0 && read < 1 && <span className="lesson-row-note">{Math.round(read * 100)}% read</span>}
        {status === "retry" && <span className="lesson-row-note" data-tone="warn">Ready to retry</span>}
        {status === "cooldown" && <span className="lesson-row-note">Resting</span>}
        {due && <span className="lesson-row-note" data-tone="warn">Review due</span>}
      </span>
      <span className="lesson-row-min">{formatMinutes(meta.minutes)}</span>
    </Link>
  );
}

function PartBlock({ part, learner, now }: { part: PartMeta; learner: LearnerState; now: number }) {
  const pp = partProgress(course, learner, part.id, now);
  const n = partNumber(part.id);
  return (
    <details className="part-block tint" style={hue(part.hue)}>
      <summary>
        <span className="part-block-num">{n}</span>
        <span className="part-block-title">{part.title}</span>
        <span className="part-block-count">
          {pp.mastered} of {pp.total} · {formatMinutes(pp.minutes)}
        </span>
        <Icon name="chevron-down" size={14} className="part-block-chevron" />
      </summary>
      <div className="part-block-body">
        {part.lessons.map((id) => <LessonRow key={id} meta={course.lessons[id]!} learner={learner} now={now} />)}
        <Link to={`/part/${part.id}`} className="link-btn part-block-more">Part {n} in full</Link>
      </div>
    </details>
  );
}

// ───────────────────────────── graph ─────────────────────────────

const R = 11;
/** Zoom level from which lesson names are drawn under the marks. */
const LABEL_ZOOM = 1.4;

/** A lesson title broken into at most two short lines for the map. */
function mapLabel(title: string): string[] {
  const words = title.replace(/^Lab: /, "").split(/\s+/);
  const lines: string[] = [];
  let line = "";
  for (const w of words) {
    if (!line) line = w;
    else if ((line + " " + w).length <= 15) line += " " + w;
    else {
      lines.push(line);
      line = w;
    }
  }
  if (line) lines.push(line);
  const out = lines.slice(0, 2).map((l) => (l.length > 16 ? l.slice(0, 15) + "…" : l));
  if (lines.length > 2) out[1] = out[1]!.replace(/…?$/, "…");
  return out;
}

function Graph({ learner, now, onPick, picked, children }: { learner: LearnerState; now: number; onPick: (id: string | null) => void; picked: string | null; children?: React.ReactNode }) {
  const { width, height } = course.graph;
  const wrap = useRef<HTMLDivElement>(null);
  const [view, setView] = useState({ x: 0, y: 0, k: 1 });
  const [hover, setHover] = useState<string | null>(null);
  const [partHover, setPartHover] = useState<string | null>(null);
  const [partPinned, setPartPinned] = useState<string | null>(null);
  const drag = useRef<{ x: number; y: number; vx: number; vy: number; moved: boolean } | null>(null);
  const H = height;

  // Fit the width, then put the learner's frontier (the lowest lessons open to them) a little below the middle.
  const fit = () => {
    const el = wrap.current;
    if (!el) return;
    const k = Math.min(1.15, Math.max(0.45, el.clientWidth / width));
    const open = course.order
      .map((id) => course.lessons[id]!)
      .filter((l) => {
        const st = status.get(l.id);
        return st !== undefined && st !== "locked" && st !== "mastered";
      })
      .sort((a, b) => b.y - a.y)
      .slice(0, 5);
    const frontier = open.length ? open.reduce((sum, l) => sum + l.y, 0) / open.length : H;
    const y = H * k <= el.clientHeight ? (el.clientHeight - H * k) / 2 : Math.min(0, Math.max(el.clientHeight - H * k, el.clientHeight * 0.62 - frontier * k));
    setView({ k, x: (el.clientWidth - width * k) / 2, y });
  };
  useEffect(() => {
    fit();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Keep the map on screen: an axis that fits is centred, one that does not can be moved until its end is just inside.
  const clamp = (v: { x: number; y: number; k: number }) => {
    const el = wrap.current;
    if (!el) return v;
    const slack = 70;
    const axis = (pos: number, size: number, box: number) => (size <= box ? (box - size) / 2 : Math.min(slack, Math.max(box - size - slack, pos)));
    return { k: v.k, x: axis(v.x, width * v.k, el.clientWidth), y: axis(v.y, H * v.k, el.clientHeight) };
  };

  const zoomAt = (cx: number, cy: number, factor: number) => {
    setView((v) => {
      const k = Math.min(2.6, Math.max(0.4, v.k * factor));
      const f = k / v.k;
      return clamp({ k, x: cx - (cx - v.x) * f, y: cy - (cy - v.y) * f });
    });
  };

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      // The detail panel scrolls on its own.
      if ((e.target as Element).closest(".picked")) return;
      e.preventDefault();
      const r = el.getBoundingClientRect();
      if (e.ctrlKey || e.metaKey) zoomAt(e.clientX - r.left, e.clientY - r.top, Math.exp(-e.deltaY * 0.01));
      else setView((v) => clamp({ ...v, x: v.x - e.deltaX, y: v.y - e.deltaY }));
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  const status = useMemo(() => {
    const m = new Map<string, LessonStatus>();
    for (const id of course.order) m.set(id, lessonStatus(course, learner, id, now));
    return m;
  }, [learner, now]);

  // Trace the chain of prerequisites (and what depends on it) for the focused lesson.
  const focus = hover ?? picked;
  const related = useMemo(() => {
    if (!focus) return null;
    const up = new Set<string>([focus]);
    const down = new Set<string>([focus]);
    const walk = (id: string, set: Set<string>, next: (m: LessonMeta) => string[]) => {
      for (const n of next(course.lessons[id]!)) if (!set.has(n)) {
        set.add(n);
        walk(n, set, next);
      }
    };
    walk(focus, up, (m) => m.prereqs);
    walk(focus, down, (m) => m.dependents);
    return { up, down };
  }, [focus]);

  const edges = useMemo(() => {
    // Everything each lesson builds on, so that a prerequisite already implied by another one is not drawn twice.
    const above = new Map<string, Set<string>>();
    for (const id of course.order) {
      const set = new Set<string>();
      for (const p of course.lessons[id]!.prereqs) {
        set.add(p);
        for (const a of above.get(p) ?? []) set.add(a);
      }
      above.set(id, set);
    }
    const out: { from: string; to: string; d: string; long: boolean }[] = [];
    for (const l of Object.values(course.lessons)) {
      for (const p of l.prereqs) {
        const a = course.lessons[p];
        if (!a) continue;
        if (l.prereqs.some((q) => q !== p && above.get(q)?.has(p))) continue;
        const y1 = a.y - R - 1.5;
        const y2 = l.y + R + 1.5;
        const my = (y1 + y2) / 2;
        out.push({ from: p, to: l.id, d: `M${a.x},${y1}C${a.x},${my} ${l.x},${my} ${l.x},${y2}`, long: l.layer - a.layer >= 3 });
      }
    }
    return out;
  }, []);

  const labels = useMemo(() => new Map(course.order.map((id) => [id, mapLabel(course.lessons[id]!.title)])), []);
  const showLabels = view.k >= LABEL_ZOOM;
  const partFocus = partHover ?? partPinned;

  const hovered = hover ? course.lessons[hover] : null;
  const centre = () => [(wrap.current?.clientWidth ?? 800) / 2, (wrap.current?.clientHeight ?? 500) / 2] as const;

  return (
    <>
      <div className="graph-parts" role="group" aria-label="Show one part">
        {course.parts.map((p) => (
          <button
            key={p.id}
            className="part-tag tint"
            style={hue(p.hue)}
            data-on={partFocus === p.id || undefined}
            aria-pressed={partPinned === p.id}
            title={p.title}
            onPointerEnter={() => setPartHover(p.id)}
            onPointerLeave={() => setPartHover((h) => (h === p.id ? null : h))}
            onClick={() => setPartPinned((cur) => (cur === p.id ? null : p.id))}
          >
            <b>{partNumber(p.id)}</b> {partShortTitle(p)}
          </button>
        ))}
      </div>
      <div
        ref={wrap}
        className="graph"
        onPointerDown={(e) => {
          // Marks and the zoom buttons handle their own clicks; anything else starts a drag.
          if ((e.target as Element).closest("[data-node], button, a, .picked")) return;
          drag.current = { x: e.clientX, y: e.clientY, vx: view.x, vy: view.y, moved: false };
          (e.currentTarget as Element).setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          const d = drag.current;
          if (!d) return;
          const dx = e.clientX - d.x;
          const dy = e.clientY - d.y;
          if (Math.abs(dx) + Math.abs(dy) > 3) d.moved = true;
          setView((v) => clamp({ ...v, x: d.vx + dx, y: d.vy + dy }));
        }}
        onPointerUp={() => {
          if (drag.current && !drag.current.moved) onPick(null);
          drag.current = null;
        }}
      >
        <svg width="100%" height="100%" role="img" aria-label="Prerequisite graph of the course">
          <g transform={`translate(${view.x} ${view.y}) scale(${view.k})`}>
            <g className="edges">
              {edges.map((e) => {
                const on = related && ((related.up.has(e.from) && related.up.has(e.to)) || (related.down.has(e.from) && related.down.has(e.to)));
                const done = !!learner.lessons[e.from]?.masteredAt;
                const off = (related && !on) || (!related && partFocus && (course.lessons[e.from]!.part !== partFocus || course.lessons[e.to]!.part !== partFocus));
                return <path key={`${e.from}>${e.to}`} d={e.d} className="edge" data-on={on || undefined} data-done={done || undefined} data-long={e.long || undefined} data-dim={off || undefined} />;
              })}
            </g>
            {course.order.map((id) => {
              const l = course.lessons[id]!;
              const part = getPart(l.part)!;
              const st = status.get(id)!;
              const due = isDue(learner, id, now);
              const dim = (related && !related.up.has(id) && !related.down.has(id)) || (!related && partFocus && l.part !== partFocus);
              return (
                <g
                  key={id}
                  data-node
                  transform={`translate(${l.x} ${l.y})`}
                  className="node tint"
                  style={hue(part.hue)}
                  data-status={st}
                  data-dim={dim || undefined}
                  data-picked={picked === id || undefined}
                  onPointerEnter={() => setHover(id)}
                  onPointerLeave={() => setHover((h) => (h === id ? null : h))}
                  onClick={() => onPick(id)}
                  onDoubleClick={() => navigate(`/lesson/${id}`)}
                  tabIndex={0}
                  role="button"
                  aria-label={`${lessonNumber(id)} ${l.title}: ${STATUS_LABEL[st]}${due ? ", review due" : ""}`}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") navigate(`/lesson/${id}`);
                    if (e.key === " ") {
                      e.preventDefault();
                      onPick(id);
                    }
                  }}
                >
                  <circle r={R + 6} className="node-hit" />
                  {picked === id && <circle r={R + 4.5} className="node-picked" />}
                  <g className="node-body">
                    <Glyph kind={l.kind} status={st} r={R} deep={l.tier === "deep"} />
                  </g>
                  {due && <circle cx={R * 0.82} cy={-R * 0.82} r={3.4} className="node-due" />}
                  {showLabels &&
                    (labels.get(id) ?? mapLabel(l.title)).map((line, i) => (
                      <text key={i} y={R + 12 + i * 9} textAnchor="middle" className="node-label">
                        {line}
                      </text>
                    ))}
                </g>
              );
            })}
          </g>
        </svg>

        {hovered && (
          <div
            className="graph-tip tint"
            style={{
              "--h": getPart(hovered.part)!.hue,
              left: Math.min((wrap.current?.clientWidth ?? 800) - 270, Math.max(8, hovered.x * view.k + view.x + 18)),
              top: Math.max(8, hovered.y * view.k + view.y - 14),
            } as React.CSSProperties}
          >
            <span className="kicker">
              <span className="graph-tip-num">{lessonNumber(hovered.id)}</span> · {partShortTitle(getPart(hovered.part)!)}
            </span>
            <strong>{hovered.title}</strong>
            <span className="graph-tip-meta">
              {STATUS_LABEL[status.get(hovered.id)!]}
              {isDue(learner, hovered.id, now) && " · review due"} · {formatMinutes(hovered.minutes)}
            </span>
          </div>
        )}

        <div className="graph-tools">
          <button className="graph-tool" onClick={() => zoomAt(...centre(), 1.25)} aria-label="Zoom in" title="Zoom in">+</button>
          <button className="graph-tool" onClick={() => zoomAt(...centre(), 0.8)} aria-label="Zoom out" title="Zoom out">−</button>
          <button className="graph-tool" onClick={fit} aria-label="Back to where I am" title="Back to where I am"><Icon name="target" size={14} /></button>
        </div>
        {children}
      </div>
      <div className="graph-legend">
        <span><LessonMark status="mastered" /> mastered</span>
        <span><LessonMark status="in-progress" /> in progress</span>
        <span><LessonMark status="available" /> open</span>
        <span><LessonMark status="locked" /> locked</span>
        <span><LessonMark kind="lab" status="available" /> lab</span>
        <span><LessonMark kind="project" status="available" /> project</span>
        <span><svg className="mark" width={14} height={14} viewBox="-8 -8 16 16" aria-hidden="true"><circle r={3.4} className="node-due" /></svg> review due</span>
        <span className="graph-hint">Drag or scroll to move. For names, zoom in with + or with ⌘ or Ctrl and scroll.</span>
      </div>
    </>
  );
}

function PickedPanel({ id, learner, now, onClose }: { id: string; learner: LearnerState; now: number; onClose: () => void }) {
  const meta = course.lessons[id]!;
  const part = getPart(meta.part)!;
  const st = lessonStatus(course, learner, id, now);
  const missing = missingPrereqs(course, learner, id);
  const due = isDue(learner, id, now);
  return (
    <aside className="picked tint" style={hue(part.hue)}>
      <div className="picked-top">
        <span className="kicker">
          <span className="picked-num">{lessonNumber(id)}</span> · Part {partNumber(part.id)} · {partShortTitle(part)}
        </span>
        <button className="graph-tool" onClick={onClose} aria-label="Close"><Icon name="x" size={14} /></button>
      </div>
      <h3>{meta.title}</h3>
      <p>{meta.summary}</p>
      <div className="picked-meta">
        <span className="picked-status"><LessonMark kind={meta.kind} status={st} deep={meta.tier === "deep"} /> {STATUS_LABEL[st]}{due && ", review due"}</span>
        <span className="num">{formatMinutes(meta.minutes)}</span>
      </div>
      {meta.prereqs.length > 0 && (
        <div className="picked-list">
          <span className="kicker">Builds on</span>
          {meta.prereqs.map((p) => (
            <Link key={p} to={`/lesson/${p}`} data-missing={missing.includes(p) || undefined}>
              <span className="num">{lessonNumber(p)}</span> {course.lessons[p]?.title}
              {missing.includes(p) && <span className="picked-missing">not yet mastered</span>}
            </Link>
          ))}
        </div>
      )}
      {meta.dependents.length > 0 && (
        <div className="picked-list">
          <span className="kicker">Leads to</span>
          {meta.dependents.slice(0, 6).map((p) => (
            <Link key={p} to={`/lesson/${p}`}><span className="num">{lessonNumber(p)}</span> {course.lessons[p]?.title}</Link>
          ))}
          {meta.dependents.length > 6 && <span className="picked-more">and {meta.dependents.length - 6} more</span>}
        </div>
      )}
      <Button variant="primary" block to={`/lesson/${id}`} iconRight="arrow-right">Open lesson</Button>
    </aside>
  );
}

export function MapPage() {
  const learner = useLearner();
  const now = useNow();
  const [mode, setMode] = useState<"graph" | "list">(() => (typeof window !== "undefined" && window.innerWidth < 760 ? "list" : "graph"));
  const [picked, setPicked] = useState<string | null>(null);

  return (
    <div className="page map-page">
      <header className="page-head map-head">
        <div>
          <h1>Map</h1>
          <p>
            Each mark is a lesson, colored by its part, and a line runs up from a lesson to the lessons that build on it: filled marks are mastered,
            rings with a dot are open to you now.
          </p>
        </div>
        <div className="seg" role="tablist" aria-label="View">
          <button role="tab" aria-selected={mode === "graph"} data-active={mode === "graph" || undefined} onClick={() => setMode("graph")}>Graph</button>
          <button role="tab" aria-selected={mode === "list"} data-active={mode === "list" || undefined} onClick={() => setMode("list")}>List</button>
        </div>
      </header>

      {mode === "graph" ? (
        <div className="map-stage">
          <Graph learner={learner} now={now} onPick={setPicked} picked={picked}>
            {picked && <PickedPanel id={picked} learner={learner} now={now} onClose={() => setPicked(null)} />}
          </Graph>
        </div>
      ) : (
        <div className="part-list">
          {course.parts.map((p) => <PartBlock key={p.id} part={p} learner={learner} now={now} />)}
        </div>
      )}
    </div>
  );
}

// ───────────────────────────── part page ─────────────────────────────

export function PartPage({ id }: { id: string }) {
  const learner = useLearner();
  const now = useNow();
  const part = getPart(id);
  if (!part) return <div className="page"><Empty title="No such part" /></div>;
  const pp = partProgress(course, learner, id, now);
  const review = learner.parts[id]?.frr;
  const index = course.parts.indexOf(part);
  const n = index + 1;
  const hasReview = pp.core >= 2;
  const reviewState = pp.frrPassed ? "passed" : pp.poll === "FRR" ? "ready" : "locked";
  const prev = course.parts[index - 1];
  const next = course.parts[index + 1];
  return (
    <div className="page page-narrow part-page tint" style={hue(part.hue)}>
      <header className="page-head part-head">
        <nav className="crumbs"><Link to="/map">Map</Link><Icon name="chevron-right" size={12} /><span>Part {n}</span></nav>
        <span className="kicker part-kicker">Part {n}</span>
        <h1>{part.title}</h1>
        <p className="part-blurb">{part.blurb}</p>
        <p className="part-progress">
          <span><b className="num">{pp.mastered}</b> of <span className="num">{pp.total}</span> lessons mastered</span>
          <span>{formatMinutes(pp.minutes)} of material</span>
          <span className="part-state" data-poll={pp.poll}>{PART_STATUS[pp.poll]}</span>
          {pp.due > 0 && <span className="part-due">{pp.due} {pp.due === 1 ? "review" : "reviews"} due</span>}
        </p>
        <div className="part-meter" aria-hidden="true"><span style={{ width: `${pp.total ? (pp.mastered / pp.total) * 100 : 0}%` }} /></div>
      </header>

      <div className="part-lessons">
        {part.lessons.map((lid) => <LessonRow key={lid} meta={course.lessons[lid]!} learner={learner} now={now} />)}
      </div>

      {hasReview && (
        <section className="part-review" data-state={reviewState}>
          <div>
            <span className="kicker">Part review</span>
            <h2>{pp.frrPassed ? `Part ${n} is complete` : `Review part ${n}`}</h2>
            <p>
              {pp.frrPassed
                ? `Passed${review?.lastScore != null ? ` with ${Math.round(review.lastScore * 100)}%` : ""}. You can take it again whenever you like, as a mixed review.`
                : reviewState === "ready"
                  ? "One problem from each core lesson, mixed together; 80% passes. Anything you miss goes into your reviews."
                  : `A mixed problem set from every core lesson, which completes the part. It opens when all ${pp.core} core lessons are mastered (${pp.coreMastered} so far).`}
              {!pp.frrPassed && review?.lastScore != null && ` Last attempt: ${Math.round(review.lastScore * 100)}%.`}
            </p>
          </div>
          <Button variant={reviewState === "ready" ? "primary" : "default"} to={`/part/${id}/review`} disabled={reviewState === "locked"}>
            {pp.frrPassed ? "Take it again" : "Start the review"}
          </Button>
        </section>
      )}

      <footer className="part-foot">
        {prev ? (
          <Link to={`/part/${prev.id}`} className="part-foot-link">
            <span className="kicker">Part {index}</span>
            <span>{prev.title}</span>
          </Link>
        ) : <span />}
        {next ? (
          <Link to={`/part/${next.id}`} className="part-foot-link part-foot-next">
            <span className="kicker">Part {index + 2}</span>
            <span>{next.title}</span>
          </Link>
        ) : <span />}
      </footer>
    </div>
  );
}
