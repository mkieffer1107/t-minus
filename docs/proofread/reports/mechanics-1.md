# Proofread report: batch mechanics-1

## units-estimation
Read: all (frontmatter, prose, both figures' captions/alt and SVG labels, all 7 problems sampled and re-worked).
Fixed:
- line 309 (problem `sig-figs-burn`, solution): said "The inputs have three significant figures each"; the propellant load 107.5 t has four. Now "The thrust and the specific impulse have three significant figures each (the propellant load has four, which doesn't help), so the answer deserves three". (Correctness; the conclusion, 374 s, is unchanged.)
Left for the editor:
- line 243: 7.7e6 / 2.8e3 = 2.75e3, printed as "≈ 2.7×10³ kg/s" (and "about 2.7 t" / "300 kg/s for each of the nine engines" after it, and "about 2.7 t/s" on line 294). 2.75 rounds either way and the real figure is 2.75 t/s, so I left it; an editor who wants strict rounding would have to change four places.
- line 257: "We used one rough density and rounded π": π is not visibly rounded in the working (π(3.66/2)² ≈ 10.5 is the area rounded). Harmless, left.

## vectors-kinematics
Read: all (prose, both drawings, the `projectile-coast` widget source to confirm "blue arrow" and "dashed line", all 7 problems sampled; coast-range and falling-orbit recomputed).
Fixed:
- line 94 (example statement): said "$a = F/m - g \approx 13.9 - 9.8 \approx 4.05$", but 13.9 − 9.8 is 4.1. Now "13.86 − 9.81 ≈ 4.05", the same figures the next lesson uses for the same step (7,607/549 = 13.856; 13.856 − 9.807 = 4.05). (Consistency.)
Left for the editor:
- line 174: "The small difference comes from the extra height of a real orbit and from the approximations we made here." √(gR) is in fact the exact circular speed at the surface (7.905 vs √(μ/R) = 7.910 km/s), so all of the difference from 7.67–7.8 km/s is the height. The hedge is harmless; left.
- problem `falling-orbit`, solution: the chain "√(g × R×10³) = 7.91 km/s" silently converts m/s to km/s (the square root is 7,906 m/s). Also the Earth case reads "from the surface of Earth ..., above any atmosphere". Both readable; left.

## newtons-laws
Read: all (prose, both drawings, `free-body-rocket` widget controls checked against the text, all 8 problems sampled).
Fixed:
- line 80: said "The [staging lesson](lesson:staging) weighs one against the other" (liftoff thrust-to-weight against structure and acceleration). The staging lesson never discusses thrust-to-weight or acceleration (no occurrence of either); the trade is in `delta-v-budgets` ("If thrust is the cure, why not fit enough engines for ψ = 5 ... Launch vehicles settle on ... about 1.2 to 1.5"). Now "The same [Δv budgets lesson](lesson:delta-v-budgets) weighs one against the other" ("same" because the paragraph two above already points there). (Reference.)
Left for the editor:
- problem `weightless-iss` (g-load / proper acceleration) sits in the section "Along the path and across it", so a learner who misses it is sent back to the tilted-path section instead of "Weight, mass and what we feel". Moving a problem is a reorganisation, so I left it.
- line 40: the text says the cut-free drawing puts in a force "for each thing it touched" (pad, clamps, exhaust), but the pad gets no arrow (rightly: with thrust above weight the pad carries nothing, the clamps do). One clause would close the gap; not an error, left.

## momentum-impulse
Read: all (prose, both drawings, the `discrete-rocket` widget source to confirm the sled, the yellow pieces, the dashed limit line and its default numbers 100 kg / 300 kg / 4 pieces / 10 m/s; all 7 problems sampled; the thrust-curve areas, the separation example and the four-throws table recomputed).
Fixed: nothing
Left for the editor:
- The stage-separation example takes "second stage with its payload (about 126.5 t)" (111.5 t + a 15 t payload) and a 28 t first stage, 154.5 t in all, while `newtons-laws` says "about 138 t of vehicle" just before MECO (549 − 411). Both are flagged as round figures and neither is wrong on its own; a reader who compares them will see 138 t against 154.5 t. No change made.
- problem `push-on-exhaust` sits in "The center of mass" although the idea is taught in the opening and in "Conservation of momentum"; defensible (the think block of that section restates it), left.

## work-energy
Read: all (prose, both drawings and their labels, all 7 problems sampled; the opening 33 MJ/kg, the capsule example, the Raptor jet power, the η algebra and the mass-ratio paragraph recomputed).
Fixed: nothing
Left for the editor:
- Two problems sit in the wrong section, so a miss sends the learner back to the wrong page: `propulsive-efficiency` is placed after the recap and so belongs to "Energy per kilogram: why the mass ratio is large", but it is taught in "Matching the vehicle to its exhaust"; `kinetic-per-kg` is in "Potential energy, conservative forces and the energy ledger", but ½mv² is taught in the section before it. Moving them is a reorganisation, so I left them.
- line 83: 140 GJ / 4.184 GJ per ton is 33.5 (33.6 from the unrounded 140.6 GJ), printed as "about 33 metric tons of TNT". Within "about"; left.

## circular-motion
Read: all (prose, both drawings and their labels, all 8 problems sampled; the opening 465 m/s, the site table, the surface-orbit think block, the Coriolis numbers and the 20 g centrifuge recomputed).
Fixed:
- lines 173, 234, 301 (twice), 307: "eastwards" (3) and "westwards" (2) changed to "eastward" / "westward". The rest of this lesson and the rest of the book use the American forms (44 "eastward" and 20 "westward" against these five). (Language.)
Left for the editor:
- Two problems after the recap fall into the last section, "Spin as an engineering tool", but teach the section before it, "Centrifugal and Coriolis on the Earth": `centrifugal-at-pad` and `launch-east-explain`. A miss sends the learner to the wrong page. Not moved.
- Latitude is $\varphi$ here and $\phi$ in `vectors-kinematics` (same quantity, the two glyphs print differently), and the Earth's rotation rate is $\Omega$ here but $\omega$ in `vectors-kinematics` and `newtons-laws`. This lesson says why it switches to $\Omega$, so I left all three alone.
- `rotation-bonus`, `ground-speed-needed` and `launch-east-explain` have a rocket "launch due east from Vandenberg". The arithmetic is right, but Vandenberg cannot launch east (it flies south over the ocean); a reader who knows that may stumble. A site swap would change problem data, so left.

## gravitation
Read: all (prose, both drawings and their labels, the `gravity-well-energy` widget's caption and controls, all 9 problems sampled; the Moon test, all three tables, the sounding-rocket example, the 2.9 km/s departure and the 53% in the aside recomputed).
Fixed:
- line 546 (problem `escape-is-not-a-barrier`, solution): the problem has two alternative prompts and only the second mentions Apollo, but the shared solution said "The Apollo case makes a second point. At about 10.8 km/s the spacecraft was slightly below the local escape speed", which points at nothing when the first prompt is drawn. Now "Apollo makes a second point. Its spacecraft left low Earth orbit for the Moon at about 10.8 km/s, slightly *below* the local escape speed", which reads correctly under either prompt. (Reference.)
Left for the editor:
- table at line 329–332: −58.9 + 29.4 is printed as −29.4. Each entry is correctly rounded (−58.87, +29.43, −29.43), so the row does not add up to the last digit as displayed. Left.
- line 51: "the ratio 9.81/0.00272 is 3,600" is 3,607; the sentence goes on to say "within about one percent", so left.
- line 340: "sounding rocket" is used without a word of explanation and is in no glossary and no earlier lesson. The example works without it, so I added nothing; a clause ("a small research rocket that goes straight up and comes back down") would cover it.

## glossary-mech-1.yaml
Read: all 24 entries (short, long, formula, see).
Fixed:
- `pound-force`, short: said "exactly 4.4482216 N". The exact value is 0.45359237 × 9.80665 = 4.4482216152605 N, so the eight-figure number is not exact. Now "4.4482216 N to eight figures". (Correctness.)
Left for the editor: nothing

## glossary-mech-2.yaml
Read: all 39 entries, including the oscillations, fluids and thermodynamics entries whose lessons belong to another batch (numbers compared with lessons 09–12: damping 0.005–0.05, densities 1,141 / 810 / 422 / 71, R = 4,124 / 2,077 / 287, c_p = 1,005 / 5,193, γ = 1.15–1.25 all agree).
Fixed:
- `kinetic-energy`, short: said a satellite in low Earth orbit "carries about 29 MJ per kilogram relative to the ground". 29.4 MJ/kg is ½(7.67 km/s)², the speed in the non-rotating Earth-centered frame; relative to the turning ground the speed and the energy are lower (about 26 MJ/kg for an eastward equatorial orbit), and the entry's own point is that the frame matters. Now "in a frame centered on the Earth", the wording of the lesson's warning block. (Correctness.)
- `hydrostatic-pressure`, long: said of a tall tank that the bottom pressure "is greatest late in the burn, when the acceleration is highest". For the tank that is being drained this is false: the head is ρ·n·g0·h with n = F/(m g0) and h ∝ remaining propellant, so n·h ∝ m_p/(m_p + m_rest), which is largest at liftoff and falls all the way (Falcon 9 first stage: 411/549 = 0.75 at liftoff, 0.60 with half burned, → 0 at the end). It is true only of a tank that stays full, such as the upper stage's during the first-stage burn. Now "and for a given depth of liquid that pressure grows with the acceleration", which is true in both cases. (Correctness. The editor may prefer different wording; see the note on `fluids` below.)
- `coriolis-effect`, long: "westwards" → "westward", as everywhere else in the book. (Language.)
Left for the editor:
- Outside my batch, same point as the hydrostatic fix: `fluids` (content/01-mechanics/10-fluids.md, line 26) opens with a 15 m LOX column and says "Near the end of the first-stage burn, when the g-load has climbed to 3 or more, the same column adds about 5 bar". That is right for an upper-stage tank (still full) and wrong for the first stage's own tank (nearly empty by then). The lesson does not say which tank it means.
- `conservative-force`, short: "can be written as the gradient of a potential energy" drops the minus sign of F = −∇U (the lesson has it). Loose rather than wrong; left.

## Summary
7 of 7 lessons and both glossary files read in full; every problem sampled once and read with its answer and solution. `bun run check` gives 0 errors, 0 warnings for each lesson and for `--part mechanics`.
Fixes: 13 edits in 7 files. Language 6 (five "-wards" in circular-motion, one in glossary-mech-2); reference 2 (newtons-laws line 80, gravitation line 546); consistency 1 (vectors-kinematics line 94); correctness 4 (units-estimation line 309, and the glossary entries pound-force, kinetic-energy, hydrostatic-pressure); markup 0.
No `## ` heading, id, parameter range, answer or tolerance was changed.
