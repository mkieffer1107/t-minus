/**
 * The true numbers behind the satellite-network model (`network-model.tsx`). Every read-out and every
 * motion in that figure comes from here. All numbers follow the lesson "Starlink and Satellite Networks"
 * (content/12-comms/14-satellite-networks.md):
 *
 *  - circular orbit at h = 550 km, R_E = 6371 km, mu = 398,600 km^3/s^2, so T = 95.5 min;
 *  - a terminal may use a satellite only above the elevation mask of 25 deg, which gives a footprint
 *    half-angle lambda_c = arccos(R cos e / (R + h)) - e = 8.5 deg and a 270 s overhead pass;
 *  - slant range d = sqrt((R+h)^2 - R^2 cos^2 e) - R sin e, and each segment's delay is d / c in vacuum;
 *  - light in fiber travels at 0.67 c.
 *
 * The picture is one orbital plane passing straight over the terminal (as in the lesson's worked example),
 * with the Earth's rotation ignored. Angles along the orbit are central angles in degrees, measured from the
 * terminal's zenith and positive toward the gateway. Satellites in one plane are evenly spaced; 22 to a plane
 * (about 16.4 deg apart) is the spacing publicly described for Starlink's first shell, and it is just closer
 * than the 16.9 deg window a terminal sees, so one satellite is always usable: the next one rises about 9 s
 * before the old one sets, and the terminal hands over every 260 s.
 */

export const R_E = 6371;
export const ALT = 550;
export const MU = 398600;
export const C_KM_S = 299792.458;
export const FIBER_SPEED = 0.67;
export const MASK_DEG = 25;
export const PER_PLANE = 22;

const RAD = Math.PI / 180;
const RS = R_E + ALT;

/** Footprint half-angle at the Earth's center for the elevation mask, in degrees (8.46). */
export const LAMBDA_C = Math.acos((R_E * Math.cos(MASK_DEG * RAD)) / RS) / RAD - MASK_DEG;
/** Orbital period in seconds (5,730). */
export const PERIOD = 2 * Math.PI * Math.sqrt(RS ** 3 / MU);
/** Angular rate of the satellites along the orbit, degrees per second. */
export const RATE = 360 / PERIOD;
/** Time above the mask on an overhead pass, seconds (about 270). */
export const PASS = ((2 * LAMBDA_C) / 360) * PERIOD;
/** Spacing between neighbors in the plane, degrees. */
export const SPACING = 360 / PER_PLANE;
/** Seconds between handovers: the next satellite reaches the serving one's place one spacing later (260). */
export const HANDOVER = SPACING / RATE;
/** One laser crosslink between neighbors: the chord of the shell, km. */
export const CROSSLINK_KM = 2 * RS * Math.sin((SPACING / 2) * RAD);

/** Ground distance along the surface for a central angle in degrees, km. */
export const groundKm = (deg: number) => R_E * deg * RAD;
/** Central angle for a ground distance, degrees. */
export const degOfKm = (km: number) => km / R_E / RAD;

/** Elevation, in degrees, of a satellite `gamma` degrees (central angle) away from a ground point. Negative below the horizon. */
export function elevationOf(gamma: number) {
  const g = Math.abs(gamma) * RAD;
  return Math.atan2(Math.cos(g) - R_E / RS, Math.sin(g)) / RAD;
}

/** Slant range, km, to a satellite seen at elevation `e` degrees (the lesson's formula). */
export function slantOf(e: number) {
  const s = Math.sin(e * RAD);
  const c = Math.cos(e * RAD);
  return Math.sqrt(RS * RS - R_E * R_E * c * c) - R_E * s;
}

/** One-way light time in milliseconds over `km` of vacuum. */
export const msOf = (km: number) => (km / C_KM_S) * 1000;

/** The two gateway positions on the board: the ground distance from the terminal, km. */
export const GATEWAYS = { near: 667, far: 2224 } as const;
export type GatewayKey = keyof typeof GATEWAYS;

export interface Route {
  /** Orbit angle of the satellite serving the terminal (-7.9 to +8.5 deg). */
  serving: number;
  /** Orbit angle of the satellite that sends the packet down to the gateway. */
  down: number;
  /** Crosslink hops between them (0 for a bent pipe); positive toward the gateway. */
  hops: number;
  elevation: number;
  slant: number;
  /** Elevation and slant range of the down satellite as seen from the gateway. */
  downElevation: number;
  downSlant: number;
  upMs: number;
  acrossMs: number;
  downMs: number;
  totalMs: number;
  /** Seconds until the serving satellite sinks to the mask and the terminal hands over. */
  handoverIn: number;
  /** The same ground distance by fiber with a route factor of 1.3, ms (for comparison). */
  fiberMs: number;
}

/** Wraps an angle into [lo, lo + SPACING). */
export const wrapPhase = (deg: number, lo: number) => lo + ((((deg - lo) % SPACING) + SPACING) % SPACING);

/**
 * The serving satellite for a constellation whose satellites sit at `phase + k * SPACING`: the most advanced one
 * still above the mask. Because the spacing is less than the 2 lambda_c window, its angle lies in
 * (LAMBDA_C - SPACING, LAMBDA_C].
 */
export const servingOf = (phase: number) => {
  const lo = LAMBDA_C - SPACING;
  const at = wrapPhase(phase, lo);
  return at === lo ? LAMBDA_C : at;
};

/**
 * The route a packet takes from the terminal (ground angle 0) to a gateway `gatewayKm` along the ground:
 * up to the serving satellite, along the fewest crosslinks to a satellite the gateway sees above the mask, then down.
 */
export function routeOf(serving: number, gatewayKm: number): Route {
  const phi = degOfKm(gatewayKm);
  let hops = 0;
  for (let k = 0; k <= 6; k++) {
    const ahead = serving + k * SPACING - phi;
    const behind = serving - k * SPACING - phi;
    if (Math.abs(ahead) <= LAMBDA_C + 1e-9) {
      hops = k;
      break;
    }
    if (k > 0 && Math.abs(behind) <= LAMBDA_C + 1e-9) {
      hops = -k;
      break;
    }
  }
  const down = serving + hops * SPACING;
  const elevation = elevationOf(serving);
  const slant = slantOf(elevation);
  const downElevation = elevationOf(down - phi);
  const downSlant = slantOf(downElevation);
  const upMs = msOf(slant);
  const acrossMs = msOf(Math.abs(hops) * CROSSLINK_KM);
  const downMs = msOf(downSlant);
  return {
    serving,
    down,
    hops,
    elevation,
    slant,
    downElevation,
    downSlant,
    upMs,
    acrossMs,
    downMs,
    totalMs: upMs + acrossMs + downMs,
    handoverIn: (LAMBDA_C - serving) / RATE,
    fiberMs: (1.3 * gatewayKm) / (FIBER_SPEED * C_KM_S) * 1000,
  };
}
