# gnc-2, the last look

## Where I stopped

Paused on 21 December 2026 at 18:10, because the owner asked for a pause at 18:20. Every file I touched is whole and passes its check.

- **Read to the end and finished:** `convex-landing`, `lab-landing`, `booster-recovery` (sections below).
- **Not read:** `entry-guidance` (`content/11-gnc/09-entry-guidance.md`), from its first line on: pages, phone pages, its two drawings (`entry-guidance-bank.svg`, `entry-guidance-corridor.svg`) and its problems.
- **Read once, not yet held against the lesson:** `content/11-gnc/glossary-lab-landing.yaml` (penalty-method, dispersion-ellipse). Its two percentages, 39% inside 1-sigma and 98.9% inside 3-sigma, are right, and nothing in it looked wrong.

Next step: `entry-guidance`, page 1. Three formulas in it are wider than a phone (measured, not yet looked at): line 46 (407 px in 358, and the second of its two equations, the sideways lift, is the part that's hidden), line 52 (416 px) and line 192 (5 px over). Other last-look readers put a line on two rows only when a whole equation was hidden with nothing to show it. Line 46 may be that case. After that, the two glossary entries against `07-lab-landing.md`, then `bun run check --part gnc`.

Batch: convex-landing, lab-landing, booster-recovery, entry-guidance; glossary-lab-landing.yaml; the drawings these lessons show. Read as finished pages, then the phone pages, then one variant of every problem worked out before its solution. Written as I go; a lesson with no section here was not finished.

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

## booster-recovery

Read to the end: pages, both drawings, the figure (its model run), all six problems.

Changed:

- "Three ways home": "the booster flies a trajectory aimed safely offshore and diverts to the tower only after a go decision late in the flight" → "the booster comes down offshore unless the flight director gives a go before the boostback burn ends, and if an automatic check fails after that, it diverts back out to sea". The decision isn't late. SpaceX's statements for flights 5 and 6, as news reports quote them (web search, 21 December 2026), put the manual go before the end of the boostback burn; on flight 6 automatic checks of the tower failed and the call to divert offshore came about four minutes after liftoff. I found nothing that describes a sideways move from offshore to the tower late in the flight. The next sentence, on the divert, still follows.

- Same paragraph: "The last column is the newest. A [[tower-catch]], first done …, gets rid of …" → "The last column, the [[tower-catch]], is the newest. First done …, it gets rid of …". On a phone the table ends cleanly after "Ship at sea" and the tower column is out of sight, so "the last column" seemed to mean the ship.

Checked and right: the simulated numbers (boostback 29.2 t and 1.66 km/s; entry 0.25 and 1.0 km/s; landing 0.54 and 0.50 km/s; entry burn off: 157 to 449 kPa, heating 4.6 times, 1.68 km/s at the landing burn, 176 m/s at the surface; 1.40 to 0.43 km/s with the engines off), the worked example line by line, and the directions of the forces in the body-lift drawing.

Left: the lost Δv formula (463 px) and the mass ratio in the worked example (466 px) scroll sideways on a phone; both are visibly cut.
The table of burns and "Three ways home" scroll sideways on a phone too. Phone pages 1, 2 and 18 (the opening, plain text and the footer) not looked at.

## For files that aren't mine

- `src/widgets/labs/landing-dispersion.tsx`, line 162: "has its own wind (σ set below)" → "has its own wind (σ set above)". The Wind σ slider stands above the caption, on the computer and on the phone.
- `content/14-capstone/03-starship-flight.md`, line 163, to agree with booster-recovery: "it first aims at a point safely offshore, and only diverts toward the tower after a decision to go ahead." → "it comes down offshore unless the flight director gives a go before the boostback burn ends, and if an automatic check fails after that, it diverts back out to sea."
