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

function segDist(px: number, py: number, ax: number, ay: number, bx: number, by: number): number {
  const dx = bx - ax;
  const dy = by - ay;
  const t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy)));
  return Math.hypot(px - ax - t * dx, py - ay - t * dy);
}

function insidePoly(px: number, py: number, v: readonly [number, number][]): boolean {
  let inside = false;
  for (let i = 0, j = v.length - 1; i < v.length; j = i++) {
    const [xi, yi] = v[i]!;
    const [xj, yj] = v[j]!;
    if (yi > py !== yj > py && px < ((xj - xi) * (py - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

/**
 * Burning perimeter of the star port versus web, by the co-area formula: the
 * distance field d from the port has |∇d| = 1, so the length of the front
 * {d = w} equals d(Area{d ≤ w})/dw. We histogram d over a grid inside the case.
 */
export function starPerimeter(bins: number, v: [number, number][] = starVertices()): { w: number[]; perim: number[]; webMax: number } {
  const N = 320;
  const h = (2 * R_CASE) / N;
  const dists: number[] = [];
  let dmax = 0;
  for (let i = 0; i < N; i++) {
    const x = -R_CASE + (i + 0.5) * h;
    for (let j = 0; j < N; j++) {
      const y = -R_CASE + (j + 0.5) * h;
      if (x * x + y * y > R_CASE * R_CASE) continue;
      if (insidePoly(x, y, v)) continue;
      let d = Infinity;
      for (let k = 0; k < v.length; k++) {
        const [ax, ay] = v[k]!;
        const [bx, by] = v[(k + 1) % v.length]!;
        d = Math.min(d, segDist(x, y, ax, ay, bx, by));
      }
      dists.push(d);
      if (d > dmax) dmax = d;
    }
  }
  const dw = dmax / bins;
  const counts = new Array<number>(bins).fill(0);
  for (const d of dists) counts[Math.min(bins - 1, Math.floor(d / dw))]! += 1;
  const raw = counts.map((c) => (c * h * h) / dw);
  // Light smoothing to remove grid noise.
  const perim = raw.map((_, i) => {
    let s = 0;
    let n = 0;
    for (let k = -3; k <= 3; k++) {
      const q = raw[i + k];
      if (q !== undefined) {
        s += q;
        n++;
      }
    }
    return s / n;
  });
  const w = counts.map((_, i) => (i + 0.5) * dw);
  // Anchor the start at the exact port perimeter.
  let p0 = 0;
  for (let k = 0; k < v.length; k++) {
    const [ax, ay] = v[k]!;
    const [bx, by] = v[(k + 1) % v.length]!;
    p0 += Math.hypot(bx - ax, by - ay);
  }
  return { w: [0, ...w, dmax], perim: [p0, ...perim, 0], webMax: dmax };
}

let starCache: ReturnType<typeof starPerimeter> | null = null;
function star() {
  if (!starCache) starCache = starPerimeter(70);
  return starCache;
}

/** Maximum web (mm) for each grain. */
export function webMax(kind: GrainKind): number {
  if (kind === "end") return GRAINS.end.length;
  if (kind === "star") return star().webMax;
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
    case "star": {
      const s = star();
      if (w >= s.webMax) return 0;
      let i = 1;
      while (i < s.w.length - 1 && s.w[i]! < w) i++;
      const w0 = s.w[i - 1]!;
      const w1 = s.w[i]!;
      const f = w1 > w0 ? (w - w0) / (w1 - w0) : 0;
      return (s.perim[i - 1]! + f * (s.perim[i]! - s.perim[i - 1]!)) * L;
    }
  }
}

/** Propellant volume (mm³) burned between web 0 and w, by integrating the burning area. */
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
  if (!(It > 0)) return "–";
  if (It <= 0.625) return "¼A";
  if (It <= 1.25) return "½A";
  const k = Math.ceil(Math.log2(It / 2.5) - 1e-9);
  const idx = Math.max(0, k);
  return idx < 26 ? String.fromCharCode(65 + idx) : "Z+";
}
