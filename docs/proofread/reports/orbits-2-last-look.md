# orbits-2: the last look (21 December 2026)

## Where I stopped

Paused on 21 December 2026 at 18:10, at the user's request, between two lessons. Nothing is half made: every lesson and drawing I touched is whole, and `bun run check --lesson <id>` gives 0 errors and 0 warnings for each of them (and for the whole part). Nothing was committed by me.

| File | State |
|---|---|
| `09-rendezvous.md`, `10-perturbations.md`, `11-orbit-zoo.md`, `12-interplanetary.md`, `13-lamberts-porkchop.md` and their drawings | read to the end, all problems worked, fixed (sections below) |
| `14-gravity-assist.md` | **not read**, from line 1 on |
| `15-three-body.md` | **not read**, from line 1 on |
| `16-lab-orbit-sandbox.md` | **not read**, from line 1 on |
| `glossary-orbits-2.yaml`, `glossary-orbits-3.yaml` | **not read** (I only searched them for the word "mask") |

**Next step:** `content/10-orbits/14-gravity-assist.md`, line 1 (its first section, "A tennis ball and a truck", starts at line 28): look at the finished pages `<scratch>/pages/gravity-assist/page-01.png` to `page-10.png` (phone: `…/pages-phone/`), the two large drawings and the phone pages, then read the Markdown, then `bun scripts/content.ts sample gravity-assist --n 1`. After it `three-body` (11 pages), `lab-orbit-sandbox` (15 pages), and the two glossaries against all eight lessons, ending with `bun run check --part orbits`. The task itself is `docs/proofread/briefs/9-last-look.md`, batch `orbits-2`. If the pictures in the scratch folder are gone, they have to be made again; no edit depends on them.

**Not yet seen by anyone:** the page pictures were taken before my edits. I pictured the four changed drawings again, but the formulas I broke into lines and the density table I turned have only been through `bun run check`. Worth one glance on a real page: the key boxes of `orbit-zoo` and `interplanetary`, and the density table in `perturbations`.

**Where to look first in the three unread lessons:** lines with several equations in one row, which is where a phone cuts one off without a sign (line numbers of today): `14-gravity-assist.md` 44, 112, 126, 212, 216, 361; `15-three-body.md` 126, 194, 281; `16-lab-orbit-sandbox.md` 227, 270.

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

## Files that are not mine

Two small layout faults in figures, neither urgent, no exact edit worked out:

- `src/widgets/orbits/cw-relative-motion.tsx`: the line at the bottom, "Start: 2 km behind, same orbit: a free equilibrium.", crosses the dashed R-bar line.
- `src/widgets/orbits/sun-sync-designer.tsx`: the marker's label "0.00°/day" lies on the curve and on the dashed line; on a phone "Sun-synchronous" lies on the curve too.
