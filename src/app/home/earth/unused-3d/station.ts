// Not used: the 3D station and name that Home drew before the ink drawings (kept so the work is not lost; nothing imports this folder).
/**
 * The International Space Station with a Crew Dragon docked, built in code, in metres.
 *
 * Axes: x along the main truss (starboard +), y up (zenith, away from the Earth), z forward (the
 * direction of flight, toward Harmony and the Dragon). The proportions follow published dimensions:
 * truss about 109 m (segments S0 13.4 m, S1/P1 13.7 m, S3/S4 and P3/P4 13.7 m, S5/P5 3.4 m, S6/P6
 * ~14–18 m); solar wings 34 × 12 m, two blankets either side of a mast, on S4, S6, P4 and P6; modules
 * (length × diameter) Destiny 8.5 × 4.3, Harmony 7.2 × 4.4, Columbus 7 × 4.5, Kibo 11.2 × 4.4 with
 * its 4.2 m logistics module and outside platform, Unity 5.5 × 4.3, Tranquility 6.7 × 4.5 with the
 * Cupola, Quest, Leonardo, BEAM, Zarya 12.6 × 4.1, Zvezda 13.1 × 4.2, Rassvet, Poisk, Nauka;
 * Crew Dragon 8.1 m with its trunk, 4 m across.
 */
import { AXIS, Builder, chain, MAT, Rx, Ry, Rz, T, type V3 } from "./geometry";

const BLANKET: V3 = [0.86, 0.85, 0.81];
const BLANKET_RU: V3 = [0.82, 0.82, 0.79];
const SOYUZ: V3 = [0.5, 0.53, 0.45];
const METAL: V3 = [0.62, 0.63, 0.64];
const GREY: V3 = [0.42, 0.43, 0.45];
const DARK: V3 = [0.05, 0.05, 0.055];
const FOIL: V3 = [0.95, 0.72, 0.36];
const WHITE: V3 = [0.92, 0.92, 0.9];
const CELLS: V3 = [0.03, 0.04, 0.08];
const KAPTON: V3 = [0.7, 0.45, 0.14];

const TY = 5.4; // truss centre, above the line of modules
const TS = 4.4; // truss cross-section

/** One solar array wing in its own frame: rooted at the origin, reaching along +z, cells facing +y. */
function wing(b: Builder, span = 34, half = 5.4, gap = 1.2) {
  const z0 = 1.4;
  for (const side of [-1, 1]) {
    const x0 = side < 0 ? -gap / 2 - half : gap / 2;
    b.quad([x0, 0.02, z0], [half, 0, 0], [0, 0, span], CELLS, MAT.cells, [0.415, 0.08], [0, 1, 0]);
    b.quad([x0, -0.02, z0], [half, 0, 0], [0, 0, span], KAPTON, MAT.kapton, [0.415, 0], [0, -1, 0]);
  }
  // The mast: an open lattice between the blankets.
  b.box([0, 0, z0 + span / 2], [0.55, 0.55, span + 0.6], METAL, MAT.lattice, 0.7);
  // Blanket box at the root, tip bar at the end.
  b.box([0, 0, z0 - 0.55], [2 * half + gap + 0.4, 0.5, 1.0], BLANKET, MAT.paint);
  b.box([0, 0, z0 + span + 0.25], [2 * half + gap + 0.2, 0.25, 0.45], GREY, MAT.paint);
}

/** A pair of wings on a beta gimbal, one forward and one aft, turned by the joint (alpha) and each about its own length (beta). */
function wingPair(b: Builder, x: number, alpha: number, betaF: number, betaA: number) {
  b.with(chain(T(x, TY, 0), Rx(alpha)), () => {
    b.box([0, 0, 0], [3.2, 3.6, TS + 1.6], GREY, MAT.paint); // gimbal assemblies and electronics
    for (const [dir, beta] of [[1, betaF], [-1, betaA]] as const) {
      b.with(chain(dir > 0 ? Ry(0) : Ry(Math.PI), T(0, 0, TS / 2 + 0.8), Rz(beta)), () => {
        b.cyl(-0.2, 0.6, 0.9, METAL, MAT.metal, 20);
        wing(b);
      });
    }
  });
}

/** A heat-rejection radiator: eight white panels hinged into a shallow accordion, reaching along +z. */
function radiator(b: Builder, panels = 8, len = 2.9, width = 3.4) {
  for (let i = 0; i < panels; i++) {
    const y0 = i % 2 ? 0.12 : 0;
    const y1 = i % 2 ? 0 : 0.12;
    const o: V3 = [-width / 2, y0, i * len];
    const a: V3 = [width, 0, 0];
    const bb: V3 = [0, y1 - y0, len - 0.06];
    b.quad(o, a, bb, WHITE, MAT.radiator, [0.25, 0]);
    b.quad([o[0], o[1] - 0.04, o[2]], a, bb, WHITE, MAT.radiator, [0.25, 0]);
  }
  b.box([0, 0.06, -0.5], [width + 0.3, 0.5, 1.0], METAL, MAT.metal);
}

/** A pressurized module along local +z from z0 to z1, with rounded end cones. */
function module(b: Builder, z0: number, z1: number, r: number, col: V3 = BLANKET, cone = 0.45, rEnd = 0.72) {
  b.lathe(
    [
      [z0, r * rEnd],
      [z0 + cone * 0.5, r * 0.93],
      [z0 + cone, r],
      [z1 - cone, r],
      [z1 - cone * 0.5, r * 0.93],
      [z1, r * rEnd],
    ],
    col,
    MAT.blanket,
    40,
    [1.25, 1.55],
  );
  // Berthing rings.
  for (const z of [z0, z1]) b.lathe([[z - 0.08, r * rEnd + 0.06], [z + 0.08, r * rEnd + 0.06]], GREY, MAT.metal, 32, [0, 0], true);
}

/** Soyuz or Progress, along local +z from its docking probe. */
function soyuz(b: Builder, crewed: boolean) {
  const g = SOYUZ;
  b.cyl(0, 0.35, 0.4, METAL, MAT.metal, 16);
  if (crewed) {
    // Orbital module (a squashed sphere), descent module (a bell), service module.
    b.lathe([[0.35, 0.5], [0.6, 0.9], [1.1, 1.12], [1.7, 1.12], [2.3, 0.85], [2.6, 0.5]], g, MAT.blanket, 28, [0.6, 0.5]);
    b.lathe([[2.6, 0.7], [3.0, 1.0], [4.4, 1.15], [4.6, 1.1]], g, MAT.blanket, 28, [0.6, 0.5]);
  } else {
    b.lathe([[0.35, 0.6], [0.8, 1.13], [2.9, 1.13], [3.3, 0.9]], g, MAT.blanket, 28, [0.6, 0.5]);
    b.cyl(3.3, 4.6, 1.0, GREY, MAT.paint, 24);
  }
  b.lathe([[4.6, 1.1], [4.9, 1.36], [7.2, 1.36], [7.4, 1.1]], [0.42, 0.44, 0.38], MAT.blanket, 28, [0.6, 0.5]);
  // Two wings of four panels each.
  for (const s of [-1, 1]) {
    b.with(chain(T(s * 1.36, 0, 5.8), Rz(s < 0 ? Math.PI : 0), Ry(Math.PI / 2), Rz(0.5)), () => {
      for (let k = 0; k < 4; k++) {
        b.quad([-0.6, 0.02, 0.2 + k * 1.05], [1.2, 0, 0], [0, 0, 1.0], CELLS, MAT.cells, [0.2, 0.06], [0, 1, 0]);
        b.quad([-0.6, -0.02, 0.2 + k * 1.05], [1.2, 0, 0], [0, 0, 1.0], KAPTON, MAT.kapton, [0.2, 0], [0, -1, 0]);
      }
    });
  }
}

/**
 * Crew Dragon in its own frame: the docking face at z = 0, the capsule and then the trunk reaching
 * along +z. The nose cone is hinged open, standing up on the +y side.
 */
export function dragon(b: Builder) {
  // Docking system.
  b.cyl(0, 0.38, 0.72, METAL, MAT.metal, 32);
  b.lathe([[0.05, 0.82], [0.2, 0.82]], GREY, MAT.metal, 32);
  // The capsule: white, its sides curving out to the heat shield.
  b.lathe(
    [
      [0.38, 0.98],
      [0.55, 1.1],
      [1.0, 1.36],
      [1.6, 1.6],
      [2.3, 1.82],
      [2.95, 1.97],
      [3.22, 2.0],
    ],
    WHITE,
    MAT.gloss,
    56,
  );
  // The black rim of the heat shield, where capsule meets trunk.
  b.lathe([[3.22, 2.0], [3.34, 1.99], [3.42, 1.9]], DARK, MAT.dark, 56, [0, 0], false);
  // Trunk: half solar cells, half radiator, and its fins.
  // The seam between cells and radiator is turned to face the usual camera.
  b.lathe([[3.42, 1.85], [6.95, 1.85]], WHITE, MAT.trunk, 56, [2 * Math.PI * 1.85, 0], false, -Math.PI / 2 + 1.9);
  b.lathe([[6.9, 1.84], [6.91, 0.0]], [0.08, 0.08, 0.09], MAT.dark, 56, [0, 0], false);
  b.lathe([[6.95, 1.86], [7.05, 1.86]], GREY, MAT.metal, 56, [0, 0], false);
  for (let k = 0; k < 4; k++) {
    b.with(Rz(Math.PI / 4 + (k * Math.PI) / 2), () => {
      for (const off of [0.04, -0.04]) {
        b.quad([1.85, off, 5.35], [0.65, 0, 0.9], [0, 0, 0.65], WHITE, MAT.paint, [0, 0], [0, off > 0 ? 1 : -1, 0]);
        b.quad([1.85, off, 6.0], [0.65, 0, 0.25], [0, 0, 0.95], WHITE, MAT.paint, [0, 0], [0, off > 0 ? 1 : -1, 0]);
      }
    });
  }
  // Windows and the side hatch.
  for (const a of [0.55, 2.6, 3.7, 5.75]) {
    b.with(chain(Rz(a), T(1.4, 0, 1.1), Ry(0.42)), () => b.box([0, 0, 0], [0.04, 0.3, 0.3], DARK, MAT.dark));
  }
  b.with(chain(Rz(Math.PI), T(1.6, 0, 1.5), Ry(0.42)), () => b.box([0, 0, 0], [0.03, 1.0, 0.95], [0.84, 0.84, 0.82], MAT.gloss));
  // SuperDraco pods: four dark fairings low on the sides.
  for (let k = 0; k < 4; k++) {
    b.with(chain(Rz((k * Math.PI) / 2 + 0.3), T(1.86, 0, 2.55), Ry(0.32)), () => {
      b.box([0, 0, 0], [0.1, 0.55, 0.7], [0.55, 0.56, 0.57], MAT.gloss);
    });
  }
  // The nose cone, hinged open on the +y side of the docking face.
  b.with(chain(T(0, 0.98, 0.38), Rx(1.85), T(0, -0.98, 0), Ry(Math.PI)), () => {
    b.lathe([[0, 0.98], [0.2, 0.93], [0.45, 0.72], [0.66, 0.38], [0.74, 0.05]], WHITE, MAT.gloss, 40, [0, 0], false);
    b.lathe([[0.01, 0.96], [0.12, 0.9]], [0.2, 0.2, 0.21], MAT.paint, 40, [0, 0], false);
  });
}

/**
 * The station, its solar wings turned to face the Sun as the real ones are: `sun` is the direction to
 * the Sun in the station's own axes. The rotary joints take out its y–z part, each wing's own gimbal the rest.
 */
export function buildStation(sun: V3 = [0, 1, 0]): Float32Array {
  const b = new Builder();

  // ── The integrated truss ──
  const seg = (x0: number, x1: number, s = TS, inner: V3 = GREY) => {
    b.box([(x0 + x1) / 2, TY, 0], [x1 - x0 - 0.1, s, s], METAL, MAT.lattice, 2.75);
    b.box([(x0 + x1) / 2, TY, 0], [x1 - x0 - 0.6, s * 0.45, s * 0.5], inner, MAT.paint);
  };
  for (const s of [-1, 1]) {
    const x = (a: number, c: number): [number, number] => (s > 0 ? [a, c] : [-c, -a]);
    seg(...x(6.7, 19.0));
    seg(...x(19.0, 25.4));
    seg(...x(26.6, 33.6), TS * 0.9);
    seg(...x(33.6, 37.0), TS * 0.7);
    seg(...x(37.0, 54.4), TS * 0.8);
    // Solar alpha rotary joint.
    b.with(chain(T(s * 26.0, TY, 0), AXIS.x), () => b.lathe([[-0.6, 1.9], [0.6, 1.9]], METAL, MAT.metal, 40));
    // Payload carriers on the S3/P3 segment: grey decks with gold-wrapped boxes.
    for (const yy of [1, -1]) {
      b.box([s * 22.2, TY + yy * (TS / 2 + 0.45), 0], [4.2, 0.35, 3.6], GREY, MAT.paint);
      b.box([s * 21.4, TY + yy * (TS / 2 + 0.9), 0.6], [1.4, 0.8, 1.2], FOIL, MAT.foil);
      b.box([s * 23.1, TY + yy * (TS / 2 + 0.85), -0.7], [1.2, 0.7, 1.0], BLANKET, MAT.paint);
    }
  }
  seg(-6.7, 6.7, TS, FOIL);
  // S0's struts down to Destiny.
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) b.tube([sx * 1.2, 1.6, sz * 2.6], [sx * 1.8, TY - TS / 2, sz * 1.6], 0.14, METAL, MAT.metal, 10);

  // Four pairs of solar wings, on S4, S6, P4 and P6, each pair turned by its rotary joint.
  const alpha = Math.atan2(sun[2], sun[1]);
  const beta = Math.asin(Math.max(-1, Math.min(1, sun[0])));
  for (const x of [31.6, 48.4, -31.6, -48.4]) wingPair(b, x, alpha, -beta, beta);

  // Heat-rejection radiators on S1 and P1: three side by side, reaching aft and down.
  for (const s of [-1, 1]) {
    for (const x of [8.7, 12.6, 16.5]) {
      b.with(chain(T(s * x, TY - TS / 2 + 0.3, -TS / 2), Ry(Math.PI), Rx(-0.42)), () => radiator(b));
    }
  }

  // ── Pressurized modules, forward to aft ──
  b.with(AXIS.z, () => module(b, -4.25, 4.25, 2.15)); // Destiny
  b.with(AXIS.z, () => module(b, 4.25, 11.45, 2.2)); // Harmony
  b.with(chain(T(0, 0, 7.85), AXIS.x), () => module(b, 2.2, 9.2, 2.25)); // Columbus
  b.with(chain(T(0, 0, 7.85), AXIS["-x"]), () => module(b, 2.2, 13.4, 2.2)); // Kibo
  b.with(chain(T(-6.2, 0, 7.85), AXIS.y), () => module(b, 2.1, 6.3, 2.2)); // Kibo's logistics module
  // Kibo's outside platform, with payloads.
  b.box([-16.4, -0.3, 7.85], [5.6, 0.9, 5.0], GREY, MAT.paint);
  b.box([-15.2, 0.55, 6.6], [1.8, 0.9, 1.6], FOIL, MAT.foil);
  b.box([-17.6, 0.6, 8.9], [1.6, 1.0, 1.5], BLANKET, MAT.paint);
  b.box([-17.4, 0.5, 6.7], [1.2, 0.8, 1.2], [0.7, 0.7, 0.72], MAT.paint);
  // Pressurized mating adapter 2 and the docking adapter at Harmony's forward end.
  b.lathe([[11.45, 1.45], [11.85, 1.45], [12.9, 0.98], [13.3, 0.98]], [0.78, 0.78, 0.76], MAT.blanket, 36, [0.8, 0.6]);
  b.lathe([[13.3, 1.0], [13.75, 1.0]], METAL, MAT.metal, 36);
  // PMA-3 and its docking adapter on Harmony's zenith.
  b.with(chain(T(0, 0, 7.85), AXIS.y), () => {
    b.lathe([[2.2, 1.45], [2.55, 1.45], [3.5, 0.98], [3.85, 0.98]], [0.78, 0.78, 0.76], MAT.blanket, 36, [0.8, 0.6]);
    b.lathe([[3.85, 1.0], [4.25, 1.0]], METAL, MAT.metal, 36);
  });
  b.with(AXIS.z, () => module(b, -9.75, -4.25, 2.25)); // Unity
  b.box([0, 3.6, -7], [3.6, 2.6, 3.4], METAL, MAT.lattice, 1.3); // Z1 truss
  b.box([0, 3.6, -7], [2.4, 1.8, 2.4], GREY, MAT.paint);
  b.with(chain(T(0, 0, -7), AXIS.x), () => {
    module(b, 2.25, 5.0, 2.0); // Quest
    b.lathe([[5.0, 1.0], [7.4, 1.0]], BLANKET, MAT.blanket, 28, [1, 1]);
  });
  b.with(chain(T(0, 0, -7), AXIS["-x"]), () => module(b, 2.25, 8.95, 2.24)); // Tranquility
  // The Cupola on Tranquility's nadir port: six windows round one.
  b.with(chain(T(-5.6, 0, -7), AXIS["-y"]), () => {
    b.lathe([[2.2, 1.5], [2.75, 1.5]], BLANKET, MAT.paint, 6, [0, 0], false, Math.PI / 6);
    b.lathe([[2.75, 1.5], [3.35, 0.95]], DARK, MAT.dark, 6, [0, 0], false, Math.PI / 6);
    b.lathe([[3.35, 0.95], [3.45, 0.95]], BLANKET, MAT.paint, 6, [0, 0], false, Math.PI / 6);
    b.lathe([[3.45, 0.95], [3.46, 0.0]], DARK, MAT.dark, 24, [0, 0], false);
  });
  b.with(chain(T(-5.6, 0, -7), AXIS.z), () => module(b, 2.24, 8.84, 2.28)); // Leonardo
  b.with(chain(T(-5.6, 0, -7), AXIS["-z"]), () => b.lathe([[2.24, 1.0], [2.6, 1.55], [3.3, 1.62], [5.6, 1.62], [6.2, 1.2], [6.3, 0.6]], [0.86, 0.82, 0.72], MAT.blanket, 32, [0.5, 0.45])); // BEAM
  // PMA-1, then the Russian segment.
  b.lathe([[-9.75, 1.45], [-10.1, 1.45], [-11.0, 1.0], [-11.3, 1.0]], [0.78, 0.78, 0.76], MAT.blanket, 36, [0.8, 0.6]);
  b.lathe(
    [
      [-11.3, 1.0],
      [-11.9, 1.3],
      [-13.3, 1.45],
      [-14.2, 2.05],
      [-23.2, 2.05],
      [-23.9, 1.35],
    ],
    BLANKET_RU,
    MAT.blanket,
    40,
    [1.0, 1.3],
  ); // Zarya
  b.with(chain(T(0, 0, -12.6), AXIS["-y"]), () => {
    module(b, 1.3, 7.3, 1.17, BLANKET_RU); // Rassvet
    b.with(T(0, 0, 7.3), () => soyuz(b, true)); // a Soyuz on Rassvet
  });
  b.lathe(
    [
      [-23.9, 0.8],
      [-24.2, 1.2],
      [-25.0, 1.35],
      [-25.8, 1.2],
      [-26.1, 1.47],
      [-29.8, 1.47],
      [-30.6, 2.07],
      [-35.5, 2.07],
      [-36.5, 1.2],
      [-37.0, 1.0],
    ],
    BLANKET_RU,
    MAT.blanket,
    40,
    [1.0, 1.3],
  ); // Zvezda
  b.with(chain(T(0, 0, -25.0), AXIS.y), () => module(b, 1.25, 5.3, 1.27, BLANKET_RU)); // Poisk
  b.with(chain(T(0, 0, -25.0), AXIS["-y"]), () => {
    module(b, 1.25, 14.2, 2.1, BLANKET_RU); // Nauka
    b.lathe([[14.2, 0.8], [14.6, 1.4], [15.6, 1.68], [16.6, 1.4], [17.0, 0.8]], BLANKET_RU, MAT.blanket, 32, [0.8, 0.8]); // Prichal
  });
  // Zvezda's own solar wings.
  for (const s of [-1, 1]) {
    b.with(chain(T(s * 2.07, 0, -32.6), s > 0 ? AXIS.x : AXIS["-x"], Rz(0.55)), () => {
      b.cyl(0, 0.6, 0.18, METAL, MAT.metal, 10);
      for (let k = 0; k < 4; k++) {
        b.quad([-1.6, 0.02, 0.8 + k * 3.1], [3.2, 0, 0], [0, 0, 3.0], CELLS, MAT.cells, [0.3, 0.07], [0, 1, 0]);
        b.quad([-1.6, -0.02, 0.8 + k * 3.1], [3.2, 0, 0], [0, 0, 3.0], KAPTON, MAT.kapton, [0.3, 0], [0, -1, 0]);
      }
      b.box([0, 0, 7.0], [0.2, 0.2, 12.6], METAL, MAT.metal);
    });
  }
  b.with(T(0, 0, -37.0), () => b.with(AXIS["-z"], () => soyuz(b, false))); // a Progress at Zvezda's aft port

  // ── Canadarm2 on its mobile base, on the front face of the truss ──
  b.box([-3.2, TY, TS / 2 + 0.8], [3.4, 3.0, 1.4], GREY, MAT.paint);
  b.box([-3.2, TY + 0.4, TS / 2 + 1.6], [1.6, 1.2, 0.4], FOIL, MAT.foil);
  const shoulder: V3 = [-3.2, TY + 1.4, TS / 2 + 2.2];
  const elbow: V3 = [shoulder[0] - 3.4, shoulder[1] + 5.6, shoulder[2] + 3.0];
  const wrist: V3 = [elbow[0] - 6.0, elbow[1] - 1.6, elbow[2] + 3.4];
  b.tube([shoulder[0], shoulder[1] - 1.3, shoulder[2]], shoulder, 0.3, GREY, MAT.paint, 16);
  b.tube(shoulder, elbow, 0.18, WHITE, MAT.gloss, 18);
  b.tube([elbow[0] + 0.45, elbow[1], elbow[2]], [elbow[0] - 0.45, elbow[1], elbow[2]], 0.33, GREY, MAT.paint, 16);
  b.tube(elbow, wrist, 0.18, WHITE, MAT.gloss, 18);
  b.tube(wrist, [wrist[0] - 0.3, wrist[1] - 1.0, wrist[2] + 0.2], 0.3, GREY, MAT.paint, 16);
  b.tube([wrist[0] - 0.3, wrist[1] - 1.0, wrist[2] + 0.2], [wrist[0] - 0.4, wrist[1] - 2.2, wrist[2] + 0.3], 0.25, METAL, MAT.metal, 16);

  // ── Crew Dragon, docked at Harmony's forward end ──
  b.with(T(0, 0, 13.75), () => dragon(b));

  return new Float32Array(b.data);
}
