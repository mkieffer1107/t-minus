/**
 * The six engine cycles as data: which hardware each one has, which pipes join it, what flows in each pipe and in
 * which direction. The drawing (`_engine-plumbing-geometry.ts`) draws a pipe only if a cycle here names it, and the
 * read-outs, the step-through and the part descriptions come from the same records, so the figure cannot show a
 * pipe this description does not have. Facts follow the lesson "Liquid Engine Cycles" (content/03-propulsion/
 * 10-engine-cycles.md) and AUTHORING.md section 9.
 */

export type CycleId = "pressure" | "gg" | "expander" | "orsc" | "frsc" | "ffsc";

/**
 * What is in a pipe. `fuelGas` is fuel that has cooled the chamber on its way out of the jacket, no longer the cold
 * liquid that went in. Hot gas is named by the propellant it carries in excess.
 */
export type Fluid = "fuel" | "ox" | "fuelGas" | "fuelRich" | "oxRich" | "helium";

/** Places propellant can be: the flow graph's nodes. */
export type NodeId =
  | "heBottle"
  | "fuelTank"
  | "oxTank"
  | "fuelPump"
  | "oxPump"
  | "jacket"
  | "gasGenerator"
  | "preburner"
  | "fuelPreburner"
  | "oxPreburner"
  | "turbine"
  | "fuelTurbine"
  | "oxTurbine"
  | "injector"
  | "chamber"
  | "overboard";

/** Every pipe the drawing knows. A pipe is drawn in exactly the cycles whose links name it. */
export type PipeId =
  | "he-fuel"
  | "he-ox"
  | "pf-fuel"
  | "pf-ox"
  | "feed-fuel"
  | "feed-ox"
  | "fuel-down"
  | "ox-down"
  | "ox-up"
  | "ox-up-ff"
  | "riser-turbine"
  | "riser-pb"
  | "riser-ff"
  | "tap-fuel-gg"
  | "tap-ox-gg"
  | "tap-fuel-pb"
  | "tap-ox-pb"
  | "tap-fuel-ff"
  | "tap-ox-ff"
  | "hot-down"
  | "hot-down-f"
  | "hot-down-o"
  | "gg-exhaust";

/** Hardware the reader can point at. */
export type PartId =
  | "stand"
  | "fuelTank"
  | "oxTank"
  | "heBottle"
  | "fuelPump"
  | "oxPump"
  | "shaft"
  | "turbine"
  | "fuelTurbine"
  | "oxTurbine"
  | "gasGenerator"
  | "preburner"
  | "fuelPreburner"
  | "oxPreburner"
  | "mainFuelValve"
  | "mainOxValve"
  | "jacket"
  | "injector"
  | "chamber"
  | "nozzle"
  | "pipe";

/** One flow of propellant from one node to another. `pipe` is null where the flow passes inside hardware. */
export interface Link {
  from: NodeId;
  to: NodeId;
  fluid: Fluid;
  pipe: PipeId | null;
  /** Hardware the flow passes through on its way (valves), for the step-through highlight. */
  via?: PartId[];
}

/** One stop on the step-through: what to light and what to say. */
export interface Step {
  links: number[];
  parts: PartId[];
  say: string;
}

export interface Cycle {
  id: CycleId;
  label: string;
  short: string;
  fuelName: string;
  oxName: string;
  drive: string;
  exhaust: string;
  open: "open" | "closed" | "none";
  pc: string;
  engines: string;
  parts: PartId[];
  links: Link[];
  steps: Step[];
  caption: string;
}

const COMMON_PARTS: PartId[] = ["stand", "fuelTank", "oxTank", "injector", "chamber", "nozzle", "mainFuelValve", "mainOxValve", "pipe"];
const PUMPED: PartId[] = [...COMMON_PARTS, "fuelPump", "oxPump", "shaft", "jacket"];

/** Build a cycle's steps from link indices; each step lights its links' pipes and the parts it names. */
function cycle(c: Omit<Cycle, "steps"> & { steps: [number[], PartId[], string][] }): Cycle {
  return { ...c, steps: c.steps.map(([links, parts, say]) => ({ links, parts, say })) };
}

export const CYCLES: Record<CycleId, Cycle> = {
  pressure: cycle({
    id: "pressure",
    label: "Pressure-fed",
    short: "Pressure-fed",
    fuelName: "fuel",
    oxName: "oxidizer",
    drive: "none: helium in the tanks",
    exhaust: "no turbine",
    open: "none",
    pc: "about 5 to 20 bar",
    engines: "Apollo service module engine",
    parts: [...COMMON_PARTS, "heBottle"],
    links: [
      { from: "heBottle", to: "fuelTank", fluid: "helium", pipe: "he-fuel" },
      { from: "heBottle", to: "oxTank", fluid: "helium", pipe: "he-ox" },
      { from: "fuelTank", to: "injector", fluid: "fuel", pipe: "pf-fuel", via: ["mainFuelValve"] },
      { from: "oxTank", to: "injector", fluid: "ox", pipe: "pf-ox", via: ["mainOxValve"] },
      { from: "injector", to: "chamber", fluid: "fuel", pipe: null },
    ],
    steps: [
      [[0, 1], ["heBottle", "fuelTank", "oxTank"], "Helium from the bottle, through a regulator, holds both tanks above the chamber pressure. Nothing in the engine moves."],
      [[2], ["fuelTank", "mainFuelValve", "injector"], "The tank pressure alone pushes the fuel through the main fuel valve into the injector."],
      [[3], ["oxTank", "mainOxValve", "injector"], "The oxidizer takes the same short road on the other side."],
      [[4], ["injector", "chamber", "nozzle"], "Both burn in a chamber at a low pressure, roughly 5 to 20 bar. With no cooling jacket the wall here is an ablative liner."],
    ],
    caption: "Every liter of both tanks is held above the chamber pressure, so the tanks are heavy and the chamber pressure stays low.",
  }),
  gg: cycle({
    id: "gg",
    label: "Gas generator",
    short: "Gas generator",
    fuelName: "kerosene",
    oxName: "liquid oxygen",
    drive: "a fuel-rich gas generator",
    exhaust: "overboard (open)",
    open: "open",
    pc: "about 100 bar (Merlin)",
    engines: "F-1, J-2, Vulcain 2, RS-68, Merlin",
    parts: [...PUMPED, "turbine", "gasGenerator"],
    links: [
      { from: "fuelTank", to: "fuelPump", fluid: "fuel", pipe: "feed-fuel" },
      { from: "fuelPump", to: "jacket", fluid: "fuel", pipe: "fuel-down", via: ["mainFuelValve"] },
      { from: "jacket", to: "injector", fluid: "fuel", pipe: null },
      { from: "oxTank", to: "oxPump", fluid: "ox", pipe: "feed-ox" },
      { from: "oxPump", to: "injector", fluid: "ox", pipe: "ox-down", via: ["mainOxValve"] },
      { from: "fuelPump", to: "gasGenerator", fluid: "fuel", pipe: "tap-fuel-gg" },
      { from: "oxPump", to: "gasGenerator", fluid: "ox", pipe: "tap-ox-gg" },
      { from: "gasGenerator", to: "turbine", fluid: "fuelRich", pipe: null },
      { from: "turbine", to: "overboard", fluid: "fuelRich", pipe: "gg-exhaust" },
      { from: "injector", to: "chamber", fluid: "fuel", pipe: null },
    ],
    steps: [
      [[0], ["fuelTank", "fuelPump"], "Kerosene runs from a tank at a few bar into the fuel pump."],
      [[1, 2], ["fuelPump", "mainFuelValve", "jacket", "injector"], "The pump raises it to well above the chamber pressure. It passes the main fuel valve, enters the cooling jacket at the bottom of the nozzle, climbs the wall and reaches the injector."],
      [[3, 4], ["oxTank", "oxPump", "mainOxValve", "injector"], "Liquid oxygen goes from its tank through the oxygen pump and the main oxidizer valve straight to the injector."],
      [[5, 6], ["fuelPump", "oxPump", "gasGenerator"], "Two small taps take a few percent of both propellants to the gas generator, which burns them very fuel-rich so the gas stays cool enough for the turbine blades."],
      [[7], ["gasGenerator", "turbine", "shaft"], "The gas spins the turbine, and one shaft turns both pumps."],
      [[8], ["turbine"], "Its pressure spent, the turbine gas cannot enter the chamber. It is thrown overboard through the duct beside the nozzle, at a poor specific impulse: an open cycle."],
      [[9], ["injector", "chamber", "nozzle"], "Everything else burns in the main chamber at about 100 bar (Merlin)."],
    ],
    caption: "The turbine gas is thrown away through the duct beside the nozzle, which costs a few percent of specific impulse and buys simplicity.",
  }),
  expander: cycle({
    id: "expander",
    label: "Expander",
    short: "Expander",
    fuelName: "liquid hydrogen",
    oxName: "liquid oxygen",
    drive: "hydrogen warmed in the jacket",
    exhaust: "into the chamber (closed)",
    open: "closed",
    pc: "about 40 bar (RL10)",
    engines: "RL10",
    parts: [...PUMPED, "turbine"],
    links: [
      { from: "fuelTank", to: "fuelPump", fluid: "fuel", pipe: "feed-fuel" },
      { from: "fuelPump", to: "jacket", fluid: "fuel", pipe: "fuel-down", via: ["mainFuelValve"] },
      { from: "jacket", to: "turbine", fluid: "fuelGas", pipe: "riser-turbine" },
      { from: "turbine", to: "injector", fluid: "fuelGas", pipe: "hot-down" },
      { from: "oxTank", to: "oxPump", fluid: "ox", pipe: "feed-ox" },
      { from: "oxPump", to: "injector", fluid: "ox", pipe: "ox-down", via: ["mainOxValve"] },
      { from: "injector", to: "chamber", fluid: "fuel", pipe: null },
    ],
    steps: [
      [[0, 1], ["fuelTank", "fuelPump", "mainFuelValve", "jacket"], "Liquid hydrogen is pumped down to the cooling jacket and climbs the chamber wall."],
      [[2], ["jacket"], "The heat the wall would otherwise suffer turns the hydrogen into a warm gas at high pressure, which rises to the turbine. There is no combustion before the main chamber."],
      [[3], ["turbine", "shaft", "injector"], "The gas spins the turbine, which drives both pumps, and then goes on into the injector. Nothing is thrown away: a closed cycle."],
      [[4, 5], ["oxTank", "oxPump", "mainOxValve", "injector"], "Liquid oxygen is pumped straight to the injector."],
      [[6], ["injector", "chamber", "nozzle"], "The turbine power is set by the heat the walls pick up, which grows more slowly than the engine: closed expanders stay small, at most about 100 to 200 kN."],
    ],
    caption: "No preburner at all: the hydrogen is warmed by the chamber wall, drives the turbine and is then burned.",
  }),
  orsc: cycle({
    id: "orsc",
    label: "Staged combustion, oxygen-rich",
    short: "Oxygen-rich staged",
    fuelName: "kerosene",
    oxName: "liquid oxygen",
    drive: "an oxygen-rich preburner",
    exhaust: "into the chamber (closed)",
    open: "closed",
    pc: "about 260 bar (RD-180)",
    engines: "RD-180, BE-4",
    parts: [...PUMPED, "turbine", "preburner"],
    links: [
      { from: "fuelTank", to: "fuelPump", fluid: "fuel", pipe: "feed-fuel" },
      { from: "fuelPump", to: "jacket", fluid: "fuel", pipe: "fuel-down", via: ["mainFuelValve"] },
      { from: "jacket", to: "injector", fluid: "fuel", pipe: null },
      { from: "oxTank", to: "oxPump", fluid: "ox", pipe: "feed-ox" },
      { from: "oxPump", to: "preburner", fluid: "ox", pipe: "ox-up", via: ["mainOxValve"] },
      { from: "fuelPump", to: "preburner", fluid: "fuel", pipe: "tap-fuel-pb" },
      { from: "preburner", to: "turbine", fluid: "oxRich", pipe: null },
      { from: "turbine", to: "injector", fluid: "oxRich", pipe: "hot-down" },
      { from: "injector", to: "chamber", fluid: "fuel", pipe: null },
    ],
    steps: [
      [[0, 1, 2], ["fuelTank", "fuelPump", "mainFuelValve", "jacket", "injector"], "Kerosene is pumped through the main fuel valve and the cooling jacket into the injector."],
      [[3, 4], ["oxTank", "oxPump", "mainOxValve", "preburner"], "All of the liquid oxygen goes up from the pump to the preburner."],
      [[5], ["fuelPump", "preburner"], "A small tap of kerosene burns with it. With so much oxygen in excess the gas makes no soot, but hot oxygen-rich gas at hundreds of bar attacks most metals."],
      [[6, 7], ["preburner", "turbine", "shaft", "injector"], "The gas spins the turbine and then flows down into the injector, still mostly oxygen."],
      [[8], ["injector", "chamber", "nozzle"], "It burns with the rest of the kerosene at about 260 bar (RD-180). Nothing is dumped: a closed cycle."],
    ],
    caption: "All the oxygen passes through the preburner and the turbine on its way to the chamber; most of the fuel goes through the cooling jacket instead.",
  }),
  frsc: cycle({
    id: "frsc",
    label: "Staged combustion, fuel-rich",
    short: "Fuel-rich staged",
    fuelName: "liquid hydrogen",
    oxName: "liquid oxygen",
    drive: "a fuel-rich preburner",
    exhaust: "into the chamber (closed)",
    open: "closed",
    pc: "about 200 bar (RS-25)",
    engines: "RS-25",
    parts: [...PUMPED, "turbine", "preburner"],
    links: [
      { from: "fuelTank", to: "fuelPump", fluid: "fuel", pipe: "feed-fuel" },
      { from: "fuelPump", to: "jacket", fluid: "fuel", pipe: "fuel-down", via: ["mainFuelValve"] },
      { from: "jacket", to: "preburner", fluid: "fuelGas", pipe: "riser-pb" },
      { from: "oxTank", to: "oxPump", fluid: "ox", pipe: "feed-ox" },
      { from: "oxPump", to: "injector", fluid: "ox", pipe: "ox-down", via: ["mainOxValve"] },
      { from: "oxPump", to: "preburner", fluid: "ox", pipe: "tap-ox-pb" },
      { from: "preburner", to: "turbine", fluid: "fuelRich", pipe: null },
      { from: "turbine", to: "injector", fluid: "fuelRich", pipe: "hot-down" },
      { from: "injector", to: "chamber", fluid: "fuel", pipe: null },
    ],
    steps: [
      [[0, 1], ["fuelTank", "fuelPump", "mainFuelValve", "jacket"], "Liquid hydrogen is pumped down to the cooling jacket and climbs the wall."],
      [[2], ["jacket", "preburner"], "From the top of the jacket it rises to the preburner: most of the fuel goes this way."],
      [[5], ["oxPump", "preburner"], "A small tap of oxygen burns with it. The gas is steam with a great deal of hydrogen in it: clean, and able to carry much energy at a temperature the turbine survives."],
      [[6, 7], ["preburner", "turbine", "shaft", "injector"], "It spins the turbine and flows down into the injector, still mostly hydrogen."],
      [[3, 4], ["oxTank", "oxPump", "mainOxValve", "injector"], "The rest of the oxygen goes from its pump straight to the injector."],
      [[8], ["injector", "chamber", "nozzle"], "Everything burns in the chamber at about 200 bar (RS-25). The real RS-25 has two fuel-rich preburners, one for each high-pressure turbopump."],
    ],
    caption: "Most of the hydrogen burns with a little oxygen in the preburner, drives the turbine and is then burned in the chamber.",
  }),
  ffsc: cycle({
    id: "ffsc",
    label: "Full-flow staged combustion",
    short: "Full-flow staged",
    fuelName: "liquid methane",
    oxName: "liquid oxygen",
    drive: "two preburners, one per turbine",
    exhaust: "into the chamber (closed)",
    open: "closed",
    pc: "about 300 bar (Raptor)",
    engines: "Raptor",
    parts: [...PUMPED, "fuelTurbine", "oxTurbine", "fuelPreburner", "oxPreburner"],
    links: [
      { from: "fuelTank", to: "fuelPump", fluid: "fuel", pipe: "feed-fuel" },
      { from: "fuelPump", to: "jacket", fluid: "fuel", pipe: "fuel-down", via: ["mainFuelValve"] },
      { from: "jacket", to: "fuelPreburner", fluid: "fuelGas", pipe: "riser-ff" },
      { from: "oxPump", to: "fuelPreburner", fluid: "ox", pipe: "tap-ox-ff" },
      { from: "fuelPreburner", to: "fuelTurbine", fluid: "fuelRich", pipe: null },
      { from: "fuelTurbine", to: "injector", fluid: "fuelRich", pipe: "hot-down-f" },
      { from: "oxTank", to: "oxPump", fluid: "ox", pipe: "feed-ox" },
      { from: "oxPump", to: "oxPreburner", fluid: "ox", pipe: "ox-up-ff", via: ["mainOxValve"] },
      { from: "fuelPump", to: "oxPreburner", fluid: "fuel", pipe: "tap-fuel-ff" },
      { from: "oxPreburner", to: "oxTurbine", fluid: "oxRich", pipe: null },
      { from: "oxTurbine", to: "injector", fluid: "oxRich", pipe: "hot-down-o" },
      { from: "injector", to: "chamber", fluid: "fuel", pipe: null },
    ],
    steps: [
      [[0, 1, 2], ["fuelTank", "fuelPump", "mainFuelValve", "jacket", "fuelPreburner"], "Nearly all of the liquid methane is pumped through the cooling jacket and on to the fuel-rich preburner."],
      [[3, 4], ["oxPump", "fuelPreburner", "fuelTurbine"], "A little oxygen burns with it, and the fuel-rich gas drives the turbine of the fuel pump alone."],
      [[6, 7], ["oxTank", "oxPump", "mainOxValve", "oxPreburner"], "Nearly all of the oxygen goes up to the oxygen-rich preburner."],
      [[8, 9], ["fuelPump", "oxPreburner", "oxTurbine"], "A little methane burns with it, and the oxygen-rich gas drives the turbine of the oxygen pump alone. No turbopump handles both propellants, so no seal stands between hot fuel-rich gas and oxygen."],
      [[5, 10], ["fuelTurbine", "oxTurbine", "injector"], "Both turbine exhausts flow into the injector as hot gas, which mixes and burns quickly."],
      [[11], ["injector", "chamber", "nozzle"], "With all the propellant through a turbine, each kilogram gives up less energy and the turbines run cooler. Raptor's chamber runs at about 300 bar."],
    ],
    caption: "Two preburners and two turbopumps: nearly all the fuel drives the fuel pump, nearly all the oxygen drives the oxygen pump, and both arrive at the injector as gas.",
  }),
};

export const ORDER: CycleId[] = ["pressure", "gg", "expander", "orsc", "frsc", "ffsc"];

export const SOURCES: NodeId[] = ["heBottle", "fuelTank", "oxTank"];
export const SINKS: NodeId[] = ["chamber", "overboard"];

/** Every pipe a cycle draws, with its fluid. */
export function pipesOf(id: CycleId): Map<PipeId, Fluid> {
  const out = new Map<PipeId, Fluid>();
  for (const link of CYCLES[id].links) if (link.pipe) out.set(link.pipe, link.fluid);
  return out;
}

/** The cycles that draw a pipe. */
export function cyclesOfPipe(pipe: PipeId): CycleId[] {
  return ORDER.filter((id) => pipesOf(id).has(pipe));
}

/** The cycles that have a part. */
export function cyclesOfPart(part: PartId): CycleId[] {
  return ORDER.filter((id) => CYCLES[id].parts.includes(part));
}

/** Every route through a cycle's flow graph from a source, as lists of nodes, ending where nothing leaves. */
export function pathsOf(id: CycleId): NodeId[][] {
  const { links } = CYCLES[id];
  const out: NodeId[][] = [];
  const walk = (path: NodeId[]) => {
    const here = path[path.length - 1];
    const next = links.filter((l) => l.from === here && !path.includes(l.to));
    if (!next.length) out.push(path);
    for (const l of next) walk([...path, l.to]);
  };
  for (const s of SOURCES) if (links.some((l) => l.from === s)) walk([s]);
  return out;
}

/** What a part is and does in a cycle, in a line. */
export function aboutPart(part: PartId, id: CycleId): { name: string; about: string } {
  const c = CYCLES[id];
  const fuel = c.fuelName;
  const ox = c.oxName;
  switch (part) {
    case "stand":
      return { name: "Test stand", about: "holds the engine, its tanks and its turbomachinery while it fires downward" };
    case "fuelTank":
      return id === "pressure"
        ? { name: "Fuel tank", about: "held by helium above the chamber pressure, so its walls must be thick" }
        : { name: "Fuel tank", about: `${fuel} at a few bar; the pump, not the tank, supplies the pressure` };
    case "oxTank":
      return id === "pressure"
        ? { name: "Oxidizer tank", about: "held by helium above the chamber pressure, so its walls must be thick" }
        : { name: "Oxygen tank", about: `${ox} at a few bar; the pump, not the tank, supplies the pressure` };
    case "heBottle":
      return { name: "Helium bottle and regulator", about: "high-pressure helium, regulated down, pushes both propellants out of their tanks" };
    case "fuelPump":
      return id === "ffsc"
        ? { name: "Fuel pump", about: "raises the methane far above the chamber pressure; driven by its own fuel-rich turbine" }
        : { name: "Fuel pump", about: `raises the ${fuel} from a few bar to well above the chamber pressure` };
    case "oxPump":
      return id === "ffsc"
        ? { name: "Oxygen pump", about: "raises the oxygen far above the chamber pressure; driven by its own oxygen-rich turbine" }
        : { name: "Oxygen pump", about: `raises the ${ox} from a few bar to well above the chamber pressure` };
    case "shaft":
      return id === "ffsc"
        ? { name: "Two shafts", about: "each turbine turns only its own pump, so each turbopump handles one propellant" }
        : { name: "Shaft", about: "one shaft carries the fuel pump, the turbine and the oxygen pump" };
    case "turbine":
      return id === "expander"
        ? { name: "Turbine", about: "spun by hydrogen gas warmed in the cooling jacket, then passes it on to the injector" }
        : id === "gg"
          ? { name: "Turbine", about: "spun by gas-generator gas at roughly 900 to 1,100 K, then exhausts overboard" }
          : id === "orsc"
            ? { name: "Turbine", about: "spun by hot oxygen-rich gas, which needs special alloys and coatings; exhausts into the injector" }
            : { name: "Turbine", about: "spun by hot hydrogen-rich gas; exhausts into the injector" };
    case "fuelTurbine":
      return { name: "Fuel turbine", about: "spun by nearly all of the fuel, burned fuel-rich; drives the fuel pump and exhausts into the injector" };
    case "oxTurbine":
      return { name: "Oxygen turbine", about: "spun by nearly all of the oxygen, burned oxygen-rich; drives the oxygen pump and exhausts into the injector" };
    case "gasGenerator":
      return { name: "Gas generator", about: "burns a few percent of the propellant very fuel-rich, cool enough for the turbine blades" };
    case "preburner":
      return id === "orsc"
        ? { name: "Oxygen-rich preburner", about: "burns all the oxygen with a little kerosene; oxygen-rich gas makes no soot" }
        : { name: "Fuel-rich preburner", about: "burns most of the hydrogen with a little oxygen; the gas is clean and carries much energy" };
    case "fuelPreburner":
      return { name: "Fuel-rich preburner", about: "burns nearly all of the methane with a little oxygen" };
    case "oxPreburner":
      return { name: "Oxygen-rich preburner", about: "burns nearly all of the oxygen with a little methane" };
    case "mainFuelValve":
      return { name: "Main fuel valve", about: id === "pressure" ? "starts and stops the fuel on its way from the tank to the injector" : "starts, stops and meters the fuel leaving the pump" };
    case "mainOxValve":
      return {
        name: "Main oxidizer valve",
        about: id === "orsc" || id === "ffsc" ? "meters the oxygen on its way up to the preburner" : "starts, stops and meters the oxidizer on its way to the injector",
      };
    case "jacket":
      return id === "expander"
        ? { name: "Cooling jacket", about: "hydrogen climbs the wall in many small channels and leaves it as a warm gas: the turbine's only energy" }
        : { name: "Cooling jacket", about: `the ${fuel} climbs the wall in many small channels, carrying away the heat that would melt it` };
    case "injector":
      return id === "pressure" || id === "gg"
        ? { name: "Injector", about: "sprays fuel and oxidizer into the chamber as fine jets that break up, mix and burn" }
        : id === "ffsc"
          ? { name: "Injector", about: "both propellants arrive as hot gas (gas–gas injection), which mixes and burns quickly" }
          : { name: "Injector", about: "takes the turbine's exhaust in at the top and the other propellant at the side, and mixes them" };
    case "chamber":
      return { name: "Combustion chamber", about: `the main burn, at ${c.pc}` };
    case "nozzle":
      return { name: "Nozzle", about: id === "pressure" ? "expands the gas to high speed; like the chamber, it has no cooling jacket" : "expands the gas to high speed; its wall is cooled like the chamber's" };
    case "pipe":
      return { name: "Pipe", about: "" };
  }
}

/** Names of the fluids, for the key and the line under the drawing. */
export function fluidName(fluid: Fluid, id: CycleId): string {
  const c = CYCLES[id];
  switch (fluid) {
    case "fuel":
      return c.fuelName === "fuel" ? "fuel" : c.fuelName;
    case "ox":
      return c.oxName;
    case "fuelGas":
      // Hydrogen leaves the jacket far above its critical temperature (33 K): a gas. Methane warms by only about 90 K
      // (lesson 12's example), to around its own (191 K), so the figure does not call it a gas.
      return c.fuelName === "liquid hydrogen" ? "hydrogen, warmed to a gas" : `${c.fuelName.replace(/^liquid /, "")}, warmed in the jacket`;
    case "fuelRich":
      return "fuel-rich hot gas";
    case "oxRich":
      return "oxygen-rich hot gas";
    case "helium":
      return "helium";
  }
}

const NODE_NAME: Record<NodeId, string> = {
  heBottle: "the helium bottle",
  fuelTank: "the fuel tank",
  oxTank: "the oxidizer tank",
  fuelPump: "the fuel pump",
  oxPump: "the oxygen pump",
  jacket: "the cooling jacket",
  gasGenerator: "the gas generator",
  preburner: "the preburner",
  fuelPreburner: "the fuel-rich preburner",
  oxPreburner: "the oxygen-rich preburner",
  turbine: "the turbine",
  fuelTurbine: "the fuel turbine",
  oxTurbine: "the oxygen turbine",
  injector: "the injector",
  chamber: "the chamber",
  overboard: "overboard",
};

/** What a pipe carries in a cycle, in a line: "kerosene, from the fuel pump to the cooling jacket". */
export function aboutPipe(pipe: PipeId, id: CycleId): { name: string; about: string } | null {
  const link = CYCLES[id].links.find((l) => l.pipe === pipe);
  if (!link) return null;
  const what = fluidName(link.fluid, id);
  const where = link.to === "overboard" ? `from ${NODE_NAME[link.from]}, thrown overboard` : `from ${NODE_NAME[link.from]} to ${NODE_NAME[link.to]}`;
  const name = what.charAt(0).toUpperCase() + what.slice(1);
  return { name, about: where };
}
