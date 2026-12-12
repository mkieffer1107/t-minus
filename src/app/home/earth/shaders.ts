/** GLSL for the Home picture: the Earth, ray-traced in one full-window pass and drawn as an engraving. */

export const QUAD_VS = /* glsl */ `#version 300 es
in vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`;

export const EARTH_FS = /* glsl */ `#version 300 es
precision highp float;
out vec4 outColor;

uniform vec2 uRes;
uniform vec2 uTan;        // tan of the half field of view, x and y
uniform mat3 uCam;        // view → world (columns: right, up, back)
uniform float uAlt;       // camera altitude in Earth radii
uniform mat3 uEnu;        // world (east, north, up at the point beneath) → Earth-fixed
uniform vec3 uSun;        // towards the Sun, world
uniform sampler2D uMask;  // R land (G ice, not drawn)
uniform vec3 uPaper;      // the page
uniform vec3 uInk;        // the ink
uniform float uNight;     // 0: dark ink on paper; 1: light ink on a dark page
uniform float uPx;        // device pixels per CSS pixel

const float PI = 3.14159265;

/**
 * One family of engraved lines along the level curves of s0 (a line at every whole number, to begin
 * with). The lines keep about the same spacing on screen wherever they are: where the curves crowd
 * together, towards the limb, every other line fades out, as an engraver would drop them. cov is the
 * share of the surface the ink should cover, which sets the lines' weight. Returns the ink, 0 to 1.
 */
float hatch(float s0, float cov, float pitch) {
  float fw = max(fwidth(s0), 1e-7);
  float l = log2(1.0 / (pitch * fw));
  float l0 = floor(l), t = l - l0;
  float s = s0 * exp2(l0 + 1.0);
  float px = fw * exp2(l0 + 1.0);
  float idx = floor(s + 0.5);
  float d = abs(s - idx);
  float odd = mod(idx, 2.0);
  float hw = cov * mix(1.0 - 0.5 * t, 0.5 * t, odd);
  float a = 1.0 - smoothstep(hw - 0.5 * px, hw + 0.5 * px, d);
  return a * clamp(2.0 * hw / px, 0.0, 1.0);
}

/** The land outline through a cubic B-spline filter: twice differentiable, so its contours have no corners. */
vec2 maskSmooth(vec2 uv) {
  vec2 size = vec2(512.0, 256.0);
  vec2 st = uv * size - 0.5;
  vec2 i = floor(st), f = st - i;
  vec2 w0 = (1.0 - f) * (1.0 - f) * (1.0 - f) / 6.0;
  vec2 w1 = (4.0 - 6.0 * f * f + 3.0 * f * f * f) / 6.0;
  vec2 w3 = f * f * f / 6.0;
  vec2 w2 = 1.0 - w0 - w1 - w3;
  vec2 g0 = w0 + w1, g1 = w2 + w3;
  vec2 h0 = (i - 0.5 + w1 / g0) / size, h1 = (i + 1.5 + w3 / g1) / size;
  return g0.y * (g0.x * texture(uMask, vec2(h0.x, h0.y)).rg + g1.x * texture(uMask, vec2(h1.x, h0.y)).rg)
       + g1.y * (g0.x * texture(uMask, vec2(h0.x, h1.y)).rg + g1.x * texture(uMask, vec2(h1.x, h1.y)).rg);
}

/** A thin ruled line at every whole number of s (one family of a graticule), about w device pixels wide. */
float rule(float s, float w) {
  float d = abs(s - floor(s + 0.5)) / max(fwidth(s), 1e-7);
  return 1.0 - smoothstep(w, w + 1.0, d);
}

void main() {
  vec2 ndc = gl_FragCoord.xy / uRes * 2.0 - 1.0;
  vec3 rd = normalize(uCam * vec3(ndc * uTan, -1.0));
  vec3 ro = vec3(0.0, 0.0, 1.0 + uAlt);

  float b = dot(ro, rd);
  float c = dot(ro, ro) - 1.0;
  float disc = b * b - c;
  bool hit = disc > 0.0 && b < 0.0;

  // The surface point (or, for the sky, the ray's nearest point to the Earth), for every pixel, so that the
  // texture derivatives below stay defined right up to the limb.
  vec3 p = hit ? ro + rd * (-b - sqrt(disc)) : normalize(ro + rd * max(-b, 0.0));
  vec3 body = uEnu * p;
  float lat = asin(clamp(body.z, -1.0, 1.0));
  float lon = atan(body.y, body.x);
  vec2 uv = vec2(lon * (0.5 / PI) + 0.5, 0.5 - lat / PI);
  // Equirectangular seam: take the derivative from whichever of two wrapped coordinates is continuous here.
  vec2 uvb = vec2(fract(uv.x + 0.5), uv.y);
  vec2 dx = dFdx(uv), dy = dFdy(uv), dxb = dFdx(uvb), dyb = dFdy(uvb);
  if (abs(dxb.x) < abs(dx.x)) dx.x = dxb.x;
  if (abs(dyb.x) < abs(dy.x)) dy.x = dyb.x;
  // The traced outline of the land, read through a cubic B-spline (four bilinear taps), so that the coast is a
  // smooth curve and not the texel grid. (Read here, for every pixel, so that its screen derivative is defined.)
  vec2 mk = maskSmooth(uv);
  float mkw = max(fwidth(mk.r), 1e-5);
  // How steeply the outline rises per texel: a real shore is steep; a strait too narrow to trace is a flat ridge.
  vec2 msz = vec2(512.0, 256.0);
  float steep = mkw / max(max(length(dx * msz), length(dy * msz)), 1e-6);

  // The ray's height above the ground where it passes closest, in Earth radii, and one pixel in the same unit.
  float h = sqrt(max(c + 1.0 - b * b, 0.0)) - 1.0;
  float hpx = max(fwidth(h), 1e-6);

  if (!hit) {
    // Space is the bare page. The limb is one firm line, and the air a thin one a little way above it.
    float limb = 1.0 - smoothstep(0.6 * uPx, 1.6 * uPx, h / hpx);
    float air = (1.0 - smoothstep(0.3 * uPx, 1.0 * uPx, abs(h - 0.016) / hpx)) * 0.45;
    outColor = vec4(mix(uPaper, uInk, (b < 0.0 ? max(limb, air) : 0.0) * 0.78), 1.0);
    return;
  }

  float pitch = 5.0 * uPx;
  float light = smoothstep(-0.12, 0.45, dot(p, uSun));
  float latd = lat * (180.0 / PI), lond = lon * (180.0 / PI);

  // ── The Earth as a plate designed for the page, not a photograph. The sea is ruled along the parallels, a
  // little heavier near the shore, as on an engraved chart. The land is left bare inside one coast line.
  // A graticule every fifteen degrees shows the globe turning, and the night side closes up.
  float shore = (mk.r - 0.5) / mkw;                    // device pixels from the coast, positive inland
  float isLand = smoothstep(-0.7, 0.7, shore);
  float near = smoothstep(0.02, 0.5, mk.r);            // 0 in open sea, 1 at the shore
  float night = 1.0 - light;
  // Half-width of the sea's lines, as a share of their spacing; on a dark page the ink is the light, so night thins them.
  float sea = mix(0.15 + 0.1 * near + 0.16 * night, (0.2 + 0.1 * near) * (0.25 + 0.75 * light), uNight);
  float ground = mix(0.2 * smoothstep(0.35, 1.0, night), 0.0, uNight);
  float ink = hatch(latd, mix(sea, ground, isLand), pitch);
  // A second set along the meridians only where the day ends.
  float dusk = night * (1.0 - uNight);
  ink = max(ink, hatch(lond * cos(lat), 0.3 * dusk, pitch * 1.2) * step(0.02, dusk));
  // The graticule, faint over the land.
  float grat = max(rule(latd / 15.0, 0.35 * uPx), rule(lond / 15.0, 0.35 * uPx) * step(abs(latd), 82.0));
  ink = max(ink, grat * mix(0.75, 0.4, isLand));
  // The coast: one firm line, wherever the outline is steep enough to have an edge.
  ink = max(ink, (1.0 - smoothstep(0.45 * uPx, 1.35 * uPx, abs(shore))) * smoothstep(0.05, 0.14, steep) * 0.95);

  // The limb's firm line, from the ground side.
  float g = clamp(-dot(p, rd), 0.0, 1.0);
  ink = max(ink, 1.0 - smoothstep(0.6 * uPx, 1.6 * uPx, g / max(fwidth(g), 1e-6)));

  // The Earth is the background of the plate: its ink is a shade lighter than the craft's.
  outColor = vec4(mix(uPaper, uInk, clamp(ink, 0.0, 1.0) * 0.78), 1.0);
}
`;
