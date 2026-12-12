/**
 * SVG markup for the parts of the nozzle-bench figure that are rebuilt when a driving dimension moves. The live
 * figure writes these strings into its groups (`innerHTML` on an SVG `<g>`), so React never re-renders per frame;
 * the same strings are rendered on the first pass so the figure is complete before any script runs.
 */
import { dotsSvg, fadedSvg, lineSvg, solidSvg, type SolidPaths } from "../lib/iso";
import { CALIPER_ART, STATIC, beamTicks, partArt, ruleTicks, wheelTurn, type PartArt } from "./_nozzle-bench-art";

const noOutline = (paths: SolidPaths): SolidPaths => ({ ...paths, outline: "" });
/** A solid whose fill has a hole in it (the exit lip): its fill is drawn even-odd. */
const ringSvg = (paths: SolidPaths, style: Parameters<typeof solidSvg>[1]) => solidSvg(paths, style).replace('class="iso-fill"', 'class="iso-fill" fill-rule="evenodd"');
/**
 * The inside of the chamber is a cavity: its tones are the kit's own, pulled toward the halo colour (dark in both
 * themes), so the hollow reads as hollow. The figure's wrapper captures the kit's tokens as --nb-* first.
 */
const CAVITY = [
  "--anatomy-top: color-mix(in srgb, var(--nb-top) 86%, var(--nb-ink))",
  "--anatomy-shade-3: color-mix(in srgb, var(--nb-s3) 82%, var(--nb-ink))",
  "--anatomy-shade-2: color-mix(in srgb, var(--nb-s2) 78%, var(--nb-ink))",
  "--anatomy-shade-1: color-mix(in srgb, var(--nb-s1) 74%, var(--nb-ink))",
  "--anatomy-shade-0: color-mix(in srgb, var(--nb-s0) 70%, var(--nb-ink))",
  "--anatomy-paper: color-mix(in srgb, var(--nb-s0) 70%, var(--nb-ink))",
].join(";");
export const CAPTURE = {
  "--nb-top": "var(--anatomy-top)",
  "--nb-s3": "var(--anatomy-shade-3)",
  "--nb-s2": "var(--anatomy-shade-2)",
  "--nb-s1": "var(--anatomy-shade-1)",
  "--nb-s0": "var(--anatomy-shade-0)",
  "--nb-ink": "var(--anatomy-halo)",
};
const cavity = (inner: string) => `<g style="${CAVITY}">${inner}</g>`;
const clip = (id: string, d: string) => `<clipPath id="${id}"><path d="${d}"/></clipPath>`;

/** The thrust chamber, whole or sectioned. `id` makes the clip ids unique per figure. */
export function partMarkup(art: PartArt, id: string) {
  const out: string[] = [];
  const bolts = (keep: (y: number) => boolean) =>
    art.bolts
      .filter((b) => keep(b.y))
      .map((b) => solidSvg(b.washer, { tone: "mid", crease: "none" }) + solidSvg(b.head, { tone: "mid", crease: "faint" }))
      .join("");
  if (art.kind === "whole") {
    out.push(`<defs>${clip(`${id}-mouth`, art.mouth)}</defs>`);
    out.push(solidSvg(art.flange, { tone: "hi", crease: "faint" }));
    out.push(bolts(() => true));
    out.push(solidSvg(noOutline(art.body), { tone: "hi", crease: "none" }));
    out.push(lineSvg(art.body.outline, { tone: "lit" }));
    out.push(`<g clip-path="url(#${id}-mouth)">${cavity(solidSvg(noOutline(art.mouthInside), { tone: "hi", crease: "none" }))}</g>`);
    out.push(ringSvg(art.lip, { tone: "hi", crease: "faint" }));
    return out.join("");
  }
  out.push(`<defs>${clip(`${id}-ib`, art.innerBottom)}${clip(`${id}-ot`, art.outerTop)}${clip(`${id}-fl`, art.flangeClip)}${clip(`${id}-lp`, art.lipClip)}</defs>`);
  out.push(`<g clip-path="url(#${id}-fl)">${solidSvg(art.flange, { tone: "hi", crease: "faint" })}${bolts((y) => y < 0)}</g>`);
  out.push(`<g clip-path="url(#${id}-ib)">${cavity(solidSvg(noOutline(art.inner), { tone: "hi", crease: "none" }))}</g>`);
  out.push(`<g clip-path="url(#${id}-ot)">${solidSvg(art.body, { tone: "hi", crease: "none" })}</g>`);
  out.push(`<g clip-path="url(#${id}-lp)">${ringSvg(art.lip, { tone: "hi", crease: "faint" })}</g>`);
  out.push(solidSvg(art.lower, { tone: "hi", crease: "none" }));
  out.push(solidSvg(art.rod, { tone: "mid", crease: "none" }));
  out.push(solidSvg(art.collar, { tone: "mid", crease: "faint" }));
  out.push(solidSvg(art.ball, { tone: "mid", crease: "none" }));
  out.push(solidSvg(art.upper, { tone: "hi", crease: "none" }));
  out.push(lineSvg(art.upperContour + art.lowerContour, { tone: "lit" }));
  return out.join("");
}

export const buildPart = (eps: number, pct: number, cut: boolean, id: string, draft = false) => {
  const art = partArt(eps, pct, cut, draft);
  return { art, markup: partMarkup(art, id) };
};

/** The caliper beam around the slider, for a slider lifted `lift` throat radii. */
export function beamMarkup(lift: number) {
  const z0 = STATIC.CLEAR + lift;
  const z1 = z0 + STATIC.SLIDER_H;
  return {
    below: solidSvg(CALIPER_ART.beamBelow(z0 + 0.3), { tone: "mid", crease: "none" }),
    above: solidSvg(CALIPER_ART.beamAbove(z1 - 0.3), { tone: "mid", crease: "faint" }),
  };
}

export function ticksMarkup(Dt: number, lift: number) {
  const rule = ruleTicks(Dt);
  const from = STATIC.CLEAR + lift;
  const beam = beamTicks(Dt, from, from + STATIC.SLIDER_H);
  const faint = (d: string, alpha: number) => (alpha > 0.02 && d ? `<g opacity="${alpha}">${lineSvg(d, { tone: "lo" })}</g>` : "");
  return {
    rule: faint(rule.fine, rule.fineAlpha) + lineSvg(rule.mid, { tone: "lo" }) + lineSvg(rule.big, { tone: "mid" }) + lineSvg(rule.zero, { tone: "hi" }),
    beam: faint(beam.fine, beam.fineAlpha) + lineSvg(beam.big, { tone: "lo" }),
  };
}

export function wheelMarkup(index: number, turn: number) {
  const { ribs, index: pointer } = wheelTurn(index, turn);
  return fadedSvg(ribs, { tone: "lo" }) + lineSvg(pointer, { tone: "hi", free: "end" });
}

export const dots = dotsSvg;
