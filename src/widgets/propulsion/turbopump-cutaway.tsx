import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import { Button, Figure, M, Readout, Slider, formatNumber } from "../lib";
import { IsoFigure, asksForStillness, useInView, useLoop, follow } from "../lib/iso";
import {
  ART,
  DISCHARGE_DIAL,
  FUEL_IMPELLER,
  G,
  GAP,
  HEIGHT,
  INDUCER,
  INDUCER_HUB,
  INLET_DIAL,
  LIFT,
  OX_IMPELLER,
  P,
  PARTS,
  SHAFT,
  WIDTH,
  inducerBlades,
  needleOf,
  phonicTeeth,
  shift,
  turbineBlades,
  vaneLines,
  type Faded3,
  type PartId,
} from "./_turbopump-geometry";
import { INLET_DEFAULT, INLET_RANGE, N_DESIGN, SPEED_DEFAULT, SPEED_RANGE, cavitationInlet, readingOf } from "./_turbopump-model";
import { iso } from "../lib/iso";

const LABEL =
  "A single-shaft turbopump on a test stand, its casing cut away along the shaft: from left to right the turbine exhaust, the turbine wheel, a bearing, the kerosene pump, the seal package, a second bearing, the oxygen pump, and the inducer in the oxygen inlet, with gauges on the oxygen inlet and discharge.";

/** Shown rotation: half a turn a second at design speed (the real shaft turns at 500 a second). */
const SHOWN_TURNS = 0.5;

/* Tones one step down for the parts that are not picked. The --tp-* values are read on the wrapper. */
const WRAP: CSSProperties = { "--tp-mid": "var(--anatomy-mid)", "--tp-lo": "var(--anatomy-lo)", "--tp-faint": "var(--anatomy-faint)" } as CSSProperties;
const DIM: CSSProperties = { "--anatomy-hi": "var(--tp-mid)", "--anatomy-mid": "var(--tp-lo)", "--anatomy-lo": "var(--tp-faint)", "--anatomy-dot": "var(--tp-lo)" } as CSSProperties;

interface Live {
  phase: number;
  rpm: number;
  inlet: number;
  discharge: number;
  apart: number;
  shownApart: number;
  severity: number;
}

const fadedPaths = (key: string, tone: string) =>
  (["strong", "middle", "weak"] as const).map((level, index) => (
    <path key={`${key}-${level}`} data-live={`${key}:${level}`} className="iso-line" data-tone={tone} opacity={[1, 0.55, 0.22][index]} d="" />
  ));

function setFaded(root: Element, key: string, value: Faded3) {
  for (const level of ["strong", "middle", "weak"] as const) root.querySelector(`[data-live="${key}:${level}"]`)?.setAttribute("d", value[level]);
}

/** Vapor bubbles on the inducer's inlet blades, more the deeper it cavitates. */
function bubblesOf(phase: number, severity: number) {
  if (severity <= 0) return "";
  const count = Math.round(4 + severity * 26);
  const V = G.viewOf(P);
  let d = "";
  for (let i = 0; i < count; i++) {
    const blade = i % INDUCER.blades;
    const f = ((i * 0.618) % 1) * 0.55; // along the blade from the inlet
    const r = INDUCER.tip - 0.8 - ((i * 0.37) % 1) * 3.5;
    const t = phase + (blade / INDUCER.blades) * Math.PI * 2 - f * INDUCER.wrap + 0.25;
    if (G.dot3(G.radialOf(SHAFT, t), V) < 0.05) continue;
    const [x, y] = iso(G.pointOf(SHAFT, INDUCER.s1 - f * (INDUCER.s1 - INDUCER.s0), r, t), P);
    const size = 0.45 + ((i * 0.53) % 1) * 0.55;
    d += `M${(x - size).toFixed(1)} ${y.toFixed(1)}a${size} ${size} 0 1 0 ${(2 * size).toFixed(1)} 0a${size} ${size} 0 1 0 ${(-2 * size).toFixed(1)} 0`;
  }
  return d;
}

export default function TurbopumpCutaway() {
  const [rpm, setRpm] = useState(SPEED_DEFAULT);
  const [inlet, setInlet] = useState(INLET_DEFAULT);
  const [apart, setApart] = useState(false);
  const [picked, setPicked] = useState<PartId | null>(null);
  const [said, setSaid] = useState("");
  const [focused, setFocused] = useState(false);
  const reading = useMemo(() => readingOf({ rpm, inlet }), [rpm, inlet]);
  const stage = useRef<HTMLDivElement>(null);
  const visible = useInView(stage);
  const live = useRef<Live>({ phase: 0.4, rpm, inlet, discharge: reading.discharge, apart: 0, shownApart: -1, severity: reading.severity });

  const target = useRef({ rpm, inlet, discharge: reading.discharge, apart: apart ? 1 : 0, severity: reading.severity });
  target.current = { rpm, inlet, discharge: reading.discharge, apart: apart ? 1 : 0, severity: reading.severity };

  const draw = useCallback(() => {
    const root = stage.current;
    if (!root) return;
    const s = live.current;
    const ox = vaneLines(OX_IMPELLER.back[1], OX_IMPELLER.eye, OX_IMPELLER.tip, OX_IMPELLER.vanes, OX_IMPELLER.height, OX_IMPELLER.sweep, s.phase);
    const fuel = vaneLines(FUEL_IMPELLER.back[1], FUEL_IMPELLER.eye, FUEL_IMPELLER.tip, FUEL_IMPELLER.vanes, FUEL_IMPELLER.height, FUEL_IMPELLER.sweep, s.phase + 0.3);
    root.querySelector('[data-live="oxVanes:base"]')?.setAttribute("d", ox.base);
    root.querySelector('[data-live="oxVanes:top"]')?.setAttribute("d", ox.top);
    root.querySelector('[data-live="fuelVanes:base"]')?.setAttribute("d", fuel.base);
    root.querySelector('[data-live="fuelVanes:top"]')?.setAttribute("d", fuel.top);
    setFaded(root, "turbineBlades", turbineBlades(s.phase));
    setFaded(root, "phonicTeeth", phonicTeeth(s.phase));
    const ind = inducerBlades(s.phase, target.current.severity > 0);
    const back = root.querySelector('[data-live="inducerBack"]');
    const front = root.querySelector('[data-live="inducerFront"]');
    if (back) back.innerHTML = ind.back;
    if (front) front.innerHTML = ind.front;
    root.querySelector('[data-live="bubbles"]')?.setAttribute("d", bubblesOf(s.phase, s.severity));
    root.querySelector('[data-live="inletNeedle"]')?.setAttribute("d", needleOf(INLET_DIAL, s.inlet));
    root.querySelector('[data-live="dischargeNeedle"]')?.setAttribute("d", needleOf(DISCHARGE_DIAL, s.discharge));
    if (s.apart !== s.shownApart) {
      s.shownApart = s.apart;
      const e = s.apart;
      const lift = LIFT * e * e * (3 - 2 * e);
      root.querySelectorAll<SVGGElement>("[data-slab]").forEach((node) => {
        const index = Number(node.dataset.slab);
        const [x, y] = shift([index * GAP * e, 0, node.dataset.lift !== undefined ? lift : 0]);
        if (e === 0) node.removeAttribute("transform");
        else node.setAttribute("transform", `translate(${x.toFixed(2)} ${y.toFixed(2)})`);
      });
    }
  }, []);

  const tick = useCallback(
    (dt: number, calm: boolean) => {
      const s = live.current;
      const t = target.current;
      s.rpm = follow(s.rpm, t.rpm, dt, 0.5, calm);
      s.inlet = follow(s.inlet, t.inlet, dt, 0.25, calm);
      s.discharge = follow(s.discharge, t.discharge, dt, 0.35, calm);
      s.severity = follow(s.severity, t.severity, dt, 0.3, calm);
      s.apart = follow(s.apart, t.apart, dt, 0.32, calm);
      if (!calm) s.phase = (s.phase + dt * (s.rpm / N_DESIGN) * SHOWN_TURNS * Math.PI * 2) % (Math.PI * 2 * 60);
      draw();
      return !calm;
    },
    [draw],
  );
  const kick = useLoop(tick, visible);
  useEffect(() => {
    if (asksForStillness()) {
      const s = live.current;
      const t = target.current;
      Object.assign(s, { rpm: t.rpm, inlet: t.inlet, discharge: t.discharge, severity: t.severity, apart: t.apart });
      draw();
      // The rotor never comes to rest, so the loop never stops by itself: start it only where it can be seen
      // (useLoop starts it when the drawing comes into view, and stops it when the drawing leaves).
    } else if (visible) kick();
  }, [rpm, inlet, apart, draw, kick, visible]);
  useEffect(() => draw(), [draw]);

  const announce = (id: PartId | null) => {
    setPicked(id);
    const part = PARTS.find((p) => p.id === id);
    setSaid(part ? `${part.name}: ${part.about}.` : "");
  };
  const onPointer = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch" && event.type === "pointermove") return;
    const node = (event.target as Element).closest?.("[data-part]") as SVGGElement | null;
    const id = (node?.dataset.part as PartId | undefined) ?? null;
    if (id !== picked) announce(id);
  };
  const onKey = (event: KeyboardEvent<HTMLDivElement>) => {
    const index = PARTS.findIndex((p) => p.id === picked);
    if (event.key === "ArrowRight" || event.key === "ArrowDown") announce(PARTS[(index + 1) % PARTS.length].id);
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp") announce(PARTS[(index - 1 + PARTS.length) % PARTS.length].id);
    else if (event.key === "Escape") announce(null);
    else if (event.key === " " || event.key === "Enter") setApart((a) => !a);
    else return;
    event.preventDefault();
  };

  const lit = reading.cavitating;
  const part = PARTS.find((p) => p.id === picked);
  const style = (id: PartId) => (picked && picked !== id ? DIM : undefined);

  const liveItem = (key: string) => {
    switch (key) {
      case "oxVanes":
      case "fuelVanes":
        return [<path key="b" data-live={`${key}:base`} className="iso-line" data-tone="mid" d="" />, <path key="t" data-live={`${key}:top`} className="iso-line" data-tone="hi" d="" />];
      case "turbineBlades":
        return fadedPaths("turbineBlades", "mid");
      case "phonicTeeth":
        return fadedPaths("phonicTeeth", "mid");
      case "inducerHub":
        return <g dangerouslySetInnerHTML={{ __html: lit ? INDUCER_HUB.lit : INDUCER_HUB.plain }} />;
      case "inducerBack":
        return <g data-live="inducerBack" />;
      case "inducerFront":
        return [<g key="f" data-live="inducerFront" />, <path key="bubbles" data-live="bubbles" style={{ fill: "var(--anatomy-lit)", stroke: "none" }} d="" />];
      case "inletNeedle":
      case "dischargeNeedle":
        return <path data-live={key} className="iso-line" data-tone="hi" data-free="" style={{ strokeWidth: 1.1 }} d="" />;
      default:
        return null;
    }
  };

  const margin = reading.margin;
  return (
    <Figure
      title="A turbopump, cut open along its shaft"
      readouts={
        <>
          <Readout label="Shaft speed" value={formatNumber(rpm, undefined, { sig: 3 })} unit="rpm" />
          <Readout label={<>Pressure rise, O<sub>2</sub></>} value={reading.dpOx} sig={3} unit="bar" tone="accent" />
          <Readout label="Shaft power" value={reading.power / 1e6} sig={3} unit="MW" />
          <Readout label="Suction margin" value={reading.cavitating ? `${formatNumber(margin, "2")} m (cavitating)` : `+${formatNumber(margin, "2")}`} unit={reading.cavitating ? undefined : "m"} tone={reading.cavitating ? "bad" : margin < 3 ? "warn" : "good"} />
        </>
      }
      controls={
        <>
          <Slider label="Shaft speed" value={rpm} onChange={setRpm} min={SPEED_RANGE[0]} max={SPEED_RANGE[1]} step={500} unit="rpm" format={(v) => formatNumber(v, undefined, { sig: 3 })} />
          <Slider label="Oxygen inlet pressure" value={inlet} onChange={setInlet} min={INLET_RANGE[0]} max={INLET_RANGE[1]} step={0.05} unit="bar" format={(v) => v.toFixed(2)} />
          <Button onClick={() => setApart((a) => !a)}>{apart ? "Put it back together" : "Take it apart"}</Button>
        </>
      }
      caption={
        <>
          The top half of the casing is removed; the rotor turns at a rate tied to the speed control, shown hugely slowed. The pumps follow the affinity laws about the design point
          ({formatNumber(N_DESIGN, undefined, { sig: 3 })} rpm, 300 bar on 300 kg/s of oxygen and 330 bar on 120 kg/s of kerosene): pressure rise goes as <M>{"N^2"}</M> and power, <M>{"\\dot m\\,\\Delta p/(\\rho\\eta)"}</M>, as <M>{"N^3"}</M>. Lower the inlet pressure until the available suction head{" "}
          <M>{"(p_{in}-p_v)/(\\rho g_0)"}</M> falls below the 18 m the inducer needs at design speed (it needs more at higher speed): the inducer cavitates and the head collapses. At this speed that happens below {cavitationInlet(rpm).toFixed(2)} bar{cavitationInlet(rpm) < INLET_RANGE[0] ? ", lower than the control goes" : ""}. Point at a part or tap it, or focus the drawing and use the arrow keys, to name it.
        </>
      }
    >
      <div
        ref={stage}
        className="iso"
        style={{ ...WRAP, outline: focused ? "1px solid var(--accent)" : "none", outlineOffset: 4, touchAction: "pan-y", position: "relative" }}
        tabIndex={0}
        role="group"
        aria-label="Turbopump. Arrow keys step through the parts; Space takes it apart or puts it together."
        onPointerMove={onPointer}
        onPointerDown={onPointer}
        onPointerLeave={() => announce(null)}
        onKeyDown={onKey}
        onFocus={(event) => setFocused(event.currentTarget.matches(":focus-visible"))}
        onBlur={() => {
          setFocused(false);
          announce(null);
        }}
      >
        <IsoFigure width={WIDTH} height={HEIGHT} label={LABEL}>
          <path className="iso-halo" d={ART.halo} />
          <g data-part="stand" style={style("stand")} dangerouslySetInnerHTML={{ __html: ART.stand }} />
          {ART.slabs.map((slab) =>
            slab.items.map((item, index) => (
              <g key={`${slab.id}-${index}`} data-slab={slab.index} data-lift={item.lift ? "" : undefined} data-part={item.part} style={style(item.part)}>
                {item.svg !== undefined ? <g dangerouslySetInnerHTML={{ __html: item.svg }} /> : liveItem(item.live!)}
              </g>
            )),
          )}
        </IsoFigure>
        <p style={{ minHeight: "2.6em", margin: "0.4rem 0 0", fontSize: "0.85rem", lineHeight: 1.4, color: "var(--text-2)" }}>
          {part ? (
            <>
              <strong style={{ color: "var(--text)", fontWeight: 600 }}>{part.name}</strong>: {part.about}.
            </>
          ) : (
            <span style={{ color: "var(--text-3)" }}>Point at a part or tap it, or focus the drawing and press the arrow keys, to name it.</span>
          )}
        </p>
        <span aria-live="polite" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>
          {said}
        </span>
      </div>
    </Figure>
  );
}
