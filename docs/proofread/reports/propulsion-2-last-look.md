# propulsion-2: the last look (21 December 2026)

Files: 07-nozzle-flow, 08-nozzle-performance, 09-combustion, 10-engine-cycles, 11-turbopumps-feed, 11b-injection-ignition, glossary-prop-3.yaml, glossary-prop-inj.yaml, and the drawings of those lessons (all under `content/03-propulsion/`). The lessons were read this way: every page as a picture, desktop and phone, then one variant of every problem worked before looking at its solution. Two readers did the batch: the first read the first four lessons, the second the last two and the glossaries.

**The batch is finished** (21 December 2026): all six lessons and both glossaries have a section below.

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

## turbopumps-feed

Read to the end. Recomputed: the table of the affinity laws; the heads and tip speeds (oxygen 2,680 m and 230 m/s; hydrogen 57,000 m, 1,060 m/s in one stage and 610 in three); the NPSH example (1.46 bar from the column, 3.16 bar of margin, 28 m); what the figures read out (18.2 MW, +8.8 m, 3.01 bar); the step from orifice flow to δṁ/ṁ; the 1,400 Hz mode; the water hammer. One variant of all eight problems worked, all agree. Phone pages: nothing cut off.

**Changed**
- "That's true of nearly every rocket propellant, because they're stored at or near their boiling points" → "That's true of all the cryogenic propellants, because …", with a link to the glossary. Kerosene and the hydrazines are stored far below theirs.
- "Combustion instability is that loop growing without limit" → "is a loop like that one growing without limit". "That loop" runs through the feed system, and the next lines describe a kind of instability that doesn't involve the feed system at all.
- Drawing `turbopumps-feed-npsh.svg` (FIG 4.11.1). In the stack of pressures the liquid column was twice as tall as the ullage pressure, while the example under it has 1.46 bar against 3 and says that most of the inlet pressure was the ullage gas. Redrawn in the example's proportions. The label p_ull also touched the dashed line of the vapor pressure, and the heading floated far above its stack; both moved.
- Drawing `turbopumps-feed-injector.svg` (FIG 4.11.3): the leader of "post" started on the letter t. It starts beside the word now.
- "The figure below is a turbopump of this kind cut open" followed a sentence on separate boost pumps, so "this kind" pointed at the wrong thing → "a turbopump with an inducer at its inlet, cut open".
- The RS-25 in the present tense, as in the rest of the lesson: "turned … absorbed … it fitted into a space" → "turns … absorbs … it fits into a space"; "The RS-25 used coaxial elements" → "uses".
- `min-ullage`, solution: "The short column of liquid helps a little" → "helps". In one variant it gives 1.18 bar of the 2.01 needed.

**Left**
- The third objective says "managing ullage", which the lesson covers only as tank pressure. Earlier readers left it, and so do I.
- 1.84 in the text and 1.841 in a solution. Both are right.

## injection-ignition

Read to the end. Recomputed: the stay times (1.5 and 0.83 ms) and the sizing example down to the 0.44 kg of gas; the jet speeds and the unlike doublet (14.6°); the Weber numbers and drop sizes (14 and 125 µm); the whole derivation of the d² law, with and without the outflow of vapor; the lifetimes in the drawing; 97% and the core's mixture ratio of 4.0; the average ½PQ cos ωτ; 1,640 and 1,260 Hz; the hard start (2.0). The numbers it takes from the combustion and engine-cooling lessons are the ones printed there. One variant of all eight problems worked, all agree. Phone pages: nothing cut off, every wide formula breaks at an equals sign or fits.

**Changed**
- Recap: "Baffles, acoustic cavities, a stiff injector and bomb tests deal with it", about the acoustic modes. The section gives the stiff injector as the cure for chugging, names changes to the injector as the third tool against the acoustic modes, and uses bomb tests to prove a cure. Now "Baffles, acoustic cavities and changes to the injector cure it, and bomb tests prove the cure."
- "How long a drop lasts": "the temperature falls from T_∞ to T_s over a distance of about its own radius" used two symbols that hadn't been defined → "changes by ΔT within a distance of …". T_s is now named where the derivation first needs it ("from the surface temperature T_s").
- "Lighting it": Δp appeared first inside its own formula ("it makes a pressure", then Δp/p_c ≈ …) → "it makes a pressure Δp whose ratio to the design pressure is". And no sentence pointed to the drawing of the two starts; one does now: "The drawing after the example sets one beside a clean start."
- Drawing `injection-ignition-elements.svg` (FIG 4.12.1), pintle: two thin orange lines hung above the plate, joined to nothing, one of them from the blue word "oxidizer" like a leader. Removed; the fuel sheet itself now starts above the plate, and "oxidizer" stands over its post.
- "The gas comes in through c*/(RT_c)" read as gas entering the chamber → "The kind of gas comes in through".
- "Both are kinds of coaxial injector" came right after the RD-170 and RD-180 → "Shear and swirl elements are both kinds of".
- "atomization … it's the injector's first job" (the turbopump lesson lists metering first) → "it's the first of the four things that have to happen in the chamber", the words of the introduction.
- The acoustic cavity: "tuned like a bottle that hums when you blow across it to the frequency of the troublesome mode" had to be read twice. Now two sentences.
- "one power of d is left on the left" → "stays on the left". "so the engine needs no igniter and has nothing to fail" → "so there's no igniter to fail".
- "boostback" isn't explained in any lesson before this one: linked to its glossary entry.
- `chamber-length`, solution: "The chamber is about 3.02 times the area of the throat" → "The chamber's cross-section is about …". `film-core-ratio`, solution: "toward the point where no fuel is left over" → "…, or past it" (in the methane variants a film of 10% or more takes the core past 3.99).

**Left**
- On a phone two ranges in the L* table wrap ("0.75 to / 1.0"). Holding them together only moves the wrap into the first column.

## glossary-prop-3 and glossary-prop-inj

All 36 entries read against the lessons they belong to. The numbers agree with the lessons, and every law comes out as printed. `bun run check --part propulsion`: 0 errors, 0 warnings.

**Changed**
- `d-squared-law`: "its lifetime is d₀²/K, the square of its starting size" says that a time is a size squared → "a drop that starts at diameter d₀ lasts for d₀²/K, and one twice as big lasts four times as long". Its longer text now says what k, ΔT, ρ_l and c_p are.
- `torch-igniter`: "fed a little of each propellant … It needs only electricity" → "only electricity and a little propellant", as in the lesson.
- Symbols that nothing in the entry explained, each given a few words: ρ_p, A_b and r in `solid-rocket-motor` and `burn-rate-law`, P and η in `power-limited-propulsion`, Γ in `stay-time`, the angles α in `impinging-injector`.
- `grain-geometry`: "an inhibited tube" and "BATES segments" are explained in the solid-motor lesson only → "a tube whose ends are coated so that they don't burn", "a stack of short tubes that also burn on their ends (a BATES grain)". `hybrid-rocket`: says what a regression rate is. `motor-classification`: "before the ejection charge" → "before the ejection charge fires and pushes out the parachute".

**Left:** nothing.

## Changes wanted in files that are not mine

- `src/app/content/typeset.tsx`, in `typeset()`: `const s = text.replace(NUMBER_UNIT, "$1\u00A0");` → `const s = text.replace(NUMBER_UNIT, "$1\u00A0").replace(/\b([A-Z]{1,4}\d?-)(?=[A-Z0-9])/g, "$1\u2060");`. Names break at their hyphen at the end of a line: "RS- / 25" three times on the phone pages of turbopumps-feed, "TEA- / TEB" in injection-ignition. A word joiner (U+2060) after the hyphen stops that. I tried it in the site's body font at 240 column widths: "RS-25" split at 52 of them without it and at none with it, and the name looks the same and is as wide. It would hold together F-1, RD-180, RP-1, TEA-TEB, MPU-6050, C6-5 and N-MOSFET, and leave "full-flow", "Stage-1" and "10-20" alone. I have not run it in the site itself.

Asked for by the first reader and no longer needed: the `expander-cycle` entry in `glossary-prop-2.yaml` has been changed, and the site now sets the subscript of LH₂ properly by itself, so `06-thermal/05-cryogenics.md` can stay as it is.
