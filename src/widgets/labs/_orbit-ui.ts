/** Small view helpers shared by the orbit-lab widgets. */
import { useEffect, useRef, useState } from "react";

/** Is the element on screen? Animation loops pause when it is not. True during SSR/tests. */
export function useVisible<T extends Element = HTMLDivElement>() {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver((entries) => {
      const e = entries[entries.length - 1];
      if (e) setVisible(e.isIntersecting);
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, visible] as const;
}

/** A deterministic faint star field: [x, y, radius, opacity]. */
export function starField(n: number, w: number, h: number, seed = 7): [number, number, number, number][] {
  let s = seed >>> 0;
  const rnd = () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
  const out: [number, number, number, number][] = [];
  for (let i = 0; i < n; i++) out.push([rnd() * w, rnd() * h, 0.4 + rnd() * 0.8, 0.15 + rnd() * 0.35]);
  return out;
}

/** Round up to 1, 2 or 5 × 10ⁿ. */
export function niceCeil(x: number): number {
  if (!(x > 0)) return 1;
  const p = Math.pow(10, Math.floor(Math.log10(x)));
  const m = x / p;
  return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 5 ? 5 : 10) * p;
}

/** Distance in km for labels: "35,786 km", "1.4 km", "250 m". */
export function fmtKm(m: number): string {
  if (!Number.isFinite(m)) return "—";
  const a = Math.abs(m);
  // No sign on a value that rounds to zero: "0 m", never "−0 m".
  const sign = m < 0 && Math.round(a) > 0 ? "−" : "";
  // The steps are where the rounded value reaches the next one: "1.00 km" and never "1000 m".
  if (a < 999.5) return `${sign}${Math.round(a)} m`;
  if (a < 9995) return `${sign}${(a / 1000).toFixed(2)} km`;
  if (a < 99950) return `${sign}${(a / 1000).toFixed(1)} km`;
  return `${sign}${Math.round(a / 1000).toLocaleString("en-US")} km`;
}

/** Δv shown at a precision that matches its size. */
export function fmtDv(dv: number): string {
  if (!Number.isFinite(dv)) return "—";
  if (dv < 9.995) return dv.toFixed(2);
  if (dv < 99.95) return dv.toFixed(1);
  return Math.round(dv).toLocaleString("en-US");
}

/** Round Δv to the precision fmtDv shows, so what you see is what you burn. */
export function roundDv(dv: number): number {
  if (dv < 10) return Math.round(dv * 100) / 100;
  if (dv < 100) return Math.round(dv * 10) / 10;
  return Math.round(dv);
}
