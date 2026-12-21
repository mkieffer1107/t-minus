/**
 * Build-time step for the engine-plumbing figure (not part of the app bundle).
 *
 *   bun src/widgets/propulsion/_engine-plumbing-settle.ts           # measure true depth, write _engine-plumbing-keys.ts
 *   bun src/widgets/propulsion/_engine-plumbing-settle.ts --audit   # also run the anatomy audit, cycle by cycle
 *
 * Painter's keys are settled over every pair of items that appear together in some cycle (pairs that never coexist are
 * skipped). The audit then checks each cycle on its own: clearances, terminals, folds, crowding, supports and depth
 * order of the pipes and parts that cycle draws.
 */
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import * as Audit from "../lib/iso/audit.mjs";
import { ORDER, type CycleId } from "./_engine-plumbing-model";
import { P, R } from "./_engine-plumbing-geometry";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const A: any = Audit;
type Any = { name: string; cycles?: CycleId[]; route?: string; chunk?: number; key: number; shapes: Any[] };

const items = R.items as Any[];
const coexist = (a: Any, b: Any) => (a.cycles ?? ORDER).some((c) => (b.cycles ?? ORDER).includes(c));

/**
 * What is drawn on a shell, and the pieces of shell it lies on. A silhouette line sits on the very edge of its shell and
 * the jacket's ribs 0.05 above it, too close for measured depth: left to it, some went under their own shell (half an
 * outline, a belt of the bell without ribs). Each is painted right after the last piece it lies on.
 */
const ON_SHELL: Record<string, string[]> = {
  "fuelTank.outline": ["fuelTank.shell", "fuelTank.shell#2"],
  "fuelTank.outline#2": ["fuelTank.shell#3"],
  "fuelTank.outline#3": ["fuelTank.shell#4", "fuelTank.shell#5"],
  "oxTank.outline": ["oxTank.shell", "oxTank.shell#2"],
  "oxTank.outline#2": ["oxTank.shell#3"],
  "oxTank.outline#3": ["oxTank.shell#4", "oxTank.shell#5"],
  "nozzle.outline": ["nozzle.band"],
  "nozzle.outlineMid": ["nozzle.band#2"],
  "nozzle.outlineTop": ["nozzle.band#3", "nozzle.band#4", "nozzle.band#5", "nozzle.band#6", "nozzle.band#7"],
  "jacket.ribs": ["nozzle.band#3"],
  "jacket.ribs#2": ["nozzle.band#4"],
  "jacket.ribs#3": ["nozzle.band#5"],
  "jacket.ribs#4": ["nozzle.band#6"],
  "jacket.ribs#5": ["nozzle.band#7"],
  "jacket.ribs#6": ["chamber.wall"],
};
const onShell = (a: Any, b: Any) => (ON_SHELL[a.name] ?? []).includes(b.name) || (ON_SHELL[b.name] ?? []).includes(a.name);

const t0 = Date.now();
const settled = A.settle(R, P, { states: [0], skip: (a: Any, b: Any) => A.sameRun(a, b) || !coexist(a, b) || onShell(a, b) });
const keyOf = (name: string) => items.find((item) => item.name === name)!.key;
for (const [name, shells] of Object.entries(ON_SHELL)) {
  const item = items.find((i) => i.name === name)!;
  item.key = Math.max(item.key, ...shells.map((shell) => keyOf(shell) + 0.005));
}
console.log(`settled ${items.length} items in ${((Date.now() - t0) / 1000).toFixed(1)} s; ${settled.solved.dropped?.length ?? 0} rules dropped, ${settled.solved.cycles?.length ?? 0} cycles`);

const keys: Record<string, number> = {};
for (const item of items) keys[item.name] = Math.round(item.key * 1000) / 1000;
const text = `/** Painter's keys for the engine-plumbing figure, written by \`_engine-plumbing-settle.ts\`. Do not edit by hand. */\nexport const KEYS: Record<string, number> = ${JSON.stringify(keys, null, 0).replace(/,"/g, ',\n  "').replace(/^\{/, "{\n  ").replace(/\}$/, ",\n}")};\n`;
writeFileSync(join(import.meta.dirname, "_engine-plumbing-keys.ts"), text);
console.log("wrote _engine-plumbing-keys.ts");

/**
 * Excused after a look at 8x: a saddle pad and the ring it is cut into (a sliver at the cut, both one casting), and
 * pipe fittings that land on the outline of a stand beam 50 to 120 units behind them, which reads as a crossing.
 */
const ALLOW = [["fuel-down.inlet", "jacket.inlet"], ["riser-turbine.port*", "jacket.outlet"], ["riser-pb.port*", "jacket.outlet"], ["riser-ff.port*", "jacket.outlet"]];
const CROWD: string[][] = [];

if (process.argv.includes("--audit")) {
  const cyclesOfRoute = new Map<string, CycleId[]>();
  for (const item of items) if (item.route) cyclesOfRoute.set(item.route, item.cycles ?? ORDER);
  let failed = 0;
  for (const cycle of ORDER) {
    const has = (x: { cycles?: CycleId[]; name?: string }) => {
      const list = x.cycles ?? (x.name && cyclesOfRoute.get(x.name.replace(/#\d+$/, ""))) ?? cyclesOfRoute.get(x.name ?? "") ?? ORDER;
      return list.includes(cycle);
    };
    const sub = A.recorder(P);
    sub.items.push(...items.filter((i) => has(i)));
    sub.solids.push(...(R.solids as Any[]).filter((s) => has(s)));
    sub.tubes.push(...(R.tubes as Any[]).filter((t) => cyclesOfRoute.get(t.name)?.includes(cycle) ?? true));
    sub.routes.push(...(R.routes as Any[]).filter((t) => cyclesOfRoute.get(t.name)?.includes(cycle) ?? true));
    const result = A.audit(sub, P, { frames: [], apart: false, allow: ALLOW, crowd: CROWD });
    const fails = A.failures(result);
    console.log(`\n===== ${cycle}: ${fails} problem(s), ${sub.items.length} items, ${sub.tubes.length} tube runs`);
    if (fails) console.log(A.report(result, { limit: 60 }));
    failed += fails;
  }
  console.log(failed ? `\naudit FAILED: ${failed}` : "\naudit passed");
  if (failed) process.exitCode = 1;
}
