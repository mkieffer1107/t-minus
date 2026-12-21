# Last look: batch mechanics-1

Read as finished pages (desktop and phone), then one variant of every problem. Seven lessons, two glossaries, 14 drawings. Fixed: 36 places in the text and problems, 3 drawings.
Each line below: what it said → what it says now, and why.

## units-estimation

Read to the end, with its problems.

Changed:
- "An **order-of-magnitude estimate estimate** aims to land…": the link `[[order-of-magnitude]]` prints the term's own name, which already ends in "estimate". The extra word is gone. (Four more of these in other batches: see the end.)
- Drawing `units-estimation-mco-pass.svg`: the actual path started outside the planned one and crossed it, while the text says it ran lower. Both now start from the same point at the upper left and separate, the actual one always lower. One path changed.
- "The top and the bottom of the ratio are both forces" (I_sp) → "The top of the ratio is a force and the bottom is a force per second". The paragraph before had just said newtons over newtons per second.
- Worked example: "then compare with the published figure" → "then check it against how long the stage burns". The solution never gives a published flow rate; its check is the burn time.
- "Two of these need care … The second is a habit of engineers" → "Two things here need care". A habit is not one of "these" units.
- "gave us the flow rate, its order of magnitude, and a check" → "gave us the flow rate and a check". Said twice.
- "rounded π" → "rounded the area". π is not rounded anywhere in the working, the area is (three readers before me stopped here too).
- "2,751.3 kg/s" → "2,750.7 kg/s", which is what 7,607 kN and 282 s give.
- "the rocket equation, Δv = v_e ln(m₀/m_f)" now links the glossary entry: v_e and m_f have not been explained yet at this point of the course.
- `psi-to-mpa`: "A propellant tank is pressurized to 3,950 psi" → "A tank …". Hardly any propellant tank is; a gas bottle is.

Left: nothing.

## vectors-kinematics

Read to the end, with its problems.

Changed:
- "You might worry that one second was an arbitrary choice. It wasn't, and here's why." It was arbitrary; what the paragraph shows is that it doesn't matter → "It was, but any other time gives the same speed, and here's why."
- Same paragraph, one sentence added: "In symbols, set (vt)²/(2R) equal to ½gt², and the t² cancels and leaves v = √(gR)." The recap and a model answer quote √(gR), and the text had never written it down.
- "−gt is the speed gravity takes away for every second the burn goes on": −gt is the total, g is the loss per second → "is the speed gravity takes away, 9.8 m/s for every second the burn goes on".
- Drawing `vectors-kinematics-ascent-velocity.svg`: the label "velocity straight up" hung on the ground line and touched it. Both lines of the label now stand above the ground.
- "The radius down to your feet" → "The radius up to your feet" (it runs from the Earth's center, as in the figure).
- "it's the effective exhaust velocity v_e from the last lesson" → "it's the exhaust speed v_e". The last lesson calls it that, and "effective" is not explained until the thrust lesson.
- "At the top the booster is still falling. It has only stopped rising." → "still in free fall". "Falling" at the top contradicts itself on first reading.
- "the roughly 9.4 km/s it takes to reach orbit" → "…, losses to gravity and drag included": the lesson has just said that orbit is 7.8.
- "That's why, in the sled figure of the momentum lesson, some of the pieces turn yellow": that lesson is two ahead → "When you meet the sled figure in the momentum lesson, this is why some of the pieces turn yellow".
- Recap: the apogee height "h₀ + …" → "y₀ + …", the symbol of the text.
- Display formula "(constant acceleration − g)" had a gap between the minus and the g.
- `coast-range` solution: 70000 → 70,000 (twice, missed by the comma pass).

Left: "a creeps up, by roughly 10%" (it is 12–13%). Fair as "roughly".
Not my file: the caption of the figure `projectile-coast` prints "flat Earth,constant g" (see the end).

## newtons-laws

Read to the end, with its problems.

Changed:
- Drawing `newtons-laws-cut-free.svg`: the thrust arrow was the shortest but one of the three (42 units, against 66 for the weight and 32 for the clamps), for a rocket whose thrust is larger than its weight and equals weight plus clamps. The arrows are now in proportion to 7,607, 5,384 and 2,223 kN (64, 45.3, 18.7), and the drawing is 22 units taller to hold the longer one.
- "Point the rocket straight up and only two forces act on it", a page after the text has listed three (thrust, weight, drag) → "Look at the rocket just off the pad, pointing straight up, before there's any drag to speak of. Only two forces act on it, the thrust up and the weight down."
- Recap: "As propellant burns, F/W and the g-load climb through the burn" → "… climb". Said twice.

Left: `hopper-hover` (thrust equals weight) would sit as well in the thrust-to-weight section as in the g-load section where it is. Not clear enough to move.

## momentum-impulse

Read to the end, with its problems and three drawings.

Changed:
- The result of the first think box, Δv = μu/M, was cut off at the right edge of the box on a desktop page (the formula was 684 pixels wide in a box of 664) and only a sideways scroll showed it. The arrows between the three steps have less space around them now, and it fits.
- `three-throws`, solution: "u ln(m₀/m_dry)" → "u ln(m₀/m_f)". The lesson calls the final mass m_f everywhere else, and m_dry was never introduced.

I measured every displayed formula of the seven lessons against the box it sits in at the desktop width (126 of them, three versions of each problem): this one and one in circular-motion were the only two too wide.

Left:
- `one-big-throw`, last sentence: "That's why an engine ejects mass steadily, and why a launch vehicle drops its empty tanks." Dropping tanks is a cousin of the same idea (don't push mass you no longer need) and not a consequence of what the problem shows. Loose, not wrong.
- The figure's label "all thrown: 11.5 m/s" lies over the end of the dashed curve. The line is interrupted behind it, so it reads.

## work-energy

Read to the end, with its problems and two drawings.

Changed:
- Opening: "the real figure is more like fifteen" kilograms of propellant per kilogram of payload → "the real figure is at least fifteen". The learner has already worked out in the anatomy lesson that a Falcon 9 loads 25 to 100 kilograms per kilogram of payload, and the end of this lesson says that fifteen is what you get before counting the stages' structure.
- `ledger-explain`, model answer: "about 15 kg of propellant is burned for each kilogram of payload" → "… that reaches orbit". Same reason, and it's how the text above it says it.
- "Drag and friction are called dissipative, and so, as the thermodynamics lessons will show, is any process that involves heat or turbulence" → "Drag and friction are called dissipative." The rest was wrong (a Carnot cycle involves heat and dissipates nothing), and the thermodynamics lessons don't show it.
- "the potential becomes −GMm/r" → "the potential energy becomes −GMm/r". The potential is −GM/r, without the m.

Left:
- "about 33 metric tons of TNT": 140 GJ gives 33.5, the unrounded 140.6 GJ gives 33.6. The reader before me left it on purpose.
- "Where does the rest go?" lists the energy spent on speeding up propellant beside the kinetic energy of the exhaust. Most of the first ends up in the second, so the list counts it twice if you read it as a sum. It reads as an explanation, so I left it.
- Kinetic energy is E_k in one problem, in the glossary and in the course's first lesson, and K in this lesson's text and in the fluids and rotation lessons. Each place says what it means, so I left it.

## circular-motion

Read to the end, with its problems and two drawings.

Changed:
- "Multiply a rate of change of angle by the radius and you get a sideways acceleration, 2Ωv": an angle's rate of change times a radius is a speed. What is meant is the quantity in the sentence before, the rate at which the angular rate falls → "Multiply that rate of change by the radius …".
- "the Earth turns once, measured against the stars, every 23 hours 56 minutes, which is 86,164 s": 23 h 56 min is 86,160 s → "every 23 hours, 56 minutes and 4 seconds, which is 86,164 s".
- `centrifugal-at-pad`, solution: the displayed line was 667 pixels wide in a box of 647, and the result was what got cut off. The units inside the substitution are gone (they are still on both results), and it fits.
- "The head, at radius r − h, gets …": h was never introduced → "at radius r − h for a person of height h".
- "and then they hold their attitude with no active control at all": the first use of this word in the text of a lesson (before that it is only in the name of a later part), and to a reader without the background it means something else → "they hold their attitude, the way they point, with no active control at all", with the glossary link.
- `rotation-bonus`, prompt: 6378 km → 6,378 km (missed by the comma pass).

Left: "Here it is for two launch sites" stands over a table whose first row is the equator. Harmless.

## gravitation

Read to the end, with its problems and two drawings.

Changed:
- "the Moon should be falling toward the Earth 3,600 times less steeply than a stone you drop from your hand. How steeply is the Moon falling?" "Steeply" is an angle, and what is compared is an acceleration → "the Moon should be accelerating toward the Earth 3,600 times more gently than a stone you drop from your hand. Is it?"
- "I find that surprising the first time." → "That's surprising the first time you see it."

Left:
- Energy table, the row for the 400 km orbit: −58.9, +29.4 and −29.4 don't add up in the last figure (−29.5). Each is correctly rounded from the unrounded values, and the next paragraph uses 29.4.
- The table of the two speeds gives 11.2 and 10.85 in one column. The text quotes them the same way, and the 10.85 is needed for the 2.9 km/s further down.
- Figure `gravity-well-energy`: the label "stops climbing here" lies over the start of the blue curve. It has a pale edge and can be read.
- Drawing `gravitation-radius-to-scale.svg`: "its orbit, drawn to scale" means the ISS, whose label is just below. Clear enough.

## Glossaries

`glossary-mech-1.yaml` and `glossary-mech-2.yaml`: read to the end, every number and formula checked, nothing to change.

## Outside this batch

Not my files, so not changed.

- `src/widgets/mechanics/projectile-coast.tsx`, line 124. The caption prints "flat Earth,constant g", because a line break between text and a tag is dropped. It is the only one of its kind in the figures.
  Old: `flat Earth,` at the end of the line, before `<span style={{ whiteSpace: "nowrap" }}>`
  New: `flat Earth,{" "}`
- Four doubled words. A bare link `[[id]]` prints the term's own name, and these names already end in the word that follows. Delete the word after the link:
  - `content/03-propulsion/14-electric-propulsion.md`, line 209, prints "thrust-to-power ratio ratio". Old: `This is the [[thrust-to-power]] ratio.` New: `This is the [[thrust-to-power]].`
  - `content/08-attitude/03-angular-velocity-kinematics.md`, line 163, prints "quaternion kinematic equation equation". Old: `This is the [[quaternion-kinematics]] equation.` New: `This is the [[quaternion-kinematics]].`
  - `content/12-comms/08-link-budget.md`, line 200, prints "carrier-to-noise-density ratio ratio". Old: `That gives the [[carrier-to-noise-density]] ratio,` New: `That gives the [[carrier-to-noise-density]],`
  - `content/12-comms/13-lab-gps-solver.md`, line 100, prints "Gauss–Newton method method". Old: `That loop is the [[gauss-newton]] method.` New: `That loop is the [[gauss-newton]].`
- Optional: the figure `free-body-rocket` shows 4.0 m/s² on the drawing and 4.05 m/s² in the readout beside it.

## Checks

`bun run check --lesson` on each of the seven lessons and `bun run check --part mechanics`: 0 errors, 0 warnings. `sample` and `arith.ts` on every problem whose numbers I touched. The three changed drawings were rendered and looked at, and the two shortened formulas measured again. No tests and no build were run, as the brief asks, so nobody has yet seen the changed pages as built.
