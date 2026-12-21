# propulsion-2: the last look (21 December 2026)

Files: 07-nozzle-flow, 08-nozzle-performance, 09-combustion, 10-engine-cycles, 11-turbopumps-feed, 11b-injection-ignition, glossary-prop-3.yaml, glossary-prop-inj.yaml, and the drawings of those lessons (all under `content/03-propulsion/`). The lessons with a section below were read this way: every page as a picture, desktop and phone, then one variant of every problem worked before looking at its solution. Two lessons and the two glossaries are still to do: see "Where I stopped".

## Where I stopped

Paused on 21 December 2026 at 18:10, between two lessons. Nothing is half made: the four lessons I edited pass `bun run check --lesson <id>` with 0 errors and 0 warnings.

| | State |
|---|---|
| nozzle-flow, nozzle-performance, combustion, engine-cycles | read to the end: every page, the phone pages, both figures and drawings, one variant of every problem worked. Sections below. |
| turbopumps-feed | **not started**, from its first section on. No page opened, no line changed by me. |
| injection-ignition | **not started**, from its first section on. The same. |
| glossary-prop-3.yaml, glossary-prop-inj.yaml | **not read** |
| `bun run check --part propulsion` | not run by me (it is asked for after a glossary change, and I have changed no glossary) |

**Next step.** Open `pages/turbopumps-feed/page-01.png` to `page-13.png` beside `content/03-propulsion/11-turbopumps-feed.md` from line 1 (the reading starts after the frontmatter), and follow `docs/proofread/briefs/9-last-look.md`: pages, then the phone pages, then `bun scripts/content.ts sample turbopumps-feed --n 1`, then a section here. Then the same with `11b-injection-ignition.md` (21 pages), then the two glossaries, which need `bun run check --part propulsion` after a change.

**Worth knowing for the rest.**
- The page pictures were in `<scratch>/pages` (phone: `pages-phone`), and I had put the phone pages of both remaining lessons together, four to a picture, in `<scratch>/last-look/propulsion-2/phone`. Both are temporary folders. If they are gone, new pictures have to be taken first (`docs/proofread/tools/shots.ts`).
- Two things I found in these lessons are likely to come up again in the next two: a number torn from its unit at the end of a line (hold them together by putting both inside `$…$`), and Unicode subscripts such as CO₂ in body text, whose digit stands on the baseline (write `$\text{CO}_2$`; tables, hints and captions use another font and are fine).
- Statements in engine-cycles that turbopumps-feed must agree with: pump efficiency 0.6 to 0.8, hydrogen 71 and methane 422 kg/m³, 400 and 300 bar for the RS-25's pumps, tanks at about 3 bar.

## nozzle-flow

Read to the end. Every number in the text, the table, the two drawings and the figure recomputed; the references to the thrust and compressible-flow lessons checked in those lessons.

**Changed**
- Drawing `nozzle-flow-section.svg` (FIG 4.7.2). It says "arrow lengths in proportion" to a − v, and two of the four were not. In the converging section the arrow stood where the contour gives M ≈ 0.2 and a − v ≈ 1,010 m/s, 87% of the chamber's 1,160, but was half the chamber arrow's length. It keeps its length and now stands at M ≈ 0.5, where a − v is 610 m/s. The first arrow past the throat was 15% short (21 → 25 units; 1,150 m/s there). The other two were right.
- Drawing `nozzle-flow-area-velocity.svg` (FIG 4.7.1). Parcels of equal mass in a steady flow have lengths in proportion to their speed (L = m v/ṁ). In the supersonic duct the lengths went 10 : 18 : 32 while the speed arrows under them went 22 : 32 : 44. The lengths are now 14 : 20 : 28. (The subsonic side already agreed.)
- Think block in "How much a choked throat passes": "some fixed fraction of a speed of sound in the chamber" → "of the speed of sound in the chamber".
- Think block in "Converging, then diverging": `($dv > 0$)` → `$(dv > 0)$`, because on a phone the line broke between the bracket and the formula, "speed up (".

**Left:** nothing.

## nozzle-performance

Read to the end. The worked example, the C_F figures at ε = 1, 16, 165 and 285, the 25 to 35 range at 100 bar and the altitude where p_a = 0.66 bar (3.5 km) recomputed from the ideal model; both drawings and the figure agree with them.

**Changed**
- "Matching the nozzle to the air": "p_e goes down by some dp_e" → "p_e changes by some dp_e, which is negative". The two equations that follow (ρv dv = −dp and ṁ dv = −A_e dp_e) and the product rule in the think block all need dp_e < 0; read literally, the old sentence made it positive and the two terms would not cancel.
- The think block right after it opened by deriving the equation printed two lines above it a second time ("A momentum balance on the small additional slice of nozzle gives … (the drop in pressure pushes the gas faster)"). Now "Use this momentum balance on the slice, ṁ dv_exit = −A_e dp_e, to find dF from …".
- RS-25 in "Why engines have the nozzles they have": "That's further than our rule of thumb allows, since its average exit pressure is well under 0.4 of an atmosphere" → "less than a quarter of an atmosphere". The rule on the page is 25 to 40%, so "well under 0.4" didn't show that it was broken. The model gives 0.21 bar at 200 bar and ε = 69; published figures are about 14 kPa in the middle of the flow and 32 to 39 kPa at the rim (Wikipedia, RS-25), which is what the next sentence explains.
- Worked example: "The published figure, 311 s," broke between 311 and s at the desktop column width; the two are now held together.

**Left:** nothing.

## combustion

Read to the end. Recomputed: the three stoichiometric ratios and the general formula, the oxygen a kilogram of hydrogen or carbon takes, the think block, the table of best mixtures (from the figure's own model: best I_sp at 3.45, 2.80 and 4.84, highest c* at 2.97, 2.42 and 3.44), the 1 to 5% gain and the "percent or so" lost, both tank examples, the bulk densities and every length in the drawing. All right.

**Changed**
- Introduction: "roughly a tenth of the methane … never finds any oxygen to react with, and it leaves the nozzle only partly burned, as hydrogen and carbon monoxide" contradicted itself (the monoxide has oxygen in it). Now "the methane goes short of oxygen by about a tenth, and some of it leaves the nozzle only partly burned, as hydrogen and carbon monoxide".
- "Why engines run fuel-rich", after the figure: a sentence was missing. The text says the best I_sp is where the exhaust is fastest, the exhaust speed and c* both go as √(T_c/ℳ), and then the figure shows the best I_sp well away from the top of the c* curve. Added three sentences: I_sp is c* times C_F, C_F depends on γ, γ rises as the mixture gets richer and C_F falls a little (1.98 at O/F 3.99, 1.92 at 2.97 for methane), so I_sp peaks at a less rich mixture. The next paragraph now says "puts the peak of I_sp".
- "Choosing a propellant": "dissociation holds them all to the same few hundred kelvin" reads as a temperature of a few hundred kelvin. Now "keeps them all within a few hundred kelvin of each other". "What you pay for that is on the ground" → "You pay for that on the ground".
- "Balancing the reaction": "one and a half molecules of oxygen, 48.0 g, for a unit of 14.03 g" (a molecule isn't 32 g) → "one and a half molecules of oxygen for each unit, or 48.0 g for every 14.03 g". "Let's check it against the two cases we've done" → "two of the cases" (three were done).
- Recap: "a much larger share of the volume than of the mass" → "a larger share". For kerosene it's 37% against 30%.
- `rich-gain`, solution: "the richer flame is no hotter, or it's cooler" (in the methane variant it's 3 K hotter) → "it isn't because of a hotter flame".
- Line breaks: "H / 1.008", "O / 16.00" and "32.00 / g" broke in the middle; held together now, also in the two prompts of `stoich-hydrocarbon`.
- CO₂, H₂O, O₂ and H₂ in the reading are now written as math, as CH₂ and O₂ already were in the same sentences. The body font has no Unicode subscript digits (U+2080 to U+2089 are not in the Source Serif files), so the browser borrows a glyph that stands on the baseline and the page showed "CO2" beside a proper O₂.

**Left**
- `stoich-hydrocarbon` puts the fuel's formula in the prompt through a parameter ("(CH₄)"), which has the same baseline digits. I did not touch the `cases`.

## engine-cycles

Read to the end. Recomputed: the sphere's stress and mass, the factor 40, both pump examples (54.8 and 15.5 MW; 34 and 26 MW), 16 times the volume, the 313 s, the scaling of the expander, both drawings. All right.

**Changed**
- "Closing the cycle": the page said that fuel-rich kerosene gas "would foul the turbine", two sections after saying that Merlin and the F-1 run their turbines on exactly that. Now it says why the one is possible and the other isn't: a gas generator burns only a few percent of the propellant and throws the gas away, while a preburner would turn nearly all the kerosene into sooty gas and send it through the turbine and then the main injector (which is what `rich-choice` answers).
- "Expanders and electric motors": "its mass grows with the power times the burn time. That restricts the idea to small engines" doesn't follow. Power times time grows with the propellant, so the battery is the same 3.6% of the propellant at any size (with the numbers of `electric-battery`: 1.5×10⁷/(1,000 × 0.65 × 0.9 × 720,000)). The reason is on the other side: small turbines are inefficient, so there the battery has less to beat. Now "So far that has kept the idea to small engines, where a turbine would be tiny and inefficient and the battery has less to beat."
- `electric-battery`, solution: for the Rutherford "it's affordable" → "it's only tens of kilograms" (8 kg/s for 150 s gives 44 kg).
- Think block on the expander: the LE-9's bleed cycle "dumps part of its turbine gas" → "dumps its turbine gas". In a bleed cycle part of the heated hydrogen drives the turbine, and all of that part is vented (Wikipedia, Expander cycle). "100 to 200 kN, which is the size of the RL10 family" → "the size of the RL10 and of Ariane 6's Vinci" (about 110 and 180 kN).
- "Pumps or pressure?": "the pump has the same mass whether the stage holds 10 metric tons of propellant or 1,000" is true only for the same engine, and a 1,000 t stage doesn't fly on the engine of a 10 t stage. Now "a pump's mass depends on how fast the propellant flows, not on how much of it the tanks hold".
- Tank wall, text and drawing (FIG 4.10.1): "the sideways parts cancel, leaving p · πR² to the right". On the drawing the part that is left is the sideways one. The drawing now says "the up and down parts cancel", and the text "the parts of those pushes that run along the cut".
- "Go back to the gas generator's complaint" → "Go back to our complaint about the gas generator".
- Phone: "pascals (" was left at the end of a line in `pump-power` (the same bracket in `tank-mass`), and "465 / s" broke. Held together.

**Left:** nothing.

## Changes wanted in files that are not mine

- `content/03-propulsion/glossary-prop-2.yaml`, entry `expander-cycle` (line 130): `Variants called "expander bleed" cycles dump part of the turbine gas in order to reach larger sizes.` → `Variants called "expander bleed" cycles dump the turbine gas in order to reach larger sizes.` (as in engine-cycles above)
- `content/06-thermal/05-cryogenics.md`, line 396: `for LOX, methane and LH₂.` → `for LOX, methane and liquid hydrogen.`, and line 383: `must hold LH₂ in orbit` → `must hold liquid hydrogen in orbit`. Only the look of the subscript in the body font; I have not read that lesson.
