import { describe, expect, test } from "bun:test";
import { CYCLES, ORDER, aboutPart, aboutPipe, fluidName } from "../src/widgets/propulsion/_engine-plumbing-model";
import { ITEMS } from "../src/widgets/propulsion/_engine-plumbing-geometry";

describe("engine-plumbing labels", () => {
  test("fuel that has cooled the chamber is not labeled or drawn as the cold liquid", () => {
    for (const id of ORDER)
      for (const link of CYCLES[id].links)
        if (link.from === "jacket" && link.pipe) {
          expect(link.fluid).toBe("fuelGas");
          expect(fluidName(link.fluid, id)).not.toMatch(/^liquid/i);
        }
  });

  test("everything the reader can point at has a name and a description in every cycle that draws it", () => {
    for (const item of ITEMS)
      for (const id of item.cycles) {
        const valve = item.part === "mainFuelValve" || item.part === "mainOxValve";
        const info = item.pipe && !valve ? aboutPipe(item.pipe, id) : aboutPart(item.part, id);
        expect(info?.name).toBeTruthy();
        expect(info?.about).toBeTruthy();
      }
  });
});
