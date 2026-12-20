# Editor's pass: batch `capstone`

Line numbers are those of the files as they stand now. Final state: `bun run check --part capstone` gives 0 errors, 0 warnings; every lesson was checked with `--lesson` after its edits; problem ids per lesson are identical to HEAD (only positions changed).

## SETTLED

### Coordinator items
1. **capstone-design: "Defend your design" relies on `design-review`** (8 problems, a practice takes 7). All 8 problems sat in "Your vehicle", so the queue dropped one of the two level-3 problems (`closure-limit`, `design-review`) at random. Moved problems to the sections that teach them (whole blocks, unchanged, at the end of each section; script-verified byte-identical):
   - `design-dv` (L80) and `structural-slope` (L104): Your vehicle → The design chain (Δv_design formula and the slope $a$ are taught there).
   - `stage-propellant` (L201) and `closure-limit` (L233): Your vehicle → Sizing one stage (closed form and closure condition).
   - `liftoff-engines` (L274), `tvc-rod` (L301), `tvc-authority-number` (L321): Your vehicle → Can it lift off, and can it steer? (F/W and μc = 6F/(mL) are derived there).
   - `design-review` (L434) stays alone in Your vehicle, so `buildLessonQueue` always takes it in round 0. I simulated 20,000 queues with random miss histories: `design-review` was drawn 100% of the time, and so were design-dv, structural-slope, stage-propellant and closure-limit. liftoff-engines and tvc-authority-number were drawn 91%, tvc-rod 18% (the L2 member of a 3-problem group, drawn when it has misses; 8 > 7 means one must drop). The step wording (L432, "the review-board problem in this lesson's practice") is now always true. One effect on the reading: the quick `design-dv` now shows at the end of The design chain, where it used to follow workbook step 1.
2. **Ship Isp 365 vs 370 s.** Parallel engines combine as ΣF/(g0 Σṁ). Three 350 s and three 380 s engines give 365 s with equal mass flows and 364.4 s with equal thrusts. The widgets (`starship-payload-sensitivity`, `_cap2-vehicle` methalox isp2Typ) also use 365. The 370 s figure had no basis, so 365 s is now used throughout. orbital-refilling L76 is now "three engines of each kind … $I_{sp} \approx 365$ s, halfway between the two, as in the architecture lesson". The example changed at L79/85/89/91: 3,579 m/s (the architecture lesson's figure), 3,579 × 1.865 = 6,675 m/s, and 733 m/s. That changed 6.8 → 6.7 km/s at L93, L95, recap L464 and mars-mission L34. "About nine", "more than 3 km/s after TMI", "a little more than 6.3" and "less than 9.4" all still hold. In `tankers-no-losses`, the 370 in derived and in the text (L190, prompt, solution) is now 365.
3. **Glossary `orbital-refilling`** (glossary-capstone-2 L12–13): "more Δv than it took to get there" → "more $\Delta v$ than its own engines gave it on the way up". The ship has 6.7 km/s, more than the ~6.3 km/s it gave on the climb and less than 9.4. This matches lesson L37 and L95.
4. **capstone-design L350 (9.4 km/s, rotation):** now "for a launch from Florida into an orbit like the space station's, where the Earth's rotation gives a head start of about 0.3 km/s … A polar orbit gives up all of that, and a sun-synchronous one a little more". Sources: delta-v-budgets table (−0.29 for a 400 km, 51.6° orbit from Florida) and launch-windows (0.283 km/s for the ISS; the SSO penalty is 74 m/s beyond a non-rotating Earth).
5. **Saturn V mass:** AUTHORING §9 gives ≈ 2,970 t, as do the course's other uses (rocket-equation, glossary, the to-scale figure, capstone-design's table). Wikipedia gives 2,822–2,965 t across flights. In the starship-architecture T/W table (L359), "2,950 | 1.17 | 1.7" → "2,970 | 1.16 | 1.6" (33,900/(2,970 × 9.807) = 1.164; (1.164 − 1)g = 1.6 m/s²). Recap L400: 1.17 → 1.16.
6. **Spaced-hyphen rubric lines** (starship-flight L116–117): changed to the double-quoted colon form already used in launch-windows L349: "Gains: …" and "Costs: …".
7. **Gimbal-range cure** (capstone-design L419): the workbook's flag is `muC < 0.5` with `muC = 6F/(gross·length)` (`_cap2-vehicle.ts` L163, `vehicle-workbook.tsx` L45). Gimbal range only scales `angAcc`. The text now names only more thrust or a shorter vehicle (a larger diameter), and adds one sentence: a larger gimbal range raises the pitch acceleration at full gimbal but leaves μc unchanged. That leads into the α_max check that follows, where δ_max does matter.
8. **Full-flow wording** (starship-architecture L303): "One takes nearly all of the fuel and burns it with a little of the oxygen, the other takes nearly all of the oxygen and burns it with the little fuel that's left". This matches engine-cycles L336 and glossary `full-flow-staged-combustion`. "So *all* the propellant passes through a turbine", rubric L332 and the solution stay true.

### First reader's other open items
- falcon9 `forward-recovery-cost` solution (L370): "close to the rule of 1/7 to 1/8" was wrong: per comes out 0.156–0.168 over the range. Now "a little more than the 1/7 to 1/8 of booster recovery, which was worked out for a reserve of about 40 t, and the first metric tons of a reserve cost the most". The same model gives 0.140 t/t at 40 t, so the explanation is checked.
- starship-architecture recap (L396): "as the Shuttle's orbiter did" (the orbiter had no landing propellant) → "as the Shuttle put wings, a heat shield and landing gear on its orbiter".
- starship-architecture L311: removed two trailing spaces.
- starship-flight v_t table (L254): 5 km entry 87 → 86 (√(2·280·9.807/0.736) = 86.4; 87 came from the unrounded 283).
- starship-flight think (L267): "goes up about fourfold" → "about four and a half times" (√(5,900/280) = 4.6).
- orbital-refilling L89 product (6,766 shown as 6,770): resolved by the 365 s recomputation (6,675 is exact to rounding).
- orbital-refilling L311: Bond number "in the tens of millions" → "in the millions", the glossary's wording. It is true of every rocket tank: 1.1e6 (RP-1, 1.83 m) to 1.7e7 (LOX, 4.5 m). The old wording was true only for the 4.5 m LOX tank.
- mars-mission L298: "as low-temperature heat" → "as heat" (Sabatier reactors run at a few hundred °C; the reason the plant can't use the heat is the practical-cell sentence just before).
- where-next L107: "an H motor from a certified vendor" → "a certified H motor" (it is the motors that are certified, as the lesson says twice).

### Other fixes found on the way
- starship-architecture: moved `ship-payload-for-dv` (now L105) from "What a metric ton is worth" to the end of "What reuse costs the upper stage". It applies $P = m_p/(R-1) - m_d$ and the −1 sensitivity, both derived there. The later section is about the derivative table.
- starship-flight `hot-staging-tradeoff` prompt 1 (L112) asked why the trade favors hot staging on Starship "more than it would on a vehicle with an expensive upper stage and a cheap booster". Read in money or in payload terms, that comparison runs against the lesson's own reason (the costs land on the cheap-mass booster and the gains on the ship), and the shared solution never answers it. It now reads "… and why the trade pays on Starship", which the solution and rubric answer.
- mars-mission L67: "in the first problem below" → "in the problem below" (only one quick problem is shown in the reading).
- mars-mission `isru-water` prompt (L370): H₂O 18.02 → 18.015 g/mol, so the solution's 36.03 g (2 × 18.015) agrees with it.
- Integer answers on a rounding knife-edge. I added a `require` (allowed, since the stated answer is wrong for some reasonable learners). With g0 = 9.8 or 9.81 instead of 9.80665, the ceil answer flipped in 12 of 726 variants of `tankers-no-losses` and 5 of 1,620 of `liftoff-engines`. Added `require: abs(mp / P - round(mp / P)) > 0.03` (orbital-refilling L194) and `require: abs(nraw - round(nraw)) > 0.02` (capstone-design L284). With the guards there are 0 flips. `tankers-with-boiloff` had 0 flips with r rounded to 4–5 figures, so it was left alone.
- Checked and fine: all multi-prompt solutions (stage2-dv, burn-time, diagnose-the-gap, ship-dv, why-this-package, catch-hover-tw, refilled-ship-dv, mars-entry-speed, design-dv); no negative-capable parameters in the batch; no subscript or caret printing outside math. The only hits were figure alt texts and frontmatter `notes`, which don't print. "Isp" and "μc" appear as plain words without an underscore, and measure labels are plain text by design.

## LEFT (deliberately), with reason
- starship-architecture `liftoff-tw` case `mb: 2950` (L374): a parameter (BRIEF forbids range changes). The prompt states its own mass (±4%), and 2,950 is within the real flight-to-flight range.
- falcon9 L395 and recap L426, "a metric ton kept at staging costs about 0.13 t": this is booster recovery's figure for the real ~40 t reserve, and the lesson's own 15.6 t case gives 0.147. Defensible as an "about", and the new sentence in `forward-recovery-cost` now explains why smaller reserves cost more per ton.
- falcon9 `payload-from-ratio` sits in "What a metric ton is worth". The derivation of P from R isn't taught in any one section of this lesson, so there is no clear place to move it.
- mars-mission `isru-water` sits in "Power for the plant" (its arithmetic is in that section's example). Left as placed.

## NOT DONE
- Nothing from the open-item list remains. I didn't re-read the prose for new faults beyond the items above. The BRIEF2 checks (placement, pointers, symbols, multi-prompt, negatives) were done for all seven lessons and both glossaries.
- Outside my batch: none to report.
