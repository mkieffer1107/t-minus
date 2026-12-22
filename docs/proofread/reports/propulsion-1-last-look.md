# Last look: batch propulsion-1

The batch is finished (21 December 2026): all six lessons and both glossaries. The phone pages of the first four lessons were read before the site began to break wide formulas by itself, and there are no newer pictures of them.

Files: `content/03-propulsion/01-thrust.md` … `06-compressible-flow.md`, `glossary-prop-1.yaml`, `glossary-prop-2.yaml`, and the drawings of those six lessons. Written as I go, one section per lesson; a lesson with no section here has not been read. Every page was read as a picture, then the Markdown, then one variant of every problem, worked before looking at its solution, then the phone pages.

Beside `check` I ran a small script of my own that measures every display formula (text and problems) at the width of the desktop column. It found two in this batch that are cut off at the right edge: one in `thrust` and one in `compressible-flow`, both fixed.

## thrust

Changed:
- § "Drawing a box around the rocket", the momentum balance: "net force on the box = momentum leaving per second − momentum entering per second" → "… = momentum out per second − momentum in per second". On the desktop page the formula was 23 px wider than the column and stopped at "momentum entering per seco". The new words fit, and they are the words on the drawing.
- "near 0.7 bar (70 kPa)": the parentheses are now inside the formula. The "(" stood alone at the end of a line, with "70 kPa)" on the next.

Looked at, nothing to change: `thrust-control-volume.svg` and `thrust-pressure-split.svg` (both changed today). Every label is clear of lines and arrows, and every arrow points the right way.

Left: the text's box goes around "the whole rocket, tanks and all" and the drawing has no tanks in it. Not wrong, and it needs no edit.

## rocket-equation

Changed:
- "What a bigger engine does is throw the propellant out faster, at the same speed." → "What a bigger engine does is throw out more kilograms each second, at the same speed." "Faster, at the same speed" has to be read twice.
- After the table of mass ratios: "Each step down the table multiplies the mass ratio by $e$" → "Each additional $v_e$ multiplies the mass ratio by $e$". The first step of the table is only half a $v_e$ (0.5 to 1), and there the ratio goes up by 1.65.
- On the payload of an upper stage: "A heavier payload lowers the mass ratio from both ends at once, and that's why …" → "A heavier payload adds the same amount to both. That's a small change to the big mass and a large one to the small mass, so the mass ratio falls, and that's why …". The old sentence was wrong: payload added to the full mass raises the ratio, and only the payload added to the empty mass lowers it. (One more ton is +0.8% on 126.5 t and +5.3% on 19 t.)

Looked at, nothing to change: `rocket-equation-before-after.svg`, `rocket-equation-two-throws.svg`, the interactive figure (its readouts agree with the text).

## specific-impulse

Changed:
- "one working in newton-seconds per kilogram-weight both get 311 s" → "… per newton of weight …". Newton-seconds per kilogram-weight would give 3,050, not 311; it is the newtons that have to cancel.
- "A solid motor won't let us do any of that, because there's no flow to meter." → "… won't let us do that …". Two sentences later the load cell is used all the same.
- Hydrazine's hot gases "leave the nozzle at about 200 to 235 s in vacuum" → "…, and gives about 200 to 235 s in vacuum". A gas doesn't leave "at" a number of seconds.
- "That's why hydrazine points most satellites and deep-space probes" → "That's why hydrazine feeds the small thrusters of so many satellites and deep-space probes". By number, most satellites now are Starlinks, which carry none; and "hydrazine points" had to be read twice.
- "We're about to see that a lighter exhaust comes out faster, and that the gain is worth more than the energy given up." → "…, and the gain is worth more …". The lesson shows the first and not the second (Combustion does, as the next sentence says).
- "Launch vehicles burn the cryogenic kind" → "Launch vehicles mostly burn …". The next paragraph names the Proton, which doesn't.
- Drawing `specific-impulse-energy-ceiling.svg`, its title and its alt text: real hydrogen engines "450 to 465 s" → "420 to 465 s", band redrawn from 420. The caption calls the band "the spread between engines", and the lesson's own table gives 420–465. Looked at after the change.

Looked at, nothing to change: `specific-impulse-test-stand.svg`, `specific-impulse-tank-volumes.svg` (all volumes and lengths recomputed).

## delta-v-budgets

Changed:
- "why not fit enough engines for $\psi = 5$ and be done in a fifth of the time?" → "… and be done in under a minute?" A fifth is measured from $\psi = 1$, where the rocket doesn't leave the pad. From the 1.4 of the example just above, the burn goes from 154 s to 296 × 0.730/5 = 43 s.
- "every kilogram of engine comes straight out of the payload" → "every kilogram of engine takes something off the payload". These are first-stage engines, and the course itself puts a metric ton on the first stage at 0.08 to 0.16 t of payload (Falcon 9 and Starship lessons).
- "The launch pad is already moving, because the Earth turns under it" → "… because the Earth carries it around". If the Earth turned under the pad, the pad would be standing still.
- The drag estimate at Max-Q: "Even a whole minute at that deceleration would cost only about 25 m/s." → "Even two whole minutes at that deceleration would cost only about 50 m/s, the low end of the range I gave." And after the sentence on mass per square meter: "(A smaller rocket has less, and loses more.)" The lesson had just said the loss is typically 50 to 150 m/s, and 25 m/s for the worst minute didn't fit with that.
- "From [drag, lift and dynamic pressure], the drag force is …" → "The drag force is … ([drag, lift and dynamic pressure] explains why):". That lesson comes later, in the next part, and "from" sounded as if it had been read.
- The budget table, orbital speed in the "typical range" column: "n/a" → "≈ 7.7". The total in that column, 8.5–9.8, contains it, and with "n/a" the column couldn't be added up.
- Table in the worked example: it had an empty heading row, which showed as an empty strip between two rules. Now "Quantity | Value", as in two other lessons.
- Caption of the Δv map: "The cost of a trip is the length of its route along the lines." → "… is the horizontal length of its route." The vertical parts of the lines cost nothing (the drawing says so itself).

Looked at, nothing to change: `delta-v-budgets-map.svg` (changed today; also enlarged around LEO: all labels clear of lines, every length recomputed at 40 units per km/s, 7.67 + 1.6 + 0.4 − 0.28 = 9.39), `delta-v-budgets-gravity-component.svg`. The −0.28 is the same in table, text, notes, alt text and drawing.

Left: in the map, the small arrow that marks the rotation's −0.28 stands level with the label "drag and steering 0.4" and not with "Earth's rotation −0.28" under it. It can be read, so I left it.

## staging

Changed:
- **"Upper stages usually have both advantages … the stages themselves are smaller and more lightly built."** The second half is false for the two upper stages named three sentences later. By the published masses, structure over structure plus propellant is 0.06, 0.08 and 0.11 for the first, second and third stages of the Saturn V, and 0.07 for the Atlas V's first stage against 0.08 to 0.10 for its Centaur. The lesson itself puts hydrogen stages "toward the heavy end of the range", and its problem `who-gets-more` gives the upper stage the heavier structure. What upper stages have is the faster exhaust; the Falcon 9's second stage has the lighter structure as well (0.036 against 0.059). Now it says that, in four places: the paragraph after the unequal-stage result, the second rubric line and the solution of `who-gets-more`, and the recap ("Otherwise a higher $v_e$ or a lower $\varepsilon$ earns a stage a larger share, and it's usually the upper stage that takes more"). The conclusion stands: I solved the optimum for several pairs of stages, and with 300 s under 345 s the upper stage still takes 54% even when its $\varepsilon$ is 0.09 against 0.07.
- Caption of the mass columns: "a mass ratio no single stage carrying those tanks could reach" → "a mass ratio of 6.66. With those tanks still attached it would be 3.41." A single stage reaches 6.66 easily (the lesson's own ceiling is 12.5); (126.5 + 25.6)/(19 + 25.6) = 3.41.
- Under it, "no single set of tanks and engines gets anywhere near [30]" → "no single stage carrying a payload gets anywhere near that". Empty, the Falcon 9's second stage gets to 1/0.036 = 28.
- "25.6 t of empty stage is thrown away with no propellant spent on it. Because of that step the two logarithms add" → "… is thrown away and no more propellant is spent on it. The second burn starts over with a lighter rocket, the two logarithms add". Two logarithms add with or without the drop; what the drop changes is the second ratio.
- $I_{sp}$ = 340 s: "a good kerosene engine, averaged over the climb" → "a generous figure for a kerosene engine, averaged over the climb". The RD-180, the best one in the table of the specific-impulse lesson, gives 338 s in vacuum and 311 at sea level.
- "why do nearly all rockets stop at two stages" → "why do most rockets …". The lesson's answer is about most of them, and the sentence before names one with three.
- "In the figure below … the stages share a $\Delta v$ of 9.4 km/s equally" → "… share the total $\Delta v$ equally". The figure's horizontal axis is the total $\Delta v$, from 1 to 16 km/s; the 9.4 is now with the table that needs it.
- "Each stage is the payload of the one below it" → "Each stage, with everything on top of it, is the payload of the one below" (text, and the solution of `equal-stages`). Without what is on top, the fractions don't multiply.
- Caption and recap on parallel staging: "every engine lights on the pad" → "the core and the boosters all light on the pad". The drawing has an upper stage on the core, and it doesn't.
- Recap: the payload fraction $(1/R - \varepsilon)/(1 - \varepsilon)$ used an $R$ that nothing in the recap explained; the mass ratio before it now reads $R = …$.
- `who-gets-more`: "as on the Saturn V, Ariane and Centaur" → "… the Ariane rockets and the Atlas V with its Centaur" (Centaur is the upper stage, not the rocket).
- In the derivation, "the derivative of its $i$-th term" → "the derivative of term $i$". On the phone the line ended in "its i-" and the next began with "th term".
- Drawing `staging-serial-parallel.svg`: the two boosters had nozzles while burning and none after they dropped; the serial half of the drawing shows them. Two small paths added. Looked at after the change.

Looked at, nothing to change: `staging-mass-stack.svg` (all heights recomputed at 0.533 units per ton), the interactive figure (3.2%, 3.9%, 8.42 km/s recomputed; lowering $\varepsilon$ to 0.055 does just bring the single stage across, as its note says). The speed at hand-over agrees with rocket-equation: 3.8 km/s from the first stage less about 1.5 of losses is the "roughly 2.3 km/s" there. All 8 problems worked out: same answers. Phone pages of 22:16 (all 20): nothing is cut off, and the wide formulas are set smaller and can be read.

Sources for the stage masses: Wikipedia on the Saturn V, the S-IVB, the Common Core Booster and Centaur, and the AIAA vehicle guide for the Atlas V.

## compressible-flow

Changed:
- On stagnation pressure: "the drop in $p_0$ measures how much of the gas's energy has been wasted" → "… of the gas's ability to do work has been wasted". Two sentences earlier all of $T_0$ comes back, and the lesson has just called $T_0$ "the total energy of the gas written as a temperature", so no energy is lost. (The solution of `why-bernoulli-fails` already says "the energy made unavailable".)
- Under the table of ratios: "Along any row the temperature changes least and the pressure most" → "Along any row the pressure changes much more than the temperature". The table has two quantities, not three.
- "$v^2/2c_p$" → "$v^2/(2c_p)$", as in the formula that follows and like "$v^2/(\gamma RT)$" before it.

Already done when I came: the callout with the three isentropic relations has `\quad` between its formulas and ends inside its box on the desktop page.

Looked at, nothing to change: `compressible-flow-wavefronts.svg` (the circles step 0.5 and 2 radii per interval, the cone's half-angle is 30°), `compressible-flow-energy.svg` (kinetic share 9% at the throat and 56% at the exit, temperatures, speeds and 7.9 MJ recomputed). Every number in the text, the two tables and the worked example recomputed: right, and in agreement with the thrust lesson (0.66 bar and 2,990 m/s, "near 0.7 bar", 2,890 m/s from the measured thrust). All 7 problems worked out: same answers.

Phone pages of 22:16 (all 16): the formulas come out well, and the three isentropic relations stand one under the other. Two things in the tables, both for the first list under "Files that are not mine": "≈" alone on a line above its number ("≈ / 3,500", "≈ / 1.2"), and the last column of the table of ratios out of sight with almost nothing to show for it.

## glossary-prop-1

Every entry read; every number that can be worked out recomputed. Changed:
- `single-stage-to-orbit`: "its structural coefficient must be so low that almost nothing is left for payload". A low structural coefficient leaves more for payload, not less. Now: "it has to be some 90 to 95% propellant, and the tanks and engines take nearly all the rest, so almost nothing is left for payload". (89% for hydrogen, 94% for kerosene at 9.4 km/s.)
- `stagnation-pressure`: "its loss measures the energy wasted" → "the drop measures how much of the gas's ability to do work is wasted", as now in the lesson.
- `test-stand`: hovering it said "also: static firing, static fire". Those are the test, not the stand. They are now in the first sentence of the long entry. (Searching the glossary for "static fire" no longer finds the entry, because the search looks only at names; nothing in the lessons links to it under that name.)
- `compressibility`: "mass flux per unit area" → "mass flow per unit area". A flux is already per unit area, and the lesson defines it so.
- `payload-fraction`: "each stage is the payload of the one below" → "each stage, with everything on top of it, …".
- `parallel-staging`: "all the engines are started and checked on the ground" → "both sets of engines …" (the core's and the boosters'; an upper stage still starts in flight).
- `de-laval-nozzle`: "Every rocket engine uses one" → "Every chemical rocket engine uses one". An ion thruster has none.

## glossary-prop-2

Every entry read; every number that can be worked out recomputed. Changed:
- `mixture-ratio`: "The best $I_{sp}$ occurs fuel-rich of the stoichiometric ratio, and real engines move further from it" → "… and real engines are set a little to one side of that best value or the other". The combustion lesson's own table has hydrogen engines moving toward the stoichiometric ratio (best 4.8, RS-25 at 6.0) and kerosene engines away from it (best 2.8, Merlin at 2.36).
- `autogenous-pressurization`: "The gas is heavier per unit volume than helium" → "Oxygen and methane are heavier gases than helium". Hydrogen, which pressurized one of the two tanks of the Shuttle named in the same entry, is lighter.
- `fuel-rich`: "All liquid engines run fuel-rich" → "Nearly all …"; and turbine gas at "O/F well below 1" → "below about 1" (a heat balance for liquid hydrogen and oxygen gives 0.9 to 1.1 for gas at the 900 to 1,100 K of the engine-cycles lesson, so "well below 1" is wrong for hydrogen).
- `radiative-cooling`: "about 1,600 K for 0.3 MW/m²" used an emissivity of 0.8 without saying so, and never said what $\varepsilon$ was. Both are now in the entry.
- `turbopump`: raises the pressure "before it enters the engine" → "on its way to the combustion chamber". The pump is part of the engine.
- `adiabatic-flame-temperature`: "every chemical propellant" → "every chemical rocket", as in the lesson.
- `injector`, `radiative-cooling`: parentheses in $\delta p_c/(2\,\Delta p_{inj})$ and $q/(\varepsilon\sigma)$.

Left in `glossary-prop-1`: "about 285" for the nozzle of the RL10B-2. Wikipedia has 280, but the lesson on nozzle performance computes with 285, and "about" covers both.

## Files that are not mine

1. `src/app/content/typeset.tsx`, in `typeset()`. A number keeps its unit, but "≈" does not keep its number. In narrow table columns the sign stands alone on a line above it. 74 table rows in the course have such a cell.
   - Old: `const s = text.replace(NUMBER_UNIT, "$1\u00A0");`
   - New: `const s = text.replace(NUMBER_UNIT, "$1\u00A0").replace(/≈ (?=[\d−-])/g, "≈\u00A0");`
   - For `tests/qa-text.test.tsx`, in "a number keeps its unit on the same line, and only its unit": `expect(glued("≈ 3,500 K, or ≈ 22")).toBe("≈_3,500_K, or ≈_22");` I tried the expression by itself (it gives that result); neither file has been changed or tested.
2. `src/app/styles/prose.css`. **Needs a decision.** A table that is wider than the phone now fades at its right edge, which is enough when the edge cuts through a column. When a column ends just at the edge, only the ends of the rules fade. That happens in `compressible-flow`, in the table of ratios: the hidden column is $p_0/p$ for $\gamma = 1.2$, and the paragraph under the table is about that column. In `specific-impulse` the earlier phone page cut the table of propellant families the same way, and the density column, which the next sentence is about, was among the hidden ones (there is no new picture of it). The words that stand over a wide drawing would settle it, for instance after the rule `.table-wrap { … }`:

   ```css
   @media (max-width: 640px) {
     .table-wrap[data-more]::before { content: "Swipe sideways to see the whole table"; position: sticky; left: 0; display: block; width: max-content; margin-bottom: 0.4rem; font: 400 0.68rem/1.2 var(--font-pixel); letter-spacing: 0.06em; text-transform: uppercase; color: var(--text-3); }
   }
   ```
3. Four formulas with "-th" after them can break at the hyphen on a phone, as "$i$-th" did in `staging`: `content/02-math/08-state-space.md` lines 13, 101 and 469, and `content/02-math/09-numerical-integration.md` line 205. Small.
4. In two of the phone pictures (`staging/page-06.png`, `compressible-flow/page-01.png`) the bar at the top of the app lies across the middle and covers a line or two. Only the pictures are at fault, not the pages. In `docs/proofread/tools/shots.ts`, setting `.topbar` to `position: static` before the pictures are taken would do it.

Already settled since the first half of this batch: a number and its unit no longer part at the end of a line.
