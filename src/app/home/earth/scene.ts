/**
 * The Earth behind Home: one full-window WebGL 2 pass, loaded as its own chunk after Home has painted.
 * Drawn from an embedded outline until a real photograph of yesterday arrives.
 *
 * Kept light: the canvas is drawn at most MAX_PIXELS and scaled up beyond; the slow idle turn is drawn
 * at IDLE_FPS (the ground moves well under a pixel a frame); full rate only while the reader drags or
 * the glide runs; nothing at all while the picture is off screen or the tab is hidden.
 */
import { loadEarthImage } from "./imagery";
import { decodeLandMask, MASK_H, MASK_W } from "./landmask";
import { EARTH_FS, QUAD_VS } from "./shaders";
import { cameraAxes, shotFor, type Shot, type V3 } from "./shot";

export type ImageryState = { kind: "drawn" } | { kind: "loading" } | { kind: "photo"; day: string } | { kind: "failed" };

export interface EarthOptions {
  /** The element that takes the pointer and the arrow keys. */
  target: HTMLElement;
  reduced: boolean;
  palette: Palette;
  /** Fetch the day's photograph (off when the reader has asked to save data). */
  imagery: boolean;
  onImagery?: (s: ImageryState) => void;
  onLost?: () => void;
  /** Development only: the point beneath the camera to start from, degrees. */
  start?: { lat: number; lon: number };
}

/** The page and the ink, as linear-ish 0 to 1 colours, and which of them is the dark one. */
export interface Palette {
  paper: [number, number, number];
  ink: [number, number, number];
  night: boolean;
}

export interface EarthScene {
  setReduced(on: boolean): void;
  /** Change the page and ink colours (the reader switched theme). */
  setPalette(p: Palette): void;
  /** Development only: draw `n` frames back to back and return the mean milliseconds each, GPU included. */
  bench(n: number): number;
  /** Frames drawn since the scene began. */
  frames(): number;
  dispose(): void;
}

const DEG = Math.PI / 180;
const SPIN = 0.2 * DEG; // the slow turn, radians of longitude a second
const IDLE_FPS = 24;
const MAX_LAT = 72 * DEG;
const MAX_PIXELS = 1_800_000;
// The Sun, in view space: from the upper left, a little in front of the camera.
const SUN_VIEW: V3 = (() => {
  const v: V3 = [-0.7, 0.55, 0.45];
  const l = Math.hypot(...v);
  return [v[0] / l, v[1] / l, v[2] / l];
})();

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

export function createEarthScene(canvas: HTMLCanvasElement, opts: EarthOptions): EarthScene | null {
  const gl = canvas.getContext("webgl2", { antialias: false, alpha: false, depth: false, stencil: false, powerPreference: "low-power", preserveDrawingBuffer: false });
  if (!gl) return null;
  let prog: WebGLProgram;
  try {
    prog = compile(gl, QUAD_VS, EARTH_FS);
  } catch (e) {
    console.warn("Earth picture:", e);
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return null;
  }

  // One triangle that covers the window.
  const vao = gl.createVertexArray()!;
  const buf = gl.createBuffer()!;
  gl.bindVertexArray(vao);
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const aPos = gl.getAttribLocation(prog, "aPos");
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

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

  const u = (n: string) => gl.getUniformLocation(prog, n);
  const U = { res: u("uRes"), tan: u("uTan"), cam: u("uCam"), alt: u("uAlt"), enu: u("uEnu"), sun: u("uSun"), img: u("uImg"), mask: u("uMask"), mix: u("uMix"), paper: u("uPaper"), ink: u("uInk"), night: u("uNight"), px: u("uPx") };
  let palette: Palette = opts.palette;
  gl.useProgram(prog);
  gl.uniform1i(U.img, 0);
  gl.uniform1i(U.mask, 1);
  gl.disable(gl.DEPTH_TEST);
  gl.disable(gl.BLEND);

  // ── state ──
  let shot: Shot = shotFor(1.6);
  let lat0 = (opts.start?.lat ?? 14) * DEG;
  let lon0 = opts.start ? opts.start.lon * DEG : noonLongitude();
  let vLon = 0;
  let vLat = 0;
  let reduced = opts.reduced;
  let dragging = false;
  let photoMix = 0;
  let photoTarget = 0;
  let onScreen = true;
  let raf = 0;
  let timer = 0;
  let last = 0;
  let disposed = false;
  let width = 0;
  let height = 0;
  let drawn = 0;
  const enu = new Float32Array(9);

  const visible = () => onScreen && document.visibilityState === "visible";
  /** Full frame rate: the reader is dragging, the glide is running, or the photograph is fading in. */
  const busy = () => dragging || Math.abs(vLon) + Math.abs(vLat) > 1e-4 || photoMix !== photoTarget;

  /** Size the canvas and set everything that depends only on the window's shape. */
  function resize() {
    const r = canvas.getBoundingClientRect();
    let k = Math.min(window.devicePixelRatio || 1, 2);
    if (r.width * r.height * k * k > MAX_PIXELS) k = Math.sqrt(MAX_PIXELS / (r.width * r.height));
    const w = Math.max(1, Math.round(r.width * k));
    const h = Math.max(1, Math.round(r.height * k));
    if (w === width && h === height) return;
    width = canvas.width = w;
    height = canvas.height = h;
    shot = shotFor(w / h);
    const { right, up, back } = cameraAxes(shot);
    const tanY = Math.tan((shot.fovy * DEG) / 2);
    gl!.viewport(0, 0, w, h);
    gl!.uniform2f(U.res, w, h);
    gl!.uniform2f(U.tan, tanY * (w / h), tanY);
    gl!.uniformMatrix3fv(U.cam, false, [...right, ...up, ...back]);
    gl!.uniform1f(U.alt, shot.alt);
    const s = SUN_VIEW;
    gl!.uniform3f(U.sun, right[0] * s[0] + up[0] * s[1] + back[0] * s[2], right[1] * s[0] + up[1] * s[1] + back[1] * s[2], right[2] * s[0] + up[2] * s[1] + back[2] * s[2]);
  }

  function draw() {
    resize();
    const sl = Math.sin(lat0), cl = Math.cos(lat0), so = Math.sin(lon0), co = Math.cos(lon0);
    // Columns: east, north, up at the point beneath, in Earth-fixed coordinates (z through the North Pole).
    enu[0] = -so; enu[1] = co; enu[2] = 0;
    enu[3] = -sl * co; enu[4] = -sl * so; enu[5] = cl;
    enu[6] = cl * co; enu[7] = cl * so; enu[8] = sl;
    gl!.uniformMatrix3fv(U.enu, false, enu);
    gl!.uniform1f(U.mix, photoMix);
    gl!.uniform3f(U.paper, palette.paper[0], palette.paper[1], palette.paper[2]);
    gl!.uniform3f(U.ink, palette.ink[0], palette.ink[1], palette.ink[2]);
    gl!.uniform1f(U.night, palette.night ? 1 : 0);
    gl!.uniform1f(U.px, width / Math.max(1, canvas.clientWidth));
    gl!.drawArrays(gl!.TRIANGLES, 0, 3);
    drawn++;
  }

  function frame(t: number) {
    raf = 0;
    if (disposed) return;
    const dt = last ? Math.min((t - last) / 1000, 0.1) : 0;
    last = t;
    if (!dragging) {
      if (!reduced) lon0 += SPIN * dt;
      lon0 += vLon * dt;
      lat0 += vLat * dt;
      const k = Math.exp(-dt / 0.45);
      vLon *= k;
      vLat *= k;
      if (Math.abs(vLon) + Math.abs(vLat) < 1e-4) vLon = vLat = 0;
    }
    lat0 = Math.max(-MAX_LAT, Math.min(MAX_LAT, lat0));
    if (photoMix !== photoTarget) photoMix = reduced ? photoTarget : Math.min(photoTarget, photoMix + dt / 0.9);
    draw();
    schedule();
  }

  /** The next frame: at once while busy, at the idle rate while only the slow turn runs, else none. */
  function schedule() {
    if (raf || timer || disposed || !visible()) {
      if (!visible()) last = 0;
      return;
    }
    if (busy()) raf = requestAnimationFrame(frame);
    else if (!reduced)
      timer = window.setTimeout(() => {
        timer = 0;
        if (!disposed && visible()) raf = requestAnimationFrame(frame);
      }, 1000 / IDLE_FPS - 4);
    else last = 0;
  }

  /** Something changed: draw now (at the next frame), and keep going if needed. */
  function wake() {
    if (timer) {
      clearTimeout(timer);
      timer = 0;
    }
    if (!raf && !disposed && visible()) raf = requestAnimationFrame(frame);
  }

  // ── input ──
  const target = opts.target;
  let px = 0, py = 0, pt = 0, pid = -1;
  const perPx = () => 0.32 / Math.max(240, canvas.getBoundingClientRect().height * 0.6);

  const onDown = (e: PointerEvent) => {
    if (e.button !== 0) return;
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
  };
  const onUp = (e: PointerEvent) => {
    if (e.pointerId !== pid) return;
    dragging = false;
    pid = -1;
    delete target.dataset.dragging;
    if (reduced || e.timeStamp - pt > 80) vLon = vLat = 0;
    vLon = Math.max(-2.5, Math.min(2.5, vLon));
    vLat = Math.max(-2.5, Math.min(2.5, vLat));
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
    clearTimeout(timer);
    raf = timer = 0;
    opts.onLost?.();
  };
  canvas.addEventListener("webglcontextlost", onLost);

  draw();
  wake();

  // ── the day's photograph, once the page is idle ──
  const abort = new AbortController();
  let idleId = 0;
  const startImagery = async () => {
    if (disposed) return;
    opts.onImagery?.({ kind: "loading" });
    const maxTex = gl.getParameter(gl.MAX_TEXTURE_SIZE) as number;
    // 4096 × 2048 (about 2 MB to fetch, 43 MB on the GPU with its mipmaps) once the canvas has more than
    // 0.8 million pixels, which includes phones at double density; 2048 × 1024 (0.55 MB, 11 MB) below
    // that or on devices that report little memory.
    const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 4;
    const want: 2048 | 4096 = canvas.width * canvas.height > 800_000 && memory >= 4 && maxTex >= 4096 ? 4096 : 2048;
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
    gl.useProgram(prog);
    img.bitmap.close();
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    const aniso = gl.getExtension("EXT_texture_filter_anisotropic");
    if (aniso) gl.texParameterf(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(4, gl.getParameter(aniso.MAX_TEXTURE_MAX_ANISOTROPY_EXT) as number));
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
    setPalette(p) {
      palette = p;
      if (!disposed) draw();
    },
    setReduced(on) {
      reduced = on;
      if (on) vLon = vLat = 0;
      wake();
    },
    bench(n) {
      const t0 = performance.now();
      for (let i = 0; i < n; i++) {
        lon0 += 0.001;
        draw();
      }
      const px = new Uint8Array(4);
      gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); // waits for the GPU
      return (performance.now() - t0) / n;
    },
    frames: () => drawn,
    dispose() {
      if (disposed) return;
      disposed = true;
      abort.abort();
      const cic = (window as unknown as { cancelIdleCallback?: (id: number) => void }).cancelIdleCallback;
      if (cic) cic(idleId);
      clearTimeout(idleId);
      clearTimeout(timer);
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
      gl.deleteTexture(imgTex);
      gl.deleteTexture(maskTex);
      gl.deleteBuffer(buf);
      gl.deleteVertexArray(vao);
      gl.deleteProgram(prog);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
      canvas.width = canvas.height = 1;
    },
  };
}
