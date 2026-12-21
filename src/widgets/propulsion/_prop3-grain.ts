/**
 * Solid-motor grain model for the grain-geometry figure.
 *
 * A fixed amateur-scale motor (80 mm case bore) with four grain shapes. For each
 * shape we compute the burning area A_b as a function of web burned w (the
 * distance the flame front has moved into the propellant), then march the
 * quasi-steady chamber balance
 *
 *   ρ_p A_b a p^n  =  p A_t / c*      ⇒      p = p_ref · (A_b / Ā_b)^(1/(1−n))
 *
 * where A_t is chosen so that the web-averaged burning area Ā_b gives p_ref.
 * The burn-rate coefficient is scaled with n so that r = r_ref at p_ref, which
 * makes n change only how strongly area swings become pressure swings.
 *
 * Illustrative only: constant c*, constant C_F, no erosive burning, no ignition
 * transient, no temperature sensitivity.
 */

export type GrainKind = "end" | "tube" | "bates" | "star";

/** Case bore radius, mm. */
export const R_CASE = 40;
/** Propellant density, kg/m³ (typical AP/HTPB/Al composite). */
export const RHO_P = 1750;
/** Reference pressure (MPa) and burn rate there (mm/s). */
export const P_REF = 5;
export const R_REF = 8;
/** Characteristic velocity (m/s) and thrust coefficient, held constant. */
export const C_STAR = 1500;
export const C_F = 1.5;
/** Below this pressure (MPa) we call the motor burnt out (combustion can no longer sustain itself — approximate). */
export const P_OUT = 0.5;

const CORE = 15; // mm, port radius for tube and BATES
const BATES_SEG = 135; // mm, segment length
const BATES_N = 3;
const STAR_POINTS = 8;
const STAR_RO = 27; // mm, tip radius
const STAR_RI = 10; // mm, valley radius

export interface GrainInfo {
  kind: GrainKind;
  label: string;
  /** Grain length, mm. */
  length: number;
  /** What the shape is, one line. */
  note: string;
}

export const GRAINS: Record<GrainKind, GrainInfo> = {
  end: { kind: "end", label: "End burner", length: 300, note: "solid cylinder, burns only from the aft face" },
  tube: { kind: "tube", label: "Tube", length: 300, note: "30 mm core, ends inhibited, burns outward" },
  bates: { kind: "bates", label: "BATES", length: BATES_N * BATES_SEG, note: "3 cored segments, core and ends all burn" },
  star: { kind: "star", label: "Star", length: 300, note: "8-point star port, ends inhibited" },
};

/** Star port outline (mm), alternating tip and valley vertices. */
export function starVertices(points = STAR_POINTS, ro = STAR_RO, ri = STAR_RI): [number, number][] {
  const out: [number, number][] = [];
  for (let k = 0; k < 2 * points; k++) {
    const a = (Math.PI * k) / points;
    const r = k % 2 === 0 ? ro : ri;
    out.push([r * Math.cos(a), r * Math.sin(a)]);
  }
  return out;
}

export const STAR_TIP = STAR_RO;
export const CORE_RADIUS = CORE;
export const BATES = { segments: BATES_N, segment: BATES_SEG };

/** Angle from a star's tip to the next valley, one edge of the star (mm), and the edge's lean from the tip's radius. */
const STAR_HALF = Math.PI / STAR_POINTS;
const STAR_EDGE = Math.hypot(STAR_RO - STAR_RI * Math.cos(STAR_HALF), STAR_RI * Math.sin(STAR_HALF));
const STAR_LEAN = Math.asin((STAR_RI * Math.sin(STAR_HALF)) / STAR_EDGE);
/** Web (mm) at which the last of a star grain burns: the propellant on the case halfway between two tips. */
const STAR_WEB = Math.hypot(R_CASE * Math.cos(STAR_HALF) - STAR_RO, R_CASE * Math.sin(STAR_HALF));

/**
 * Burning perimeter (mm) of the star port when the front has moved w mm, exactly. Every half of a point is alike.
 * Its front is the star's edge moved out by w, which grows shorter as the ridge beside it burns away, and an arc of
 * radius w about the tip. The arc ends at the middle of the ridge, and on the case once the tip has reached it.
 */
function starPerimeter(w: number): number {
  const straight = Math.max(0, STAR_EDGE - w / Math.tan(STAR_HALF + STAR_LEAN));
  const across = STAR_RO * Math.sin(STAR_HALF); // from the tip to the middle of the ridge
  const ridge = w > across ? STAR_HALF + Math.asin(across / w) : Math.PI;
  const wall = w > R_CASE - STAR_RO ? Math.acos((R_CASE ** 2 - STAR_RO ** 2 - w ** 2) / (2 * STAR_RO * w)) : 0;
  const arc = w * Math.max(0, Math.min(Math.PI / 2 - STAR_LEAN, ridge) - wall);
  return 2 * STAR_POINTS * (straight + arc);
}

/** Maximum web (mm) for each grain. */
export function webMax(kind: GrainKind): number {
  if (kind === "end") return GRAINS.end.length;
  if (kind === "star") return STAR_WEB;
  return R_CASE - CORE;
}

/** Burning area (mm²) after the front has moved w mm. */
export function burnArea(kind: GrainKind, w: number): number {
  const L = GRAINS[kind].length;
  if (w < 0) w = 0;
  switch (kind) {
    case "end":
      return w >= L ? 0 : Math.PI * R_CASE * R_CASE;
    case "tube": {
      const r = CORE + w;
      return r >= R_CASE ? 0 : 2 * Math.PI * r * L;
    }
    case "bates": {
      const r = CORE + w;
      const seg = BATES_SEG - 2 * w;
      if (r >= R_CASE || seg <= 0) return 0;
      return BATES_N * (2 * Math.PI * r * seg + 2 * Math.PI * (R_CASE * R_CASE - r * r));
    }
    case "star":
      return w >= STAR_WEB ? 0 : starPerimeter(w) * L;
  }
}

/** A whole burn, sampled in time. */
export interface BurnTrace {
  /** Samples along the burn. */
  t: number[];
  w: number[];
  Ab: number[];
  p: number[];
  F: number[];
  /** Burn time to the cut-off pressure, s. */
  tb: number;
  /** Total impulse, N·s. */
  It: number;
  /** Propellant mass burned, kg. */
  mp: number;
  /** Throat area, mm², and web-averaged burning area, mm². */
  At: number;
  AbMean: number;
}

/** Quasi-steady burn of grain `kind` with pressure exponent n. */
export function simulateBurn(kind: GrainKind, n: number): BurnTrace {
  const nn = Math.min(0.85, Math.max(0.05, n));
  const wmax = webMax(kind);
  const steps = 400;
  const dw = wmax / steps;
  // Web-averaged burning area (midpoint rule).
  let sum = 0;
  for (let i = 0; i < steps; i++) sum += burnArea(kind, (i + 0.5) * dw);
  const AbMean = sum / steps;
  // A_t from ρ a p^n A_b = p A_t / c* at p_ref (SI): A_t = ρ r_ref c* Ā_b / p_ref.
  const At = (RHO_P * (R_REF / 1000) * C_STAR * AbMean) / (P_REF * 1e6);
  const t: number[] = [];
  const ws: number[] = [];
  const Ab: number[] = [];
  const p: number[] = [];
  const F: number[] = [];
  let time = 0;
  let It = 0;
  let mp = 0;
  const state = (w: number) => {
    const a = burnArea(kind, w);
    const pc = a > 0 ? P_REF * Math.pow(a / AbMean, 1 / (1 - nn)) : 0;
    return { a, pc };
  };
  let cur = state(0);
  t.push(0);
  ws.push(0);
  Ab.push(cur.a);
  p.push(cur.pc);
  F.push(C_F * cur.pc * 1e6 * At * 1e-6);
  for (let i = 0; i < steps; i++) {
    const wm = (i + 0.5) * dw;
    const mid = state(wm);
    if (mid.pc < P_OUT) break;
    const rate = R_REF * Math.pow(mid.pc / P_REF, nn); // mm/s
    const dt = dw / rate;
    time += dt;
    const Fm = C_F * mid.pc * At; // MPa·mm² = N
    It += Fm * dt;
    mp += RHO_P * mid.a * dw * 1e-9;
    cur = state((i + 1) * dw);
    t.push(time);
    ws.push((i + 1) * dw);
    Ab.push(cur.a);
    p.push(cur.pc);
    F.push(C_F * cur.pc * At);
  }
  // Close the curve to zero thrust.
  t.push(time);
  ws.push(ws[ws.length - 1]!);
  Ab.push(0);
  p.push(0);
  F.push(0);
  return { t, w: ws, Ab, p, F, tb: time, It, mp, At, AbMean };
}

/** Motor class letter for a total impulse in N·s (A = 1.26–2.5 N·s, each letter doubles). */
export function motorClass(It: number): string {
  if (!(It > 0)) return "—";
  if (It <= 0.625) return "¼A";
  if (It <= 1.25) return "½A";
  const k = Math.ceil(Math.log2(It / 2.5) - 1e-9);
  const idx = Math.max(0, k);
  return idx < 26 ? String.fromCharCode(65 + idx) : "Z+";
}
