/**
 * Two-stage launch-vehicle sizing model for the capstone design workbook.
 *
 * Every stage's dry mass is linear in its propellant load:
 *   m_s = a · m_p + b,
 *   a = TANK_FACTOR · 2 p ρ_wall / (σ_allow ρ_prop) + OTHER_FRACTION   (tank walls + everything else)
 *   b = N · F_engine / (g0 · ENGINE_TW)                                 (engines)
 * so the propellant a stage needs for Δv with a payload m_L on top has a closed form:
 *   R = e^{Δv/v_e},  m_p = (R − 1)(m_L + b) / (1 − a (R − 1)),
 * which exists only while a (R − 1) < 1 — otherwise the stage cannot close at any size.
 */

export const G0 = 9.80665;
/** Tank walls are ~3× what hoop stress alone needs (axial loads, buckling, domes, stiffeners). */
export const TANK_FACTOR = 3;
/** Everything else — thrust structure, interstage, plumbing, avionics, wiring — as a fraction of propellant mass. */
export const OTHER_FRACTION = 0.03;
/** Engine thrust-to-weight (rated thrust / engine weight). */
export const ENGINE_TW = 120;

export type PropId = "kerolox" | "methalox" | "hydrolox";
export interface Propellant {
  id: PropId;
  label: string;
  /** Bulk density of the mixture at a typical O/F, kg/m³. */
  rho: number;
  /** Plausible ceilings: first-stage average over the ascent, and vacuum upper stage, s. */
  isp1Max: number;
  isp2Max: number;
  /** Typical values the workbook switches to when this propellant is picked, s. */
  isp1Typ: number;
  isp2Typ: number;
}
export const PROPELLANTS: Record<PropId, Propellant> = {
  kerolox: { id: "kerolox", label: "Kerolox", rho: 1020, isp1Max: 315, isp2Max: 350, isp1Typ: 300, isp2Typ: 345 },
  methalox: { id: "methalox", label: "Methalox", rho: 830, isp1Max: 335, isp2Max: 380, isp1Typ: 320, isp2Typ: 365 },
  hydrolox: { id: "hydrolox", label: "Hydrolox", rho: 360, isp1Max: 400, isp2Max: 465, isp1Typ: 385, isp2Typ: 450 },
};

export type MatId = "al-li" | "steel";
export interface Material {
  id: MatId;
  label: string;
  rho: number;
  /** Allowable stress at MEOP: the lower of σ_y/1.25 and σ_u/1.4, Pa. */
  sigma: number;
}
export const MATERIALS: Record<MatId, Material> = {
  "al-li": { id: "al-li", label: "Al–Li 2195", rho: 2700, sigma: 421e6 },
  steel: { id: "steel", label: "301 stainless", rho: 7900, sigma: 772e6 },
};

export interface DesignInput {
  payload: number; // t
  dvReq: number; // km/s, including losses
  margin: number; // fraction, e.g. 0.05
  split: number; // fraction of design Δv from stage 1
  prop: PropId;
  isp1: number; // s, stage-1 average
  isp2: number; // s, stage-2 vacuum
  f1: number; // kN, stage-1 engine sea-level thrust
  n1: number;
  f2: number; // kN, stage-2 engine vacuum thrust
  n2: number;
  mat: MatId;
  pTank: number; // bar gauge
  diam: number; // m
  gimbal: number; // deg
}

export interface StageResult {
  dv: number; // m/s
  ve: number;
  R: number;
  a: number;
  b: number; // t
  closes: boolean;
  mp: number; // t
  ms: number; // t
  mTank: number; // t
  mEng: number; // t
  m0: number; // t, stage + everything above
  eps: number; // structural coefficient
  vol: number; // m³
  wall: number; // m, pressure-sized hoop wall
}

export interface DesignResult {
  dvDesign: number; // m/s
  s1: StageResult;
  s2: StageResult;
  closes: boolean;
  gross: number; // t
  payloadFraction: number;
  tw1: number; // liftoff T/W
  tw2: number; // stage-2 ignition T/W (vs g0)
  length: number; // m
  fineness: number;
  muC: number; // s^-2 per rad at liftoff
  angAcc: number; // deg/s² at full gimbal
  capacity: number; // t, payload that uses up exactly Δv_req (no margin) with this hardware
  isp1High: boolean;
  isp2High: boolean;
}

function sizeStage(dv: number, isp: number, top: number, aCoef: number, bMass: number, rhoProp: number, mat: Material, pBar: number, diam: number): StageResult {
  const ve = isp * G0;
  const R = Math.exp(dv / ve);
  const den = 1 - aCoef * (R - 1);
  const closes = den > 1e-6 && Number.isFinite(R);
  const mp = closes ? ((R - 1) * (top + bMass)) / den : Number.NaN;
  const ms = aCoef * mp + bMass;
  const vol = (mp * 1000) / rhoProp;
  // Wall mass 2 p V ρ_wall / σ (pressure-vessels lesson), times the tank factor; V in m³ gives kg, then t.
  const mTank = (TANK_FACTOR * 2 * pBar * 1e5 * vol * mat.rho) / mat.sigma / 1000;
  return {
    dv,
    ve,
    R,
    a: aCoef,
    b: bMass,
    closes,
    mp,
    ms,
    mTank,
    mEng: bMass,
    m0: top + mp + ms,
    eps: ms / (ms + mp),
    vol,
    wall: (pBar * 1e5 * (diam / 2)) / mat.sigma,
  };
}

/** Tank + other coefficient a for a propellant/material/pressure. */
export function structuralSlope(rhoProp: number, mat: Material, pBar: number): number {
  return (TANK_FACTOR * 2 * pBar * 1e5 * mat.rho) / (mat.sigma * rhoProp) + OTHER_FRACTION;
}

function totalDv(d: DesignInput, mL: number, s1: StageResult, s2: StageResult): number {
  const top2 = mL + s2.ms;
  const dv2 = s2.ve * Math.log((top2 + s2.mp) / top2);
  const m01 = mL + s2.ms + s2.mp + s1.ms + s1.mp;
  const dv1 = s1.ve * Math.log(m01 / (m01 - s1.mp));
  return dv1 + dv2;
}

export function designVehicle(d: DesignInput): DesignResult {
  const prop = PROPELLANTS[d.prop];
  const mat = MATERIALS[d.mat];
  const dvDesign = d.dvReq * 1000 * (1 + d.margin);
  const a = structuralSlope(prop.rho, mat, d.pTank);
  const b1 = (d.n1 * d.f1 * 1000 * 1.1) / (G0 * ENGINE_TW) / 1000; // stage-1 engines rated at vacuum ≈ 1.1 × sea-level thrust
  const b2 = (d.n2 * d.f2 * 1000) / (G0 * ENGINE_TW) / 1000;
  const s2 = sizeStage(dvDesign * (1 - d.split), d.isp2, d.payload, a, b2, prop.rho, mat, d.pTank, d.diam);
  const s1 = sizeStage(dvDesign * d.split, d.isp1, s2.closes ? s2.m0 : Number.NaN, a, b1, prop.rho, mat, d.pTank, d.diam);
  const closes = s1.closes && s2.closes && Number.isFinite(s1.m0);
  const gross = s1.m0;
  const tw1 = (d.n1 * d.f1) / (gross * G0);
  const tw2 = (d.n2 * d.f2) / (s2.m0 * G0);
  const area = Math.PI * (d.diam / 2) ** 2;
  const length = (1.2 * (s1.vol + s2.vol)) / area + 4 * d.diam;
  const thrust = d.n1 * d.f1 * 1000;
  const muC = (6 * thrust) / (gross * 1000 * length);
  let capacity = Number.NaN;
  if (closes) {
    // Bisection: largest payload for which this hardware still delivers Δv_req.
    const target = d.dvReq * 1000;
    let lo = 0;
    let hi = Math.max(1, 20 * d.payload + 50);
    // A stage close to its limit is so large that its spare Δv would carry far more than that.
    while (totalDv(d, hi, s1, s2) >= target && hi < 1e12) hi *= 2;
    if (totalDv(d, lo, s1, s2) >= target) {
      for (let i = 0; i < 60; i++) {
        const mid = (lo + hi) / 2;
        if (totalDv(d, mid, s1, s2) >= target) lo = mid;
        else hi = mid;
      }
      capacity = lo;
    } else capacity = 0;
  }
  return {
    dvDesign,
    s1,
    s2,
    closes,
    gross,
    payloadFraction: d.payload / gross,
    tw1,
    tw2,
    length,
    fineness: length / d.diam,
    muC,
    angAcc: muC * d.gimbal, // μ_c [rad/s² per rad] × δ: per degree of gimbal gives deg/s²
    capacity,
    isp1High: d.isp1 > prop.isp1Max,
    isp2High: d.isp2 > prop.isp2Max,
  };
}

/** The lesson's reference design: its hardware, and the easier mission it was worked out for. */
export const DEFAULT_DESIGN: DesignInput = {
  payload: 10,
  dvReq: 9.4,
  margin: 0.05,
  split: 0.42,
  prop: "kerolox",
  isp1: 300,
  isp2: 345,
  f1: 850,
  n1: 6,
  f2: 950,
  n2: 1,
  mat: "al-li",
  pTank: 3,
  diam: 3.7,
  gimbal: 6,
};

/** What the customer asks for. It is given to the reader, who may exceed it but not lower it. */
export interface Requirement {
  payload: number; // t
  dvReq: number; // km/s, including losses
  margin: number; // fraction
}

/** Floors for liftoff thrust-to-weight, upper-stage thrust-to-weight and control effectiveness (s⁻²). */
export const TW1_MIN = 1.2;
export const TW2_MIN = 0.5;
export const MUC_MIN = 0.5;
/** Length over diameter: a warning above the first, too slender to steer above the second. */
export const FINENESS_WARN = 20;
export const FINENESS_MAX = 30;

/** A payload as the workbook shows it, in metric tons. */
export const tons = (v: number) => v.toFixed(v < 9.95 ? 1 : 0);

/** The mission is at least as hard as the one required, comparing the values as they are shown. */
export function meetsRequirement(d: DesignInput, req: Requirement): boolean {
  return Number(tons(d.payload)) >= Number(tons(req.payload)) && d.dvReq > req.dvReq - 1e-6 && d.margin > req.margin - 1e-6;
}

/** What decides the size of the stages. Changing only the number of engines or their thrust isn't sizing. */
const SIZING = ["split", "prop", "isp1", "isp2", "mat", "pTank", "diam"] as const satisfies readonly (keyof DesignInput)[];
const HARDWARE = [...SIZING, "f1", "n1", "f2", "n2"] as const satisfies readonly (keyof DesignInput)[];

export interface Verdict {
  /** The mission set in the workbook is no easier than the requirement. */
  meets: boolean;
  /** The vehicle's own numbers agree, whatever job it is set. */
  closes: boolean;
  /** The four achievements the lesson's steps wait for. All need the requirement met and hardware of the reader's own. */
  stagesClose: boolean;
  liftoffOk: boolean;
  designCloses: boolean;
  steers: boolean;
}

/** Judges a design against the requirement. `start` is the hardware the reader was handed. */
export function judge(d: DesignInput, req: Requirement, start: DesignInput = DEFAULT_DESIGN): Verdict {
  const r = designVehicle(d);
  const meets = meetsRequirement(d, req);
  const own = meets && HARDWARE.some((k) => d[k] !== start[k]);
  const liftoff = r.closes && r.tw1 >= TW1_MIN;
  const closes = liftoff && r.tw2 >= TW2_MIN && !r.isp1High && !r.isp2High;
  return {
    meets,
    closes,
    stagesClose: meets && r.closes && SIZING.some((k) => d[k] !== start[k]),
    liftoffOk: own && liftoff,
    designCloses: own && closes,
    steers: own && closes && r.muC >= MUC_MIN && r.fineness <= FINENESS_MAX,
  };
}
