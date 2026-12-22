import { useMemo, useState } from "react";
import { Figure, M, PlayControls, Readout, Segmented, Slider, formatNumber, useCanvas, usePlayback } from "../lib";
import { MU_KM, RE_KM, W_EARTH, footprintAngle } from "./_orbits3-shared";

/**
 * A Walker-delta constellation i:T/P/F on an Earth-fixed latitude–longitude map.
 * Circular orbits, spherical Earth, no J2 (all planes would precess together anyway).
 * Each map cell is shaded by how many satellites are above the minimum elevation.
 */

const D2R = Math.PI / 180;

interface Design {
  z: number; // altitude, km
  inc: number; // deg
  P: number; // planes
  S: number; // satellites per plane
  eps: number; // minimum elevation, deg
}

const PRESETS: Record<string, Design> = {
  starlink: { z: 550, inc: 53, P: 72, S: 22, eps: 25 },
  gps: { z: 20180, inc: 55, P: 6, S: 4, eps: 10 },
  geo: { z: 35786, inc: 0, P: 3, S: 1, eps: 10 },
};

interface Sat {
  lat: number;
  lon: number;
  x: number;
  y: number;
  z: number;
}

/** Earth-fixed unit vectors and sub-points of every satellite at time t (s). Phasing F = 1. */
function satellites(d: Design, t: number): Sat[] {
  const a = RE_KM + d.z;
  const n = Math.sqrt(MU_KM / (a * a * a));
  const T = d.P * d.S;
  const ci = Math.cos(d.inc * D2R);
  const si = Math.sin(d.inc * D2R);
  const spin = W_EARTH * t;
  const out: Sat[] = [];
  for (let p = 0; p < d.P; p++) {
    const raan = (2 * Math.PI * p) / d.P - spin; // node in the Earth-fixed frame
    const cO = Math.cos(raan);
    const sO = Math.sin(raan);
    for (let s = 0; s < d.S; s++) {
      const u = (2 * Math.PI * s) / d.S + (2 * Math.PI * p) / T + n * t;
      const cu = Math.cos(u);
      const su = Math.sin(u);
      const x = cO * cu - sO * su * ci;
      const y = sO * cu + cO * su * ci;
      const z = su * si;
      out.push({ x, y, z, lat: Math.asin(Math.max(-1, Math.min(1, z))), lon: Math.atan2(y, x) });
    }
  }
  return out;
}

interface Coverage {
  step: number; // cell size, deg
  nLat: number;
  nLon: number;
  count: Uint16Array;
  covered: number; // area fraction with ≥ 1 satellite
  meanInView: number; // over covered area
}

/** Count satellites in view of every map cell, touching only cells near each footprint. */
function coverage(sats: Sat[], lam: number): Coverage {
  const capFrac = (1 - Math.cos(lam)) / 2;
  const work = (n: number) => sats.length * capFrac * ((180 / n) * (360 / n)) * 1.4 + 1;
  let step = 2;
  for (const s of [2, 3, 4, 5, 6, 9, 10]) {
    step = s;
    if (work(s) < 9e5) break;
  }
  const nLat = Math.round(180 / step);
  const nLon = Math.round(360 / step);
  const count = new Uint16Array(nLat * nLon);
  const cosLam = Math.cos(lam);
  const latC = Array.from({ length: nLat }, (_, j) => (90 - (j + 0.5) * step) * D2R);
  const cosLat = latC.map(Math.cos);
  const sinLat = latC.map(Math.sin);
  const lonC = Array.from({ length: nLon }, (_, i) => (-180 + (i + 0.5) * step) * D2R);
  const cosLon = lonC.map(Math.cos);
  const sinLon = lonC.map(Math.sin);
  const stepR = step * D2R;
  for (const s of sats) {
    const j0 = Math.max(0, Math.floor((Math.PI / 2 - s.lat - lam) / stepR) - 1);
    const j1 = Math.min(nLat - 1, Math.ceil((Math.PI / 2 - s.lat + lam) / stepR) + 1);
    for (let j = j0; j <= j1; j++) {
      const cl = cosLat[j]!;
      const sl = sinLat[j]!;
      // longitude half-width of the cap at this latitude (whole row if near a pole)
      const half = cl < 0.02 || Math.abs(latC[j]!) + lam > Math.PI / 2 - 0.02 ? Math.PI : Math.min(Math.PI, lam / cl + stepR);
      const ic = Math.floor(((s.lon + Math.PI) / (2 * Math.PI)) * nLon);
      const w = half >= Math.PI ? nLon : Math.ceil(half / stepR) + 1;
      const iStart = half >= Math.PI ? 0 : ic - w;
      const iEnd = half >= Math.PI ? nLon - 1 : ic + w;
      for (let ii = iStart; ii <= iEnd; ii++) {
        const i = ((ii % nLon) + nLon) % nLon;
        const dot = cl * (cosLon[i]! * s.x + sinLon[i]! * s.y) + sl * s.z;
        if (dot >= cosLam) count[j * nLon + i]!++;
      }
    }
  }
  let area = 0;
  let cov = 0;
  let sum = 0;
  for (let j = 0; j < nLat; j++) {
    const w = cosLat[j]!;
    for (let i = 0; i < nLon; i++) {
      const c = count[j * nLon + i]!;
      area += w;
      if (c > 0) {
        cov += w;
        sum += w * c;
      }
    }
  }
  return { step, nLat, nLon, count, covered: cov / area, meanInView: cov > 0 ? sum / cov : 0 };
}

export default function ConstellationViewer({ preset: preset0 = "starlink" }: { preset?: string }) {
  const start = PRESETS[preset0] ?? PRESETS.starlink!;
  const [preset, setPreset] = useState<string>(PRESETS[preset0] ? preset0 : "starlink");
  const [d, setD] = useState<Design>(start);
  const set = (k: keyof Design) => (v: number) => {
    setPreset("custom");
    setD((o) => ({ ...o, [k]: v }));
  };
  const choose = (p: string) => {
    setPreset(p);
    if (PRESETS[p]) setD(PRESETS[p]!);
  };

  const a = RE_KM + d.z;
  const period = 2 * Math.PI * Math.sqrt((a * a * a) / MU_KM);
  const pb = usePlayback({ speed: period / 30 }); // one orbit every 30 s of wall-clock time
  const t = pb.t;

  const lam = footprintAngle(d.z, d.eps * D2R);
  const sats = useMemo(() => satellites(d, t), [d, t]);
  const cov = useMemo(() => coverage(sats, lam), [sats, lam]);

  // ground track of one satellite over one orbit
  const track = useMemo(() => {
    const pts: [number, number][] = [];
    for (let k = 0; k <= 160; k++) {
      const tt = t + (period * k) / 160;
      const s = satellites({ ...d, P: 1, S: 1 }, tt)[0]!;
      pts.push([s.lon, s.lat]);
    }
    return pts;
  }, [d, t, period]);

  const canvas = useCanvas(
    ({ ctx, width, height, colors }) => {
      const W = width;
      const H = height;
      const X = (lon: number) => ((lon + Math.PI) / (2 * Math.PI)) * W;
      const Y = (lat: number) => ((Math.PI / 2 - lat) / Math.PI) * H;
      ctx.fillStyle = colors.surface;
      ctx.fillRect(0, 0, W, H);
      // coverage cells
      const cw = W / cov.nLon;
      const ch = H / cov.nLat;
      // Cells meet on whole pixels of the canvas, whose scale need not be a whole number, so translucent fills leave no seams.
      const scale = ctx.getTransform().a;
      const snap = (v: number) => Math.round(v * scale) / scale;
      for (let j = 0; j < cov.nLat; j++) {
        const y0 = snap(j * ch);
        const y1 = snap((j + 1) * ch);
        for (let i = 0; i < cov.nLon; i++) {
          const c = cov.count[j * cov.nLon + i]!;
          if (c === 0) {
            ctx.globalAlpha = 0.16;
            ctx.fillStyle = colors.bad;
          } else {
            // saturates gently, so 3 and 15 satellites in view still look different
            ctx.globalAlpha = 0.12 + 0.58 * (1 - Math.exp(-c / 6));
            ctx.fillStyle = colors.accent2;
          }
          const x0 = snap(i * cw);
          ctx.fillRect(x0, y0, snap((i + 1) * cw) - x0, y1 - y0);
        }
      }
      ctx.globalAlpha = 1;
      // graticule
      ctx.strokeStyle = colors.grid;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let lon = -150; lon <= 150; lon += 30) {
        ctx.moveTo(X(lon * D2R), 0);
        ctx.lineTo(X(lon * D2R), H);
      }
      for (let lat = -60; lat <= 60; lat += 30) {
        ctx.moveTo(0, Y(lat * D2R));
        ctx.lineTo(W, Y(lat * D2R));
      }
      ctx.stroke();
      ctx.strokeStyle = colors.faint;
      ctx.beginPath();
      ctx.moveTo(0, Y(0));
      ctx.lineTo(W, Y(0));
      ctx.stroke();
      // ground track (break the line where it wraps)
      ctx.strokeStyle = colors.accent;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      for (let k = 0; k < track.length; k++) {
        const [lon, lat] = track[k]!;
        const prev = track[k - 1];
        if (!prev || Math.abs(lon - prev[0]) > Math.PI) ctx.moveTo(X(lon), Y(lat));
        else ctx.lineTo(X(lon), Y(lat));
      }
      ctx.stroke();
      // footprint of the tracked satellite
      const s0 = sats[0];
      if (s0) {
        ctx.strokeStyle = colors.accent;
        ctx.lineWidth = 1.4;
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        let prevLon: number | null = null;
        for (let k = 0; k <= 96; k++) {
          const th = (2 * Math.PI * k) / 96;
          const lat = Math.asin(Math.sin(s0.lat) * Math.cos(lam) + Math.cos(s0.lat) * Math.sin(lam) * Math.cos(th));
          let lon = s0.lon + Math.atan2(Math.sin(th) * Math.sin(lam) * Math.cos(s0.lat), Math.cos(lam) - Math.sin(s0.lat) * Math.sin(lat));
          lon = ((lon + 3 * Math.PI) % (2 * Math.PI)) - Math.PI;
          if (prevLon === null || Math.abs(lon - prevLon) > Math.PI) ctx.moveTo(X(lon), Y(lat));
          else ctx.lineTo(X(lon), Y(lat));
          prevLon = lon;
        }
        ctx.stroke();
        ctx.setLineDash([]);
      }
      // satellites
      const r = sats.length > 600 ? 1.6 : sats.length > 100 ? 2.2 : 3.4;
      ctx.fillStyle = colors.fg;
      ctx.globalAlpha = sats.length > 600 ? 0.75 : 1;
      for (const s of sats) {
        ctx.beginPath();
        ctx.arc(X(s.lon), Y(s.lat), r, 0, 2 * Math.PI);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (s0) {
        ctx.fillStyle = colors.accent;
        ctx.beginPath();
        ctx.arc(X(s0.lon), Y(s0.lat), r + 2.2, 0, 2 * Math.PI);
        ctx.fill();
      }
      // latitudes last, on a rim of the paper's color, or the satellites and the blue hide them
      ctx.font = "11px ui-monospace, monospace";
      ctx.lineJoin = "round";
      ctx.lineWidth = 4;
      ctx.strokeStyle = colors.surface;
      ctx.fillStyle = colors.muted;
      for (const lat of [60, 30, 0, -30, -60]) {
        const label = `${formatNumber(lat)}°`;
        ctx.strokeText(label, 4, Y(lat * D2R) - 3);
        ctx.fillText(label, 4, Y(lat * D2R) - 3);
      }
    },
    [cov, sats, track, lam],
  );

  const T = d.P * d.S;
  return (
    <Figure
      title="Constellation designer"
      caption={
        <>
          Each cell of this Earth-fixed map is shaded by how many satellites it can see above the minimum elevation; red means none. One
          satellite is drawn in orange, with its footprint (dashed) and its ground track over the next orbit. Start from Starlink's
          first shell, then lower the number of planes or raise the elevation mask and watch holes open. Try the GPS and GEO presets and compare footprint sizes. Walker phasing F = 1, circular orbits, no coastlines drawn.
        </>
      }
      readouts={
        <>
          <Readout label={<>Walker <M>{"i{:}T/P/F"}</M></>} value={`${Math.round(d.inc)}°:${T}/${d.P}/1`} />
          <Readout label="Footprint radius" value={`${Math.round(lam * RE_KM).toLocaleString("en-US")} km (λ = ${(lam / D2R).toFixed(1)}°)`} />
          <Readout label="Surface covered now" value={cov.covered * 100} unit="%" sig={3} tone={cov.covered > 0.999 ? "good" : "accent"} />
          <Readout label="In view where covered" value={cov.meanInView} sig={2} />
        </>
      }
      controls={
        <>
          <Segmented
            label="Preset"
            value={preset}
            onChange={choose}
            options={[
              { value: "starlink", label: "Starlink shell 1" },
              { value: "gps", label: "GPS-like" },
              { value: "geo", label: "3 × GEO" },
              { value: "custom", label: "Custom" },
            ]}
          />
          <Slider label="Altitude z" value={d.z} onChange={set("z")} min={300} max={36000} log unit="km" format={(v) => Math.round(v).toLocaleString("en-US")} />
          <Slider label="Inclination" value={d.inc} onChange={set("inc")} min={0} max={100} step={1} unit="°" />
          <Slider label="Planes P" value={d.P} onChange={set("P")} min={1} max={72} step={1} />
          <Slider label="Satellites per plane" value={d.S} onChange={set("S")} min={1} max={40} step={1} />
          <Slider label="Minimum elevation" value={d.eps} onChange={set("eps")} min={0} max={45} step={1} unit="°" />
          <PlayControls playback={pb} label="Fly" />
        </>
      }
    >
      <canvas
        ref={canvas.ref}
        role="img"
        aria-label={`Coverage map: ${formatNumber(T, "int")} satellites at ${formatNumber(Math.round(d.z), "int")} km, ${Math.round(d.inc)} degrees inclination`}
        style={{ width: "100%", aspectRatio: "2 / 1", display: "block", borderRadius: 6 }}
      />
    </Figure>
  );
}
