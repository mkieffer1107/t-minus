# structures-1: editor's pass

Files: content/05-structures/01-stress-strain.md, 02-beams-bending.md, 03-pressure-vessels.md, 04-buckling.md, 05-materials.md, glossary-struct-1.yaml. Line numbers are those of the files as they stand after this pass.

Summary: 13 open items. Settled by a fix, 7: `stiffness-symbolic` moved (stress-strain); "next lessons" (beams-bending L354, L437); the sphere sentence (pressure-vessels L241); the pressure-relief arithmetic 92/68 → 93/69 (buckling L375); what "pressure stabilization" names (buckling L365, L377, now agreeing with the glossary and SP-8007); "The table" → "The first table" (materials L168); "the other three grounds" (materials L269). Settled by leaving the text, with the reason given below, 6: "drinks can"/"the other way round", "well above 10", the two k's in buckling, "kN m/kg" against "kN·m/kg", the colleague's "about half", the copv/meop links (none left). One more fix of my own: the undefined $k$ in the `specific-strength` glossary entry (L148). All 35 problems checked against their sections; one moved. All five lessons and the part pass `bun run check` with 0 errors, 0 warnings.

## stress-strain

Open items
- `stiffness-symbolic` (first reader: arguable between sections 1 and 2). Decided: it belongs in "Stress and strain". Its prompt calls `E` "Young's modulus", a name that section introduces; its solution starts from Hooke's law $\sigma = E\varepsilon$ with $\sigma = F/A$, $\varepsilon = \Delta L/L$, which is that section's own derivation run backward; and that section shows $k = EA/L$ in its first sentence and $\Delta L = FL/(AE)$ in its key block. "A solid is a very stiff spring" has the formula too, but only from the scaling argument, with $E$ not yet named. "How much a real bar stretches", where it sat, has neither $k$ nor the formula.

Problems moved
- `stiffness-symbolic`: from "How much a real bar stretches" to the end of "Stress and strain" (after `axial-stress`, now L113–L128). Block unchanged (the diff's added and removed lines are identical). `sample` now reports section "stress-and-strain".

Placement of the others: `axial-stress` (Stress and strain), `rod-stretch` (How much a real bar stretches), `governing-margin` (Factors of safety and margins), `design-factor-reasoning` (Why 1.4 is enough), `parallel-load-share` (Strength and stiffness together): each in the section that teaches it.

Other checks: no prose points at a problem; no symbol with a subscript outside math in objectives, tables, rubric; both two-prompt problems read right under either prompt; no parameter can go negative.

Fixed: nothing else.
`bun run check --lesson stress-strain`: 0 errors, 0 warnings.

## beams-bending

Open items
- L354 "local buckling … is the subject of the [next lessons](lesson:buckling)" and the `fatter-or-thicker` rubric "(next lessons)". Decided: wrong enough to fix. The next lesson is pressure-vessels, which treats local buckling only by sending the reader on ("Buckling is the subject of the next lesson", pressure-vessels L159); buckling is two lessons on. Now "the subject of the [buckling lesson](lesson:buckling)" and rubric "(the buckling lesson)", which is how this problem's own solution already says it (L443).

Problems moved: none. `cantilever-moment` (Cutting a beam), `ss-moment` (The standard cases), `rect-stress`, `tube-moment-of-area`, `tube-stress` (Shapes), `tip-deflection`, `wind-base-stress` (Deflection and a rocket in the wind) are each where their skill is taught. `fatter-or-thicker` stays in "Deflection and a rocket in the wind": that section states the point it tests ("For a tube $I \propto r^3 t$, so making a tube only a little wider makes it a lot stiffer", L325) and its catch (local buckling, L354); "Shapes" derives $I = \pi r^3 t$, so the choice is not clear and the brief says leave it.

Checked and right: the wind example after the first reader's 2.57 MN·m fix (1050 × 70²/2 = 2.5725e6; 2.57e6/(π × 1.83² × 0.0047) = 51.97 MPa; δ = 0.458 m); ruler ratios 277.8 and 16.7; 1830/4.7 = 389. Both two-prompt problems read right under either prompt. Objective "Compute bending stress with σ = My/I" has no subscript, so it prints correctly.

`bun run check --lesson beams-bending`: 0 errors, 0 warnings.

## pressure-vessels

Open items
- The first reader's rewrite of L241 (why a sphere saves only a quarter). Their correction of the physics is right (the old "a sphere needs more radius, and so more area, to hold the same volume" was false: at 400 m³ the sphere has 263 m² of wall against the r = 1.83 m cylinder's 437 m²). But the new sentence opened with "a sphere has more wall for the volume it holds", which a physicist reads as "a sphere has more area per volume", the opposite of the isoperimetric fact; it is true only radius for radius, which the clause after the colon said last. Now: "That's because, at the same radius, a sphere has more wall for the volume it holds: its area $4\pi r^2$ is $3V/r$, where a cylinder's is $2\pi r L = 2V/r$." Checked: wall mass ratio (3/r × r/2)/(2/r × r) = 3/4, and both masses are independent of r, so comparing at one radius is legitimate.
- "drinks can" (L31, twice) and "the other way round" (L132; beams L216 "that way round"). Left. "The other way round" is the course's idiom (used in about fifteen lessons, mechanics to electronics). "Drinks can" is British usage, not spelling; the course already has both forms ("soda can" in rocket-equation L188, "drinks can" in turbopumps-feed L242 and in buckling L30, L257), so changing only this batch would not make the book consistent. An owner's call: four places in three files.
- `wall-thickness` solution "fine as long as that's well above 10" against the body's "above about 10". Left: not a contradiction, and over the problem's whole parameter range r/t = 10σ_allow/p never drops below 42 (304L at 40 bar), so the sentence is true for every variant.

Problems moved: none. `hoop-stress` (quick) stays at the end of "The cut across, and the sphere": $\sigma_h = pr/t$ is derived in "Cutting the cylinder", but the section it sits in has the key block that states it alongside the axial stress its solution also gives, and the thin-wall condition its prompt invokes; not clearly misplaced. `wall-thickness`, `burst-pressure` (Sizing a wall), `tank-mass-expr`, `sphere-tank-mass` (Tank mass…, moved there by the first reader; confirmed), `pressure-fed-penalty`, `pressure-fed-dv-loss` (Why pump-fed tanks are light): right.

Checked: the first reader's `pressure-fed-penalty` solution and rubric now read right under both prompts; [[meop|MEOP]] and [[copv|COPV]] print once each.

`bun run check --lesson pressure-vessels`: 0 errors, 0 warnings.

## buckling

Open items
- L375, the pressure-relief arithmetic. The first reader thought the three integers could not all be rounded correctly and still subtract. They can, if each is rounded from the figures the sentence itself shows: 5/0.054 = 92.59 → 93 (the text said 92), 3.7/0.054 = 68.52 → 69 (the text said 68), and 93 − 69 = 24, which also matches the unrounded result (5 MN and 3.682 MN over 0.054042 m² give 92.52 − 68.14 = 24.38). Now "5/0.054 = 93 MPa", "3.7/0.054 = 69 MPa", "93 − 69 = 24 MPa"; the 24 and the conclusion are unchanged. A reader checking either division on a calculator now gets what the page says.
- `pressure-stabilization`: the lesson said "The second effect is called [[pressure-stabilization]]" (only the rise in γ), while the glossary entry, the lesson's own objective ("Explain how internal pressure stabilizes a thin shell"), its sentence "pressure must stabilize a shell somehow. It does it in two ways", the think block of "Stiffening a shell" and the recap all give the name, or the verb, to both effects. Evidence for the broad sense: NASA SP-8007 (Rev. 2, 2020) §4.1.1.5.4 says "The internal pressure increases the buckling load of the cylinder in the following ways" and lists both the pπr² load and the reduced effect of imperfections, and its definitions list internal pressure as a "stabilizing load". So the lesson was the outlier. L365 now: "It does it in two ways, of quite different kinds, and together they're called [[pressure-stabilization]]." L377 now opens "The second effect is the one known from experiment." (echoing L365's "The other is known from experiment"). Glossary entry unchanged.
- The letter k: column wavenumber ($k^2 = P/EI$, $\tan kL = kL$; L55–L84) and spring-bed stiffness ($k = Et/r^2$; L213–L244). Left. The two never share a section, equation or sentence; each is defined where it first appears; both are standard letters for these quantities in the texts the reader will meet next (Timoshenko and Gere write $k^2 = P/EI$ for the column; $k$ is the usual letter for a Winkler foundation's modulus). Renaming either means rewriting about a dozen formulas inside a derivation, for a confusion I cannot point to in the text. (The materials lesson's $k = 0.6\gamma$ is its own, defined at L121 and used only there.)

Problems moved: none. `euler-load` (quick), `euler-symbolic`, `buckle-or-crush` (How the ends are held: all need $K$ or the buckle-or-crush comparison, both taught there), `shell-buckling-stress`, `thickness-for-buckling` (Imperfections and the knockdown factor; the latter moved there by the first reader, confirmed), `pressure-net-stress` (quick, Why pressure helps), `why-strong-alloy-fails` (Stiffening a shell: its second half, the design changes that work, is taught only there).

Checked: the first reader's fixes (35.36 and 56.6; 0.00257 and 117 MPa; the N-to-kN step in the strut example and in `buckle-or-crush`; the four "last lesson" references; the `why-strong-alloy-fails` solution under both prompts). Also 3.682 MN = weight of 375 t ("about 380"), wrinkle wavelength 3.46√(rt) = 0.32 m, t_b = 9.03 mm against t_y = 0.99 mm.

`bun run check --lesson buckling`: 0 errors, 0 warnings.

## materials

Open items
- L168 "The table describes a workshop at 20 °C": the nearest table by then is the $\rho/\sqrt{E}$ one, which has no strengths. Now "The first table describes…", the lesson's own name for the property table (L147 "in the first table", and the first reader's `specific-strength` solution).
- "It has four parts" (L218: cold, heat, money, ease of building) against "the other three grounds: temperature, cost and ease of building" (L269). Two counts of one list on the same page; L269 now "Its case rests on the other grounds: temperature, cost and ease of building." The list itself is unchanged and still lumps cold and heat as "temperature", which is what it means.
- Units "kN m/kg", "MN m/kg" (prose, table headers, recap, solutions) against "kN·m/kg", "MN·m/kg" (prompts, `unit:` fields, glossary, widget). Left. Both are correct SI (a space or a half-high dot); the course itself mixes them (the space form is also in vehicle-loads, vibrations-modes and mechanisms, outside this batch); unifying the eleven places here is style, not correctness.
- `why-steel`, first prompt: the colleague's "about half the specific strength" against 122/204 = 0.60 for cold-rolled 301. Left: it is a colleague's rough claim inside a prompt that asks the learner to argue against it, and 0.6 is "about half" at that level of precision.

Problems moved: none in this pass. `why-steel` (moved by the first reader to "Why Starship is made of stainless steel") confirmed by `sample`. `specific-strength` (quick), `specific-stiffness` (Strength and stiffness per kilogram), `buckling-skin-mass` (A shell that buckles), `cryo-thickness` (How temperature changes the ranking), `skin-mass-area`, `breakeven-steel` (A tank skin in numbers): right.

Checked: both two-prompt problems read right under either prompt; the recap's capitalized links; table cell `[COPVs](term:copv)`.

Not changed, for the owner (frontmatter, outside what may be edited): the lesson's only prereq is pressure-vessels, but it leans on the buckling lesson throughout ("A shell that buckles", `buckling-skin-mass`); the formula is restated where used, so nothing is missing on the page.

`bun run check --lesson materials`: 0 errors, 0 warnings.

## glossary-struct-1.yaml

- `pressure-stabilization` (open item): settled in the lesson, not the glossary (see buckling). The entry's two-effect definition is the one SP-8007 supports and now matches the lesson.
- L148, `specific-strength` long: "$m = k\,pV\rho/\sigma$" left $k$ undefined, and in the materials lesson, which links this term, $k$ means $0.6\gamma$. Now "…with $k = 2$ for a cylinder and $\tfrac32$ for a sphere, so a higher…", the values of the pressure-vessels key block.
- `copv` and `meop` bare links: none left anywhere in the course (grep), after the first reader's three fixes.
- `aka: [σ_y]` and `aka: [ultimate tensile strength, UTS, σ_u]` print with the underscore ("also: σ_y" in the hover card and on the Glossary page). Left: `aka` is printed as plain text (`entry.aka.join(", ")` in src/app/content/Term.tsx L138 and src/app/pages/Glossary.tsx L131), so `$…$` would print dollar signs, and the same "x_y" form is used in about thirty `aka` lists across the course (v_e, I_sp, p_c, f_0…). The fix belongs in src (render `aka` as inline math), which is outside this batch.

`bun run check --part structures`: 0 errors, 0 warnings.

## Outside this batch (not touched)

- The first reader's list of bare `[[term]]` links that open a sentence or table cell and so print in lower case. Rechecked: still present in mechanics/01-units-estimation.md (`[[pound-force]]`, table cell), math/01-approximations.md (`[[linearization]]`), propulsion/11-turbopumps-feed.md (`[[combustion-instability]]`), structures/09-mechanisms.md (`[[hot-staging]]`), control/04-pid-control.md (`[[derivative-action]]`, `[[integral-action]]`), systems/03-orbital-data-centers.md (`[[radiation-tolerant-computing]]`); the capstone/05-mars-mission.md case no longer matches.
- "drinks can" also in propulsion/11-turbopumps-feed.md L242; "soda can" in propulsion/02-rocket-equation.md L188 (see pressure-vessels).
- src: `aka` lists print as plain text (see the glossary section).
