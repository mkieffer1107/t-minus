// Not used: the 3D station and name that Home drew before the ink drawings (kept so the work is not lost; nothing imports this folder).
/**
 * GLSL for the Home plate.
 * - EARTH_FS: the Earth, ray-traced in one full-frame pass every frame.
 * - OBJ_*: the station and the name, drawn once (in jittered passes that are averaged) with a hard Sun,
 *   a shadow map and light from the Earth below.
 * - SHADOW_*: the shadow map. COMPOSITE_FS: lays the averaged objects over the Earth each frame.
 */

export const QUAD_VS = /* glsl */ `#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() { vUv = aPos * 0.5 + 0.5; gl_Position = vec4(aPos, 0.0, 1.0); }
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

const float PI = 3.14159265;
const float H = 0.0028;   // the glow's scale height, in Earth radii (about 18 km)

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
float fbm(vec3 p) {
  float a = 0.5, s = 0.0;
  for (int i = 0; i < 5; i++) { s += a * noise(p); p = p * 2.03 + vec3(1.7, 9.2, 3.1); a *= 0.5; }
  return s;
}

vec3 toLinear(vec3 c) { return pow(c, vec3(2.2)); }

/** The Earth drawn without a photograph: ocean, land from the traced outline, ice, soft cloud bands. */
vec3 drawnEarth(vec3 p, float lat, vec2 uv) {
  vec2 m = texture(uMask, uv).rg;
  float n = fbm(p * 9.0);
  float land = smoothstep(0.42, 0.58, m.r + (n - 0.5) * 0.35);
  float ice = smoothstep(0.4, 0.6, m.g + (n - 0.5) * 0.3) * land;
  float alat = abs(lat) * 180.0 / PI;
  vec3 ocean = vec3(0.012, 0.035, 0.085) * (0.85 + 0.3 * n);
  float dry = smoothstep(8.0, 18.0, alat) * (1.0 - smoothstep(30.0, 38.0, alat));
  float cold = smoothstep(48.0, 62.0, alat);
  vec3 green = vec3(0.05, 0.08, 0.03), sand = vec3(0.38, 0.27, 0.15), tundra = vec3(0.12, 0.1, 0.07);
  vec3 ground = mix(mix(green, sand, dry * smoothstep(0.35, 0.6, n + 0.1)), tundra, cold) * (0.75 + 0.5 * fbm(p * 40.0));
  ground = mix(ground, vec3(0.75, 0.78, 0.82), ice);
  vec3 c = mix(ocean, ground, land);
  // Clouds: the rain belt near the equator, the storm tracks of middle latitudes, little over the subtropics.
  float band = 0.55 * exp(-pow((alat * sign(lat) - 6.0) / 7.0, 2.0)) + 0.6 * smoothstep(35.0, 55.0, alat) - 0.25 * dry;
  vec3 q = p * 6.5 + vec3(0.0, lat * 3.0, 0.0);
  float cl = fbm(q + 1.6 * vec3(fbm(q * 1.7), fbm(q * 1.7 + 4.0), 0.0));
  float cloud = smoothstep(0.46 - 0.2 * band, 0.7 - 0.18 * band, cl + 0.3 * (fbm(p * 26.0) - 0.5));
  return mix(c, vec3(0.78, 0.8, 0.83), cloud * 0.92);
}

void main() {
  vec2 ndc = gl_FragCoord.xy / uRes * 2.0 - 1.0;
  vec3 rd = normalize(uCam * normalize(vec3(ndc * uTan, -1.0)));
  vec3 ro = vec3(0.0, 0.0, 1.0 + uAlt);

  float b = dot(ro, rd);
  float c = dot(ro, ro) - 1.0;
  float disc = b * b - c;
  float t = -b - sqrt(max(disc, 0.0));
  bool hit = disc > 0.0 && t > 0.0;

  // Surface point (or the nearest point of the ray, for the sky), computed for every pixel so that the
  // texture derivatives below stay defined.
  vec3 p = normalize(hit ? ro + rd * t : ro + rd * max(-b, 0.0));
  vec3 body = uEnu * p;
  float lat = asin(clamp(body.z, -1.0, 1.0));
  float lon = atan(body.y, body.x);
  vec2 uv = vec2(lon / (2.0 * PI) + 0.5, 0.5 - lat / PI);
  // Equirectangular seam: take the derivative from whichever of two wrapped coordinates is continuous here.
  vec2 uvb = vec2(fract(uv.x + 0.5), uv.y);
  vec2 dx = dFdx(uv), dy = dFdy(uv), dxb = dFdx(uvb), dyb = dFdy(uvb);
  if (abs(dxb.x) < abs(dx.x)) dx.x = dxb.x;
  if (abs(dyb.x) < abs(dy.x)) dy.x = dyb.x;
  vec3 photoRaw = textureGrad(uImg, uv, dx, dy).rgb;
  vec3 photo = toLinear(photoRaw);
  float water = 1.0 - texture(uMask, uv).r;

  vec3 col = vec3(0.0);
  float sunUp = dot(p, uSun);
  if (hit) {
    // Where the photograph has no data (the polar night), keep the drawing.
    // (Tested on the encoded value: the darkest open ocean is about 0.06 there, the missing polar night 0.)
    float has = smoothstep(0.008, 0.03, max(photoRaw.r, max(photoRaw.g, photoRaw.b))) * uMix;
    vec3 albedo = photo;
    if (has < 0.999) albedo = mix(drawnEarth(body, lat, uv), photo, has);
    float light = smoothstep(-0.08, 0.5, sunUp);
    col = albedo * (0.04 + 1.15 * light);
    // Sunglint on open water.
    float bright = dot(albedo, vec3(0.33));
    float glint = pow(max(dot(reflect(-uSun, p), -rd), 0.0), 120.0) * water * (1.0 - smoothstep(0.05, 0.25, bright));
    col += vec3(0.9, 0.85, 0.75) * glint * 0.35;
    // The air between the camera and the ground: a little blue everywhere, much more at a grazing angle.
    float mu = clamp(dot(p, -rd), 0.0, 1.0);
    float haze = 0.06 + 0.8 * pow(1.0 - mu, 6.0);
    col = mix(col, vec3(0.22, 0.42, 0.95) * (0.15 + 0.85 * light), haze);
  }
  if (!hit && -b > 0.0) {
    // The limb: light scattered by the air along a ray that grazes the Earth at height h.
    float h = sqrt(max(dot(ro, ro) - b * b, 0.0)) - 1.0;
    float a = exp(-max(h, 0.0) / H);
    float lit = smoothstep(-0.25, 0.3, sunUp);
    col = (vec3(0.16, 0.36, 1.0) * a * 1.6 + vec3(0.85, 0.92, 1.0) * pow(a, 5.0) * 1.1) * lit;
  }
  col = col / (1.0 + col * 0.35);
  outColor = vec4(pow(col, vec3(1.0 / 2.2)), 1.0);
}
`;

/** Shared by the object and shadow passes: the open truss lattice. Returns false where there is no member. */
const LATTICE = /* glsl */ `
bool latticeMember(vec2 uv, vec2 aux) {
  float bay = aux.x, h = aux.y;
  float w = max(h * 0.055, 0.035);
  if (uv.y < w || uv.y > h - w) return true;
  float u = uv.x / bay;
  float post = abs(fract(u + 0.5) - 0.5) * bay;
  if (post < w * 0.5) return true;
  float diag = abs(fract(u) - clamp(uv.y / h, 0.0, 1.0)) * bay;
  return diag < w * 0.55;
}
`;

export const OBJ_VS = /* glsl */ `#version 300 es
in vec3 aPos;
in vec3 aNor;
in vec3 aCol;
in float aMat;
in vec2 aUv;
in vec2 aAux;
uniform mat4 uMV;
uniform mat4 uP;
uniform vec2 uJitter;
out vec3 vN;
out vec3 vV;
out vec3 vCol;
out vec2 vUv;
out vec2 vAux;
flat out int vMat;
void main() {
  vec4 v = uMV * vec4(aPos, 1.0);
  vN = mat3(uMV) * aNor;
  vV = v.xyz;
  vCol = aCol;
  vUv = aUv;
  vAux = aAux;
  vMat = int(aMat + 0.5);
  gl_Position = uP * v;
  gl_Position.xy += uJitter * gl_Position.w;
}
`;

export const OBJ_FS = /* glsl */ `#version 300 es
precision highp float;
precision highp sampler2DShadow;
in vec3 vN;
in vec3 vV;
in vec3 vCol;
in vec2 vUv;
in vec2 vAux;
flat in int vMat;
out vec4 outColor;
uniform vec3 uSunV;         // towards the Sun, view space
uniform vec3 uEarthV;       // towards the Earth, view space
uniform mat4 uLight;        // view space → shadow map (0..1)
uniform sampler2DShadow uShadow;
uniform float uTexel;       // one shadow-map texel, in metres
uniform float uLdr;         // 1 when the result is stored as 8-bit (no float targets): tone-map here
${LATTICE}

float hash2(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }

/** Coverage of thin lines (width w, every period), fading to their average when they are finer than a pixel. */
float lines(float x, float period, float w) {
  float fw = fwidth(x);
  float d = abs(fract(x / period + 0.5) - 0.5) * period;
  float aa = 1.0 - smoothstep(w * 0.5 - fw * 0.5, w * 0.5 + fw * 0.5, d);
  float avg = clamp(w / period, 0.0, 1.0);
  return mix(aa, avg, smoothstep(0.25, 1.0, fw / period));
}

const vec2 POISSON[12] = vec2[](
  vec2(-0.326, -0.406), vec2(-0.840, -0.074), vec2(-0.696, 0.457), vec2(-0.203, 0.621),
  vec2(0.962, -0.195), vec2(0.473, -0.480), vec2(0.519, 0.767), vec2(0.185, -0.893),
  vec2(0.507, 0.064), vec2(0.896, 0.412), vec2(-0.322, -0.933), vec2(-0.792, -0.598));

float sunShadow(vec3 n) {
  float ndl = dot(n, uSunV);
  vec3 p = vV + n * uTexel * 1.5 + uSunV * uTexel * 0.5;
  vec4 l = uLight * vec4(p, 1.0);
  vec3 s = l.xyz / l.w;
  if (any(lessThan(s, vec3(0.0))) || any(greaterThan(s, vec3(1.0)))) return 1.0;
  float bias = 0.00012 + 0.0004 * (1.0 - clamp(abs(ndl), 0.0, 1.0));
  float acc = 0.0;
  vec2 ts = vec2(textureSize(uShadow, 0));
  for (int i = 0; i < 12; i++) acc += texture(uShadow, vec3(s.xy + POISSON[i] * 1.6 / ts, s.z - bias));
  return acc / 12.0;
}

void main() {
  if (vMat == 3 && !latticeMember(vUv, vAux)) discard;
  vec3 n = normalize(vN);
  vec3 v = normalize(-vV);
  if (dot(n, v) < 0.0) n = -n;
  vec3 albedo = pow(vCol, vec3(2.2));
  float spec = 0.04;     // specular strength
  float shin = 24.0;
  float metal = 0.0;     // tint the highlight with the albedo
  float env = 0.0;       // mirror reflection of the Earth below

  if (vMat == 1 || (vMat == 9 && fract(vUv.x / vAux.x) < 0.5)) {
    // Solar cells under glass: near-black blue, a fine grid of cells, the gaps between panels.
    float cell = vMat == 9 ? 0.07 : vAux.y;
    float pitch = vMat == 9 ? 0.5 : vAux.x;
    float grid = max(lines(vUv.x, cell, cell * 0.08), lines(vUv.y, cell, cell * 0.08));
    float gap = lines(vUv.y, pitch, 0.018);
    albedo = vec3(0.008, 0.011, 0.03) + vec3(0.03, 0.032, 0.036) * grid;
    albedo = mix(albedo, vec3(0.45, 0.3, 0.1), gap * (vMat == 9 ? 0.0 : 0.6));
    spec = 1.6;
    shin = 360.0;
    env = 1.0;
  } else if (vMat == 2) {
    albedo *= 0.9 + 0.1 * lines(vUv.y, vAux.x, 0.03);
    spec = 0.06;
    shin = 14.0;
  } else if (vMat == 3) {
    spec = 0.35;
    shin = 30.0;
    metal = 0.6;
  } else if (vMat == 4) {
    // Insulation blankets: panel seams, and a little unevenness in each panel.
    float seam = max(lines(vUv.x, vAux.x, 0.035), lines(vUv.y, vAux.y, 0.035));
    vec2 cellId = floor(vUv / max(vAux, vec2(0.01)));
    albedo *= (0.93 + 0.07 * hash2(cellId)) * (1.0 - 0.3 * seam);
    spec = 0.03;
    shin = 10.0;
  } else if (vMat == 5) {
    vec2 cid = floor(vUv * vec2(5.0, 3.0));
    float h = hash2(cid);
    n = normalize(n + 0.35 * vec3(hash2(cid + 1.7) - 0.5, h - 0.5, hash2(cid + 4.1) - 0.5));
    albedo *= 0.5 + 0.35 * h;
    spec = 1.4;
    shin = 40.0;
    metal = 1.0;
  } else if (vMat == 6 || vMat == 9) {
    albedo = vec3(0.86) * (1.0 - 0.12 * lines(vUv.x, 0.25, 0.03));
    spec = 0.08;
    shin = 30.0;
  } else if (vMat == 7) {
    spec = 0.25;
    shin = 90.0;
  } else if (vMat == 8) {
    spec = 0.6;
    shin = 140.0;
    env = 0.5;
  } else if (vMat == 10) {
    spec = 0.6;
    shin = 36.0;
    metal = 0.7;
  } else if (vMat == 11) {
    // The name: satin white paint, its chamfered edges bare metal.
    bool edge = vAux.x > 1.5;
    albedo = edge ? vec3(0.62, 0.63, 0.65) : vec3(0.78, 0.78, 0.76);
    spec = edge ? 1.2 : 0.18;
    shin = edge ? 70.0 : 40.0;
    metal = edge ? 0.8 : 0.0;
  }

  float ndl = dot(n, uSunV);
  float sh = ndl > 0.0 ? sunShadow(n) : 0.0;
  vec3 sun = vec3(1.0, 0.97, 0.92) * 3.4;
  // The Earth below fills nearly half the sky: a broad, bluish light from underneath.
  float up = 0.5 + 0.5 * dot(n, uEarthV);
  vec3 earth = vec3(0.4, 0.5, 0.66) * 0.62 * up * up;

  vec3 h = normalize(uSunV + v);
  float fres = 0.04 + 0.96 * pow(1.0 - max(dot(n, v), 0.0), 5.0);
  vec3 tint = mix(vec3(1.0), albedo / max(max(albedo.r, max(albedo.g, albedo.b)), 0.01), metal);
  vec3 col = albedo * (sun * max(ndl, 0.0) * sh * (1.0 - metal * 0.5) + earth);
  col += sun * tint * spec * (shin + 8.0) / 25.0 * pow(max(dot(n, h), 0.0), shin) * sh * step(0.0, ndl) * (0.3 + 0.7 * fres);
  vec3 r = reflect(-v, n);
  col += env * fres * vec3(0.3, 0.38, 0.5) * 0.8 * smoothstep(-0.1, 0.4, dot(r, uEarthV));

  if (uLdr > 0.5) {
    col = (col * (2.51 * col + 0.03)) / (col * (2.43 * col + 0.59) + 0.14);
    col = pow(clamp(col, 0.0, 1.0), vec3(1.0 / 2.2));
  }
  outColor = vec4(col, 1.0);
}
`;

export const SHADOW_VS = /* glsl */ `#version 300 es
in vec3 aPos;
in float aMat;
in vec2 aUv;
in vec2 aAux;
uniform mat4 uLightMV;
out vec2 vUv;
out vec2 vAux;
flat out int vMat;
void main() {
  vUv = aUv;
  vAux = aAux;
  vMat = int(aMat + 0.5);
  gl_Position = uLightMV * vec4(aPos, 1.0);
}
`;

export const SHADOW_FS = /* glsl */ `#version 300 es
precision highp float;
in vec2 vUv;
in vec2 vAux;
flat in int vMat;
${LATTICE}
void main() {
  if (vMat == 3 && !latticeMember(vUv, vAux)) discard;
}
`;

/** Adds one jittered pass into the running sum. */
export const ACCUM_FS = /* glsl */ `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 outColor;
uniform sampler2D uPass;
void main() { outColor = texture(uPass, vUv); }
`;

/** The averaged objects over the Earth: premultiplied, tone-mapped (unless already), gamma-encoded. */
export const COMPOSITE_FS = /* glsl */ `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 outColor;
uniform sampler2D uSum;
uniform float uCount;
uniform float uLdr;
void main() {
  vec4 s = texture(uSum, vUv) / uCount;
  if (s.a < 0.002) discard;
  if (uLdr > 0.5) { outColor = s; return; }
  vec3 c = s.rgb / s.a;
  c = (c * (2.51 * c + 0.03)) / (c * (2.43 * c + 0.59) + 0.14);
  c = pow(clamp(c, 0.0, 1.0), vec3(1.0 / 2.2));
  outColor = vec4(c * s.a, s.a);
}
`;
