import { AU, C_LIGHT, K_BOLTZMANN } from "../lib";

/** Inputs of a one-way radio link. */
export interface LinkInputs {
  /** carrier frequency, GHz */
  f: number;
  /** distance, km */
  d: number;
  /** transmitter RF power, W */
  pt: number;
  /** transmit antenna gain, dBi */
  gt: number;
  /** all other losses (lines, pointing, atmosphere, modulation, implementation), dB */
  loss: number;
  /** receive antenna gain, dBi */
  gr: number;
  /** system noise temperature, K */
  ts: number;
  /** data rate, bit/s */
  rb: number;
  /** E_b/N_0 the modem and code need, dB */
  req: number;
}

export interface LinkResult {
  ptdb: number;
  eirp: number;
  fspl: number;
  c: number;
  n0: number;
  gOverT: number;
  cn0: number;
  ebn0: number;
  margin: number;
  /** the data rate at which the margin would be exactly 0 dB, bit/s */
  rmax: number;
  /** one-way light time, s */
  lightTime: number;
}

export const dB = (x: number) => 10 * Math.log10(x);

/** Free-space path loss in dB, d in km, f in GHz: 20 log10(4π d f / c). */
export function fsplDb(dKm: number, fGHz: number): number {
  return 20 * Math.log10((4 * Math.PI * dKm * 1e3 * fGHz * 1e9) / C_LIGHT);
}

export function budget(l: LinkInputs): LinkResult {
  const ptdb = dB(l.pt);
  const eirp = ptdb + l.gt;
  const fspl = fsplDb(l.d, l.f);
  const c = eirp - l.loss - fspl + l.gr;
  const n0 = dB(K_BOLTZMANN * l.ts);
  const cn0 = c - n0;
  const ebn0 = cn0 - dB(l.rb);
  const margin = ebn0 - l.req;
  return {
    ptdb,
    eirp,
    fspl,
    c,
    n0,
    gOverT: l.gr - dB(l.ts),
    cn0,
    ebn0,
    margin,
    rmax: Math.pow(10, (cn0 - l.req) / 10),
    lightTime: (l.d * 1e3) / C_LIGHT,
  };
}

export type PresetId = "leo" | "geo" | "voyager";

/** Approximate, illustrative inputs: see the lesson for which are soft. */
export const PRESETS: Record<PresetId, { name: string; link: LinkInputs }> = {
  leo: {
    name: "LEO",
    link: { f: 8.2, d: 1695, pt: 5, gt: 8, loss: 3, gr: 46, ts: 150, rb: 100e6, req: 4 },
  },
  geo: {
    name: "GEO TV",
    link: { f: 12, d: 38000, pt: 100, gt: 31, loss: 3, gr: 35.7, ts: 130, rb: 40e6, req: 3 },
  },
  voyager: {
    name: "Voyager 1",
    link: { f: 8.42, d: (160 * AU) / 1e3, pt: 23, gt: 48.1, loss: 4, gr: 74.3, ts: 20, rb: 160, req: 4.5 },
  },
};

/** Round-number formatting for rates and times used in the widgets. */
export function fmtRate(r: number): string {
  if (!Number.isFinite(r)) return "—";
  if (r >= 1e9) return `${(r / 1e9).toPrecision(3)} Gbit/s`;
  if (r >= 1e6) return `${(r / 1e6).toPrecision(3)} Mbit/s`;
  if (r >= 1e3) return `${(r / 1e3).toPrecision(3)} kbit/s`;
  return `${r.toPrecision(3)} bit/s`;
}

export function fmtTime(s: number): string {
  if (!Number.isFinite(s)) return "—";
  if (s < 1) return `${(s * 1e3).toPrecision(3)} ms`;
  if (s < 120) return `${s.toPrecision(3)} s`;
  if (s < 7200) return `${(s / 60).toPrecision(3)} min`;
  return `${(s / 3600).toPrecision(3)} h`;
}
