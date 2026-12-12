import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import { Button, C, Figure, Readout, Segmented, Toggle } from "../lib";
import { IsoFigure, follow, spring, useInView, useLoop, type Spring } from "../lib/iso";
import { COURSE, PARTS, PROPELLANT_SHARE, VEHICLE, type PartId } from "./_anatomy-data";
import { HEIGHT, SPRING_OF, STAGGER, TRAVEL, WIDTH, scene, type Asm, type SpringId } from "./_anatomy-scene";

/**
 * A launch vehicle lying on its transporter in the assembly hangar: a Falcon 9, drawn to scale. Point at
 * a part to see what it is for, what number is worth remembering and which part of the course teaches
 * it; take the near half of the skin off, pull the vehicle apart at its joints, or look at the other end.
 */

type ViewId = "engines" | "nose";
const VIEWS: ViewId[] = ["engines", "nose"];

/** Springs that carry the assemblies apart: a little under critical damping, started one after another. */
const STIFFNESS = 44;
const DAMPING = 12.4;
const STAGGER_S = 0.09;
const SKIN_S = 0.11;
const TURN_S = 0.09;

interface Carrier extends Spring {
  target: number;
  pending: { value: number; at: number } | null;
}

interface ItemNode {
  el: SVGGElement;
  part: string;
  near: boolean;
  keep: boolean;
  solids: Element[];
  shown: string;
}

interface ViewNodes {
  root: SVGGElement;
  groups: Array<{ el: SVGGElement; asm: Exclude<Asm, "">; shown: string }>;
  items: ItemNode[];
  /** Cut faces, shown only while the skin is off. */
  cuts: SVGElement[];
  cutShown: string;
  mix: string;
  /** The part inked in this view. */
  lit: string;
}

/** Ink for the selected part: outlines and cut faces in the figure's one colour, finer lines in a tint of it. */
const LIT: Array<[string, string]> = [
  ["--anatomy-hi", "var(--anatomy-lit)"],
  ["--anatomy-mid", "var(--anatomy-lit)"],
  ["--anatomy-lo", "color-mix(in srgb, var(--anatomy-lit) 62%, var(--anatomy-paper))"],
  ["--anatomy-faint", "color-mix(in srgb, var(--anatomy-lit) 34%, var(--anatomy-paper))"],
  ["--anatomy-dot", "var(--anatomy-lit)"],
  ["--rk-cut", "color-mix(in srgb, var(--anatomy-lit) 70%, var(--anatomy-paper))"],
];

const STAGE_STYLE = {
  position: "relative",
  touchAction: "pan-y pinch-zoom",
  userSelect: "none",
  WebkitUserSelect: "none",
  WebkitTapHighlightColor: "transparent",
  borderRadius: "var(--radius-s)",
  // the tone a cut face is filled with; the selected part overrides it
  "--rk-cut": "var(--anatomy-lo)",
  // carbon composite and thermal protection: the kit's five face tones with a little ink mixed in
  "--rk-carbon-4": "color-mix(in srgb, var(--anatomy-top) 80%, var(--anatomy-hi))",
  "--rk-carbon-3": "color-mix(in srgb, var(--anatomy-shade-3) 80%, var(--anatomy-hi))",
  "--rk-carbon-2": "color-mix(in srgb, var(--anatomy-shade-2) 80%, var(--anatomy-hi))",
  "--rk-carbon-1": "color-mix(in srgb, var(--anatomy-shade-1) 80%, var(--anatomy-hi))",
  "--rk-carbon-0": "color-mix(in srgb, var(--anatomy-shade-0) 80%, var(--anatomy-hi))",
} as CSSProperties;

const HIDDEN: CSSProperties = { position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)", whiteSpace: "nowrap" };

export default function RocketAnatomy({ part = "fairing", open = false, apart = false, view = "engines" }: { part?: string; open?: boolean; apart?: boolean; view?: string }) {
  const initial = PARTS.find((p) => p.id === part)?.id ?? "fairing";
  const [sel, setSel] = useState<PartId>(initial);
  const [hover, setHover] = useState<PartId | null>(null);
  const [opened, setOpened] = useState(Boolean(open));
  const [pulled, setPulled] = useState(Boolean(apart));
  const [looking, setLooking] = useState<ViewId>(view === "nose" ? "nose" : "engines");
  const shown = hover ?? sel;
  const number = (id: PartId) => PARTS.findIndex((p) => p.id === id) + 1;

  const stage = useRef<HTMLDivElement>(null);
  const roots = useRef<Record<ViewId, SVGGElement | null>>({ engines: null, nose: null });
  const nodes = useRef<Partial<Record<ViewId, ViewNodes>>>({});
  const first = useRef(looking);
  // the second drawing is built and put on the page the first time the reader turns the vehicle
  const [mounted, setMounted] = useState<Record<ViewId, boolean>>({ engines: looking === "engines", nose: looking === "nose" });
  const inView = useInView(stage);
  const live = useRef({
    clock: 0,
    carriers: Object.fromEntries(STAGGER.map((id) => [id, { at: pulled ? 1 : 0, rate: 0, target: pulled ? 1 : 0, pending: null }])) as Record<SpringId, Carrier>,
    skin: opened ? 0 : 1,
    skinTarget: opened ? 0 : 1,
    turn: looking === "nose" ? 1 : 0,
    turnTarget: looking === "nose" ? 1 : 0,
    lit: "" as string,
  });

  /** Write the current pose to the drawing: where each assembly is, how much of the near skin shows, which view. */
  const paint = useCallback(() => {
    const state = live.current;
    for (const id of VIEWS) {
      const drawn = nodes.current[id];
      if (!drawn) continue;
      const share = id === "nose" ? state.turn : 1 - state.turn;
      const mix = share <= 0 ? "off" : share >= 1 ? "on" : share.toFixed(3);
      if (mix !== drawn.mix) {
        drawn.mix = mix;
        drawn.root.style.visibility = mix === "off" ? "hidden" : "visible";
        drawn.root.style.opacity = mix === "on" || mix === "off" ? "" : mix;
        drawn.root.style.pointerEvents = share > 0.5 ? "" : "none";
      }
      if (mix === "off") continue;
      const { ex, ey } = scene(id);
      for (const group of drawn.groups) {
        const amount = state.carriers[SPRING_OF[group.asm]].at;
        const [dx, dy] = TRAVEL[group.asm];
        const text = amount === 0 ? "" : `translate(${((ex[0] * dx + ey[0] * dy) * amount).toFixed(2)} ${((ex[1] * dx + ey[1] * dy) * amount).toFixed(2)})`;
        if (text === group.shown) continue;
        group.shown = text;
        if (text) group.el.setAttribute("transform", text);
        else group.el.removeAttribute("transform");
      }
      for (const item of drawn.items) {
        if (!item.near) continue;
        const amount = item.keep && item.part === state.lit ? 1 : state.skin;
        const text = amount <= 0 ? "off" : amount >= 1 ? "on" : amount.toFixed(2);
        if (text === item.shown) continue;
        item.shown = text;
        item.el.style.visibility = text === "off" ? "hidden" : "";
        item.el.style.opacity = text === "on" || text === "off" ? "" : text;
        item.el.style.pointerEvents = amount > 0.5 ? "" : "none";
      }
      const bare = 1 - state.skin;
      const cutText = bare <= 0 ? "off" : bare >= 1 ? "on" : bare.toFixed(2);
      if (cutText !== drawn.cutShown) {
        drawn.cutShown = cutText;
        for (const el of drawn.cuts) {
          el.style.visibility = cutText === "off" ? "hidden" : "";
          el.style.opacity = cutText === "on" || cutText === "off" ? "" : cutText;
        }
      }
    }
  }, []);

  /** Ink one part (and take the ink off the last one) in every drawing that is on the page. */
  const ink = useCallback((id: string) => {
    for (const view of VIEWS) {
      const drawn = nodes.current[view];
      if (!drawn || drawn.lit === id) continue;
      for (const item of drawn.items) {
        if (!item.part || (item.part !== id && item.part !== drawn.lit)) continue;
        const on = item.part === id;
        for (const solid of item.solids) {
          if (on) solid.setAttribute("data-lit", "");
          else solid.removeAttribute("data-lit");
        }
        for (const [name, value] of LIT) {
          if (on) item.el.style.setProperty(name, value);
          else item.el.style.removeProperty(name);
        }
      }
      drawn.lit = id;
    }
    live.current.lit = id;
  }, []);

  const kick = useLoop((dt, calm) => {
    const state = live.current;
    state.clock += dt;
    let moving = false;
    for (const id of STAGGER) {
      const carrier = state.carriers[id];
      if (carrier.pending && (calm || state.clock >= carrier.pending.at)) {
        carrier.target = carrier.pending.value;
        carrier.pending = null;
      }
      if (calm) {
        // reduced motion: no travel, the final pose only
        carrier.at = carrier.target;
        carrier.rate = 0;
      } else if (!spring(carrier, carrier.target, dt, STIFFNESS, DAMPING) || carrier.pending) moving = true;
    }
    state.skin = follow(state.skin, state.skinTarget, dt, SKIN_S, calm);
    state.turn = follow(state.turn, state.turnTarget, dt, TURN_S, calm);
    if (state.skin !== state.skinTarget || state.turn !== state.turnTarget) moving = true;
    paint();
    return moving;
  }, inView);

  // find the groups of each drawing when it arrives on the page
  useEffect(() => {
    for (const id of VIEWS) {
      const root = roots.current[id];
      if (!root || nodes.current[id]) continue;
      nodes.current[id] = {
        root,
        mix: "",
        lit: "",
        cuts: Array.from(root.querySelectorAll<SVGElement>("[data-cut]")),
        cutShown: "",
        groups: Array.from(root.querySelectorAll<SVGGElement>("g[data-asm]"), (el) => ({ el, asm: el.getAttribute("data-asm") as Exclude<Asm, "">, shown: "" })),
        items: Array.from(root.querySelectorAll<SVGGElement>("g.it"), (el) => ({
          el,
          part: el.getAttribute("data-part") ?? "",
          near: el.hasAttribute("data-near"),
          keep: el.hasAttribute("data-keep"),
          solids: Array.from(el.querySelectorAll(".iso-solid")),
          shown: "on",
        })),
      };
    }
    ink(live.current.lit);
    paint();
  }, [mounted, ink, paint]);

  // the controls set targets; the loop carries the drawing there
  useEffect(() => {
    const state = live.current;
    const goal = pulled ? 1 : 0;
    let index = 0;
    for (const id of pulled ? STAGGER : [...STAGGER].reverse()) {
      const carrier = state.carriers[id];
      if (carrier.target === goal) carrier.pending = null;
      else carrier.pending = { value: goal, at: state.clock + index++ * STAGGER_S };
    }
    state.skinTarget = opened ? 0 : 1;
    state.turnTarget = looking === "nose" ? 1 : 0;
    kick();
  }, [pulled, opened, looking, kick]);

  // ink the part that is pointed at or selected
  useEffect(() => {
    ink(shown);
    paint();
  }, [shown, ink, paint]);

  const turnTo = (id: ViewId) => {
    setMounted((before) => (before[id] ? before : { ...before, [id]: true }));
    setLooking(id);
  };

  const partUnder = (event: PointerEvent<HTMLDivElement> | React.MouseEvent<HTMLDivElement>): PartId | null => {
    const target = event.target as Element | null;
    const id = target?.closest?.("g.it")?.getAttribute("data-part");
    return id ? (id as PartId) : null;
  };

  const step = (by: number) => {
    const at = PARTS.findIndex((p) => p.id === sel);
    setSel(PARTS[(at + by + PARTS.length) % PARTS.length]!.id);
    setHover(null);
  };
  const onKey = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight" || event.key === "ArrowDown") step(1);
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp") step(-1);
    else if (event.key === "Home") setSel(PARTS[0]!.id);
    else if (event.key === "End") setSel(PARTS[PARTS.length - 1]!.id);
    else return;
    event.preventDefault();
  };

  const selected = PARTS.find((p) => p.id === sel) ?? PARTS[0]!;

  return (
    <Figure
      title="Anatomy of a launch vehicle"
      caption={
        <>
          A Falcon 9 lying on its transporter, as it is put together before a flight. Lengths are to scale (the strip on the floor is marked every
          meter), but the skin is drawn far thicker than its few millimeters. Point at a part or pick its name, then take the near half of the skin
          off, pull the vehicle apart at its joints and turn it to look at the other end.
        </>
      }
      readouts={
        <>
          <Readout label="Height" value={VEHICLE.length} unit="m" />
          <Readout label="Liftoff mass" value={VEHICLE.liftoffMass} unit="t" />
          <Readout label="Liftoff thrust" value="7,607" unit="kN" />
          <Readout label="Propellant" value={`${Math.round(PROPELLANT_SHARE * 100)}%`} unit="of liftoff mass" />
        </>
      }
    >
      <div
        ref={stage}
        className="iso"
        style={{ ...STAGE_STYLE, cursor: hover ? "pointer" : "default" }}
        tabIndex={0}
        role="group"
        aria-label="Drawing of the launch vehicle. The arrow keys step through its eleven parts."
        onKeyDown={onKey}
        onPointerMove={(event) => {
          if (event.pointerType === "touch") return;
          const id = partUnder(event);
          if (id !== hover) setHover(id);
        }}
        onPointerLeave={() => setHover(null)}
        onClick={(event) => {
          const id = partUnder(event);
          if (id) setSel(id);
        }}
      >
        <IsoFigure
          width={WIDTH}
          height={HEIGHT}
          label="A two-stage launch vehicle lying on the cradles of a wheeled transporter: nine engines at one end, a first stage with folded landing legs, an interstage with grid fins, a second stage, and a payload fairing at the nose."
        >
          {VIEWS.filter((id) => mounted[id]).map((id) => (
            <g
              key={id}
              ref={(el) => {
                roots.current[id] = el;
              }}
              style={id === first.current ? undefined : { visibility: "hidden" }}
              dangerouslySetInnerHTML={{ __html: scene(id).svg }}
            />
          ))}
        </IsoFigure>
      </div>
      <span style={HIDDEN} aria-live="polite">
        {`Part ${number(selected.id)} of ${PARTS.length}: ${selected.name}`}
      </span>

      {/* the three things the reader can do to the vehicle, kept right under the drawing so the effect is in view on a phone too */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: "0.45rem 1.6rem",
          marginTop: "0.35rem",
          padding: "0.5rem 0.85rem",
          border: "1px solid var(--border)",
          borderRadius: "var(--radius)",
          background: C.surface,
        }}
      >
        <Toggle label="Take the skin off" checked={opened} onChange={setOpened} />
        <Toggle label="Pull it apart" checked={pulled} onChange={setPulled} />
        <Segmented label="Look at" value={looking} onChange={turnTo} options={[{ value: "engines", label: "Engines" }, { value: "nose", label: "Nose" }]} />
      </div>

      {/* side by side when there is room; on a narrow screen the names come first */}
      <div style={{ display: "flex", flexWrap: "wrap-reverse", gap: "0.7rem 1.1rem", alignItems: "flex-end", marginTop: "0.7rem" }}>
        {/* every part's card sits in the same cell and only one is shown, so the figure keeps its height as the pointer moves */}
        <div
          style={{
            flex: "1 1 20rem",
            minWidth: 0,
            display: "grid",
            border: "1px solid var(--border)",
            borderRadius: "var(--radius)",
            background: C.surface,
            padding: "0.7rem 0.95rem 0.8rem",
          }}
        >
          {PARTS.map((p, index) => (
            <div key={p.id} style={{ gridArea: "1 / 1", minWidth: 0, visibility: p.id === shown ? "visible" : "hidden" }} aria-hidden={p.id !== shown}>
              <div style={{ display: "flex", alignItems: "baseline", gap: "0.55rem" }}>
                <span style={{ font: "650 0.8rem var(--font-mono)", color: C.accent }}>{index + 1}</span>
                <span style={{ font: "600 1.02rem/1.3 var(--font-display)", color: C.fg }}>{p.name}</span>
              </div>
              <div style={{ font: "500 0.74rem/1.4 var(--font-ui)", color: C.faint, marginTop: "0.15rem" }}>{p.where}</div>
              <p style={{ font: "400 0.88rem/1.55 var(--font-ui)", color: C.muted, margin: "0.55rem 0 0.5rem" }}>{p.does}</p>
              <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "grid", gap: "0.2rem" }}>
                {p.facts.map((f) => (
                  <li key={f} style={{ font: "500 0.8rem/1.45 var(--font-mono)", color: C.fg, display: "flex", gap: "0.5rem" }}>
                    <span style={{ color: C.accent }} aria-hidden="true">
                      ▸
                    </span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <div style={{ marginTop: "0.7rem", display: "flex", flexWrap: "wrap", gap: "0.35rem 0.4rem", alignItems: "center" }}>
                <span style={{ font: "500 0.68rem var(--font-ui)", letterSpacing: "0.05em", textTransform: "uppercase", color: C.faint }}>Taught in</span>
                {p.taught.map((c) => (
                  <span
                    key={c}
                    style={{
                      padding: "0.15rem 0.45rem",
                      borderRadius: "var(--radius-s)",
                      border: "1px solid var(--border-2)",
                      font: "500 0.74rem var(--font-ui)",
                      color: C.muted,
                    }}
                  >
                    {COURSE[c]}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div style={{ flex: "1 1 14rem", display: "flex", flexWrap: "wrap", gap: "0.35rem", alignContent: "flex-start" }}>
          {PARTS.map((p, i) => (
            // pointing at a name inks the part in the drawing, as pointing at the part does
            <span
              key={p.id}
              style={{ display: "inline-flex" }}
              onPointerEnter={(event) => {
                if (event.pointerType !== "touch") setHover(p.id);
              }}
              onPointerLeave={() => setHover(null)}
            >
              <Button variant={p.id === sel ? "primary" : "default"} onClick={() => setSel(p.id)} title={p.name}>
                <span style={{ fontFamily: "var(--font-mono)", opacity: 0.7, marginRight: "0.35em" }}>{i + 1}</span>
                {p.short}
              </Button>
            </span>
          ))}
        </div>
      </div>
    </Figure>
  );
}
