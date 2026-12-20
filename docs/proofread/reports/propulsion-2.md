# propulsion-2 proofreading report

## nozzle-flow
Read: all (frontmatter, prose, both figure captions and alt texts, all 7 problems with one sampled variant each; nozzle-profile widget's title/controls checked in src).
Fixed:
- line 112 (reference): said "The reason is one we met in the thrust lesson", but the thrust lesson only states the fact ("a supersonic flow can't respond to conditions downstream of it (we'll see why in the de Laval nozzle)") and never mentions pressure signals. Now: "The reason is the one we put off in the thrust lesson, where we took it on trust that a supersonic flow can't respond to what's downstream of it."
Recomputed and found right: critical ratios 0.528 / 0.564; 0.564 × 97 = 55 bar; Γ = 0.685 / 0.649; R = 378; √(RT0) = 1,150; A_t = 0.055 m², D_t = 0.26 m; all 16 entries of the area–Mach table; M = 3.6 at ε = 16 (16 → 3.604), p_e = 0.66 bar; M = 5.3 at ε = 165 (→ 5.26), p_e = 3.2 kPa; figure alt values (3,180 K, 1,200 m/s, 1,520 K, 2,990 m/s); M^5 / M^10 scaling.
Left for the editor:
- `why-the-throat` (self): the two alternative prompts share one solution, so a learner asked about the shortened bell also gets the paragraph about the converging nozzle (and vice versa). Each paragraph names its own case, so it reads, but half the model answer is always for the question not asked. Same pattern in nozzle-performance `diagnose-plume`.
- `::widget{name="nozzle-profile"}` (line 360) sits between two paragraphs with no sentence introducing it; it does carry its own title ("Inside a de Laval nozzle") and caption, and the paragraph after it quotes numbers the widget reproduces. Left alone.

## nozzle-performance
Read: all (frontmatter, prose, three figure captions and alt texts, all 8 problems with one sampled variant each).
Fixed:
- lines 75–77 (correctness): the printed product √(12 × 378 × 3,500 × 0.565) is 2,995, not the "≈ 2,990 m/s" the text gives and then equates with the previous lesson's 2,990. Carried one more digit in the bracket: "its sixth root is 0.4353, so the bracket is 1 − 0.4353 = 0.5647", and the display now uses 0.5647, which gives 2,994 ≈ 2,990 (0.0068^(1/6) = 0.43526; exact value with M = 3.6 is 2,993). Later uses of the rounded "0.565" (lines 85, 208) are left as they are and still give 1.69.
- line 210 (correctness): "Its walls face backward and the gas pushes on them the wrong way" → "Its walls face forward, toward the chamber, and the gas pushes on them the wrong way". The inside of the converging section faces the injector (forward); the gas pushes it aft, which is the "wrong way" the sentence goes on to describe. A wall that faced backward would be pushed forward, the right way, so the sentence contradicted itself.
Recomputed and found right: bracket 0.565; c* = 1,770 (1,772–1,773); C_F 1.69 + 0.11 = 1.80 vac, −0.17 = 1.63 sea level; ε = 1 gives 1.24 and 56% of p_c; C_F(165) = 1.983; Isp 325 / 295 / 359 s with full precision (324.98 / 294.76 / 358.63) and 294 / 357 with the rounded figures, as the example says; 96% / 96% / 97%; +10% from ε 16 → 165 and +1.5% on to 285; ε 25–35 at 100 bar for the 25–40% rule (23.8–34.4); 0.4 × 0.66 = 0.26 bar; 0.66 bar ≈ 3.4 km; exit diameters 1.0 m and 3.3 m for the 0.26 m throat.
Left for the editor:
- line 83: hydrogen's lighter exhaust (ℳ ≈ 12–14 against 22) is said to be worth "roughly 25%" more exhaust velocity at similar temperatures; √(22/14) = 1.25 but √(22/13) = 1.30 and √(22/12) = 1.35, so 25% is the bottom of the range. Hedged, so left.
- `diagnose-plume`: two prompts, one two-paragraph solution (see nozzle-flow).

## combustion
Read: all (frontmatter, prose, tables, figure caption and alt, all 7 problems with two sampled variants each; the mixture-ratio-explorer widget's model in src/widgets/propulsion/_propb-chem.ts ported to Python to check the numbers the lesson quotes from it).
Fixed:
- line 14 (markup): objective said "peak I_sp" in plain text, which prints with the underscore; now `$I_{sp}$` as in the other lessons' objectives.
- line 80 (correctness): "Every other hydrocarbon falls somewhere between" (between kerosene's 3.42 and hydrogen's 7.94) is false for anything with fewer than two H per C (benzene C₆H₆: 32 × 7.5/78.11 = 3.07; RP-1 itself is 3.41 in the lesson's own problem). Now "Every hydrocarbon with more hydrogen per carbon than that falls somewhere between".
- line 226 (consistency): kerolox bulk density "≈ 1,000" → "≈ 1,020". The lesson's own formula gives 3.36/(2.36/1141 + 1/810) = 1,017; the specific-impulse lesson's table and problems use 1,020; and "about 20% less dense" for methalox (830) only holds against 1,020 (19%; against 1,000 it is 17%).
- line 232 and 238 (reference): the table's row labels NTO, MMH, AP, Al and HTPB were never expanded anywhere in the book before this point. Added "(NTO)" and "such as monomethylhydrazine (MMH)" to the hypergolic paragraph, and one parenthetical after the table saying what AP, Al and HTPB are, with a link to solid-hybrid (wording matches that lesson's own description).
- line 282 (correctness): "217,000/423 = 514" → "= 513" (217,000/423 = 513.0; 514 came from the unrounded 217.4 t), and line 284 "The total is 1,200 m³" → "The total is about 1,200 m³" (513 + 686 = 1,199; the exact total is 1,199.8). The 43%, the 19 m cylinder and the figure's tank lengths are unaffected.
- line 307 (language): `flow-split` prompt 1 began with the placeholder, so it printed "a Raptor burns about 700 kg/s…" with a lowercase first letter (seen in the sampler; the app does not capitalize prompts). Now "Suppose {{engine}} burns about…".
Recomputed and found right: r_st 3.99 / 7.94 / 3.42; 12× atoms, 7.9 and 2.7 kg O₂; think-block 164.2, 157.7, 1.020; widget table values at O/F 3.6 / 4.0 / 2.36 / 3.41 / 6 / 7.94 match every T and M the lesson and `rich-gain` quote; model Isp peaks 3.45 / 2.80 / 4.82 (table says about 3.5 / 2.8 / 4.8); 456 s and 453 s at O/F 5 and 6; "γ takes back a third to nearly all" (model: 35%, 47%, 90%); V_f/V_ox 0.75 and 2.7; bulk densities 833 and 362; hydrogen example 143 t, 2,010 and 751 m³; NTO/MMH bulk density ≈ 1,160.
Left for the editor:
- Symbol for molar mass. This lesson (and its widget, which I cannot edit, and the `fuel-rich` glossary entry in glossary-prop-2, and turbopumps-feed line 251) writes molar mass as $M$; the three lessons before it and injection-ignition and design-an-engine write $\mathcal{M}$ and keep $M$ for Mach number. The lesson defines its $M$ and has no Mach number in it, so nothing is ambiguous inside it, but line 120 says "From the nozzle lessons we know… $v_e \propto \sqrt{T_c/M}$" where those lessons wrote $\sqrt{T_c/\mathcal{M}}$. Changing the lesson alone would make it disagree with its own widget's readout, so I left it. Needs a decision for lesson + widget + glossary together.
- The propellant table (line 224) and the specific-impulse lesson's table give slightly different ranges for the same families: solids 270–300 s here against 265–290 there; hypergolics 300–330 s and ≈ 1,150 kg/m³ here against 310–330 and ≈ 1,200 there. Both are "approximate", the rows are labeled differently (NTO/MMH against "storable hypergolic"), and I had no way to say which is right, so left.
- Stoichiometric O/F for kerosene is 3.42 in the prose and table (CH₂ model) and 3.41 in the `rich-gain` case and the widget (real RP-1). Harmless, but a reader may notice.
- nozzle-performance says hydrogen exhaust has ℳ ≈ 12 to 14; this lesson (line 220) says 13 to 14.

## engine-cycles
Read: all (frontmatter, prose, two figure captions and alt texts, all 8 problems with one sampled variant each; engine list of the engine-cycle-diagram widget checked in src).
Fixed:
- line 156 (language): `pump-power` prompt 2 read "deliver to a {{liq}} pump", which for the RP-1 case prints "a RP-1 pump". Reworded so no article sits in front of the placeholder: "deliver to a pump that moves … kg/s of {{liq}} (ρ = …) through a pressure rise of … bar, if the pump's efficiency is …?". Same quantities, same answer.
- line 244 (reference): "the last problem below shows how sharply" → "one of this lesson's practice problems shows how sharply". The battery problem (`electric-battery`) is not `quick`, so it is not shown on the page at all (src/build/markdown.ts only places quick problems inline), and it is not the lesson's last problem either.
- line 369 (language, `rich-choice` solution): hydrogen-rich gas "close to an ideal gas for driving a turbine" reads as the thermodynamic term. Now "about as good a gas for driving a turbine as there is".
Recomputed and found right: σ = pR/2t and m = (3/2) pV ρ_w/σ with units; 1141/71 = 16; 514/7 = 73 and 441 kg/s; 55 MW and 15 MW (54.8, 15.5); 70,000 hp ≈ 52 MW; Raptor 34 + 26 = 60 MW; 0.96 × 320 + 0.04 × 150 = 313 s; 10^(−1/3) = 0.46; Rutherford flow ≈ 8 kg/s; sampled answers of all numeric problems.
Left for the editor:
- line 62: "a chamber at 100 bar would need tanks around 30 times heavier than tanks at 3 bar": the tank has to sit above the chamber pressure, so the factor is 33 at the very least and nearer 40 with an injector drop (AUTHORING's own sample passage says "thirty or forty times"). "Around 30" is the low edge; left.
- line 128: "nearly four times the power": 55/15 = 3.7 with the rounded figures, 3.5 unrounded. Left.
- Other lessons in the book also say "the problem below" of problems that are not `quick` and so are not on the page (seen in passing in 08-attitude/04, 08-attitude/06); not my files.

## turbopumps-feed
Read: all (frontmatter, prose, tables, two figure captions and alt texts, all 9 problems with one sampled variant each).
Fixed:
- line 255 (units): "Helium, with $M = 4$" → "$M = 4\,\text{g/mol}$" (the 32 and 16 that follow then read as the same unit).
Recomputed and found right: affinity-law table (10% / 21% / 33%); oxygen head 2,680 m and 230 m/s; hydrogen head 57,000 m (57,430), 6.5 Everests, 1,060 m/s, 610 m/s over three stages; NPSH example 1.46 bar, 3.16 bar, 28 m; u² per kilogram from the angular-momentum argument; δṁ/ṁ = −δp_c/(2Δp_inj); 1.84 as the first zero of J₁′; 1.84 × 1200/(π × 0.5) = 1,400 Hz; water hammer ρaΔv ≈ 30 bar for LOX at 3 m/s; sampled answers of all numeric problems.
Left for the editor:
- The symbol $a$ is the vehicle's thrust acceleration in "Cavitation and NPSH" (and in the key formula) and the speed of sound in "Instability and other hazards" (hot gas, then liquid: "which I'll call $a$ again"). Each use is defined where it appears and they are sections apart, so I left it; a rename would touch the NPSH formula, its figure and two problems.
- Molar mass is $M$ here (line 251 and the `tangential-mode` problem), $\mathcal{M}$ in the nozzle lessons (see combustion).
- `tangential-mode`: the prompt and the prose give the factor as 1.84, the solution line prints 1.841 (the answer is computed with 1.841; the difference is 0.05%).
- Objective 3 says "…and of managing ullage"; the lesson explains pressurizing the ullage but says nothing about settling it (that is in the fluids lesson). Frontmatter, not changed.

## injection-ignition
Read: all (frontmatter, prose, tables, three figure captions and alt texts, the collapsed derivation, all 8 problems with one sampled variant each; docs/handoff/lesson-injection-ignition.md read for the sources of the historical claims).
Fixed:
- line 205 (correctness): "√(1,141/810) = 1.19, so the factor is 1.19/2.36 = 0.50 … sin⁻¹(0.50 × 0.5) = 14.6°": the printed figures give sin⁻¹(0.25) = 14.5°. Carried one more digit: 1.187, 1.187/2.36 = 0.503, sin⁻¹(0.503 × 0.5) = 14.6° (exact 14.56°, and what the `doublet-angle` problem's own solution prints for this case).
- line 414 (reference): rule box said bomb testing is in the "(next section)"; the next section is the Rayleigh criterion and bombs come in the one after. Now "(the next two sections)".
- line 470 (reference): "In engine cooling we found that most of the temperature drop…" → "we'll find". engine-cooling is lesson 12, this is 11b, and it is not a prerequisite (confirmed in the handoff note: "It sits between turbopumps-feed and engine-cooling"). The 84% it quotes is right (engine-cooling line 171).
- lines 554 and 556 (reference): "regeneratively cooled" was used plain in one paragraph and glossary-linked in the next. Moved the `[[regenerative-cooling|…]]` link to the first use; the second, which is followed by the explanation, is now plain text.
Recomputed and found right: Γ² c* = 745 m/s; t_s = 1.5 ms and 0.83 ms; A_t = 0.0547 m², 0.264 m, V_c = 0.0602 m³, 0.159 m², ℓ = 0.38 m, ρ = 7.33, 0.44 kg; a = 1,260 m/s, 0.3 ms, u = 257 m/s, Mach 0.2; jet speeds 61 and 51 m/s; A_o/A_f = 2.0; We ratio 12/8 = 1.5; ρ_g = 10.6; d_max = 14 µm and 125 µm; the whole d² derivation and the ln(1 + B)/B derivation; K = 15 mm²/s, B = 20, factor 0.15, K ≈ 2; lifetimes 0.45 / 1.25 / 5 ms; ¾ of life and ⅞ of mass; c* efficiency 1,714 m/s and 97%; r_core = 4.0; ½PQ cos ωτ; f_T = 1,640 Hz, f_L = 1,260 Hz, 0.61 ms; hard-start example 2.0; sampled answers of all numeric problems. Flame temperatures 3,678 K and 3,675 K match the combustion lesson.
Left for the editor:
- line 82: "(Sutton's table is where most people find them)". Two things. "Sutton" has not been introduced anywhere before this (the book is only named in the capstone's reading list). And I believe the attribution is wrong: the table of L* by propellant pair with exactly these ranges (LOX/RP-1 1.02–1.27 m, LOX/LH₂ 0.76–1.02 m, N₂O₄/hydrazine fuels 0.76–0.89 m) is Table 4-1 of Huzel and Huang, *Modern Engineering for Design of Liquid-Propellant Rocket Engines*; Sutton's text, as I remember it, gives only "0.8 to 3 m for several bipropellants". Two web searches did not settle it and the handoff note itself lists "the numerical values of Sutton's L* table" as still in doubt, so I left the text. The numbers themselves are the standard ones.
- lines 44 and 584–586 (Starship flight 15, 13 November 2026): after my own knowledge, so checked two ways. A web search confirms the date, the called-off catch, the diversion to the Gulf, the landing burn, hover and shutdown, and "slight underperformance of engines". The green plume and the wording of the post of 14 November I could only check against the project's own source notes (docs/handoff), which they match. The lesson already presents it as one person's account.
- line 470: "The F-1's program manager described instability burning through the chamber in milliseconds." The source note records the NASA history page saying instability could "burn through the thrust chamber in milliseconds" but not who said it; I could not confirm the attribution to the program manager.
- `green-flame` (self): two prompts, one two-paragraph solution; a learner given prompt 1 (methane engine only) gets a first paragraph about TEA-TEB that their question did not ask for.
- `film-core-ratio` prompt: the second sentence begins with a numeral ("$11\%$ of its fuel is injected…"). Style only.

## glossary-prop-3.yaml and glossary-prop-inj.yaml
Read: all (23 entries in prop-3, 13 in prop-inj: term, aka, short, long, formula, see), each figure compared with the lesson that uses it (lessons 13 to 16 for prop-3, read by grep only since they belong to another batch).
Fixed:
- prop-3 `ion-thruster` (consistency): "down to about 3,000 s for NASA's NSTAR thruster on Dawn" → "about 3,100 s". The electric-propulsion lesson's Dawn example and the `thrust-to-power` entry in the same file both give 3,100 s, which is NSTAR's full-power figure.
- prop-3 `engine-restart` (consistency): "TEA–TEB" with an en dash → "TEA-TEB", as in the `tea-teb` entry and every lesson.
- prop-inj `weber-number` short (markup): "12σ/(ρ_g u²)" was plain text and showed a literal underscore → `$12\,\sigma/(\rho_g u^2)$`.
- prop-inj `combustion-efficiency` short (markup): "p_c A_t/ṁ" in plain text with literal underscores → `$p_c A_t/\dot m$`. (Both entries have an explicit `formula:`, so the hover formula is unchanged.)
- prop-inj `combustion-efficiency` long (correctness): the list of losses ended "and from heat lost to the walls, including the fuel-rich layer kept along the wall for cooling". The fuel-rich layer is a mixture streak, not a heat loss (that is how the lesson's film-cooling section treats it), so the clause now sits with the streaks: "…streaks of gas richer or leaner than the design mixture (…), including the fuel-rich layer kept along the wall for cooling, and from heat lost to the walls."
Recomputed and found right: stay-time algebra and 1.5 ms; We/8 = dynamic pressure over Laplace pressure, 14 µm; the d² derivation, K formula and its small-B limit; doublet formula; ½PQ cos ωτ; hard start 0.1 × 30/1.5 = 2; class O = 2.5 × 2¹⁴ = 40,960 N·s; xenon at 1,100 V = 40.2 km/s; 51 mN/kW (2,000 s, 50%) and 41 mN/kW (3,100 s, 62%); 275 kN and 300 to 340 kN; √(2ηt/α) matches lesson 14; Merlin 282/311 s, RS-25 366/452 s, throttle ranges, burn rates and exponents match their lessons.
`bun run check --part propulsion`: 0 errors, 0 warnings.
Left for the editor:
- `solid-rocket-motor`: vacuum Isp "270 to 290 s". The same quantity is 265–295 s in the solid-hybrid lesson's table, 270–300 s in the combustion table and 265–290 s in the specific-impulse lesson. All defensible; one range would be better.
- `injector-baffle` lists "acoustic cavity" as an aka, and its own `long` then describes the acoustic cavity as a different device. It is there so a search finds it; as an "also known as" it is wrong.
- `reaction-control-system`: "(MMH/NTO)" is not expanded in the glossary. The combustion lesson now expands both.
