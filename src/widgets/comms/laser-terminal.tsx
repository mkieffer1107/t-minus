import { memo, useCallback, useEffect, useRef, useState, type MutableRefObject } from "react";
import { Figure, M, Readout, Segmented, Slider, Toggle } from "../lib";
import { follow, useInView, useLoop, useStillness, type Point3 } from "../lib/iso";
import { APERTURE_X, ART, BEAM_START, CARD_CLIP, CARD_FACE, CARD_FAR, CARD_NEAR, HEIGHT, RECEIVER, WIDTH, ZB, at, fsmMirror, quadSpot, shiftOf, spotPath } from "./_laser-terminal-geometry";
import { LINKS, LINK_ORDER, fractionText, lengthText, linkState, type LinkKey } from "./_laser-terminal-model";

/**
 * A laser communication terminal with its cover off, on an optical bench, aimed at a target card across the
 * bench. The aperture sets the divergence and so the spot on the card; the link sets the range (the card's place
 * on the rail is a logarithmic stand-in for it); a pointing error walks the spot off the receiver's ring, and with
 * tracking on the fast steering mirror tilts to bring it back. Every number comes from `_laser-terminal-model.ts`.
 */

/** Drawn spot radius per microradian per unit of drawn distance (the drawing's angular exaggeration). */
const K = 0.0065;
/** The pointing error lies in this direction on the card: up and to the side. */
const ERR: [number, number] = [Math.cos(0.5), Math.sin(0.5)];
/** Mirror tilt per microradian of correction, in the drawing (exaggerated so it can be seen). */
const TILT = 0.012;
/** Quad-cell spot offset per microradian of residual error. */
const QC = 0.16;

const cardXOf = (key: LinkKey) => {
  const t = (Math.log10(LINKS[key].km) - 3) / (Math.log10(LINKS.moon.km) - 3);
  return CARD_NEAR + (CARD_FAR - CARD_NEAR) * t;
};

interface Nodes {
  card: SVGGElement | null;
  spotFill: SVGPathElement | null;
  spotCore: SVGPathElement | null;
  spotRing: SVGPathElement | null;
  beam: SVGPathElement | null;
  fsm: SVGGElement | null;
  quadFill: SVGPathElement | null;
  quadRing: SVGPathElement | null;
}

/** On a phone the bench runs out of the frame on both sides so the terminal itself is larger; the card stays whole. */
const STRETCH = "@media (max-width: 520px) { .lt-stage { margin: 0 calc(-1 * var(--w-stage-x)) -0.4rem; } .lt-stage .iso-svg { width: 122%; margin: -1% -11% -4%; } }";
const html = (s: string) => ({ __html: s });
const SPOT_FILL = { fill: "var(--anatomy-lit)", fillOpacity: 0.16, stroke: "none" };
const SPOT_CORE = { fill: "var(--anatomy-lit)", fillOpacity: 0.22, stroke: "none" };

const Drawing = memo(function Drawing({ nodes }: { nodes: MutableRefObject<Nodes> }) {
  const n = nodes.current;
  return (
    <svg
      className="iso-svg"
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      role="img"
      aria-label="A laser communication terminal with its cover off on an optical breadboard: a sectioned telescope on a two-axis gimbal, a fast steering mirror, a dichroic cube, a beam-splitter cube feeding a quadrant tracking detector and a receive fiber, and the transmit laser. Across the bench a target card on a rail shows the beam's spot around a small ring that stands for the receiving telescope."
      focusable="false"
    >
      <defs>
        <clipPath id="lt-card-clip">
          <path d={CARD_CLIP} />
        </clipPath>
      </defs>
      <g dangerouslySetInnerHTML={html(ART.base)} />
      <g ref={(el) => void (n.card = el)}>
        <g dangerouslySetInnerHTML={html(ART.card)} />
        <g clipPath="url(#lt-card-clip)">
          <path ref={(el) => void (n.spotFill = el)} style={SPOT_FILL} d="" />
          <path ref={(el) => void (n.spotCore = el)} style={SPOT_CORE} d="" />
        </g>
        <g dangerouslySetInnerHTML={html(RECEIVER)} />
        <g clipPath="url(#lt-card-clip)">
          <path ref={(el) => void (n.spotRing = el)} className="iso-line" data-tone="lit" d="" />
        </g>
      </g>
      <g dangerouslySetInnerHTML={html(ART.gimbalBack)} />
      <g dangerouslySetInnerHTML={html(ART.telescope)} />
      <g dangerouslySetInnerHTML={html(ART.rays)} />
      <path ref={(el) => void (n.beam = el)} className="iso-line" data-tone="lit" d="" />
      <g dangerouslySetInnerHTML={html(ART.nearArm)} />
      <g dangerouslySetInnerHTML={html(ART.optics)} />
      <g ref={(el) => void (n.fsm = el)} />
      <path ref={(el) => void (n.quadFill = el)} style={SPOT_CORE} d="" />
      <g dangerouslySetInnerHTML={html(ART.beamsTop)} />
      <path ref={(el) => void (n.quadRing = el)} className="iso-line" data-tone="lit" d="" />
    </svg>
  );
});

interface Shown {
  theta: string;
  spot: string;
  fraction: string;
  pointAhead: string;
}

const µ = (rad: number, digits = 1) => `${(rad * 1e6).toFixed(digits)} µrad`;

function shownOf(d: number, key: LinkKey, residual: number): Shown {
  const s = linkState(d, LINKS[key], residual * 1e-6);
  return {
    theta: µ(s.theta),
    spot: lengthText(s.spot),
    fraction: `${fractionText(s.fraction)}${s.lossDb >= 0.05 ? ` (−${s.lossDb.toFixed(1)} dB)` : ""}`,
    pointAhead: µ(s.pointAhead, 0),
  };
}

export default function LaserTerminal() {
  const still = useStillness();
  const [aperture, setAperture] = useState(10);
  const [link, setLink] = useState<LinkKey>("moon");
  const [error, setError] = useState(6);
  const [track, setTrack] = useState(false);
  const [shown, setShown] = useState<Shown>(() => shownOf(0.1, "moon", 6));
  const stage = useRef<HTMLDivElement>(null);
  const inView = useInView(stage);
  const nodes = useRef<Nodes>({ card: null, spotFill: null, spotCore: null, spotRing: null, beam: null, fsm: null, quadFill: null, quadRing: null });
  const sim = useRef({
    cardX: cardXOf("moon"),
    theta: 0,
    error: 6,
    correction: 0,
    target: { cardX: cardXOf("moon"), d: 0.1, error: 6, track: false, link: "moon" as LinkKey },
    built: "",
    first: true,
    since: 1,
  });
  sim.current.target = { cardX: cardXOf(link), d: aperture / 100, error, track, link };

  const tick = useCallback((dt: number, calm: boolean) => {
    const s = sim.current;
    const n = nodes.current;
    const t = s.target;
    const thetaTarget = (1.55e-6 / (Math.PI * (t.d / 2))) * 1e6;
    if (s.first) {
      s.theta = thetaTarget;
      s.cardX = t.cardX;
      s.error = t.error;
      s.correction = t.track ? t.error : 0;
    }
    s.cardX = follow(s.cardX, t.cardX, dt, 0.35, calm);
    s.theta = follow(s.theta, thetaTarget, dt, 0.2, calm);
    s.error = follow(s.error, t.error, dt, 0.15, calm);
    // The tracking loop: the mirror takes up the error over a fraction of a second (slowed so it can be watched).
    s.correction = follow(s.correction, t.track ? s.error : 0, dt, 0.3, calm);
    const residual = s.error - s.correction;

    // Card on its carriage, spot on the card.
    const dx = s.cardX - CARD_NEAR;
    const [sx, sy] = shiftOf([dx, 0, 0]);
    n.card?.setAttribute("transform", `translate(${sx.toFixed(2)} ${sy.toFixed(2)})`);
    const dist = APERTURE_X - (CARD_FACE + dx);
    const w = K * s.theta * dist;
    const off = K * residual * dist;
    const cy = off * ERR[0];
    const cz = off * ERR[1];
    n.spotFill?.setAttribute("d", spotPath(cy, cz, w));
    n.spotCore?.setAttribute("d", spotPath(cy, cz, w * 0.5));
    n.spotRing?.setAttribute("d", spotPath(cy, cz, w));
    const end = at([CARD_FACE + dx, cy, ZB + cz] as Point3);
    const start = at(BEAM_START);
    n.beam?.setAttribute("d", `M${start[0].toFixed(1)} ${start[1].toFixed(1)}L${end[0].toFixed(1)} ${end[1].toFixed(1)}`);

    // Fast steering mirror: tilted by the correction, about both axes.
    const tH = -TILT * s.correction * ERR[0];
    const tV = -TILT * s.correction * ERR[1];
    const key = `${tH.toFixed(4)}:${tV.toFixed(4)}`;
    if (n.fsm && key !== s.built) {
      n.fsm.innerHTML = fsmMirror(tH, tV);
      s.built = key;
    }
    // The quad cell sees the incoming beacon off center by the residual error.
    const qy = QC * residual * ERR[0];
    const qz = QC * residual * ERR[1];
    n.quadFill?.setAttribute("d", quadSpot(qy, qz, 1.1));
    n.quadRing?.setAttribute("d", quadSpot(qy, qz, 1.1));
    s.first = false;

    s.since += dt;
    const settled = s.cardX === t.cardX && s.theta === thetaTarget && s.error === t.error && s.correction === (t.track ? t.error : 0);
    if (s.since > 0.1 || settled) {
      s.since = 0;
      const next = shownOf(t.d, t.link, Math.abs(residual) < 0.05 ? 0 : residual);
      setShown((prev) => (prev.theta === next.theta && prev.spot === next.spot && prev.fraction === next.fraction && prev.pointAhead === next.pointAhead ? prev : next));
    }
    return !settled;
  }, []);

  const kick = useLoop(tick, inView);
  useEffect(() => {
    kick();
  }, [aperture, link, error, track, still, kick]);

  return (
    <Figure
      title="A laser terminal on the bench"
      readouts={
        <>
          <Readout label="Divergence θ" value={shown.theta} />
          <Readout label="Spot diameter at range" value={shown.spot} />
          <Readout label="Fraction of the beam on a 40 cm receiver" value={shown.fraction} tone="accent" />
          <Readout label={`Point-ahead, ${LINKS[link].vPerp.toFixed(1)} km/s`} value={shown.pointAhead} />
        </>
      }
      controls={
        <>
          <Slider label="Telescope aperture" value={aperture} min={5} max={22} step={1} unit="cm" format={(v) => v.toFixed(0)} onChange={setAperture} />
          <Segmented
            label="Link"
            value={link}
            onChange={setLink}
            options={LINK_ORDER.map((k) => ({ value: k, label: `${LINKS[k].label}, ${Math.round(LINKS[k].km).toLocaleString("en-US")} km` }))}
          />
          <Slider label="Pointing error" value={error} min={0} max={20} step={0.5} unit="µrad" format={(v) => v.toFixed(1)} onChange={setError} />
          <Toggle label="Track" checked={track} onChange={setTrack} />
        </>
      }
      caption={
        <>
          A 1,550 nm terminal with its cover off. Light from the partner enters the sectioned telescope, reflects from the
          primary and secondary mirrors, and leaves through the relay lens to the fast steering mirror; a beam-splitter cube
          sends part of it to the quadrant detector and the rest to the receive fiber, while the transmit laser joins the
          same path through the dichroic cube. The outgoing beam spreads at <M>{"\\theta = \\lambda/\\pi w_0"}</M>, with <M>{"w_0"}</M> half
          the aperture, so the spot on the card shows its size against the small ring of a 40 cm receiving telescope (drawn far
          larger than to scale; the card's place on the rail stands for the range). A pointing error moves the spot by <M>{"\\delta"}</M> and
          costs <M>{"8.7\\,(\\delta/\\theta)^2"}</M> dB; with tracking on, the quadrant detector sees the error and the mirror tilts to
          remove it (both tilts greatly exaggerated). The point-ahead angle <M>{"2v_\\perp/c"}</M> here uses <M>{"v_\\perp"}</M> = {LINKS[link].vPerp.toFixed(1)} km/s, {LINKS[link].why}.
        </>
      }
    >
      <div ref={stage} className="iso lt-stage" style={{ position: "relative", overflow: "hidden" }}>
        <style>{STRETCH}</style>
        <Drawing nodes={nodes} />
      </div>
    </Figure>
  );
}
