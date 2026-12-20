# propulsion-2: editor's pass

Files: 07-nozzle-flow, 08-nozzle-performance, 09-combustion, 10-engine-cycles, 11-turbopumps-feed, 11b-injection-ignition, glossary-prop-3.yaml, glossary-prop-inj.yaml (all under content/03-propulsion/). Snapshot of the files as the first reader left them: docs/proofread/reports/p2ed-snap/.

## nozzle-flow

Open items:
- `why-the-throat` (two prompts, one solution). Decided: reworded the solution into one account that answers either prompt without leaning on details only one of them gives. Paragraph 1: the area–velocity relation caps a converging duct at Mach 1 at its narrowest point, a higher chamber pressure only pushes more mass through at Mach 1, and the diverging section is what gets past it. Paragraph 2: a Mach 1 throat is choked, so ṁ = Γp₀A_t/√(RT₀) depends only on chamber and throat, and anything done to the diverging section, "such as cutting part of the bell away", changes exit Mach, exit pressure and thrust but not ṁ. The old text referred to "the damaged bell" (prompt 1 only) and to the converging-nozzle proposal (prompt 2 only). Rubric left as it is: its four lines are general statements, none tied to one prompt. Problem left in "How much a choked throat passes": prompt 1 is that section's point ("no exit area, no bell length…"), prompt 2 is "Converging, then diverging"; no single right section.
- `::widget{name="nozzle-profile"}` had no sentence introducing it. Decided: introduced it by extending the sentence before it (line 358): "…or have a computer solve for it numerically, which is what the figure below does for whatever expansion ratio you give it." Checked in src/widgets/propulsion/nozzle-profile.tsx: an expansion-ratio slider (1.5 to 200) and an "Exit M_e" readout, with Mach found numerically from the area ratio (machFromArea).

Problem placement: all seven checked against the sections; all in the section that teaches them. `area-ratio-for-mach` sits in "Choosing the exit" rather than in the section that derives the relation, but "Choosing the exit" is where the relation is evaluated by hand (the Mach 2 check) and tabulated, so it stays. `chamber-pressure-and-exit` sits after the recap, which still belongs to "Choosing the exit", and tests that section's point ($p_e/p_c$ fixed by $M_e$), so it stays.

Other fixes:
- line 381 (`area-ratio-for-mach`, prompt 2): "with combustion gas of $\gamma = {{g}}$" → "with a gas of $\gamma = {{g}}$". One case in three has γ = 1.4, which the lesson itself (and the nozzle-profile widget) labels as air, not combustion gas.

Left: nothing.
`bun run check --lesson nozzle-flow`: 0 errors, 0 warnings.

## nozzle-performance

Open items:
- Heading `## A number for the nozzle: C_F` (coordinator's one exception). Changed to `## A number for the nozzle: $C_F$`, nothing else in it. Section id checked before and after with an in-memory build: still `a-number-for-the-nozzle-c-f`; the section now also carries `titleTex`, which the app's SectionTitle typesets. `bun run check --lesson nozzle-performance`: 0 errors, 0 warnings.
- Line 83, "roughly 25% more exhaust velocity" from ℳ ≈ 12 to 14 against 22. Decided: changed to "roughly 30%". √(22/12) = 1.35, √(22/13) = 1.30, √(22/14) = 1.25, so 25% was the bottom of the range the sentence itself gives; 30% is its middle, matches the specific-impulse lesson's own estimate (√(23/14) = 1.28 against a real Isp ratio of 1.30) and still leaves "most of the gap" true (RS-25 452 s against RD-180 338 s vacuum is 1.34).
- `diagnose-plume` (two prompts, one solution and rubric). Decided: rewrote the solution as one account that answers either prompt: an opening line ("Everything here comes down to comparing … $p_e$ … with … $p_a$"), then the Merlin 1D at liftoff (overexpanded, shock diamonds), ideal expansion at 0.66 bar (3 to 4 km; standard atmosphere gives 65.8 kPa at 3.5 km), the underexpanded plume higher up, then the separation limit and the Merlin Vacuum bell at liftoff and in vacuum. The old paragraph 2 began with the Merlin Vacuum, which prompt 1 never mentions. Rubric: "the diamonds" → "the shock diamonds"; line 3 now says a fixed nozzle meets $p_a = p_e$ at one altitude only, with the Merlin 1D figure in parentheses; line 4 now states the separation limit first, then the vacuum bell as its example. (A first attempt put ": " inside a rubric line, which YAML read as a mapping; fixed, check clean.) Placement left in "Flow separation and the size of nozzles": prompt 1 is mostly the previous section, prompt 2 this one.

Problem placement: all eight checked; none misplaced.

Other fixes:
- line 270 block title `:::rule[c* and C_F on the test stand]` printed `C_F` raw → `:::rule[$c^*$ and $C_F$ on the test stand]` (block labels are parsed as inline Markdown, so math renders there; other lessons do the same, e.g. `:::derivation[Why the answer is $0.6\,E\,t/r$]`). Scan of the built lesson afterwards: no raw `_` or `^` left in any of my lessons or glossary entries.

Left: nothing. Note for the coordinator only: the section's plain `title` (used by search results, src/build/search-text.ts) still reads "A number for the nozzle: C_F", as it does for every heading with math in it; that's app code, not mine.

## combustion

Open items:
- Molar mass symbol (cross-part item 1). Every molar-mass $M$ is now $\mathcal{M}$: lines 122, 124, 126, 128 (×2), 134, 138, the think block (141 ×3, 145), `rich-gain` prompt (×3), hint, solution (191 ×2, 193 ×2), `why-not-stoich` rubric (×2) and solution, line 220, recap. Parameter names (`M1`, `M2`) unchanged. A regex pass over every math span in my six lessons now finds plain `M` only where it is Mach number (nozzle lessons) or a `{{M}}` placeholder.
- Hydrogen exhaust ℳ "13 to 14" here (line 220) against "12 to 14" in nozzle-performance. Decided: "12 to 14" in both. The lesson's own widget model gives ℳ = 11.9, 12.7, 13.6 at O/F 5.0, 5.5, 6.0, and most flown hydrogen engines run between about O/F 5 (RL10A-3) and 6.1 (Vulcain 2), with the RS-25 at 6.0, so 12 to 14 covers them and 13 to 14 leaves out the O/F 5 to 5.5 engines.
- Vacuum Isp table (cross-part items 2 and 3): `NTO / MMH (hypergolic) | 300–330` → `310–330`; `AP / Al / HTPB (solid) | 270–300` → `265–295`.
- Hypergolic bulk density "≈ 1,150" here against "≈ 1,200" in specific-impulse (not my file). Left: NTO/MMH at O/F 1.65 computes to 1,158 kg/m³ (NTO 1,440, MMH 875), so this row is right as labeled; the other table speaks of storable propellants generally (Aerozine 50 at O/F 2 gives about 1,200). Two rows with different labels, both right.
- Kerosene stoichiometric 3.42 (CH₂ chain) here against 3.41 in `rich-gain` and the widget. Left: the lesson says the CH₂ chain is a model, the real RP-1 composition gives 3.41; the difference is inside every tolerance and doesn't confuse a reader.

Problem moved:
- `flow-split`: from "Mixture ratio sets the tanks" to the end of "Balancing the reaction" (after `stoich-hydrocarbon`). Its skill, $\dot m_f = \dot m/(1+r)$, is derived at lines 44–50 of that section, and its solution repeats that derivation; the tanks section only reuses it ("We split it the same way we split the flow earlier"). Moved whole and unchanged.

Other placements checked: `rich-gain`, `why-not-stoich` in "Why engines run fuel-rich"; `volume-ratio`, `tank-volume`, `fixed-volume-dv` in the tanks section. Right.

`bun run check --lesson combustion`: 0 errors, 0 warnings.

## engine-cycles

Open items:
- Line 62, "a chamber at 100 bar would need tanks around 30 times heavier than tanks at 3 bar". Decided: wrong, fixed to "would need tanks at $120\,\text{bar}$ or so, around 40 times heavier than tanks at $3\,\text{bar}$". Tank mass goes as $p$ (the lesson's own $m = \tfrac32 pV\rho_w/\sigma$), and line 38 says the tank must sit above the chamber by the injector drop plus line losses, so the factor is at least 100/3 = 33, and with a stiff injector (15 to 20% of $p_c$, injection-ignition) plus lines it's 120/3 = 40. AUTHORING's sample passage uses the same "120 bar or so" and "thirty or forty times".
- Line 128, "needs nearly four times the power". Decided: "about three and a half times the power". The example's own numbers give 54.8 MW and 15.5 MW (55.2 with 514/7 unrounded), a ratio of 3.55 to 3.57; even the rounded 55/15 is 3.7.

Problem moved:
- `rich-choice` (self): from "Full flow" to the end of "Closing the cycle: staged combustion". Its whole content (fuel-rich hydrogen gas is clean and carries a lot of energy per kelvin, fuel-rich kerosene gas is sooty, so kerosene went oxygen-rich, and oxygen-rich gas burns metals and needed special alloys and coatings) is taught in lines 312–316 of that section; "Full flow" only mentions the oxygen-rich metallurgy in passing. That section had no problem before. Moved whole and unchanged.

Other placements checked: `tank-mass` (pumps or pressure), `pump-power` (price of pumping, quick), `gg-penalty` (gas generator), `expander-scaling` and `electric-battery` (expanders and electric motors), `turbine-drop` (full flow). Right.

Prose pointing at problems: line 244 was already fixed by the first reader; no other sentence points at a problem.

`bun run check --lesson engine-cycles`: 0 errors, 0 warnings.

## turbopumps-feed

Open items:
- Molar mass symbol (cross-part item 1). $M$ → $\mathcal{M}$ at line 251 ("the molar mass $\mathcal{M}$"), the display at 253, line 255 (×2), the `pressurant-mass` solution ($pV\mathcal{M}/(R_uT)$), the `tangential-mode` hint ($a = \sqrt{\gamma R_u T/\mathcal{M}}$, "with $\mathcal{M}$ in kg/mol") and the recap. Parameter names (`Mg`, `M`) unchanged.
- Symbol $a$ used for thrust acceleration in the NPSH section and for the speed of sound in the instability section. Left: each is defined where it's used, the sections are far apart, the text flags the reuse ("which I'll call $a$ again"), the NPSH figure is an SVG I may not edit, and $a$ for the speed of sound is the part's standard symbol.
- 1.84 in the prompt and prose against 1.841 in the `tangential-mode` solution. Left: 1.8412 is the first zero of $J_1'$; the difference is 0.05%, far inside the 2% tolerance, and the solution is simply more precise.
- Objective 3 "managing ullage". Left: frontmatter (only typos may be edited), and the lesson does cover ullage pressure and refilling the drained volume.

Problem placement: all checked; none misplaced.

`bun run check --lesson turbopumps-feed`: 0 errors, 0 warnings.

## Full-flow wording (coordinator's added item)

Asked: make the full-flow descriptions exact (all of both propellants passes through a preburner and a turbine; nearly all of each goes through its own preburner, with a small flow of the other crossing over).
- engine-cycles line 336 (was 320): "a fuel-rich preburner takes all of the fuel … an oxygen-rich preburner takes all of the oxygen …" → "takes nearly all of the fuel … takes nearly all of the oxygen …", plus one sentence: "The little that's left of each goes to the other preburner and burns there." (Line 300 already defines a preburner as burning "most or all of one propellant with a little of the other", so this now agrees with it.)
- engine-cycles recap line 379: "passes all of each propellant through its own turbine" → "passes all of both propellants through the turbines, nearly all of each through its own".
- Left as exact: line 342 ("all of the propellant goes through one turbine or the other"), line 344 (each turbopump handles one propellant), the `turbine-drop` prompt ("all … of oxygen-rich gas passes through its turbine") and solution, injection-ignition line 191 ("sends every kilogram of both propellants through a preburner first").
- content/03-propulsion/glossary-prop-2.yaml line 119, `full-flow-staged-combustion` short (propulsion-1's file, edited at the coordinator's request, this one entry only): "a fuel-rich one that takes all the fuel … an oxygen-rich one that takes all the oxygen …" → "takes nearly all the fuel … takes nearly all the oxygen …", plus "The small remainder of each burns in the other preburner." Its `long` ("all the propellant passes through a turbine") was already exact. The propulsion-1 editor should know this entry changed.
- Not mine, still inexact: content/14-capstone/02-starship-architecture.md line 303, "One burns all of the fuel with a little of the oxygen, the other all of the oxygen with a little of the fuel" (contradicts itself as well as the figure); the next sentence, "*all* the propellant passes through a turbine", is right.
`bun run check --lesson engine-cycles` and `bun run check --part propulsion`: 0 errors, 0 warnings.

## injection-ignition

Open items:
- Line 82, "These are the usual textbook figures (Sutton's table is where most people find them)". Decided: removed the parenthetical; the sentence is now "These are the usual textbook figures, and they're a place to start." How I know it shouldn't stand: the project's own source note (docs/handoff/lesson-injection-ignition.md) gives these values as "Sutton's table, as remembered; check before stating" and lists "The numerical values of Sutton's L* table" under "Facts still in doubt"; the first reader and I both recall the table with exactly these ranges (40–50, 30–40, 30–35 in) as Huzel and Huang's Table 4-1, with Sutton giving only a general 0.8 to 3 m; two further web searches found a paper attributing the LOX values to Huzel and Huang and nothing placing the table in Sutton; and "Sutton" is never introduced in the book before this point. Removing the attribution states nothing new and leaves the table and the point of the sentence as they were. (Judgment call; if the coordinator would rather keep a source, the defensible one is Huzel and Huang, not Sutton.)
- Line 470, the F-1 "program manager" and "burning through the chamber in milliseconds". Confirmed, left: NASA's history article "Solving Combustion Instability and Saving America's First Trips to the Moon" (nasa.gov/history) quotes the F-1 program manager (Sonny Morea) saying instability "would burn through the thrust chamber in milliseconds"; the same page gives the three-plus years of work and 65 F-1s on 13 Saturn Vs, as the lesson does.
- Lines 44 and 584–586, Starship flight 15 (13 November 2026). Confirmed, left: several news reports of 14 November 2026 give the called-off tower catch, the diversion to the Gulf, landing burn, hover, green plume and flight termination, and Musk's post of 14 November attributing the green to copper burning as the fuel ran low in the regenerative circuit and the engines went oxygen-rich, with slight engine underperformance as the cause. The lesson already presents it as one person's account.
- `green-flame` (two prompts, one solution). Decided: reordered the solution so it reads under either prompt: the copper case first (prompt 1's whole question, ending "…and it's a sign of serious trouble"), then the ignition flash as the contrast ("Green in the first instant of a start means something else entirely. In a kerosene engine lit with TEA-TEB it's the igniter…"). Rubric: the two lines "A green flash at ignition is the boron in TEA-TEB burning…" and "Green late in a burn means copper…" merged into one, "Green late in a burn means copper from the chamber liner is burning (unlike the brief, normal green flash of TEA-TEB's boron at ignition)", so a learner under prompt 1 isn't marked against something they weren't asked. Other two rubric lines unchanged.
- `film-core-ratio` prompt sentence beginning with a numeral. Left: style only.

Problem placement: all eight checked; `droplet-lifetime` in "Drops against the clock" teaches the d² law it uses. None misplaced.

`bun run check --lesson injection-ignition`: 0 errors, 0 warnings.

## glossary-prop-3.yaml

- `solid-rocket-motor` long (line 13): "a vacuum $I_{sp}$ of roughly 270 to 290 s" → "roughly 265 to 295 s" (cross-part item 3; the solid-hybrid and specific-impulse lessons now say the same).
- `reaction-control-system` long (line 158): "bipropellant (MMH/NTO) thrusters" → "bipropellant thrusters (burning monomethylhydrazine with nitrogen tetroxide, MMH/NTO)". The abbreviations weren't expanded anywhere in the glossary.
- Checked for molar mass $M$ and for other solid or storable Isp figures: none.

## glossary-prop-inj.yaml

- `injector-baffle` aka (line 107): `[baffle, acoustic cavity]` → `[baffle]`. Its own `long` describes the acoustic cavity as a different device, and the alias wasn't harmless: the vocabulary quiz (src/app/content/TermChoice.tsx) blanks a term's aliases out of its definition, so it would have printed "Another is the […]: a small volume of gas…", and the glossary showed "also: acoustic cavity". Search still finds the entry by "acoustic cavity", because search indexes the `long` text (src/build/search-text.ts).

`bun run check --part propulsion` after the glossary edits: 0 errors, 0 warnings.

## Checks run at the end

- Section ids and problem placement, before against after (in-memory build of every lesson in the batch): no section id changed; the only differences are the `titleTex` on the $C_F$ heading and the two moves (`flow-split`, `rich-choice`). Quick problems unchanged: one per lesson, two in injection-ignition.
- Scan of the built text of my six lessons and 36 glossary entries for `_` or `^` outside math, stray markup, em dashes, "Hopper" and doubled words: nothing left.
- Every math span in the six lessons: plain $M$ now appears only as Mach number or as a `{{M}}` placeholder.
- Diff of every file against the snapshot in docs/proofread/reports/p2ed-snap/: only the changes listed here.

## Outside my batch (not touched, except the one glossary entry the coordinator asked for)

- src/widgets/propulsion/mixture-ratio-explorer.tsx: line 77 caption `c^* \propto \sqrt{T_c/M}` and line 85 readout label `M` (molar mass, g/mol). The combustion lesson around it now writes $\mathcal{M}$; the widget should too.
- content/14-capstone/02-starship-architecture.md line 303: "One burns all of the fuel with a little of the oxygen, the other all of the oxygen with a little of the fuel" (see the full-flow section above).
- glossary-prop-2.yaml `fuel-rich` and the autogenous-pressurization entry: already changed to $\mathcal{M}$ by the propulsion-1 editor (seen in the file while I edited the full-flow entry).
- From the first reader: 08-attitude/04 and 08-attitude/06 say "the problem below" of problems that are not `quick`, so not on the page.
