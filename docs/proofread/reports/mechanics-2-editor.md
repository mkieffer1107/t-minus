# mechanics-2: editor's pass

Batch: rotational-dynamics, oscillations, fluids, thermo-gases, thermo-processes, glossary-mechanics-b.yaml.
I read BRIEF.md, BRIEF2.md, AUTHORING §3, §4, §5 and §9, and the first reader's report (proof/mechanics-2.md). I sampled every problem in the batch, 37 problems at 8 variants each, and checked each problem against the section that teaches it. I re-ran the coordinator's scans (scan.py, variants-scan.ts, neg-scan.ts): no hits in this batch. Every lesson ends at `bun run check --lesson <id>` with 0 errors and 0 warnings, and `bun run check --part mechanics` also gives 0 and 0. All `## ` headings, lesson ids, problem ids and glossary ids are unchanged; I compared them against HEAD.

Summary: the first reader left 17 items open.
- 6 fixed: `hinge-release` "arm", √10,500, `drain-speed` variables, the 0.464 factor, "the figure", the glossary header comment.
- 9 kept, each with a reason.
- 1 left for your decision: `isentropic-temperature`'s temperature range needs a parameter change.
- 1 belongs to another batch.

I also moved 2 problems and made 5 further fixes of my own:
- rotational L217 (physics)
- `hinge-inertia` solution wording
- oscillations L25 (history)
- `injector-speed` article
- thermo-gases L294 together with `quick: true` on `why-light-gas`

## rotational-dynamics

Open items:
1. **`pitch-time` and the worked example "Pitching the test rocket" sit under "## Moving the axis".** I left them there. The problem exercises the chain from torque to α to angle, and that chain is taught by the worked example directly above it, together with the paragraph working out the opening's numbers (L198–220), all inside "## Moving the axis". So a learner who misses `pitch-time` is sent to the very example that teaches it. Moving the problem alone to "## Moment of inertia", where τ = Iα is introduced, would separate it from that example, and θ = ½αt² appears nowhere else in the lesson. Moving the example as well would be a reorganization of prose, which BRIEF.md does not allow (only problems may move). STATE.md's to-do lists "pitch-time + its example". If you want the move, take the whole unit: the example, L220 ("The opening's numbers come from…") and `pitch-time`, placed at the end of "## Moment of inertia". The example states I = 9,000 kg·m² itself, so it reads correctly there, and "## A rocket as a rod" still finds the rod model within 5% of that figure afterwards.
2. **$L$ (rod length, then angular momentum) and $\ell$ (gimbal lever arm, then cable length).** Left. These are the standard letters, each is defined where it is used, and the recap's two $L$s sit beside "a rod" and "angular momentum". Renaming would touch the table, the derivation, `hinge-inertia`'s parameter `L` and the variable `L` that learners type in `hinge-release`.
3. **`hinge-release` says "the arm" for a strongback that was never called an arm.** Fixed. L302 "what is the arm's angular acceleration" → "what is its angular acceleration". In the solution, L311 "The arm turns" → "The strongback turns" and L317 "the arm is balanced" → "the strongback is balanced".

Other fixes:
- **L217 (correctness), worked example.** The text said "To end at 5° and stay there, the engine has to swing the other way for about as long again". It says this right after the rocket "has reached 5°… turning at 14°/s". From that state, braking for as long again (0.71 s at the same α = 0.349 rad/s²) stops the rocket at 10°, not 5°. I computed this: 14.1°/s braking at 20°/s² covers another 5.0°. It now reads "…the engine has to swing the other way when the rocket is halfway there, at 2.5°, and push back for as long as it pushed." Check: 0.50 s of push reaches 2.5° at 10°/s, and 0.50 s of braking covers 2.5° more and stops at 5°.
- **L249 and L253 (several prompts, one solution), `hinge-inertia`.** Prompt 2 says "a pivot" but the solution said "The hinge is…" and "the total about the hinge". Both now say "pivot", which also fits prompt 1 ("pivots about a hinge").

Problems: all 8 are in the right section (`pitch-time` as explained in item 1). No prose points at a problem the reader can't see; the two quick problems are unchanged. No symbols outside math, and no negative values reach a formula.

## oscillations

Open items:
1. **The $j$ gloss at L190 (was L164) that the first reader added.** Kept. Oscillations (part 1, prereq work-energy) comes before complex-numbers (part 2), so this is where the reader first meets $j$. The gloss agrees with AUTHORING §9 and with complex-numbers L33 ("Engineers can't use $i$ for it, because $i$ is already the electric current, so they write $j$").
2. **L25, "a few minutes into the second-stage burn" for Apollo 13.** Kept. NASA sources put the cutoff about 160 s into the S-II burn and 132 s early, which "a few minutes" covers. While checking this I found the sentence after it was wrong (next list).
3. **L88, the "load factor" link goes to newtons-laws, which calls it the g-load.** Kept. The sentence names both ("the [load factor]… the [[g-load]] the crew would feel"), and the glossary's g-load entry has "load factor" as an aka.

Other fixes:
- **L25 (history).** The hook said "The whole stack had started to vibrate along its length… and the pulsing thrust shook the stack harder." On Apollo 13 the oscillation was local, in the S-II center engine's thrust-frame crossbeam at 16 Hz, coupled with that engine's oxygen line. Sources: a NASA-cited summary ("thrust-frame cross beam accelerations of 33 g at 16 Hz… shut the engine down at 160 seconds of S-II burn"); NASA's pogo-history slides (ntrs 20100024127: "AS-508 – 16 Hz… Pump cavitation caused early center engine cutoff… Center engine LOX line accumulator implemented"); and the mission report as quoted by Universe Today ("68g vibrations at 16 hertz, flexing the thrust frame by 3 inches"). The three g figures disagree, so the text gives none. It now reads "The beam it was mounted on had started to vibrate along the rocket's length, … and the pulsing thrust shook the beam harder." The general description of pogo at L325 ("the vehicle's own longitudinal mode, the whole stack…") is the usual case, and I left it.

Problem moved:
- **`slosh-cylinder`**: from "## Slosh and pogo in launch vehicles" to the end of "## Pendulums and sloshing propellant", after `slosh-pendulum`. It computes the slosh frequency from the cylindrical-tank formula, and that formula (with the R = 1.83 m example) is taught only in the pendulum section. The slosh-and-pogo section discusses slosh only in words. I moved the block whole and unchanged.

Left in place:
- `pogo-sweep` stays: it is the pogo crossing, using ω = √(k/m).
- `resonance-explain` stays: the remedies are taught in the slosh-and-pogo section.

Not mine (STATE item "damping 0.5–2% vs 0.01–0.05"): this lesson and the glossary say ζ ≈ 0.005–0.05 (L200 and the recap), which covers both of the math lessons' ranges. Nothing to change here.

## fluids

Open items:
1. **L26 and L149, the first reader's rewrite of "the worst moment is the end of the burn".** Kept. The physics is right. Head = ρ n g₀ h, and for a draining tank n·(fraction of column left) falls through the burn. With the Falcon 9 figures from §9 I recomputed the reader's values: 1.41 at liftoff, 1.30 at a quarter burned, 1.13 at half, 0.81 at three quarters, 0.43 at 90%. The 5 bar applies to a tank that is still full; 1141 × 3 × 9.807 × 15 = 5.04 bar. The worked example's "the tank from the start of the lesson" still agrees with L26, and the wording agrees with the corrected glossary entry `hydrostatic-pressure`.
2. **Frontmatter `notes:` (not shown to the reader).** Left.
3. **L281, "√10,500 ≈ 103".** Fixed. 2 × 6×10⁶ / 1141 = 10,517, and √10,517 = 102.55, so 103 is right. But √10,500 = 102.47, which rounds to 102, so a reader checking the printed number would not get 103. It now reads √10,520 ≈ 103 (√10,520 = 102.57).
4. **`drain-speed`, "in terms of the effective gravity `g`".** Fixed (L326): "…write the jet speed in terms of `pu`, `rho`, `h` and the effective gravity `g`."

Other fixes:
- **L309 (language), `injector-speed`.** The RP-1 case printed "A RP-1 injector". The prompt now begins "An injector for {{fluid}} (ρ = …)", which reads correctly for all three fluids. Same data, same answer.

Problems: all 8 are in the right sections. One quick problem; no prose points at an unseen problem; no symbols outside math; no negative values.

## thermo-gases

Open items:
1. **`heat-rigid-tank` and `enthalpy-of-exhaust` solutions equate a product of SI numbers with kJ or MJ/kg** (e.g. "(11)(10,060)(225) = 24,900 kJ"). Left. This is the book's shorthand: the lesson's own prose does it (L278 "2,268 × 3,500 = 7.9 MJ/kg"), and so does work-energy L182 in batch mechanics-1 ("½ ({{F}}×10³)({{ve:4}}) = {{P:4}} MW"). Each factor's unit is stated in the same solution line. If you want the explicit form, change all four places together by putting the SI unit after each product (`… = ({{m}})({{cv:4}})({{dT}})\,\text{J} = {{Q:4}}\,\text{kJ}`). Changing only three of the four would leave the part inconsistent.

Other fixes:
- **L294 (prose pointing at a problem).** "The last problem below puts a number on it" pointed at `why-light-gas`, which was not a quick problem. That problem carries the number promised at L76 ("By the end of the lesson we'll see that this accounts for most of the advantage of hydrogen engines"), √(22/12) ≈ 1.35. I set `quick: true` on `why-light-gas` (L345), which gives the lesson 2 quick problems, the maximum, alongside `specific-r`. L294 now reads "The problem below puts a number on it." The two problems between that sentence and `why-light-gas` are not quick, so in the reading it is the next problem the reader sees. A quick self-graded problem already exists elsewhere (`laser-physics` `two-level-self`).

Problems: all 7 are in the right sections. `find-molar-mass` stays in "## Enthalpy": it reverses the M → R → c_p calculation done there (L278).

## thermo-processes

Open items:
1. **L274, "T_e = 3500 × 0.464 = 1,625 K".** Fixed. The printed product is 1,624, while 100^(−1/6) = 0.46416 gives 1,624.6, the 1,625 shown in the figure. The factor is now written 0.4642 in all four places in the example (L288, L290, L292, L294). Check: 3500 × 0.4642 = 1,624.7; √(2·2268·3500·0.5358) = √(8.51×10⁶) = 2,917 ≈ 2,920 m/s; 1 − 0.4642 = 54%.
2. **`isentropic-temperature` draws T1 from 300–3,500 K for every case**, so it can ask about nitrogen with γ = 1.4 at 3,400 K, or "hot exhaust" at 300 K. Left. The arithmetic is right for the γ given, and fixing the premise means changing parameter ranges or cases, which the brief does not allow. From JANAF c_p values, nitrogen's γ is 1.40 at 300 K, 1.39 at 500 K, 1.34 at 1,000 K, 1.30 at 2,000 K and 1.29 at 3,000 K. A `require` is not a good fix, because the engine redraws the case together with the parameters: requiring nitrogen ≤ 600 K and exhaust ≥ 2,000 K would make the mix 62% helium, 8% nitrogen and 30% exhaust. The proper fix is a temperature range per case, for example `Tlo`/`Thi` in each case with a 0–1 parameter `u` and `T1: Tlo + u*(Thi - Tlo)` in `derived`. That is your decision, since it changes which variants the problem produces.
3. **L203, "We'll find in the next section that… the fraction… is 1 − T_e/T_0".** Kept. The next section derives ½v² = c_p(T₀ − T) = c_pT₀(1 − T/T₀), so the fraction converted is one line away, and its extreme-cases paragraph reads the bracket that way ("all of the enthalpy has become kinetic energy").
4. **L135, "The figure puts the two expansions on one p–V plot".** Fixed. It now reads "The interactive figure puts…". The static drawing just above it shows three cylinders, not a p–V plot, and the widget's own title is "Expanding a gas: isothermal versus adiabatic". "Interactive figure" is the book's usual phrase (eigenvalues, fourier, first-order-odes).

Problem moved:
- **`why-not-all`**: from "## A kerosene engine, worked through" (where it sat after `chamber-pressure-gain`) to the end of "## From enthalpy to exhaust speed". Its question (why even an ideal nozzle can't convert all the enthalpy, and what makes a real nozzle worse) is answered word for word in L259–261 of that section: the infinitely long nozzle and T = 0, then friction, non-uniform flow and lagging chemistry. The worked example only shows 54%. I moved the block whole and unchanged.

Left in place:
- `exit-velocity` and `chamber-pressure-gain` stay with the worked example of the same calculation.

## glossary-mechanics-b.yaml

Open items:
1. **The opening comment said the file holds the entries for lessons 07–12.** Fixed (L1–2): "Glossary entries for mechanics lessons 07–08 (gravitation, rotational-dynamics). The terms of lessons 09–12 are in glossary-mech-2.yaml." I checked all 26 terms of lessons 09–12 with grep; they are all in glossary-mech-2.yaml. A comment only, not shown to readers.
2. **`glossary-mech-2.yaml` `hydrostatic-pressure` says "load factor" where the fluids lesson says "g-load".** That file belongs to batch mechanics-1. It is harmless, because "load factor" is an aka of g-load. Listed only.

Left, and for you:
- **`aka` values are plain text.** They print as typed in the term popup (Term.tsx: "also: …") and on the Glossary page, so `aka: [escape speed, "v_esc"]` (L72) and `[circular speed, "v_circ"]` (L107) show their underscores. Wrapping them in `$…$` would print the dollar signs instead. Across the course 40 aka values do this (`I_sp`, `p_c`, `E_b/N_0`, `R_DS(on)`, …), so it needs one decision for the whole course: drop symbol akas, or render akas as Markdown. I left mine for that decision.

## Not in my files (listed, not touched)
- work-energy L182 uses the same implicit-unit shorthand (see thermo-gases item 1), if you want all four places made explicit.
- `aka` subscripts across all glossary files (see above).
- STATE item 3, "pitch-time + its example": see rotational-dynamics item 1 for why it stays, and the unit to move if you decide otherwise.
