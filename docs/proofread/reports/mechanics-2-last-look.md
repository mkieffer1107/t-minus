# Last look: batch mechanics-2

Five lessons read as finished pages, desktop and phone, with every drawing and figure in its larger picture. Then one variant of every problem, worked before its solution was opened (37 problems, all answers right). Then the glossary file. Each line below: what it said → what it says now, and why.

## rotational-dynamics

Read: all.

Changed:
- Drawing `rotational-dynamics-yoyo-despin.svg` (**wrong physics**): the spacecraft turns counterclockwise, but the cables left the rim ahead of the spin. A cable pulling that way pulls the rim forward and can't slow it. I ran the lesson's own numbers (I = 430 kg·m², R = 1 m, 3 kg, 12 m, 36 rpm) both ways: with the cables trailing the spin the hub stops when they are fully out, as the text says; with the cables as drawn it goes on turning at 36 rpm. Frames 2 to 4 redrawn with trailing cables, and the weights' velocity arrows, the spin arrow of frame 2 and the labels v and ℓ moved to match. The caption and the description needed no change.
- "Then the cables are **cut**, and the spin leaves with the weights" → "are **let go**". The drawing and the next paragraph say let go and released.
- "So when **the probe** deploys its booms" → "So when **a spinning spacecraft** deploys its booms". No probe had been mentioned at that point.
- The formula "τ = r × F with magnitude τ = F d⊥" and the key formula "τ = F ℓ δ (δ in radians)" lost their last character at the edge of a phone. Less space between the parts; both fit.

Left:
- `gimbal-torque.svg`: "sin" is italic in one label, and "gimbal pivot" has no leader line. Clear all the same.
- Four display formulas and the longer problem solutions scroll sideways on a phone. Each is cut in the middle of a line, so it shows that there is more.

## oscillations

Read: all.

Changed:
- Recap: "slosh frequencies **scale with** the effective gravity" → "**go as the square root of** the effective gravity". The text derives √n; the recap said the wrong power.
- Drawing `oscillations-pogo-loop.svg`: the words in the middle, "a loop that closes at the frequencies where it oscillates", say nothing → "strong only where structure and feed line resonate together", which is what the paragraph under it explains.
- Drawing `oscillations-slosh-pendulum.svg`: "ullage gas" → "gas". Ullage is explained one lesson later.
- The first formula of the section on simple harmonic motion lost √(k/m) at the edge of a phone. Less space around the arrow; it fits.

Left:
- The phase is $\phi$ here and in the glossary, $\varphi$ in the mathematics part. Each is defined where it is used.
- The natural-frequency key box and three derivation lines scroll on a phone, visibly.

## fluids

Read: all.

Changed:
- "That's **the** Bernoulli's equation" → "That's Bernoulli's equation" (the glossary link prints the possessive).
- *Ullage* was used in a drawing, a key box, an example and two problems without ever being explained. The key box said "from an ullage gas or the atmosphere" → "from the atmosphere, or from the gas in the space above the liquid, which is called the [[ullage]]".
- The injector's pressure drop, "15–25% of the chamber pressure" (think block and the solution of `injector-sizing`) → "15–20%". Turbopumps-feed (twice), throttling-gimbaling and two glossary entries all give 15 to 20%.
- "Real pipe flow loses **total pressure** to friction, roughly in proportion to ρv²L/d" → "loses pressure to friction, … for a pipe of length L and diameter d". Total pressure isn't explained until Propulsion, and L and d weren't explained at all.
- "√(2 × 6 × 10⁶/1141)" → "1,141": missed by the comma pass.
- Drawing `fluids-streamtube.svg`: z1 and z2 were set on the line, with the other labels of the same drawing (v₁, p₁, A₁) properly subscripted. Now z₁ and z₂.
- Three formulas (the work–energy balance, the draining tank, and the solution of `drain-speed`) ran 11 to 26 pixels past the edge of a phone. Less space in them; they fit.

Checked and left: 1.7, 5.04 and 8.0 bar; 340 and 243 kg/s; 6.8 m/s; 103 m/s; the two slugs in the drawing do have equal volumes if the pipe is round (100² × 30 against 60² × 83). The key formulas for continuity and Bernoulli scroll on a phone, visibly.

## thermo-gases

Read: all.

Changed:
- Drawing `thermo-gases-piston-first-law.svg`: the wall was drawn 12 units outside the gas, so the gas and the piston floated in the cylinder with a white gap at each side, and the piston sealed nothing. The wall now touches both, with the hatching outside it, as in the piston drawing of the next lesson. The two leader lines now reach the piston and the swept volume.
- "R_u … is the universal gas constant. **It** holds well for a gas at moderate pressure" → "**The law** holds well". "It" was the gas constant.
- `why-light-gas`, solution: "exhausts about … 1.35 **times faster**" → "1.35 **times as fast**". The ratio of the speeds is 1.35.
- Opening table: "Chamber temperature" → "Chamber" (the cells say 3,500 K). On a phone the wide heading pushed the exhaust speeds, the point of the table, off the edge in the middle of the number.
- "work done pushing one kilogram in = p × 1/ρ = p/ρ" → "work to push it in = …" and a thin space out of h = c_pT: on a phone the first was cut before its result, the second through its last letter.

Checked and left: all eight gas constants, 4.8 kg of helium and the 15% at 300 bar (the second virial coefficient gives 14%), 5,193 J/(kg·K) and the factor of five, 7.9 MJ/kg and 4 km/s.

## thermo-processes

Read: all.

Changed:
- Key box "Isentropic relations": three relations on one line. On a phone the first two filled the box exactly, and the third, T/T₀ = (p/p₀)^((γ−1)/γ), the one the lesson says "we'll use most", was off the edge with nothing to show it was there. It now stands on a line of its own.

Checked and left:
- Every step from du = −p dv to the exhaust formula; the three cylinders (10, 3.8, 1.4 bar; 300, 227, 172 K); the interactive figure at its opening settings (1.39, 1.06, 0.574, 0.144); the bars of the nozzle drawing (0.72 and 7.22, 4.25 and 3.68 MJ/kg) and their heights; 119 K; 65%; 1,625 K, 2,920 m/s and 54%.
- "about 3.0 km/s for the RD-180" at sea level: 311 s, the figure in the specific-impulse lesson, gives 3.05.
- "A reversible adiabatic expansion is exactly one in which the entropy stays the same": true in that direction. A gas that loses heat and has friction can also keep its entropy. Too fine a point for this place.

## glossary-mechanics-b.yaml

Read: every entry, numbers recomputed.

Changed:
- `angular-momentum`: "when the cables are cut" → "let go", as in the lesson.

I also held the 26 entries of `glossary-mech-2.yaml` that belong to oscillations, fluids and the two thermodynamics lessons against those lessons. They agree. (`hydrostatic-pressure` says "load factor" where the lesson says "g-load"; the glossary gives the one as another name for the other.)

## Not my files

Nothing is needed in another lesson. For the app, as control-2 and structures-2 have already said: on a phone a line can end on the opening parenthesis of a formula. I saw it in the quick check of fluids ("liquid methane (" / "ρ = 422 kg/m³)") and in the think block of thermo-gases ("a kilogram of air (" / "28.96/4.003 ≈ 7.2)").

## Checks

`bun run check` for each of the five lessons and for the part: 0 errors, 0 warnings. `arith.ts` on the three problems I touched: only unit conversions flagged. The five changed drawings were drawn again and looked at.
