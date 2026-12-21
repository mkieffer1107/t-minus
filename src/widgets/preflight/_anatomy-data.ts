/**
 * What the launch-vehicle figure says: the eleven selectable parts with their texts and facts, and the
 * numbers the read-outs show. Falcon 9 (Block 5) public figures, as in AUTHORING.md §9.
 */

export type PartId = "fairing" | "payload" | "avionics" | "stage2" | "mvac" | "interstage" | "gridfins" | "lox" | "rp1" | "engines" | "legs";

export type CourseId = "propulsion" | "flight" | "structures" | "thermal" | "electronics" | "control" | "orbits" | "gnc" | "comms" | "systems";

/** Titles of the course parts (content/course.yaml). */
export const COURSE: Record<CourseId, string> = {
  propulsion: "Propulsion",
  flight: "Atmospheric Flight",
  structures: "Structures & Materials",
  thermal: "Thermal Engineering",
  electronics: "Electronics & Avionics",
  control: "Control",
  orbits: "Orbital Mechanics",
  gnc: "Guidance, Navigation & Landing",
  comms: "Communications & Navigation Signals",
  systems: "Spacecraft Systems",
};

export interface Part {
  id: PartId;
  name: string;
  /** Short name for the picker buttons. */
  short: string;
  where: string;
  does: string;
  facts: string[];
  taught: CourseId[];
}

export const PARTS: Part[] = [
  {
    id: "fairing",
    name: "Payload fairing",
    short: "Fairing",
    where: "Nose",
    does:
      "A two-piece composite shell that shields the payload from wind, pressure and heating on the way up. About three minutes into the flight the air is thin enough to do without it, so the halves split and fall away. Carrying it any further would cost payload.",
    facts: ["5.2 m wide, 13 m tall", "Gone by about T+3 min, above roughly 100 km"],
    taught: ["flight", "structures"],
  },
  {
    id: "payload",
    name: "Payload",
    short: "Payload",
    where: "Inside the fairing (a crew capsule flies without one)",
    does:
      "The reason for everything below it: satellites, cargo or a crew capsule, bolted to an adapter on top of the second stage. Of all the mass on the pad, this is the only part the customer wanted in orbit.",
    facts: ["Up to ≈ 22.8 t to low orbit (rocket expended)", "≈ 17.5 t if the booster lands on a ship at sea", "About 3–4% of liftoff mass"],
    taught: ["orbits", "comms", "systems"],
  },
  {
    id: "avionics",
    name: "Avionics",
    short: "Avionics",
    where: "Top of the second stage (each stage carries its own)",
    does:
      "Flight computers, inertial sensors, GPS receivers, radios and batteries. Many times a second they work out where the vehicle is and which way it points, decide what to do next, and command the engines and actuators. Nobody is flying it by hand.",
    facts: ["Three flight computers cross-check one another", "Engines steer by swiveling; the computers tell them how far"],
    taught: ["electronics", "gnc", "control"],
  },
  {
    id: "stage2",
    name: "Second stage",
    short: "Stage 2",
    where: "Above the interstage",
    does:
      "A smaller rocket riding on the big one, with its own oxygen and kerosene tanks. It lights up at the edge of space and supplies most of the speed, taking the payload from about 2 km/s to the 7.8 km/s of low orbit.",
    facts: ["107.5 t of propellant in a 4 t stage", "96% propellant by mass"],
    taught: ["propulsion", "structures"],
  },
  {
    id: "mvac",
    name: "Merlin Vacuum engine",
    short: "Vacuum engine",
    where: "Hidden inside the interstage until separation",
    does:
      "A single engine with a nozzle nearly as wide as the stage. A bell that big only works where there is almost no air, and there it gets about 12% more push out of each kilogram of propellant than the first-stage engines manage even in vacuum. It can shut down and restart to reach higher orbits.",
    facts: ["981 kN of thrust", "Specific impulse 348 s (first stage in vacuum: 311 s)"],
    taught: ["propulsion"],
  },
  {
    id: "interstage",
    name: "Interstage",
    short: "Interstage",
    where: "Between the stages",
    does:
      "A carbon-composite collar that joins the two stages and wraps around the vacuum engine's nozzle. It carries the pushers that shove the stages apart at separation, and it stays with the first stage.",
    facts: ["Separation comes about 3 s after the first-stage engines shut down"],
    taught: ["structures"],
  },
  {
    id: "gridfins",
    name: "Grid fins",
    short: "Grid fins",
    where: "Folded against the interstage",
    does:
      "Four lattice fins that lie flat during the climb and swing out once the booster is on its own. On the way down they steer it through the air toward a landing deck about the size of a football field.",
    facts: ["4 fins, used only on the descent"],
    taught: ["gnc", "flight"],
  },
  {
    id: "lox",
    name: "Liquid-oxygen tank",
    short: "LOX tank",
    where: "Upper two-thirds of the first stage",
    does:
      "There is no air to burn where a rocket is going, so it carries its own oxygen, chilled to a liquid below −183 °C to make it dense enough to fit. Oxygen is about 70% of the propellant by mass.",
    facts: ["Boils at −183 °C, so it is loaded in the last half hour or so", "≈ 70% of the stage's 411 t of propellant"],
    taught: ["thermal", "structures", "propulsion"],
  },
  {
    id: "rp1",
    name: "Kerosene (RP-1) tank",
    short: "RP-1 tank",
    where: "Lower third of the first stage",
    does:
      "The fuel: RP-1, a highly refined kerosene. The tank walls are also the rocket's skin. An aluminum-alloy shell a few millimeters thick holds the pressure inside and carries the weight of everything stacked above it.",
    facts: ["First stage: 411 t of propellant in a 25.6 t structure", "94% propellant by mass"],
    taught: ["structures", "propulsion"],
  },
  {
    id: "engines",
    name: "Nine Merlin 1D engines",
    short: "Engines",
    where: "Base of the first stage",
    does:
      "Each burns kerosene with oxygen and throws the exhaust out of its nozzle at close to 3 km/s. Every engine can swivel to steer and can throttle down to about 40%. Three of them relight to slow the booster on its way home, and one does the final landing burn.",
    facts: ["9 × 845 kN ≈ 7,607 kN at liftoff", "About 2.8 t of propellant burned every second"],
    taught: ["propulsion", "control"],
  },
  {
    id: "legs",
    name: "Landing legs",
    short: "Legs",
    where: "Folded against the base of the first stage",
    does:
      "Four legs that stay folded flat for the whole flight and swing down a few seconds before touchdown. By then the booster is nearly empty. One engine at its lowest throttle still pushes harder than the booster weighs, so it cannot hover and has to reach zero speed exactly at the ground.",
    facts: ["Landing mass ≈ 28 t, out of 549 t at liftoff"],
    taught: ["gnc", "structures"],
  },
];

/** Falcon 9 (Block 5), approximate public figures. Lengths in metres, masses in tonnes, thrust in kN. */
export const VEHICLE = {
  length: 70,
  diameter: 3.66,
  fairingDiameter: 5.2,
  fairingLength: 13.1,
  liftoffMass: 549,
  liftoffThrust: 7607,
  propellant1: 411,
  propellant2: 107.5,
  engines1: 9,
};

/** Propellant loaded in both stages as a share of the mass on the pad. */
export const PROPELLANT_SHARE = (VEHICLE.propellant1 + VEHICLE.propellant2) / VEHICLE.liftoffMass;
