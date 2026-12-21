import { useEffect, useMemo, useState } from "react";
import { C, Figure, labelSize, Readout, Segmented, Svg, useLab } from "../lib";

/**
 * A half-size solderless breadboard. Hover (or tap) a hole and every hole
 * connected to it lights up. Two overlays place the lab's LED circuit on the
 * board, correctly and with a classic mistake.
 */

const P = 20; // hole pitch in drawing units (0.1 inch on the real thing)
const X0 = 50; // x of column 1
const COLS = 30;
const ROWS_TOP = ["a", "b", "c", "d", "e"] as const;
const ROWS_BOT = ["f", "g", "h", "i", "j"] as const;
const ROW_Y: Record<string, number> = { a: 92, b: 112, c: 132, d: 152, e: 172, f: 212, g: 232, h: 252, i: 272, j: 292 };
const RAILS = [
  { id: "top+", y: 30, sign: "+", color: C.bad, name: "top + rail" },
  { id: "top-", y: 50, sign: "−", color: C.s2, name: "top − rail" },
  { id: "bot+", y: 334, sign: "+", color: C.bad, name: "bottom + rail" },
  { id: "bot-", y: 354, sign: "−", color: C.s2, name: "bottom − rail" },
] as const;
/** Rail holes come in groups of five: columns 2–6, 8–12, … 26–30. */
const RAIL_COLS = Array.from({ length: COLS }, (_, i) => i + 1).filter((c) => c % 6 !== 1);

const W = 690;
const TOP_PAD = 22; // strip above the board for the supply labels
const H = 380 + TOP_PAD;
const cx = (col: number) => X0 + (col - 1) * P;

interface Hole {
  id: string; // "c14", "top+:8"
  x: number;
  y: number;
  group: string; // "T14", "B14", "top+"
}

function buildHoles(): Hole[] {
  const holes: Hole[] = [];
  for (let col = 1; col <= COLS; col++) {
    for (const r of ROWS_TOP) holes.push({ id: `${r}${col}`, x: cx(col), y: ROW_Y[r]!, group: `T${col}` });
    for (const r of ROWS_BOT) holes.push({ id: `${r}${col}`, x: cx(col), y: ROW_Y[r]!, group: `B${col}` });
  }
  for (const rail of RAILS) for (const col of RAIL_COLS) holes.push({ id: `${rail.id}:${col}`, x: cx(col), y: rail.y, group: rail.id });
  return holes;
}

function describeGroup(g: string): string {
  const rail = RAILS.find((r) => r.id === g);
  if (rail) return `the whole ${rail.name}`;
  const col = g.slice(1);
  return g.startsWith("T") ? `a${col}–e${col}` : `f${col}–j${col}`;
}

/** "c14", or "top + rail, column 8". */
function describeHole(h: Hole): string {
  const rail = RAILS.find((r) => r.id === h.group);
  return rail ? `${rail.name}, column ${h.id.split(":")[1]}` : h.id;
}

type Mode = "bare" | "led" | "mistake";

interface Leg {
  hole: string;
  name: string;
}

/** Where each part's legs go in the two overlays. */
const LEGS: Record<Mode, Leg[]> = {
  bare: [],
  led: [
    { hole: "top+:8", name: "red jumper" },
    { hole: "a10", name: "red jumper" },
    { hole: "b10", name: "R1 left leg" },
    { hole: "b14", name: "R1 right leg" },
    { hole: "c14", name: "LED anode (long leg)" },
    { hole: "c16", name: "LED cathode (short leg)" },
    { hole: "a16", name: "black jumper" },
    { hole: "top-:17", name: "black jumper" },
  ],
  mistake: [
    { hole: "top+:8", name: "red jumper" },
    { hole: "a10", name: "red jumper" },
    { hole: "b10", name: "R1 left leg" },
    { hole: "b14", name: "R1 right leg" },
    { hole: "c14", name: "LED anode (long leg)" },
    { hole: "e14", name: "LED cathode (short leg)" },
    { hole: "a16", name: "black jumper" },
    { hole: "top-:17", name: "black jumper" },
  ],
};

export default function BreadboardMap({ mode: mode0 = "bare" }: { mode?: Mode }) {
  const holes = useMemo(buildHoles, []);
  const byId = useMemo(() => new Map(holes.map((h) => [h.id, h])), [holes]);
  const [mode, setMode] = useState<Mode>(mode0 === "led" || mode0 === "mistake" ? mode0 : "bare");
  const [hover, setHover] = useState<string | null>(null);
  const [pinned, setPinned] = useState<string | null>(null);
  const [seenStrip, setSeenStrip] = useState(false);
  const [seenRail, setSeenRail] = useState(false);
  const lab = useLab();

  const active = hover ?? pinned;
  const activeHole = active ? byId.get(active) : undefined;
  const group = activeHole?.group;
  const groupSize = group ? holes.filter((h) => h.group === group).length : 0;
  const legs = LEGS[mode];
  const legsHere = group ? legs.filter((l) => byId.get(l.hole)?.group === group).map((l) => l.name) : [];

  useEffect(() => {
    if (seenStrip && seenRail) lab.report("breadboard-explored");
  }, [seenStrip, seenRail, lab]);

  const pick = (h: Hole) => {
    setPinned((p) => (p === h.id ? null : h.id));
    if (h.group.startsWith("T") || h.group.startsWith("B")) setSeenStrip(true);
    else setSeenRail(true);
  };

  const pos = (id: string) => byId.get(id) ?? { x: 0, y: 0 };

  return (
    <Figure
      title="How a breadboard is connected"
      caption={
        <>
          Hover over or tap any hole: every hole joined to it inside the board lights up. Try a hole in the middle, then one
          in a rail along the top or bottom. Switch to <b>LED circuit</b> and tap the holes the parts sit in; then find what
          is wrong in <b>Spot the mistake</b>.
        </>
      }
      controls={
        <Segmented
          label="Show"
          value={mode}
          onChange={(m) => {
            setMode(m);
            setPinned(null);
          }}
          options={[
            { value: "bare", label: "Bare board" },
            { value: "led", label: "LED circuit" },
            { value: "mistake", label: "Spot the mistake" },
          ]}
        />
      }
      readouts={
        <>
          <Readout label="Hole" value={activeHole ? describeHole(activeHole) : "—"} />
          <Readout label="Joined to" value={group ? describeGroup(group) : "—"} tone="accent" />
          <Readout label="Holes in the group" value={group ? String(groupSize) : "—"} />
          {mode !== "bare" && (
            <Readout
              label="Part legs in it"
              value={group ? legsHere.join(", ") || "none" : "—"}
              tone={legsHere.filter((l) => l.startsWith("LED")).length === 2 ? "bad" : "default"}
            />
          )}
        </>
      }
    >
      <Svg width={W} height={H} label="Half-size breadboard: 30 numbered columns, rows a to j split by a center channel, and two power rails along each long edge">
        {/* supply leads */}
        {mode !== "bare" && (
          <g pointerEvents="none" style={{ fontSize: labelSize(12) }} fontWeight={600}>
            <text x={X0 - 18} y={15} fill={C.bad}>
              + rail ← 5 V from the supply
            </text>
            <text x={X0 + 230} y={15} fill={C.s2}>
              − rail ← supply GND
            </text>
          </g>
        )}
        <g transform={`translate(0,${TOP_PAD})`}>
        <rect x={10} y={8} width={W - 20} height={H - TOP_PAD - 16} rx={10} fill={C.surface2} stroke={C.faint} />
        {/* centre channel */}
        <rect x={X0 - 18} y={186} width={(COLS - 1) * P + 36} height={12} rx={3} fill={C.surface} stroke={C.grid} />
        {/* rail stripes and signs */}
        {RAILS.map((r) => (
          <g key={r.id}>
            <line x1={X0 - 10} x2={cx(COLS) + 10} y1={r.y + (r.id.endsWith("+") ? -11 : 11)} y2={r.y + (r.id.endsWith("+") ? -11 : 11)} stroke={r.color} strokeWidth={2} opacity={0.7} />
            <text x={24} y={r.y + 4} style={{ fontSize: labelSize(14) }} fill={r.color} textAnchor="middle" fontWeight={700}>
              {r.sign}
            </text>
            <text x={W - 24} y={r.y + 4} style={{ fontSize: labelSize(14) }} fill={r.color} textAnchor="middle" fontWeight={700}>
              {r.sign}
            </text>
          </g>
        ))}
        {/* row letters and column numbers */}
        {[...ROWS_TOP, ...ROWS_BOT].map((r) => (
          <g key={r}>
            <text x={X0 - 22} y={ROW_Y[r]! + 4} style={{ fontSize: labelSize(11) }} fill={C.faint} textAnchor="middle">
              {r}
            </text>
            <text x={cx(COLS) + 22} y={ROW_Y[r]! + 4} style={{ fontSize: labelSize(11) }} fill={C.faint} textAnchor="middle">
              {r}
            </text>
          </g>
        ))}
        {[1, 5, 10, 15, 20, 25, 30].map((c) => (
          <g key={c}>
            <text x={cx(c)} y={76} style={{ fontSize: labelSize(10) }} fill={C.faint} textAnchor="middle">
              {c}
            </text>
            <text x={cx(c)} y={314} style={{ fontSize: labelSize(10) }} fill={C.faint} textAnchor="middle">
              {c}
            </text>
          </g>
        ))}
        {/* highlight bar behind the active group */}
        {group &&
          (() => {
            const hs = holes.filter((h) => h.group === group);
            const xs = hs.map((h) => h.x);
            const ys = hs.map((h) => h.y);
            return (
              <rect
                x={Math.min(...xs) - 9}
                y={Math.min(...ys) - 9}
                width={Math.max(...xs) - Math.min(...xs) + 18}
                height={Math.max(...ys) - Math.min(...ys) + 18}
                rx={8}
                fill={C.accent}
                opacity={0.18}
              />
            );
          })()}
        {/* holes */}
        {holes.map((h) => {
          const on = h.group === group;
          return (
            <g key={h.id}>
              <rect
                x={h.x - 4.5}
                y={h.y - 4.5}
                width={9}
                height={9}
                rx={1.5}
                fill={on ? C.accent : C.surface}
                stroke={h.id === active ? C.fg : on ? C.accent : C.faint}
                strokeWidth={h.id === active ? 2 : 1}
              />
              <rect
                x={h.x - 10}
                y={h.y - 10}
                width={20}
                height={20}
                fill="transparent"
                style={{ cursor: "pointer" }}
                onPointerEnter={() => setHover(h.id)}
                onPointerLeave={() => setHover((v) => (v === h.id ? null : v))}
                onClick={() => pick(h)}
              />
            </g>
          );
        })}
        {mode !== "bare" && <Parts mode={mode} pos={pos} />}
        </g>
      </Svg>
    </Figure>
  );
}

function Parts({ mode, pos }: { mode: Mode; pos: (id: string) => { x: number; y: number } }) {
  const j1a = pos("top+:8");
  const j1b = pos("a10");
  const r1 = pos("b10");
  const r2 = pos("b14");
  const la = pos("c14");
  const lk = pos(mode === "led" ? "c16" : "e14");
  const j2a = pos("a16");
  const j2b = pos("top-:17");
  const lmx = (la.x + lk.x) / 2;
  const lmy = (la.y + lk.y) / 2;
  return (
    <g pointerEvents="none" opacity={0.92}>
      {/* jumpers arc over the board */}
      <path d={`M${j1a.x},${j1a.y} C${j1a.x},${j1a.y + 22} ${j1b.x},${j1b.y - 26} ${j1b.x},${j1b.y}`} fill="none" stroke={C.bad} strokeWidth={3.5} strokeLinecap="round" />
      {/* The lesson calls this one black: a black wire in both themes, with an edge that shows on the dark page. */}
      {[{ stroke: C.fg, strokeWidth: 4.2 }, { stroke: "#1c1b18", strokeWidth: 2.4 }].map((wire) => (
        <path key={wire.strokeWidth} d={`M${j2a.x},${j2a.y} C${j2a.x},${j2a.y - 26} ${j2b.x},${j2b.y + 22} ${j2b.x},${j2b.y}`} fill="none" strokeLinecap="round" {...wire} />
      ))}
      {/* resistor */}
      <line x1={r1.x} y1={r1.y} x2={r2.x} y2={r2.y} stroke={C.muted} strokeWidth={2} />
      <rect x={(r1.x + r2.x) / 2 - 18} y={r1.y - 6} width={36} height={12} rx={5} fill={C.warn} stroke={C.fg} strokeWidth={1} />
      <Tag x={(r1.x + r2.x) / 2 - 2} y={r1.y - 15} text="R1 220 Ω" />
      {/* LED */}
      <line x1={la.x} y1={la.y} x2={lk.x} y2={lk.y} stroke={C.muted} strokeWidth={2} />
      <circle cx={lmx} cy={lmy} r={8} fill={C.bad} stroke={C.fg} strokeWidth={1} opacity={0.9} />
      <Tag x={Math.max(la.x, lk.x) + 26} y={lmy} text="LED" />
    </g>
  );
}

/** A small label with a halo in the board's color, so it stays readable over the holes at any size. */
function Tag({ x, y, text }: { x: number; y: number; text: string }) {
  return (
    <text x={x} y={y + 4} style={{ fontSize: labelSize(11), paintOrder: "stroke" }} stroke={C.surface2} strokeWidth={5} strokeLinejoin="round" fill={C.fg} textAnchor="middle">
      {text}
    </text>
  );
}
