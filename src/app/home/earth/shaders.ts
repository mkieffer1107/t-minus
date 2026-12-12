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
uniform sampler2D uImg;   // one day's true-colour mosaic, equirectangular
uniform sampler2D uMask;  // R land, G ice
uniform float uMix;       // 0 drawn Earth … 1 photograph
uniform vec3 uPaper;      // the page
uniform vec3 uInk;        // the ink
uniform float uNight;     // 0: dark ink on paper; 1: light ink on a dark page
uniform float uPx;        // device pixels per CSS pixel

const float PI = 3.14159265;

float hash(vec3 p) {
  p = fract(p * 0.3183099 + 0.1);
  p *= 17.0;
  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}
float noise(vec3 x) {
  vec3 i = floor(x);
  vec3 f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(hash(i), hash(i + vec3(1, 0, 0)), f.x), mix(hash(i + vec3(0, 1, 0)), hash(i + vec3(1, 1, 0)), f.x), f.y),
             mix(mix(hash(i + vec3(0, 0, 1)), hash(i + vec3(1, 0, 1)), f.x), mix(hash(i + vec3(0, 1, 1)), hash(i + vec3(1, 1, 1)), f.x), f.y), f.z);
}
// Three octaves are as much as shows at this distance.
float fbm(vec3 p) {
  return 0.5 * noise(p) + 0.25 * noise(p * 2.03 + 1.7) + 0.125 * noise(p * 4.1 + 3.1);
}

/** The Earth drawn without a photograph: ocean, land from the traced outline, ice, soft cloud bands. */
vec3 drawnEarth(vec3 p, float lat, vec2 uv) {
  vec2 m = texture(uMask, uv).rg;
  float n = 0.6 * noise(p * 4.0) + 0.3 * noise(p * 8.3 + 1.7);
  float land = smoothstep(0.42, 0.58, m.r + (n - 0.5) * 0.35);
  float ice = smoothstep(0.4, 0.6, m.g + (n - 0.5) * 0.3) * land;
  float alat = abs(lat) * (180.0 / PI);
  float dry = smoothstep(8.0, 18.0, alat) * (1.0 - smoothstep(30.0, 38.0, alat));
  vec3 ground = mix(mix(vec3(0.05, 0.08, 0.03), vec3(0.38, 0.27, 0.15), dry * smoothstep(0.35, 0.6, n + 0.1)), vec3(0.12, 0.1, 0.07), smoothstep(48.0, 62.0, alat));
  ground = mix(ground * (0.8 + 0.4 * n), vec3(0.75, 0.78, 0.82), ice);
  vec3 c = mix(vec3(0.012, 0.035, 0.085), ground, land);
  // Clouds: the rain belt near the equator, the storm tracks of middle latitudes, little over the subtropics.
  float band = 0.55 * exp(-pow((alat * sign(lat) - 6.0) / 7.0, 2.0)) + 0.6 * smoothstep(35.0, 55.0, alat) - 0.25 * dry;
  // Broad, soft systems only: an engraving has no use for speckle.
  vec3 q = p * 2.6 + vec3(0.0, lat * 1.5, 0.0);
  float cl = 0.62 * noise(q + 1.1 * noise(q * 1.3 + 4.0)) + 0.3 * noise(q * 2.1 + 9.0);
  float cloud = smoothstep(0.4 - 0.2 * band, 0.86 - 0.18 * band, cl);
  return mix(c, vec3(0.78, 0.8, 0.83), cloud * 0.9);
}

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
  // An engraver's line swells and thins gradually, so the tone is read through a soft window about two line
  // spacings across (four taps of a coarser level of the photograph), not pixel by pixel: that would make
  // every line ragged and the whole plate grainy.
  float win = 11.0 * uPx;
  vec2 wx = dx * win, wy = dy * win;
  vec3 raw = 0.25 * (textureGrad(uImg, uv + 0.3 * wx + 0.12 * wy, wx, wy).rgb + textureGrad(uImg, uv - 0.3 * wx - 0.12 * wy, wx, wy).rgb
                   + textureGrad(uImg, uv - 0.12 * wx + 0.3 * wy, wx, wy).rgb + textureGrad(uImg, uv + 0.12 * wx - 0.3 * wy, wx, wy).rgb);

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

  // ── The Earth as a plate designed for the page: no photograph. The sea is ruled along the parallels, a
  // little heavier near the shore, as on an engraved chart. The land is left bare inside one coast line.
  // A graticule every fifteen degrees shows the globe turning, and the night side closes up.
  float plate = 0.0;
  if (uMix < 0.999) {
    float shore = (mk.r - 0.5) / mkw;                    // device pixels from the coast, positive inland
    float isLand = smoothstep(-0.7, 0.7, shore);
    float near = smoothstep(0.02, 0.5, mk.r);            // 0 in open sea, 1 at the shore
    float night = 1.0 - light;
    // Half-width of the sea's lines, as a share of their spacing; on a dark page the ink is the light, so night thins them.
    float sea = mix(0.15 + 0.1 * near + 0.16 * night, (0.2 + 0.1 * near) * (0.25 + 0.75 * light), uNight);
    float ground = mix(0.2 * smoothstep(0.35, 1.0, night), 0.0, uNight);
    plate = hatch(latd, mix(sea, ground, isLand), pitch);
    float duskP = night * (1.0 - uNight);
    plate = max(plate, hatch(lond * cos(lat), 0.3 * duskP, pitch * 1.2) * step(0.02, duskP));
    // The graticule, faint over the land.
    float grat = max(rule(latd / 15.0, 0.35 * uPx), rule(lond / 15.0, 0.35 * uPx) * step(abs(latd), 82.0));
    plate = max(plate, grat * mix(0.75, 0.4, isLand));
    // The coast: one firm line, wherever the outline is steep enough to have an edge.
    plate = max(plate, (1.0 - smoothstep(0.45 * uPx, 1.35 * uPx, abs(shore))) * smoothstep(0.05, 0.14, steep) * 0.95);
  }

  // Where the photograph has no data (the polar night, encoded 0; the darkest ocean is about 0.06), keep the drawing.
  float has = smoothstep(0.008, 0.03, max(raw.r, max(raw.g, raw.b))) * uMix;
  vec3 albedo = raw * raw; // close enough to decoding sRGB, and cheaper
  if (has < 0.999) albedo = mix(drawnEarth(body, lat, uv), albedo, has);

  // The tone to engrave: how bright the ground or cloud is, and how much daylight falls on it.
  float tone = sqrt(clamp(dot(albedo, vec3(0.3, 0.55, 0.15)), 0.0, 1.0));
  tone = smoothstep(0.08, 0.9, tone);
  float lit = tone * (0.25 + 0.75 * light);
  // On paper the ink is the dark: sea heaviest, land lighter, cloud left bare. On a dark page the ink is the light.
  float cov = clamp(mix(1.0 - lit, lit, uNight), 0.0, 1.0);

  // Lines of latitude carry the tone, as on an engraved globe. Even the heaviest keep clear paper between them.
  float ink = hatch(latd, 0.05 + 0.3 * cov, pitch);
  // A second set along the meridians only where the day ends, so that the night side closes up.
  float dusk = (1.0 - light) * mix(1.0, 0.0, uNight);
  ink = max(ink, hatch(lond * cos(lat), 0.34 * dusk, pitch * 1.2) * step(0.02, dusk));
  // With no photograph (or until it has loaded) the plate is the designed one.
  ink = mix(plate, ink, uMix);

  // The limb's firm line, from the ground side.
  float g = clamp(-dot(p, rd), 0.0, 1.0);
  ink = max(ink, 1.0 - smoothstep(0.6 * uPx, 1.6 * uPx, g / max(fwidth(g), 1e-6)));

  // The Earth is the background of the plate: its ink is a shade lighter than the craft's.
  outColor = vec4(mix(uPaper, uInk, clamp(ink, 0.0, 1.0) * 0.78), 1.0);
}
`;
