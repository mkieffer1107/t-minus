# fig-flight-structures: editor's report

I edited 14 figure files and added one test file, tests/qa-fig-flight-structures.test.tsx. Two more files of mine carry only the proofreader's wording (atmosphere-profile.tsx and _materials.ts). I read all of the proofreader's wording changes in `git diff` and kept them, for the reasons in section 4. No lesson, glossary, lib, app or existing test was touched. I didn't use a browser, per the brief. Every figure was rendered with `react-dom/server` and its text read.

## 1. The items the coordinator named

### stress-strain-curve: the state disagreed with "Stretch kept if released" (proofreader item 1)
- **Found.** It reproduces. The model is Ramberg–Osgood, `ε = σ/E + 0.002(σ/σy)^n`. It keeps some set below σy, and that set reaches exactly 0.2% at σy, which is the lesson's definition (01-stress-strain.md:217). The state only switched when σ ≥ σy, so for Al–Li from 0.68% strain the figure read "Elastic: springs back" while "kept" showed 0.01–0.19%.
- **Changed** (src/widgets/structures/stress-strain-curve.tsx):
  - `phaseOf(m, eps, sigma)` now takes the kept stretch *as the readout shows it*.
    - Old: `return sigma >= m.sy ? "plastic" : "elastic";`
    - New: `return keptPct === 0 ? "elastic" : keptPct < 0.2 ? "yielding" : "plastic";`
  - The value is computed once as `kept`, used by both the readout and the state, and called with `phaseOf(m, eps, Number(kept))`.
  - New state `yielding: "Starting to yield: keeps a little"` (tone warn).
  - `permanent` is now NaN only when `eps > m.ef`. That is the same condition as before, just computed before the phase.
- **Now** the state, the kept stretch and the yield line agree (0.01% steps, zoom view):

  | Material | "Starting to yield" from | "Yielded" from |
  |---|---|---|
  | Al–Li | 0.68% (kept 0.01, 512 MPa) | 0.92% (kept 0.20, 550 MPa, on the yield line) |
  | 304L | 0.06% (107 MPa) | 0.31% (210) |
  | 301 | 0.38% (721) | 0.70% (965) |
  | Ti | 0.72% (815) | 0.97% (880) |

  - One step before "Yielded" the figure shows kept 0.19% and a stress 1 MPa under σy.
  - CFRP stays "Elastic" until "Broken" at 1.10%.
  - The default (Al–Li, 0.50%) is unchanged: 380 MPa, "Elastic: springs back".
  - The caption is still true and is unchanged. The dashed unloading line was already drawn whenever any set is kept.
- **Same file, toolkit formatting:** stress readout, marker label, "yield …" and "ultimate …" labels go from `fx(x/1e6, 0)` to `formatNumber(x/1e6, "int")`. Cold-rolled 301 now shows "ultimate 1,275 MPa", as the lesson table writes it.
- **Lesson consequence:** this makes visible an existing disagreement with the think box at 01-stress-strain.md:222/226. See section 3b.

### gravity-turn-ascent: "skims the air" for a perigee under the ground (item 2), and "−0°" (item 3)
- **Found.** Both reproduce: 16 t / 0.8° gave "Perigee −12 km, skims the air", and 17 t / 1.8° gave −40 km.
- Over the whole slider grid (payload 2–18 t, kick 0–5° in steps of 0.1, 867 settings), the old verdict "skims the air" also covered perigees of 38–80 km in 71 settings. Most of these end the burn level at that height at 7.87–7.89 km/s.
  - At 40 km the figure's own atmosphere gives q = 124 kPa at that speed, several times Max-Q. At 60 km it is 9.6 kPa and at 80 km 0.57 kPa.
  - That is a reentry on the first pass, not a skim. So a threshold of 0, as the proofreader suggested, or 30 would still leave the message false for those settings.
- **Changed** (src/widgets/flight/gravity-turn-ascent.tsx), with a comment explaining it:
  - Old: `run.perigee > -50 ? "skims the air" : "suborbital"`
  - New: `run.perigee > 80 ? "skims the air" : "suborbital"`
  - "skims the air" now means a perigee between 80 and 100 km. The atmosphere lesson names that band between the US 80 km and FAI 100 km boundaries.
- **Counts over the grid:**

  | Result | Old | New |
  |---|---|---|
  | orbit | 235 | 235 |
  | skims the air | 108 | 34 |
  | suborbital | 73 | 147 |
  | falls back | 451 | 451 |

- **Spot checks:**
  - 16 t / 0.8° → suborbital (−12 km)
  - 17 t / 1.8° → suborbital (−40)
  - 18 t / 1.1° → suborbital (5)
  - 15 t / 0.7° → suborbital (66)
  - 12 t / 1.6° → skims the air (99)
  - Default: orbit, 183 km, unchanged
- **Path angle and Perigee readouts:**
  - Old: `run.meco.gamma.toFixed(0).replace("-", "−")` / `run.perigee.toFixed(0).replace("-", "−")`
  - New: `formatNumber(run.meco.gamma, ".0f")` / `formatNumber(run.perigee, ".0f")`
  - 10 t / 2.5°, 12 t / 2.4°, 17 t / 2.1°, 2 t / 3.0°, 5 t / 2.8° and 7 t / 2.7° now read "0", not "−0".
  - 3.5° still reads "−13".
- **Lesson:** 06-ascent-trajectories.md quotes neither the verdicts nor a perigee. Its "falls back" sentence still matches.

### bending-modes: "slow motion" is false when f₁ < 0.5 Hz (item 4)
- **Found.** `SHOWN_HZ` is fixed at 0.5. At the default mass and skin, f₁ < 0.5 Hz from 88 m. At 120 m, 600 t and 2 mm, f₁ is 0.19 Hz, so the animation runs 2.6× faster than real.
- **Why wording, not behavior:** I made the wording true rather than slowing the animation. Playing mode 1 at min(0.5, f₁) with phase = 2π·f·t (driven by `usePlayback().t`, as AUTHORING §7 asks) makes the shapes jump whenever a slider moves during play. Avoiding the jump would need accumulated phase state.
- **Changed** (src/widgets/structures/bending-modes.tsx):
  - Caption. Old: "Press play to watch the three lowest bending modes in slow motion (mode 1 is shown at 0.5 Hz on screen; the real frequencies are in the readouts)." New: "Press play to watch the three lowest bending modes, with mode 1 always at 0.5 Hz on screen (the real frequencies are in the readouts)."
  - Svg label. Old: "First three free-free bending mode shapes of a tube, animated in slow motion". New: "First three free–free bending mode shapes of a tube, animated with mode 1 at 0.5 Hz". The en dash also settles item 12b: the lesson writes "free–free".
  - Item 12a: "every frequency rises as the square root." became "every frequency rises as <M>m^{-1/2}</M>.", matching the lesson's key box and the next sentence's L^{-3/2}.
  - The doc comment now says the same.
- **Lesson:** 07-vibrations-modes.md:104 still says "slow motion". See section 3a.

### The three `.replace("-", "−")` readouts
- gravity-turn: both readouts, as above.
- cp-cg-stability.tsx:
  - Old: `margin.toFixed(2).replace("-", "−")`. New: `formatNumber(margin, ".2f")`.
  - The default still reads 2.91, and fin span 0 reads "−6.60".
  - **Edge, left:** at span 1.40 cal and CG 11.65 the margin is −0.0006 cal. It now reads "0.00" with "unstable: tumbles". At 1.20/11.35 (+0.002) it reads "0.00" with "marginal: too little". Both are true for a margin of essentially zero: the CP and CG readouts both show 11.65 there. Using three decimals would change the look.

### Thousands separators (proofreader item 7, plus the same fault in my other figures)
All of these now use `formatNumber(x, "int")`. It groups like the lessons ("1,200") and never shows −0.

| File | What | Example now |
|---|---|---|
| terminal-fall.tsx | "Speed at 60 km" slider; ground-speed marker; "Speed at the ground" readout (`formatNumber(v, v >= 999.5 ? "int" : "3")`, otherwise unchanged) | "2,000 m/s"; "1,369 m/s" at β 10,000 |
| tank-sizing.tsx | r/t readout; "Tank volume" slider; footer density | "1,204"; "1,200 m³"; see item 14 |
| tanker-campaign.tsx | "needed … t" plot label; "Boil-off ceiling", "Campaign length" and "Tanker flights" readouts (up to 392,000 t, 7,986 days, 1,385 flights); "Propellant needed in orbit" slider | "2,842 t"; "1,620 days"; "1,600 t" |
| vehicle-workbook.tsx | footer "bulk density ≈ 1,020 kg/m³"; sketch labels "stage 1 · 3,571 t prop" (payload 150); stage-1 and stage-2 engine-thrust sliders (to 2,500 kN) | |
| ballistic-entry.tsx | β slider (50–5,000) | "1,200 kg/m²" |
| material-chart.tsx | strength readout | "1,400 MPa" for cryogenic Ti |
| falcon9-dv-workbook.tsx | Stage 1, Stage 2 and Margin readouts | "3,744" / "5,500", as the lesson writes them |
| starship-payload-sensitivity.tsx | Booster and Ship Δv readouts | "3,209" / "6,291" |
| stress-strain-curve.tsx | | "1,275", above |

- **Not mine:** the toolkit's axis ticks (`tickLabel` in src/widgets/lib/Plot.tsx) print 1000–9999 ungrouped, for example "1000 1500 2000" on terminal-fall's speed axis and "1200 1400" on stress-strain. Grouping them needs a change in lib.
- "2195" in "Al–Li 2195" is an alloy designation and stays as it is.

### "max-q" against "Max-Q"
- **Count, reader-visible lesson prose:** I excluded front matter, `lesson:` targets, `[[max-q]]` ids, widget names and file names.
  - "Max-Q" 55, plus 6 bare `[[max-q]]` links that display the glossary term "Max-Q".
  - "max-q" 19.
  - "max-Q" 4.
  - So "Max-Q" it is.
- **Changed in my files:** one occurrence. In vehicle-workbook.tsx the check text "…heavy engines and hard max-q loads…" became "…hard Max-Q loads…".
- Every other reader-visible use in my files (max-q-ascent readouts and marker) was already "Max-Q".

### Capstone line 375, gimbal range
- **Checked against the code:** _cap2-vehicle.ts has `muC = 6·thrust/(gross·length)`, with no gimbal term, and `angAcc = muC·gimbal`. So a larger gimbal range never clears the μc < 0.5 flag.
- The lesson has meanwhile been changed by someone else. It is now at 06-capstone-design.md:418: "The cures are more thrust or a shorter vehicle (a larger diameter). A larger gimbal range won't clear the flag: it raises the pitch acceleration at full gimbal, but $\mu_c$ is the acceleration per radian of gimbal and doesn't change."
- That text agrees with the code. Nothing more is needed. If an older copy still has "The cures are more thrust, a shorter vehicle (a larger diameter) or a larger gimbal range.", replace it with the sentence above.

## 2. The proofreader's other items

- **6 (capstone recipe).** The recipe works if "trim" means per-engine thrust. Six engines at ≤ 385 kN give T/W 1.30–1.39, which passes the 1.2 minimum, with μc 0.47–0.49, so the flag shows. Removing engines can't get near 1.3: 3 engines give T/W 1.53 with no flag, and 2 give 1.03, which fails. An optional clearer sentence is in section 3d.
- **8 max-q-ascent legend.**
  - Old: "with the throttle bucket". New: "throttled from 4 to 15 km".
  - It sits next to the dashed "full throttle" and the band labeled "throttled". The model's `BUCKET` is [4000, 15000] m.
  - I checked the lesson's line 292 claim: 27.9 → 19.6 kPa at 80% is "roughly a third off". It holds.
- **9 atmosphere-profile temperature plot aria-label** ("Plot versus Temperature (K)"): **left.** Plot builds the label only from axis labels and has no label prop. Fixing it needs a visible y label (a layout change) or a lib change. The label is incomplete, not false. Whoever owns lib could make Plot omit "versus" when there is no y label.
- **10 vehicle-workbook caption.** Old: "Work through the tabs in order". New: "Work through the pages in order". The control is "Workbook page", and the lesson says "page".
- **11** is done; see "max-q" against "Max-Q" above.
- **12** is done in bending-modes, above.
- **13 beam-diagrams caption.**
  - Old: "…and that the beam bends most where the moment is largest."
  - New: "…and that the beam is bent most tightly where the moment is largest."
  - This is the lesson's own phrase, from 02-beams-bending.md:309 ("how tightly the beam is bent"). The test that pins the P label position still passes.
- **14 tank-sizing.**
  - Footer old: "density {m.rho} kg/m³."
  - Footer new: "wall density 2,700 kg/m³, propellant 1,000 kg/m³." It is built from `RHO_PROP`, which the "% of propellant" readout and the plot already use. The lesson states 1,000 kg/m³ right after the figure.

## 3. Lesson sentences that need a change (not edited; others are editing lessons)

a. **content/05-structures/07-vibrations-modes.md:104.**
   - Old: "The figure plays the first three modes in slow motion."
   - New: "The figure plays the first three modes, with mode 1 always shown at 0.5 Hz whatever its real frequency."

b. **content/05-structures/01-stress-strain.md:222 and :226.** The think box says that at 150 MPa annealed 304L and 301 "stretch by the same amount" and are "still on the straight elastic line".
   - The figure's 304L (n ≈ 5.4, realistic for annealed austenitic steel) is at 0.110% strain at 150 MPa, of which 0.077% is elastic. It keeps 0.03% and now reads "Starting to yield". 301 is at 0.078% and reads "Elastic".
   - The kept 0.03% was already on screen before my change.
   - At 100 MPa they agree: 0.055% against 0.052%, both "Elastic".
   - Replacements:
     - Line 222. Old: "Under a stress of $150\,\text{MPa}$, which of them stretches more?" New: "Under a stress of $100\,\text{MPa}$, which of them stretches more?"
     - Line 226. Old: "At 150 MPa both are still on the straight elastic line, where the strain is $\sigma/E$, and $E$ is the same for the two of them." New: "At 100 MPa both are still on the straight elastic line, where the strain is $\sigma/E$, and $E$ is the same for the two of them."

c. **content/14-capstone/06-capstone-design.md (old line 375, now 418).** Already fixed in the lesson; see the gimbal item in section 1.

d. **Same passage, optional.**
   - Old: "then trim the stage-1 engines back to a liftoff $F/W$ of 1.3 or a little less."
   - New: "then lower the stage-1 engine thrust until the liftoff $F/W$ is 1.3 or a little less."

No numeric value the reader sees changed, only its formatting, plus the state and verdict words. No lesson or problem quotes "Elastic: springs back", "skims the air" or the old ungrouped forms. The lessons already write 1,275 / 3,744 / 5,500 / 2,840 / 1,200 / 1,020, and the figures now match.

## 4. The proofreader's wording changes (`git diff`), all kept

- **atmosphere-profile:** the comma splice is fixed.
- **ballistic-entry:** "Raise the ballistic coefficient" is true only in that direction (12.0 → 14.6 g, 48 → 499 W/cm²).
- **max-q-ascent caption:** "between 4 and 15 km" avoids using the term before the lesson defines it.
- **_materials:** "Al–Li" matches the lessons.
- **bending-modes:** "shown at 0.5 Hz". I reworded that sentence further, above.
- **material-chart aria-label:** "Strength … at −196 °C", correct for the composite point. `TEMPS[].label` in _struct2-temps.ts is now unused. I left it: it isn't reader-visible, so removing it is a cleanup, not a fix.
- **stress-strain:** "Yielded: stretched for good" is right for tension.
- **tank-sizing:** "the loads of later lessons" is correct: vehicle loads is the third lesson on.
- **cp-cg-stability and gravity-turn `.replace` changes:** superseded by `formatNumber`, as asked.

## 5. Checks

- **`bun run typecheck`:** exit 0, no errors anywhere at the time I ran it.
- **`bun test tests/widgets.test.tsx tests/qa-widgets-a.test.tsx tests/qa-widgets-b.test.tsx`:** 130 pass, 0 fail.
- **`bun test tests/ascent-lab.test.ts`:** 6 pass, 0 fail. It covers labs/_ascent-model and _ascent-jax, not my files; I ran it as asked.
- **New `tests/qa-fig-flight-structures.test.tsx`:** 7 pass, 807 expects. It pins:
  - the stress-strain state against the kept stretch, over every material at 0.02% steps, and the Al–Li 0.68% / 0.92% cases;
  - the gravity-turn verdict against the perigee over the grid, the 16 t / 0.8° case, and no "−0";
  - bending-modes making no slow-motion claim at 120 m;
  - grouped readout and slider values in 9 figures;
  - the cp-cg "0.00".
- **`bun test tests/qa-text.test.tsx tests/figures.test.ts`:** 15 pass.
- Only `qa-widgets-a` (beam-diagrams, _struct2-modes) among the existing tests touches my files. No existing test pinned the old behavior.
