# fig-propulsion-a: proofreading the wording in the figures (helper files)

All fifteen files are helpers (`_`-prefixed). The figures that show their text (engine-plumbing, gimbal-mount, nozzle-bench,
nozzle-profile, expansion-altitude, solid-grain-burn, mixture-ratio-explorer, engine-workbook, turbopump-cutaway) belong to
fig-propulsion-b. I read those figures and their lessons only to compare against, and changed nothing outside my list.
Reader-visible text in my files sits in `_engine-plumbing-model.ts` (steps, captions, hovers, fluid and node names),
`_turbopump-geometry.ts` (the PARTS hovers), `_prop3-grain.ts` (grain names and notes, motor class letters),
`_propb-chem.ts` (fuel formulas, stoichiometric ratios, "Raptor ≈ 3.6" notes) and `_gimbal-mount-art.ts` (the actuator
names "yaw" and "pitch" in the spoken line). The other files have no reader-visible text; I read them to check the drawing
against what the text says.

## Files (15 of 15 read)

### src/widgets/propulsion/_engine-plumbing-model.ts: 6 changes

The full-flow cycle (Raptor) said "all" where the figure itself draws a tap of the other propellant: step 2 sends "a
little oxygen" from the oxygen pump into the fuel-rich preburner (pipe `tap-ox-ff`), and step 4 sends "a little methane"
from the fuel pump into the oxygen-rich preburner (`tap-fuel-ff`). So "all of the oxygen goes to the oxygen-rich
preburner" contradicts the step just before it, and the two preburner hovers contradicted each other ("all of the
methane with a little oxygen" next to "all of the oxygen with a little methane"). "Nearly all" matches the figure's own
wording for the fuel-rich staged cycle ("burns nearly all the hydrogen with a little oxygen", "nearly all of the fuel
goes this way") and the lesson's "It burns most or all of one propellant with a little of the other".

| Where | Old | New |
|:--|:--|:--|
| FFSC step 3 | All of the oxygen goes up to the oxygen-rich preburner. | Nearly all of the oxygen goes up to the oxygen-rich preburner. |
| FFSC caption | …: all the fuel drives the fuel pump, all the oxygen drives the oxygen pump, and … | …: nearly all the fuel drives the fuel pump, nearly all the oxygen drives the oxygen pump, and … |
| Fuel turbine hover | spun by all of the fuel, burned fuel-rich; … | spun by nearly all of the fuel, burned fuel-rich; … |
| Oxygen turbine hover | spun by all of the oxygen, burned oxygen-rich; … | spun by nearly all of the oxygen, burned oxygen-rich; … |
| Fuel-rich preburner hover (FFSC) | burns all of the methane with a little oxygen | burns nearly all of the methane with a little oxygen |
| Oxygen-rich preburner hover (FFSC) | burns all of the oxygen with a little methane | burns nearly all of the oxygen with a little methane |

Left as they are (true for the drawing): FFSC step 1 "…through the cooling jacket and then, all of it, to the fuel-rich
preburner" (all of the methane that leaves the jacket does go there; the tap to the oxygen-rich preburner leaves the pump
before the jacket); FFSC step 6 "With all the propellant through a turbine" (true); ORSC "All of the liquid oxygen goes
up from the pump to the preburner" (true: only kerosene is tapped). Every number checked against lesson 10: Merlin about
100 bar, RS-25 about 200, RD-180 about 260, Raptor about 300, RL10 about 40, pressure-fed 5 to 20 bar, gas-generator gas
900 to 1,100 K, the engine lists.

### Files read, nothing wrong

- `_engine-plumbing-geometry.ts`: no reader-visible text. The routes agree with the steps: fuel enters the jacket at the
  bottom of the nozzle, the gas-generator exhaust leaves beside the nozzle, taps run from the tops of the pumps to the
  burners' side ports, the regulator sits on the helium bottle.
- `_engine-plumbing-keys.ts`: no text (painter's keys).
- `_engine-plumbing-settle.ts`: no reader-visible text (build-time script).
- `_gimbal-mount-model.ts`: at 8° the side force is 30,000 sin 8° = 4,175 N, the torque 12,526 N·m and the axial loss
  292 N (0.97%), as the caption and lesson 15 say ("about 4,200 N", "12,500 N·m", "1%").
- `_gimbal-mount-art.ts`: the names in the spoken line are right: yaw 8° moves the "yaw" actuator 24 mm and the "pitch"
  one under 1 mm, and the other way round for pitch. The rod rings are 20 mm apart and the blast-plate rings sit at 4°
  and 8°, as the caption says.
- `_nozzle-bench-model.ts`, `_nozzle-bench-art.ts`, `_nozzle-bench-draw.ts`: no text. At the defaults (throat 0.2 m,
  ε 16, 80% bell) I get exit 0.80 m, Me 3.60, C_F,vac 1.797, λ 0.985 (above the 15° cone's 0.983, as lesson 16 says) and
  a bell 0.90 m long against a 1.12 m cone, the same as the model.
- `_prop1-nozzle.ts`, `_propa-gas.ts`: no text; every formula (area-Mach, Γ, c*, critical pressure ratio, C_F, ideal
  expansion ratio) checked.
- `_prop3-grain.ts`: the grain notes match the drawing (30 mm core, 3 BATES segments, 8-point star, ends inhibited where
  it says). The tube grain at n = 0.35 gives 5,103 N·s (class L), burning area 283 to 754 cm² as in lesson 13, 5 MPa
  reference, 80 mm case.
- `_propb-chem.ts`: shown values match lesson 09's table ("Raptor ≈ 3.6", "Merlin ≈ 2.36", "RS-25 ≈ 6.0";
  stoichiometric 4.0, 3.4, 7.9). Best ideal-Isp mixture ratios 3.45, 2.80, 4.82 (lesson: about 3.5, 2.8, 4.8);
  methalox c* 1,842 m/s at 3.6 and C_F,vac 1.848, 1.887, 1.915, 1.937 for ε 15 to 30, as lesson 16's
  problem cases use (at ε 40 the model gives 1.9695 and the case says 1.970, a rounding difference).
- `_turbopump-geometry.ts`: every PARTS hover matches the drawing (a ball bearing beside the turbine and one between the
  two pumps; labyrinth runner in two groups with the helium purge groove between; toothed wheel under the
  speed pickup; nozzle ring and bladed wheel in the turbine; two pedestals; discharge gauge on the oxygen pump's outlet).
  "Kerosene needs more head" is right: 4,154 m against 2,681 m, so the fuel impeller must be about 1.25 times larger;
  it is drawn 36 against 29.
- `_turbopump-model.ts`: no text. At the defaults (30,000 rpm, 4 bar inlet) the figure reads a 300 bar rise, 18.2 MW,
  suction margin +8.8 m, cavitation below 3.01 bar; head 2,681 m and tip speed 229 m/s, as lesson 11 says ("2,680 m",
  "about 230 m/s"). The gauge needles stay on their scales across the slider ranges (at most 6 and about 369 bar on 8 and 400).

## Checks

- `bun run typecheck`: clean.
- `bun test tests/widgets.test.tsx tests/qa-widgets-a.test.tsx tests/qa-widgets-b.test.tsx tests/engine-plumbing.test.ts
  tests/turbopump-model.test.ts`: 138 pass, 0 fail.

## For the editor

1. **Full flow says "all" in the lesson and glossary (lesson should change).** Lesson 10 line 320: "a fuel-rich preburner
   takes all of the fuel and drives the fuel pump, and an oxygen-rich preburner takes all of the oxygen". Suggest
   "takes nearly all of the fuel … nearly all of the oxygen". Line 379: "passes all of each propellant through its own
   turbine" → "passes nearly all of each propellant through its own turbine". Glossary `full-flow-staged-combustion`
   (content/03-propulsion/glossary-prop-2.yaml line 119): "takes all the fuel … takes all the oxygen" → "nearly all".
   Lesson line 326 ("all of the propellant goes through one turbine or the other") is right as it stands. The other
   cycle figure, `engine-cycle-diagram.tsx` (fig-propulsion-b's), says "All the fuel drives the fuel turbopump, all the
   oxygen drives the oxygen turbopump", and should match whatever is chosen. If the editor prefers "all", my six edits
   above should be undone together, but then the figure's steps 2 and 4 contradict it.
2. **Warm fuel labeled liquid (model data, not changed).** In the fuel-rich and full-flow cycles the link from the top of
   the cooling jacket to the preburner (`riser-pb`, `riser-ff`) carries fluid `"fuel"`, so hovering the pipe reads
   "Liquid hydrogen: from the cooling jacket to the preburner." and "Liquid methane: from the cooling jacket to the
   fuel-rich preburner.", and the pipe has the liquid tint. Fuel that has cooled the chamber is warm gas (supercritical),
   as the figure's own expander text says ("leaves it as a warm gas"). The fix is a gas fluid on those two links in
   `CYCLES` (with a name like "hydrogen, warmed in the jacket"), which is a data change.
3. **Hover reads "Pipe: ." (behavior).** In the expander cycle the port pad where the riser meets the top of the turbine is
   drawn with part "turbine" and pipe "riser-turbine" (`_engine-plumbing-geometry.ts` lines 811 to 814).
   `engine-plumbing.tsx` line 207 turns any item that has a pipe into `{ part: "pipe", pipe: part === "pipe" ? pipe :
   undefined }`, so this pad gives `{ part: "pipe", pipe: undefined }`, line 222 falls back to `aboutPart("pipe")` =
   `{ name: "Pipe", about: "" }`, and line 225 prints "**Pipe**: .". Keeping the pipe id whenever the part becomes "pipe"
   would fix it. Found by reading the code, not seen in a browser.
4. **Kerosene's stoichiometric ratio in lesson 09.** Line 78 derives 3.42 for CH₂ and the table (line 186) gives 3.42, but
   the problem case on line 201 and the model use 3.41 (the figure shows "3.4", so it agrees with both). Harmless, but
   one value would be tidier.
5. **Unsure; left alone:**
   - ORSC caption "…; the fuel only cools the wall": a small tap of kerosene also goes through the preburner and turbine
     (step 3). "most of the fuel only cools the wall" would be exact.
   - Gas-generator step 3 says "the main oxygen valve"; hovering the valve says "Main oxidizer valve".
   - FFSC injector hover writes "gas–gas injection" with an en dash; lesson 10 writes "gas-gas".
   - Expander step "closed expanders stay near 100 to 200 kN"; the lesson says "at most about 100 to 200 kN".
   - Turbopump fuel-pump hover "an impeller and volute …; it is larger than the oxygen impeller": "its impeller is larger
     than the oxygen one" would compare like with like. Oxygen-pump hover "slows it to pressure" is terse.
   - Not reader-visible: `_gimbal-mount-art.ts` line 472 comment says "a ring every 5 mm, a stronger one every 20 mm"; the
     rings are 5 drawing units = 20 mm apart, as the caption says. `_prop3-grain.ts` line 264 returns an en dash for a
     missing class where house style uses an em dash, but no slider setting reaches it.
