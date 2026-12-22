import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";
import { Button, C, ControlRow, Figure, Readout, Segmented, Select, Slider, Toggle, seriesColor, useLab } from "../lib";
import { G, PartSymbol, distToSeg, dotsAlong, hitSegments, labelAnchor, leadsOf, partTransform, toGlobal } from "./_schematic";
import { Scope, ScopeBuffer, sampleGap, statSpan, type Trace } from "./_scope";
import defaultCircuit from "./circuits/led-resistor";
import { Simulation, type SimMemory, type SimMessage } from "./sim/circuit";
import { LED_COLORS, LED_IMAX, PARTS, PART_TYPES, paramOf, valueText, type ParamDef } from "./sim/parts";
import type { CircuitSpec, ControlSpec, LedColor, PartSpec, PartType, ProbeSpec, WireSpec } from "./sim/types";
import { formatEng, formatLive, formatValue, liveParts, parseEng, snapE24 } from "./sim/units";

/**
 * A live circuit simulator (Falstad-style): preset circuits for lessons and a
 * free sandbox. ::widget{name="circuit-lab" circuit="rc-charge"} or
 * ::widget{name="circuit-lab" sandbox}. Presets live in ./circuits; the format
 * is documented in ./CIRCUITS.md.
 */

// ───────────────────────────── presets ─────────────────────────────

function loadPresets(): Record<string, CircuitSpec> {
  const out: Record<string, CircuitSpec> = { "led-resistor": defaultCircuit };
  try {
    // Vite turns this into an object of modules. Plain Bun (tests) has no import.meta.glob: fall back to the default.
    const mods = import.meta.glob<{ default: CircuitSpec }>("./circuits/*.ts", { eager: true });
    for (const [path, mod] of Object.entries(mods)) {
      const name = path.split("/").pop()?.replace(/\.ts$/, "");
      if (name && mod && typeof mod === "object" && mod.default && typeof mod.default === "object") out[name] = mod.default;
    }
  } catch {
    /* no glob outside Vite */
  }
  return out;
}

const PRESETS = loadPresets();

const SANDBOX: CircuitSpec = {
  title: "Circuit sandbox",
  description:
    "Build anything: pick a part, click to place it, then draw wires between the terminals. Every circuit needs a ground (⏚). Switch to Run to click switches; hover over anything, or tap a part, to read it.",
  width: 18,
  height: 11,
  components: [],
  wires: [],
};

function cloneSpec(s: CircuitSpec): CircuitSpec {
  return {
    ...s,
    components: (s.components ?? []).map((c) => ({ ...c })),
    wires: (s.wires ?? []).map((w) => [...w] as unknown as WireSpec),
    probes: s.probes?.map((p) => ({ ...p })),
    scope: s.scope ? { ...s.scope, traces: [...(s.scope.traces ?? [])] } : undefined,
    controls: s.controls?.map((c) => ({ ...c })),
    goals: s.goals ? [...s.goals] : undefined,
  };
}

// ───────────────────────────── helpers ─────────────────────────────

type Tool = "select" | "wire" | "probe" | PartType;
type Sel = { kind: "part"; id: string } | { kind: "wire"; index: number } | { kind: "probe"; id: string } | null;
type Hover = { target: Sel; x: number; y: number } | null;

/** A slider step of 1, 2 or 5 × 10ⁿ giving about 100–200 positions, so round values (5 V, 0.5 A) can be set exactly. */
function roundStep(range: number): number {
  if (!(range > 0)) return 1;
  const raw = range / 200;
  const mag = Math.pow(10, Math.floor(Math.log10(raw)));
  const n = raw / mag;
  return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10) * mag;
}

/** A number keeps its unit: "290 Ω" is not split at the end of a line. */
const keepUnits = (text: string) => text.replace(/(\d) (?=(?:[pnµmkMG]?(?:V|A|W|Ω|F|H|Hz|s)|°C)(?![\p{L}\p{N}]))/gu, "$1\u00a0");

const SOURCES: readonly PartType[] = ["battery", "sine", "square", "step", "isource", "rail", "opamp"];
/** A part's power as the reader sees it: what a source gives away, it "delivers"; the rest is P, the power taken in. */
const powerText = (type: PartType, p: number) => (p < 0 && SOURCES.includes(type) ? `delivers\u00a0${formatLive(-p, "W")}` : `P\u00a0${formatLive(p, "W")}`);

const posNum = (v: unknown, d: number) => (typeof v === "number" && Number.isFinite(v) && v > 0 ? v : d);
const sameSel = (a: Sel, b: Sel) =>
  a === b || (!!a && !!b && a.kind === b.kind && (a.kind === "wire" ? a.index === (b as { index: number }).index : (a as { id: string }).id === (b as { id: string }).id));

function fmtParam(def: ParamDef | undefined, v: number): string {
  if (!def) return formatValue(v, "");
  if (def.key === "duty") return `${Math.round(v * 100)}%`;
  if (def.key === "phase") return `${Math.round(v)}°`;
  if (def.key === "gain") return formatValue(v, "");
  return formatValue(v, def.unit);
}

function probeUnit(p: ProbeSpec): "V" | "A" | "W" {
  return Simulation.probeUnit(p);
}

function probeLabel(p: ProbeSpec): string {
  if (p.label) return p.label;
  if (p.part) return `${p.part} ${p.kind === "current" ? "I" : p.kind === "power" ? "P" : "V"}`;
  return p.id;
}

const MSG_COLOR: Record<SimMessage["level"], string> = { error: C.bad, warn: C.warn, info: C.faint };

const TOOL_HINT: Record<string, string> = {
  select: "Drag parts to move them. Select a part to edit it; R rotates, F flips, Delete removes. Select a wire to drag its ends.",
  wire: "Drag from one grid point to another to draw a wire, or click both ends. Wires join at their ends and wherever a terminal or wire end touches them. Esc stops.",
  probe: "Click a point in the circuit to put a voltage probe there; it appears on the scope.",
};

// ───────────────────────────── the widget ─────────────────────────────

export default function CircuitLab({
  circuit,
  sandbox = false,
  editable = true,
  spec: given,
}: {
  /** Preset name: a file in ./circuits without ".ts". */
  circuit?: string;
  /** Larger empty canvas, opened in edit mode. */
  sandbox?: boolean;
  /** Offer the Edit mode (default true). */
  editable?: boolean;
  /** A circuit object instead of a preset name (for code and tests, not Markdown). */
  spec?: CircuitSpec;
}) {
  const lab = useLab();
  const uid = useId().replace(/:/g, "");

  const { original, loadMsg } = useMemo(() => {
    const name = typeof circuit === "string" ? circuit : "";
    let base = sandbox ? SANDBOX : defaultCircuit;
    let msg: string | null = null;
    if (given && typeof given === "object") base = given;
    else if (name) {
      const hit = PRESETS[name];
      if (hit) base = hit;
      else msg = `There is no circuit called "${name}" (see CIRCUITS.md for the list); showing ${sandbox ? "an empty sandbox" : "the default example"}.`;
    }
    const spec = cloneSpec(base);
    if (sandbox && base !== SANDBOX) {
      spec.width = Math.max(posNum(spec.width, 0), SANDBOX.width!);
      spec.height = Math.max(posNum(spec.height, 0), SANDBOX.height!);
    }
    return { original: spec, loadMsg: msg };
  }, [circuit, sandbox, given]);

  const [spec, setSpec] = useState<CircuitSpec>(() => cloneSpec(original));
  const [epoch, setEpoch] = useState(0);
  const memRef = useRef<SimMemory | null>(null);
  const sim = useMemo(() => new Simulation(spec, memRef.current), [spec, epoch]);
  const simRef = useRef(sim);
  simRef.current = sim;

  const [mode, setMode] = useState<"run" | "edit">(sandbox && editable ? "edit" : "run");
  const [tool, setTool] = useState<Tool>("select");
  const [sel, setSel] = useState<Sel>(null);
  const [hover, setHover] = useState<Hover>(null);
  const [cursor, setCursor] = useState<[number, number] | null>(null);
  const [wireStart, setWireStartState] = useState<[number, number] | null>(null);
  const wireStartRef = useRef<[number, number] | null>(null);
  const setWireStart = (p: [number, number] | null) => {
    wireStartRef.current = p;
    setWireStartState(p);
  };
  const [running, setRunning] = useState(true);
  const [speed, setSpeed] = useState(1);
  const [, setFrame] = useState(0);
  const [met, setMet] = useState<ReadonlySet<string>>(() => new Set());

  const bufferRef = useRef<ScopeBuffer | null>(null);
  bufferRef.current ??= new ScopeBuffer();
  const buffer = bufferRef.current;
  const ranges = useRef(new Map<string, [number, number]>()).current;
  /** Where each slider's thumb was put, before its value was rounded to one of the standard series. */
  const thumbs = useRef(new Map<string, number>()).current;
  const phases = useRef(new Map<string, number>()).current;
  const irefRef = useRef(1e-6);
  /** The largest current the circuit carried before the reader changed anything: what the pace of the dots is measured against. */
  const homeRef = useRef({ i: 1e-6, fixed: false });
  const accRef = useRef(0);
  /** The simulation whose first instant the scope has already been given. */
  const seenRef = useRef<Simulation | null>(null);
  const holdRef = useRef(new Map<string, number>());
  const visibleRef = useRef(true);
  /** Whether the figure is on screen: the animation loop runs only while it is. */
  const [visible, setVisible] = useState(true);
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const dragRef = useRef<
    | { kind: "part"; id: string; ox: number; oy: number; sx: number; sy: number; ends: { index: number; end: 0 | 1; x: number; y: number }[] }
    | { kind: "wireEnd"; index: number; end: 0 | 1 }
    | null
  >(null);
  /** Run mode: where a press started, so a tap flips a switch but a scroll does not. */
  const tapRef = useRef<{ id: string; x: number; y: number } | null>(null);
  /** Edit history for Undo (specs before each change). */
  const histRef = useRef<CircuitSpec[]>([]);

  // A new circuit prop: start again.
  const firstRef = useRef(true);
  useEffect(() => {
    if (firstRef.current) {
      firstRef.current = false;
      return;
    }
    memRef.current = null;
    buffer.clear();
    phases.clear();
    setSpec(cloneSpec(original));
    setSel(null);
    setEpoch((e) => e + 1);
  }, [original, buffer, phases]);

  // ── timing ──
  const baseScale = posNum(spec.timeScale, 1);
  const timeScale = baseScale * speed;
  const dt = spec.dt && spec.dt > 0 ? Math.max(spec.dt, timeScale / 3600) : timeScale / 600;
  const window = posNum(spec.scope?.window, 2 * baseScale) * speed;
  const probes = spec.probes ?? [];
  const span = statSpan(window, sim.period);
  const statFrom = (t: number) => t - statSpan(window, sim.period, t);

  const probeValue = (p: ProbeSpec): number => {
    if (p.stat) return buffer.stat(p.id, statFrom(sim.time), p.stat);
    return sim.probe(p);
  };

  // ── editing operations ──
  const updateSpec = (f: (s: CircuitSpec) => CircuitSpec, record = true) => {
    memRef.current = simRef.current.memory();
    if (record) pushHistory();
    setSpec((s) => f(s));
  };
  const pushHistory = () => {
    const h = histRef.current;
    if (h[h.length - 1] !== spec) h.push(spec);
    if (h.length > 100) h.shift();
  };
  const undo = () => {
    const prev = histRef.current.pop();
    if (!prev) return;
    memRef.current = simRef.current.memory();
    setSpec(prev);
    setSel(null);
    setWireStart(null);
  };
  const setPart = (id: string, patch: Partial<PartSpec>) =>
    updateSpec((s) => ({ ...s, components: s.components.map((c) => (c.id === id ? { ...c, ...patch } : c)) }));
  /** Give one parameter a new value. A label that spells out the old one ("valve 24 Ω") makes way for the value itself. */
  const setParam = (p: PartSpec, key: ParamDef["key"], v: number) =>
    setPart(p.id, { [key]: v, ...(typeof p.label === "string" && /\d/.test(p.label) ? { label: undefined } : {}) } as Partial<PartSpec>);
  const partSpec = (id: string) => spec.components.find((c) => c.id === id);

  const nextId = (prefix: string, used: Iterable<string>) => {
    const set = new Set(used);
    let n = 1;
    while (set.has(`${prefix}${n}`)) n++;
    return `${prefix}${n}`;
  };

  const addProbe = (p: Omit<ProbeSpec, "id"> & { id?: string }) =>
    updateSpec((s) => {
      const id = p.id && !(s.probes ?? []).some((q) => q.id === p.id) ? p.id : nextId("P", (s.probes ?? []).map((q) => q.id));
      const probe: ProbeSpec = { ...p, id, label: p.label ?? id };
      return { ...s, probes: [...(s.probes ?? []), probe], scope: { ...(s.scope ?? {}), traces: [...(s.scope?.traces ?? []), id] } };
    });

  const deleteSel = () => {
    if (!sel) return;
    if (sel.kind === "part") {
      const id = sel.id;
      updateSpec((s) => {
        const probes2 = (s.probes ?? []).filter((p) => p.part !== id);
        const keep = new Set(probes2.map((p) => p.id));
        return {
          ...s,
          components: s.components.filter((c) => c.id !== id),
          probes: probes2,
          controls: (s.controls ?? []).filter((c) => c.part !== id),
          scope: s.scope ? { ...s.scope, traces: s.scope.traces.filter((t) => keep.has(t)) } : undefined,
        };
      });
    } else if (sel.kind === "wire") {
      const i = sel.index;
      updateSpec((s) => ({ ...s, wires: s.wires.filter((_, k) => k !== i) }));
    } else {
      const id = sel.id;
      updateSpec((s) => ({
        ...s,
        probes: (s.probes ?? []).filter((p) => p.id !== id),
        scope: s.scope ? { ...s.scope, traces: s.scope.traces.filter((t) => t !== id) } : undefined,
      }));
    }
    setSel(null);
  };

  const rotateSel = () => {
    if (sel?.kind !== "part") return;
    const p = partSpec(sel.id);
    if (p) setPart(p.id, { rot: (((p.rot ?? 0) + 90) % 360) as PartSpec["rot"] });
  };
  const flipSel = () => {
    if (sel?.kind !== "part") return;
    const p = partSpec(sel.id);
    if (p) setPart(p.id, { flip: !p.flip });
  };

  const finishWire = (a: [number, number], b: [number, number]) => {
    if (a[0] === b[0] && a[1] === b[1]) return;
    const add: WireSpec[] = a[0] === b[0] || a[1] === b[1] ? [[a[0], a[1], b[0], b[1]]] : [[a[0], a[1], b[0], a[1]], [b[0], a[1], b[0], b[1]]];
    updateSpec((s) => ({ ...s, wires: [...s.wires, ...add] }));
    setWireStart(null);
  };

  const resetSim = () => {
    memRef.current = null;
    buffer.clear();
    phases.clear();
    ranges.clear();
    holdRef.current.clear();
    accRef.current = 0;
    setEpoch((e) => e + 1);
  };
  const resetOriginal = () => {
    histRef.current = [];
    setSpec(cloneSpec(original));
    setSel(null);
    setWireStart(null);
    setSpeed(1);
    resetSim();
  };

  // ── hit testing ──
  /** Hit targets are at least ~12 screen px, however small the drawing is shown (grid cells). */
  const reachRef = useRef(0);
  const hitTest = (gx: number, gy: number): Sel => {
    const reach = reachRef.current;
    for (const pr of probes) if (pr.at && Math.hypot(pr.at[0] - gx, pr.at[1] - gy) < Math.max(0.22, 0.8 * reach) && mode === "edit") return { kind: "probe", id: pr.id };
    let best: Sel = null;
    let bestD = Math.max(0.4, reach);
    for (const p of sim.parts) {
      for (const s of hitSegments(p.spec, p.pts)) {
        const d = distToSeg(gx, gy, ...s);
        if (d < bestD) {
          bestD = d;
          best = { kind: "part", id: p.spec.id };
        }
      }
    }
    if (best) return best;
    let wd = Math.max(0.22, 0.8 * reach);
    sim.spec.wires.forEach((w, i) => {
      const d = distToSeg(gx, gy, w[0], w[1], w[2], w[3]);
      if (d < wd) {
        wd = d;
        best = { kind: "wire", index: i };
      }
    });
    return best;
  };

  const toGrid = (e: ReactPointerEvent<SVGSVGElement>): [number, number] | null => {
    const ctm = e.currentTarget.getScreenCTM?.();
    if (!ctm) return null;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(ctm.inverse());
    return [p.x / G, p.y / G];
  };

  const onPointerDown = (e: ReactPointerEvent<SVGSVGElement>) => {
    const g = toGrid(e);
    if (!g) return;
    const [gx, gy] = g;
    const snap: [number, number] = [Math.max(0, Math.round(gx)), Math.max(0, Math.round(gy))];
    const hit = hitTest(gx, gy);
    if (mode === "run") {
      // Act on release, so that a finger scrolling the page across the schematic does not flip switches.
      tapRef.current = hit?.kind === "part" ? { id: hit.id, x: gx, y: gy } : null;
      if (!hit) setSel(null);
      return;
    }
    e.currentTarget.setPointerCapture?.(e.pointerId);
    if (tool === "wire") {
      const start = wireStartRef.current;
      if (start) finishWire(start, snap);
      else setWireStart(snap);
      return;
    }
    if (tool === "probe") {
      addProbe({ at: snap });
      setTool("select");
      return;
    }
    if (tool !== "select") {
      const def = PARTS[tool];
      const id = nextId(def.prefix, spec.components.map((c) => c.id));
      const part: PartSpec = { id, type: tool, x: snap[0], y: snap[1], rot: 0 };
      if (tool === "led") part.color = "red";
      updateSpec((s) => ({ ...s, components: [...s.components, part] }));
      setSel({ kind: "part", id });
      setTool("select");
      return;
    }
    // select tool: grab a selected wire's end, a part, a wire or a probe
    if (sel?.kind === "wire") {
      const w = spec.wires[sel.index];
      if (w) {
        for (const end of [0, 1] as const) {
          if (Math.hypot(w[end * 2]! - gx, w[end * 2 + 1]! - gy) < Math.max(0.35, reachRef.current)) {
            pushHistory();
            dragRef.current = { kind: "wireEnd", index: sel.index, end };
            return;
          }
        }
      }
    }
    setSel(hit);
    if (hit?.kind === "part") {
      const p = partSpec(hit.id);
      const live = sim.byId.get(hit.id);
      if (p) {
        // Wire ends sitting on this part's terminals follow it while it is dragged.
        const ends: { index: number; end: 0 | 1; x: number; y: number }[] = [];
        spec.wires.forEach((w, index) => {
          for (const end of [0, 1] as const) {
            const x = w[end * 2]!;
            const y = w[end * 2 + 1]!;
            if (live?.pts.some((t) => Math.abs(t.x - x) < 1e-9 && Math.abs(t.y - y) < 1e-9)) ends.push({ index, end, x, y });
          }
        });
        pushHistory();
        dragRef.current = { kind: "part", id: p.id, ox: p.x, oy: p.y, sx: gx, sy: gy, ends };
      }
    }
  };

  const onPointerMove = (e: ReactPointerEvent<SVGSVGElement>) => {
    const g = toGrid(e);
    if (!g) return;
    const [gx, gy] = g;
    const snap: [number, number] = [Math.max(0, Math.round(gx)), Math.max(0, Math.round(gy))];
    if (mode === "edit" && (!cursor || cursor[0] !== snap[0] || cursor[1] !== snap[1])) setCursor(snap);
    const d = dragRef.current;
    if (d?.kind === "part") {
      const ddx = Math.max(-d.ox, Math.round(gx - d.sx));
      const ddy = Math.max(-d.oy, Math.round(gy - d.sy));
      const nx = d.ox + ddx;
      const ny = d.oy + ddy;
      const p = partSpec(d.id);
      if (p && (p.x !== nx || p.y !== ny))
        updateSpec(
          (s) => ({
            ...s,
            components: s.components.map((c) => (c.id === d.id ? { ...c, x: nx, y: ny } : c)),
            wires: s.wires.map((w, k) => {
              const mine = d.ends.filter((e) => e.index === k);
              if (!mine.length) return w;
              const nw = [...w] as [number, number, number, number];
              for (const e of mine) {
                nw[e.end * 2] = e.x + ddx;
                nw[e.end * 2 + 1] = e.y + ddy;
              }
              return nw;
            }),
          }),
          false,
        );
      return;
    }
    if (d?.kind === "wireEnd") {
      const w = spec.wires[d.index];
      if (w && (w[d.end * 2] !== snap[0] || w[d.end * 2 + 1] !== snap[1])) {
        const nw = [...w] as [number, number, number, number];
        nw[d.end * 2] = snap[0];
        nw[d.end * 2 + 1] = snap[1];
        updateSpec((s) => ({ ...s, wires: s.wires.map((x, k) => (k === d.index ? nw : x)) }), false);
      }
      return;
    }
    const target = hitTest(gx, gy);
    setHover({ target, x: gx, y: gy });
  };

  const onPointerUp = (e: ReactPointerEvent<SVGSVGElement>) => {
    const g = toGrid(e);
    const d = dragRef.current;
    dragRef.current = null;
    if (mode === "run") {
      const tap = tapRef.current;
      tapRef.current = null;
      if (tap && g && Math.hypot(g[0] - tap.x, g[1] - tap.y) < 0.5) {
        const p = partSpec(tap.id);
        if (p && PARTS[p.type]?.toggle) setPart(p.id, { closed: !p.closed });
        setSel({ kind: "part", id: tap.id });
      }
      return;
    }
    const h = histRef.current;
    if ((d?.kind === "part" || d?.kind === "wireEnd") && h[h.length - 1] === spec) h.pop(); // a click that moved nothing
    if (d?.kind === "part" && d.ends.length) {
      // Wires that followed the part: square up any that went diagonal (an L, corner on the fixed end's row), drop any of zero length.
      const touched = new Set(d.ends.map((e) => e.index));
      updateSpec(
        (s) => ({
          ...s,
          wires: s.wires.flatMap((w, k): WireSpec[] => {
            if (!touched.has(k)) return [w];
            const [x1, y1, x2, y2] = w;
            if (x1 === x2 && y1 === y2) return [];
            if (x1 === x2 || y1 === y2) return [w];
            // Leave the fixed end in its original direction, then turn the corner towards the part.
            const moved = d.ends.find((e) => e.index === k)!;
            const [fx, fy, mx, my] = moved.end === 0 ? [x2, y2, x1, y1] : [x1, y1, x2, y2];
            const wasHorizontal = Math.abs(moved.y - fy) < 1e-9;
            const cx = wasHorizontal ? mx : fx;
            const cy = wasHorizontal ? fy : my;
            return [
              [fx, fy, cx, cy],
              [cx, cy, mx, my],
            ];
          }),
        }),
        false,
      );
    }
    if (d?.kind === "wireEnd") {
      // A wire dragged to zero length disappears.
      const w = spec.wires[d.index];
      if (w && w[0] === w[2] && w[1] === w[3]) {
        updateSpec((s) => ({ ...s, wires: s.wires.filter((_, k) => k !== d.index) }));
        setSel(null);
      }
    }
    if (!g || mode !== "edit" || tool !== "wire") return;
    const start = wireStartRef.current;
    const snap: [number, number] = [Math.max(0, Math.round(g[0])), Math.max(0, Math.round(g[1]))];
    if (start && (start[0] !== snap[0] || start[1] !== snap[1])) finishWire(start, snap);
  };

  const onKeyDown = (e: KeyboardEvent<SVGSVGElement>) => {
    if ((e.key === "z" || e.key === "Z") && (e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      undo();
      return;
    }
    if (e.key === "Escape") {
      setTool("select");
      setWireStart(null);
      setSel(null);
      return;
    }
    if (mode === "run") {
      if (e.key === " ") {
        e.preventDefault();
        setRunning((r) => !r);
      }
      return;
    }
    if (e.key === "Delete" || e.key === "Backspace") {
      e.preventDefault();
      deleteSel();
    } else if (e.key === "r" || e.key === "R") rotateSel();
    else if (e.key === "f" || e.key === "F") flipSel();
  };

  // ── the clock ──
  const advance = (realDt: number) => {
    const s = simRef.current;
    accRef.current += realDt * timeScale;
    let n = Math.floor(accRef.current / dt);
    if (n > 60) {
      n = 60;
      accRef.current = 0;
    } else accRef.current -= n * dt;
    const goals = (spec.goals ?? []).filter((g) => !met.has(g.key));
    const newlyMet: string[] = [];
    const sample: Record<string, number> = {};
    if (seenRef.current !== s) {
      // A flipped switch or a moved slider starts a new simulation. Its first instant holds the top of a spike that
      // has already fallen by the end of the first step (a coil cut off), so the scope and the statistics get it too.
      seenRef.current = s;
      if (buffer.count > 0) {
        for (const p of probes) sample[p.id] = s.probe(p);
        buffer.push(s.time, sample, Number.POSITIVE_INFINITY);
        homeRef.current.fixed ||= homeRef.current.i > 1e-6;
      } else homeRef.current = { i: 1e-6, fixed: false };
    }
    for (let k = 0; k < n; k++) {
      s.step(dt);
      for (const p of probes) sample[p.id] = s.probe(p);
      buffer.push(s.time, sample, sampleGap(window, span));
      if (goals.length) {
        const st = s.state((id) => {
          const p = probes.find((q) => q.id === id);
          if (!p) return 0;
          return p.stat ? buffer.stat(id, statFrom(s.time), p.stat) : s.probe(p);
        });
        for (const g of goals) {
          if (newlyMet.includes(g.key)) continue;
          let ok = false;
          try {
            ok = !!g.test(st);
          } catch {
            ok = false;
          }
          const h = ok ? (holdRef.current.get(g.key) ?? 0) + realDt / n : 0;
          holdRef.current.set(g.key, h);
          if (ok && h >= Math.max(0, g.hold ?? 0.4)) newlyMet.push(g.key);
        }
      }
    }
    if (newlyMet.length) {
      for (const k of newlyMet) lab.report(k);
      setMet((m) => new Set([...m, ...newlyMet]));
    }
    // current dots
    const currents = dotCurrents(s);
    let max = 0;
    for (const c of currents.values()) if (Math.abs(c.i) > max) max = Math.abs(c.i);
    // The largest current sets the pace and the rest move in proportion. As first drawn the pace is 80 units a second; from
    // then on it falls and rises with the current, to twice that at most. A circuit with no current yet takes the first one
    // it gets, above 1 µA, so leakage (pA–nA) does not look like a real current.
    const home = homeRef.current;
    if (!home.fixed) home.i = Math.max(home.i, max);
    irefRef.current = (home.i + max) / 2;
    for (const [k, c] of currents) phases.set(k, (phases.get(k) ?? 0) + dotSpeed(c.i) * realDt);
  };
  const advanceRef = useRef(advance);
  advanceRef.current = advance;

  const dotSpeed = (i: number) => {
    const r = i / irefRef.current;
    if (!Number.isFinite(r) || Math.abs(r) < 2e-3 || Math.abs(i) < 1e-10) return 0;
    return r * 80;
  };

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver((entries) => {
      for (const en of entries) {
        visibleRef.current = en.isIntersecting;
        setVisible(en.isIntersecting);
      }
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // The schematic's on-screen width, so text can be enlarged when the drawing is shrunk (phones).
  const [shownW, setShownW] = useState(0);
  useEffect(() => {
    const el = wrapRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => {
      const w = el.querySelector("svg")?.getBoundingClientRect().width ?? 0;
      setShownW((old) => (Math.abs(old - w) > 2 ? w : old));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    // Off screen there is nothing to animate: stop asking for frames at all, and start again when it comes back.
    if (!running || !visible) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const realDt = Math.min(0.05, Math.max(0, (now - last) / 1000));
      last = now;
      if (visibleRef.current) {
        advanceRef.current(realDt);
        setFrame((f) => (f + 1) % 1_000_000);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [running, visible]);

  // ── layout ──
  let maxX = 4;
  let maxY = 3;
  for (const p of sim.parts) for (const t of p.pts) (maxX = Math.max(maxX, t.x)), (maxY = Math.max(maxY, t.y));
  for (const w of sim.spec.wires) (maxX = Math.max(maxX, w[0], w[2])), (maxY = Math.max(maxY, w[1], w[3]));
  const cellsW = Math.max(posNum(spec.width, 0), Math.ceil(maxX + 2)) + (mode === "edit" && !sandbox ? 4 : 0);
  /** Edit mode adds working room on both sides of a preset, so the circuit stays put when the mode changes. */
  const X0 = mode === "edit" && !sandbox ? -2 * G : 0;
  const cellsH = Math.max(posNum(spec.height, 0), Math.ceil(maxY + 1.5)) + (mode === "edit" && !sandbox ? 2 : 0);
  const W = cellsW * G;
  const H = cellsH * G;
  /** Text magnification: 1 at normal size, up to 1.35 when the drawing is shown at under ~80 % (narrow screens). */
  const ts = shownW > 0 ? Math.min(1.35, Math.max(1, (0.8 * W) / shownW)) : 1;
  /** How far left and right the circuit reaches, lettering included. The frame is made to hold it (below, once every label has its place). */
  let left = Infinity;
  let right = -Infinity;
  const extend = (a: number, b: number) => {
    left = Math.min(left, a);
    right = Math.max(right, b);
  };
  /** Room for a line of text of `n` characters. Both typefaces average at most 0.6 em a character. */
  const extendText = (x: number, anchor: "start" | "middle" | "end", n: number, size: number) => {
    const w = n * 0.6 * size;
    const a = anchor === "start" ? x : anchor === "end" ? x - w : x - w / 2;
    extend(a, a + w);
  };
  for (const p of sim.parts) for (const t of p.pts) extend(t.x * G - 18, t.x * G + 18);
  for (const w of sim.spec.wires) extend(Math.min(w[0], w[2]) * G - 2, Math.max(w[0], w[2]) * G + 2);

  // ── drawing ──
  const probeColor = (id: string) => {
    const i = probes.findIndex((p) => p.id === id);
    return i >= 0 ? i + 1 : 1;
  };
  const currents = dotCurrents(sim);
  const nodeCount = new Map<number, number>();
  for (const p of sim.parts) for (const n of p.nodes) nodeCount.set(n, (nodeCount.get(n) ?? 0) + 1);
  const wireTouches = new Set<string>();
  for (const w of sim.spec.wires) wireTouches.add(`${w[0]},${w[1]}`), wireTouches.add(`${w[2]},${w[3]}`);

  const isSel = (s: Sel) => sameSel(sel, s);
  const isHover = (s: Sel) => !!hover && sameSel(hover.target, s);

  const wires = sim.spec.wires.map((w, i) => {
    const s: Sel = { kind: "wire", index: i };
    const color = isSel(s) ? C.accent : isHover(s) ? C.accent2 : C.muted;
    return <line key={`w${i}`} x1={w[0] * G} y1={w[1] * G} x2={w[2] * G} y2={w[3] * G} stroke={color} strokeWidth={isSel(s) ? 3 : 2} strokeLinecap="round" />;
  });

  const parts = sim.parts.map((p) => {
    const s: Sel = { kind: "part", id: p.spec.id };
    const color = isSel(s) ? C.accent : isHover(s) ? C.accent2 : C.fg;
    let glow = 0;
    let overload = false;
    if (p.spec.type === "led") {
      const i = sim.part(p.spec.id).i;
      glow = Math.max(0, Math.min(1, Math.pow(Math.max(0, i) / 0.012, 0.6)));
      overload = i > LED_IMAX;
    }
    return (
      <g key={`p${p.spec.id}`} transform={partTransform(p.spec)} style={{ cursor: mode === "run" && PARTS[p.spec.type]?.toggle ? "pointer" : undefined }}>
        <PartSymbol spec={p.spec} color={color} glow={glow} overload={overload} />
      </g>
    );
  });

  const labels = sim.parts.map((p) => {
    const anchor = labelAnchor(p.spec);
    if (!anchor || p.spec.label === "") return null;
    const pts = p.pts;
    let lx: number;
    let ly: number;
    let textAnchor: "start" | "middle" | "end";
    if (pts.length === 2 && p.spec.type !== "spdt") {
      // Two-terminal parts: label above a horizontal part, right of a vertical one; `flip` moves it to the other side.
      const a = pts[0]!;
      const b = pts[1]!;
      const cx = ((a.x + b.x) / 2) * G;
      const cy = ((a.y + b.y) / 2) * G;
      const s = p.spec.flip ? -1 : 1;
      // An LED's light arrows stick out on the label side: keep the label clear of them.
      const extra = p.spec.type === "led" ? 9 : 0;
      if (Math.abs(a.x - b.x) < 1e-9) {
        lx = cx + (24 + extra) * s;
        ly = cy;
        textAnchor = s > 0 ? "start" : "end";
      } else {
        lx = cx;
        ly = cy - (25 + extra) * s;
        textAnchor = "middle";
      }
    } else {
      [lx, ly] = toGlobal(p.spec, anchor[0], anchor[1]);
      const [cx, cy] = toGlobal(p.spec, anchor[0], 0);
      const dx = lx - cx;
      const dy = ly - cy;
      const mx = pts.reduce((acc, t) => acc + t.x, 0) / Math.max(1, pts.length);
      textAnchor = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? "start" : "end") : Math.abs(dy) < 1 ? (lx >= mx * G ? "start" : "end") : "middle";
    }
    const value = p.spec.type === "rail" ? `${paramOf(p.spec, "value") >= 0 ? "+" : ""}${formatValue(paramOf(p.spec, "value"), "V")}` : valueText(p.spec, formatValue);
    const showId = p.spec.type !== "rail";
    // A value a slider can change gets room for six characters ("4.7 kΩ"), so the frame does not breathe as it moves.
    const room = value && typeof p.spec.label !== "string" ? Math.max(value.length, 6) : value.length;
    extendText(lx, textAnchor, (showId ? p.spec.id.length + 1 : 0) + room, 11.5 * ts);
    return (
      <text key={`l${p.spec.id}`} x={lx} y={ly} textAnchor={textAnchor} dominantBaseline="middle" className="w-svg-label" style={{ fontSize: 11.5 * ts, pointerEvents: "none" }}>
        {showId && <tspan fill={C.faint}>{`${p.spec.id}${value ? " " : ""}`}</tspan>}
        {value && <tspan fill={C.muted}>{value}</tspan>}
      </text>
    );
  });

  const dots: ReactNode[] = [];
  for (const [k, c] of currents) {
    if (dotSpeed(c.i) === 0) continue;
    for (const [x, y] of dotsAlong(c.pts, phases.get(k) ?? 0, 16)) dots.push(<circle key={`${k}:${dots.length}`} cx={x} cy={y} r={3} fill={C.warn} stroke={C.surface} strokeWidth={1} />);
  }

  const junctions = sim.junctions.map(([x, y]) => <circle key={`j${x},${y}`} cx={x * G} cy={y * G} r={3.6} fill={C.muted} />);

  const openTerms: ReactNode[] = [];
  if (mode === "edit") {
    for (const p of sim.parts) {
      if (p.spec.type === "ground") continue;
      p.pts.forEach((t, k) => {
        const n = p.nodes[k] ?? 0;
        if ((nodeCount.get(n) ?? 0) < 2 && !wireTouches.has(`${t.x},${t.y}`) && !(n === 0 && sim.hasGround))
          openTerms.push(<circle key={`o${p.spec.id}${k}`} cx={t.x * G} cy={t.y * G} r={3.4} fill={C.surface} stroke={C.bad} strokeWidth={1.5} />);
      });
    }
  }

  const probeMarks = probes.map((p) => {
    if (!p.at || p.hidden || p.stat) return null;
    const col = seriesColor(probeColor(p.id));
    const s: Sel = { kind: "probe", id: p.id };
    const v = liveParts(sim.probe(p), "V");
    const x = p.at[0] * G;
    const y = p.at[1] * G;
    const toLeft = p.tag === "nw" || p.tag === "sw";
    // Room for the longest reading ("−8.88 mV"), whatever it is now: the frame must not move with the numbers.
    extendText(toLeft ? x - 8 : x + 8, toLeft ? "end" : "start", probeLabel(p).length + 9, 11 * ts);
    return (
      <g key={`pr${p.id}`} style={{ pointerEvents: "none" }}>
        <circle cx={x} cy={y} r={isSel(s) ? 6 : 4.5} fill={col} stroke={C.surface} strokeWidth={1.5} />
        <text
          x={toLeft ? x - 8 : x + 8}
          y={p.tag === "se" || p.tag === "sw" ? y + 14 : y - 11}
          textAnchor={toLeft ? "end" : "start"}
          dominantBaseline="middle"
          className="w-svg-label w-svg-mono"
          fill={col}
          style={{ fontSize: 11 * ts }}
        >
          {`${probeLabel(p)} ${v.value} ${v.unit}`}
        </text>
      </g>
    );
  });

  // The frame: the grid the circuit is drawn on, widened where a label sticks out of it. Where that grid has to be
  // shown reduced (phones, the widest circuits) it closes in on the circuit instead, to keep the lettering readable.
  const closeIn = mode === "run" && shownW > 0 && shownW < W && left < right;
  const VX = Math.floor(closeIn ? left - 6 : Math.min(X0, left - 6));
  const VW = Math.ceil(closeIn ? right + 6 : Math.max(X0 + W, right + 6)) - VX;
  reachRef.current = shownW > 0 ? (12 * VW) / G / shownW : 0;

  // edit-mode overlays
  const overlays: ReactNode[] = [];
  if (mode === "edit" && cursor) {
    const [cx, cy] = cursor;
    if (tool === "wire") {
      const st = wireStart;
      if (st) {
        const pts = st[0] === cx || st[1] === cy ? [st, cursor] : [st, [cx, st[1]], cursor];
        overlays.push(
          <polyline key="wp" points={pts.map((q) => `${q[0] * G},${q[1] * G}`).join(" ")} fill="none" stroke={C.accent} strokeWidth={2} strokeDasharray="5 4" />,
          <circle key="ws" cx={st[0] * G} cy={st[1] * G} r={4} fill={C.accent} />,
        );
      }
      overlays.push(<circle key="wc" cx={cx * G} cy={cy * G} r={4} fill="none" stroke={C.accent} strokeWidth={1.5} />);
    } else if (tool === "probe") {
      overlays.push(<circle key="pc" cx={cx * G} cy={cy * G} r={5} fill={C.accent2} opacity={0.6} />);
    } else if (tool !== "select") {
      const ghost: PartSpec = { id: "ghost", type: tool, x: cx, y: cy, rot: 0, color: "red" };
      overlays.push(
        <g key="ghost" transform={partTransform(ghost)} opacity={0.45} style={{ pointerEvents: "none" }}>
          <PartSymbol spec={ghost} color={C.accent} />
        </g>,
      );
    }
  }

  // hover tooltip
  let tooltip: ReactNode = null;
  if (hover?.target && !dragRef.current) {
    const lines: string[] = [];
    let title = "";
    const t = hover.target;
    if (t.kind === "part") {
      const p = sim.byId.get(t.id);
      if (p) {
        const m = sim.part(t.id);
        const ty = p.spec.type;
        title = `${t.id} · ${PARTS[ty].name}`;
        const tv = (k: number) => sim.nodeV(p.nodes[k] ?? 0);
        if (ty === "npn" || ty === "pnp") {
          const vb = tv(0);
          const ve = ty === "npn" ? tv(2) : tv(1);
          lines.push(`VCE ${formatLive(m.v, "V")}`, `VBE ${formatLive(vb - ve, "V")}`, `IC ${formatLive(m.i, "A")}`, `IB ${formatLive(m.terms[0] ?? 0, "A")}`);
        } else if (ty === "nmos" || ty === "pmos") {
          const vs = ty === "nmos" ? tv(2) : tv(1);
          lines.push(`VDS ${formatLive(m.v, "V")}`, `VGS ${formatLive(tv(0) - vs, "V")}`, `ID ${formatLive(m.i, "A")}`);
        } else if (ty === "opamp") {
          lines.push(`Vout ${formatLive(m.v, "V")}`, `V+ − V− ${formatLive(tv(1) - tv(0), "V")}`, `Iout ${formatLive(m.i, "A")}`);
        } else if (ty === "ground") {
          lines.push("0 V: the reference for every voltage");
        } else if (ty === "rail") {
          lines.push(`V ${formatLive(m.v, "V")}`, `supplies ${formatLive(m.i, "A")}`);
        } else {
          lines.push(`V ${formatLive(m.v, "V")}`, `I ${formatLive(m.i, "A")}`);
        }
        if (ty !== "ground") lines.push(powerText(ty, m.p));
        if (PARTS[ty].toggle) lines.push(mode !== "run" ? "switch to Run to click it" : ty === "spdt" ? "click to flip" : `${p.spec.closed ? "closed" : "open"} · click to flip`);
      }
    } else if (t.kind === "wire") {
      const w = sim.spec.wires[t.index];
      if (w) {
        title = "Wire";
        lines.push(`V ${formatLive(sim.pointV(w[0], w[1]), "V")}`);
        let best: { i: number } | undefined;
        let bd = Infinity;
        for (const [k, c] of currents) {
          if (!k.startsWith(`w${t.index}:`)) continue;
          const [a, b] = c.pts;
          const d = a && b ? distToSeg(hover.x * G, hover.y * G, a[0], a[1], b[0], b[1]) : Infinity;
          if (d < bd) (bd = d), (best = c);
        }
        if (best) lines.push(`I ${formatLive(Math.abs(best.i), "A")}`);
      }
    } else {
      const p = probes.find((q) => q.id === t.id);
      if (p) {
        title = `Probe ${probeLabel(p)}`;
        lines.push(formatLive(sim.probe(p), "V"));
      }
    }
    if (title) {
      const all = [title, ...lines];
      const lh = 15 * ts;
      const tw = Math.max(...all.map((s) => s.length)) * 6.9 * ts + 18;
      const th = all.length * lh + 10;
      let x = hover.x * G + 14;
      let y = hover.y * G + 14;
      if (x + tw > VX + VW) x = hover.x * G - tw - 10;
      if (y + th > H) y = hover.y * G - th - 10;
      x = Math.max(VX, x);
      y = Math.max(0, y);
      tooltip = (
        <g style={{ pointerEvents: "none" }}>
          <rect x={x} y={y} width={tw} height={th} rx={6} fill={C.surface} stroke={C.grid} opacity={0.96} />
          {all.map((s, i) => (
            <text key={i} x={x + 9} y={y + lh + i * lh} className={i === 0 ? "w-svg-label" : "w-svg-label w-svg-mono"} fill={i === 0 ? C.fg : C.muted} style={{ fontSize: 11.5 * ts, fontWeight: i === 0 ? 600 : 400 }}>
              {s}
            </text>
          ))}
        </g>
      );
    }
  }

  const gridDots =
    mode === "edit" ? (
      // The class takes the figure's paper dots away, which would be mistaken for the points a wire snaps to.
      <g className="w-grid-lines">
        <defs>
          <pattern id={`grid-${uid}`} width={G} height={G} patternUnits="userSpaceOnUse">
            <circle cx={0} cy={0} r={1.3} fill={C.faint} opacity={0.6} />
            <circle cx={G} cy={0} r={1.3} fill={C.faint} opacity={0.6} />
            <circle cx={0} cy={G} r={1.3} fill={C.faint} opacity={0.6} />
            <circle cx={G} cy={G} r={1.3} fill={C.faint} opacity={0.6} />
          </pattern>
        </defs>
        <rect x={VX} y={0} width={VW} height={H} fill={`url(#grid-${uid})`} />
        {/* No grid points inside the lettering, where one would read as a minus sign ("RL·1 kΩ"): the labels, thick and in the page's color. */}
        <g aria-hidden stroke={C.bg} strokeWidth={8} strokeLinejoin="round">
          {labels}
        </g>
      </g>
    ) : (
      <rect x={VX} y={0} width={VW} height={H} fill="transparent" />
    );

  // ── messages ──
  const messages: SimMessage[] = [];
  if (loadMsg) messages.push({ level: "warn", text: loadMsg });
  for (const m of sim.messages()) if (!messages.some((x) => x.text === m.text)) messages.push(m);

  // ── scope ──
  const traces: Trace[] = (spec.scope?.traces ?? [])
    .map((id) => probes.find((p) => p.id === id))
    .filter((p): p is ProbeSpec => !!p)
    .map((p) => {
      const u = probeUnit(p);
      const v = liveParts(probeValue(p), u);
      return { id: p.id, label: probeLabel(p), unit: u, color: probeColor(p.id), value: `${v.value} ${v.unit}` };
    });

  // ── readouts ──
  const readouts = probes
    .filter((p) => !p.hidden)
    .slice(0, 6)
    .map((p) => {
      const v = liveParts(probeValue(p), probeUnit(p));
      return <Readout key={p.id} label={probeLabel(p)} value={v.value} unit={v.unit} />;
    });

  // ── controls ──
  const paramControl = (p: PartSpec, key: string, c?: ControlSpec): ReactNode => {
    const k = `${p.id}.${key}`;
    if (key === "closed") {
      return <Toggle key={k} label={c?.label ?? `${p.id} ${p.type === "spdt" ? "flipped" : "closed"}`} checked={!!p.closed} onChange={(v) => setPart(p.id, { closed: v })} />;
    }
    if (key === "color") {
      return (
        <Select
          key={k}
          label={c?.label ?? `${p.id} color`}
          value={(p.color ?? "red") as LedColor}
          onChange={(v) => setPart(p.id, { color: v, vf: undefined })}
          options={LED_COLORS.map((col) => ({ value: col, label: col }))}
        />
      );
    }
    const def = PARTS[p.type]?.params.find((d) => d.key === key);
    if (!def) return null;
    const log = c?.log ?? !!def.log;
    let min = c?.min ?? def.min;
    let max = c?.max ?? def.max;
    if (log && !(min > 0)) min = def.min > 0 ? def.min : 1e-3;
    if (!(max > min)) max = min * 10 + 1;
    const value = paramOf(p, def.key);
    // The thumb stays where it was put. Moved back to the rounded value, it could not be moved at all with the arrow
    // keys on a narrow range, where one press is less than a step of the series.
    const put = thumbs.get(k);
    const at = def.e24 && put !== undefined && snapE24(put) === value ? put : value;
    return (
      <Slider
        key={k}
        label={c?.label ?? def.label}
        value={Math.min(max, Math.max(min, at))}
        min={min}
        max={max}
        log={log}
        step={log ? undefined : def.key === "duty" ? 0.01 : roundStep(max - min)}
        format={() => fmtParam(def, value)}
        onChange={(v) => {
          thumbs.set(k, v);
          setParam(p, def.key, def.e24 ? snapE24(v) : Number(v.toPrecision(4)));
        }}
      />
    );
  };

  const exposed = (spec.controls ?? [])
    .map((c) => {
      const p = partSpec(c.part);
      return p ? paramControl(p, c.param ?? "value", c) : null;
    })
    .filter(Boolean);

  const selPart = sel?.kind === "part" ? partSpec(sel.id) : undefined;
  const selLive = selPart ? sim.part(selPart.id) : null;
  const inspector = selPart ? (
    <div style={{ gridColumn: "1 / -1", display: "grid", gap: "0.45rem", padding: "0.6rem 0.75rem", borderRadius: 10, border: "1px solid var(--border-2)", background: "var(--surface-2)" }}>
      <div style={{ display: "flex", alignItems: "baseline", gap: "0.4rem 1rem" }}>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: "0.4rem 1rem", flex: 1, minWidth: 0 }}>
          <strong style={{ font: "600 0.85rem var(--font-ui)", color: "var(--text)" }}>
            {selPart.id} · {PARTS[selPart.type].name}
          </strong>
          {selLive && selPart.type !== "ground" && (
            <span style={{ font: "500 0.78rem var(--font-mono)", color: "var(--text-2)" }}>
              {keepUnits(`V\u00a0${formatLive(selLive.v, "V")} · I\u00a0${formatLive(selLive.i, "A")} · ${powerText(selPart.type, selLive.p)}`)}
            </span>
          )}
        </div>
        <Button variant="ghost" onClick={() => setSel(null)} title="Close the inspector">
          ✕
        </Button>
      </div>
      <ValueEntry part={selPart} onSet={(k, v) => setParam(selPart, k, v)} />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 16rem), 1fr))", gap: "0.4rem 1.4rem" }}>
        {PARTS[selPart.type].params.map((d) => paramControl(selPart, d.key))}
        {PARTS[selPart.type].toggle && paramControl(selPart, "closed")}
        {selPart.type === "led" && paramControl(selPart, "color")}
      </div>
      <ControlRow>
        {mode === "edit" && (
          <>
            <Button onClick={rotateSel} title="Rotate 90° (R)">
              ↻ Rotate
            </Button>
            <Button onClick={flipSel} title="Mirror (F)">
              ⇅ Flip
            </Button>
            <Button onClick={deleteSel} title="Delete (Del)">
              Delete
            </Button>
          </>
        )}
        {selPart.type !== "ground" && (
          <>
            <Button variant="ghost" onClick={() => addProbe({ part: selPart.id, kind: "voltage", label: `V ${selPart.id}` })}>
              + Scope voltage
            </Button>
            {selPart.type !== "rail" && (
              <Button variant="ghost" onClick={() => addProbe({ part: selPart.id, kind: "current", label: `I ${selPart.id}` })}>
                + Scope current
              </Button>
            )}
          </>
        )}
      </ControlRow>
    </div>
  ) : sel && mode === "edit" ? (
    <ControlRow>
      <span style={{ font: "500 0.8rem var(--font-ui)", color: "var(--text-2)" }}>{sel.kind === "wire" ? "Wire selected. Drag its ends to reroute it." : "Probe selected."}</span>
      <Button onClick={deleteSel}>Delete</Button>
    </ControlRow>
  ) : null;

  const modified = spec !== original && JSON.stringify(spec.components) + JSON.stringify(spec.wires) + JSON.stringify(spec.probes ?? []) !== JSON.stringify(original.components) + JSON.stringify(original.wires) + JSON.stringify(original.probes ?? []);

  const controls = (
    <>
      <ControlRow>
        <Button variant="primary" onClick={() => setRunning((r) => !r)}>
          {running ? "❚❚ Pause" : "▶ Run"}
        </Button>
        <Button variant="ghost" onClick={resetSim} title="Discharge everything and restart the clock">
          ↺ Restart
        </Button>
        {modified && (
          <Button variant="ghost" onClick={resetOriginal} title="Undo every change">
            {sandbox && original.components.length === 0 ? "Clear all" : "Reset to original"}
          </Button>
        )}
        {editable && (
          <Segmented
            value={mode}
            onChange={(m) => {
              setMode(m);
              setTool("select");
              setWireStart(null);
              setCursor(null);
            }}
            options={[
              { value: "run", label: "Run" },
              { value: "edit", label: "Edit" },
            ]}
          />
        )}
      </ControlRow>
      <Slider
        label="Time scale"
        value={speed}
        onChange={setSpeed}
        min={0.05}
        max={20}
        log
        format={() => `${formatEng(timeScale, "s", 2, true)} per s`}
      />
      {exposed}
      {inspector}
    </>
  );

  // ── palette ──
  const common: PartType[] = PART_TYPES.filter((t) => PARTS[t].palette);
  const more: PartType[] = PART_TYPES.filter((t) => !PARTS[t].palette);
  const palette =
    mode === "edit" ? (
      <div style={{ display: "grid", gap: "0.45rem", marginBottom: "0.5rem" }}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem", alignItems: "center" }}>
          {(["select", "wire", "probe"] as const).map((t) => (
            <Button key={t} variant={tool === t ? "primary" : "default"} onClick={() => (setTool(t), setWireStart(null))}>
              {t === "select" ? "↖ Select" : t === "wire" ? "╱ Wire" : "◉ Probe"}
            </Button>
          ))}
          <span style={{ width: 1, alignSelf: "stretch", background: "var(--border-2)", margin: "0 0.2rem" }} />
          {common.map((t) => (
            <Button key={t} variant={tool === t ? "primary" : "ghost"} onClick={() => (setTool(t), setWireStart(null))} title={`Place: ${PARTS[t].name}`}>
              {PARTS[t].name.replace(" / DC source", "")}
            </Button>
          ))}
          <Select<string>
            value={more.includes(tool as PartType) ? tool : ""}
            onChange={(v) => v && (setTool(v as PartType), setWireStart(null))}
            options={[{ value: "", label: "More parts…" }, ...more.map((t) => ({ value: t, label: PARTS[t].name }))]}
          />
          <span style={{ width: 1, alignSelf: "stretch", background: "var(--border-2)", margin: "0 0.2rem" }} />
          <Button variant="ghost" onClick={undo} disabled={histRef.current.length === 0} title="Undo the last change (Ctrl/⌘ Z)">
            ↶ Undo
          </Button>
        </div>
        <div style={{ font: "400 0.78rem/1.4 var(--font-ui)", color: "var(--text-3)" }}>
          {tool === "select" && spec.components.length === 0
            ? "Start by picking a part above (a Battery, say), then click on the grid to place it."
            : tool === "select" || tool === "wire" || tool === "probe"
              ? TOOL_HINT[tool]
              : `${PARTS[tool].name}: click on the grid to place it (its first terminal goes where you click). Esc cancels.`}
        </div>
      </div>
    ) : null;

  const goalsList = spec.goals?.length ? (
    <span style={{ display: "block", marginTop: "0.45rem" }}>
      {spec.goals.map((g) => {
        const done = met.has(g.key) || lab.done(g.key);
        return (
          <span key={g.key} style={{ display: "block", color: done ? "var(--good)" : "var(--text-2)" }}>
            {done ? "✓ " : "○ "}
            {keepUnits(g.label)}
          </span>
        );
      })}
    </span>
  ) : null;

  const svgCursor = mode === "edit" ? (tool === "select" ? (hover?.target ? "move" : "default") : "crosshair") : hover?.target?.kind === "part" && PARTS[sim.byId.get(hover.target.id)?.spec.type ?? "ground"]?.toggle ? "pointer" : "default";

  return (
    <Figure
      title={spec.title || "Circuit lab"}
      kicker="Circuit lab"
      caption={
        <>
          {keepUnits(spec.description ?? "Hover over parts, or tap them, to read voltages and currents; click a switch to flip it.")}
          {goalsList}
        </>
      }
      readouts={
        readouts.length ? (
          <>
            {readouts}
            <Readout label="Time" {...liveParts(sim.time, "s")} />
          </>
        ) : undefined
      }
      controls={controls}
    >
      {palette}
      <div ref={wrapRef}>
        <svg
          viewBox={`${VX} 0 ${VW} ${H}`}
          className="w-svg"
          role="img"
          aria-label={`Circuit schematic: ${spec.title || "circuit"}`}
          tabIndex={0}
          style={{ maxWidth: Math.max(VW * 1.4, 320), touchAction: mode === "edit" ? "none" : "pan-y", cursor: svgCursor }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={() => {
            tapRef.current = null;
            dragRef.current = null;
          }}
          onPointerLeave={() => {
            setHover(null);
            setCursor(null);
          }}
          onKeyDown={onKeyDown}
        >
          {gridDots}
          {wires}
          {junctions}
          {parts}
          {openTerms}
          {labels}
          <g style={{ pointerEvents: "none" }}>{dots}</g>
          {probeMarks}
          {overlays}
          {tooltip}
        </svg>
      </div>
      {messages.length > 0 && (
        <div style={{ display: "grid", gap: "0.25rem", margin: "0.35rem 0 0.2rem" }} role="status">
          {messages.slice(0, 4).map((m, i) => (
            <div key={i} style={{ font: "400 0.8rem/1.4 var(--font-ui)", color: "var(--text-2)", borderLeft: `3px solid ${MSG_COLOR[m.level]}`, paddingLeft: "0.55rem" }}>
              {keepUnits(m.text)}
            </div>
          ))}
        </div>
      )}
      {traces.length > 0 && <Scope buffer={buffer} traces={traces} window={window} tNow={sim.time} ranges={ranges} />}
    </Figure>
  );
}

/** Dot paths (pixels) and their currents: wire segments and part leads. */
function dotCurrents(sim: Simulation): Map<string, { pts: [number, number][]; i: number }> {
  const out = new Map<string, { pts: [number, number][]; i: number }>();
  const segI = sim.segmentCurrents();
  sim.segments.forEach((s, k) => {
    out.set(`w${s.wire}:${s.x1},${s.y1}-${s.x2},${s.y2}`, {
      pts: [
        [s.x1 * G, s.y1 * G],
        [s.x2 * G, s.y2 * G],
      ],
      i: segI[k] ?? 0,
    });
  });
  for (const p of sim.parts) {
    const leads = leadsOf(p.spec);
    if (!leads.length) continue;
    const m = sim.part(p.spec.id);
    leads.forEach((l, k) => {
      out.set(`p${p.spec.id}:${k}`, { pts: l.pts.map(([x, y]) => toGlobal(p.spec, x, y)), i: (m.terms[l.term] ?? 0) * l.sign });
    });
  }
  return out;
}

/** Type an exact value: "4.7k", "100n", "2.2 µ". */
function ValueEntry({ part, onSet }: { part: PartSpec; onSet: (key: ParamDef["key"], v: number) => void }) {
  const def = PARTS[part.type]?.params[0];
  const current = def ? paramOf(part, def.key) : 0;
  const shown = def ? fmtParam(def, current) : "";
  const [text, setText] = useState(shown);
  const [bad, setBad] = useState(false);
  useEffect(() => {
    setText(shown);
    setBad(false);
  }, [shown]);
  const id = useId();
  if (!def) return null;
  const commit = () => {
    let v = parseEng(text);
    if (v !== undefined && def.key === "duty" && /%/.test(text)) v /= 100;
    if (v === undefined || (def.log && !(v > 0))) {
      setBad(true);
      return;
    }
    setBad(false);
    onSet(def.key, v);
  };
  return (
    <label htmlFor={id} style={{ display: "flex", alignItems: "center", gap: "0.6rem", font: "500 0.8rem var(--font-ui)", color: "var(--text-2)" }}>
      {def.label}
      <input
        id={id}
        value={text}
        onChange={(e) => setText(e.target.value)}
        onBlur={commit}
        onKeyDown={(e) => {
          if (e.key === "Enter") commit();
        }}
        spellCheck={false}
        style={{
          width: "8.5rem",
          font: "500 0.82rem var(--font-mono)",
          color: "var(--text)",
          background: "var(--surface)",
          border: `1px solid ${bad ? "var(--bad)" : "var(--border-2)"}`,
          borderRadius: 6,
          padding: "0.2rem 0.45rem",
        }}
      />
      <span style={{ color: "var(--text-3)", fontSize: "0.75rem" }}>{bad ? "not a value I understand" : "e.g. 4.7k, 100n, 2.2µ"}</span>
    </label>
  );
}
