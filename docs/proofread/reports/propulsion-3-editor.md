# Editor's report: batch propulsion-3

Files: content/03-propulsion/12-engine-cooling.md, 13-solid-hybrid.md, 14-electric-propulsion.md, 15-throttling-gimbaling.md, 16-design-an-engine.md, glossary.yaml.
(Written as I go; each lesson's section is added after its check passes.)

## Cross-part items (settled the same way as propulsion-1 and -2, in my files only)

1. Molar mass `$\mathcal{M}$`: already so everywhere in my files (design-an-engine lines 43, 45, 82, 124, hint of `cstar-from-gas`, 200, 397). No plain `$M$` for molar mass anywhere in the batch. Nothing to change.
2. Storable (hypergolic) vacuum $I_{sp}$ "about 310 to 330 s": the only quote in my files was the electric-propulsion thruster table, "≈ 300–325 s" for MMH + N₂O₄. Changed to "≈ 310–330 s" (see electric-propulsion). Note for the record: the 400 N-class apogee engines sit in that range (R-4D ≈ 312 s, Leros 1b ≈ 318 s, S400 ≈ 321 s); the smallest 10–22 N attitude thrusters give nearer 290 s, so the row's lower bound is generous for them but within its "≈".
3. Solid vacuum $I_{sp}$ "about 265 to 295 s": the only quote in my files is solid-hybrid's comparison table, which already says "≈ 265–295 s". Nothing to change.
4. TEA-TEB with a hyphen: all four uses in my files (throttling-gimbaling lines 27 notes, 352, 392, 397) already have the hyphen; my glossary.yaml has no entry that mentions it. Checked also that `glossary-prop-3.yaml` (propulsion-2's file) now has the hyphen in `engine-restart`.

## engine-cooling
Open items:
- Line 282 (first reader: the oxygen-coolant hazard). Decided: fix. The sentence said "a leak of hot oxygen into a copper wall can set the wall burning", which has the oxygen leaking *into the metal*. The hazard that kept oxygen out of cooling jackets is a crack that lets the coolant oxygen through the wall into the hot, fuel-rich gas, where it burns against the liner: NASA's LOX-cooled chamber work was set up to measure exactly "the effect of LOX leaking into the combustion region through small cracks in the chamber wall" (NTRS 19800014876; follow-ups 19890015076, 19900013289). Now: "because a crack that lets it leak through the wall into the hot gas can set the wall burning." ("can" kept: those tests found small leaks survivable, so it is a risk, not a certainty.)
- STATE.md item "reader-facing 'the widget'" (engine-cooling:182). Decided: fix. Line 182 "you can try both in the widget" → "you can try both with the sliders in the figure above". The rest of the part calls widgets "the figure" (solid-hybrid 258, throttling-gimbaling 174, design-an-engine 341); there are two figures above line 182 (the static wall profile and the widget), and only the widget has sliders (coolant flow, wall thickness: exactly the two things the paragraph then discusses), so "the sliders" makes it unambiguous.
Problems moved: none. All eight sit in the section that teaches them (both scaling laws in "Why the throat is the worst place", the two circuit problems in "The wall as a thermal circuit", the two energy balances in "Sizing the coolant flow", the radiative and choose-a-method problems in "Where liquid cooling stops").
Prose pointing at problems: none.
Symbols outside math: none (objectives and rubric clean; `notes:` is not shown).
Several prompts, one solution: `flux-pressure-scaling` (line 102). Prompt 1 says "the same wall temperature", prompt 2 does not, but the solution said "The gas and wall temperatures haven't changed". Now "If the gas and wall temperatures stay the same, the flux just follows $h_g$", which reads right under both.
Negative values: none possible (all parameters positive; sampled 8 variants of each problem).
Left: line 363 "the think block says": the app heads these blocks "Stop and think", and the phrase is used in three other lessons; understandable, left. `flux-area-scaling` uses ε for the area ratio and the radiative section uses ε for emissivity; each is defined where used and they never meet in one formula; left.
Check: `bun run check --lesson engine-cooling` 0 errors, 0 warnings.

## solid-hybrid
Open items:
- Line 134, "the right order for a motor of this size" with no size stated. Decided: leave. The size is the 25 mm of propellant the same sentence brings in, and 25 mm at 9.5 mm/s is 2.6 s, "a few seconds"; the sentence reads as "a motor with that much propellant to burn through". Nothing is wrong, so no change.
- `glossary-prop-3.yaml` `solid-rocket-motor` "roughly 270 to 290 s" against this lesson's "≈ 265–295 s". Not my file (propulsion-2's). The agreed figure for the part is "about 265 to 295 s", which is what this lesson already says; the glossary entry is for the propulsion-2 editor.
Problems moved: none. `burn-rate` (law), `equilibrium-pressure` and `pressure-exponent-form` (mass balance), `area-sensitivity` (the $1/(1-n)$ amplification), `tube-progressivity` (grain geometry), `burn-time-from-code` and `propellant-for-class` (motor codes), `choose-propulsion` (solid, liquid or hybrid) each sit in the section that teaches them.
Prose pointing at problems: none.
Symbols outside math: line 417, rubric of `choose-propulsion`, "such as I_sp, density" → "such as $I_{sp}$, density" (rubric items are rendered as Markdown with math, src/build/problems.ts). The objective "r = a pⁿ" uses a Unicode superscript and prints correctly; left.
Several prompts, one solution: `choose-propulsion` has two prompts (the university rocket; why strap solids onto a liquid core) and one solution with a labeled answer to each, so a learner asked about strap-on boosters met "University rocket: I'd choose a hybrid" first, unexplained (seen in a sampled variant). Added one opening line at line 420: "There are two versions of this question, and here's a model answer to each." The two labeled answers are unchanged; the rubric reads right under both prompts. `burn-rate` and `burn-time-from-code` (two prompts each) already read right under both.
Negative values: none possible.
Check: `bun run check --lesson solid-hybrid` 0 errors, 0 warnings.

## electric-propulsion
Open items:
- Line 313 (was 288), orbital energy written $E$ "as in the gravitation lesson", which writes the same quantity $\varepsilon$ (gravitation lines 323–426). Decided: fix with the smallest change, keeping $E$ (in this part $\varepsilon$ is the nozzle's area ratio): "...as in the [gravitation lesson](lesson:gravitation), where it was written $\varepsilon$."
- Frontmatter `notes:` ends "No figure." though the lesson has two. Not shown to the reader, and the brief forbids frontmatter edits other than title/summary/objectives typos; left (for whoever next edits the notes).
- `burn-duration` last line shows $m_p$ to 3 figures while $t$ is computed from the unrounded value (185 × 20,590 / 0.08 = 4.76e7 against the page's 4.77e7). Decided: leave. It is ordinary rounding of a displayed intermediate, 0.2% off, inside the 2% tolerance.
Problems moved:
- `propellant-saving`: from "Low thrust and spiral orbits" to the end of "Small thrusters" (now lines 75–98, after the think block). It compares a hydrazine monopropellant system (225 s) with a Hall thruster by the propellant each needs; it has nothing to do with low thrust or spirals. "Small thrusters" is where those two families and their $I_{sp}$ are set side by side (the table) and where the think block weighs how much propellant a better $I_{sp}$ saves. It also gives "Small thrusters" its first problem: with 8 problems and a practice of 7 drawn round-robin by section, that section was never tested before. Block verified byte-identical; the rest of the file is unchanged apart from position.
- Left in place: `burn-duration` (how long a low-thrust burn takes: taught at the head of "Low thrust and spiral orbits", "it takes about a day to add 9 m/s"), `why-not-launch-electric` (draws on "The power limit" and on "Low thrust…", whose first paragraph says electric propulsion can never lift anything off a planet; not clear-cut, left).
Prose pointing at problems: none.
Symbols outside math: objective, line 16, "thrust, power and I_sp, and find the I_sp" → "$I_{sp}$" twice.
Cross-part: table row line 51 "Bipropellant | hypergolic MMH + N₂O₄ | ≈ 300–325 s" → "≈ 310–330 s" (the part's storable range). The recap (line 420) gave "bipropellant (≈ 310 s)": now "≈ 320 s", the middle of the new range and the figure specific-impulse's recap uses for storable hypergolics.
Other fix: key block, line 209, "With $\eta \approx 0.5$ to $0.65$ it is about 50 to 60 mN/kW at 2,000 s and 40 mN/kW at 3,000 s" → "about 50 to 65 mN/kW at 2,000 s and 35 to 45 mN/kW at 3,000 s". Computed $F/P = 2\eta/(I_{sp} g_0)$: at 2,000 s, 51.0 / 61.2 / 66.3 mN/kW for η = 0.5 / 0.6 / 0.65; at 3,000 s, 34.0 / 40.8 / 44.2. The old figures held only for η up to 0.6, while the sentence states 0.65.
Several prompts, one solution: `ion-exhaust-velocity`, `thrust-from-power`, `why-not-launch-electric` read right under each prompt (the last one's "only for long missions" is answered by "a small force acting for months").
Negative values: none possible.
Check: `bun run check --lesson electric-propulsion` 0 errors, 0 warnings; `sample` shows `propellant-saving` in section "small-thrusters".

## throttling-gimbaling
Open items:
- Line 298, "One engine would need 70% more thrust than the other". Decided: fix. The think block's $\Delta F/F = 0.70$ is the *difference* of the two thrusts as a fraction of one engine's thrust $F$, and the figure under it (throttling-gimbaling-lever-arms.svg, which I may not edit) labels the engines "F + ΔF/2" and "F − ΔF/2", i.e. 1.35F against 0.65F, where one has 108% more than the other, not 70%. Now: "The two thrusts would have to differ by 70% of an engine's thrust just to match a gimbal angle of 2°", which is true for the figure's split and for the think's "one is bigger by ΔF", and is what `differential-equivalent` asks for ("as a percentage of one engine's thrust").
- `hover-check`: each case defines `veh` but the prompt says only "A vehicle". Decided: leave. The prompt is complete without it (mass, full thrust and minimum throttle are all given), and the case text begins in lower case ("a returning Falcon 9 first stage"), so using it would mean restructuring the sentence for no gain in correctness. Unused data, not an error.
- `glossary-prop-3.yaml` `engine-restart` en dash: propulsion-2's file; already shows "TEA-TEB" with a hyphen.
- Frontmatter `notes:` "No figure.": not shown to the reader; left (brief forbids frontmatter edits other than title/summary/objectives typos).
Problems moved:
- `injector-stiffness`: from "How far down an engine goes" to the end of "Turning the engine down" (now lines 81–101). The skill, $\Delta p_{inj}/p_c$ falling in proportion to the throttle setting, is taught there (the think block works exactly this, 20% → 8% at 40% flow); "How far down an engine goes" is about pintle injectors and throttle ranges. Block verified byte-identical, the rest of the file unchanged apart from position; `sample` shows section "turning-the-engine-down". This also gives "Turning the engine down" its first problem.
- Left: `hover-check` (minimum throttle against weight, "How far down an engine goes" names the minimum throttle and its note redoes the Merlin case), `landing-engine-demands` (self; restart, throttling and steering together, no single section).
Prose pointing at problems: none.
Symbols outside math: none (objectives, rubric and table clean).
Several prompts, one solution: `injector-stiffness`, `gimbal-torque`, `landing-engine-demands` read right under each prompt.
Negative values: `hover-check` can come out negative (test-rocket case), but only as the final result after "="; sampled 10 variants, nothing prints as "+ −" or "−x²".
Check: `bun run check --lesson throttling-gimbaling` 0 errors, 0 warnings.

## design-an-engine
Open items:
- Line 374, step "Defend your design": "compare what you wrote with the model answer in the problem below", but `design-review` is not `quick`, so nothing is shown below the step. Decided: reword, not `quick: true`. BRIEF2 allows `quick` only for a short check, and `design-review` is a level-3 written design summary. Now: "Then compare what you wrote with the model answer to a problem in this lesson's practice that asks for the same summary." ("this lesson's practice" is the phrase other lessons use; the lesson has 7 problems and a practice draws up to 7, so `design-review` is always in it: src/core/engine/practice.ts.)
- Line 200 (the first reader's rewording of "check one value by hand with the problem below"): kept. It asks the learner to compute $c^*$ from the workbook's $T_c$, $\mathcal{M}$, $\gamma$, which matches the step's own measure ("c* at your O/F"); making `cstar-from-gas` quick instead would have shown fixed O/F values, not the learner's.
- Line 252 (was 185), nine engines with 1.1 m exits "inside a diameter of roughly 4 m … with room left between them". Decided: fix. Nine equal circles fit in a circle at best eight around one, needing a diameter $D = d\,(1 + 1/\sin 22.5°) = 3.613\,d$; for $D = 4.0$ m that is $d = 1.107$ m with the bells touching (1 cm between outer bells at $d = 1.1$ m), so there is no room for gimbaling. "roughly 4 m" → "roughly 4.5 m": the zero-gap limit becomes 1.245 m, and 1.1 m exits leave about 20 cm between neighboring outer bells and 60 cm between the center bell and the ring. The 1.1 m limit, used in the step "Size the hardware", the rubric and the model answer, is unchanged; nothing else in the lesson or the workbook widget refers to the 4 m.
- Line 39, "Every relation comes from nozzle performance or combustion" while box 2 links the area–Mach relation to nozzle-flow. Decided: leave. nozzle-performance uses that relation itself (its line 206 links `area-mach-relation` and its problems solve it), so the sentence is not false.
- Model answer of `design-review` (the first reader's fix, "the 1.1 m exit stops us sooner, at about ε = 43, where the cost is only about 2 s"): re-run with the first reader's model at 250 bar, O/F 3.6, 1,000 kN at sea level: ε = 29 gives 341.0 / 363.1 s, exit 0.90 m; ε = 43 gives exit 1.10 m and 338.8 s (2.2 s less); ε = 60 gives 332.4 s (8.6 s less, "about 10 s"); $p_e = 0.4\,p_a$ at ε = 62.5. All as the text now says.
Problems moved:
- `throat-size`: from "Your sea-level engine" (it sat between the mixture-ratio and chamber-pressure steps) to the end of "The chain, once through by hand" (now lines 183–213). It is $A_t = F/(C_F p_c)$, $D_t = \sqrt{4A_t/\pi}$ and $\dot m = p_c A_t/c^*$, exactly the steps the worked example does with numbers there; the sea-level section only asks the learner to repeat them with the workbook. Same section as `exit-diameter`, its companion.
- `sea-level-isp-calc`: from "Your sea-level engine" to the end of "The chain, once through by hand" (now lines 215–248). It is $C_F = C_{F,vac} - \varepsilon p_a/p_c$ and $I_{sp} = c^* C_F/g_0$ with given numbers, which the worked example does step for step (1.915 − 0.127 = 1.788, 336 s); the expansion-ratio step only shows the trend on the workbook.
- Left: `min-pc-for-attached` in "Your sea-level engine". Its point (a bigger nozzle demands a higher $p_c$ to stay attached) is what the expansion-ratio step teaches ("At 100 bar the best attached nozzle has ε of about 14 … Which control takes that limit away?"). `design-review` stays in the last section.
- Both moved blocks verified byte-identical, the rest of the file unchanged apart from position; `sample` shows both in "the-chain-once-through-by-hand". All 7 problems are still drawn in every practice.
Symbols outside math: objective, line 17, "vacuum I_sp" → "vacuum $I_{sp}$". Rubric of `design-review`, lines 384–387: "p_e ≥ 0.4 p_a" → "$p_e \geq 0.4\,p_a$"; "p_c" → "$p_c$"; "ε … (best where p_e = p_a) … vacuum I_sp" → "$\varepsilon$ … $p_e = p_a$ … $I_{sp}$"; "c*" → "$c^*$" (prints the same, but matches the lesson's notation). Measure labels "Ideal sea-level Isp", "c* at your O/F" have no underscore or caret and print correctly; left. Figure alt text (not printed) left.
Several prompts, one solution: `isp-from-cstar-cf` reads right under both prompts.
Negative values: none possible.
Check: `bun run check --lesson design-an-engine` 0 errors, 0 warnings.

## glossary.yaml (rocket-equation, delta-v, mass-ratio, propellant-mass-fraction, burnout-mass)
Open items: none were left. Re-read all five entries; the first reader's "86 to 95%" agrees with the rocket-equation lesson. No TEA-TEB, molar-mass or $I_{sp}$-range quotes in this file.
Left (course-wide, not this file's to settle): `burnout-mass` has `aka: [final mass, "m_f"]`, and aka lists are printed as plain text in the hover ("also: final mass, m_f") and on the glossary page (src/app/content/Term.tsx 138, src/app/pages/Glossary.tsx 131), so the underscore shows. `$…$` cannot fix it there (aka is not rendered as Markdown), and 44 aka lists across the course do the same (AUTHORING §6's own example is `aka: [Isp, "I_sp"]`); they exist for search. A decision for the whole course (render aka with math, or drop underscored aliases from display), not for one entry.
Check: `bun run check --part propulsion` 0 errors, 0 warnings.

## Other notes
- throttling-gimbaling lines 172 and 193 say gimbals go "about" ±8° at most ("which is about as far as they go"; "typically a few degrees, up to about ±8°"). Some engines swing further (the Shuttle main engine's pitch gimbal is usually quoted as ±10.5°, and larger figures are reported for Raptor), but both sentences are hedged as typical and the point they make (sin δ ≈ δ to well under 1%) holds at 10°; I could not confirm the larger figures from a primary source, so left.
- electric-propulsion `propellant-saving`, now in "Small thrusters", draws Hall-thruster $I_{sp}$ up to 3,000 s while that section's table gives Hall thrusters "≈ 1,500–2,500 s". Not an error (high-power Hall thrusters such as NASA's HERMeS/AEPS run near 2,600–2,800 s and the table says "≈"), and parameter ranges are not mine to change; noted only.
- Items for files outside my batch: `glossary-prop-3.yaml` `solid-rocket-motor` "roughly 270 to 290 s" should read about 265 to 295 s to match the part (propulsion-2's file).

## Totals
Open items settled: 16 (14 from the first reader, 1 from STATE.md, 1 cross-part). Fixed 7 (engine-cooling oxygen leak, engine-cooling "the widget", electric-propulsion $E$/$\varepsilon$, throttling-gimbaling "70% more", design-an-engine "problem below", design-an-engine 4 m cluster, storable range in electric-propulsion); left with a reason 7 (solid-hybrid "motor of this size", hover-check `veh`, burn-duration rounding, design-an-engine line 39, the line-200 rewording kept, two `notes:` "No figure." lines that may not be edited); 2 belong to propulsion-2's glossary-prop-3 (one already fixed there).
Problems moved: 4 (`propellant-saving`, `injector-stiffness`, `throat-size`, `sea-level-isp-calc`), each block byte-identical.
Other fixes: symbols outside math in 2 objectives and 2 rubrics (8 subscripted symbols, plus ε and c* wrapped to match); 2 two-prompt solutions made to read right under both prompts (`flux-pressure-scaling`, `choose-propulsion`); thrust-per-kilowatt figures in electric-propulsion's key block; electric-propulsion recap biprop ≈ 320 s.
Checks: `bun run check --lesson` 0 errors, 0 warnings for all five lessons; `bun run check --part propulsion` 0 errors, 0 warnings.
