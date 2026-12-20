# fig-flight-structures: proofreading report

Batch: the flight, structures and capstone figures (26 files). I read all 26 files. I rendered every figure at its defaults, and at the props the lessons use, through `react-dom/server` and read the text. I compared each figure with the passage of the lesson that shows it, and recomputed the readouts at the defaults (by hand, or with bun against the figures' own model files).

Checks after the edits: `bun run typecheck` passes (exit 0, no errors in any file). `bun test tests/widgets.test.tsx tests/qa-widgets-a.test.tsx tests/qa-widgets-b.test.tsx`: 130 pass, 0 fail. No test, lesson or glossary quotes any of the texts I changed.

There are 11 text fixes in 10 files, and every line of the diff is mine. No "Hopper", no exclamation marks and no em dashes as punctuation in any reader-visible text (an em dash appears only as a missing-value readout, which §7 rule 12 allows). The spelling is American throughout.

## Per file

### Flight

**src/widgets/flight/_atmo.ts**: read, nothing wrong. Pressure text kPa/Pa/mPa and powers of ten like "10⁻⁸" are fine.

**src/widgets/flight/_flight2-ascent.ts**: read, nothing wrong. No reader text.

**src/widgets/flight/_flight2-entry.ts**: read, nothing wrong. No reader text.

**src/widgets/flight/atmosphere-profile.tsx** (lesson 04-flight/01-atmosphere.md:386): 1 change.
- Old: "about 8.5 km hugs the density curve through the lowest 15 km, about 7 km is the best single number up to 80 km."
- New: "about 8.5 km hugs the density curve through the lowest 15 km, and about 7 km is the best single number up to 80 km."
- Why: comma splice.
- Checked: at the defaults T 216.7 K, p 19.4 kPa, ρ 0.312 kg/m³ (lesson: 0.31 kg/m³ at 12 km), model ÷ standard 0.71×. Both scale-height claims hold numerically: H = 8.5 km fits the density best over 0–15 km, and about 7.0–7.3 km is the best single value up to 80 km. The layer bands match the lesson's table.

**src/widgets/flight/ballistic-entry.tsx** (lesson 04-flight/08-reentry.md:431): 1 change.
- Old: "Change the <strong>ballistic coefficient</strong>: the peak deceleration barely moves, but it happens lower down and the heating gets much worse."
- New: "Raise the <strong>ballistic coefficient</strong>: …" (the rest is unchanged)
- Why: the sentence is only true for raising β. In the simulation, going from β = 50 to 5,000 kg/m² takes the peak from 12.0 to 14.6 g and its altitude from 55 to 21 km, and the peak heat flux rises from 48 to 499 W/cm². Lowering β does the opposite. The lesson asks the reader to try "a low β and a high one".
- Checked at the defaults: peak 13.1 g at 37 km. The Allen–Eggers readout of 11.4 g equals v₀² sin γ /(2eHg₀). Peak flux 128 W/cm² (analytic 129) and heat load 84 MJ/m² (analytic 84.1).

**src/widgets/flight/cp-cg-stability.tsx** (lesson 04-flight/05-rocket-stability.md:143): 1 change.
- Old: `value={margin.toFixed(2)}`
- New: `value={margin.toFixed(2).replace("-", "−")}`
- Why: when the rocket is unstable the "Static margin" readout showed a hyphen as its minus sign ("-6.60" at fin span 0). It now shows "−6.60". This is the same pattern commit 6d6297a used for C_F.
- Checked: the Barrowman fin term, the ogive nose CP at 0.466 of the nose length, and the defaults (CP 10.91, CG 8.00, margin 2.91 cal, "stable"). The verdict bands (<1 marginal, 1–3 stable, >3 over-stable) agree with the lesson's "roughly 1 to 2" and "several calibers".

**src/widgets/flight/gravity-turn-ascent.tsx** (lesson 04-flight/06-ascent-trajectories.md:224): 2 changes.
- "Path angle at cutoff": `run.meco.gamma.toFixed(0)` became `run.meco.gamma.toFixed(0).replace("-", "−")`. When the vehicle is already falling at cutoff the readout showed "-13" (kick 3.5°); it now shows "−13".
- "Perigee": `run.perigee.toFixed(0)` became `run.perigee.toFixed(0).replace("-", "−")`. For −100 < perigee < 0 the readout showed "-12"; it now shows "−12".
- Checked at the defaults: MECO at 74 km and 2.34 km/s with a 38° path angle, end of burn at 190 km and 7.80 km/s, perigee 183 km, "orbit". The lesson says about 70 km, 2–2.5 km/s and 30–40°. The caption's claims hold: with 10 t, kicks from 0.25° to 1.5° reach orbit, and from about 2.5° the vehicle falls back.
- Two problems with this figure's behavior are listed for the editor below: a −0 readout, and the "skims the air" verdict.

**src/widgets/flight/max-q-ascent.tsx** (lesson 04-flight/03-max-q.md:176): 1 change.
- Old: "Then throttle down through the bucket and see how much of the peak a small thrust cut removes."
- New: "Then throttle down between 4 and 15 km and see how much of the peak a small thrust cut removes."
- Why: the figure sits at line 176, but the lesson defines [[throttle-bucket]] at line 292 (and refers back to "the figure above"). AUTHORING §3 says nothing is used before the reader has it. The slider is labeled "Throttle from 4 to 15 km", and line 292 says "throttle down to 80% between 4 and 15 km".
- Checked: defaults Max-Q 15.0 kPa at T+66 s, 8.5 km, 258 m/s, Mach 0.8 (analytic ρ₀aH/e = 15.03 kPa). For the real rocket at T/W 1.4: 27.9 kPa at 10.9 km and T+63 s (lesson: "a little sooner, higher up and taller"). An 80% bucket gives 19.6 kPa (lesson: "roughly a third off").

**src/widgets/flight/terminal-fall.tsx** (lessons 04-flight/02-aero-forces.md:297, and 14-capstone/03-starship-flight.md:258 with β = 300 and a speed of 1,000): read, nothing wrong.
- Defaults: 326 m/s at the ground (lesson: "roughly 300 m/s"), sea-level terminal velocity 208 m/s, peak 7.4 g at 10 km, 56 s to fall.
- With β = 300 the ground speed is 70.1 m/s (lesson: 67–74).
- The β examples check out: skydiver 85/0.7 ≈ 121, Falcon 9 28,000/10.5 ≈ 2,667.

### Structures

**src/widgets/structures/_materials.ts**: 1 change.
- Old: `short: "Al-Li"`. New: `short: "Al–Li"` (en dash).
- Why: the lessons write "Al–Li" 16 times. The only hyphenated "Al-Li" in content/ is a search alias in a glossary. The same object's `name` is "Aluminum–lithium 2195", and the vehicle workbook writes "Al–Li 2195". This label is shown on the material buttons of stress-strain-curve and tank-sizing, and on the points and buttons of material-chart.
- Checked: all material values match the lesson tables (01-stress-strain.md "Here are the values the figure uses", and the table in 05-materials.md).

**src/widgets/structures/_struct1-beam.ts**: read, nothing wrong. Every formula checks: cantilever tip a²(3−a)/6 = 0.144 at a = 0.6, M = −0.600 at the wall, simply supported ab and wL²/8, 5/384, dM/dx = V.

**src/widgets/structures/_struct1-tank.ts**: read, nothing wrong.

**src/widgets/structures/_struct2-modes.ts**: read, nothing wrong.

**src/widgets/structures/_struct2-temps.ts**: read, nothing wrong. Its `TEMPS[].label` strings were used only by the material chart's aria-label, which now uses `short` (see material-chart). `label` is now unused, and the editor may delete it.

**src/widgets/structures/beam-diagrams.tsx** (lesson 05-structures/02-beams-bending.md:67): read, nothing certainly wrong. There is a note under "Unsure" below.

**src/widgets/structures/bending-modes.tsx** (lesson 05-structures/07-vibrations-modes.md:106): 1 change.
- Old: "(mode 1 is slowed to 0.5 Hz on screen; …"
- New: "(mode 1 is shown at 0.5 Hz on screen; …"
- Why: the animation always plays mode 1 at a fixed 0.5 Hz (`SHOWN_HZ`). Whenever f₁ is below 0.5 Hz it is sped up, not slowed. At the default mass and skin that is any length of 88 m or more, and at 120 m, 600 t and 2 mm f₁ is 0.19 Hz. "Shown at" is true for every setting. The "slow motion" wording elsewhere is listed for the editor below.
- Checked at the defaults: EI 7.3 GN·m², f₁ 0.70, f₂ 1.93, f₃ 3.79 Hz, as in the lesson.

**src/widgets/structures/material-chart.tsx** (lesson 05-structures/05-materials.md:170): 1 change, to the Svg aria-label.
- Old: `` `Yield strength against density for six rocket materials at ${tinfo.label}` ``
- New: `` `Strength against density for six rocket materials at ${tinfo.short}` ``
- Why: the old label read "…at Room temperature, 20 °C" or "…at Hot, 500 °C", with a capital in mid-sentence, which is ungrammatical. It also says "Yield", but the composite point is an ultimate strength: the caption says so, and the title and axis say "Strength". It now reads "…at 20 °C", "…at −196 °C" or "…at 500 °C".
- Checked: the cryogenic and hot values agree with the lesson prose (304L about doubles when cold, Al–Li gains 25%, Ti gains 59% and keeps about half at 500 °C, Inconel keeps nearly all). The ss-hard readouts are 965 MPa, 122 kN·m/kg and 24.4 MN·m/kg.

**src/widgets/structures/stress-strain-curve.tsx** (lesson 05-structures/01-stress-strain.md:209): 1 change.
- Old: "Yielded: bent for good". New: "Yielded: stretched for good".
- Why: the bar is pulled in tension. The lesson says "the bar is left a little longer than it was" and "a permanent stretch".
- Checked: default 0.50% strain on Al–Li gives 380 MPa and "Elastic". The ductilities match the lesson (304L 55%, Al–Li 10%, CFRP about 1.1%). There is a behavior issue below.

**src/widgets/structures/tank-sizing.tsx** (lesson 05-structures/03-pressure-vessels.md:324): 1 change.
- Old: "the real wall must also survive the loads of the next two lessons"
- New: "the real wall must also survive the loads of later lessons"
- Why: the next two lessons are 04-buckling and 05-materials. Vehicle loads is 06, the third lesson on.
- Checked at the defaults: σ 421 MPa, t 1.52 mm, 1,794 kg, 0.45% of the propellant (lesson table: 0.45%), r/t 1,204.

### Capstone

**src/widgets/capstone/_cap1-model.ts**: read, nothing wrong.

**src/widgets/capstone/_cap2-tanker.ts**: read, nothing wrong.

**src/widgets/capstone/_cap2-vehicle.ts**: read, nothing wrong. Its label strings are "Kerolox", "Methalox", "Hydrolox", "Al–Li 2195" and "301 stainless". The em dashes in it are in comments only.

**src/widgets/capstone/falcon9-dv-workbook.tsx** (lesson 14-capstone/01-falcon9-case-study.md:87): read, nothing wrong.
- Defaults: 3,744 and 5,500 m/s against the 9,244 m/s line, margin 0, 22.8 t.
- 17.5 t gives 3,816 and 6,115 m/s, and a 15.6 t reserve brings the stack back to the line.
- +100 m/s costs 0.85 t, as in the lesson.

**src/widgets/capstone/starship-payload-sensitivity.tsx** (lesson 14-capstone/02-starship-architecture.md:227): read, nothing wrong.
- Defaults: 115.1 t payload, Δv 3,209 m/s for the booster and 6,291 m/s for the ship, booster cost 0.082 t per t.
- +1 s of Isp is worth +1.34 t, and +100 m/s costs 7.62 t. All of these match the lesson's table.

**src/widgets/capstone/tanker-campaign.tsx** (lesson 14-capstone/04-orbital-refilling.md:263): read, nothing wrong. Defaults: 16 flights, 105 days, 12 with no losses, ceiling 2,842 t (lesson: about 2,840).

**src/widgets/capstone/vehicle-workbook.tsx** (lesson 14-capstone/06-capstone-design.md:169): read, nothing wrong. Every number the lesson quotes is reproduced:
- Liftoff mass 359 t; propellant 272 / 58.6 t; ε₁ / ε₂ = 0.056 / 0.052.
- Liftoff T/W 1.45; payload fraction 2.78% (lesson: about 2.8%); design Δv 9.87 km/s.
- Length 50.9 m (lesson: about 51 m); μc 1.67 s⁻² (lesson: about 1.7); 10.0°/s² at a 6° gimbal.
- Stage 2: a = 0.0413, b = 0.807 t, R = 5.43; stage-2 Δv 5.72 km/s.
- The stage-1 engine mass carries the 1.1 vacuum factor the lesson describes.
- The best split is at 34% (lesson: "about a third"). 30% and 40% are within 0.5% and 1.2% of the best (lesson: "within about a percent").
- ρw/σ is 1.60 times higher for steel than for Al–Li (lesson: about 1.6). Hydrolox density over kerolox is 0.35 (lesson: about a third).
- The check messages, units, tab names and step names all agree with the lesson's steps and its auto keys.

## For the editor

### Behavior that is wrong (not changed; evidence given)

1. **stress-strain-curve: the state reads "Elastic: springs back" while "Stretch kept if released" shows up to 0.2%.**
   - The model (Ramberg–Osgood, `ε = σ/E + 0.002(σ/σy)^n`) leaves permanent set below σy, and the figure reports it.
   - Al–Li: from 0.68% strain (512 MPa), "kept 0.01%", rising to 0.20% at 0.92% (550 MPa), all under "Elastic: springs back".
   - 304L: from 0.06% strain (107 MPa). Cold-rolled 301: from 0.38% (721 MPa). Ti: from 0.72% (815 MPa).
   - The caption says "While the dot is on the straight line the bar springs back when released. Past the yield line it does not." The lesson's 0.2%-offset definition of σy explains the model, but the figure contradicts itself on screen.
   - Fix options: call the state "Elastic" only while the kept stretch rounds to 0.00% (and something like "Nearly elastic" until σy), or set the kept stretch to 0 below σy.

2. **gravity-turn-ascent: the verdict "skims the air" is given for a perigee below the ground.**
   - Code: `run.perigee > 100 ? "orbit" : run.perigee > -50 ? "skims the air" : "suborbital"`.
   - At 16 t with a 0.8° kick the figure now reads "Perigee −12 km, Result: skims the air". At 17 t and 1.8° the perigee is −40 km with the same verdict.
   - A perigee below 0 km means the path meets the Earth, so the vehicle is suborbital. Suggest a threshold of 0 for "skims the air".

3. **gravity-turn-ascent: the "Path angle at cutoff" readout shows "−0°".**
   - This happens at 10 t / 2.5°, 12 t / 2.4°, 17 t / 2.1°, 2 t / 3.0°, 5 t / 2.8° and 7 t / 2.7°, where γ is between −0.5° and 0. It is the region the caption invites ("with a few degrees it falls back").
   - Before my change it read "-0". A proper fix needs the no-negative-zero formatter (`fx(x, 0)` in structures/_materials.ts, or a numeric `Readout` value), which is a code change, so I left it.
   - The same edge exists in principle for cp-cg-stability's "Static margin" (−0.005 < margin < 0 gives "−0.00"), but it is rare.

4. **bending-modes: "in slow motion" is false for long or heavy vehicles.**
   - The phrase appears in three places: the caption's first clause, the Svg aria-label ("animated in slow motion"), and the lesson (07-vibrations-modes.md: "The figure plays the first three modes in slow motion").
   - `SHOWN_HZ` is fixed at 0.5, so whenever f₁ < 0.5 Hz the animation runs faster than the real vehicle. At the default mass and skin that is any length of 88 m or more. At 120 m, 600 t and 2 mm it runs 2.6× fast (f₁ = 0.19 Hz).
   - Either play mode 1 at min(0.5 Hz, f₁), or drop "slow motion" in all three places.

### Where the lesson should change

5. **14-capstone/06-capstone-design.md:375, "The cures are more thrust, a shorter vehicle (a larger diameter) or a larger gimbal range."**
   - In the workbook μc = 6F/(mL) does not depend on the gimbal limit, so a larger gimbal range never clears the μc < 0.5 flag. It raises only "Max pitch acceleration". The workbook's own message says "Add thrust, or shorten the vehicle with a larger diameter".
   - Suggested: "The cures are more thrust or a shorter vehicle (a larger diameter). A larger gimbal range raises the pitch acceleration at full gimbal, but it doesn't change μc, so it won't clear the flag."

6. **Same passage: "trim the stage-1 engines back to a liftoff F/W of 1.3 or a little less."**
   - With hydrolox at 2 m and the default 850 kN engines, the engine count jumps from T/W 1.53 (3 engines, μc 0.54, no flag) to 1.03 (2 engines, which fails the T/W check).
   - The flag with a passing T/W only appears if the per-engine thrust is lowered: 3 × about 720 kN gives T/W 1.3 and μc about 0.46 at L ≈ 165 m.
   - The recipe works, but "lower the stage-1 engine thrust until the liftoff F/W is about 1.3" would steer the reader to the right slider.

### Unsure, or style (not changed)

7. **Missing thousands separators next to readouts that have them.** Changing these needs a different formatter call (code), so I left them.
   - terminal-fall: the "Speed at 60 km" slider shows "1200"/"2000", while the β slider shows "2,700".
   - tank-sizing: "density 2700 kg/m³" and r/t "1204" (and the volume slider above 999 m³, for example "1200"), while the mass shows "1,794 kg".
   - tanker-campaign: "Boil-off ceiling 2842 t" and the plot label "needed 1200 t". The lesson writes 2,840 and 1,200.
   - vehicle-workbook footer: "bulk density ≈ 1020 kg/m³". The lesson writes 1,020.

8. **max-q-ascent legend "with the throttle bucket"** still uses the term before the lesson defines it. It sits beside a band labeled "throttled", so it is clearer than the caption was. It could read "throttled from 4 to 15 km".

9. **atmosphere-profile: the temperature plot has no y label**, so the toolkit's automatic aria-label reads "Plot versus Temperature (K)". Fixing it needs a y label (layout) or a label prop, which I left.

10. **vehicle-workbook caption "Work through the tabs in order"**, while the control is labeled "Workbook page" and the lesson says "page" throughout. It is understandable as it stands.

11. **vehicle-workbook check: "hard max-q loads"** is lowercase, while the glossary term is "Max-Q". The capstone lessons themselves write "max-q", and the book has both forms (58 lowercase, 60 capitalized), so this is a book-wide decision.

12. **bending-modes caption: "every frequency rises as the square root"** is elliptical. It means as m^−1/2, which is how the lesson's key box puts it, and it parallels the next sentence's L^−3/2. The aria-label writes "free-free" with a hyphen; the lesson writes "free–free".

13. **beam-diagrams caption: "the beam bends most where the moment is largest"** is right about curvature. A reader looking at the deflection plot sees the cantilever deflect most at its tip, not at the wall. "curves most sharply" would avoid that reading.

14. **tank-sizing** assumes a propellant density of 1,000 kg/m³ but does not say so in the figure. The lesson says so in the paragraph right after the figure, and the caption's "fraction of a percent of its propellant" depends on it.
