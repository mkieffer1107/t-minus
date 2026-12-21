import { useMemo, useState } from "react";
import { C, C_LIGHT, Figure, M, Plot, Readout, Slider } from "../lib";

/**
 * One-way propagation delay between two ground points a given great-circle distance apart.
 *  fibre:      route factor × distance at 0.67 c (glass, refractive index ≈ 1.5; real routes are not straight)
 *  LEO lasers: up-leg + along the shell (arc scaled by (R+h)/R) via inter-satellite links + down-leg,
 *              each ground leg taken as h (straight up to a satellite overhead, straight down from one at the far end).
 *              Ignores slanted legs, switching and zig-zag routing.
 *  GEO:        bent pipe, user → satellite → gateway, both directly beneath (the minimum possible).
 */
const R_E = 6371;
const C_KM_S = C_LIGHT / 1000;
const GEO_H = 35786;
/** The greatest ground distance one GEO satellite can join, with both ends on its horizon: about 18,080 km. */
const GEO_REACH = 2 * R_E * Math.acos(R_E / (R_E + GEO_H));

export default function LatencyByRoute() {
  const [dist, setDist] = useState(6000);
  const [alt, setAlt] = useState(550);
  const [fac, setFac] = useState(1.3);

  const fibre = (d: number) => (d * fac) / (0.67 * C_KM_S) * 1000;
  const leo = (d: number) => ((d * (R_E + alt)) / R_E + 2 * alt) / C_KM_S * 1000;
  const geo = (2 * GEO_H) / C_KM_S * 1000;

  const curves = useMemo(() => {
    const f: [number, number][] = [];
    const l: [number, number][] = [];
    const g: [number, number][] = [];
    for (let i = 0; i <= 80; i++) {
      const d = (20000 * i) / 80;
      f.push([d, fibre(d)]);
      l.push([d, leo(d)]);
      if (d <= GEO_REACH) g.push([d, geo]);
    }
    return { f, l, g };
  }, [alt, fac]); // eslint-disable-line react-hooks/exhaustive-deps

  const denom = fac / 0.67 - (R_E + alt) / R_E;
  const cross = denom > 0 ? (2 * alt) / denom : Infinity;
  const tf = fibre(dist), tl = leo(dist);

  return (
    <Figure
      title="One-way latency: fiber, LEO lasers, GEO"
      caption={
        <>
          Fiber pays 1.5× in speed and a detour; LEO lasers pay a fixed <M>{"2h"}</M> of climbing and descending. Slide the ground distance
          and find where the lines cross, then raise the fiber route factor (real cables are not straight) and watch the
          crossover move. GEO is a flat 239 ms floor for any pair of points under one satellite, and a GEO satellite can't see two
          points more than about 18,000 km apart.
        </>
      }
      readouts={
        <>
          <Readout label="Fiber" value={tf} unit="ms" sig={3} />
          <Readout label="LEO via lasers" value={tl} unit="ms" sig={3} tone={tl < tf ? "good" : "default"} />
          {dist <= GEO_REACH ? (
            <Readout label="GEO bent pipe (min.)" value={geo} unit="ms" sig={3} tone="warn" />
          ) : (
            <Readout label="GEO bent pipe (min.)" value="out of reach" />
          )}
          <Readout label="LEO beats fiber beyond" value={Number.isFinite(cross) ? `${Math.round(cross).toLocaleString("en-US")} km` : "never"} />
        </>
      }
      controls={
        <>
          <Slider label="Ground distance" value={dist} onChange={setDist} min={500} max={20000} step={100} unit="km" />
          <Slider label="LEO altitude" value={alt} onChange={setAlt} min={340} max={1200} step={10} unit="km" />
          <Slider label="Fiber route factor" value={fac} onChange={setFac} min={1} max={1.6} step={0.05} format={(v) => `${v.toFixed(2)}×`} />
        </>
      }
    >
      <Plot
        height={300}
        x={{ label: "Great-circle distance (km)", domain: [0, 20000] }}
        y={{ label: "One-way latency (ms)", domain: [0, 280] }}
        series={[
          { points: curves.f, label: "Fiber (0.67c)", color: 2 },
          { points: curves.l, label: "LEO + inter-satellite lasers", color: 1 },
          { points: curves.g, label: "GEO bent pipe", color: 4, dashed: true },
        ]}
        markers={[
          { x: dist, y: tf, label: "", color: 2 },
          { x: dist, y: tl, label: "", color: 1 },
          ...(cross < 20000 ? [{ x: cross, y: fibre(cross), label: "", color: "var(--text-2)" }] : []),
        ]}
        // The name stands clear above both lines, which run together just past the point where they cross.
        overlay={({ sx, sy }) => {
          if (cross >= 20000) return null;
          const x = sx(cross), y = sy(fibre(cross));
          return (
            <g>
              <line x1={x} x2={x} y1={y - 7} y2={y - 46} stroke={C.muted} strokeWidth={1} />
              <text x={x + 4} y={y - 38} className="w-marker-label">crossover</text>
            </g>
          );
        }}
        lines={[{ x: dist, dashed: true }]}
        legend
      />
    </Figure>
  );
}
