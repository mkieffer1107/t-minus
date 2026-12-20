# fig-propulsion-b: editor's report

I edited 10 of my 14 files: cooling-wall-temperature, engine-cycle-diagram, engine-plumbing, engine-workbook, expansion-altitude, gimbal-mount, mixture-ratio-explorer, nozzle-bench, nozzle-profile and turbopump-cutaway. I did not edit rocket-equation, solid-grain-burn, staging-payload or thrust-terms; I reviewed them and nothing needed changing. I did not touch `src/widgets/lib`, any `_*.ts` helper, `content/`, the tests or git. I added no test file: every logic fix lives inside a component and is not exported.

Checks after the last edit:
- `bun run typecheck` (tsc --noEmit): clean, no errors anywhere.
- `bun test tests/widgets.test.tsx tests/qa-widgets-a.test.tsx tests/qa-widgets-b.test.tsx tests/engine-plumbing.test.ts tests/nozzle-bench.test.ts tests/turbopump-model.test.ts tests/gimbal-mount.test.ts`: 148 pass, 0 fail.
- Before my edits the same files gave 130 + 18, also with no failures. No existing test pins the old text or behavior.
- The other editor's new tests/engine-plumbing-labels.test.ts: 2 pass, 0 fail.
- I also rendered every changed figure with `renderToString` at the defaults and at the edge settings named below: no NaN, no `undefined`, no KaTeX errors. Script: <scratch, not kept>/fpb-render.tsx.

## 1. Behaviors the proofreader reported (items 1 to 7)

**1. engine-plumbing: "Pipe: ." on hover. Fixed.** Reproduced: in the expander cycle, the item `riser-turbine.port` has `part = "turbine"` and `pipe = "riser-turbine"`. `onPointer` turned it into `{ part: "pipe", pipe: undefined }`, which printed "**Pipe**: .". As a side effect, every pipe lit up.
- engine-plumbing.tsx:207, old: `const target = { part: pipe && !["mainFuelValve", "mainOxValve"].includes(part) ? "pipe" : part, pipe: part === "pipe" ? pipe : undefined } as { part: PartId; pipe?: PipeId };`
- New:
  ```ts
  const onPipe = !!pipe && part !== "mainFuelValve" && part !== "mainOxValve";
  const target = { part: onPipe ? "pipe" : part, pipe: onPipe ? pipe : undefined } as { part: PartId; pipe?: PipeId };
  ```
  A two-line comment sits above it.
- Checked: all 384 drawn items in all 6 cycles, run against the current `_engine-plumbing-model.ts`. The old logic left 1 empty line; the new logic leaves 0. Script: <scratch, not kept>/fpb-hover.ts. The port now reads "Hydrogen, warmed to a gas: from the cooling jacket to the turbine." and lights only the riser. The fig-propulsion-a editor confirms this.

**2. nozzle-bench: "doubling ε" was capped at 120. Fixed.** Old (line 37): `const twice = Math.min(RANGES.eps[1], eps * 2);`, and the C_F gain was measured against `r.cfVac`. New: `const from = eps * 2 <= RANGES.eps[1] ? eps : eps / 2; const twice = from * 2;`. Both gains (C_F and length) are now computed from `from`, and the caption prints `{fmtEps(from)}`. Results:
- Defaults are unchanged: "from 16 to 32 … only 3.8% … 55% longer".
- ε 80: "from 40 to 80 … 2.8% … 49%". It used to say "from 80 to 120".
- ε 120: "from 60 to 120 … 2.5% … 47%". It used to say "from 120 to 120 … 0.0% … 0%".
- A rounding quirk was already there before my change: at some log-slider values the two numbers do not look exactly doubled, for example ε 30.6 gives "from 31 to 61". I left it.

**3. nozzle-bench: λ was never defined. Fixed** by showing the loss instead of the symbol.
- The C_F readout's unit was `` `· λ ${r.lambda.toFixed(3)}` `` and is now `` `· divergence loss ${lossBell.toFixed(1)}%` ``, with `lossBell = (1 − λ)·100`.
- The caption sentence "A shorter bell turns more sharply out of the throat and leaves at a wider angle." is now "A shorter bell turns more sharply out of the throat and leaves at a wider angle, so it loses more of its thrust to divergence (a 15° cone loses 1.7%)."
- The 1.7% is computed from the model's exported `CONE` as (1 − cos 15°)/2.
- At the defaults the readout shows "1.797 · divergence loss 1.5%". At 100% it shows 0.8%, and at 60% about 2.2 to 3.5%.
- This also settles lesson item 2 below: the reader can now compare the bell with the cone.

**4. nozzle-profile: "6.77e-3". Fixed.** Old: `value={exit.p < 0.01 ? exit.p.toExponential(2) : exit.p.toFixed(3)}`. New: `value={exit.p} sig={3}`, which uses the toolkit's formatNumber. It shows "0.00677" at the defaults, "0.0435" at ε 4, and "6.57 × 10⁻⁴" at ε 100. The lesson (08-nozzle-performance.md:75 and :208) works with 0.0068, which agrees.

**5. gimbal-mount: hyphens as minus signs. Fixed.** I imported `formatNumber` from "../lib". Both sliders changed `format={(v) => v.toFixed(1)}` to `format={(v) => formatNumber(v, ".1f")}`. The spoken sentence changed `pitch ${pitch.toFixed(1)}, yaw ${yaw.toFixed(1)}` to `pitch ${formatNumber(pitch, ".1f")}, yaw ${formatNumber(yaw, ".1f")}`. They now show "−8.0", and "0.0" rather than "-0.0".

**6. expansion-altitude: "Ideal I_sp, ideal", and the thin band where the two notes disagreed. Fixed.**
- New module helper `expansionOf(pe, pa)`, which returns "ideally expanded", "underexpanded" or "overexpanded" using the readout's old test, |ln(pₑ/pₐ)| < 0.1.
- The readout state became `separated ? "separated" : expansionOf(pe, pa)`, and the tone test became `state === "ideally expanded"`.
- The drawing's note used its own 1.1 and 0.9 thresholds. It now uses the same helper, with the same three strings as before.
- The label now reads "Ideal I_sp, ideally expanded". For example, at ε 16 and 3.5 km both the readout and the note say ideally expanded.

**7. `_prop3-grain.ts:264`, the en dash.** That file belongs to fig-propulsion-a, and the line cannot be reached. I am passing it along without a change.

## 2. The proofreader's own wording changes: re-read

I kept 11 of the 12 and changed one back in part.
- **engine-workbook nozzle sketch:** the proofreader changed "flow detaches at sea level" to "flow may detach at sea level" in both states. I made it depend on the state: `{sepTone === "bad" ? "flow detaches at sea level" : "flow may detach at sea level"}`. Why: in red the readout says "separated", and "may" understated it. In amber, which includes the default design, the hedge is right.
- **Kept, and true:**
  - "fuel-rich" turbine exhaust.
  - "one per high-pressure turbopump". Checked against the Boeing/Rocketdyne *SSME Orientation* (BC98-04): two fuel-rich preburners drive the two high-pressure turbopumps, and the engine has two high-pressure and two low-pressure turbopumps.
  - The electric row "no turbine: battery-powered motors". Checked: Rutherford's pumps are driven by brushless DC motors on lithium-polymer batteries, and the engine has no turbine.
  - aria-label "the … engine cycle".
  - The engine-plumbing caption reorder. The arrow keys call `next()` and `prev()`.
  - engine-workbook "separated", "at risk of separating", and the em dash for a missing value.
  - mixture "best Isp at O/F ≈ …".
  - The nozzle-profile colon split.
  - thrust-terms "crosses zero" (3.0 km gives −0.1 kN, 3.5 km gives +2.9 kN).

## 3. Items the proofreader was unsure of

- **cooling-wall-temperature:** I changed the label "ΔT across gas film" to "Gas film's share of the drop". The value is a share (84%), and the lesson (12-engine-cooling.md) speaks of "84% of the drop".
- **engine-cycle-diagram, expander note:** "waste heat from the chamber boils and warms the hydrogen, which spins…" is now "waste heat from the chamber turns the hydrogen into a warm gas, which spins…". In the RL10 the jacket is above hydrogen's critical pressure, so nothing boils. The lesson says the hydrogen comes out "as a warm gas".
- **engine-cycle-diagram, legend:** the full-flow cycle now reads "FPB/OPB preburners" to match its boxes. The code went from `{c.burners.length > 0 ? (…GG…: "PB preburner") : ""}` to `{c.burners.length > 1 ? "FPB/OPB preburners" : c.burners.length > 0 ? (…unchanged…) : ""}`.
- **Gimbal comments in `_gimbal-mount-art.ts`:** left. They are not shown to the reader, and the file is not mine.

## 4. The coordinator's added items

**Full-flow "nearly all" (engine-cycle-diagram).**
- The Raptor note (line 213) went from "All the fuel drives the fuel turbopump, all the oxygen drives the oxygen turbopump. Huge turbine flow means cooler turbines; both propellants arrive as hot gas. Routing simplified." to "Nearly all the fuel drives the fuel turbopump and nearly all the oxygen drives the oxygen turbopump; the little left of each burns in the other preburner. With all the propellant passing through a turbine, the turbines run cooler, and both propellants arrive as hot gas. Routing simplified."
- That matches 10-engine-cycles.md:336 and :379 and the glossary. The full-flow `drive` readout ("two preburners: fuel-rich and oxygen-rich") never said "all".
- **Line 160 is not the full-flow row. It is the RS-25 row** (fuel-rich staged combustion). I made it **"most"**, not "nearly all":
  - `drive` went from "fuel-rich preburner (all the fuel)" to "fuel-rich preburner (most of the fuel)".
  - The note went from "Nearly all the fuel and a little oxygen burn…" to "Most of the fuel and a little oxygen burn…".
  - Why: the SSME Orientation gives 76% of the hydrogen flow and 11% of the oxygen flow to the two preburners. The fuel preburner takes 50% and the oxidizer preburner 26%.
  - The lesson's own definition (10-engine-cycles.md, start of "Closing the cycle") says a preburner "burns most or all of one propellant". So "most" is both true and in the lesson's words, while "nearly all" would overstate three quarters.
- The RD-180 row keeps "(all the oxygen)". That is true: all of its oxygen goes through the oxygen-rich preburner.

**For fig-propulsion-a (`_engine-plumbing-model.ts`, RS-25 cycle).** Three strings say "nearly all" of the hydrogen. To agree with the source and with the cycle diagram beside it, I suggest:
- :278, old: "From the top of the jacket it rises to the preburner: nearly all of the fuel goes this way." New: "From the top of the jacket it rises to the preburner: most of the fuel goes this way."
- :284, old: "Nearly all the hydrogen burns a little oxygen in the preburner, drives the turbine and is then burned in the chamber." New: "Most of the hydrogen burns with a little oxygen in the preburner, drives the turbine and is then burned in the chamber." This also adds the missing "with".
- :407, old: "burns nearly all the hydrogen with a little oxygen; the gas is clean and carries much energy". New: "burns most of the hydrogen with a little oxygen; the gas is clean and carries much energy".

The proofreader's other notes on that file (:180, :248, :429, the riser fluids) and on `_turbopump-geometry.ts` (:428 two colons, :433 "slows it to pressure") are already fixed in the working tree.

**Molar mass as 𝓜.**
- mixture-ratio-explorer caption: `c^* \propto \sqrt{T_c/M}` is now `c^* \propto \sqrt{T_c/\mathcal{M}}`. Readout label: `<M>{"M"}</M>` is now `<M>{"\\mathcal{M}"}</M>`.
- engine-workbook caption: "equilibrium T and M at about 150 bar" is now "equilibrium <M>T_c</M> and <M>\mathcal{M}</M> at about 150 bar".
- No variables were renamed. KaTeX renders both without errors.

**Hydrogen's molar mass.** The mixture caption "hydrogen's exhaust is far lighter (about 14 g/mol against 22)" now reads "(12 to 14 g/mol against 22 to 23)". These are the figure's own values: hydrogen 12.6 to 13.9 between O/F 5.4 and 6.3 (13.6 at the default 6.0), methane 22.4 at 3.6, and kerosene 22.8 at 2.36.

## 5. Something else I found

**turbopump-cutaway, suction margin.** It was printed to 1 significant figure (`formatNumber(margin, "1")`): the default 8.78 m showed "+9", and 26.7 m showed "+30". It is now `formatNumber(margin, "2")`, which shows "+8.8" at the defaults, "+27", and "−0.047 (cavitating)". I did not use ".1f", because it would print "0.0 (cavitating)" at 9 reachable settings.

## 6. Lesson sentences that should change (I did not edit content/)

1. **content/03-propulsion/10-engine-cycles.md:175.** Old: "The second shows the same cycles as hardware." New: "The second shows the same cycles, except the electric pump, as hardware." engine-plumbing has 6 cycles and no electric pump.
2. **content/03-propulsion/11-turbopumps-feed.md:233.** Old: "Raise the speed and watch the discharge pressure climb with its square and the power with its cube." New: "Raise the speed and watch the pressure rise climb with its square and the power with its cube." The readout is the pressure rise; the discharge pressure is the inlet pressure plus the rise.
3. **content/03-propulsion/16-design-an-engine.md:347.** No change needed now. The figure shows the bell's "divergence loss" and gives the cone's 1.7% in the caption. In the model, an 80% bell loses no more than the cone from ε 9 up: 1.5% at 16, 1.4% at 25, and 1.3% at 40, which covers every workbook value the lesson uses. At ε 8 both show 1.7%. Only at ε 4 to 7 does the bell show more, about 1.8 to 2.0%; the lesson's "about" covers that. Optional, for :345: "Set the expansion ratio to the value from your workbook." could become "Set the expansion ratio (the slider's area ratio) to the value from your workbook."

**Numbers a reader sees that changed:**
- nozzle-bench: "λ 0.985" became "divergence loss 1.5%", and the caption changed above ε 60.
- nozzle-profile: "6.77e-3" became "0.00677".
- turbopump: the margin "+9" became "+8.8".
- mixture: the molar-mass ranges.
- gimbal: the minus glyph.

I searched content/ for λ, 0.985, 6.77, divergence factor, "8.8 m" and the suction margin. No lesson or problem quotes any of the old values.
