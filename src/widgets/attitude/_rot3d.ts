/**
 * A small 3-D rotation toolkit shared by the attitude figures. Not a widget.
 *
 * Conventions — the same ones the lessons state and keep:
 *   - right-handed axes; positive angles follow the right-hand rule;
 *   - an attitude is stored as a matrix R (or a quaternion q) whose columns are the
 *     body axes written in reference-frame components, so  v_ref = R · v_body ;
 *   - quaternions are Hamilton, scalar first: q = [w, x, y, z], v_ref = q ⊗ v_body ⊗ q* ;
 *   - a rotation about a *body* axis multiplies on the right, about a *reference* axis on the left.
 */

export type V3 = readonly [number, number, number];
/** Row-major 3×3 matrix. */
export type M3 = readonly [V3, V3, V3];
/** [w, x, y, z] */
export type Quat = readonly [number, number, number, number];

export const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
export const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
export const scale = (a: V3, s: number): V3 => [a[0] * s, a[1] * s, a[2] * s];
export const dot = (a: V3, b: V3): number => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const norm = (a: V3): number => Math.hypot(a[0], a[1], a[2]);
export const unit = (a: V3): V3 => {
  const n = norm(a);
  return n > 1e-12 ? scale(a, 1 / n) : [0, 0, 0];
};
/** Angle between two vectors, radians, in [0, π]. */
export const angleBetween = (a: V3, b: V3): number => Math.atan2(norm(cross(a, b)), dot(a, b));

export const IDENTITY: M3 = [
  [1, 0, 0],
  [0, 1, 0],
  [0, 0, 1],
];

/** Elementary rotations (active, right-handed). */
export function rotX(a: number): M3 {
  const c = Math.cos(a);
  const s = Math.sin(a);
  return [
    [1, 0, 0],
    [0, c, -s],
    [0, s, c],
  ];
}
export function rotY(a: number): M3 {
  const c = Math.cos(a);
  const s = Math.sin(a);
  return [
    [c, 0, s],
    [0, 1, 0],
    [-s, 0, c],
  ];
}
export function rotZ(a: number): M3 {
  const c = Math.cos(a);
  const s = Math.sin(a);
  return [
    [c, -s, 0],
    [s, c, 0],
    [0, 0, 1],
  ];
}
/** Rotation by `a` about coordinate axis 0 (x), 1 (y) or 2 (z). */
export const rotAxis = (k: 0 | 1 | 2, a: number): M3 => (k === 0 ? rotX(a) : k === 1 ? rotY(a) : rotZ(a));

export function mmul(a: M3, b: M3): M3 {
  const r = (i: 0 | 1 | 2): V3 => [
    a[i][0] * b[0][0] + a[i][1] * b[1][0] + a[i][2] * b[2][0],
    a[i][0] * b[0][1] + a[i][1] * b[1][1] + a[i][2] * b[2][1],
    a[i][0] * b[0][2] + a[i][1] * b[1][2] + a[i][2] * b[2][2],
  ];
  return [r(0), r(1), r(2)];
}
export const mv = (m: M3, v: V3): V3 => [dot(m[0], v), dot(m[1], v), dot(m[2], v)];
export const transpose = (m: M3): M3 => [
  [m[0][0], m[1][0], m[2][0]],
  [m[0][1], m[1][1], m[2][1]],
  [m[0][2], m[1][2], m[2][2]],
];
/** Column j of a matrix: body axis j in reference components. */
export const col = (m: M3, j: 0 | 1 | 2): V3 => [m[0][j], m[1][j], m[2][j]];

// ───────────────────────────── quaternions ─────────────────────────────

export const Q_IDENTITY: Quat = [1, 0, 0, 0];

/** q = [cos(θ/2), sin(θ/2)·n̂] */
export function quatFromAxisAngle(axis: V3, angle: number): Quat {
  const n = unit(axis);
  const s = Math.sin(angle / 2);
  return [Math.cos(angle / 2), n[0] * s, n[1] * s, n[2] * s];
}

/** Hamilton product a ⊗ b. */
export function qmul(a: Quat, b: Quat): Quat {
  return [
    a[0] * b[0] - a[1] * b[1] - a[2] * b[2] - a[3] * b[3],
    a[0] * b[1] + a[1] * b[0] + a[2] * b[3] - a[3] * b[2],
    a[0] * b[2] - a[1] * b[3] + a[2] * b[0] + a[3] * b[1],
    a[0] * b[3] + a[1] * b[2] - a[2] * b[1] + a[3] * b[0],
  ];
}
export const qconj = (q: Quat): Quat => [q[0], -q[1], -q[2], -q[3]];
export const qnorm = (q: Quat): number => Math.hypot(q[0], q[1], q[2], q[3]);
export function qnormalize(q: Quat): Quat {
  const n = qnorm(q);
  return n > 1e-12 ? [q[0] / n, q[1] / n, q[2] / n, q[3] / n] : Q_IDENTITY;
}

/** Rotation matrix of a unit quaternion (body → reference). */
export function quatToMat(q: Quat): M3 {
  const [w, x, y, z] = q;
  return [
    [1 - 2 * (y * y + z * z), 2 * (x * y - w * z), 2 * (x * z + w * y)],
    [2 * (x * y + w * z), 1 - 2 * (x * x + z * z), 2 * (y * z - w * x)],
    [2 * (x * z - w * y), 2 * (y * z + w * x), 1 - 2 * (x * x + y * y)],
  ];
}

/** q ⊗ (0, v) ⊗ q* */
export const qrotate = (q: Quat, v: V3): V3 => mv(quatToMat(q), v);

/** Yaw, pitch, roll (radians) of R = Rz(yaw)·Ry(pitch)·Rx(roll). */
export function eulerZYX(R: M3): { yaw: number; pitch: number; roll: number } {
  const pitch = -Math.asin(Math.max(-1, Math.min(1, R[2][0])));
  return { yaw: Math.atan2(R[1][0], R[0][0]), pitch, roll: Math.atan2(R[2][1], R[2][2]) };
}

// ───────────────────────────── rigid-body dynamics ─────────────────────────────

/** Torque-free Euler equations in principal axes: returns dω/dt (body frame). */
export function eulerRates(I: V3, w: V3, torque: V3 = [0, 0, 0]): V3 {
  return [
    ((I[1] - I[2]) * w[1] * w[2] + torque[0]) / I[0],
    ((I[2] - I[0]) * w[2] * w[0] + torque[1]) / I[1],
    ((I[0] - I[1]) * w[0] * w[1] + torque[2]) / I[2],
  ];
}

/** Quaternion kinematics q̇ = ½ q ⊗ (0, ω) with ω in body axes. */
export function quatRate(q: Quat, w: V3): Quat {
  const d = qmul(q, [0, w[0], w[1], w[2]]);
  return [0.5 * d[0], 0.5 * d[1], 0.5 * d[2], 0.5 * d[3]];
}

export interface RigidState {
  q: Quat;
  w: V3;
}

/** One RK4 step of attitude + body rates for a free rigid body with principal moments I. */
export function rigidStep(s: RigidState, I: V3, dt: number): RigidState {
  const f = (q: Quat, w: V3) => ({ dq: quatRate(q, w), dw: eulerRates(I, w) });
  const qa = (q: Quat, d: Quat, h: number): Quat => [q[0] + d[0] * h, q[1] + d[1] * h, q[2] + d[2] * h, q[3] + d[3] * h];
  const wa = (w: V3, d: V3, h: number): V3 => [w[0] + d[0] * h, w[1] + d[1] * h, w[2] + d[2] * h];
  const k1 = f(s.q, s.w);
  const k2 = f(qa(s.q, k1.dq, dt / 2), wa(s.w, k1.dw, dt / 2));
  const k3 = f(qa(s.q, k2.dq, dt / 2), wa(s.w, k2.dw, dt / 2));
  const k4 = f(qa(s.q, k3.dq, dt), wa(s.w, k3.dw, dt));
  const q: Quat = [0, 1, 2, 3].map((i) => s.q[i]! + (dt / 6) * (k1.dq[i]! + 2 * k2.dq[i]! + 2 * k3.dq[i]! + k4.dq[i]!)) as unknown as Quat;
  const w: V3 = [0, 1, 2].map((i) => s.w[i]! + (dt / 6) * (k1.dw[i]! + 2 * k2.dw[i]! + 2 * k3.dw[i]! + k4.dw[i]!)) as unknown as V3;
  return { q: qnormalize(q), w };
}

/** Fixed-decimal text with a real minus sign and no "−0.00". */
export function fx(x: number, digits = 2): string {
  if (!Number.isFinite(x)) return "—";
  const s = Math.abs(x).toFixed(digits);
  return x < 0 && Number(s) !== 0 ? `−${s}` : s;
}
