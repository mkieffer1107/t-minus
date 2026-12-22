import { useState } from "react";
import { C, Figure, Label, Readout, Select, Svg, pathFrom } from "../lib";

/**
 * Schematic flow diagrams of the main liquid-engine cycles, with a chamber-pressure ladder.
 * Drawn for teaching, not to scale: real engines have more pumps, valves and lines
 * (e.g. RS-25 has two preburners and four turbopumps, RD-180 has two chambers).
 */

type CycleId = "pressure" | "gg" | "frsc" | "orsc" | "ffsc" | "expander" | "electric";

type Kind = "fuel" | "ox" | "fgas" | "ogas" | "h2gas" | "power" | "helium";

interface Flow {
  pts: [number, number][];
  kind: Kind;
  dashed?: boolean;
  thin?: boolean;
}

interface Cycle {
  label: string;
  /** Short name for the picker (keeps it narrow on a phone). */
  short: string;
  engine: string;
  pcBar: number | null;
  pcText: string;
  drive: string;
  exhaust: string;
  closed: string;
  note: string;
  /** Which hardware to draw. */
  pumps: boolean;
  shaft: "single" | "split" | "motor" | "none";
  burners: { x: number; label: string; kind: Kind }[];
  turbines: number[];
  jacket: boolean;
  battery?: boolean;
  bottle?: boolean;
  flows: Flow[];
}

const COLOR: Record<Kind, string> = {
  fuel: C.s1,
  ox: C.s2,
  fgas: C.warn,
  ogas: C.s5,
  h2gas: C.s4,
  power: C.s3,
  helium: C.faint,
};

const KIND_LABEL: Record<Kind, string> = {
  fuel: "liquid fuel",
  ox: "liquid oxidizer",
  fgas: "fuel-rich hot gas",
  ogas: "oxidizer-rich hot gas",
  h2gas: "heated fuel (gas)",
  power: "electric power",
  helium: "pressurant gas",
};

// Shared geometry
const FP: [number, number] = [105, 150];
const OP: [number, number] = [535, 150];
const JACKET: [number, number][] = [
  [105, 168],
  [105, 386],
  [243, 386],
  [296, 326],
  [273, 304],
  [273, 243],
];
const FUEL_TO_INJ: [number, number][] = [
  [273, 243],
  [273, 236],
  [300, 236],
  [300, 250],
];
const FUEL_TO_PB: [number, number][] = [
  [273, 243],
  [273, 232],
  [150, 232],
  [150, 95],
  [300, 95],
];
const OX_TO_INJ: [number, number][] = [
  [535, 168],
  [535, 225],
  [340, 225],
  [340, 250],
];
const OX_TO_PB: [number, number][] = [
  [535, 168],
  [535, 190],
  [490, 190],
  [490, 95],
  [340, 95],
];
const TANK_F: Flow = { pts: [[105, 90], [105, 132]], kind: "fuel" };
const TANK_O: Flow = { pts: [[535, 90], [535, 132]], kind: "ox" };
const stub = (x: number, kind: Kind): Flow => ({ pts: [[x, 52], [x, 80]], kind, thin: true });

const CYCLES: Record<CycleId, Cycle> = {
  pressure: {
    label: "Pressure-fed",
    short: "Pressure-fed",
    engine: "Apollo SPS (AJ10)",
    pcBar: 7,
    pcText: "≈ 7 bar",
    drive: "no pumps: tank pressure",
    exhaust: "no turbine",
    closed: "n/a",
    note: "Helium pushes propellant straight from the tanks. Tanks must exceed chamber pressure, so they are heavy and chamber pressure stays low.",
    pumps: false,
    shaft: "none",
    burners: [],
    turbines: [],
    jacket: false,
    bottle: true,
    flows: [
      { pts: [[290, 40], [150, 40]], kind: "helium", thin: true },
      { pts: [[350, 40], [490, 40]], kind: "helium", thin: true },
      { pts: [[105, 90], [105, 236], [300, 236], [300, 250]], kind: "fuel" },
      { pts: [[535, 90], [535, 225], [340, 225], [340, 250]], kind: "ox" },
    ],
  },
  gg: {
    label: "Gas generator",
    short: "Gas generator",
    engine: "Merlin 1D (kerolox)",
    pcBar: 100,
    pcText: "≈ 100 bar",
    drive: "small fuel-rich gas generator",
    exhaust: "dumped overboard",
    closed: "open",
    note: "A few percent of the propellant is burned very fuel-rich to spin the turbine, then thrown away at low exhaust speed.",
    pumps: true,
    shaft: "single",
    burners: [{ x: 320, label: "GG", kind: "fgas" }],
    turbines: [320],
    jacket: true,
    flows: [
      TANK_F,
      TANK_O,
      { pts: [...JACKET, ...FUEL_TO_INJ.slice(1)], kind: "fuel" },
      { pts: OX_TO_INJ, kind: "ox" },
      stub(308, "fuel"),
      stub(332, "ox"),
      { pts: [[320, 110], [320, 132]], kind: "fgas" },
      { pts: [[320, 168], [320, 190], [420, 190], [420, 390]], kind: "fgas", dashed: true },
    ],
  },
  frsc: {
    label: "Staged combustion, fuel-rich",
    short: "Fuel-rich staged",
    engine: "RS-25 (hydrolox)",
    pcBar: 206,
    pcText: "≈ 206 bar",
    drive: "fuel-rich preburner (most of the fuel)",
    exhaust: "into the main chamber",
    closed: "closed",
    note: "Most of the fuel and a little oxygen burn in the preburner; the turbine exhaust is still fuel-rich, so it is injected and burned. RS-25 has two preburners, one per high-pressure turbopump.",
    pumps: true,
    shaft: "single",
    burners: [{ x: 320, label: "PB", kind: "fgas" }],
    turbines: [320],
    jacket: true,
    flows: [
      TANK_F,
      TANK_O,
      { pts: [...JACKET, ...FUEL_TO_PB.slice(1)], kind: "fuel" },
      { pts: OX_TO_INJ, kind: "ox" },
      stub(332, "ox"),
      { pts: [[320, 110], [320, 132]], kind: "fgas" },
      { pts: [[320, 168], [320, 250]], kind: "fgas" },
    ],
  },
  orsc: {
    label: "Staged combustion, oxygen-rich",
    short: "Oxygen-rich staged",
    engine: "RD-180 (kerolox)",
    pcBar: 257,
    pcText: "≈ 257 bar",
    drive: "oxygen-rich preburner (all the oxygen)",
    exhaust: "into the main chambers",
    closed: "closed",
    note: "All the oxygen and a little kerosene burn in the preburner. The gas is oxygen-rich, so it makes no soot, but hot oxygen-rich gas demands special alloys. RD-180 feeds two chambers from one turbopump.",
    pumps: true,
    shaft: "single",
    burners: [{ x: 320, label: "PB", kind: "ogas" }],
    turbines: [320],
    jacket: true,
    flows: [
      TANK_F,
      TANK_O,
      { pts: [...JACKET, ...FUEL_TO_INJ.slice(1)], kind: "fuel" },
      { pts: OX_TO_PB, kind: "ox" },
      stub(308, "fuel"),
      { pts: [[320, 110], [320, 132]], kind: "ogas" },
      { pts: [[320, 168], [320, 250]], kind: "ogas" },
    ],
  },
  ffsc: {
    label: "Full-flow staged combustion",
    short: "Full-flow staged",
    engine: "Raptor (methalox)",
    pcBar: 300,
    pcText: "≈ 300 bar",
    drive: "two preburners: fuel-rich and oxygen-rich",
    exhaust: "both into the main chamber, as gas",
    closed: "closed",
    note: "Nearly all the fuel drives the fuel turbopump and nearly all the oxygen drives the oxygen turbopump; the little left of each burns in the other preburner. With all the propellant passing through a turbine, the turbines run cooler, and both propellants arrive as hot gas. Routing simplified.",
    pumps: true,
    shaft: "split",
    burners: [
      { x: 190, label: "FPB", kind: "fgas" },
      { x: 450, label: "OPB", kind: "ogas" },
    ],
    turbines: [190, 450],
    jacket: true,
    flows: [
      TANK_F,
      TANK_O,
      { pts: [...JACKET, [273, 232], [150, 232], [150, 95], [170, 95]], kind: "fuel" },
      { pts: [[535, 168], [535, 190], [490, 190], [490, 95], [470, 95]], kind: "ox" },
      stub(190, "ox"),
      stub(450, "fuel"),
      { pts: [[190, 110], [190, 132]], kind: "fgas" },
      { pts: [[450, 110], [450, 132]], kind: "ogas" },
      { pts: [[190, 168], [190, 215], [305, 215], [305, 250]], kind: "fgas" },
      { pts: [[450, 168], [450, 215], [335, 215], [335, 250]], kind: "ogas" },
    ],
  },
  expander: {
    label: "Expander",
    short: "Expander",
    engine: "RL10 (hydrolox)",
    pcBar: 44,
    pcText: "≈ 40–45 bar",
    drive: "hydrogen heated in the cooling jacket",
    exhaust: "into the main chamber",
    closed: "closed",
    note: "No preburner at all: waste heat from the chamber turns the hydrogen into a warm gas, which spins the turbine before being injected. Limited by how much heat the walls can pick up.",
    pumps: true,
    shaft: "single",
    burners: [],
    turbines: [320],
    jacket: true,
    flows: [
      TANK_F,
      TANK_O,
      { pts: JACKET, kind: "fuel" },
      { pts: [[273, 243], [273, 232], [150, 232], [150, 95], [320, 95], [320, 132]], kind: "h2gas" },
      { pts: [[320, 168], [320, 250]], kind: "h2gas" },
      { pts: OX_TO_INJ, kind: "ox" },
    ],
  },
  electric: {
    label: "Electric pump",
    short: "Electric pump",
    engine: "Rutherford (kerolox)",
    pcBar: null,
    pcText: "not widely published",
    drive: "no turbine: battery-powered motors",
    exhaust: "no turbine",
    closed: "n/a",
    note: "Batteries drive brushless motors on each pump. Simple and easy to control, but battery mass grows with power × burn time, so it only pays off for small engines.",
    pumps: true,
    shaft: "motor",
    burners: [],
    turbines: [],
    jacket: true,
    battery: true,
    flows: [
      TANK_F,
      TANK_O,
      { pts: [...JACKET, ...FUEL_TO_INJ.slice(1)], kind: "fuel" },
      { pts: OX_TO_INJ, kind: "ox" },
      { pts: [[295, 95], [175, 95], [175, 136]], kind: "power", dashed: true, thin: true },
      { pts: [[345, 95], [465, 95], [465, 136]], kind: "power", dashed: true, thin: true },
    ],
  },
};

const ORDER: CycleId[] = ["pressure", "gg", "frsc", "orsc", "ffsc", "expander", "electric"];

function FlowLine({ f }: { f: Flow }) {
  const color = COLOR[f.kind];
  const n = f.pts.length;
  const [x1, y1] = f.pts[n - 2]!;
  const [x2, y2] = f.pts[n - 1]!;
  const len = Math.hypot(x2 - x1, y2 - y1) || 1;
  const ux = (x2 - x1) / len;
  const uy = (y2 - y1) / len;
  const h = f.thin ? 6 : 8;
  const head = `${x2},${y2} ${x2 - ux * h - uy * h * 0.55},${y2 - uy * h + ux * h * 0.55} ${x2 - ux * h + uy * h * 0.55},${y2 - uy * h - ux * h * 0.55}`;
  return (
    <g>
      <path
        d={pathFrom(f.pts)}
        fill="none"
        stroke={color}
        strokeWidth={f.thin ? 1.8 : 3.2}
        strokeLinejoin="round"
        strokeDasharray={f.dashed ? "6 4" : undefined}
      />
      <polygon points={head} fill={color} />
    </g>
  );
}

function Pump({ x, y, label }: { x: number; y: number; label: string }) {
  return (
    <g>
      <circle cx={x} cy={y} r={18} fill={C.surface} stroke={C.fg} strokeWidth={1.6} />
      <Label x={x} y={y + 4} size={11} bold>
        {label}
      </Label>
    </g>
  );
}

function Turbine({ x, y = 150 }: { x: number; y?: number }) {
  return (
    <g>
      <polygon points={`${x - 16},${y - 18} ${x + 16},${y - 10} ${x + 16},${y + 10} ${x - 16},${y + 18}`} fill={C.surface} stroke={C.fg} strokeWidth={1.6} />
      <Label x={x} y={y + 4} size={11} bold>
        T
      </Label>
    </g>
  );
}

function Diagram({ c }: { c: Cycle }) {
  const kinds = Array.from(new Set(c.flows.map((f) => f.kind)));
  return (
    <Svg width={640} height={400} label={`Schematic flow diagram of the ${c.label.toLowerCase()} engine cycle`}>
      {/* tanks */}
      <rect x={60} y={20} width={90} height={70} rx={10} fill={C.surface2} stroke={C.s1} strokeWidth={1.8} />
      <Label x={105} y={59} size={12} bold color={C.s1}>
        Fuel
      </Label>
      <rect x={490} y={20} width={90} height={70} rx={10} fill={C.surface2} stroke={C.s2} strokeWidth={1.8} />
      <Label x={535} y={59} size={12} bold color={C.s2}>
        Oxidizer
      </Label>

      {/* shafts */}
      {c.shaft === "single" && <line x1={FP[0]} y1={150} x2={OP[0]} y2={150} stroke={C.faint} strokeWidth={4} />}
      {c.shaft === "split" && (
        <>
          <line x1={FP[0]} y1={150} x2={190} y2={150} stroke={C.faint} strokeWidth={4} />
          <line x1={450} y1={150} x2={OP[0]} y2={150} stroke={C.faint} strokeWidth={4} />
        </>
      )}
      {c.shaft === "motor" && (
        <>
          <line x1={FP[0]} y1={150} x2={175} y2={150} stroke={C.faint} strokeWidth={4} />
          <line x1={465} y1={150} x2={OP[0]} y2={150} stroke={C.faint} strokeWidth={4} />
        </>
      )}

      {/* chamber and nozzle */}
      <path
        d="M280,250 L280,300 L303,325 L250,392 M360,250 L360,300 L337,325 L390,392"
        fill="none"
        stroke={C.fg}
        strokeWidth={2}
      />
      <line x1={278} y1={250} x2={362} y2={250} stroke={C.fg} strokeWidth={3} />
      <Label x={320} y={290} size={11} color={C.muted}>
        chamber
      </Label>
      {c.jacket && (
        <Label x={232} y={318} size={10} anchor="end" color={C.s1}>
          cooling jacket
        </Label>
      )}

      {c.flows.map((f, i) => (
        <FlowLine key={i} f={f} />
      ))}

      {/* hardware drawn on top of lines */}
      {c.pumps && (
        <>
          <Pump x={FP[0]} y={FP[1]} label="FP" />
          <Pump x={OP[0]} y={OP[1]} label="OP" />
        </>
      )}
      {c.turbines.map((x) => (
        <Turbine key={x} x={x} />
      ))}
      {c.burners.map((b) => (
        <g key={b.label}>
          <rect x={b.x - 20} y={80} width={40} height={30} rx={6} fill={C.surface} stroke={COLOR[b.kind]} strokeWidth={2} />
          <Label x={b.x} y={99} size={10.5} bold>
            {b.label}
          </Label>
        </g>
      ))}
      {c.shaft === "motor" && (
        <>
          {[175, 465].map((x) => (
            <g key={x}>
              <rect x={x - 13} y={137} width={26} height={26} rx={4} fill={C.surface} stroke={COLOR.power} strokeWidth={2} />
              <Label x={x} y={154} size={11} bold>
                M
              </Label>
            </g>
          ))}
        </>
      )}
      {c.battery && (
        <g>
          <rect x={288} y={80} width={64} height={30} rx={5} fill={C.surface} stroke={COLOR.power} strokeWidth={2} />
          <Label x={320} y={99} size={10.5} bold>
            battery
          </Label>
        </g>
      )}
      {c.bottle && (
        <g>
          <ellipse cx={320} cy={40} rx={30} ry={18} fill={C.surface} stroke={C.faint} strokeWidth={2} />
          <Label x={320} y={44} size={11} bold>
            He
          </Label>
        </g>
      )}
      {c.burners.length > 0 && (
        <Label x={320} y={30} size={10} color={C.faint}>
          {c.label === "Gas generator" ? "thin arrows: small propellant taps" : `thin arrow${c.burners.length > 1 ? "s" : ""}: a little of the other propellant`}
        </Label>
      )}
      {c.label === "Gas generator" && (
        <Label x={430} y={388} anchor="start" size={10.5} color={C.warn}>
          dumped overboard
        </Label>
      )}

      {/* legend */}
      {kinds.map((k, i) => (
        <g key={k}>
          <line x1={456} y1={262 + i * 18} x2={478} y2={262 + i * 18} stroke={COLOR[k]} strokeWidth={3.2} />
          <Label x={484} y={266 + i * 18} anchor="start" size={10.5} color={C.muted}>
            {KIND_LABEL[k]}
          </Label>
        </g>
      ))}
      <Label x={456} y={268 + kinds.length * 18} anchor="start" size={10} color={C.faint}>
        {c.shaft === "motor" ? "FP/OP pumps · M motors" : c.pumps ? "FP/OP pumps · T turbine" : ""}
      </Label>
      <Label x={456} y={285 + kinds.length * 18} anchor="start" size={10} color={C.faint}>
        {c.burners.length > 1 ? "FPB/OPB preburners" : c.burners.length > 0 ? (c.label === "Gas generator" ? "GG gas generator" : "PB preburner") : ""}
      </Label>
    </Svg>
  );
}

function PressureLadder({ current }: { current: CycleId }) {
  const rows = ORDER.filter((id) => CYCLES[id].pcBar !== null);
  const W = 640;
  const x0 = 200;
  const full = W - x0 - 70;
  const max = 320;
  return (
    <Svg width={W} height={rows.length * 20 + 34} label="Chamber pressure of each example engine">
      {rows.map((id, i) => {
        const c = CYCLES[id];
        const y = 8 + i * 20;
        const w = ((c.pcBar ?? 0) / max) * full;
        const on = id === current;
        return (
          <g key={id}>
            <Label x={x0 - 8} y={y + 11} anchor="end" size={10.5} color={on ? C.fg : C.muted} bold={on}>
              {c.engine}
            </Label>
            <rect x={x0} y={y} width={Math.max(2, w)} height={14} rx={3} fill={on ? C.accent : C.faint} opacity={on ? 1 : 0.45} />
            <Label x={x0 + w + 6} y={y + 11} anchor="start" size={10.5} color={C.muted} mono>
              {c.pcText}
            </Label>
          </g>
        );
      })}
      <Label x={x0} y={rows.length * 20 + 22} anchor="start" size={10} color={C.faint}>
        chamber pressure (approximate public figures)
      </Label>
    </Svg>
  );
}

export default function EngineCycleDiagram({ cycle: cycle0 = "gg" }: { cycle?: CycleId }) {
  const [id, setId] = useState<CycleId>(cycle0 in CYCLES ? cycle0 : "gg");
  const c = CYCLES[id];
  return (
    <Figure
      title="Where the pump power comes from"
      caption={
        <>
          Step through the cycles and follow each color from tank to chamber. Ask two questions every time: what spins the
          turbine, and where does the turbine's gas go afterward? Thrown away (open cycle) or burned in the chamber (closed)?
          Schematic only. {c.note}
        </>
      }
      controls={
        <Select
          label="Engine cycle"
          value={id}
          onChange={setId}
          options={ORDER.map((k) => ({ value: k, label: `${CYCLES[k].short} · ${CYCLES[k].engine.split(" (")[0]}` }))}
        />
      }
      readouts={
        <>
          <Readout label="Turbine driven by" value={c.drive} />
          <Readout label="Turbine exhaust goes" value={c.exhaust} tone={c.closed === "open" ? "warn" : c.closed === "closed" ? "good" : "default"} />
          <Readout label="Chamber pressure" value={c.pcText} tone="accent" />
        </>
      }
    >
      <Diagram c={c} />
      <PressureLadder current={id} />
    </Figure>
  );
}
