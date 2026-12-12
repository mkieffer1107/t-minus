/**
 * The truth behind the gimbal figure (propulsion/gimbal-mount): the two-axis gimbal, the actuator lengths
 * it implies, and the forces of a tilted thrust, with the numbers of the lesson "Throttling, Gimbaling and
 * Restarts" (the test rocket: a 30 kN engine on a gimbal limited to 8°, 3.0 m behind the center of mass).
 *
 * Geometry is in drawing units (z up, the gimbal center at the origin). One drawing unit stands for
 * MM_PER_UNIT millimeters of the real engine, so lengths on the drawing convert to the actuator strokes shown.
 */

export type Vec = [number, number, number];

/** Thrust at full throttle, N. */
export const THRUST = 30_000;
/** Distance from the gimbal to the center of mass, m. */
export const LEVER = 3.0;
/** The gimbal limit, degrees, in any direction. */
export const LIMIT = 8;
/** Millimeters of real engine per drawing unit. */
export const MM_PER_UNIT = 4;

const RAD = Math.PI / 180;

/**
 * The gimbal is a cross: its x arms turn in bearings on the thrust structure (angle `pitch` about x), and
 * its other pair of arms carries the engine (angle `yaw` about the cross's own y axis). A vector fixed in
 * the engine maps to the world as Rx(pitch) · Ry(yaw) · v.
 */
export function rotate(v: Vec, pitchDeg: number, yawDeg: number): Vec {
  const b = yawDeg * RAD;
  const a = pitchDeg * RAD;
  const x1 = v[0] * Math.cos(b) + v[2] * Math.sin(b);
  const y1 = v[1];
  const z1 = -v[0] * Math.sin(b) + v[2] * Math.cos(b);
  return [x1, y1 * Math.cos(a) - z1 * Math.sin(a), y1 * Math.sin(a) + z1 * Math.cos(a)];
}

/** Rotation of the cross alone (about x). */
export function rotateCross(v: Vec, pitchDeg: number): Vec {
  return rotate(v, pitchDeg, 0);
}

/** The engine's thrust axis (pointing out of the nozzle, down at rest). */
export const axisOf = (pitch: number, yaw: number) => rotate([0, 0, -1], pitch, yaw);

/** The angle between the thrust axis and the vehicle axis, degrees. */
export function deflectionOf(pitch: number, yaw: number) {
  const a = axisOf(pitch, yaw);
  return Math.acos(Math.min(1, Math.max(-1, -a[2]))) / RAD;
}

/** Keep a commanded pair of angles inside the 8° cone (and each inside ±8°). */
export function clampAngles(pitch: number, yaw: number): [number, number] {
  let p = Math.max(-LIMIT, Math.min(LIMIT, pitch));
  let y = Math.max(-LIMIT, Math.min(LIMIT, yaw));
  const d = deflectionOf(p, y);
  if (d > LIMIT) {
    // Scale both toward zero until the deflection is on the limit (it grows monotonically with the scale).
    let lo = 0;
    let hi = 1;
    for (let i = 0; i < 30; i++) {
      const mid = (lo + hi) / 2;
      if (deflectionOf(p * mid, y * mid) > LIMIT) hi = mid;
      else lo = mid;
    }
    p *= lo;
    y *= lo;
  }
  return [p, y];
}

/** Angles that put the nozzle exit (at `reach` units from the gimbal) at a horizontal offset (dx, dy). */
export function anglesForOffset(dx: number, dy: number, reach: number): [number, number] {
  // The exit sits at reach · axisOf(pitch, yaw) = reach · (−sin yaw, cos yaw · sin pitch, …).
  const sx = Math.max(-0.999, Math.min(0.999, -dx / reach));
  const yaw = Math.asin(sx) / RAD;
  const cy = Math.cos(yaw * RAD);
  const sy = Math.max(-0.999, Math.min(0.999, dy / (reach * cy)));
  const pitch = Math.asin(sy) / RAD;
  return clampAngles(pitch, yaw);
}

/** Where each actuator is pinned: the upper end on the thrust structure, the lower end on the engine. */
export interface ActuatorMount {
  /** World point of the upper pivot (fixed). */
  upper: Vec;
  /** Engine-frame point of the lower pivot (it moves with the engine). */
  lower: Vec;
}

export const lengthOf = (m: ActuatorMount, pitch: number, yaw: number) => {
  const low = rotate(m.lower, pitch, yaw);
  return Math.hypot(m.upper[0] - low[0], m.upper[1] - low[1], m.upper[2] - low[2]);
};

/** Stroke from the centered length, in drawing units (positive: extended). */
export const strokeOf = (m: ActuatorMount, pitch: number, yaw: number) => lengthOf(m, pitch, yaw) - lengthOf(m, 0, 0);

export interface Forces {
  /** Gimbal angle, degrees. */
  delta: number;
  /** Side force F sin δ, N. */
  side: number;
  /** Torque about the center of mass F l sin δ, N·m. */
  torque: number;
  /** Loss of axial thrust F (1 − cos δ), N. */
  loss: number;
}

export function forcesOf(pitch: number, yaw: number, thrust = THRUST, lever = LEVER): Forces {
  const delta = deflectionOf(pitch, yaw);
  const s = Math.sin(delta * RAD);
  return { delta, side: thrust * s, torque: thrust * s * lever, loss: thrust * (1 - Math.cos(delta * RAD)) };
}
