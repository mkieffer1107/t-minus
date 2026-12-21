import * as React from "react";
import { Figure, M, Readout, Segmented, Slider } from "../lib";
import { Dots, IsoFigure, Line, Solid, follow, useInView, useLoop, type SolidPaths } from "../lib/iso";
import {
  ANGLE_ART,
  BEAM_GAP_X,
  CALIPER_ART,
  HEIGHT,
  PLATE_ART,
  RIDER_ART,
  RULE_ART,
  WHEEL_ART,
  WIDTH,
  axisHeight,
  lipRadius,
  partHalo,
  shift,
  sliderLift,
} from "./_nozzle-bench-art";
import { CAPTURE, beamMarkup, buildPart, ticksMarkup, wheelMarkup } from "./_nozzle-bench-draw";
import { CONE, DEFAULTS, RANGES, contour, performance, readings, type Params } from "./_nozzle-bench-model";

/**
 * A thrust chamber and bell nozzle, turned from one piece, being dimensioned on a surface plate: parametric
 * design. Three driving dimensions (throat diameter, area ratio, bell length as a fraction of a 15° cone) define
 * the whole contour; change one and the part re-forms, the caliper follows the exit lip, the caliper's base moves
 * along the rule to the new length, and the read-outs follow.
 */
export default function NozzleBench({ Dt: Dt0 = DEFAULTS.Dt, eps: eps0 = DEFAULTS.eps, pct: pct0 = DEFAULTS.pct * 100 }: { Dt?: number; eps?: number; pct?: number }) {
  const clamp = (v: number, [lo, hi]: readonly [number, number]) => Math.min(hi, Math.max(lo, v));
  const [Dt, setDt] = React.useState(clamp(Dt0, RANGES.Dt));
  const [eps, setEps] = React.useState(clamp(eps0, RANGES.eps));
  const [pct, setPct] = React.useState(clamp(pct0 / 100, RANGES.pct) * 100);
  const [view, setView] = React.useState<"cut" | "whole">("cut");
  const params: Params = { Dt, eps, pct: pct / 100 };
  const r = readings(params);
  // The caption doubles ε from the setting, or, where twice the setting is off the slider, from half of it up to it.
  const from = eps * 2 <= RANGES.eps[1] ? eps : eps / 2;
  const twice = from * 2;
  const gainCf = (performance(twice, pct / 100).cfVac / performance(from, pct / 100).cfVac - 1) * 100;
  const gainLength = (contour(twice, pct / 100).length / contour(from, pct / 100).length - 1) * 100;
  // Share of the thrust lost because the flow leaves at an angle to the axis: 1 − λ, for the bell and for a 15° cone.
  const lossBell = (1 - r.lambda) * 100;
  const lossCone = ((1 - Math.cos(CONE)) / 2) * 100;
  const m = (v: number) => (v >= 10 ? v.toFixed(1) : v.toFixed(2));

  return (
    <Figure
      title="Dimensioning a thrust chamber"
      caption={
        <>
          The whole contour follows from three driving dimensions. Turn the expansion ratio and watch the caliper and the
          rule: doubling <M>{"\\varepsilon"}</M> from {fmtEps(from)} to {fmtEps(twice)} raises the vacuum <M>{"C_F"}</M> by
          only {gainCf.toFixed(1)}% but makes the bell {gainLength.toFixed(0)}% longer. A shorter bell turns more sharply
          out of the throat and leaves at a wider angle, so it loses more of its thrust to divergence (a 15° cone loses{" "}
          {lossCone.toFixed(1)}%). The throat diameter only sets the size: the drawing keeps the
          throat one size, so the graduations on the rule and the caliper close up as it grows, and <M>{"M_e"}</M> and{" "}
          <M>{"C_F"}</M> do not change.
        </>
      }
      readouts={
        <>
          <Readout label={<>Exit diameter <M>{"D_e"}</M></>} value={m(r.De)} unit="m" />
          <Readout label="Bell length, and the 15° cone" value={`${m(r.length)} of ${m(r.cone)}`} unit="m" />
          <Readout label={<>Exit Mach <M>{"M_e"}</M></>} value={r.Me.toFixed(2)} />
          <Readout label={<>Vacuum <M>{"C_F"}</M>, ideal</>} value={r.cfVac.toFixed(3)} unit={`· divergence loss ${lossBell.toFixed(1)}%`} tone="accent" />
        </>
      }
      controls={
        <>
          <Slider label={<>Throat diameter <M>{"D_t"}</M></>} value={Dt} onChange={setDt} min={RANGES.Dt[0]} max={RANGES.Dt[1]} step={0.01} unit="m" format={(v) => v.toFixed(2)} />
          <Slider label={<>Expansion ratio <M>{"\\varepsilon = A_e/A_t"}</M></>} value={eps} onChange={(v) => setEps(v < 10 ? Math.round(v * 10) / 10 : Math.round(v))} min={RANGES.eps[0]} max={RANGES.eps[1]} log format={fmtEps} />
          <Slider label="Bell length, % of a 15° cone" value={pct} onChange={setPct} min={RANGES.pct[0] * 100} max={RANGES.pct[1] * 100} step={1} unit="%" format={(v) => v.toFixed(0)} />
          <Segmented
            label="View"
            value={view}
            onChange={setView}
            options={[
              { value: "whole", label: "Whole part" },
              { value: "cut", label: "Cut along the axis" },
            ]}
          />
        </>
      }
    >
      <Bench target={params} cut={view === "cut"} />
    </Figure>
  );
}

const fmtEps = (v: number) => (v < 10 ? v.toFixed(1) : String(Math.round(v * 10) / 10));

/** Where each thumbwheel stands for a value of its dimension: up to one and a half turns over the range. */
const TURNS = 3 * Math.PI;
const turnsOf = ({ Dt, eps, pct }: Params) => [
  ((Dt - RANGES.Dt[0]) / (RANGES.Dt[1] - RANGES.Dt[0])) * TURNS,
  (Math.log(eps / RANGES.eps[0]) / Math.log(RANGES.eps[1] / RANGES.eps[0])) * TURNS,
  ((pct - RANGES.pct[0]) / (RANGES.pct[1] - RANGES.pct[0])) * TURNS,
];

interface Shown {
  Dt: number;
  eps: number;
  pct: number;
}

/** Every rebuilt piece of the drawing for a pose: markup strings and transforms. */
function poseOf(s: Shown, cut: boolean, id: string, draft: boolean) {
  const c = contour(s.eps, s.pct);
  const lift = sliderLift(lipRadius(s.eps));
  const { markup } = buildPart(s.eps, s.pct, cut, id, draft);
  const beam = beamMarkup(lift);
  const ticks = ticksMarkup(s.Dt, lift);
  const turns = turnsOf(s);
  return {
    part: markup,
    partAt: shift(0, 0, axisHeight(s.eps)),
    halo: partHalo(c),
    caliperAt: shift(c.xExit + BEAM_GAP_X, 0, 0),
    sliderAt: shift(0, 0, lift),
    riderAt: shift(c.cone, 0, 0),
    below: beam.below,
    above: beam.above,
    ruleTicks: ticks.rule,
    beamTicks: ticks.beam,
    wheels: turns.map((t, i) => wheelMarkup(i, t)),
  };
}

const LABEL =
  "A thrust chamber and bell nozzle turned from one piece, bolted by its injector flange to an angle plate on a surface plate. A vernier caliper stands across the exit lip, its base on the plate beside a steel rule whose zero is at the throat; a rider on the rule marks the length of a 15° cone with the same expansion ratio, and a ball gauge sits in the throat. Three thumbwheels on the front of the plate stand for the throat diameter, the expansion ratio and the bell length.";

function Bench({ target, cut }: { target: Params; cut: boolean }) {
  const id = React.useId().replace(/[^a-zA-Z0-9]/g, "");
  const wrap = React.useRef<HTMLDivElement>(null);
  const inView = useInView(wrap);
  const refs = {
    part: React.useRef<SVGGElement>(null),
    halo: React.useRef<SVGPathElement>(null),
    caliperPre: React.useRef<SVGGElement>(null),
    caliper: React.useRef<SVGGElement>(null),
    slider: React.useRef<SVGGElement>(null),
    rider: React.useRef<SVGGElement>(null),
    below: React.useRef<SVGGElement>(null),
    above: React.useRef<SVGGElement>(null),
    ruleTicks: React.useRef<SVGGElement>(null),
    beamTicks: React.useRef<SVGGElement>(null),
    wheels: [React.useRef<SVGGElement>(null), React.useRef<SVGGElement>(null), React.useRef<SVGGElement>(null)],
  };
  // The first pose is rendered with the page; after that the loop writes the groups directly.
  const [first] = React.useState(() => poseOf(target, cut, id, false));
  const state = React.useRef({ shown: { ...target } as Shown, target, cut, drawn: { ...target, cut, draft: false } });
  state.current.target = target;
  state.current.cut = cut;

  const write = (pose: ReturnType<typeof poseOf>) => {
    const set = (el: Element | null, html: string) => {
      if (el && el.innerHTML !== html) el.innerHTML = html;
    };
    set(refs.part.current, pose.part);
    refs.part.current?.setAttribute("transform", pose.partAt);
    refs.halo.current?.setAttribute("d", pose.halo);
    refs.caliperPre.current?.setAttribute("transform", pose.caliperAt);
    refs.caliper.current?.setAttribute("transform", pose.caliperAt);
    refs.slider.current?.setAttribute("transform", pose.sliderAt);
    refs.rider.current?.setAttribute("transform", pose.riderAt);
    set(refs.below.current, pose.below);
    set(refs.above.current, pose.above);
    set(refs.ruleTicks.current, pose.ruleTicks);
    set(refs.beamTicks.current, pose.beamTicks);
    refs.wheels.forEach((ref, i) => set(ref.current, pose.wheels[i]!));
  };

  const kick = useLoop((dt, calm) => {
    const st = state.current;
    const s = st.shown;
    const t = st.target;
    s.Dt = follow(s.Dt, t.Dt, dt, 0.2, calm);
    s.pct = follow(s.pct, t.pct, dt, 0.2, calm);
    s.eps = Math.exp(follow(Math.log(s.eps), Math.log(t.eps), dt, 0.22, calm));
    if (Math.abs(s.eps - t.eps) < 1e-3 * t.eps) s.eps = t.eps;
    const moving = s.Dt !== t.Dt || s.pct !== t.pct || s.eps !== t.eps;
    const d = st.drawn;
    const changed = d.Dt !== s.Dt || d.eps !== s.eps || d.pct !== s.pct || d.cut !== st.cut || (d.draft && !moving);
    if (changed) {
      write(poseOf(s, st.cut, id, moving));
      st.drawn = { ...s, cut: st.cut, draft: moving };
    }
    return moving;
  }, inView);

  React.useEffect(() => {
    kick();
  }, [target.Dt, target.eps, target.pct, cut, kick]);

  return (
    <div ref={wrap} className="iso" style={{ position: "relative", ...(CAPTURE as React.CSSProperties) }}>
      <IsoFigure width={WIDTH} height={HEIGHT} label={LABEL}>
        <Static />
        <path ref={refs.halo} className="iso-halo" d={first.halo} />
        <AngleAndRule ruleTicksRef={refs.ruleTicks} ruleTicks={first.ruleTicks} />
        <g ref={refs.caliperPre} transform={first.caliperAt}>
          <Solid paths={CALIPER_ART.pointer} tone="mid" crease="none" />
          <Line d={CALIPER_ART.pointerIndex} tone="hi" />
          {cut ? null : <Solid paths={CALIPER_ART.fixedTip} tone="mid" crease="faint" />}
        </g>
        <g ref={refs.part} transform={first.partAt} dangerouslySetInnerHTML={{ __html: first.part }} />
        <g ref={refs.caliper} transform={first.caliperAt}>
          <Solid paths={CALIPER_ART.base} tone="mid" crease="faint" />
          <Dots points={CALIPER_ART.baseScrews} size={0.45} tone="mid" />
          <Solid paths={CALIPER_ART.thumb.neck as SolidPaths} tone="mid" crease="none" />
          <Solid paths={CALIPER_ART.thumb.head as SolidPaths} tone="mid" crease="none" />
          <g ref={refs.below} dangerouslySetInnerHTML={{ __html: first.below }} />
          {cut ? <Solid paths={CALIPER_ART.fixedTip} tone="mid" crease="faint" /> : null}
          <Solid paths={CALIPER_ART.fixedJaw} tone="mid" crease="faint" />
          <g ref={refs.beamTicks} dangerouslySetInnerHTML={{ __html: first.beamTicks }} />
          <g ref={refs.slider} transform={first.sliderAt}>
            <Solid paths={CALIPER_ART.sliderJaw} tone="mid" crease="faint" />
            <Solid paths={CALIPER_ART.slider} tone="mid" crease="faint" />
            <Line d={CALIPER_ART.window} tone="lo" />
            <Line d={CALIPER_ART.vernier} tone="lo" />
            <Solid paths={CALIPER_ART.roller.axle as SolidPaths} tone="mid" crease="none" />
            <Solid paths={CALIPER_ART.roller.wheel as SolidPaths} tone="mid" crease="faint" />
            <Solid paths={CALIPER_ART.lock} tone="mid" crease="faint" />
          </g>
          <g ref={refs.above} dangerouslySetInnerHTML={{ __html: first.above }} />
        </g>
        <g ref={refs.rider} transform={first.riderAt}>
          <Solid paths={RIDER_ART.lug} tone="mid" crease="none" />
          <Solid paths={RIDER_ART.body} tone="mid" crease="faint" />
          <Line d={RIDER_ART.index} tone="hi" />
          <Solid paths={RIDER_ART.screw} tone="mid" crease="faint" />
        </g>
        {WHEEL_ART.map((w, i) => (
          <g key={i}>
            <Solid paths={w.block} tone="lo" crease="faint" />
            <Line d={w.slot} tone="faint" />
            <Dots points={w.blockScrews} size={0.45} tone="mid" />
            <Solid paths={w.back} tone="mid" crease="none" />
            <Solid paths={w.wheel as SolidPaths} tone="hi" crease="faint" />
            <g ref={refs.wheels[i]} dangerouslySetInnerHTML={{ __html: first.wheels[i]! }} />
            <Solid paths={w.hub as SolidPaths} tone="mid" crease="none" />
            <Solid paths={w.front} tone="mid" crease="none" />
            <Solid paths={w.axle as SolidPaths} tone="mid" crease="none" />
          </g>
        ))}
      </IsoFigure>
    </div>
  );
}

/** The surface plate, which never changes. */
const Static = React.memo(function Static() {
  return (
    <g>
      <path className="iso-halo" d={PLATE_ART.halo} />
      {PLATE_ART.feet.map((f, i) => (
        <g key={i}>
          <Solid paths={f.pad} tone="lo" crease="faint" />
          <Solid paths={f.foot} tone="lo" crease="faint" />
        </g>
      ))}
      <Solid paths={PLATE_ART.slab} tone="mid" crease="faint" />
      <Line d={PLATE_ART.groove} tone="faint" />
      <Line d={PLATE_ART.screwRings} tone="lo" />
      <Dots points={PLATE_ART.screws} size={0.5} tone="mid" />
      <Solid paths={PLATE_ART.label} tone="lo" crease="none" />
      <Line d={PLATE_ART.labelLine} tone="faint" />
      <Line d={PLATE_ART.labelRule} tone="lo" free />
      <Dots points={PLATE_ART.labelScrews} size={0.45} tone="mid" />
      <Solid paths={PLATE_ART.note} tone="lo" crease="none" />
      <Line d={PLATE_ART.noteLine} tone="faint" />
      <Line d={PLATE_ART.noteRule} tone="lo" free />
    </g>
  );
});

function AngleAndRule({ ruleTicks, ruleTicksRef }: { ruleTicks: string; ruleTicksRef: React.RefObject<SVGGElement | null> }) {
  const [html] = React.useState(ruleTicks);
  return (
    <g>
      <Solid paths={ANGLE_ART.base} tone="mid" crease="faint" />
      <Line d={ANGLE_ART.baseRings} tone="lo" />
      <Dots points={ANGLE_ART.baseScrews} size={0.5} tone="mid" />
      {ANGLE_ART.gussets.map((g, i) => (
        <Solid key={i} paths={g} tone="mid" crease="faint" />
      ))}
      <Solid paths={ANGLE_ART.web} tone="mid" crease="faint" inner={<Line d={ANGLE_ART.slots} tone="lo" />} />
      <Solid paths={RULE_ART.body} tone="mid" crease="none" />
      <Line d={RULE_ART.hang} tone="lo" />
      <g ref={ruleTicksRef} dangerouslySetInnerHTML={{ __html: html }} />
    </g>
  );
}
