/**
 * Tanker campaign model for orbital refilling. Each tanker delivers P (t) of which a fraction f is lost in
 * the transfer; everything already stored loses a fraction b per day to boil-off. Tankers arrive every Tc days.
 * After n deliveries the stored mass is P(1−f)(1 − rⁿ)/(1 − r) with r = (1 − b)^Tc, which approaches the
 * ceiling P(1−f)/(1 − r): if that is below the target, no number of tankers is enough.
 */
export interface Campaign {
  /** Number of tankers needed, or Infinity when the ceiling is below the target. */
  flights: number;
  /** Days from the first docking to the last. */
  days: number;
  /** Stored mass the campaign can never exceed, t. */
  ceiling: number;
  /** Tankers needed with no boil-off and no transfer loss. */
  ideal: number;
}

export function tankerCampaign(target: number, perTanker: number, lossFrac: number, boilPerDay: number, cadence: number): Campaign {
  const d = perTanker * (1 - lossFrac);
  const ideal = Math.ceil(target / perTanker - 1e-9);
  const r = Math.pow(1 - boilPerDay, cadence);
  if (boilPerDay <= 0 || r >= 1) {
    const n = Math.ceil(target / d - 1e-9);
    return { flights: n, days: (n - 1) * cadence, ceiling: Infinity, ideal };
  }
  const ceiling = d / (1 - r);
  const x = 1 - (target * (1 - r)) / d;
  if (x <= 0) return { flights: Infinity, days: Infinity, ceiling, ideal };
  const n = Math.max(1, Math.ceil(Math.log(x) / Math.log(r) - 1e-9));
  return { flights: n, days: (n - 1) * cadence, ceiling, ideal };
}

/** Stored mass against time, sampled for a plot: a sawtooth that jumps at each docking and decays between. */
export function campaignHistory(perTanker: number, lossFrac: number, boilPerDay: number, cadence: number, flights: number, perStep = 12): [number, number][] {
  const d = perTanker * (1 - lossFrac);
  const pts: [number, number][] = [[0, 0]];
  let s = 0;
  for (let k = 0; k < flights; k++) {
    const t0 = k * cadence;
    s += d;
    pts.push([t0, s]);
    if (k === flights - 1) break;
    for (let j = 1; j <= perStep; j++) {
      const t = (cadence * j) / perStep;
      pts.push([t0 + t, s * Math.pow(1 - boilPerDay, t)]);
    }
    s *= Math.pow(1 - boilPerDay, cadence);
  }
  return pts;
}
