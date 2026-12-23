# structures-1: stress-strain, beams-bending, pressure-vessels

All three pass `check` with 0 errors and 0 warnings, `try.ts` with nothing to fix, and voice-lint and spelling with 0. `arith.ts` reports only "scaled" lines, where the step to MPa, kN or mm is printed in the same line. Every new numeric problem, and every numeric part of a `steps` problem, was solved a second time in a spec file, together with the usual wrong ways. Formula parts were checked against their catches only.

Minutes follow the brief's rule (prose, stops, problems), so they've roughly doubled or tripled: 32 → 95, 40 → 105, 40 → 90. The pilot says 65, which I think is lower than the same rule gives. Worth settling one way for the whole course.

## stress-strain

**Stops (3).** The strain left in a bar after it's pulled past yield and let go, ε − σ/E. The margin of safety, asked as "by what fraction could the load grow?", before it has a name. The share of a load that goes through one of two parts that stretch together.

**Practice**
1. `size-the-rod` (new, half done): both working stresses are given, the reader picks one and finds the diameter.
2. `stretch-or-strength` (new, steps, 4 parts): area for a stretch limit; the length where stretch takes over from stress; a diameter; what a stronger alloy would save (0 when stretch decides, about two thirds of the variants).
3. `which-metal` (new, method not named, diagnosis): is a bar titanium, from a pull-test record that went past yield. Answer is E from the unloading.
4. `parallel-load-share` (existing).
5. `tank-on-rods` (new, method not named, needs newtons-laws, a call): margin of four rods carrying a tank under engine thrust; mass at ignition is there and isn't the one to use. Negative in 45%.
6. `sister-strap` (new, method not named, a call): what a reinforcing strap does to the load at first yield. It makes things worse in 39% of the variants.
7. `it-didnt-break` (new, written): reply to a colleague who calls a permanently stretched strut qualified.

**Objectives.** One added, on parts that share a load. `exercises` is now newtons-laws (it had none).

## beams-bending

**Stops (4).** M(x) at a cut in a cantilever. The strain of a fiber, y/R. The integral for a thin tube's I. The slope at the tip, PL²/2EI. I asked for the slope and not the deflection because the deflection is in the table two sections earlier.

The slice drawing used to come before the strain question and has σ = Ey/R written on it. It now comes after the question, and the text asks the reader to sketch the slice.

**Practice**
1. `swing-arm-wall` (new, half done): the two moments are given; add them and find the wall.
2. `two-cradles` (new, steps, 4 parts): moment over a cradle and at mid-span of a stage lying on its side; the best place for the cradles; the largest moment where the road makes you put them.
3. `aligned-on-the-ground` (new, method not named): how far off a star tracker points once gravity stops bending its bracket.
4. `boom-out` (new, method not named, needs newtons-laws, a call): how many thrusters may fire with a boom deployed.
5. `gauges-on-the-arm` (new, method not named, needs stress-strain, diagnosis): the weight on a crane arm from two strain gauges, with its position unknown. This is the one that tests shear as the slope of the moment.
6. `stock-tube` (new, a call, two limits): the lightest of two tubes and a bar. Stress alone decides wrongly in 72% of variants and deflection alone in 28%. The widest tube is the answer in 85%.
7. `fatter-or-thicker` (existing, written).

**Objectives.** The deflection one now includes the tilt; one added, on choosing a section for two limits. `exercises` gained newtons-laws.

**Prose trimmed.** The last section went over the 900-word warning with the new stop, so I cut about 40 words of connecting text there and one sentence in the first section. No step or number went.

## pressure-vessels

**Stops (3).** Hoop stress (this was a plain think). Axial stress. The mass of a cylinder's wall in terms of the volume, with r on the keyboard as well, so the keys don't give away that it cancels.

The drawing of the two cuts shows the forces for the axial cut before that stop, though not the result. The heading "Tank mass depends on pressure times volume" hints at the third. I left both, since the working is still the reader's. The `summary` and one objective gave the third away outright and are reworded.

**Practice (six)**
1. `thinnest-wall-they-make` (new, half done): a small titanium tank where the shop's thinnest wall may govern (it does in 75%).
2. `price-of-helium` (new, steps, 3 parts, needs thermo-gases): bottle mass per kilogram of gas, from which the pressure cancels; a number; the saving from storing it at 90 K.
3. `split-around` (new, method not named, diagnosis): the strength of a weld from how and when a test tank tore.
4. `bottom-of-the-tank` (new, method not named, needs fluids): the wall at the bottom, with two flight moments to choose between (62% and 38%).
5. `pumps-or-pressure` (new, method not named, a call): kilograms saved by pumps; negative in 63%. The tank pressure has to be worked out.
6. `a-little-more-pressure` (new, written): reply to a colleague who wants to raise the pressure above the proof test.

Six and not seven: these cover every objective, and the older problems either rerun an example or repeat one of the six. If you want a seventh, `pressure-fed-dv-loss` is the best of them.

**Objectives.** The mass one reworded; one added, on judging a tank from a test or a failure; the pressure-fed one now asks for a decision. `exercises` gained thermo-gases.

## Needs a change elsewhere

- A `catch` can't contain `pi`: the check says it "is not one of `vars`" (`fieldKeys` in `src/build/problems.ts`), though an answer can. I wrote `acos(-1)` in the four or five catches that need it. It works and readers never see it.

## Less sure of

- `pumps-or-pressure`: the pump masses (60 to 180 kg) and 1.1 kg of helium and bottle per bar per cubic meter are my round figures. The second agrees with what `price-of-helium` gives for titanium at room temperature.
- `price-of-helium` treats helium as an ideal gas at a few hundred bar, and says so. At 90 K that's rough.
- `thinnest-wall-they-make`: 0.6 to 0.8 mm as the thinnest half-sphere a shop can form is plausible, not sourced.
- `boom-out` states the factor of two for a sudden push in the prompt. It isn't derived.
