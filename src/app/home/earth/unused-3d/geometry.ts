// Not used: the 3D station and name that Home drew before the ink drawings (kept so the work is not lost; nothing imports this folder).
/**
 * A tiny mesh builder for the Home plate: boxes, quads, lathed solids and tubes under a transform
 * stack, in metres. Every vertex carries what the shaders need to draw surface detail without textures.
 *
 * Vertex layout (STRIDE floats): position 3, normal 3, colour 3, material 1, surface coordinates 2
 * (metres along the surface), aux 2 (per-material numbers: lattice bay and face height, panel pitch…).
 */

export const STRIDE = 14;

export type V3 = [number, number, number];
/** A 3×4 affine matrix, row-major: [r00 r01 r02 tx, r10 r11 r12 ty, r20 r21 r22 tz]. */
export type M34 = number[];

/** Materials, shared with the shaders. */
export const MAT = {
  paint: 0, // painted or plain surfaces
  cells: 1, // solar array front: cells under glass
  kapton: 2, // solar array back
  lattice: 3, // open truss: members only, the rest cut away
  blanket: 4, // white insulation over pressurized hulls, with panel seams
  foil: 5, // gold foil
  radiator: 6, // white radiator panels
  gloss: 7, // white paint, smooth (Dragon, the arm)
  dark: 8, // black: heat shield, windows, glass
  trunk: 9, // Dragon's trunk: half solar cells, half radiator
  metal: 10, // bare metal
  letter: 11, // the name's letters
} as const;

export const I: M34 = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0];

export function mul(a: M34, b: M34): M34 {
  const r: M34 = new Array(12).fill(0);
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 4; j++) {
      let s = 0;
      for (let k = 0; k < 3; k++) s += a[i * 4 + k]! * b[k * 4 + j]!;
      r[i * 4 + j] = s + (j === 3 ? a[i * 4 + 3]! : 0);
    }
  }
  return r;
}
export const T = (x: number, y: number, z: number): M34 => [1, 0, 0, x, 0, 1, 0, y, 0, 0, 1, z];
export function Rx(a: number): M34 {
  const c = Math.cos(a), s = Math.sin(a);
  return [1, 0, 0, 0, 0, c, -s, 0, 0, s, c, 0];
}
export function Ry(a: number): M34 {
  const c = Math.cos(a), s = Math.sin(a);
  return [c, 0, s, 0, 0, 1, 0, 0, -s, 0, c, 0];
}
export function Rz(a: number): M34 {
  const c = Math.cos(a), s = Math.sin(a);
  return [c, -s, 0, 0, s, c, 0, 0, 0, 0, 1, 0];
}
/** Several transforms, applied right to left. */
export const chain = (...ms: M34[]): M34 => ms.reduce((a, b) => mul(a, b), I);

/** Local +z → +x, +y, −x, −y or −z. */
export const AXIS = {
  x: Ry(Math.PI / 2),
  y: Rx(-Math.PI / 2),
  z: I,
  "-x": Ry(-Math.PI / 2),
  "-y": Rx(Math.PI / 2),
  "-z": Ry(Math.PI),
};

export const norm = (v: V3): V3 => {
  const l = Math.hypot(v[0], v[1], v[2]) || 1;
  return [v[0] / l, v[1] / l, v[2] / l];
};
export const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

/** A rotation and translation that carry local +z onto the segment from p to q. */
export function toward(p: V3, q: V3): M34 {
  const z = norm([q[0] - p[0], q[1] - p[1], q[2] - p[2]]);
  const ref: V3 = Math.abs(z[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0];
  const x = norm(cross(ref, z));
  const y = cross(z, x);
  return [x[0], y[0], z[0], p[0], x[1], y[1], z[1], p[1], x[2], y[2], z[2], p[2]];
}

export class Builder {
  data: number[] = [];
  private m: M34 = I;

  with(m: M34, fn: () => void) {
    const prev = this.m;
    this.m = mul(prev, m);
    fn();
    this.m = prev;
  }

  vert(p: V3, n: V3, c: V3, mat: number, u: number, v: number, a0 = 0, a1 = 0) {
    const m = this.m;
    const P: V3 = [
      m[0]! * p[0] + m[1]! * p[1] + m[2]! * p[2] + m[3]!,
      m[4]! * p[0] + m[5]! * p[1] + m[6]! * p[2] + m[7]!,
      m[8]! * p[0] + m[9]! * p[1] + m[10]! * p[2] + m[11]!,
    ];
    const N = norm([m[0]! * n[0] + m[1]! * n[1] + m[2]! * n[2], m[4]! * n[0] + m[5]! * n[1] + m[6]! * n[2], m[8]! * n[0] + m[9]! * n[1] + m[10]! * n[2]]);
    this.data.push(P[0], P[1], P[2], N[0], N[1], N[2], c[0], c[1], c[2], mat, u, v, a0, a1);
  }

  /** A quad from corner o along a and b; surface coordinates in metres. */
  quad(o: V3, a: V3, b: V3, c: V3, mat: number, aux: [number, number] = [0, 0], n?: V3) {
    const la = Math.hypot(...a);
    const lb = Math.hypot(...b);
    const nn = n ?? norm(cross(a, b));
    const p = (s: number, t: number): V3 => [o[0] + a[0] * s + b[0] * t, o[1] + a[1] * s + b[1] * t, o[2] + a[2] * s + b[2] * t];
    for (const [s, t] of [[0, 0], [1, 0], [1, 1], [0, 0], [1, 1], [0, 1]] as const) this.vert(p(s, t), nn, c, mat, s * la, t * lb, aux[0], aux[1]);
  }

  /** A box centred at c with size s. For the lattice, aux is (bay length, face height) per face. */
  box(c: V3, s: V3, col: V3, mat: number = MAT.paint, bay = 0) {
    const [x, y, z] = c;
    const [hx, hy, hz] = [s[0] / 2, s[1] / 2, s[2] / 2];
    const q = (o: V3, a: V3, b: V3) => this.quad(o, a, b, col, mat, [bay, Math.hypot(...b)]);
    // Faces are oriented so that "a" runs along the box's longest edge where it matters (the truss runs along x).
    q([x - hx, y - hy, z + hz], [s[0], 0, 0], [0, s[1], 0]); // +z
    q([x + hx, y - hy, z - hz], [-s[0], 0, 0], [0, s[1], 0]); // −z
    q([x - hx, y + hy, z + hz], [s[0], 0, 0], [0, 0, -s[2]]); // +y
    q([x - hx, y - hy, z - hz], [s[0], 0, 0], [0, 0, s[2]]); // −y
    q([x + hx, y - hy, z + hz], [0, 0, -s[2]], [0, s[1], 0]); // +x
    q([x - hx, y - hy, z - hz], [0, 0, s[2]], [0, s[1], 0]); // −x
  }

  /**
   * A solid of revolution about local z: profile is [z, r] pairs from one end to the other.
   * Smooth normals along the profile, except at sharp corners; flat end caps where r > 0.
   */
  lathe(profile: [number, number][], col: V3, mat: number = MAT.blanket, seg = 40, aux: [number, number] = [0, 0], caps = true, phase = 0) {
    const n = profile.length;
    const rmax = Math.max(...profile.map((p) => p[1]));
    const circ = 2 * Math.PI * rmax;
    // Arc length along the profile, for the v coordinate.
    const len = [0];
    for (let i = 1; i < n; i++) len.push(len[i - 1]! + Math.hypot(profile[i]![0] - profile[i - 1]![0], profile[i]![1] - profile[i - 1]![1]));
    const segNormal = (i: number): [number, number] => {
      const dz = profile[i + 1]![0] - profile[i]![0];
      const dr = profile[i + 1]![1] - profile[i]![1];
      const l = Math.hypot(dz, dr) || 1;
      return [-dr / l, dz / l]; // (nz, nr)
    };
    for (let i = 0; i < n - 1; i++) {
      const sn = segNormal(i);
      // Smooth with neighbours when the bend is gentle.
      const end = (j: number, side: -1 | 1): [number, number] => {
        const k = i + (side < 0 ? -1 : 1);
        if (k < 0 || k > n - 2) return sn;
        const on = segNormal(k);
        if (sn[0] * on[0] + sn[1] * on[1] < 0.9) return sn;
        const a = [sn[0] + on[0], sn[1] + on[1]];
        const l = Math.hypot(a[0]!, a[1]!);
        void j;
        return [a[0]! / l, a[1]! / l];
      };
      const n0 = end(i, -1);
      const n1 = end(i + 1, 1);
      for (let s = 0; s < seg; s++) {
        const a0 = phase + (s / seg) * Math.PI * 2;
        const a1 = phase + ((s + 1) / seg) * Math.PI * 2;
        const pt = (k: number, a: number): V3 => [Math.cos(a) * profile[k]![1], Math.sin(a) * profile[k]![1], profile[k]![0]];
        const nm = (nn: [number, number], a: number): V3 => [Math.cos(a) * nn[1], Math.sin(a) * nn[1], nn[0]];
        const u0 = (s / seg) * circ;
        const u1 = ((s + 1) / seg) * circ;
        const tri: [number, number, [number, number], number, number][] = [
          [i, a0, n0, u0, len[i]!],
          [i, a1, n0, u1, len[i]!],
          [i + 1, a1, n1, u1, len[i + 1]!],
          [i, a0, n0, u0, len[i]!],
          [i + 1, a1, n1, u1, len[i + 1]!],
          [i + 1, a0, n1, u0, len[i + 1]!],
        ];
        for (const [k, a, nn, u, v] of tri) this.vert(pt(k, a), nm(nn, a), col, mat, u, v, aux[0], aux[1]);
      }
    }
    if (!caps) return;
    for (const [k, sgn] of [[0, -1], [n - 1, 1]] as const) {
      const [z, r] = profile[k]!;
      if (r <= 0) continue;
      for (let s = 0; s < seg; s++) {
        const a0 = phase + (s / seg) * Math.PI * 2;
        const a1 = phase + ((s + 1) / seg) * Math.PI * 2;
        const ps: V3[] = sgn > 0 ? [[0, 0, z], [Math.cos(a0) * r, Math.sin(a0) * r, z], [Math.cos(a1) * r, Math.sin(a1) * r, z]] : [[0, 0, z], [Math.cos(a1) * r, Math.sin(a1) * r, z], [Math.cos(a0) * r, Math.sin(a0) * r, z]];
        for (const p of ps) this.vert(p, [0, 0, sgn], col, mat === MAT.blanket ? MAT.paint : mat, p[0], p[1], aux[0], aux[1]);
      }
    }
  }

  /** A plain cylinder along local z from z0 to z1. */
  cyl(z0: number, z1: number, r: number, col: V3, mat: number = MAT.blanket, seg = 40, aux: [number, number] = [0, 0]) {
    this.lathe([[z0, r], [z1, r]], col, mat, seg, aux);
  }

  /** A round tube from p to q. */
  tube(p: V3, q: V3, r: number, col: V3, mat: number = MAT.paint, seg = 16) {
    const l = Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]);
    this.with(toward(p, q), () => this.cyl(0, l, r, col, mat, seg));
  }
}
