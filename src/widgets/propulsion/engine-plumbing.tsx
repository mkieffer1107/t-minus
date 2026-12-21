import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import { Button, Figure, Readout, Segmented } from "../lib";
import { IsoFigure, asksForStillness, useInView, useLoop } from "../lib/iso";
import { BACK_SVG, HEIGHT, ITEMS, WIDTH, type Item } from "./_engine-plumbing-geometry";
import { CYCLES, ORDER, aboutPart, aboutPipe, fluidName, type CycleId, type Fluid, type PartId, type PipeId } from "./_engine-plumbing-model";

const LABEL =
  "A liquid rocket engine on a test stand with its whole feed system: a fuel tank at the upper left and an oxidizer tank at the upper right, the pumps and turbine on a shaft above the injector, the chamber and the nozzle firing down, and the pipes of the chosen engine cycle, tinted by what they carry.";

/** Fluid colors: the kit's red, blue and green, which the course's theme ties to series colors 1, 2 and 3. */
const WRAP: CSSProperties = {
  "--ep-fuel-tint": "color-mix(in srgb, var(--anatomy-red) 26%, var(--anatomy-shade-2))",
  "--ep-ox-tint": "color-mix(in srgb, var(--anatomy-blue) 26%, var(--anatomy-shade-2))",
  "--ep-gas-tint": "color-mix(in srgb, var(--anatomy-green) 26%, var(--anatomy-shade-2))",
  "--ep-mid": "var(--anatomy-mid)",
  "--ep-lo": "var(--anatomy-lo)",
  "--ep-faint": "var(--anatomy-faint)",
  "--ep-flow": "0",
  "--ep-flow-gas": "0",
  touchAction: "pan-y",
  position: "relative",
} as CSSProperties;

/**
 * Parts not in the current step or under the pointer step down one tone and lose their color, staying opaque (a
 * translucent part would show the parts behind it). The --ep-* tones are read on the wrapper.
 */
const DIM: CSSProperties = {
  "--anatomy-hi": "var(--ep-mid)",
  "--anatomy-mid": "var(--ep-lo)",
  "--anatomy-lo": "var(--ep-faint)",
  "--anatomy-dot": "var(--ep-lo)",
  "--anatomy-red": "var(--ep-faint)",
  "--anatomy-blue": "var(--ep-faint)",
  "--anatomy-green": "var(--ep-faint)",
  "--ep-fuel-tint": "var(--anatomy-shade-2)",
  "--ep-ox-tint": "var(--anatomy-shade-2)",
  "--ep-gas-tint": "var(--anatomy-shade-2)",
} as CSSProperties;

/** Screen px per second that the flow marks travel: liquids slowly, gases faster. */
const LIQUID_SPEED = 9;
const GAS_SPEED = 16;
const STEP_SECONDS = 4.5;
const FADE_OUT = 240;
const FADE_IN = 420;

const FLUID_KEY: Record<Fluid, { color: string; dash: string; cap?: "round" }> = {
  fuel: { color: "var(--anatomy-red)", dash: "5 4" },
  ox: { color: "var(--anatomy-blue)", dash: "5 4" },
  fuelGas: { color: "var(--anatomy-red)", dash: "0.01 4.5", cap: "round" },
  fuelRich: { color: "var(--anatomy-green)", dash: "6 6" },
  oxRich: { color: "var(--anatomy-green)", dash: "6 6" },
  helium: { color: "var(--anatomy-mid)", dash: "2 3" },
};

function Swatch({ fluid }: { fluid: Fluid }) {
  const k = FLUID_KEY[fluid];
  const rich = fluid === "fuelRich" ? "var(--anatomy-red)" : fluid === "oxRich" ? "var(--anatomy-blue)" : null;
  return (
    <svg width={26} height={8} viewBox="0 0 26 8" aria-hidden="true" style={{ flex: "none", overflow: "visible" }}>
      <path d="M1 4H25" stroke={k.color} strokeWidth={3} strokeDasharray={k.dash} strokeLinecap={k.cap ?? "butt"} fill="none" />
      {rich && <path d="M1 4H25" stroke={rich} strokeWidth={3} strokeDasharray="0 6.5 3 2.5" fill="none" />}
    </svg>
  );
}

function fluidsOf(id: CycleId): Fluid[] {
  const seen: Fluid[] = [];
  for (const link of CYCLES[id].links) if (link.pipe && !seen.includes(link.fluid)) seen.push(link.fluid);
  if (CYCLES[id].parts.includes("jacket") && !seen.includes("fuel")) seen.unshift("fuel");
  return seen;
}

export default function EnginePlumbing({ cycle: cycle0 = "gg" }: { cycle?: CycleId }) {
  const [cycle, setCycle] = useState<CycleId>(cycle0 in CYCLES ? cycle0 : "gg");
  const [leaving, setLeaving] = useState<CycleId | null>(null);
  const [entering, setEntering] = useState(false);
  const [step, setStep] = useState<number | null>(null);
  const [playing, setPlaying] = useState(false);
  const [hover, setHover] = useState<{ part: PartId; pipe?: PipeId } | null>(null);
  const [said, setSaid] = useState("");
  const [focused, setFocused] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const visible = useInView(stage);
  const c = CYCLES[cycle];

  /* --- choosing a cycle: the old parts fade out, then the new ones fade in --- */
  const choose = useCallback(
    (next: CycleId) => {
      if (next === cycle) return;
      setStep(null);
      setPlaying(false);
      setHover(null);
      if (asksForStillness()) {
        setLeaving(null);
        setEntering(false);
        setCycle(next);
      } else {
        setLeaving(cycle);
        setEntering(true);
        setCycle(next);
      }
      setSaid(`${CYCLES[next].label}. Turbine driven by ${CYCLES[next].drive}. Turbine exhaust: ${CYCLES[next].exhaust}.`);
    },
    [cycle],
  );
  useEffect(() => {
    if (!leaving && !entering) return;
    const a = window.setTimeout(() => setEntering(false), FADE_OUT + 20);
    const b = window.setTimeout(() => setLeaving(null), FADE_OUT + FADE_IN + 60);
    return () => {
      window.clearTimeout(a);
      window.clearTimeout(b);
    };
  }, [leaving, entering]);

  /* --- stepping along the flow --- */
  const go = useCallback(
    (to: number | null) => {
      setStep(to);
      setSaid(to === null ? "All flows shown." : `Step ${to + 1} of ${c.steps.length}. ${c.steps[to].say}`);
    },
    [c],
  );
  const next = useCallback(() => go(step === null ? 0 : (step + 1) % c.steps.length), [go, step, c]);
  const prev = useCallback(() => go(step === null ? c.steps.length - 1 : (step - 1 + c.steps.length) % c.steps.length), [go, step, c]);

  /* --- the loop: flow marks move, and Play advances the steps --- */
  const live = useRef({ flow: 0, gas: 0, clock: 0 });
  const playRef = useRef({ playing, next });
  playRef.current = { playing, next };
  const tick = useCallback((dt: number, calm: boolean) => {
    const root = stage.current;
    const s = live.current;
    if (calm) return false;
    s.flow = (s.flow + dt * LIQUID_SPEED) % 3600;
    s.gas = (s.gas + dt * GAS_SPEED) % 3600;
    root?.style.setProperty("--ep-flow", s.flow.toFixed(2));
    root?.style.setProperty("--ep-flow-gas", s.gas.toFixed(2));
    if (playRef.current.playing) {
      s.clock += dt;
      if (s.clock >= STEP_SECONDS) {
        s.clock = 0;
        playRef.current.next();
      }
    }
    return true;
  }, []);
  const kick = useLoop(tick, visible);
  useEffect(() => {
    // The flow marks never stop, so start the loop only where the drawing can be seen: useLoop stops it
    // when the drawing leaves the screen, and kicking it here then would start it again for nothing.
    if (visible && !asksForStillness()) kick();
  }, [kick, visible]);
  useEffect(() => {
    live.current.clock = 0;
  }, [step, playing]);

  const togglePlay = () => {
    if (playing) setPlaying(false);
    else {
      if (step === null) go(0);
      setPlaying(true);
    }
  };

  /* --- what is lit --- */
  const lit = useMemo(() => {
    if (hover) return { parts: new Set<PartId>(hover.pipe ? [] : [hover.part]), pipes: new Set<PipeId>(hover.pipe ? [hover.pipe] : []) };
    if (step === null) return null;
    const st = c.steps[step];
    const pipes = new Set<PipeId>();
    const parts = new Set<PartId>(st.parts);
    for (const index of st.links) {
      const link = c.links[index];
      if (link.pipe) pipes.add(link.pipe);
      for (const v of link.via ?? []) parts.add(v);
    }
    return { parts, pipes };
  }, [hover, step, c]);

  const styleOf = (item: Item): CSSProperties | null => {
    const here = item.cycles.includes(cycle);
    const was = leaving !== null && item.cycles.includes(leaving);
    if (!here && !was) return null;
    if (!here) return { opacity: 0, transition: `opacity ${FADE_OUT}ms ease-out`, pointerEvents: "none" };
    if (entering && !was) return { opacity: 0, pointerEvents: "none" };
    const on = !lit || (item.pipe ? lit.pipes.has(item.pipe) || lit.parts.has(item.part) : lit.parts.has(item.part));
    const fresh = leaving !== null && !was;
    return { ...(on ? {} : DIM), opacity: 1, transition: fresh ? `opacity ${FADE_IN}ms ease-in-out` : undefined };
  };

  /* --- pointing at parts --- */
  const announce = (target: { part: PartId; pipe?: PipeId } | null) => {
    setHover(target);
  };
  const onPointer = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch" && event.type === "pointermove") return;
    const node = (event.target as Element).closest?.("[data-part]") as SVGGElement | null;
    const part = (node?.dataset.part as PartId | undefined) ?? null;
    const pipe = (node?.dataset.pipe as PipeId | undefined) ?? undefined;
    if (!part || part === "stand") {
      if (hover) announce(null);
      return;
    }
    // Anything drawn with a pipe (its ports and pads too, such as the riser's port on the expander's turbine) names that
    // pipe; the two main valves, drawn by their pipes, name themselves.
    const onPipe = !!pipe && part !== "mainFuelValve" && part !== "mainOxValve";
    const target = { part: onPipe ? "pipe" : part, pipe: onPipe ? pipe : undefined } as { part: PartId; pipe?: PipeId };
    if (target.part !== hover?.part || target.pipe !== hover?.pipe) announce(target);
  };
  const onKey = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight" || event.key === "ArrowDown") next();
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp") prev();
    else if (event.key === "Escape") {
      setPlaying(false);
      go(null);
    } else if (event.key === " " || event.key === "Enter") togglePlay();
    else return;
    setPlaying((p) => (event.key === " " || event.key === "Enter" ? p : false));
    event.preventDefault();
  };

  const info = hover ? (hover.pipe ? aboutPipe(hover.pipe, cycle) : aboutPart(hover.part, cycle)) : null;
  const line = info ? (
    <>
      <strong style={{ color: "var(--text)", fontWeight: 600 }}>{info.name}</strong>: {info.about}.
    </>
  ) : step !== null ? (
    <>
      <strong style={{ color: "var(--text)", fontWeight: 600 }}>
        {step + 1} of {c.steps.length}.
      </strong>{" "}
      {c.steps[step].say}
    </>
  ) : (
    <span>{c.caption}</span>
  );

  return (
    <Figure
      title="One engine, six ways to feed it"
      readouts={
        <>
          <Readout label="Turbine driven by" value={c.drive} />
          <Readout label="Turbine exhaust" value={c.exhaust} tone={c.open === "open" ? "warn" : c.open === "closed" ? "good" : "default"} />
          <Readout label="Chamber pressure" value={c.pc} tone="accent" />
          <Readout label="Engines" value={c.engines} />
        </>
      }
      controls={
        <>
          <Segmented label="Cycle" value={cycle} onChange={choose} options={ORDER.map((id) => ({ value: id, label: CYCLES[id].short }))} />
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", alignContent: "center", gap: "0.4rem" }}>
            <span className="w-slider-label">Follow the flow</span>
            <Button onClick={prev}>Previous</Button>
          <Button onClick={next} variant="primary">
            Next
          </Button>
          <Button onClick={togglePlay}>{playing ? "Pause" : "Play"}</Button>
          <Button
            onClick={() => {
              setPlaying(false);
              go(null);
            }}
            disabled={step === null}
          >
            All flows
          </Button>
          </div>
        </>
      }
      caption={
        <>
          Choose a cycle and the engine re-plumbs itself. The tint of each pipe says what it carries, and the marks inside move with the flow. For each cycle ask
          what spins the turbine and where its gas goes afterward: thrown overboard, or burned in the chamber. Step through, or focus the drawing and use the arrow keys,
          to follow each propellant from tank to chamber; point at a part to name it. The real engines differ in detail (the RS-25 has two preburners and
          four turbopumps, the RD-180 two chambers), and the pressures are approximate public figures.
        </>
      }
    >
      <div
        ref={stage}
        className="iso"
        style={{ ...WRAP, outline: focused ? "1px solid var(--accent)" : "none", outlineOffset: 4 }}
        tabIndex={0}
        role="group"
        aria-label={`${c.label} engine cycle. Arrow keys step along the flow; Space plays or pauses; Escape shows every flow.`}
        onPointerMove={onPointer}
        onPointerDown={onPointer}
        onPointerLeave={() => announce(null)}
        onKeyDown={onKey}
        onFocus={(event) => setFocused(event.currentTarget.matches(":focus-visible"))}
        onBlur={() => setFocused(false)}
      >
        <IsoFigure width={WIDTH} height={HEIGHT} label={LABEL}>
          <g dangerouslySetInnerHTML={{ __html: BACK_SVG }} />
          {ITEMS.map((item) => {
            const style = styleOf(item);
            if (!style) return null;
            return <g key={item.name} data-part={item.part} data-pipe={item.pipe} style={style} dangerouslySetInnerHTML={{ __html: item.svg }} />;
          })}
        </IsoFigure>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.3rem 1rem", margin: "0.3rem 0 0", fontSize: "0.8rem", color: "var(--text-2)" }}>
          {fluidsOf(cycle).map((fluid) => (
            <span key={fluid} style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem" }}>
              <Swatch fluid={fluid} />
              {fluidName(fluid, cycle)}
            </span>
          ))}
        </div>
        <p style={{ minHeight: "2.8em", margin: "0.4rem 0 0", fontSize: "0.85rem", lineHeight: 1.45, color: "var(--text-2)" }}>{line}</p>
        <span aria-live="polite" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>
          {said}
        </span>
      </div>
    </Figure>
  );
}
