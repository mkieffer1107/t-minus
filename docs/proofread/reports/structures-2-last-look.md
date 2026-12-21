# structures-2: last look

Read as finished pages (desktop pictures, then the phone ones), then one variant of every problem worked out before looking at its solution. Files: `content/05-structures/06-vehicle-loads.md`, `07-vibrations-modes.md`, `08-fatigue-fracture.md`, `09-mechanisms.md`, `glossary-struct-2.yaml` and the eight drawings. Written as I go; a lesson with no section here is not finished.

## vehicle-loads (read to the end)

**Changed (5).**
- "Adding the bending", after $M \gtrsim Pr/2$: "Below that the axial term dominates, and for a slender rocket it takes a large moment to get there." Backwards. The threshold is $Pr/2$, so the smaller the radius, the smaller the moment that reaches it. Now "…and the more slender the rocket, the smaller the moment it takes to get there."
- Same section, on pressure: "why pressurized tanks stand up and empty ones don't". An empty tank that is pressurized does stand up (the buckling lesson says the balloon tanks are "kept pressurized even when empty"). Now "why a thin tank can stand up under pressure and buckle without it".
- Caption of the free-body drawing: the text says the forces on the piece are its weight $m_{above}\,g$ and the push $P$, and the drawing's downward arrow is labeled $m_{above}\,n\,g_0$. Added "(the arrow pointing down is weight and inertia together)".
- Recap: "The design load is the envelope over all cases and all stations", which would be one number for the whole vehicle. The lesson and the glossary say the largest load at each station. Now "The design load at each station is the envelope over all the cases."
- The stop-and-think answer: on a phone the second half of the line, the definition of $n$, was off the edge of the screen. The formula now takes two lines; nothing in it changed.

**Problems.** All eight worked and right.

**Left.** The middle columns of the worked example's table ($P/2\pi r$, $M/\pi r^2$) carry no unit; the sum beside them does (kN/m), and adding it twice makes the table too wide for a phone.

## vibrations-modes (read to the end)

**Changed (8).**
- "Noise and random vibration": "the base of the vehicle sits in a sound field of the order of 140 dB or more" → "of 150 dB or more". The next sentence gives 130 to 140 dB *inside the fairing*, at the far end of the vehicle and behind its wall, so 140 at the base cannot be right. Measured: 144 dB at the payload and 154 dB near the nozzle exit at a Mercury-type launch (NASA report, ntrs.nasa.gov 19630000776), 158 dB outside and 144 dB inside the fairing of Japan's M-V (cited in a Brigham Young University review, physics.byu.edu/docs/publication/4678). I know both only through a search engine's extracts.
- Same section: $\sqrt{0.04\times1980}$ → $1{,}980$. The comma pass had skipped it, perhaps as a year.
- "Slosh": what presses the liquid to the bottom of the tank "is the vehicle's own acceleration" → "is gravity and the vehicle's own acceleration together". At liftoff the vehicle's own acceleration is 0.41 g, and the numbers below use 1.41. `slosh-freq`, solution: "the vehicle's acceleration, $g_{ax} = n g_0$" → "the acceleration the vehicle feels".
- "Breaking the loop": "gas accumulators on the feedlines were the fix applied to the Saturn V's center engine after Apollo 13" → "a gas accumulator on the oxygen feedline was the fix for the center engine of the Saturn V's second stage after Apollo 13, and each of the Space Shuttle's main engines carried one as well". Both big stages of the Saturn V had a center engine, and it was one accumulator, on the oxygen line (NASA SP-4204, *Moonport*, ch. 22-7).
- Derivation box: the condition $\cos(\beta L)\cosh(\beta L) = 1$ came from nowhere. The sentence before it now says it is the determinant of the four end conditions set to zero, with a link to the eigenvalue lesson. (Checked: with $\phi''=\phi'''=0$ at $x=0$ the determinant is $(\sinh^2-\sin^2)-(\cosh-\cos)^2 = 2\cos\cosh-2$.)
- Three lines that hold two or three separate equations each (the key formula with $f_1$, the slosh numbers, inertance and compliance) now stand on lines of their own, and so do the two in the solution of `accumulator-freq`. On a phone the last equation of each, the one the text goes on to use, was off the screen. Nothing in them changed.
- `vibrations-modes-pogo-loop.svg`: the three orange arrows had black heads, and the lower one started just short of its box.

**Problems.** All eight worked and right.

**Left.** $EI = \dots = 7.3\,\text{GN·m}^2$ still scrolls on a phone, as long formulas do everywhere in the course; its result is repeated in the next formula.

## fatigue-fracture (read to the end)

**Changed (13).**
- `fatigue-fracture-hole.svg`: the load lines were three to four times closer together in the middle of the plate than at its sides, already at the ends of the plate, far from the hole. Read as load lines (which is how the text asks for them to be read) that is a pull much stronger in the middle, against the even arrows, the caption and the alt text. The 20 lines are redrawn (24 now) from the exact solution for a round hole in a wide plate, the one that gives the factor 3, with equal load between neighbors, and eased to even spacing at the plate's ends, where the pull is even. Nothing else in the drawing changed.
- Opening: "Everything we've done with structures so far says a part is safe if the stress in it stays below the yield strength" → "Buckling aside, everything…". Lesson 6.4 is about a part that fails long before yield.
- S–N test: "a stress that swings by an amount $\sigma_a$, the stress amplitude" → "swings between $+\sigma_a$ and $-\sigma_a$ […] ($\sigma_a$ is called the stress amplitude.)" A swing by $\sigma_a$ is half of what is meant, and the Paris law further down uses "swing" for the whole range.
- "the exponent $m$ is the slope read off the plot" → "comes from the slope of the line": on the plot described, stress against cycles, the slope is $-1/m$.
- $\sigma_a = \sigma_f'(2N)^b$: $\sigma_f'$ was not explained; now "where $\sigma_f'$ is a constant of the metal".
- "The slow growth before that has its own empirical law": a think box now stands between this and what "that" meant. → "The slow growth of a crack that's still shorter than $a_c$ has its own empirical law".
- `lbb-ratio`, solution: "A ratio much below 2 would not [favor leak-before-break]" → "A ratio of 2 or less doesn't, because a crack that has only just broken through is already about $2t$ long." One variant comes out at 1.72, which the old sentence left open.
- Three workshop words that the course explains nowhere: "a weld land or a fitting" → "a fitting or the thickened strip along a weld"; "temper" → "heat treatment"; `fatigue-self`, solution, "reinforced with a doubler" → "with an extra layer of metal around it".
- $0.35\times1830/4.7$ → $1{,}830$, missed by the comma pass. Recap: "Basquin's law" → "Basquin's relation", as in the lesson, the problem and the glossary.
- `flights-allowed`, solution: cycles and flights on two lines; on a phone the number of flights was off the screen.

**Problems.** All seven worked and right.

**Left.** The Comet's figures (settled in RULINGS.md). On a phone the browser may end a line on the bracket of "($K_{Ic} = \dots$)"; that happens wherever a bracket opens on a formula, in the whole course, so it is for the renderer, not for a lesson.

## mechanisms (read to the end)

**Changed (7).**
- `mechanisms-separation.svg`: the drawing said the opposite of its own arrows. From frame 1 to frame 3 the heavy upper stage had risen by 70 units and the light spent stage had dropped by 16, while the arrows (20 and 92 units long), the caption and the text say that the light stage does most of the moving. Now the upper stage rises by 12.5 and the spent stage drops by 57.5 (1 to 4.6, the ratio of the arrows and of the worked example's 28 t and 130 t); in frame 2 the 16-unit stroke is shared as 3 and 13. The stack in frame 1 starts higher to make room, and "upper stage" is written inside the stage, as "spent stage" is. The spent stage is now cut off at the same place in all three frames. Shapes, labels and canvas are otherwise the same.
- `mechanisms-landing-leg.svg`: the ground line was drawn four times, two of them past the canvas, and on the page it ran out into the left margin; one is left. The double arrow for the body's sinking ran across a leg; it now stands above the body, against a dashed line at the height the body had in frame 2. "not to scale" moved to the free corner at the lower left, because next to that dashed line it read as its label.
- "The push": "nothing outside the two stages pushes on them […] So their total momentum can't change", seen from "the one moving along with the stack just before release". Gravity acts from outside, and in the 0.2 s the push lasts it changes both speeds by 2 m/s, more than the separation speed. The text now says that gravity accelerates both stages alike and drops out in a frame that falls along with the stack, where the total momentum stays zero.
- "Hot staging": the coasting upper stage "is under little or no acceleration", and four lines later it is "losing speed to gravity" → "is in free fall, or close to it".
- "Landing legs": the formula uses one distance $s$ for the crushing of the core and for the sinking of the stage; the drawing that follows shows a slanted strut, in which they differ. Two sentences added after "shortens by the stroke": "(The formula takes the core to be upright. In a slanted strut it crushes by less than the stage sinks, and has to push that much harder.)" The alt text said the two distances are similar; in the drawing they are 10 and 24 units, so those words are gone.
- `grid-fin-moment`, solution: $C_N$ and $F$ on two lines, for the phone.

**Problems.** All seven worked and right.

**Left.** "at 500 °C" can break between the number and the unit, as any quantity written as plain text can; a no-break space put in by the renderer would settle it for the whole course. "Hot staging" and "Stage separation" have no problem of their own (known).

## glossary-struct-2.yaml (all 33 entries read: 26 against these four lessons, the 7 of the materials lesson against the numbers in it)

**Changed (5 entries).**
- `aluminum-lithium-alloy`: "a few percent of lithium" → "a percent or two", twice. Alloy 2195, which the entry names, has about 1% by weight ([2195 aluminium alloy](https://en.wikipedia.org/wiki/2195_aluminium_alloy) and a patent text, both through a search engine's extract).
- `acoustic-load`: "of the order of 140 dB overall" → "150 dB or more at the base of the vehicle, and roughly 130 to 140 dB inside the fairing", as in the lesson.
- `s-n-curve`: $\sigma_f'$ explained ("a constant of the metal").
- `stress-concentration`: "add doublers and grind the toes of welds smooth" → "thicken the sheet around cutouts and grind welds smooth". `fracture-toughness`: "temper" → "heat treatment". Neither "doubler" nor "temper" is explained anywhere in the course.

**Left.** The other entries are true, use the lessons' symbols and read well on their own.

## Checks

`bun run check --lesson` for each of the four lessons and `bun run check --part structures`: 0 errors, 0 warnings. Every changed problem sampled three times and run through `arith.ts`: only unit steps (10³ N = kN and the like) are marked. Every changed drawing rendered and looked at.
