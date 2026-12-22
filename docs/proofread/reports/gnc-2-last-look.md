# gnc-2, the last look

This batch is finished (21 December 2026): all four lessons, the glossary, the drawings and the phone pages.

Batch: convex-landing, lab-landing, booster-recovery, entry-guidance; glossary-lab-landing.yaml; the drawings these lessons show. Read as finished pages, then the phone pages, then one variant of every problem worked out before its solution.

## convex-landing

Read to the end: pages, phone pages, the drawing, the figure (its model run for the numbers the text quotes), all six problems.

Changed:

- "The limits are the list from the end of the last lesson, each written now as an inequality on the thrust vector." → "written now as conditions on the thrust vector and on the path." Of the four, only the throttle range and the tilt are inequalities on the thrust; the glideslope is one on the position, and the touchdown is an equation.
- "That's the real difference from polynomial guidance. The limits are part of the problem from the start…" → "The real difference from polynomial guidance is that the limits are part of the problem from the start…". "That" pointed back at the sentence before it, about searching over $t_f$.
- Derivation: "the optimal T minimizes H at each instant" now adds "(in the ascent it maximized H, because there we counted worth and here we count cost)", and the costates are tied to "the prices in ascent guidance". Three lessons earlier the reader was told that Pontryagin's principle maximizes H, and met the same costates under that name.
- After the figure: "At the default settings, even the best $t_{go}$…" → "At the default descent speed, …". The figure has two sliders and $t_{go}$ is the other one.
- Worked example: "The figure opens on this case… its readouts differ a little" → "The figure starts from this height and speed…". It opens at $t_{go}$ = 20 s, where polynomial guidance uses 150 kg; the example's constant deceleration takes 26.7 s and 202 kg.
- Why the relaxation is lossless: "the thrust direction enters the Hamiltonian only through λ·T" → "the thrust vector enters…". The direction always did. What charging the cost on Γ changes is that the length of T now appears nowhere else, and that is what the argument uses.
- The three conditions on the slack: less space between them, so that all of it, "dt" included, fits a phone.
- `convex-landing-ring-cone.svg`: the T in ‖T‖ is bold upright now, as in the text. In italics its bar ran into the ‖ and it read as a 7. Pictured after the edit.

Left: the long lines of the worked example scroll sideways on a phone, as formulas do everywhere in the course.


## lab-landing

Read to the end (pages, phone pages, all seven problems worked; stages 2, 4 and 5 run from their models).

Changed:

1. Note "The vehicles": "A booster that can't hover has essentially one time of flight that works from a given start, which would leave a guidance law or an optimizer almost nothing to choose." → "… has a much narrower range of flight times that work from a given start, which would leave … little to choose." Not true as it stood, and the reader had just seen otherwise in landing guidance's divert figure. Run with the lab's own model, the booster lands from 1,500 m and 200 m/s with any flight time from 13 to 20 s; the test rocket has 17 to 48 s.
2. The think that opens "A booster that gets lighter": "Now switch mass depletion on in the stage 2 simulator and keep that altitude." → "Say we go back to 100% throttle in the stage 2 simulator, press **Use formula**, and then switch **Mass depletion** on." The step before it leaves the throttle at 70%, and from there the figure shows 199 m and 62 m/s, not the answer's 100 m and 44 m/s.
3. Same think: "For a vehicle that can't hover, the constant-mass formula errs in the dangerous direction, because from a stop in midair the only way down is to fall." → "Notice which way the error goes: the formula lights the engine too early. At a fixed throttle that's no safer than lighting it too late, because for a vehicle that can't hover the only way down from a stop in midair is to fall." Powered descent calls lighting too high "the safe side", because there the throttle takes up the difference; the fixed throttle is what makes it unsafe here.
4. "and this engine can give only 40 to 100% of 30 kN" → "and the test rocket, which we'll fly from here on, can give only 40 to 100% of 30 kN". The vehicle had changed without a word since the booster of the section before.
5. "Every guidance law so far has been an equation somebody derived …" → "The rule and the guidance law are both equations somebody derived …", and "The alternative is to say what we want and let a computer find it" → "The alternative, as in the [last lesson](lesson:convex-landing), is …". The lesson just before this one is about exactly that.
6. The loss formula was wider than the page (792 px in 704), so its last group ran off the right edge on a computer too. It now stands on two lines, with nothing else changed.
7. Stage 4: "after about 2,000 (a few seconds) it lands within centimeters, at a few centimeters per second, and the track turns green" → "A little after 2,000 (a few seconds) it lands within a meter and the track turns green, and from about 3,000 on it lands within centimeters, at a few centimeters per second." Run with the model: 1.7 m off at 2,000, green from 2,145, 1 cm and 2 cm/s from 3,250.
8. Stage 4, Gentle start: "very nearly the textbook switch, 40% and then 100%" → "very nearly the textbook switch: it sits at 40%, climbs to 100% in about three seconds, and stays there." That's what the plot shows (a step instead would save under 1 kg). In the rubric of why-bang-bang, "the clean switch" → "the switch".
9. "the lesson's formula" (three times) → "the first formula". In a lab that follows two other lessons it wasn't clear which lesson.

Left: the two energy formulas scroll sideways on a phone; the cut shows, and the result stands again on its own line right after. The rest of the numbers in stages 2 to 5 came out as printed (99.6 m and 44 m/s, 1,514 m, 3.68 t; 17 s and 151.7 kg; 146.4 kg at 15.47 s; 92, 61 and 100%; 143.0 kg at weight 1,000; ellipses 0.6 × 0.5 and 70 × 53 m; 60% at 15 m/s of wind).

### The six passages rewritten after this lab was read

They come from `fig-labs-a-final.md` (section landing-optimiser, and its list for this lab). I read each again in its place and solved the landing myself, in two ways: with a second solver on the lab's own 50 knots, limits and mass, and in continuous time with free switching times.

| Start | The lab's optimizer stops at | The best there is, 50 knots | In continuous time |
|---|---|---|---|
| Divert | 146.36 kg, 15.47 s | 145.77 kg, 15.75 s | 145.59 kg: 100% for 1.9 s, 40% for 6.4 s, then 100% |
| Gentle | 107.20 kg, 12.78 s | 105.72 kg, 12.46 s: 40% for 6.4 s, then 100% | not run |
| Late divert | 142.54 to 142.58 kg, 14.1 s | 140.89 kg, 14.21 s | 140.73 kg: 100% for 4.8 s, 40% for 4.5 s, then 100% |

All six are true, and they agree with the think before them, with `why-bang-bang` and with the recap. Three needed a small edit:

10. "that's why the optimizer never gets there. While the tilt is pinned at its 30° limit, all that counts is how much thrust the low phase delivers…" → "that's why the optimizer never finds it. Through the low phase the tilt is pinned at its 30° limit, and with the direction fixed, all that counts is how much thrust the phase delivers…". The reason why only the total counts was missing. In the same paragraph "The bottom of the valley is nearly flat, and gradient descent stops making progress before it reaches the lowest point" → "Near its lowest point the loss is almost flat, and gradient descent stops making progress before it gets there". The lab speaks of no valley anywhere else.
11. Late divert: "its margin almost vanishes, 142.6 kg against 143.0, because guidance at its best $t_{go}$ is already clipped into something close to it" → "its margin over guidance almost vanishes, about 142.6 kg against 143.0, because guidance at its best $t_{go}$ already flies something close to that shape". The law asks for that throttle by itself (99%, down to 65%, up to 100%); what is clipped there is the tilt. "About", because the last digit on the screen depends on how fast the computer is.
12. "Correct the rule": "near 1,514 m at full throttle" → "near 1,514 m". The step now begins with "Put the throttle back at 100%". 1,514 is the only whole meter that lands under 4 m/s there (2.9).

Nothing to change in the other three: the think's shorter answer, the fuel weights of 0 and 1,000, the bonus line of `why-bang-bang`.

Also run again, written out in plain arithmetic: stage 5, thirteen batches of 300. The new paragraph about 15 m/s of wind is right (56 to 61% good; most failures on the pad but too fast; the farthest 257 to 467 m off; ellipses from 25 × 13 to 45 × 30 m).

## booster-recovery

Read to the end: pages, both drawings, the figure (its model run), all six problems.

Changed:

- "Three ways home": "the booster flies a trajectory aimed safely offshore and diverts to the tower only after a go decision late in the flight" → "the booster comes down offshore unless the flight director gives a go before the boostback burn ends, and if an automatic check fails after that, it diverts back out to sea". The decision isn't late. SpaceX's statements for flights 5 and 6, as news reports quote them (web search, 21 December 2026), put the manual go before the end of the boostback burn; on flight 6 automatic checks of the tower failed and the call to divert offshore came about four minutes after liftoff. I found nothing that describes a sideways move from offshore to the tower late in the flight. The next sentence, on the divert, still follows.

- Same paragraph: "The last column is the newest. A [[tower-catch]], first done …, gets rid of …" → "The last column, the [[tower-catch]], is the newest. First done …, it gets rid of …". On a phone the table ends cleanly after "Ship at sea" and the tower column is out of sight, so "the last column" seemed to mean the ship.

Checked and right: the simulated numbers (boostback 29.2 t and 1.66 km/s; entry 0.25 and 1.0 km/s; landing 0.54 and 0.50 km/s; entry burn off: 157 to 449 kPa, heating 4.6 times, 1.68 km/s at the landing burn, 176 m/s at the surface; 1.40 to 0.43 km/s with the engines off), the worked example line by line, and the directions of the forces in the body-lift drawing.

Left: the lost Δv formula (463 px) and the mass ratio in the worked example (466 px) scroll sideways on a phone; both are visibly cut.
The table of burns and "Three ways home" scroll sideways on a phone too. Phone pages 1, 2 and 18 (the opening, plain text and the footer) not looked at.

## entry-guidance

Read to the end: pages, both drawings, all five problems worked out before their solutions. (Phone pages at the end of this section.)

Changed in the text:

1. Opening: "The Space Shuttle used a more elaborate relative of it, and Starship does something different again. All of them rest on one idea: … a vehicle can't change how much lift it has" → "…, and the Space Shuttle used a more elaborate relative of it. All three rest on one idea: …", with "Starship does something different again, and we'll come to it at the end" after the definition of entry guidance. The last section says the opposite of "all of them" about Starship: it steers by changing its drag and its attitude.
2. "flies at a fixed angle of attack, set by…" → "flies at a fixed angle of attack, its trim angle, which is set by…". The recap, a rubric and a solution speak of "the trim angle", and nothing had said what it is.
3. "over the target's ground track and past it" → "across the line that leads to the target" (and "closes in on that line"; in the solution of `why-reverse`, "onto the line to the target"). A target doesn't move and has no ground track; the glossary keeps that word for the path under a spacecraft. "off its ground track" → "off its original ground track", as the glossary's cross-range says it.
4. `why-reverse`, second prompt: "Explain why entry guidance flies bank reversals instead of holding a constant bank angle…" → "Explain why entry guidance banks the vehicle at all, why it flies bank reversals instead of holding one constant bank angle…". One of its three rubric points, and the first half of its solution, are about flying with no bank, which this prompt didn't ask.
5. `drag-for-range`, last line: "the range has to be flown at a different point in the profile" → "this stretch has to run longer than planned, and another part of the profile has to take more drag to make up for it". I couldn't tell what the old line meant.
6. Tracking: "a state-feedback loop on a quantity the instruments read off directly" → "which makes it a state-feedback loop". That the accelerometers measure the drag directly was said three times in a dozen lines.
7. Rule: "(heating, $g$, $q$)" → "(heating, deceleration, dynamic pressure)", the section's words. $g$ is gravity everywhere else in the lesson.
8. "In place of wings and elevons" → "In place of wings and their control surfaces". "Elevon" stands nowhere else in the course.
9. Starship: "the same corridor of heating, load and range still applies" → "the ship still has to make its range inside a corridor set by heating and load". Range isn't an edge of the corridor.
10. Starship: what "you can see" on its flights ended "…a landing burn, handing over to powered-landing guidance of the kind in the convex landing lesson" → "…a landing burn, which is a job for powered-landing guidance of the kind in…". Nobody can see which guidance it uses, and the sentence before says it isn't published.

Changed in the drawings (pictured again after the edit, in both themes):

- `entry-guidance-bank.svg`: "lift: 4.0" → "vertical lift: 4.0" (the lift in that example is 8, and 4.0 is its vertical part); the vertical side of the lift's triangle, $L\cos\varphi$, is a solid line like the horizontal one, where a hairline of dots left its label looking like a second label of the horizontal side; the flight path runs through the vehicle, not under it.
- `entry-guidance-corridor.svg`: the label "guided path" lay on the path's dots; it is 38 units to the left now, clear of the path and of the edge.

Checked and right: the worked example (5.59, 4.0, 60°, 6.9 m/s²), 12,400 m in a minute, 1,690 km, the $v^{-4}$ ceiling, $D_{min}$, Vandenberg's 22.5° (2,030 to 2,060 km), the arrows of the right-hand drawing (5.6, 4.0 and 9.6 to scale), the direction in which the flaps turn the ship.

Phone pages (taken after these edits), all fifteen: nothing is lost. The three formulas that were wider than the screen (lines 46, 52 and 192) fit now, set a little smaller by the site; I split none by hand. Both drawings are wider than the phone, are visibly cut and say "swipe sideways". The site's bar across the summary on the first picture comes from how the picture was taken.

Left: "S-" / "turns" is split at a line end, in the recap on the desktop page and twice on the phone, and "Answer: 42.02 °" has a gap before the degree sign. Both are the site's, not this lesson's: see the list below. In the bank drawing the $g$ of "g 9.6" is upright while other letters are slanted.

## glossary-lab-landing.yaml

Both entries held against the lab: the penalty formula, its scales and its words agree with "By optimization", the ellipse with "Three hundred landings". 39% and 98.9% recomputed ($1 - e^{-1/2}$ and $1 - e^{-9/2}$).

- `penalty-method`: "The squared ReLU is zero inside the feasible region" → "The added term is zero inside the allowed region". The entry had not said what a ReLU is; its own formula has a max.
- `dispersion-ellipse`: "For touchdown points with covariance matrix $\Sigma$" → "For touchdown points $\mathbf r$ with mean $\bar{\mathbf r}$ and covariance matrix $\Sigma$". The formula uses both without naming them.

## For files that aren't mine

Open:

1. `src/app/content/typeset.tsx`. A word like "S-turns" is split after its single letter at the end of a line. The course has about 170 of them in 46 lessons (X-band, g-load, n-type, V-bar, s-plane, x-axis). Titles are already protected (`keepTogether` in `Lesson.tsx`); running text isn't. Line 28, old: `const s = text.replace(NUMBER_UNIT, "$1\u00A0");` new: `const s = text.replace(NUMBER_UNIT, "$1\u00A0").replace(LETTER, "$1\u2011");` and above `MISSING`: `/** "S-turns", "x-axis": no line ends after the single letter. */ const LETTER = /(?<![\p{L}\p{N}\-\u2011])(\p{L})-(?=\p{L})/gu;`. The pattern was tried on sixteen words of the course (it leaves "cross-range", "Ka-band", "Max-Q" and "J-2" alone), the page was not.
2. `src/app/content/ProblemCard.tsx`, line 267, optional. In 67 problems the answer is in °, °/s, °/day and the like, and it prints as "42.02 °" with a wide gap, where the text has "42.0°". Old: `<span className="verdict-unit"> {ans.unit}</span>` new: `<span className="verdict-unit">{/^°(?!C)/.test(ans.unit) ? "" : " "}{ans.unit}</span>`.
3. `src/widgets/labs/landing-by-rule.tsx`, lines 58–64, optional, asked before in `fig-labs-a-final.md`. "Hit at 4 m/s" in red, for 4.3 m/s (70%, 2,151 m), when the goal is under 4. In the last three texts `formatNumber(run.vTouch, "int")` → `formatNumber(run.vTouch, run.vTouch < 10 ? ".1f" : "int")`.

Done since I asked: the wind's "(σ set above)" in `landing-dispersion.tsx`; the go for the catch in `14-capstone/03-starship-flight.md`, line 163. The caption of `landing-optimiser.tsx` ("Try **Gentle**, where the throttle goes from 40% to 100%") agrees with the lab now too.
