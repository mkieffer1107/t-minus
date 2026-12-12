// Not used: the 3D station and name that Home drew before the ink drawings (kept so the work is not lost; nothing imports this folder).
/**
 * The Home picture: the Earth from low orbit filling the window, the International Space Station with a
 * Crew Dragon in the foreground, and the name in solid letters flying with it. Raw WebGL 2, loaded as
 * its own chunk after Home has painted.
 *
 * The Earth is ray-traced in one full-frame pass each frame (drawn from an embedded outline until a real
 * photograph of yesterday arrives). The station and the name never move in the frame and the Sun never
 * moves relative to them, so they are rendered once, for each window shape: a shadow map from the Sun,
 * then sixteen jittered passes averaged into a texture, laid over the Earth each frame. Frames are drawn
 * only while the picture is on screen, the tab is visible and something moves.
 */
import { Builder, STRIDE, type V3 } from "./geometry";
import { loadEarthImage } from "../imagery";
import { decodeLandMask, MASK_H, MASK_W } from "../landmask";
import { buildLetters, wordWidth } from "./letters";
import { ACCUM_FS, COMPOSITE_FS, EARTH_FS, OBJ_FS, OBJ_VS, QUAD_VS, SHADOW_FS, SHADOW_VS } from "./shaders-3d";
import { buildStation } from "./station";

export type ImageryState = { kind: "drawn" } | { kind: "loading" } | { kind: "photo"; day: string } | { kind: "failed" };

export interface EarthOptions {
  /** The element that takes the pointer and the arrow keys. */
  target: HTMLElement;
  reduced: boolean;
  /** Fetch the day's photograph (off when the reader has asked to save data). */
  imagery: boolean;
  /** Draw the name in the scene. */
  name: boolean;
  /** Development only: override parts of the composition. */
  pose?: Partial<Pose>;
  onImagery?: (s: ImageryState) => void;
  onLost?: () => void;
}

export interface EarthScene {
  setTurning(on: boolean): void;
  setReduced(on: boolean): void;
  dispose(): void;
}

const DEG = Math.PI / 180;
const SPIN = 0.32 * DEG; // the slow turn, radians of longitude a second
const MAX_LAT = 72 * DEG;
const MAX_PIXELS = 2_600_000; // the canvas is drawn at most this many pixels and scaled up beyond
const PASSES = 16; // jittered passes averaged for the station and the name
// The Sun, in view space: from the upper left, a little in front of the camera, so that parts shade one another.
const SUN_VIEW = norm([-0.7, 0.55, 0.45]);

/** Where things sit in the frame, for one window shape. Angles in degrees; positions as fractions of the half-frame. */
export interface Pose {
  fovy: number;
  alt: number;
  pitch: number;
  roll: number;
  /** Station: centre (x, y in −1…1 of the frame), distance (m), and its attitude. */
  st: { x: number; y: number; d: number; yaw: number; pitch: number; roll: number };
  /** Name: centre, distance (m), width as a fraction of the frame width, arc in cap heights, attitude. */
  nm: { x: number; y: number; d: number; w: number; arc: number; mode: "arch" | "ring"; yaw: number; pitch: number; roll: number };
  /** Development only: put this point of the station (its own metres) at the centre of the frame, st.d away. */
  focus?: V3;
}

/** The shot for a window of this shape (width / height). */
export function composeFor(aspect: number): Pose {
  if (aspect >= 1.15) {
    return {
      fovy: 40,
      alt: 0.2,
      pitch: 44,
      roll: -5,
      st: { x: 0.32, y: -0.24, d: 118, yaw: -60, pitch: 24, roll: 4 },
      nm: { x: aspect < 1.5 ? -0.48 : -0.44, y: 0.58, d: 170, w: aspect < 1.5 ? 0.33 : 0.38, arc: 14, mode: "arch", yaw: 10, pitch: 4, roll: 3 },
    };
  }
  return {
    fovy: 58,
    alt: 0.2,
    pitch: 46,
    roll: -4,
    st: { x: 0.12, y: -0.3, d: 165, yaw: -60, pitch: 24, roll: 4 },
    nm: { x: 0.0, y: 0.6, d: 200, w: 0.8, arc: 14, mode: "arch", yaw: 6, pitch: 4, roll: 0 },
  };
}

type M4 = Float32Array<ArrayBuffer>;
function norm(v: V3): V3 {
  const l = Math.hypot(v[0], v[1], v[2]);
  return [v[0] / l, v[1] / l, v[2] / l];
}
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

/** Column-major 4×4 helpers. */
function m4mul(a: M4, b: M4): M4 {
  const r = new Float32Array(16);
  for (let c = 0; c < 4; c++) for (let row = 0; row < 4; row++) {
    let s = 0;
    for (let k = 0; k < 4; k++) s += a[k * 4 + row]! * b[c * 4 + k]!;
    r[c * 4 + row] = s;
  }
  return r;
}
function m4rot(axis: 0 | 1 | 2, a: number): M4 {
  const c = Math.cos(a), s = Math.sin(a);
  const m = new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]);
  const [i, j] = axis === 0 ? [1, 2] : axis === 1 ? [2, 0] : [0, 1];
  m[i * 4 + i] = c;
  m[j * 4 + j] = c;
  m[i * 4 + j] = s;
  m[j * 4 + i] = -s;
  return m;
}
const m4t = (x: number, y: number, z: number): M4 => new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1]);
const m4s = (k: number): M4 => new Float32Array([k, 0, 0, 0, 0, k, 0, 0, 0, 0, k, 0, 0, 0, 0, 1]);
function perspective(fovy: number, aspect: number, near: number, far: number): M4 {
  const f = 1 / Math.tan(fovy / 2);
  return new Float32Array([f / aspect, 0, 0, 0, 0, f, 0, 0, 0, 0, (far + near) / (near - far), -1, 0, 0, (2 * far * near) / (near - far), 0]);
}
const apply = (m: M4, p: V3): V3 => [
  m[0]! * p[0] + m[4]! * p[1] + m[8]! * p[2] + m[12]!,
  m[1]! * p[0] + m[5]! * p[1] + m[9]! * p[2] + m[13]!,
  m[2]! * p[0] + m[6]! * p[1] + m[10]! * p[2] + m[14]!,
];

function compile(gl: WebGL2RenderingContext, vs: string, fs: string): WebGLProgram {
  const prog = gl.createProgram()!;
  for (const [type, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]] as const) {
    const sh = gl.createShader(type)!;
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(sh) ?? "shader");
    gl.attachShader(prog, sh);
    gl.deleteShader(sh);
  }
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog) ?? "link");
  return prog;
}

/** Longitude where the Sun is overhead now, so the picture opens on the day side. */
function noonLongitude(now = new Date()): number {
  const h = now.getUTCHours() + now.getUTCMinutes() / 60;
  let lon = (12 - h) * 15;
  if (lon > 180) lon -= 360;
  return lon * DEG;
}

/** Halton (2, 3): well-spread sub-pixel offsets for the averaged passes. */
function halton(i: number, base: number): number {
  let f = 1, r = 0;
  while (i > 0) {
    f /= base;
    r += f * (i % base);
    i = Math.floor(i / base);
  }
  return r;
}

export function createEarthScene(canvas: HTMLCanvasElement, opts: EarthOptions): EarthScene | null {
  const gl = canvas.getContext("webgl2", { antialias: false, alpha: false, depth: false, powerPreference: "default", preserveDrawingBuffer: false });
  if (!gl) return null;
  const hdr = !!gl.getExtension("EXT_color_buffer_float");

  let progs: { earth: WebGLProgram; obj: WebGLProgram; shadow: WebGLProgram; accum: WebGLProgram; comp: WebGLProgram };
  try {
    progs = {
      earth: compile(gl, QUAD_VS, EARTH_FS),
      obj: compile(gl, OBJ_VS, OBJ_FS),
      shadow: compile(gl, SHADOW_VS, SHADOW_FS),
      accum: compile(gl, QUAD_VS, ACCUM_FS),
      comp: compile(gl, QUAD_VS, COMPOSITE_FS),
    };
  } catch (e) {
    console.warn("Earth picture:", e);
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return null;
  }

  // ── geometry ──
  const quadBuf = gl.createBuffer()!;
  gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const quadVao = (prog: WebGLProgram) => {
    const vao = gl.createVertexArray()!;
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
    const loc = gl.getAttribLocation(prog, "aPos");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    return vao;
  };
  const quads = [quadVao(progs.earth), quadVao(progs.accum), quadVao(progs.comp)];

  // The station keeps one attitude at every window shape, so the Sun is fixed in its axes.
  const att0 = composeFor(1.6).st;
  const sunStation = ((): V3 => {
    const r = m4mul(m4rot(0, att0.pitch * DEG), m4mul(m4rot(1, att0.yaw * DEG), m4rot(2, att0.roll * DEG)));
    // Transpose of the rotation, applied to the Sun's view direction.
    const v = SUN_VIEW;
    return [r[0]! * v[0] + r[1]! * v[1] + r[2]! * v[2], r[4]! * v[0] + r[5]! * v[1] + r[6]! * v[2], r[8]! * v[0] + r[9]! * v[1] + r[10]! * v[2]];
  })();
  const station = buildStation(sunStation);
  const stationCount = station.length / STRIDE;
  let letterCount = 0;
  let mesh = station;
  let meshKey = "";
  const meshBuf = gl.createBuffer()!;
  /** The station and, after it, the name for this arrangement, in one buffer. */
  function setMesh(arc: number, mode: "arch" | "ring") {
    const key = `${arc}/${mode}`;
    if (key === meshKey) return;
    meshKey = key;
    let letters = new Float32Array(0);
    if (opts.name) {
      const lb = new Builder();
      buildLetters(lb, { height: 1, depth: 0.2, arc, mode, tracking: 0.06 });
      letters = new Float32Array(lb.data);
    }
    mesh = new Float32Array(station.length + letters.length);
    mesh.set(station);
    mesh.set(letters, station.length);
    letterCount = letters.length / STRIDE;
    gl!.bindBuffer(gl!.ARRAY_BUFFER, meshBuf);
    gl!.bufferData(gl!.ARRAY_BUFFER, mesh, gl!.STATIC_DRAW);
  }
  setMesh(composeFor(1.6).nm.arc, composeFor(1.6).nm.mode);
  const meshVao = (prog: WebGLProgram) => {
    const vao = gl.createVertexArray()!;
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, meshBuf);
    const attrs: [string, number, number][] = [["aPos", 3, 0], ["aNor", 3, 3], ["aCol", 3, 6], ["aMat", 1, 9], ["aUv", 2, 10], ["aAux", 2, 12]];
    for (const [name, size, off] of attrs) {
      const loc = gl.getAttribLocation(prog, name);
      if (loc < 0) continue;
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, size, gl.FLOAT, false, STRIDE * 4, off * 4);
    }
    return vao;
  };
  const objVao = meshVao(progs.obj);
  const shadowVao = meshVao(progs.shadow);
  gl.bindVertexArray(null);

  // ── textures ──
  const maskTex = gl.createTexture()!;
  gl.activeTexture(gl.TEXTURE1);
  gl.bindTexture(gl.TEXTURE_2D, maskTex);
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RG8, MASK_W, MASK_H, 0, gl.RG, gl.UNSIGNED_BYTE, decodeLandMask());
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

  const imgTex = gl.createTexture()!;
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, imgTex);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([0, 0, 0, 255]));
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

  // Shadow map, the single-pass target and the running sum.
  const maxTex = gl.getParameter(gl.MAX_TEXTURE_SIZE) as number;
  const SHADOW = Math.min(4096, maxTex);
  const shadowTex = gl.createTexture()!;
  gl.activeTexture(gl.TEXTURE2);
  gl.bindTexture(gl.TEXTURE_2D, shadowTex);
  gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT24, SHADOW, SHADOW);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  const shadowFb = gl.createFramebuffer()!;
  gl.bindFramebuffer(gl.FRAMEBUFFER, shadowFb);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, shadowTex, 0);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);

  let passTex: WebGLTexture | null = null, sumTex: WebGLTexture | null = null, depthRb: WebGLRenderbuffer | null = null;
  let passFb: WebGLFramebuffer | null = null, sumFb: WebGLFramebuffer | null = null;
  let targetW = 0, targetH = 0;
  function makeTargets(w: number, h: number) {
    if (w === targetW && h === targetH) return;
    for (const t of [passTex, sumTex]) if (t) gl!.deleteTexture(t);
    if (depthRb) gl!.deleteRenderbuffer(depthRb);
    for (const f of [passFb, sumFb]) if (f) gl!.deleteFramebuffer(f);
    targetW = w;
    targetH = h;
    const tex = () => {
      const t = gl!.createTexture()!;
      gl!.activeTexture(gl!.TEXTURE3);
      gl!.bindTexture(gl!.TEXTURE_2D, t);
      gl!.texStorage2D(gl!.TEXTURE_2D, 1, hdr ? gl!.RGBA16F : gl!.RGBA8, w, h);
      gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_MIN_FILTER, gl!.NEAREST);
      gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_MAG_FILTER, gl!.NEAREST);
      gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_WRAP_S, gl!.CLAMP_TO_EDGE);
      gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_WRAP_T, gl!.CLAMP_TO_EDGE);
      return t;
    };
    passTex = tex();
    sumTex = hdr ? tex() : null;
    depthRb = gl!.createRenderbuffer()!;
    gl!.bindRenderbuffer(gl!.RENDERBUFFER, depthRb);
    gl!.renderbufferStorage(gl!.RENDERBUFFER, gl!.DEPTH_COMPONENT24, w, h);
    passFb = gl!.createFramebuffer()!;
    gl!.bindFramebuffer(gl!.FRAMEBUFFER, passFb);
    gl!.framebufferTexture2D(gl!.FRAMEBUFFER, gl!.COLOR_ATTACHMENT0, gl!.TEXTURE_2D, passTex, 0);
    gl!.framebufferRenderbuffer(gl!.FRAMEBUFFER, gl!.DEPTH_ATTACHMENT, gl!.RENDERBUFFER, depthRb);
    if (sumTex) {
      sumFb = gl!.createFramebuffer()!;
      gl!.bindFramebuffer(gl!.FRAMEBUFFER, sumFb);
      gl!.framebufferTexture2D(gl!.FRAMEBUFFER, gl!.COLOR_ATTACHMENT0, gl!.TEXTURE_2D, sumTex, 0);
    }
    gl!.bindFramebuffer(gl!.FRAMEBUFFER, null);
  }

  const U = (p: WebGLProgram, names: string[]) => Object.fromEntries(names.map((n) => [n, gl.getUniformLocation(p, n)]));
  const ue = U(progs.earth, ["uRes", "uTan", "uCam", "uAlt", "uEnu", "uSun", "uImg", "uMask", "uMix"]);
  const uo = U(progs.obj, ["uMV", "uP", "uJitter", "uSunV", "uEarthV", "uLight", "uShadow", "uTexel", "uLdr"]);
  const us = U(progs.shadow, ["uLightMV"]);
  const ua = U(progs.accum, ["uPass"]);
  const uc = U(progs.comp, ["uSum", "uCount", "uLdr"]);

  // ── the shot ──
  let pose: Pose = composeFor(1.6);
  let camMat = new Float32Array(9);
  let sunWorld: V3 = [0, 0, 1];
  let earthView: V3 = [0, -1, 0];
  let stationMV = new Float32Array(16);
  let letterMV = new Float32Array(16);
  let proj = new Float32Array(16);
  let lightMat = new Float32Array(16); // view → shadow map clip
  let texel = 0.05;
  let passes = 0; // passes summed so far for this shot
  let shadowReady = false;

  function setShot(aspect: number) {
    const base = composeFor(aspect);
    const o = opts.pose ?? {};
    pose = { ...base, ...o, st: { ...base.st, ...(o.st ?? {}) }, nm: { ...base.nm, ...(o.nm ?? {}) } };
    const pitch = pose.pitch * DEG, roll = pose.roll * DEG;
    // World: Earth's centre at the origin, radius 1; at the point beneath the camera x is east, y north, z up.
    const fwd0: V3 = [0, Math.cos(pitch), -Math.sin(pitch)];
    const up0: V3 = [0, Math.sin(pitch), Math.cos(pitch)];
    const right0: V3 = [1, 0, 0];
    const cr = Math.cos(roll), sr = Math.sin(roll);
    const right: V3 = [right0[0] * cr + up0[0] * sr, right0[1] * cr + up0[1] * sr, right0[2] * cr + up0[2] * sr];
    const up: V3 = [up0[0] * cr - right0[0] * sr, up0[1] * cr - right0[1] * sr, up0[2] * cr - right0[2] * sr];
    const back: V3 = [-fwd0[0], -fwd0[1], -fwd0[2]];
    camMat = new Float32Array([...right, ...up, ...back]);
    const toWorld = (v: V3): V3 => [
      right[0] * v[0] + up[0] * v[1] + back[0] * v[2],
      right[1] * v[0] + up[1] * v[1] + back[1] * v[2],
      right[2] * v[0] + up[2] * v[1] + back[2] * v[2],
    ];
    sunWorld = norm(toWorld(SUN_VIEW));
    earthView = [dot([0, 0, -1], right), dot([0, 0, -1], up), dot([0, 0, -1], back)];

    const fovy = pose.fovy * DEG;
    const tanY = Math.tan(fovy / 2);
    const tanX = tanY * aspect;
    proj = perspective(fovy, aspect, 2, 4000);
    const place = (x: number, y: number, d: number) => m4t(x * d * tanX, y * d * tanY, -d);
    const attitude = (yaw: number, p: number, r: number) => m4mul(m4rot(0, p * DEG), m4mul(m4rot(1, yaw * DEG), m4rot(2, r * DEG)));
    const st = pose.st;
    stationMV = m4mul(place(st.x, st.y, st.d), attitude(st.yaw, st.pitch, st.roll));
    if (pose.focus) {
      const f = apply(attitude(st.yaw, st.pitch, st.roll), pose.focus);
      stationMV = m4mul(m4t(-f[0], -f[1], -st.d - f[2]), attitude(st.yaw, st.pitch, st.roll));
    }
    const nm = pose.nm;
    setMesh(nm.arc, nm.mode);
    // The word's width is a share of the frame's width, but its letters never taller than a share of its height.
    const capH = Math.min((nm.w * 2 * nm.d * tanX) / wordWidth(0.06), 0.15 * 2 * nm.d * tanY);
    letterMV = m4mul(place(nm.x, nm.y, nm.d), m4mul(attitude(nm.yaw, nm.pitch, nm.roll), m4s(capH)));

    // Shadow map: an orthographic view from the Sun around everything drawn.
    const lz = SUN_VIEW;
    const lx = norm(cross([0, 1, 0], lz));
    const ly = cross(lz, lx);
    const lo = [Infinity, Infinity, Infinity], hi = [-Infinity, -Infinity, -Infinity];
    const scan = (mv: M4, from: number, count: number) => {
      for (let i = from; i < from + count; i += 7) {
        const p = apply(mv, [mesh[i * STRIDE]!, mesh[i * STRIDE + 1]!, mesh[i * STRIDE + 2]!]);
        const q = [dot(p, lx), dot(p, ly), dot(p, lz)];
        for (let k = 0; k < 3; k++) {
          lo[k] = Math.min(lo[k]!, q[k]!);
          hi[k] = Math.max(hi[k]!, q[k]!);
        }
      }
    };
    scan(stationMV, 0, stationCount);
    // The name casts no shadow on the station (it would only look like a smudge); only the station is in the map.
    const pad = 2;
    const sx = 2 / (hi[0]! - lo[0]! + 2 * pad), sy = 2 / (hi[1]! - lo[1]! + 2 * pad), sz = 2 / (hi[2]! - lo[2]! + 2 * pad);
    const cx = (hi[0]! + lo[0]!) / 2, cy = (hi[1]! + lo[1]!) / 2, cz = (hi[2]! + lo[2]!) / 2;
    // Light view (rows lx, ly, lz) then ortho to clip; depth increases away from the Sun.
    const lightClip = new Float32Array([
      lx[0] * sx, ly[0] * sy, -lz[0] * sz, 0,
      lx[1] * sx, ly[1] * sy, -lz[1] * sz, 0,
      lx[2] * sx, ly[2] * sy, -lz[2] * sz, 0,
      -cx * sx, -cy * sy, cz * sz, 1,
    ]);
    const toUnit = new Float32Array([0.5, 0, 0, 0, 0, 0.5, 0, 0, 0, 0, 0.5, 0, 0.5, 0.5, 0.5, 1]);
    lightMat = m4mul(toUnit, lightClip);
    texel = Math.max(hi[0]! - lo[0]!, hi[1]! - lo[1]!) / SHADOW;
    shadowLightClip = lightClip;
    shadowReady = false;
    passes = 0;
  }
  let shadowLightClip = new Float32Array(16);

  function renderShadow() {
    gl!.bindFramebuffer(gl!.FRAMEBUFFER, shadowFb);
    gl!.viewport(0, 0, SHADOW, SHADOW);
    gl!.enable(gl!.DEPTH_TEST);
    gl!.depthFunc(gl!.LESS);
    gl!.clear(gl!.DEPTH_BUFFER_BIT);
    gl!.enable(gl!.POLYGON_OFFSET_FILL);
    gl!.polygonOffset(1.5, 3);
    gl!.useProgram(progs.shadow);
    gl!.bindVertexArray(shadowVao);
    gl!.uniformMatrix4fv(us.uLightMV!, false, m4mul(shadowLightClip, stationMV));
    gl!.drawArrays(gl!.TRIANGLES, 0, stationCount);
    gl!.disable(gl!.POLYGON_OFFSET_FILL);
    gl!.bindFramebuffer(gl!.FRAMEBUFFER, null);
    shadowReady = true;
  }

  /** One jittered pass of the station and the name, added to the sum (until enough have been). */
  function renderPass() {
    if (passes >= passesWanted()) return;
    if (!shadowReady) renderShadow();
    gl!.bindFramebuffer(gl!.FRAMEBUFFER, passFb);
    gl!.viewport(0, 0, targetW, targetH);
    gl!.clearColor(0, 0, 0, 0);
    gl!.clear(gl!.COLOR_BUFFER_BIT | gl!.DEPTH_BUFFER_BIT);
    gl!.enable(gl!.DEPTH_TEST);
    gl!.depthFunc(gl!.LESS);
    gl!.disable(gl!.BLEND);
    gl!.useProgram(progs.obj);
    const i = passes + 1;
    const jx = hdr ? (halton(i, 2) - 0.5) * 1.5 : 0;
    const jy = hdr ? (halton(i, 3) - 0.5) * 1.5 : 0;
    gl!.uniform2f(uo.uJitter!, (2 * jx) / targetW, (2 * jy) / targetH);
    gl!.uniformMatrix4fv(uo.uP!, false, proj);
    gl!.uniform3fv(uo.uSunV!, SUN_VIEW);
    gl!.uniform3fv(uo.uEarthV!, earthView);
    gl!.uniformMatrix4fv(uo.uLight!, false, lightMat);
    gl!.uniform1f(uo.uTexel!, texel);
    gl!.uniform1f(uo.uLdr!, hdr ? 0 : 1);
    gl!.activeTexture(gl!.TEXTURE2);
    gl!.bindTexture(gl!.TEXTURE_2D, shadowTex);
    gl!.uniform1i(uo.uShadow!, 2);
    gl!.bindVertexArray(objVao);
    gl!.uniformMatrix4fv(uo.uMV!, false, stationMV);
    gl!.drawArrays(gl!.TRIANGLES, 0, stationCount);
    if (letterCount) {
      gl!.uniformMatrix4fv(uo.uMV!, false, letterMV);
      gl!.drawArrays(gl!.TRIANGLES, stationCount, letterCount);
    }
    gl!.disable(gl!.DEPTH_TEST);
    if (hdr) {
      gl!.bindFramebuffer(gl!.FRAMEBUFFER, sumFb);
      if (passes === 0) gl!.clear(gl!.COLOR_BUFFER_BIT);
      gl!.enable(gl!.BLEND);
      gl!.blendFunc(gl!.ONE, gl!.ONE);
      gl!.useProgram(progs.accum);
      gl!.activeTexture(gl!.TEXTURE3);
      gl!.bindTexture(gl!.TEXTURE_2D, passTex);
      gl!.uniform1i(ua.uPass!, 3);
      gl!.bindVertexArray(quads[1]!);
      gl!.drawArrays(gl!.TRIANGLES, 0, 3);
      gl!.disable(gl!.BLEND);
    }
    gl!.bindFramebuffer(gl!.FRAMEBUFFER, null);
    passes++;
  }
  function passesWanted() {
    return hdr ? PASSES : 1;
  }

  // ── state ──
  let lat0 = 14 * DEG;
  let lon0 = noonLongitude();
  let vLon = 0;
  let vLat = 0;
  let turning = !opts.reduced;
  let reduced = opts.reduced;
  let dragging = false;
  let photoMix = 0;
  let photoTarget = 0;
  let onScreen = true;
  let raf = 0;
  let last = 0;
  let disposed = false;
  let width = 0;
  let height = 0;

  const visible = () => onScreen && document.visibilityState === "visible";
  const moving = () =>
    (turning && !reduced) || dragging || Math.abs(vLon) + Math.abs(vLat) > 1e-4 || photoMix !== photoTarget || passes < passesWanted();

  function enuMatrix(): Float32Array {
    const sl = Math.sin(lat0), cl = Math.cos(lat0), so = Math.sin(lon0), co = Math.cos(lon0);
    // Columns: east, north, up, in Earth-fixed coordinates (z through the North Pole, x through 0° longitude).
    return new Float32Array([-so, co, 0, -sl * co, -sl * so, cl, cl * co, cl * so, sl]);
  }

  function resize() {
    const r = canvas.getBoundingClientRect();
    let k = Math.min(window.devicePixelRatio || 1, 2);
    if (r.width * r.height * k * k > MAX_PIXELS) k = Math.sqrt(MAX_PIXELS / (r.width * r.height));
    const w = Math.max(1, Math.round(r.width * k));
    const h = Math.max(1, Math.round(r.height * k));
    if (w !== width || h !== height) {
      width = w;
      height = h;
      canvas.width = w;
      canvas.height = h;
      makeTargets(w, h);
      setShot(w / h);
    }
  }

  function draw() {
    resize();
    const tanY = Math.tan((pose.fovy * DEG) / 2);
    const tanX = tanY * (width / height);
    gl!.bindFramebuffer(gl!.FRAMEBUFFER, null);
    gl!.viewport(0, 0, width, height);
    gl!.disable(gl!.DEPTH_TEST);
    gl!.disable(gl!.BLEND);

    gl!.useProgram(progs.earth);
    gl!.uniform2f(ue.uRes!, width, height);
    gl!.uniform2f(ue.uTan!, tanX, tanY);
    gl!.uniformMatrix3fv(ue.uCam!, false, camMat);
    gl!.uniform1f(ue.uAlt!, pose.alt);
    gl!.uniformMatrix3fv(ue.uEnu!, false, enuMatrix());
    gl!.uniform3fv(ue.uSun!, sunWorld);
    gl!.activeTexture(gl!.TEXTURE0);
    gl!.bindTexture(gl!.TEXTURE_2D, imgTex);
    gl!.uniform1i(ue.uImg!, 0);
    gl!.activeTexture(gl!.TEXTURE1);
    gl!.bindTexture(gl!.TEXTURE_2D, maskTex);
    gl!.uniform1i(ue.uMask!, 1);
    gl!.uniform1f(ue.uMix!, photoMix);
    gl!.bindVertexArray(quads[0]!);
    gl!.drawArrays(gl!.TRIANGLES, 0, 3);

    if (passes > 0) {
      gl!.enable(gl!.BLEND);
      gl!.blendFunc(gl!.ONE, gl!.ONE_MINUS_SRC_ALPHA);
      gl!.useProgram(progs.comp);
      gl!.activeTexture(gl!.TEXTURE3);
      gl!.bindTexture(gl!.TEXTURE_2D, hdr ? sumTex : passTex);
      gl!.uniform1i(uc.uSum!, 3);
      gl!.uniform1f(uc.uCount!, hdr ? passes : 1);
      gl!.uniform1f(uc.uLdr!, hdr ? 0 : 1);
      gl!.bindVertexArray(quads[2]!);
      gl!.drawArrays(gl!.TRIANGLES, 0, 3);
      gl!.disable(gl!.BLEND);
    }
    gl!.bindVertexArray(null);
  }

  function frame(t: number) {
    raf = 0;
    if (disposed) return;
    const dt = last ? Math.min((t - last) / 1000, 0.1) : 0;
    last = t;
    if (!dragging) {
      if (turning && !reduced) lon0 += SPIN * dt;
      lon0 += vLon * dt;
      lat0 += vLat * dt;
      const k = Math.exp(-dt / 0.45);
      vLon *= k;
      vLat *= k;
      if (Math.abs(vLon) + Math.abs(vLat) < 1e-4) vLon = vLat = 0;
    }
    lat0 = Math.max(-MAX_LAT, Math.min(MAX_LAT, lat0));
    if (photoMix !== photoTarget) photoMix = reduced ? photoTarget : Math.min(photoTarget, photoMix + dt / 0.9);
    resize();
    // Refine the station and the name a little each frame until they are done.
    renderPass();
    renderPass();
    draw();
    if (moving() && visible()) raf = requestAnimationFrame(frame);
    else last = 0;
  }
  /** Draw (once, or keep drawing while something moves). */
  function wake() {
    if (!raf && !disposed && visible()) raf = requestAnimationFrame(frame);
  }

  // ── input ──
  const target = opts.target;
  let px = 0, py = 0, pt = 0, pid = -1;
  const perPx = () => 0.32 / Math.max(240, canvas.getBoundingClientRect().height * 0.6);

  const onDown = (e: PointerEvent) => {
    if (e.button !== 0 || (e.target as HTMLElement).closest("a, button")) return;
    pid = e.pointerId;
    dragging = true;
    px = e.clientX;
    py = e.clientY;
    pt = e.timeStamp;
    vLon = vLat = 0;
    target.setPointerCapture?.(e.pointerId);
    target.dataset.dragging = "";
    wake();
  };
  const onMove = (e: PointerEvent) => {
    if (!dragging || e.pointerId !== pid) return;
    const k = perPx();
    const dx = e.clientX - px;
    const dy = e.clientY - py;
    const dt = Math.max(1, e.timeStamp - pt) / 1000;
    lon0 -= dx * k;
    lat0 = Math.max(-MAX_LAT, Math.min(MAX_LAT, lat0 + dy * k));
    // A smoothed velocity, for the glide after release.
    vLon = 0.7 * ((-dx * k) / dt) + 0.3 * vLon;
    vLat = 0.7 * ((dy * k) / dt) + 0.3 * vLat;
    px = e.clientX;
    py = e.clientY;
    pt = e.timeStamp;
    wake();
  };
  const onUp = (e: PointerEvent) => {
    if (e.pointerId !== pid) return;
    dragging = false;
    pid = -1;
    delete target.dataset.dragging;
    if (reduced || e.timeStamp - pt > 80) vLon = vLat = 0;
    const cap = 2.5;
    vLon = Math.max(-cap, Math.min(cap, vLon));
    vLat = Math.max(-cap, Math.min(cap, vLat));
    wake();
  };
  const onKey = (e: KeyboardEvent) => {
    if (e.altKey || e.metaKey || e.ctrlKey || e.target !== target) return;
    const step = (e.shiftKey ? 12 : 4) * DEG;
    let dl = 0, dp = 0;
    if (e.key === "ArrowLeft") dl = step;
    else if (e.key === "ArrowRight") dl = -step;
    else if (e.key === "ArrowUp") dp = -step;
    else if (e.key === "ArrowDown") dp = step;
    else return;
    e.preventDefault();
    if (reduced) {
      lon0 += dl;
      lat0 = Math.max(-MAX_LAT, Math.min(MAX_LAT, lat0 + dp));
    } else {
      // An impulse that glides the same distance as a jump would move.
      vLon += dl / 0.45;
      vLat += dp / 0.45;
    }
    wake();
  };
  target.addEventListener("pointerdown", onDown);
  target.addEventListener("pointermove", onMove);
  target.addEventListener("pointerup", onUp);
  target.addEventListener("pointercancel", onUp);
  target.addEventListener("keydown", onKey);

  // ── when to draw ──
  const io = new IntersectionObserver((entries) => {
    onScreen = entries.some((en) => en.isIntersecting);
    wake();
  });
  io.observe(canvas);
  const ro = new ResizeObserver(() => wake());
  ro.observe(canvas);
  const onVis = () => wake();
  document.addEventListener("visibilitychange", onVis);
  const onLost = (e: Event) => {
    e.preventDefault();
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
    opts.onLost?.();
  };
  canvas.addEventListener("webglcontextlost", onLost);

  resize();
  wake();

  // ── the day's photograph, once the page is idle ──
  const abort = new AbortController();
  let idleId = 0;
  const startImagery = async () => {
    if (disposed) return;
    opts.onImagery?.({ kind: "loading" });
    const want: 2048 | 4096 = canvas.getBoundingClientRect().width > 640 && maxTex >= 4096 ? 4096 : 2048;
    const img = await loadEarthImage(want, abort.signal);
    if (disposed) {
      img?.bitmap.close();
      return;
    }
    if (!img) {
      opts.onImagery?.({ kind: "failed" });
      return;
    }
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, imgTex);
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 4);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, img.bitmap);
    img.bitmap.close();
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    const aniso = gl.getExtension("EXT_texture_filter_anisotropic");
    if (aniso) gl.texParameterf(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(8, gl.getParameter(aniso.MAX_TEXTURE_MAX_ANISOTROPY_EXT) as number));
    photoTarget = 1;
    opts.onImagery?.({ kind: "photo", day: img.day });
    if (!visible()) photoMix = 1;
    wake();
  };
  if (opts.imagery) {
    const ric = (window as unknown as { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
    idleId = ric ? ric(() => void startImagery(), { timeout: 2500 }) : window.setTimeout(() => void startImagery(), 1200);
  } else {
    opts.onImagery?.({ kind: "drawn" });
  }

  return {
    setTurning(on) {
      turning = on;
      wake();
    },
    setReduced(on) {
      reduced = on;
      if (on) vLon = vLat = 0;
      wake();
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      abort.abort();
      const cic = (window as unknown as { cancelIdleCallback?: (id: number) => void }).cancelIdleCallback;
      if (cic) cic(idleId);
      clearTimeout(idleId);
      if (raf) cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      canvas.removeEventListener("webglcontextlost", onLost);
      target.removeEventListener("pointerdown", onDown);
      target.removeEventListener("pointermove", onMove);
      target.removeEventListener("pointerup", onUp);
      target.removeEventListener("pointercancel", onUp);
      target.removeEventListener("keydown", onKey);
      for (const t of [imgTex, maskTex, shadowTex, passTex, sumTex]) if (t) gl.deleteTexture(t);
      if (depthRb) gl.deleteRenderbuffer(depthRb);
      for (const f of [shadowFb, passFb, sumFb]) if (f) gl.deleteFramebuffer(f);
      for (const b of [quadBuf, meshBuf]) gl.deleteBuffer(b);
      for (const v of [...quads, objVao, shadowVao]) gl.deleteVertexArray(v);
      for (const p of Object.values(progs)) gl.deleteProgram(p);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
      canvas.width = canvas.height = 1;
    },
  };
}
