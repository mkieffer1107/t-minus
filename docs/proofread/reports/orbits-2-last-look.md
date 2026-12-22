# orbits-2: the last look (21 December 2026)

The batch is finished: eight lessons, their drawings and two glossaries, by two readers (the first stopped after `lamberts-porkchop`, at 18:10). `bun run check --part orbits` gives 0 errors and 0 warnings. Nothing was committed.

**Not seen on a real page:** three things the first reader changed in lessons whose pictures are not in the scratch folder: the key boxes of `orbit-zoo` and `interplanetary`, and the density table in `perturbations`. They have only been through the check. The drawings changed by either reader were pictured again and looked at.

Read as finished pages, first line to last, with every answer open; then the drawings and figures at full size, the phone pages, the Markdown, and one variant of every problem worked by hand before its solution. Numbers recomputed with short scripts. The thousands commas that appeared in `6{,}778`, `7{,}078` and `6{,}928` during this read came from the course-wide comma pass, not from me.

A row in a display formula that holds several equations was put on separate lines wherever the last one was off a phone's screen (a cut row there gives no sign that more follows). That is the reason meant below by "phone".

## rendezvous

Read to the end: all pages, 3 drawings and figures, the phone pages, 7 problems.

Changed:

- **Think block "a target ahead of you", answer (false as written).** "Each lap it comes back to the burn point a little before the target does, and so it gains on it" → "Each of its laps takes a little less time than one of the target's, and so it gains on it." The target starts 12° ahead, so it is the target that passes the burn point first, until the very last lap.
- **Think block on the equilibria.** z had been forgotten: with every derivative zero the equations say −3n²x = 0 *and* n²z = 0. Now both are there: "So x and z are zero, while y can be anything."
- Problem `gemini-explained`, solution: "the last few hundred meters, flown slowly" → "in practice … the last hundred meters or so, with small corrections all the way in". The prompt has the pilot thrust at a target "a few hundred meters ahead" and watch it move away, so the old sentence allowed exactly what the problem says fails.
- Objective: "why an along-track burn makes a chaser drop back" → "why a forward burn …". A backward along-track burn makes it pull ahead.
- Derivation of the Clohessy–Wiltshire equations: ρ is now introduced before it is used ("Write ρ = (x, y, z) for its position, so that its velocity is …"). It appeared from nowhere, and ρ/r is used further down.
- Key box: the three equations on three lines, and "ẍ = … ⟹ ẍ + n²x = 2nC" on two (phone).
- Worked example: "starting at the ISS (n = …, T = …)" → "starting at the ISS, where n = … and T = …". The opening bracket stood alone at the end of a line on every screen.
- `6778` → `6{,}778` in both prompts of `phasing-dv`, `6378` → `6{,}378` in `prograde-push` and `radial-loop`.
- Drawing `rendezvous-lvlh-frame.svg`: the target's orbit ran through the letter y, and "chaser's orbit, Δx lower" sat on the Earth's outline. Both labels moved up 6 units.

Left: on a phone the heading "Approaching: V-bar and R-bar" breaks after "V-". Headings are not mine to change.

## perturbations

Read to the end: all pages, 3 drawings and figures, the phone pages, 7 problems.

Changed:

- **A formula ran off the page.** The worked example's Ω̇ = −1.5 × … = −1.01×10⁻⁶ rad/s ≈ −5.0°/day was wider than the desktop column, and the part cut off was the −5.0°/day. Now two lines.
- **"Now every pass over a given latitude happens at the same local solar time" → "Now every daytime pass …"** (Sun-synchronous example). An orbit crosses each latitude twice a lap, northbound and southbound, and the two are about twelve hours apart in local time.
- "In conic orbits we saw that only an exact inverse square makes an orbit close on itself" → "we saw that an orbit closes on itself because the pull is an exact inverse square". The other force law that closes every orbit is the spring, −kr, and the earlier lesson doesn't say "only".
- Derivation: "at the equator, where the bracket is −1" → "where 3 sin²φ − 1 is −1". That formula has no bracket.
- The Sun's rate, 2π/(365.24 × 86,400 s) = 1.991×10⁻⁷ rad/s, was given twice in two lines, the second time under a name and off a phone's screen. Now once, with its name.
- "push satellites along their slot" (GEO) → "push satellites east or west of their places". "Slot" is explained only in the next lesson.
- Table of accelerations: headings "20,200 km (GPS)" and "35,786 km (GEO)" → "GPS" and "GEO", with the heights moved into the sentence above. On a phone the GEO column was off the screen, cut exactly between columns, so nothing showed that it existed.
- Table of densities turned on its side (five rows instead of five columns): 600 and 800 km were off a phone's screen in the same way. No number changed.
- Five more formulas broken at an equals sign (phone).
- `6378` → `6{,}378` in the four prompts of `decay-per-day` and `reboost-budget`.

Checked and right: both tables, −5.0°/day, the 72 days and 24 minutes, 63.4°, 98.2°, −90 m/day, 19 m/s a year, the sense in which **h** swings in the bulge drawing, the planes in the Sun-synchronous drawing. The 365.24 days (tropical year) is deliberate and was left.

## orbit-zoo

Read to the end: all pages, 3 drawings and figures, the phone pages, 8 problems.

Changed:

- "Tilt that orbit to the equator and the satellite spends half of each day north of the equator" → "Tilt that orbit away from the equator". The old words read as "lay it on the equator", the opposite.
- "Mask" (used in the text, the recap, a problem and the figure) was never explained. One sentence where the minimum elevation is defined: "(That limit is also called the elevation mask.)"
- Recap: "A satellite at 550 km with a 25° mask sees a circle of radius ≈ 940 km for at most ≈ 4.5 minutes" → "… covers a circle of radius ≈ 940 km, and a user under it has it in view for at most ≈ 4.5 minutes". It is the user who loses the satellite; the satellite always has its circle.
- Key box: the three footprint equations on three lines; the law of sines and its result on two (phone).
- `6378` → `6{,}378` in both prompts of `footprint-radius`.
- Drawing `orbit-zoo-footprint.svg`: the left half of the footprint was a dashed colored line on top of the Earth's black outline and came out as black and orange beads. Now solid, like the right half.

Checked and right: 42,164 km, 26,562 km, e ≈ 0.74, 8.45°, 941 km, 4.5 min, 7.3 and 15 ms, 477 ms, 184 satellites, 61°, 4.5° a day; both orbits in the scale drawing (the Molniya ellipse has the right a, b and focus).

## interplanetary

Read to the end: all pages, 2 drawings, the phone pages, 8 problems.

Changed:

- "Mars comes up from behind and captures it" → "Mars comes up on it from behind". Nothing is captured without a burn, as the same lesson says two sections on.
- Drawing `interplanetary-patched-conics.svg`: the orbit of Mars ran through "transfer ellipse around the Sun" and through the word "Mars", and the Earth's orbit through "Earth". The three labels moved clear of the lines, the first with a leader.
- Key box: Δv and C₃ on two lines; the synodic period's result, 780 days, on its own line (it was off a phone's screen and is not repeated); the same in the solutions of `departure-burn`, `mars-capture` and `synodic-period`, and in the think block's v_p.
- `6378` → `6{,}378` in both prompts of `departure-burn`.

Checked and right: the sphere-of-influence argument and 925,000 km, 2.94 and 2.65 km/s, 259 days, Venus (2.50 km/s, 146 days), 3.57 and 6.12 km/s, 2.08 and 0.69 km/s at Mars, 44.3°, 780 days, 454 and 972 days; the sense of motion, both hyperbolas and all positions in the two drawings.

## lamberts-porkchop

Read to the end: all pages, 3 drawings and figures, the phone pages, 6 problems.

Changed:

- **"Along any line running up and to the right, the arrival date minus the departure date stays the same" (false, and the figure beside it shows so).** The blue 180° line also runs up and to the right, and the time of flight changes all along it. Now: "The dotted diagonals first. Go one day to the right and one day up, and the arrival date minus the departure date stays the same, so each of them is a line of constant time of flight."
- The chord and the semi-perimeter, the two Stumpff functions, A and y(z), and f, g and ġ each on their own lines (phone). y(z) was cut off as "y(z) = r₁", which looks like a whole equation.
- Drawing `lamberts-porkchop-family.svg`: the chord ran through its own letter c, and "empty focus" touched the r₂ line. Both labels moved.

Checked and right: the worked example, with a Lambert solver of my own (chord 2.4368 AU, a_m 1.2402 AU, 252 and 107 days, a = 1.292 AU, e = 0.226, C₃ = 10.2, 3.94 km/s at Mars); the universal-variable formulas; the geometry of the family drawing (120°, 1.524, the empty focus on the chord); 203 days, and roughly 140° for Perseverance; the 64 × 64 grid behind "about four thousand times". The claim in `pick-a-launch-period` holds in the figure's own model: with real orbits, departures from 14 October to 16 November 2026 meet both limits, and none do in 2031 or 2033.

## gravity-assist

Read to the end: all pages, 2 drawings, 7 problems. (Second reader from here on, 21 December, evening.)

Changed:

- **Worked example, last sentence (false).** "… 18.5 km/s, and getting that would take a faster arrival as well as a closer pass" → "… and getting that takes a faster arrival, because even a pass that skimmed the cloud tops would send this probe off at only 18.4." With this v∞ the periapsis would have to be at 60,100 km, inside Jupiter; and a slightly faster arrival is enough by itself, at the same ten radii (a transfer that would coast out to 5.5 AU instead of 5.2 leaves at 18.6 km/s). Voyager 2 did just that: it passed at ten radii.
- Recap: "42 km/s at Jupiter's cloud tops, a few km/s at Venus or the Earth" → "… 7 to 8 km/s at Venus or the Earth". The sentence is about the largest possible change, and the table above it says 7.3 and 7.9.
- Caption of the two-frames drawing: "the speed rises from 7.4 to 16.3 km/s, a change of 9.6 km/s in velocity" reads like a wrong subtraction (16.3 − 7.4 = 8.9) until the worked example explains it, and the dashed line was not explained at all. Now "… to 16.3 km/s. The dashed side is the change in velocity, 9.6 km/s."
- Drawing `gravity-assist-two-frames.svg`: the label Δv touched the dashed line it names. Moved.
- Objective: "v∞" typed as two characters, with the ∞ on the line → v with a real subscript, as in the text. The same in an objective of `interplanetary`.

Checked and right: 80 m/s, 5 × 10⁻²¹ m/s, both signs of the turn and all lengths and angles in the two drawings, 13.057, 7.414 and 5.643 km/s, e = 1.180, 115.9°, 16.3 km/s, 19 AU, 42 / 7.9 / 7.3 / 3.6 / 1.7 km/s, 60° at the best v∞, "a few kilometers become thousands", Parker's 6 million km and 190 km/s. That all seven Venus flybys passed in front follows from the energy they took away: Δv points from the periapsis to the planet.

## three-body

Read to the end: all pages, 3 drawings and figures, 6 problems; the two buttons of the interactive figure run in a model of my own.

Changed:

- **A formula ran off the page.** In the think block about L2 the second equation was cut in the middle of "(1 + r/a)" on the desktop. Now two displays, with "Expand it as before:" between them. (Not seen on a page since; the pictures are older than this edit.)
- **"None of them lies on a conic orbit" → "The two-body problem knows nothing about them."** Every Lagrange point goes around on a circle, which is a conic, and L4 and L5 of the Sun and the Earth lie on the Earth's own orbit.
- **"Halo orbits … hundreds of thousands of kilometers across" → "… which for the Sun and the Earth are more than a million kilometers across".** A periodic halo orbit there has to reach at least 654,000 km to each side (Farquhar; SOHO 667,000 km, Webb up to 832,000 km, from NASA and STScI). The same in the glossary.
- Problem `l4-stability` asks "Is the L4 point stable?" and its solution never said, only "stable if below 1, unstable if above". Each of the four pairs now carries its verdict: "That's above 1, so L4 is unstable." No number, answer or draw changed.
- "NASA's Lucy … with its first flyby due in August 2027" → "due to pass the first in August 2027". Lucy has flown past two main-belt asteroids already.
- "Release one near L4 as well" (as well as what?) → "Release one near L1 and one near L4, and keep the difference in mind". The figure has a button for each: from L1 the particle is gone within half a revolution, at L4 it stays within 0.06 of the separation.
- "still has its L1 and L2 a hundredth of the way to the Sun" → "… of the Sun's distance away". L2 is on the other side.
- L4 think block: "The middle step is just the definition of the center of mass" → "That step". There is only one, and on a phone its two sides now stand one below the other.
- Table of distances: "Sun–Earth (from the Earth)" and "Earth–Moon (from the Moon)" took five lines each in the first column of a phone. Now "Sun–Earth" and "Earth–Moon", and the sentence above says what is measured: "the exact distances from the smaller body".
- L2 think block: "the L1 equation with every sign of r reversed" → "with the sign of every term in r reversed". The small body's pull changes sign too.
- Recap: E was used without being named; "so ½v² + U … is conserved" → "so E = ½v² + U …".
- Drawing `three-body-potential.svg`: L2, L4, L5 and m were written on top of contour lines and L1 touched two. Four labels moved, and the ring behind m is interrupted.

Checked and right: 5.5 days, the derivations of the Jacobi constant, the triangle and the Hill radius, both rows of the table of distances, the quartic at L4 and 24.96, 23 days, all contour levels and points in the potential drawing (solved again: every line is a true contour, L1 to L3 within 0.1 of a unit), 85% of the Sun covered at L2, Gateway on hold since 24 March 2026.

"disc" became "disk" here and in the rest of the course while I was reading; that pass is not mine.

## lab-orbit-sandbox

Read to the end: all pages, the two simulators, 6 problems. Every number of every step computed again with formulas and integrators of my own, and the launch windows with the planner's own functions.

Changed:

- **The shortcut δv = d/(3T) fell from the sky.** "… there's a shortcut. A retrograde burn of δv = d/(3T), where T is the period, …" Now it comes from what the reader has already found: "In the rendezvous lesson, a small push δv along the track shifted the chaser by 6πδv/n every lap, and since n = 2π/T, where T is the period, that's 3T δv. So a retrograde burn of δv = d/(3T), …"
- "v∞" typed as two characters in running text, with the ∞ on the line as if it were a factor, seven times → v with a real subscript, as in the other lessons and on the simulator's slider. The two labels of the lab's input fields can hold only plain text and stay as they were.
- `T_{syn}`, `T_{ph}` and `a_{ph}` came out as italic products (s·y·n, p·h) → `T_\text{syn}` and so on, as in the other lessons and the glossary.
- Recap: "a window comes every ≈ 780 days" → "about every 780 days".

Checked and right: 7.67 km/s, 92 min, −29.4344 MJ/kg, 51,951 km²/s; 100 m/s lifts the far side to 765 km, by 365 km, and the next hundreds by 390, 418 and 449; Euler gains 18.6% of the energy in the first lap (1,674 × 2,222 km), RK4 loses 1.0 × 10⁻⁹; 2,399.4 + 1,457.2 = 3,857 m/s and 5 h 17 min; the second burn 20 minutes early leaves 30,900 × 41,100 km, one burn repairs it for 368 m/s, nearly all of it radial, and two burns for 181; phasing burns 14.3, 21.5, 28.7 and 36.0 m/s; 0.60 m/s for 10 km; 2.945 km/s, 258.9 days, 44.3°, 577,000 km, 2.09 million km a day, 779.9 days. The window of step 7 is on day 300 at 2.94 km/s, 306 at 4 and 311 at 5, and its green band shrinks from 8 days to 2 or 3; the second, slower dip is there on days 394 and 518. Two million kilometers can be put right for 30 to 100 m/s when it is done early, so "a small mid-course correction" stands.

The wording asked for in `fig-labs-a-final.md` ("too small to see here") was already changed, to "far too small to see in the orbit itself". That is right: the panel prints 1.0 × 10⁻⁹, the orbit does not show it.

## glossary-orbits-2 and glossary-orbits-3

All 61 entries read against the lessons; every number computed again.

Changed because it was not true:

- `rotating-frame-potential` (Jacobi constant): "The contours of U through L1 and L2 enclose the narrow passages through which a body can move …" They don't enclose them; the passages open at L1 and L2, and only for a body with a little more energy. Now: "At an energy just above the value of U at L1 or L2, the curve leaves a narrow passage open there, through which a body can move …", as the lesson says.
- `halo-orbit`: "hundreds of thousands of kilometers across in the case of Sun–Earth L2" → "more than a million" (see three-body).
- `orbital-decay`: "The density above 200 km varies about tenfold with solar activity" → "At 400 km the density varies about tenfold". An order of magnitude is the value near 400 km (Solomon and others, 2011); it is less lower down and more higher up. The same in the lesson `perturbations`: "changing about tenfold" → "changing about tenfold at 400 km".
- `sphere-of-influence`: "compare the larger Hill sphere" → "the Hill sphere, which for the planets is larger". The entry gives the Moon's sphere of influence as 66,000 km, and its Hill radius is 61,500.
- `sun-synchronous-orbit`: "passes over each latitude at the same local solar time" → "at the same local solar times all year". Each latitude is crossed twice a lap, about twelve hours apart. The recap of `perturbations` had it too: "at a fixed local solar time" → "at fixed local solar times" (the first reader had already put its text right).
- `apsidal-rotation`: forward below 63.4° "and backward above it" → "and backward from there to 116.6°", where it turns forward again.

Changed so that someone who comes from another lesson can read the formula:

- `effective-potential` and `rotating-frame-potential` wrote U_eff, the lesson writes U. Now U everywhere, and r₁, r₂, x, y, M and m are explained.
- Symbols that were never named: r₁ and r₂ in `hohmann-transfer`; n₁ and n₂ in `synodic-period`; p and n in `j2-perturbation`; ρ in `orbital-decay`; z, ε and R in `coverage-footprint`; V_p in `gravity-assist`.

`bun run check --part orbits`: 0 errors, 0 warnings.

## The phone pages of the last three lessons

Looked through at 390 px (55 pages, taken after my edits to `gravity-assist` and before those to the other two). The site now breaks a long formula at its equals signs by itself, and every formula of the three lessons fits; none is cut. The one thing still wider than the screen is the table of distances in `three-body`, which fades at the edge and can be pushed sideways. The lines of text inside the simulators' drawings are small there (about 6 px high); that belongs to the figures.

## Files that are not mine

1. Optional, one small fault: in `src/widgets/orbits/cw-relative-motion.tsx` the line at the bottom, "Start: 2 km behind, same orbit: a free equilibrium.", is crossed by the dashed R-bar line. Old: `<line x1={SX(0)} y1={0} x2={SX(0)} y2={H} stroke={C.grid} strokeWidth={1.2} strokeDasharray="6 5" />`, new: the same with `y2={H - 18}`.
2. The first reader's note on `src/widgets/orbits/sun-sync-designer.tsx` (the marker's label on the curve) is out of date: the marker has no label any more.

Nothing is left to decide.
