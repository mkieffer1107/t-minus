# Editor's report: batch mechanics-1

Files: content/01-mechanics/01-units-estimation.md … 07-gravitation.md, glossary-mech-1.yaml, glossary-mech-2.yaml.
Each lesson passes `bun run check --lesson <id>` with 0 errors, 0 warnings after its edits (glossaries: `--part mechanics`).

## units-estimation

Open items
- L243–247 and L294, the Falcon 9 flow estimate printed as "≈ 2.7×10³ kg/s" / "about 2.7 t/s". DECIDED: wrong rounding, fixed to 2.8.
  Evidence: the estimate's own arithmetic is 7.7×10⁶ / 2.8×10³ = 2,750 exactly, and the published figures give 7,607 kN / (282 s × 9.80665) = 2,750.7 kg/s;
  to two figures both are 2.8 under round-half-up and round-half-even alike. The decisive place is L294, in the section on how to quote figures,
  which set "about 2.7 t/s" (honest) against "2,751.3 kg/s" (too precise) although 2,751.3 rounds to 2.8.
  Changed: L243 `\approx 2.7\times10^{3}` → `\approx 2.8\times10^{3}`; L245 "about 2.7 metric tons" → "about 2.8 metric tons" (2,800/9 = 311, still "300 kg/s for each of the nine engines");
  L247 `411 / 2.7 \approx 150` → `411 / 2.8 \approx 150` (146.8, still 150 s and "two and a half minutes to MECO"); L294 "about 2.7 t/s" → "about 2.8 t/s".
  Knock-on in my batch: vectors-kinematics L106 (below). Outside my batch: see "Outside my batch" at the end (thrust L386 says "about 2.7 metric tons").
- L257 "We used one rough density and rounded π". LEFT. The area π(1.83)² ≈ 10.5 is what you get with π = 3.14, so the sentence is a fair
  description of the rough working; it is not wrong, and rewording it is taste.

Problem placement: all seven problems sit in the section that teaches them (force-combination in Dimensions; the four conversions in The other units;
tank-length in Estimating; sig-figs-burn in How many figures). Nothing moved.
Prose pointing at problems: none. Symbols outside math: none. Several prompts: lbf-to-newtons, solution reads right under both. Negative values: none possible.

## vectors-kinematics

Open items
- L174 "The small difference comes from the extra height of a real orbit and from the approximations we made here." DECIDED: fixed, the second
  source was wrong. √(gR) is exactly the surface circular speed (the x²/(2R) expansion and the fixed direction of g are exact in the limit the argument
  uses; over one second their error is (x/R)² ≈ 1.5×10⁻⁶). The whole gap from 7.91 to 7.79 km/s (√(μ/r) at 200 km) is height; using g = 9.81 rather
  than μ/R² = 9.82 accounts for 4 m/s of the 118. Now "The small difference comes from the extra height of a real orbit."
- Problem `falling-orbit`, solution: `\sqrt{ {{g}} \times {{R}}\times10^3 } = {{v:3}}\,\text{km/s}` equated 7,906 (a bare number) with 7.91 km/s.
  DECIDED: fixed by putting the units in the radicand, `\sqrt{ {{g}}\,\text{m/s}^2 \times {{R}}\times10^3\,\text{m} }`, so the line is a true equation
  (√(m²/s²) = m/s, and 7,906 m/s = 7.91 km/s). Sampled: renders "√(9.81 m/s² × 6371×10³ m) = 7.91 km/s".
- Problem `falling-orbit`, prompt: "fired horizontally from the surface of {{body}} …, above any atmosphere" contradicts itself for Earth and Mars.
  DECIDED: fixed, now "…, ignoring any atmosphere." (reads right for all three cases).

Other fixes
- L106 "The engines burn about 2.7 t of propellant every second" → "about 2.8 t", to agree with units-estimation (2,750 kg/s). The claim that follows,
  "a creeps up, by roughly 10% over these seven seconds", still holds: with 2.8 t/s the acceleration rises from 4.05 to 4.56 m/s² (13%).

Problem placement: all seven in the right sections (velocity-components in Vectors; apogee-expression, coast-range, falling-orbit, projectile-explain in
Two independent problems, which derives the apogee and the curvature argument; earth-rotation, exhaust-ground-frame in Relative velocity). Nothing moved.
Prose pointing at problems: none. Symbols outside math: none. Several prompts: velocity-components reads right under both.
Negative values: exhaust-ground-frame's {{vg}} is always negative but only ever follows "=", so it prints "= −2,500 m/s"; fine.

## newtons-laws

Open items
- `weightless-iss` sat in "Along the path and across it" but tests the g-load and proper acceleration of "Weight, mass and what we feel".
  DECIDED: MOVED, whole and unchanged, from "Along the path and across it" to the end of "Weight, mass and what we feel" (after hopper-hover).
  Sample now reports section "weight-mass-and-what-we-feel".
- L40, the cut-free figure: the text listed "everything that touches the vehicle: the pad, the clamps and the exhaust" and then said each thing it
  touched becomes a force, but no pad force is drawn. DECIDED: fixed the text to match the drawing. In
  content/01-mechanics/figures/newtons-laws-cut-free.svg the vehicle does not touch the pad at all: it hangs in the two L-shaped clamps, and its nozzle
  sits over the gap between the two pad blocks (x 112–148). So the pad touches only the clamps, and the only forces are F, W and H, which is also what
  the example below assumes (F − W − H = 0, no normal force). Now "with everything that touches the vehicle: the clamps, which hold it to the pad, and
  the exhaust."

Other fixes
- L264 (`weightless-iss` solution, language): "a small residual is left over, from the thin air drag at that altitude, and because only the station's
  center of mass is in exactly free fall, so …" → "…, partly from the thin air drag at that altitude, and partly because only …", so the two sources read
  as two sources.

Problem placement after the move: liftoff-acceleration, hold-down-force in Thrust-to-weight; apparent-weight, g-load-limit, hopper-hover, weightless-iss in
Weight, mass and what we feel; tilted-path in Along the path. Prose pointing at problems: none ("the figure above" at L265 is the free-body widget, which
has the flight-path-angle slider). Symbols outside math: none. Several prompts: liftoff-acceleration, hold-down-force read right under both.
Negative values: none possible (the `require` lines keep F/W between 1.1 and 2.2 in liftoff-acceleration and H > 300 kN in hold-down-force).

## momentum-impulse

Open items
- Stage-separation example (L169–181): 28 t + 126.5 t = 154.5 t at separation, while newtons-laws L162 has "about 138 t of vehicle" just before MECO.
  DECIDED: LEFT, both. They are the two book-keepings the course itself warns about, and each is tied to other material:
  (a) 138 t = 549 − 411 is the published liftoff mass less the first-stage propellant, and it is what the free-body-rocket widget computes
      (src/widgets/mechanics/free-body-rocket.tsx: M0 = 549, MP = 411, so 5.62 g at 100% burned, the "about 5.6 g" the lesson quotes);
  (b) 126.5 t = 111.5 t of second stage + a 15 t payload is the course's standard stack, used the same way in anatomy-of-a-rocket L117–121 and
      staging L153–157 (staging adds them up to 563 t on the pad and explains the gap to 549 t).
  anatomy-of-a-rocket L48 already tells the reader that 549 t and the sum of the parts with a payload differ "by anything from a few metric tons to
  about twenty, depending on the payload". Changing 138 would break the widget's 5.6 g; changing 126.5 would break two other lessons.
- `push-on-exhaust` sat in "The center of mass", which teaches neither its momentum argument nor the air point. DECIDED: MOVED, whole, from "The center of
  mass" to the end of "Conservation of momentum" (after separation-speed). That section builds exactly the argument the rubric asks for: the
  thrower and the thrown get equal and opposite momentum through a third-law pair, "and so are … an engine and its exhaust". (The opening think block
  also covers it, but it is the untitled intro, and the problem asks for the momentum argument.) Sample reports section "conservation-of-momentum".

Other fixes (several prompts, one rubric)
- `push-on-exhaust` rubric 3 graded "Air plays no part in the thrust…", which only prompt 1 asks about; under prompt 2 ("how a rocket accelerates in
  empty space") a correct answer would miss it. Now begins "Nothing outside the rocket is needed." so it grades what both prompts ask.
- `push-on-exhaust` solution: prompt 2 asks why the exhaust "has to leave in the opposite direction"; the solution said only "the rocket must have gained
  exactly as much momentum forward". Now "… exactly as much momentum the other way, forward."

Problem placement after the move: constant-impulse, thrust-curve in Momentum and impulse; separation-speed, push-on-exhaust in Conservation; three-throws,
one-big-throw in One throw at a time; tether-meeting in The center of mass. Prose pointing at problems: none ("the thrust curve below" is the table,
"the figure below" the widget). Symbols outside math: none. Several prompts: constant-impulse fine. Negative values: none (v1 is printed as a
magnitude after "recoils backward at").

## work-energy

Open items
- `propulsive-efficiency` sat after the recap, so in "Energy per kilogram: why the mass ratio is large", but η = 2x/(1 + x²) is derived in "Matching the
  vehicle to its exhaust". DECIDED: MOVED, whole and unchanged, from "Energy per kilogram…" to the end of "Matching the vehicle to its exhaust".
- `kinetic-per-kg` (quick) sat in "Potential energy, conservative forces and the energy ledger", but ½mv² is taught in "Work, kinetic energy and the
  theorem that links them"; the ledger section is about potential energy and dissipation. DECIDED: MOVED, whole and unchanged, from "Potential energy…"
  to the end of "Work, kinetic energy and the theorem…" (after the think block). As a quick problem it now shows inline there; no prose referred to it
  at either place, and its solution only points back at the opening's 33 MJ/kg. Samples confirm both sections. The diff is pure moves (no line changed).
- L83 "about 33 metric tons of TNT": 140 GJ / 4.184 GJ = 33.5 (33.6 from the unrounded 140.6 GJ). LEFT: it follows from the 140 GJ the example prints
  one line up, and "about 33" is right for that.

Problem placement after the moves: kinetic-per-kg in Work and kinetic energy; reentry-energy in Potential energy (energy dissipated); jet-power,
jet-power-symbolic in Power; propulsive-efficiency in Matching; ledger-explain after the recap, in Energy per kilogram, which is where the 33 vs 10 MJ/kg
puzzle is resolved. Prose pointing at problems: none. Symbols outside math: none (the `notes:` line with "ve^2" is authoring metadata, not printed).
Several prompts: kinetic-per-kg reads right under both. Negative values: none possible.

## circular-motion

Open items
- `centrifugal-at-pad` and `launch-east-explain` sat after the recap, in "Spin as an engineering tool", but teach "Centrifugal and Coriolis on the
  Earth" (Ω²R at the surface; the launch-site rule with the westward penalty 2×465 cos φ). DECIDED: MOVED both, whole and unchanged, in their original
  order, from "Spin as an engineering tool" to the end of "Centrifugal and Coriolis on the Earth" (after the "Where launch sites are placed" rule, which
  launch-east-explain's third rubric point leans on). Samples report section "centrifugal-and-coriolis-on-the-earth" for both.
- Vandenberg "due east" in three problems. DECIDED: fixed by rewording prompt/solution text only; the `cases` rows (problem data) are unchanged.
  Evidence: Vandenberg launches south over the Pacific into polar and sun-synchronous orbits, and the course itself says so later
  (launch-windows L335: "Vandenberg, in California, launches south over the Pacific…"; L156–160 works a Vandenberg launch going just west of south).
  - `rotation-bonus` prompt 2: "A rocket launches due east from {{site}}" → "A rocket stands on the pad at {{site}}" (true for every case; the solution is
    about the pad's speed anyway).
  - `ground-speed-needed` prompt: "flying due east from {{site}} (latitude …)" → "flying due east from the latitude of {{site}} (…)", which makes the
    calculation about the latitude and no longer claims a due-east launch from Vandenberg or Baikonur.
  - `launch-east-explain`: prompt "than from Vandenberg ($35^\circ$ N)" → "than from a site at $35^\circ$ N"; solution "about 0.82 at Vandenberg" →
    "about 0.82 at $35^\circ$ N". Numbers unchanged (cos 35° = 0.819; 465 × 0.819 = 381, "about 380"; 463 − 381 = 82, "roughly 80").
- Latitude written $\varphi$ here and $\phi$ in vectors-kinematics; Earth's rate Ω here and ω in vectors-kinematics and newtons-laws. DECIDED: LEFT.
  Same letter in two glyphs, each lesson consistent with itself, and this lesson's \varphi matches its own drawing
  (figures/circular-motion-latitude.svg labels the latitude φ, U+03C6, the looped form). The switch to Ω is explained at L57.

Other fixes
- `centrifugal-at-pad`, `unit: mm/s^2` → `unit: mm/s²`. The unit field is printed raw beside the answer box (src/app/content/ProblemCard.tsx:150), so the
  caret would have shown. (Symbols outside math.)
- `centrifugal-at-pad` solution: `({{w:4}})^2 (6.378\times10^6)\cos^2(…) = {{aR:4}}\,\text{mm/s}^2` equated 0.0339 (m/s², units unstated) with
  33.92 mm/s². Units added: `({{w:4}}\,\text{rad/s})^2 (6.378\times10^6\,\text{m})`. Also "one of the reasons the gravitational acceleration at the
  surface depends on latitude" → "one of the reasons the $g$ measured at the surface depends on latitude": the centrifugal term changes the measured g,
  not the gravitational acceleration μ/r², a distinction the gravitation lesson's note (L102) draws.
- `centripetal-from-rpm` prompt 2 (several prompts, one solution): "How many $g_0$ does the rider experience?" Under the course's own definition of
  g-load (newtons-laws), a rider in a centrifuge on Earth feels the seat holding up their weight as well, √(a_c² + g0²), which for the low end of the
  range (3 m at 10 rpm: a_c = 0.34 g0) is 1.05 g0, not the expected 0.34. The solution computes only ω²r. Now "How large is the rider's centripetal
  acceleration, in units of $g_0$?", which is what the answer and the solution give.

Problem placement after the moves: centripetal-from-rpm, surface-orbit in Uniform circular motion; rotation-bonus, ground-speed-needed,
centrifugal-at-pad, launch-east-explain in Centrifugal and Coriolis on the Earth; artificial-g, station-feet-head after the recap, in Spin as an
engineering tool, which teaches both. Prose pointing at problems: none. Negative values: none possible.

## gravitation

Open items
- Energy table L329–332, −58.9 + 29.4 printed as −29.4. DECIDED: LEFT. Each entry is correctly rounded (−μ/r = −58.87, ½v² = 29.43 for the exact
  circular speed, ε = −μ/2r = −29.43), and no correct rounding can make the row add: the total is exactly half the potential, which L327 says in words.
- L51 "the ratio 9.81/0.00272 is 3,600, within about one percent of the prediction". DECIDED: LEFT. 9.81/0.00272 = 3,607 (3,600.4 with the unrounded
  a = 0.0027247 m/s²), which is 3,600 to two figures; and against the prediction for the real distance, (384,400/6,371)² = 3,640, it is 0.9% off.
  Both readings of "within about one percent" are true.
- L340–341 "sounding rocket" used without explanation (it is in no glossary and this is its first use in the course; four later lessons use it bare).
  DECIDED: fixed, AUTHORING §3 rule 11 (define the standard term on first use). The example now opens "A sounding rocket is a research rocket that
  carries instruments straight up and lets them fall back. This one's motor burns out 100 km up, …".

Problem placement: g-at-altitude, altitude-for-g-fraction in The gravitational parameter; circular-speed, orbit-period in Falling around the planet;
coast-altitude in Energy per kilogram (with the sounding-rocket example); speed-far-away, departure-burn, escape-is-not-a-barrier after the recap, in
Escape velocity, which teaches all three. Nothing moved. Quick problems: two (g-at-altitude, circular-speed).
Prose pointing at problems: none ("the next section" at L98 and L217 are sections and point right). Symbols outside math: none.
Several prompts: g-at-altitude and circular-speed fine; escape-is-not-a-barrier, as fixed by the first reader, reads right under both prompts, and each
rubric line is part of a full answer to either. Negative values: ε is negative but is printed only after "=" ({{epsMJ:4}}) or through negeps.

## Printed arithmetic in solutions (all seven lessons)

Not a first-reader item; found while checking that nothing prints wrong. Method: a script (scratchpad m1/arith2.ts) enumerates EVERY parameter
combination of every problem (not a sample of seeds), renders prompt, hints and solution with the app's own `interpolate`/`formatNumber`, and
recomputes each displayed "a × b = c", "a − b = c", "a + b = c", "\frac{a}{b} = c" from the numbers as printed. Lesson prose and both glossaries
were checked the same way (m1/body.ts): clean. Main cause: a solution printing a rounded constant (9.81, 9.807, 4.448, 0.4536) while the
derived value uses the exact one (g0 = 9.80665, 4.4482216, 0.45359237), so the printed product is false in its last digit; second cause, a coarse
intermediate (3-figure area, 2-decimal speed) combined with finer numbers. Answers, derived expressions and tolerances are untouched; only the
constant or the number format in solution text changed. Counts are variants printing a false line, before → after.
- units-estimation `lbf-to-newtons` L152: "510 lbf × 4.448 = 2269 N" (510 × 4.448 = 2268.5). Constant shown as 4.44822. 54/332 → 0/332.
- units-estimation `isp-from-lbf` L193–195: "155,000 × 4.448 = 689,500" (689,440), "570 × 0.4536 = 258.5" (258.55), and
  "667,200/(254.0 × 9.807) = 267.9" (267.85). Now the exact definitions, which are also what makes the solution's point that the constants cancel:
  `{{F}} \times 4.4482216 = {{Fn:.0f}}`, `{{mdot}} \times 0.45359237 = {{mn:.3f}}`, `\frac{…}{… \times 9.80665} = {{ratio:4}}`
  (ratio = F/ṁ, equal to isp by definition; it also removes a tie where the line printed 281.2 and the next sentence 281.3, as 180,000/640 = 281.25).
  85 + 15 + 69 of 255 → 0/255. The coordinator's variants scan flags "4.4482216" as float-garbage: a false positive, it's the glossary's value.
- units-estimation `orbiter-impulse` L215–217: "80 × 4.448 = 355.9" (355.84) and "1023 − 230 = 793.1". Now `\times 4.44822 = {{true:.1f}}` and
  `{{true:.1f}} - {{J}} = {{missing:.1f}}`. 12/39 → 0/39.
- units-estimation `tank-length` L283, L287: "120/10.8 = 11.2" (11.1): the area was printed to 3 figures. Now `{{area:5}}`, which is what the
  lesson's own rule says (L294: carry two or three extra digits through intermediate steps). 370/1040 → 6/1040; the 6 left are near-ties within
  the printed precision (270/13.203 = 20.4498 printed 20.5; true L = 20.4506).
- newtons-laws `hold-down-force` L130, L134: "160 × 9.81 = 1569" (1569.6) and "2500 − 1569 = 930.9". Now `\times 9.80665` and `{{H:.0f}}`
  (9.807 still left 106 wrong). 899 + 245 of 1048 → 0/1048.
- newtons-laws `hopper-hover` L244: "1600 × 9.81 = 15,690" (15,696). Now `\times 9.807`. 9/15 → 0/15.
- work-energy `jet-power` L180: "370 × 9.807 = 3628" (3628.6). Now `\times9.80665`. 25/450 → 0/450.
- gravitation `altitude-for-g-fraction` L158: "1.054 × 6371 = 6,716" (6,715). Now `{{ratio:5}}`. 6/15 → 0/15.
- gravitation `departure-burn` L514–522: "11.19 − 7.788 = 3.41" (3.40): v was printed to 2 decimals and v_circ to 3. Now v_esc and v both `.3f`
  (v_esc too, so the √ line keeps its precision). 63/289 → 0/289 on the Δv line.
- gravitation `coast-altitude` L398, L400: "3.986e14/5.998e7 = 6645 km" (6645.5) and, for fast rockets, "8197 − 6371 = 1830". Now `{{negeps:e4}}`
  and `{{hmax:.0f}}`. 34/130 → 4/130 near-ties on the first; the second now always prints the exact difference.
LEFT (ordinary rounding of two rounded intermediates, off by one in the last digit; no format removes it, I tried):
- gravitation `coast-altitude` L394, "2.531 − 61.13 = −58.59" and similar, 11/130 (.2f gave 21, .3f gave 12).
- vectors-kinematics `coast-range` L221, "1034 × 163.8 = 169.3 km (after dividing by 1000)", 62/144, both factors are 4-figure intermediates.
- work-energy `jet-power` L182, ½(F×10³)(v_e) shown with v_e rounded to the meter, occasional last-digit tie.
Every lesson still passes `bun run check --lesson <id>` (0 errors, 0 warnings); samples of each changed problem read correctly.

## glossary-mech-1.yaml

Nothing left open by the first reader (they fixed pound-force). Checked: `short` fields hold no subscripts or powers outside math; the pound-force
entry agrees with the solutions above (4.4482216 N to eight figures; 0.45359237 kg × 9.80665 m/s²). No change.

## glossary-mech-2.yaml

- `conservative-force` short: "so it can be written as the gradient of a potential energy" → "so it can be written as minus the gradient of a
  potential energy, $\mathbf F = -\nabla U$". The first reader left this as loose; it is the smallest change that makes the entry agree with
  work-energy L80, which defines U by $\mathbf F = -\nabla U$, and the sign is the physics (the force points downhill in U).
  `bun run check --part mechanics`: 0 errors, 0 warnings.
- First reader's fixes checked and stand: kinetic-energy (29.4 MJ/kg = ½(7.67 km/s)² holds in the Earth-centered frame, not relative to the
  ground), hydrostatic-pressure (the head n·ρ·g0·h of a draining tank falls through the burn, since n·h ∝ m_p/(m_p + m_rest)), and
  coriolis-effect "westward" (−2Ω×v: horizontal motion goes right in the northern hemisphere, a rising body drifts west, as the entry says).

## Outside my batch (not touched)

- content/03-propulsion/01-thrust.md L386: "about 2.7 metric tons of propellant every second" for Falcon 9's first stage. 7,607 kN / (282 s × 9.80665)
  = 2,750.7 kg/s, so "about 2.8", as units-estimation and vectors-kinematics now say (falcon9-case-study L217 already uses 2,751 kg/s).
- content/01-mechanics/10-fluids.md L26 (first reader's item): "Near the end of the first-stage burn, when the g-load has climbed to 3 or more, the
  same column adds about 5 bar" is true for a full column (an upper-stage tank), not for the first stage's own tanks, which are nearly empty then.
- content/05-structures/07-vibrations-modes.md L158: "At burnout the stack has a mass of about 155 t", where newtons-laws has 549 − 411 = 138 t.
  155 t matches the other bookkeeping (momentum-impulse's separation example, 28 + 126.5 = 154.5 t with a 15 t payload and the landing
  reserve), but it is set against 549 t at liftoff, which belongs to the first one (549 + 14 = 563 t would be the matching liftoff mass, as in
  staging). Already on the coordinator's list; I did not touch it.
- The rounded-constant pattern above (text shows 9.81 or 4.448, the derived value uses g0 or 4.4482216) is likely in other batches too; the
  scratchpad script m1/arith2.ts takes a lesson id and lists every false printed line.
- No `## ` heading in my batch needs changing.

## Summary

Open items from the first reader: 18. Acted on 11: fixed in the text 7 (units 2.7→2.8 t/s; vectors "approximations" sentence; falling-orbit units;
newtons L40 cut-free text; Vandenberg "due east" in three problems; gravitation "sounding rocket" defined; glossary conservative-force sign), and
4 settled by moving 6 problems. Left with evidence 6 (rounded π; 138 t vs 154.5 t; 33 t of TNT; φ/ϕ and Ω/ω; the energy table's rounding;
"9.81/0.00272 is 3,600"). Outside my batch 1 (fluids L26), listed with the others below.
Problems moved (6), each whole and unchanged, to the end of the right section:
  newtons-laws `weightless-iss` (Along the path → Weight, mass and what we feel); momentum-impulse `push-on-exhaust` (The center of mass →
  Conservation of momentum); work-energy `kinetic-per-kg` (Potential energy… → Work, kinetic energy…) and `propulsive-efficiency` (Energy per
  kilogram → Matching the vehicle to its exhaust); circular-motion `centrifugal-at-pad` and `launch-east-explain` (Spin as an engineering tool →
  Centrifugal and Coriolis on the Earth).
Other fixes: vectors L106 2.7→2.8 t; falling-orbit prompt "above"→"ignoring any atmosphere"; weightless-iss solution wording; push-on-exhaust
rubric and solution (read right under both prompts); centripetal-from-rpm prompt 2; centrifugal-at-pad unit `mm/s^2`→`mm/s²`, units in its
solution, "the g measured"; printed arithmetic in 10 problems (section above).
Most serious: (1) centripetal-from-rpm prompt 2 asked what the rider "experiences", which by the course's own g-load includes gravity, so a correct
answer was marked wrong at low spin (1.05 g0 against an expected 0.34); (2) solutions printing false arithmetic, e.g. hold-down-force in 899 of 1,048
variants ("160 × 9.81 = 1569"); (3) the sig-figs section held up "about 2.7 t/s" as the honest rounding of 2,751.3 kg/s.
Undecided: nothing in the batch. Checks: every lesson `bun run check --lesson <id>` and `bun run check --part mechanics` give 0 errors, 0 warnings;
`## ` headings, ids, frontmatter and quick counts are unchanged against HEAD.
