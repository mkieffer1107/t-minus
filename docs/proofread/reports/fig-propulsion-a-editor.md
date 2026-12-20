# fig-propulsion-a: editor's report

I edited only files on my list: `src/widgets/propulsion/_engine-plumbing-model.ts`, `_turbopump-geometry.ts`, `_prop3-grain.ts` and `_gimbal-mount-art.ts`. I also added one test, `tests/engine-plumbing-labels.test.ts`. I did not touch `engine-plumbing.tsx` or `engine-cycle-diagram.tsx`, which belong to fig-propulsion-b. No number the reader sees has changed.

## The three items named in the summary (engine plumbing figure)

### 1. Full flow: "all" → "nearly all"

I checked each of the proofreader's six edits against the figure's own flow graph, which has two crossing taps: `tap-ox-ff` and `tap-fuel-ff`. **All six are kept.** Each one is precise: nearly all of each propellant goes to its own preburner and turbine, and all of both passes through a preburner and a turbine. The six edits are:
- step 3 "Nearly all of the oxygen goes up…"
- the caption, "nearly all the fuel drives the fuel pump, nearly all the oxygen drives the oxygen pump, and both arrive at the injector as gas"
- the fuel and oxygen turbine hovers
- the two preburner hovers

I also changed one more sentence. The proofreader had left step 1, but read literally it said all the methane goes to the fuel-rich preburner, while step 4 sends "a little methane" to the oxygen-rich one.
- `_engine-plumbing-model.ts:313`, FFSC step 1. Old: "Liquid methane is pumped through the cooling jacket and then, all of it, to the fuel-rich preburner." New: "Nearly all of the liquid methane is pumped through the cooling jacket and on to the fuel-rich preburner."

Two other sentences stay as they are, because both are true:
- step 6, "With all the propellant through a turbine"
- ORSC step 2, "All of the liquid oxygen goes up…" (only kerosene is tapped in that cycle)

The lesson and glossary already say the same thing (someone else changed them): lesson 10, lines 336 and 379, and `glossary-prop-2.yaml`, line 119. No other file on my list describes full flow.

Two strings outside my list should match. They are fig-propulsion-b's (the coordinator says their editor is fixing the Raptor note):
- `engine-cycle-diagram.tsx:213`, the Raptor note, still says "All the fuel drives the fuel turbopump, all the oxygen drives the oxygen turbopump." It should say "nearly all … nearly all".
- `engine-cycle-diagram.tsx:160`, the fuel-rich staged readout, says `"fuel-rich preburner (all the fuel)"`. That disagrees with its own note on line 163 ("Nearly all the fuel…") and with this figure. It should say "(nearly all the fuel)".

### 2. Warm fuel labeled and drawn as liquid

**The bug.** The pipe from the jacket to the preburner had fluid `"fuel"` in two cycles:
- fuel-rich staged, `riser-pb`: the hover said "Liquid hydrogen: from the cooling jacket to the preburner."
- full flow, `riser-ff`: the hover said "Liquid methane: from the cooling jacket to the fuel-rich preburner."

In both, the pipe had liquid dashes and the key gave it the liquid's name.

**Every link that leaves the jacket, checked cycle by cycle:**
- Expander: `riser-turbine` and `hot-down` already carry `fuelGas`. Correct.
- Gas generator and oxygen-rich staged: kerosene passes from the jacket to the injector inside the hardware (`pipe: null`), so no pipe is drawn. Kerosene stays liquid there in any case.
- Every tap leaves the pump before the jacket, so all of them are cold liquid. Correct.

**Changes in `_engine-plumbing-model.ts`:**
- Line 268, `riser-pb`: `fluid: "fuel"` → `fluid: "fuelGas"`.
- Line 301, `riser-ff`: `fluid: "fuel"` → `fluid: "fuelGas"`.
- Line 449, `fluidName("fuelGas")`: it used to return "hydrogen, warmed to a gas" for every cycle, which would have mislabeled the methane. It now returns "hydrogen, warmed to a gas" for hydrogen cycles and "methane, warmed in the jacket" for the full-flow cycle. A comment gives the reason.
- Lines 11–14: the `Fluid` doc comment now says what `fuelGas` means.

**Why the methane is not called a gas.** Hydrogen leaves the jacket far above its critical temperature (33 K), so "gas" is right, and the lesson says so for the expander. The course's own methane example (lesson 12, lines 270–272: 65 kg/s, 20 MW) warms the methane by only about 90 K. That takes it from about 111 K to about 200 K, close to its critical temperature of 191 K, at several hundred bar. That is a dense fluid, so the figure names it without claiming a phase.

**What the reader sees now:**

| | Riser hover | Key entry |
|:--|:--|:--|
| Fuel-rich staged | "Hydrogen, warmed to a gas: from the cooling jacket to the preburner." | "hydrogen, warmed to a gas" |
| Full flow | "Methane, warmed in the jacket: from the cooling jacket to the fuel-rich preburner." | "methane, warmed in the jacket" |

In both cycles the riser now carries the warmed-fuel dots instead of the liquid dashes. I confirmed this by rendering the figure server-side for all six cycles: the riser's dash pattern is `0.01 4.5`, the same as the expander's riser, and no render printed NaN or undefined. The tint is unchanged, because warmed fuel uses the fuel tint. Painter's keys are stored by item name, and no name changed.

### 3. Hover reads "Pipe: ."

This one is fixed by fig-propulsion-b in `engine-plumbing.tsx:207`. Their change is already in the working tree: any item drawn with a pipe, other than the two main valves, now names that pipe.

The coordinator asked me to check every other hover target. Apart from the stand, which has no hover, the geometry has 47 distinct (part, pipe) hover targets. I tested each one in every cycle that draws it:
- With the old logic, only one is empty: the expander's turbine-top pad (`turbine` / `riser-turbine`), which gave "Pipe: .".
- With the new logic, none is empty or missing a name. Every pipe drawn in a cycle has a link in that cycle, so `aboutPipe` never returns null, and no item has part `"pipe"` without a pipe id.

So the hover fix needs no change in the model. The pad now reads "Hydrogen, warmed to a gas: from the cooling jacket to the turbine."

The new test `tests/engine-plumbing-labels.test.ts` checks two things:
- no link from the jacket carries the cold liquid, and none is named "liquid …";
- every item in every cycle that draws it has a name and a description.

## The rest of the proofreader's "For the editor"

4. **Kerosene's stoichiometric ratio, 3.41 against 3.42.** Left as it is: the figure shows "stoich. 3.4", which agrees with both values.
   - `_propb-chem.ts` uses 3.41, between CH₂ (3.42) and RP-1 as CH₁.₉₅ (3.41). The problem case on lesson 09, line 201 was computed from this model at 3.41: T 3812.3 K, M 26.013.
   - The answer changes by only 0.05 percentage points (5.38% against 5.43%), well inside its ±0.3 tolerance.
   - Optional lesson tidy-up (lesson 09, line 201): `rst: 3.41, T1: 3812, M1: 26.01` → `rst: 3.42, T1: 3811, M1: 26.03`. These are the model's values at 3.42.
5. **The proofreader's "unsure" items:**
   - **Oxygen-rich staged caption: fixed.** "the fuel only cools the wall" was wrong twice over: the fuel also burns in the chamber, and a small tap of it goes through the preburner and turbine (step 3).
     - `_engine-plumbing-model.ts:251`. Old: "…on its way to the chamber; the fuel only cools the wall." New: "…on its way to the chamber; most of the fuel goes through the cooling jacket instead."
   - **Gas-generator step 3: fixed.** The step said "main oxygen valve" but the hover names the part "Main oxidizer valve". This was the only step that used another name for it.
     - `_engine-plumbing-model.ts:183`. "the main oxygen valve" → "the main oxidizer valve".
   - **"gas–gas injection" with an en dash: left.** The book writes paired terms with an en dash ("fixed–fixed", "free–free", "methane–oxygen", "aluminum–lithium", dozens of times). The figure follows house style, and the lesson's hyphen is the odd one. Optional lesson replacements in lesson 10:
     - line 346: "The third is gas-gas injection." → "The third is gas–gas injection."
     - line 379: "…and gas-gas combustion." → "…and gas–gas combustion."
   - **Expander step: fixed, to match the lesson.** The lesson says "stay small, at most about 100 to 200 kN" (line 241), and the glossary says "limited to modest thrust (≈ 100 to 200 kN)". The figure's "stay near" suggested they cannot be smaller.
     - `_engine-plumbing-model.ts:217`. Old: "…closed expanders stay near 100 to 200 kN." New: "…closed expanders stay small, at most about 100 to 200 kN."
   - **Turbopump fuel-pump hover: fixed.** It compared the pump with an impeller. The fuel impeller tip is drawn at 36 against 29, and √(4,154 m / 2,681 m) = 1.245 matches 36/29 = 1.241.
     - `_turbopump-geometry.ts:430`. "…330 bar; it is larger than the oxygen impeller because kerosene needs more head" → "…330 bar; its impeller is larger than the oxygen one because kerosene needs more head".
   - **Turbopump oxygen-pump hover: fixed.** The new wording follows lesson 11, line 60 (the diffuser turns the speed into pressure).
     - `_turbopump-geometry.ts:433`. "…which collects it and slows it to pressure" → "…which collects it and slows it, turning its speed into pressure".
   - **Comments that disagreed with the drawing: fixed.** No reader sees them.
     - `_gimbal-mount-art.ts:472`. The rod rings are 5 drawing units = 20 mm apart, and only the zero ring is stronger. Old: "a ring every 5 mm, a stronger one every 20 mm, the zero at the gland when centered." New: "a ring every 20 mm (5 drawing units), the zero ring stronger and at the gland when centered."
     - `_gimbal-mount-art.ts:610`. The loop steps 2°. Old: "ticks every degree." New: "ticks every 2°, longer at 0 and ±10°."
   - **Missing motor class: fixed.** AUTHORING §7.12 uses an em dash for a missing value. No setting reaches this case at present.
     - `_prop3-grain.ts:264`. `return "–"` (en dash) → `return "—"` (em dash).

## Items fig-propulsion-b's proofreader raised about my files

- **Nozzle hover in the pressure-fed cycle: fixed.** It said "its wall is cooled like the chamber's", but that cycle's step 4 says there is no cooling jacket and the wall is an ablative liner. The real engine named there, the Apollo SPS, has a radiation-cooled nozzle extension, not an ablative one.
  - `_engine-plumbing-model.ts:432`, pressure-fed only. New: "expands the gas to high speed; like the chamber, it has no cooling jacket". The pumped cycles keep their text, which is true of the drawn jacket.
- **Turbopump turbine hover: fixed.** Shown after "Turbine:", the old text put two colons in one line.
  - `_turbopump-geometry.ts:428`. "…drives the bladed wheel: all the shaft power comes from here" → "…drives the bladed wheel; all the shaft power comes from here".
- The main oxidizer valve, the oxygen-rich caption, the oxygen-pump hover, the grain dash and the gimbal comments are the same items as above.

## Lesson sentences

None has to change. The lesson and glossary sentences on full flow already say "nearly all". The optional tidy-ups are listed above: the two "gas-gas" in lesson 10, and the kerosene case in lesson 09, line 201. No lesson or problem quotes any text I changed. I searched for "only cools", "stay near", "main oxygen valve" and "slows it to pressure".

## Checks

- `bun run typecheck`: clean, for the whole project as it stands.
- `bun test tests/widgets.test.tsx tests/qa-widgets-a.test.tsx tests/qa-widgets-b.test.tsx tests/engine-plumbing.test.ts tests/engine-plumbing-labels.test.ts tests/turbopump-model.test.ts tests/gimbal-mount.test.ts tests/nozzle-bench.test.ts`: 150 pass, 0 fail.
- `bun test tests/qa-text.test.tsx tests/figures.test.ts`: 15 pass, 0 fail.
- No existing test pins the old text or the old fluid. The new label test would fail on the old model, because `riser-pb` and `riser-ff` were `"fuel"`.
