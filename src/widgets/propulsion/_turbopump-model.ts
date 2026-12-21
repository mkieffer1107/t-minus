/**
 * The turbopump in numbers: one shaft, an oxygen pump and a kerosene (RP-1) pump, driven by a turbine.
 * Everything the figure shows (gauge needles, read-outs, the cavitating inducer) comes from here.
 *
 * The design point is illustrative, in the range of a large kerosene gas-generator engine, and uses the
 * numbers of the lesson "Turbopumps, Tanks and Feed Systems": liquid oxygen at 1,141 kg/m^3 raised by
 * 300 bar (a head of about 2,680 m, which needs a tip speed near 230 m/s at psi = 0.5), a vapor pressure
 * of 1.0 bar, and pump power P = mdot * dp / (rho * eta).
 *
 * Off the design point the pumps follow the affinity laws for a fixed machine: flow in proportion to the
 * shaft speed N, head (and so pressure rise) to N^2, and power to N^3. The suction head the inducer needs
 * scales like the head, NPSH_r in proportion to N^2 (constant suction specific speed).
 */

export const G0 = 9.807;

/** Design shaft speed, rpm. */
export const N_DESIGN = 30_000;

export interface Pump {
  name: string;
  rho: number; // kg/m^3
  mdot: number; // kg/s at design speed
  dp: number; // bar at design speed
  eta: number;
  psi: number; // head coefficient, g0 H = psi u^2
}

export const OXYGEN: Pump = { name: "liquid oxygen", rho: 1141, mdot: 300, dp: 300, eta: 0.7, psi: 0.5 };
export const FUEL: Pump = { name: "RP-1", rho: 810, mdot: 120, dp: 330, eta: 0.7, psi: 0.5 };

/** Vapor pressure of the oxygen at the inlet, bar (the lesson's value). */
export const P_VAPOR = 1.0;
/** Suction head the oxygen inducer needs at design speed, m (defined at a 3% fall in head). */
export const NPSH_R_DESIGN = 18;

export const SPEED_RANGE: [number, number] = [12_000, 33_000];
export const INLET_RANGE: [number, number] = [1.5, 6];
export const SPEED_DEFAULT = N_DESIGN;
export const INLET_DEFAULT = 4;

const BAR = 1e5;

/** Head at design speed, m. */
export const headOf = (pump: Pump) => (pump.dp * BAR) / (pump.rho * G0);
/** Impeller tip speed the design head needs, m/s. */
export const tipSpeedOf = (pump: Pump) => Math.sqrt((G0 * headOf(pump)) / pump.psi);
/** Impeller tip radius at design speed, m. */
export const tipRadiusOf = (pump: Pump) => tipSpeedOf(pump) / ((N_DESIGN * 2 * Math.PI) / 60);
/** Shaft power a pump absorbs, W: mdot * dp / (rho * eta). */
export const powerOf = (mdot: number, dpBar: number, pump: Pump) => (mdot * dpBar * BAR) / (pump.rho * pump.eta);

/**
 * What is left of the head when the inducer cavitates, as a fraction of the head without cavitation.
 * x = NPSH_a / NPSH_r. At x = 1 the head is down 3% (the usual definition of NPSH_r); above it the loss
 * fades out quickly, and below it the head collapses toward a small remainder. Smooth and monotone.
 */
export function headKept(x: number) {
  const kept = 1 - 0.03 * Math.exp(8 * (1 - x));
  return Math.max(0.12, Math.min(1, kept));
}

export interface State {
  rpm: number;
  inlet: number; // bar, total pressure at the oxygen pump's inlet, as in the lesson's NPSH
}

export interface Reading {
  rpm: number;
  ratio: number; // N / N_design
  mdotOx: number;
  mdotFuel: number;
  dpOx: number; // bar, oxygen pressure rise as delivered (after any cavitation loss)
  dpFuel: number;
  discharge: number; // bar, oxygen discharge pressure = inlet + rise
  inlet: number;
  powerOx: number; // W
  powerFuel: number;
  power: number; // W, total shaft power the turbine must supply
  npshA: number; // m
  npshR: number; // m
  margin: number; // m, NPSH_a - NPSH_r
  kept: number; // fraction of head kept
  cavitating: boolean;
  severity: number; // 0 (none) .. 1 (head collapsed)
}

export function readingOf({ rpm, inlet }: State): Reading {
  const ratio = rpm / N_DESIGN;
  const npshA = ((inlet - P_VAPOR) * BAR) / (OXYGEN.rho * G0);
  const npshR = NPSH_R_DESIGN * ratio * ratio;
  const kept = headKept(npshR > 0 ? npshA / npshR : 10);
  const mdotOx = OXYGEN.mdot * ratio;
  const mdotFuel = FUEL.mdot * ratio;
  const dpOx = OXYGEN.dp * ratio * ratio * kept;
  const dpFuel = FUEL.dp * ratio * ratio;
  const powerOx = powerOf(mdotOx, dpOx, OXYGEN);
  const powerFuel = powerOf(mdotFuel, dpFuel, FUEL);
  const margin = npshA - npshR;
  return {
    rpm,
    ratio,
    mdotOx,
    mdotFuel,
    dpOx,
    dpFuel,
    discharge: inlet + dpOx,
    inlet,
    powerOx,
    powerFuel,
    power: powerOx + powerFuel,
    npshA,
    npshR,
    margin,
    kept,
    cavitating: margin < 0,
    severity: Math.max(0, Math.min(1, (0.97 - kept) / 0.6)),
  };
}

/** The inlet pressure at which the oxygen inducer starts to cavitate at this speed, bar. */
export const cavitationInlet = (rpm: number) => P_VAPOR + (NPSH_R_DESIGN * (rpm / N_DESIGN) ** 2 * OXYGEN.rho * G0) / BAR;
