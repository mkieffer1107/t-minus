import { useEffect, useState, type ReactNode } from "react";
import { Button, C, Figure, Label, M, Readout, Segmented, Slider, Svg, clamp, formatNumber, useElementSize, useLab } from "../lib";
import {
  DEFAULT_DESIGN, ENGINE_TW, FINENESS_MAX, FINENESS_WARN, MATERIALS, MUC_MIN, PROPELLANTS, TW1_MIN, TW2_MIN, designVehicle, judge, meetsRequirement, tons,
  type DesignInput, type DesignResult, type MatId, type PropId, type Requirement,
} from "./_cap2-vehicle";

type Tab = "mission" | "split" | "engines" | "tanks" | "control";
type Tone = "good" | "warn" | "bad";

/** Above these the engines are oversized: a warning, not a failure. */
const TW1_HIGH = 2;
const TW2_HIGH = 2.5;

const fmt = (v: number, d = 1) => (Number.isFinite(v) ? v.toLocaleString("en-US", { maximumFractionDigits: d, minimumFractionDigits: d }) : "—");
const percent = (f: number) => Number((100 * f).toFixed(1));
/** Two decimals, or as many as it takes to show that a value is below its limit: never "1.20 < 1.2". */
const under = (v: number, ...limits: number[]) => {
  let n = 2;
  while (n < 6 && limits.some((m) => v < m && Number(v.toFixed(n)) >= m)) n++;
  return v.toFixed(n);
};

function checks(d: DesignInput, r: DesignResult, req: Requirement): { text: string; tone: Tone }[] {
  const out: { text: string; tone: Tone }[] = [];
  const job = `${tons(req.payload)} t to orbit, ${req.dvReq.toFixed(2)} km/s required, ${percent(req.margin)}% margin`;
  if (meetsRequirement(d, req)) out.push({ text: `The requirement: ${job}`, tone: "good" });
  else out.push({ text: `The requirement is ${job}, and it isn't yours to lower. Put it back (Mission) and change the vehicle`, tone: "bad" });
  const prop = PROPELLANTS[d.prop];
  if (r.isp1High) out.push({ text: `Stage-1 Isp ${d.isp1} s is above what ${prop.label.toLowerCase()} averages over an ascent (≈ ${prop.isp1Max} s at best)`, tone: "bad" });
  if (r.isp2High) out.push({ text: `Stage-2 Isp ${d.isp2} s is above a ${prop.label.toLowerCase()} vacuum engine (≈ ${prop.isp2Max} s at best)`, tone: "bad" });
  if (!r.s2.closes)
    out.push({
      text: "Stage 2 cannot close at any size: its structure grows faster than its propellant can pay for. Give stage 1 a larger share of the Δv (Split), raise the stage-2 Isp, or lighten the tanks (lower pressure, denser propellant)",
      tone: "bad",
    });
  else if (!r.s1.closes)
    out.push({ text: "Stage 1 cannot close at any size: give it a smaller share of the Δv (Split), raise its Isp, or lighten the tanks (lower pressure, denser propellant)", tone: "bad" });
  if (!r.closes) return out;
  out.push({ text: `Both stages close: ${fmt(r.gross, 0)} t at liftoff for ${tons(d.payload)} t of payload`, tone: "good" });
  for (const [n, st] of [[1, r.s1], [2, r.s2]] as const) {
    const k = st.a * (st.R - 1);
    if (k > 0.75)
      out.push({ text: `Stage ${n} barely closes: a(R − 1) = ${under(k, 1)}, so its propellant is ${fmt(1 / (1 - k), 0)}× what its payload and engines alone would need. Move Δv away from it or lighten its structure`, tone: "warn" });
  }
  const fw1 = under(r.tw1, 1, TW1_MIN);
  if (r.tw1 < 1) out.push({ text: `Liftoff F/W ${fw1}: it does not leave the pad. Add stage-1 engines or thrust (Engines)`, tone: "bad" });
  else if (r.tw1 < TW1_MIN) out.push({ text: `Liftoff F/W ${fw1} < ${TW1_MIN}: huge gravity loss, little or no engine-out margin. Add stage-1 engines or thrust (Engines)`, tone: "bad" });
  else if (r.tw1 <= TW1_HIGH) out.push({ text: `Liftoff F/W ${fw1}`, tone: "good" });
  else out.push({ text: `Liftoff F/W ${fw1} is far above 1.3–1.5: heavy engines and hard Max-Q loads. Remove stage-1 engines or thrust (Engines)`, tone: "warn" });
  if (r.tw2 > TW2_HIGH) out.push({ text: `Stage-2 ignition F/W ${r.tw2.toFixed(2)}: an oversized upper-stage engine, and every metric ton of it costs payload. Reduce stage-2 thrust (Engines)`, tone: "warn" });
  if (r.tw2 < TW2_MIN) out.push({ text: `Stage-2 ignition F/W ${under(r.tw2, TW2_MIN)} < ${TW2_MIN}: expect large gravity losses. Add stage-2 thrust (Engines)`, tone: "bad" });
  if (r.fineness > FINENESS_MAX)
    out.push({ text: `Length/diameter ${fmt(r.fineness, r.fineness < FINENESS_MAX + 0.1 ? 2 : 1)} > ${FINENESS_MAX}: so slender that it would bend while it steers. Make it wider (Tanks) or use a denser propellant (Split)`, tone: "bad" });
  else if (r.fineness > FINENESS_WARN) out.push({ text: `Length/diameter ${fmt(r.fineness, 1)} > ${FINENESS_WARN}: slender, with low bending frequencies`, tone: "warn" });
  if (r.muC < MUC_MIN) out.push({ text: `Control effectiveness μc ${under(r.muC, MUC_MIN)} s⁻² < ${MUC_MIN}: low TVC authority. Add thrust, or shorten the vehicle with a larger diameter`, tone: "bad" });
  else out.push({ text: `TVC: μc ${r.muC.toFixed(2)} s⁻², ${fmt(r.angAcc, 1)}°/s² at full gimbal`, tone: "good" });
  return out;
}

/**
 * Capstone design workbook: a two-stage launch vehicle sized from the payload and Δv down, with
 * tank walls from hoop stress, engines from thrust-to-weight, and checks for closure, liftoff
 * thrust-to-weight and thrust-vector-control authority. Values persist across the tabs.
 *
 * The props are the reader's requirement: payload in t, required Δv in km/s, margin in percent. The workbook
 * opens on the lesson's reference hardware set to that job, so with a harder one it opens on a design that fails.
 */
export default function VehicleWorkbook({
  payload = DEFAULT_DESIGN.payload, dv = DEFAULT_DESIGN.dvReq, margin = percent(DEFAULT_DESIGN.margin),
}: { payload?: number; dv?: number; margin?: number }) {
  const req: Requirement = { payload: clamp(payload, 0.5, 150), dvReq: clamp(dv, 8.8, 10.5), margin: clamp(margin, 0, 15) / 100 };
  const [tab, setTab] = useState<Tab>("mission");
  // Pages the learner has opened: a step ticks only once its page has been looked at, so that the
  // steps come one at a time.
  const [seen, setSeen] = useState<Record<Tab, boolean>>({ mission: true, split: false, engines: false, tanks: false, control: false });
  const openTab = (t: Tab) => {
    setTab(t);
    setSeen((old) => (old[t] ? old : { ...old, [t]: true }));
  };
  const [d, setD] = useState<DesignInput>({ ...DEFAULT_DESIGN, ...req });
  const set = <K extends keyof DesignInput>(k: K) => (v: DesignInput[K]) => setD((old) => ({ ...old, [k]: v }));
  const lab = useLab();

  const r = designVehicle(d);
  const list = checks(d, r, req);
  const blockers = list.filter((c) => c.tone === "bad").length;
  // The steps tick only for the requirement as given, and only for a vehicle the reader has changed.
  const { meets, closes, stagesClose, liftoffOk, designCloses, steers } = judge(d, req);
  const allPass = blockers === 0;
  const hard = !judge({ ...DEFAULT_DESIGN, ...req }, req).closes;

  useEffect(() => {
    if (stagesClose && seen.tanks) lab.report("stages-close");
    if (liftoffOk && seen.engines) lab.report("liftoff-tw-ok");
    if (designCloses && seen.engines && seen.tanks) lab.report("design-closes");
    if (steers && seen.engines && seen.tanks && seen.control) lab.report("tvc-authority-ok");
  }, [stagesClose, liftoffOk, designCloses, steers, seen, lab]);

  const prop = PROPELLANTS[d.prop];
  const controls: Record<Tab, ReactNode> = {
    mission: (
      <>
        <Slider label="Payload to orbit" value={d.payload} onChange={set("payload")} min={0.5} max={150} log unit="t" format={tons} />
        <Slider label={<>Required <M>{"\\Delta v"}</M> (with losses)</>} value={d.dvReq} onChange={set("dvReq")} min={8.8} max={10.5} step={0.05} unit="km/s" format={(v) => v.toFixed(2)} />
        <Slider label={<><M>{"\\Delta v"}</M> margin</>} value={d.margin * 100} onChange={(v) => set("margin")(v / 100)} min={0} max={15} step={0.5} unit="%" format={(v) => v.toFixed(1)} />
        {(d.payload !== req.payload || d.dvReq !== req.dvReq || d.margin !== req.margin) && (
          <div style={{ alignSelf: "end" }}>
            <Button onClick={() => setD((old) => ({ ...old, ...req }))}>Back to the requirement</Button>
          </div>
        )}
      </>
    ),
    split: (
      <>
        <Slider label={<>Share of <M>{"\\Delta v"}</M> from stage 1</>} value={d.split * 100} onChange={(v) => set("split")(v / 100)} min={20} max={70} step={1} unit="%" format={(v) => v.toFixed(0)} />
        <Segmented label="Propellant (both stages)" value={d.prop} onChange={(v: PropId) => setD((old) => ({ ...old, prop: v, isp1: PROPELLANTS[v].isp1Typ, isp2: PROPELLANTS[v].isp2Typ }))} options={Object.values(PROPELLANTS).map((p) => ({ value: p.id, label: p.label }))} />
      </>
    ),
    engines: (
      <>
        <Slider label={<>Stage-1 <M>{"I_{sp}"}</M> (ascent average)</>} value={d.isp1} onChange={set("isp1")} min={250} max={420} step={1} unit="s" />
        <Slider label={<>Stage-2 <M>{"I_{sp}"}</M> (vacuum)</>} value={d.isp2} onChange={set("isp2")} min={300} max={470} step={1} unit="s" />
        <Slider label="Stage-1 engine thrust (sea level)" value={d.f1} onChange={set("f1")} min={100} max={2500} step={10} unit="kN" format={(v) => formatNumber(v, "int")} />
        <Slider label="Stage-2 engine thrust (vacuum)" value={d.f2} onChange={set("f2")} min={50} max={2500} step={10} unit="kN" format={(v) => formatNumber(v, "int")} />
        <Slider label="Stage-1 engines" value={d.n1} onChange={set("n1")} min={1} max={40} step={1} />
        <Slider label="Stage-2 engines" value={d.n2} onChange={set("n2")} min={1} max={9} step={1} />
      </>
    ),
    tanks: (
      <>
        <Segmented label="Tank material" value={d.mat} onChange={(v: MatId) => set("mat")(v)} options={Object.values(MATERIALS).map((m) => ({ value: m.id, label: m.label }))} />
        <Slider label="Tank pressure (gauge)" value={d.pTank} onChange={set("pTank")} min={1} max={10} step={0.1} unit="bar" format={(v) => v.toFixed(1)} />
        <Slider label="Diameter" value={d.diam} onChange={set("diam")} min={1.5} max={12} step={0.05} unit="m" format={(v) => v.toFixed(2)} />
      </>
    ),
    control: (
      <>
        <Slider label={<>Gimbal limit <M>{"\\delta_{\\max}"}</M></>} value={d.gimbal} onChange={set("gimbal")} min={2} max={10} step={0.5} unit="°" format={(v) => v.toFixed(1)} />
        <Slider label="Diameter" value={d.diam} onChange={set("diam")} min={1.5} max={12} step={0.05} unit="m" format={(v) => v.toFixed(2)} />
      </>
    ),
  };

  const readouts: Record<Tab, ReactNode> = {
    mission: (
      <>
        <Readout label={<>Design <M>{"\\Delta v"}</M></>} value={r.dvDesign / 1000} unit="km/s" sig={3} tone="accent" />
        <Readout label="Payload capacity (no margin)" value={r.closes ? fmt(r.capacity, 1) : "—"} unit={r.closes ? "t" : undefined} />
      </>
    ),
    split: (
      <>
        <Readout label={<>Stage 1 / 2 <M>{"\\Delta v"}</M></>} value={`${fmt(r.s1.dv / 1000, 2)} / ${fmt(r.s2.dv / 1000, 2)}`} unit="km/s" tone="accent" />
        <Readout label="Mass ratios" value={`${fmt(r.s1.R, 2)} / ${fmt(r.s2.R, 2)}`} />
      </>
    ),
    engines: (
      <>
        <Readout label="Stage-1 thrust (SL)" value={fmt(d.n1 * d.f1, 0)} unit="kN" />
        <Readout label="Upper-stage F/W at ignition" value={r.closes ? under(r.tw2, TW2_MIN) : "—"} tone={r.closes && r.tw2 < TW2_MIN ? "bad" : "default"} />
        <Readout label="Engine mass, stage 1 / 2" value={`${fmt(r.s1.b, 1)} / ${fmt(r.s2.b, 2)}`} unit="t" />
      </>
    ),
    tanks: (
      <>
        <Readout label="Pressure-sized wall" value={r.s1.wall * 1000} unit="mm" sig={2} />
        <Readout label="Tank walls, stage 1" value={r.closes ? fmt(r.s1.mTank, 1) : "—"} unit={r.closes ? "t" : undefined} />
        <Readout label="Length, L/D" value={r.closes ? `${fmt(r.length, 0)} m, ${fmt(r.fineness, 1)}` : "—"} tone={!r.closes || r.fineness <= FINENESS_WARN ? "default" : r.fineness > FINENESS_MAX ? "bad" : "warn"} />
      </>
    ),
    control: (
      <>
        <Readout label={<><M>{"\\mu_c = F l / I"}</M></>} value={r.closes ? under(r.muC, MUC_MIN) : "—"} unit={r.closes ? "s⁻²" : undefined} tone={r.closes ? (r.muC < MUC_MIN ? "bad" : "good") : "default"} />
        <Readout label="Max pitch acceleration" value={r.closes ? fmt(r.angAcc, 1) : "—"} unit={r.closes ? "°/s²" : undefined} />
      </>
    ),
  };

  return (
    <Figure
      kicker="Workbook"
      title="Design a two-stage launch vehicle"
      caption={
        <>
          {hard && "It opens on the reference design's hardware, set to your requirement, and that hardware isn't up to the job. "}
          Work through the pages in order and change the vehicle until every check passes; every value carries over. The workbook sizes stage 2 for its share of the design{" "}
          <M>{"\\Delta v"}</M> with your payload on top, then stage 1 with all of stage 2 on top. Dry mass = tank walls (hoop-stress wall × 3) + 3% of
          propellant for everything else + engines at a thrust-to-weight of {ENGINE_TW}. Length ≈ 1.2 × tank volume / area + 4 diameters; the TVC check
          treats the vehicle as a uniform rod gimbaled at its base. Watch the check list: ✓ passes, ! is a warning, ✗ must be fixed.
        </>
      }
      readouts={
        <>
          <Readout label="Liftoff mass" value={r.closes ? fmt(r.gross, 0) : "does not close"} unit={r.closes ? "t" : ""} tone={r.closes ? "accent" : "bad"} />
          <Readout label="Propellant, stage 1 / 2" value={r.closes ? `${fmt(r.s1.mp, 0)} / ${fmt(r.s2.mp, 1)}` : "—"} unit={r.closes ? "t" : undefined} />
          <Readout label={<>Structural coeff. <M>{"\\varepsilon_1 / \\varepsilon_2"}</M></>} value={r.closes ? `${fmt(r.s1.eps, 3)} / ${fmt(r.s2.eps, 3)}` : "—"} />
          <Readout label="Liftoff F/W" value={r.closes ? under(r.tw1, 1, TW1_MIN) : "—"} tone={!r.closes ? "default" : r.tw1 < TW1_MIN ? "bad" : r.tw1 > TW1_HIGH ? "warn" : "good"} />
          <Readout label="Payload fraction" value={r.closes ? fmt(100 * r.payloadFraction, 2) : "—"} unit={r.closes ? "%" : undefined} />
          {readouts[tab]}
        </>
      }
      controls={
        <>
          <div style={{ gridColumn: "1 / -1" }}>
            <Segmented
              label="Workbook page"
              value={tab}
              onChange={openTab}
              options={[
                { value: "mission", label: "1 Mission" },
                { value: "split", label: "2 Split" },
                { value: "engines", label: "3 Engines" },
                { value: "tanks", label: "4 Tanks" },
                { value: "control", label: "5 Control" },
              ]}
            />
          </div>
          {controls[tab]}
        </>
      }
    >
      <VehicleSketch d={d} r={r} />
      <div style={{ fontSize: 14, fontWeight: 600, marginTop: 8, color: allPass ? C.good : closes && meets ? C.warn : C.bad }}>
        {allPass
          ? "Design closes: every required check passes"
          : !closes
            ? `Design does not close yet: fix the ${blockers === 1 ? "check" : `${blockers} checks`} marked\u00a0✗`
            : meets
              ? "Design closes, but it can't be steered well enough yet"
              : "This closes, but for an easier job than the one you were given"}
      </div>
      <ul style={{ listStyle: "none", margin: "4px 0 0", padding: 0, fontSize: 13, lineHeight: 1.5 }} aria-label="Design checks">
        {list.map((c, i) => (
          <li key={i} style={{ color: c.tone === "good" ? C.good : c.tone === "warn" ? C.warn : C.bad }}>
            {c.tone === "good" ? "✓ " : c.tone === "warn" ? "! " : "✗ "}
            {c.text}
          </li>
        ))}
      </ul>
      <div style={{ fontSize: 12, color: C.muted, marginTop: 4 }}>
        {prop.label}: bulk density ≈ {formatNumber(prop.rho, "int")} kg/m³ · {MATERIALS[d.mat].label}: allowable {Math.round(MATERIALS[d.mat].sigma / 1e6)} MPa
      </div>
    </Figure>
  );
}

/** The stack drawn lying down, nose to the right, to scale when it closes. */
function VehicleSketch({ d, r }: { d: DesignInput; r: DesignResult }) {
  // On a phone the drawing gets a narrower canvas, so its labels keep a readable size.
  const [box, size] = useElementSize({ width: 680, height: 150 });
  const narrow = size.width < 520;
  const W = narrow ? 360 : 640;
  const H = narrow ? 124 : 150;
  const maxLen = W - 80;
  const maxH = narrow ? 48 : 70;
  const cy = narrow ? 52 : 62;
  if (!r.closes) {
    return (
      <div ref={box}>
        <Svg width={W} height={H} label="Vehicle outline (design does not close)">
          <Label x={W / 2} y={H / 2 - 10} color={C.bad} size={14}>
            No vehicle of any size meets this Δv
          </Label>
          <Label x={W / 2} y={H / 2 + 10} color={C.bad} size={14}>
            with this structure: see the checks below.
          </Label>
        </Svg>
      </div>
    );
  }
  const area = Math.PI * (d.diam / 2) ** 2;
  const len1 = (1.2 * r.s1.vol) / area + 1.5 * d.diam;
  const len2 = (1.2 * r.s2.vol) / area + 1.0 * d.diam;
  const lenF = 1.5 * d.diam;
  const total = len1 + len2 + lenF;
  const s = Math.min(maxLen / total, maxH / d.diam);
  const x0 = 40;
  const h = d.diam * s;
  // Labels keep clear of a hairline-thin vehicle and inside the frame.
  const hl = Math.max(h / 2, 6);
  const lx = (x: number) => clamp(x, 70, W - 70);
  const x1 = x0 + len1 * s;
  const x2 = x1 + len2 * s;
  const x3 = x2 + lenF * s;
  // Scale bar: the largest 1-2-5 length that stays under a fifth of the drawing.
  const barMax = W / 5;
  const decade = 10 ** Math.floor(Math.log10(barMax / s));
  const barM = [5, 2, 1].map((k) => k * decade).find((m) => m * s <= barMax) ?? decade;
  const bar = barM * s;
  return (
    <div ref={box}>
      <Svg width={W} height={H} label="Two-stage vehicle drawn to scale, lying horizontally">
        <rect x={x0} y={cy - h / 2} width={x1 - x0} height={h} fill={C.surface2} stroke={C.fg} strokeWidth={1.5} />
        <rect x={x1} y={cy - h / 2} width={x2 - x1} height={h} fill={C.surface2} stroke={C.fg} strokeWidth={1.5} />
        <path d={`M${x2},${cy - h / 2} L${x2 + 0.45 * (x3 - x2)},${cy - h / 2} Q${x3},${cy - h / 2} ${x3},${cy} Q${x3},${cy + h / 2} ${x2 + 0.45 * (x3 - x2)},${cy + h / 2} L${x2},${cy + h / 2} Z`} fill={C.surface} stroke={C.fg} strokeWidth={1.5} />
        <path d={`M${x0},${cy - h / 3} L${x0 - 10},${cy - h / 2.2} L${x0 - 10},${cy + h / 2.2} L${x0},${cy + h / 3}`} fill="none" stroke={C.muted} strokeWidth={1.5} />
        <Label x={lx((x0 + x1) / 2)} y={cy + hl + 16} size={11} color={C.muted}>
          {`stage 1 · ${formatNumber(r.s1.mp, "int")} t prop`}
        </Label>
        <Label x={lx((x1 + x2) / 2)} y={cy - hl - 8} size={11} color={C.muted}>
          {`stage 2 · ${formatNumber(r.s2.mp, "int")} t prop`}
        </Label>
        <Label x={Math.min((x2 + x3) / 2, W - 20)} y={cy + hl + 16} size={11} color={C.accent}>
          {`${tons(d.payload)} t`}
        </Label>
        <line x1={x0} x2={x0 + bar} y1={H - 14} y2={H - 14} stroke={C.fg} strokeWidth={3} />
        <Label x={x0 + bar + 6} y={H - 10} size={11} anchor="start" color={C.muted}>
          {`${barM.toLocaleString("en-US")} m`}
        </Label>
        <Label x={W - 8} y={H - 10} size={11} anchor="end" color={C.muted}>
          {`${Math.round(r.length).toLocaleString("en-US")} m × ${d.diam.toFixed(1)} m`}
        </Label>
      </Svg>
    </div>
  );
}
