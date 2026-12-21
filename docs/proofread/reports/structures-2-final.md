# structures-2: finishing pass

Files: content/05-structures/06-vehicle-loads.md, 07-vibrations-modes.md, 08-fatigue-fracture.md, 09-mechanisms.md, glossary-struct-2.yaml, and the eight drawings those lessons show. Written as I go; a lesson with no section here is not finished.

"False" means that a printed line does not hold for the numbers printed in it: off by more than its last figure allows (one unit where the sign is ≈), or a bare product in newtons, joules or meters set equal to a result in kN, MN, kJ or mm. Counts are over all variants a problem can draw unless "sampled" is said. Beside `tools/arith.ts` I re-did every solution with a small "pocket calculator" script that takes each step from the numbers as printed. The scanner still marks "490.3×10³ N = 490.3 kN" as `scaled`: it does not read units, and those lines are right.

## vehicle-loads (finished)

**Consistency findings applied (1).** Engines N5: $m_{prop}$ → $m_p$ in "Structural mass fraction" (formula and table header), and with it $m_{struct}$ → $m_s$, which is how the staging lesson and this lesson's own glossary entry write the same ratio. The sentence before the formula now introduces both letters. Falcon finding 7 (what makes the first stage heavier) needs nothing: "landing legs, grid fins and nine engines" is right.

**Last pass's edits.** All read in place and right. The Max-Q link for the normal-force slope (L207) points to the lesson that derives $N = C_{N\alpha}\,\alpha\,q\,A$; `loads-design-self` sits in "Load cases", which teaches the last thing it needs; no sentence points to a problem in its old place.

**Left by the editor, now done.** Item 2 (products in base units set equal to kN and kN/m): done, below. Item 5 (glossary symbols against lesson symbols): done with N5. Item 3 (the example's P = 2.30 MN): the table now gives P to four figures and the two geometric factors to five, so every cell follows from what is printed. Item 1 (no problem in "Structural mass fraction") would be new content; left.

**Printed arithmetic (5 problems, 1 line of prose, 1 worked example).**
- `axial-line-load`: printed "(50×10³)(1)(9.807) = 490.3 kN" in all 2,448 variants, and N was off in its last figure in 630. Now "≈ 490.3×10³ N = 490.3 kN" and "490.3/(2π(1)) ≈ 78.0 kN/m" (three figures: that is what a four-figure P supports). After: 0.
- `equivalent-load`: "5.5×10⁶/(2π(1.5)) = 583.6 kN/m" → "= 583.6×10³ N/m = 583.6 kN/m", twice, in all 616; the sum was off by one in 137, now ≈. After: 0. Its last line repeats the two parts to two figures, so it now says "about".
- `pressure-relief`: the same two unit steps, in all 1,350; and "1070 − 187.5 = 882.0" was off in 177. The unpressurized and the net load now go to a tenth: "1069.5 − 187.5 ≈ 882.0". After: 0.
- `wind-alpha`: both products, in all 19,404 (and off in the last figure in about a third). α to five figures, force to four, moment to three: "(26×10³)(π×1.5²)(3)(0.049958) ≈ 27.54×10³ N = 27.54 kN", "(27.54×10³)(15) ≈ 0.413×10⁶ N·m = 0.413 MN·m". After: 0. The tail "(kN m ÷ 1000)" is gone.
- `loads-margin`: "… = 747.5 kN/m" → "= 747.5×10³ N/m = 747.5 kN/m" in all 285; the margin was off in 17, now taken from N_cr to a tenth, with ≈. After: 0.
- `nx-expression`, `governing-case` and `loads-design-self` print nothing false.
- Prose L126: "0.35×10⁶×1.83/2 = 320 kN/m" → "= 3.2×10⁵ N/m, or 320 kN/m".
- Example "Which case governs at the interstage?": "1.80/11.50 = 156" and "5.10/11.50 = 444" gave 157 and 443. Now 1.798, 2.295 and 5.100 MN over 11.498 m, and 10.521 m².

**Also fixed.**
- L31: the Falcon 9 interstage was "a skin a few millimeters thick". The materials lesson has it as carbon-fiber sandwich panels, and AIAA's vehicle guide agrees ("an aluminum honeycomb core surrounded by carbon fiber face sheet plies", aiaa.org/vehicle-guide/vehicles/falcon/vehicle-design); a sandwich that size is centimeters thick with its core. Now "a thin shell of carbon-fiber sandwich".
- The speed in the wind triangle was $V$ here and $v$ in the Max-Q lesson, and $v$ in this lesson's own $q = \tfrac12\rho v^2$ two paragraphs earlier. Now $v$ in the text, the alt text, `wind-alpha` and `vehicle-loads-wind-alpha.svg` (title and two labels). It was also called an "airspeed", which it is not: with a crosswind the airspeed is the hypotenuse.
- "Max-Q" with capitals, twice. "has got any heavier" → "has gotten". The unit of moment is written MN·m throughout (it was half "MN m").
- `vehicle-loads-free-body.svg`: $N_x$ was written with the Unicode subscript ₓ, which few fonts have; now the course's small-figure subscript.

**Left:** nothing. `bun run check --lesson vehicle-loads`: 0 errors, 0 warnings.

## vibrations-modes (finished)

**Consistency findings applied (1).** Vehicles 5: the stack at burnout is 138 t, not 155 t, and the first bending mode there 1.4 Hz, not 1.3 (0.70·√(549/138) = 1.40). The sentence now names the 411 t of propellant, so that 549 − 411 = 138 can be seen. Nothing else was worked out from the old number: the two drawings and the `bending-modes` figure do not show it (the figure starts at 549 t and only suggests taking mass off). Methane is already 422 kg/m³.

**Last pass's edits.** The reworded prompts of `pogo-self`, the roots printed as 7.853 and 10.996, and `stretch-scaling` in "The ladder of frequencies" are right. Repaired: `pogo-self` had been moved to the end of "Pogo: coupling between structure and engine", but both its prompts ask what the accumulator does, and that is taught in the next section. It is back at the end of "Breaking the loop", after `accumulator-freq`. No sentence points to it.

**Left by the editor, now done.** Item 3 (155 t): settled by the ruling, above. Sections "Every structure vibrates" and, since the move, "Pogo: coupling…" have no problem; a new one would be new content.

**Printed arithmetic (5 problems, 1 line of prose).**
- `accumulator-freq`: the area to four figures gave another inertance than the one printed ("1141×14/0.03142 = 508,500"; it is 508,400) in 3,555 of 13,977 variants, and the compliance had only three figures under a frequency printed to three. Now area to five, compliance to four, ≈ on both rounded results. After: 0 of 16,279.
- `f1-bending`: "3.56·√(…) = 0.964" (0.963 from the numbers shown), because the code uses 3.5608: 1,010 of 11,340. Now ≈. After: 0.
- `f1-flight`: "0.5 × 1.91 = 0.953": 399 of 1,584. Now "0.5 × 1.907 ≈ 0.953". After: 0.
- `slosh-freq`: ω² was off in its last figure in 41 of 520, and ω to three figures did not always give the f printed. Now ω is worked from the given numbers in one line, "√(1.841(3)(9.807)/1.6) ≈ 5.818 rad/s", and f from it, "5.818/2π ≈ 0.926 Hz". After: 0.
- `mode-n-freq`: one variant of 52 on a tie; ≈.
- `stretch-scaling`, `pogo-self` and `grms-flat` print nothing false.
- Prose: "76×10⁹ × π × 1.83³ × 0.005 = 7.3 GN m²" → "= 7.3×10⁹ N·m² = 7.3 GN·m²". The scanner also flags "4.730²/2π = 3.56"; it reads the π as a factor on top, and the line is right.

**Also fixed.** "round it went" → "around it went" and "goes round a loop" → "goes around" (RULINGS); "near max-q" → "near Max-Q"; the unit GN·m² is written the same way in the prompt and in the solution of `f1-bending`.

**Left:** nothing. `bun run check --lesson vibrations-modes`: 0 errors, 0 warnings.

## fatigue-fracture (finished)

**Consistency findings applied:** none names this lesson.

**Last pass's edits.** All read in place and right: the two prompts of `fatigue-self`, its rubric and its solution now ask and answer the same things, and it sits in "Flying again", which teaches the last thing it needs (what an inspection looks for). No problem was moved.

**Left by the editor, now done.** Item 3 (`flights-allowed` prints "33.3 flights"): the answer is unchanged, but the solution now ends "If that isn't a whole number, round it down: the weld isn't cleared for part of a flight." (The 3% tolerance accepts the whole number in every draw, as the editor worked out.) Items 2 and 4 (the Comet's record) needed nothing; see the next-to-last paragraph for one phrase they did not cover. "Why a long crack is dangerous" has no problem; left, new content.

**Printed arithmetic (3 problems, 1 line of prose).**
- `critical-crack`: "(1/π)(30/(1.12×100))² = 22.8 mm" in all 33 variants, though the sentence above says the result is in meters. Now "= 0.0228 m = 22.8 mm" (display-only value `acm`). After: 0.
- `lbb-ratio`: the same, in all 245, and off in the last figure in 94 because the stress had been rounded to three figures and then squared. Now the stress to five, the crack to four, and the last step shown: "(1/π)(30/66.667)² ≈ 0.06446 m = 64.46 mm", "2×64.46/3 ≈ 43.0" (display-only value `acm`). After: 0.
- `kt-life`: "3^10 = 59,050" (it is 59,049) and "2^8 = 256.0". Whole numbers now print exactly. After: 0 of 8.
- `basquin-life`, `crack-expression`, `flights-allowed` and `fatigue-self` print nothing false.
- Example "Leak or burst?": "(1/π)(30/136)² = 15.5 mm" → "= 0.0155 m = 15.5 mm".

**Also fixed.**
- The Comet's window corners raised the local stress "to many times the nominal stress in the skin" (L84, and the model answer of `fatigue-self`). Not that much: the Royal Aircraft Establishment's 1962 report on the test fuselages (Atkinson, Winkworth and Norris; FAA file G-ALYR_Report_0.pdf, which I know only through a search engine's extract) gives about 20,000 psi at the outer rivet row by a window corner and says that is about half the value at the edge, with a sharp rivet hole adding a factor of perhaps 3; the skin's nominal hoop stress is around 18,000 psi (my arithmetic, from 8.25 psi on a 123-inch cabin with 0.028-inch skin, dimensions from memory). That is two to about three and a half times. Now "several times", in both places.
- "the other way round", twice, and "comes round" → "around" (RULINGS).

**Left:** nothing. `bun run check --lesson fatigue-fracture`: 0 errors, 0 warnings.

## mechanisms (finished)

**Consistency findings applied (3).**
- The 28 t stage at separation (RULINGS, "Falcon 9 first stage"). The number stays, and the example now opens "Take a flight on which the first stage is thrown away, so it burns nearly all its propellant. At cutoff it's down to 28 t, and it separates from a 130 t upper stage…". That is the wording `momentum-impulse` uses for its own 28 t stage. (The coordinator's note names `vectors-kinematics` as the model; that lesson has no 28 t stage.) The 28 t in the opening paragraph is the stage as it lands, which is the ruling's landing mass, so it stays.
- The landing site is "a few tens of meters across", not "a few meters".
- The reduced mass: where $\mu$ is introduced the text now says "(It isn't the gravitational parameter $\mu = GM$. The two only share a letter.)"

**Last pass's edits.** `require: m2 > m1` in `sep-velocity`, the capital in "Hot staging" and the two matched prompts of `mech-self` are right. Repaired: `mech-self` had been moved to the end of "Stage separation", but both prompts also ask about the crush core and its stroke, which come three sections later. It now closes "Landing legs: absorbing the energy", after `leg-stroke`. No sentence points to it. "Stage separation" is without a problem again, as it was before the last pass.

**Left by the editor, now done.** Item 3 (`pusher-force` and `leg-force` print newtons and joules as kN and kJ): done, below. "Hot staging" has no problem; left, new content.

**Printed arithmetic (3 problems, 1 line of prose).**
- `pusher-force`: "E = ½(31.9×10³)(0.75)² = 8.98 kJ" in every variant sampled (15,000 of 46,200), off in the last figure too in 4,285 of them; the two divisions were off in 7,089. Now μ in whole kilograms, "½(31,935)(0.75)² ≈ 8.982×10³ J = 8.982 kJ", and both forces worked from that energy: "8.982/0.1 ≈ 89.8 kN", "8.982/(0.1×3) ≈ 29.9 kN" (display-only value `muk`). After: 0 of 46,200.
- `leg-force`: "(36×10³)(7.66 + 9.807) = 629 kN" in all 693, off in the last figure in 149. Now "(36×10³)(7.656 + 9.807) ≈ 629×10³ N = 629 kN", and ≈ before the deceleration in g. After: 0 of 693.
- `grid-fin-moment`: 2,757 of 15,000 sampled. The coefficient now has five figures and the force four, and the last line shows its numbers: "2×4.524×35 ≈ 317 kN·m". The conversion no longer writes "12°×π/180", which converts twice. After: 0 of 21,600.
- `sep-velocity`, `leg-stroke`, `pusher-energy-expr` and `mech-self` print nothing false.
- Example "Separating a stack the size of a Falcon 9": "½(23,000)(1.5)² = 25.9 kJ" → "≈ 25,900 J = 25.9 kJ". The other numbers in it (173 kN, 43 kN, 0.2 s, 0.27 and 1.2 m/s) and the 0.92 m stroke of the stop-and-think are right.

**Also fixed.**
- "The fins fold flat against the body on the way up" was said of grid fins in general. Super Heavy's stay out through the climb (the "SpaceX Super Heavy" encyclopedia article, wikiwand.com/en/articles/SpaceX_Super_Heavy, which I know only through a search engine's extract), and the lesson names that booster two paragraphs later. Now "On the Falcon 9 the fins fold flat…".
- The reduced mass is "a bit less than the lighter of the two": for 60 t and 60–70 t stages it is about half. Now "less than the lighter of the two".
- The unit of moment is written kN·m in the solution, as in the prompt.

**Left:** nothing. `bun run check --lesson mechanisms`: 0 errors, 0 warnings. Neither drawing needed a change.

## glossary-struct-2.yaml (finished)

**Consistency findings applied (2).**
- Materials D3, `specific-stiffness`: "Aluminum (28), titanium (26)" → "Aluminum–lithium (28), titanium (26)". Checked against the table in the materials lesson: Al–Li 2195 28, Ti-6Al-4V 26, 304L 25, 301 24. Plain aluminum would be 69/2.70 = 26, still inside the "24 to 28" of the short definition, and "within about 15% of one another" holds (28/25 = 1.12).
- Falcon notation: `structural-mass-fraction` now lists `structural-coefficient` under "see". The propulsion glossary already lists the other way.

**Last pass's edits.** `fracture-toughness` and `critical-crack-size` (what $a$ is in each kind of crack) are right.

**Also fixed.** `wind-shear`: the speed is $v$ and "climbs at speed $v$", not an airspeed $V$, as in the lesson; "Max-Q". `grid-fin`: "that folds flat during ascent" → "that can fold flat", for the reason given under mechanisms.

**Left on purpose.** The aliases "N_x", "K_t" and "K_Ic" print with their underscores. AUTHORING §6 gives "I_sp" as its own example of an alias, so this is a choice for the whole course.

`bun run check --part structures`: 0 errors, 0 warnings.

## Files that are not mine

Nothing left to change. Two edits I would have asked for were already in place when I looked: the clause about real bending frequencies in `content/09-control/12-tvc-control.md`, and the "see" link in `content/03-propulsion/glossary-prop-1.yaml`.

## Totals

- Lessons finished: 4 of 4, and the glossary.
- Consistency findings applied: 7 (vehicle-loads 1, vibrations-modes 1, mechanisms 3, glossary 2), besides "around" and "Max-Q" throughout.
- Last pass's edits repaired: 2, both misplaced problems (`pogo-self`, `mech-self`).
- Problems whose printed arithmetic was fixed: 16 (5, 5, 3 and 3), and 4 lines of prose or examples plus one table. No id, answer, unit, level, `quick`, tolerance, params, cases or `require` was changed; the new `derived` values are display only.
- For a decision, none of it urgent: whether glossary aliases may show underscores; and whether to write problems for the six sections that have none ("Structural mass fraction", "Every structure vibrates", "Pogo: coupling between structure and engine", "Why a long crack is dangerous", "Stage separation", "Hot staging"). `pogo-self` and `mech-self` do ask about two of them, from the later section where they now sit.
