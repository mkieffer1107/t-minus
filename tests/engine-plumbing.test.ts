import { describe, expect, test } from "bun:test";
import { CYCLES, ORDER, SINKS, SOURCES, cyclesOfPipe, pathsOf, pipesOf, type PipeId } from "../src/widgets/propulsion/_engine-plumbing-model";
import { ITEMS, KEYED } from "../src/widgets/propulsion/_engine-plumbing-geometry";

describe("engine-plumbing model", () => {
  test("every flow path starts at a tank or the gas bottle and ends in the chamber or overboard", () => {
    for (const id of ORDER) {
      const paths = pathsOf(id);
      expect(paths.length).toBeGreaterThan(0);
      for (const path of paths) {
        expect(SOURCES).toContain(path[0]);
        expect(SINKS).toContain(path[path.length - 1]);
      }
      // every link lies on some such path
      for (const link of CYCLES[id].links) {
        expect(paths.some((p) => p.some((n, i) => n === link.from && p[i + 1] === link.to))).toBe(true);
      }
    }
  });

  test("the cycles differ the way the lesson says", () => {
    const sinks = (id: (typeof ORDER)[number]) => new Set(CYCLES[id].links.map((l) => l.to));
    expect(sinks("gg").has("overboard")).toBe(true);
    for (const id of ["expander", "orsc", "frsc", "ffsc"] as const) {
      expect(sinks(id).has("overboard")).toBe(false);
      expect(CYCLES[id].open).toBe("closed");
    }
    expect(CYCLES.pressure.parts).not.toContain("fuelPump");
    expect(CYCLES.pressure.parts).toContain("heBottle");
    expect(CYCLES.ffsc.parts).toEqual(expect.arrayContaining(["fuelPreburner", "oxPreburner", "fuelTurbine", "oxTurbine"]));
    expect(CYCLES.expander.parts.some((p) => p.toLowerCase().includes("preburner") || p === "gasGenerator")).toBe(false);
    // what drives the turbine in each staged cycle
    expect(CYCLES.orsc.links.find((l) => l.from === "preburner")?.fluid).toBe("oxRich");
    expect(CYCLES.frsc.links.find((l) => l.from === "preburner")?.fluid).toBe("fuelRich");
    expect(CYCLES.expander.links.find((l) => l.to === "turbine")?.from).toBe("jacket");
    // all the oxygen to the preburner in oxygen-rich, all the fuel in fuel-rich
    expect(CYCLES.orsc.links.some((l) => l.from === "oxPump" && l.to === "injector")).toBe(false);
    expect(CYCLES.frsc.links.some((l) => l.from === "jacket" && l.to === "injector")).toBe(false);
  });

  test("steps refer to real links", () => {
    for (const id of ORDER) for (const step of CYCLES[id].steps) for (const i of step.links) expect(CYCLES[id].links[i]).toBeDefined();
  });
});

describe("engine-plumbing drawing", () => {
  test("a pipe is drawn exactly in the cycles whose links name it", () => {
    const drawn = new Map<PipeId, Set<string>>();
    for (const item of ITEMS) if (item.pipe) for (const c of item.cycles) (drawn.get(item.pipe) ?? drawn.set(item.pipe, new Set()).get(item.pipe)!).add(c);
    for (const id of ORDER) for (const pipe of pipesOf(id).keys()) expect(drawn.get(pipe)?.has(id)).toBe(true);
    for (const [pipe, cycles] of drawn) expect([...cycles].sort()).toEqual(cyclesOfPipe(pipe).sort());
  });

  test("every item has a settled painter's key (rerun _engine-plumbing-settle.ts after changing the geometry)", () => {
    expect(KEYED).toBe(true);
  });
});
