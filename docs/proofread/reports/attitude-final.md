# Finishing pass: batch `attitude`

Files: content/08-attitude/01-rotations-3d.md … 07-attitude-actuators.md, glossary-attitude.yaml, the 15 drawings.
Brief: `briefs/7-finishing-pass.md`. Started 21 December 2026.

How I sampled: a scratch script printed six variants of every problem with the whole solution (the repository's
sampler prints the solution of the first variant only), and a second script drew 1,000 to 3,000 variants of every
numeric problem and looked for (1) a solution that prints no number its own checker would accept, (2) a missing
bracket ("+ -3", "2 · -3", "-1.2²"), (3) floating-point noise printed as a value ("6.12 × 10⁻¹⁷"), (4) an answer
that can fall so close to zero that the relative tolerance cannot be met. (3) and (4) are not seen by `arith.ts`.

## rotations-3d — finished

Consistency findings: none names this lesson. "round" → "around": 2 places (the cycle of axes; the platform dragged around).

Last pass's edits (5), each re-read in place: all right. One needed help: "Set the pitch to 90° in the figure" is
only true in the figure's yaw → pitch → roll order, and the paragraph before the figure has just told the reader to
change the order. (In roll → pitch → yaw the two sliders turn the same way, not opposite ways, and the nose is not
upright; in pitch → yaw → roll a pitch of 90° is not the lock at all.) Now "Put the figure back in the order
yaw → pitch → roll, set the pitch to 90°, and move the yaw slider, then the roll slider."

The figure against the words (`src/widgets/attitude/euler-angles.tsx`): it locks only at ±90°; at ±85° it reads
"3 (nearly 2)", which is what the lesson says ("close to it things are nearly as bad"). Two rings plus the rocket,
the slider names, the order names and "spinning about its upright nose, in opposite directions" all agree.

Errors in the prose:
- "Step the cycle on by one and the plane perpendicular to y is the z–x plane": on by one from z is x. It is back
  by one (z→y, x→z, y→x). Now "back by one".
- "The platform can't follow a rotation about the missing axis, so it gets dragged round": the platform is the part
  that is supposed to stay still; it is the rings that can't follow. Now "The rings can't follow …, so the platform
  gets dragged around with the vehicle".

Problems (what was printed → what is printed; false variants before → after):
- `body-to-ned`: at ψ = 135° with equal arms the answer was 2.2 × 10⁻¹⁶ m, and a learner who typed 0 was marked wrong
  (11 of 11,284 variants); 417 variants (3.7%) had |E| < 0.1 m, where ±2% is under 2 mm. Added `require: abs(east) >= 0.1`
  (allowed by brief 1: shown wrong by computation; every other variant is unchanged, because the draw is only
  repeated when the condition fails). The first prompt now says "(negative if it's to the west)": 11% of answers are
  negative. The north coordinate no longer prints "2.22 × 10⁻¹⁶".
- `roll-from-dcm`: at a roll of ±90° the *question* read "R33 = 5.550 × 10⁻¹⁷"; now "R33 = 0" (50 of 750 → 0).
- `nose-north-angle`: at a yaw of 90° the cosine printed as "3.062 × 10⁻¹⁷", now 0 (15 of 255 → 0). Angles over 100°
  printed to the whole degree ("139°" for 138.6°), outside the problem's own ±0.3°; now one decimal (about 14% → 0).
- `gimbal-lock-equivalent`: "has the same pitch and yaw ψ = 40°" could be read as the same yaw; now "the same pitch
  but a yaw of ψ = 40°".
- `arith.ts`: 0 before, 0 after.

Left: nothing.

## quaternions — finished

Consistency findings: none. "round" → "around": 8 places (prose, one caption, one rubric line).

Last pass's edit (the move of `double-cover-telemetry` to "The error a controller steers on"): right; its rubric and
solution are that section's last paragraph. No prose points to it.

Left by the editor: `composite-angle`'s solution wrote "w = cos(a/2)cos(b/2) − **a**·**b**". The editor called the clash of
a and **a** taste, but a and b (the two turn angles) are template names: the reader's prompt never defines them. Now
"w = w₁w₂ − **v**₁·**v**₂, and each scalar part is the cosine of half a turn", the letters the lesson itself uses.

Problems:
- `quat-from-axis-angle`: at 180° the scalar part printed as "6.12 × 10⁻¹⁷"; now 0 (4 of 132 → 0).
- `angle-between-attitudes`: "(0.9848)(0.9848) + (0.1736)(0.1389) = 0.9940" (it is 0.9939) and "2 arccos(0.9872) = 18.3°".
  The sum is now worked from the four-figure components the prompt gives, so the line is exact, and the angle has ≈
  (54 of 242 false sums and 16 false angles → 0). The answer is untouched.
- Printed unit quaternions: over every variant of both problems the squares of the printed components add to 1 within
  0.0011 (three figures) and 0.00011 (four figures), and every printed product s·n is right to the last figure.
- `nose-rise` with its negative axis component, six variants: every sign and bracket right.

Left: nothing.

## angular-velocity-kinematics — finished

Consistency findings: none. "round" → "around": 5 places (6 words).

Last pass's edits (3: the problem moved to the strapdown section, "a problem below" → "one of this lesson's practice
problems", "the last section" → "the final section"): all right. The moved problem needs exactly what its new section
has just taught (the update, then renormalizing), and no prose points to it.

Errors in the prose:
- "What the IMU hands over at each sample usually isn't the rate … Most IMUs report an angle increment." The chip in the
  reader's own IMU lab reports the rate, and so do nearly all cheap ones. Now "isn't always the rate. A cheap chip does
  report the rate, but the IMUs that guide rockets mostly report an *angle increment*".
- The bias example said a final pointing error of 0.83° "turns a velocity of 7.8 km/s by about 110 m/s". That is the
  error if the whole velocity had been gained at the final tilt; the tilt grows from zero as b·t, so the velocity error is
  ∫a·b·t dt, half of 110 m/s for a constant acceleration and 0.52 of it for a two-stage profile I integrated. Now
  "if the rocket gained its whole 7.8 km/s pointing that far off … ≈ 110 m/s, sideways. The error builds up from zero
  during the ascent, so the real figure is nearer half that, which is still far too much."
- "5 °/h = 5/3600 = 1.39 × 10⁻³ °/s": the middle step now has its unit (5/3600 °/s).

Problems:
- `first-order-under-rotation`: "2 arctan(0.0349066/2) = 0.03490304 rad" (0.034903056 from the figures shown), then a small
  difference of the two and a conversion "1.52 × 10⁻⁴ rad = 0.00869°" (0.00871°). The solution now works the subtraction in
  degrees, the unit of the answer, from the exact numbers: "α = 2 arctan(½ × 2 × π/180) = 1.999797°" and
  "2° − 1.999797° = 2.03 × 10⁻⁴°" (20 of 21 and 4 of 21 → 0; the subtraction reproduces the answer to three figures in
  all 21).
- `one-step-update`: the factors were printed to four figures and their products to five, so 0.6428 × 0.0013090 did not
  give the 8.4141 × 10⁻⁴ below it (209 of 312 variants off in the last figure, 96 by more than one). Now five in the
  factors and four in the products (9 of 312 off by one unit, a rounding tie). `arith.ts` cannot see this one: the
  products are inside a vector.
- Six variants of every signed problem read: every sign, bracket and the words round them agree.

Left: nothing. (`arith.ts --body` still lists "5 °/h = 5/3600 °/s": it does not know °/h from °/s. A false alarm.)

## inertia-tensor — finished

Consistency findings: the test rocket's pitch inertia (vehicles 29) asks nothing of this lesson: `hopper-wet-dry` gives
10,670 full and 6,400 dry, the numbers the finding wants the other lesson to follow. "round" → "around": 3 places.

Last pass's edits (4): all right (a roll torque comes from other hardware, so "the engine only has to turn it" had to
go; the two pointers to problems no longer name a place; the rubric's product of inertia is set in KaTeX).

Problems:
- `hopper-wet-dry`: "785.4/6400 = 0.123 rad/s² = 7.03 °/s²" (0.123 rad/s² is 7.05), "1885/6400 = 0.294" (0.2945). Now
  "785.40/6400 = 0.1227 rad/s² ≈ 7.03 °/s²" (24 of 112 → 5 of 112, each one unit in the fourth figure).
- The other five: 0 before, 0 after. Tensor entries keep their signs and brackets ("(−160)²", "(2000, −60, 0)") in
  every sample.

Checked by hand: the box's sideways angular momentum and its sign, the tensor's first row, the rotation of the product
of inertia, tan 2φ and which axis it belongs to, the box example (0.51°, 1.4°), 8,700/290/thirty times, Falcon 9's 240.

Left: nothing.

## eulers-equations — finished

Consistency findings: none. "round" → "around" or dropped: 7 places ("turns (I₃ − I₂) round into" is now "turns … into").

Last pass's edit (the pointer to the nutation problem): right.

Problems:
- `spin-drift-days`: "200 × 2.094 = 418.9" (418.8), "10 × 10⁻⁶/209.4 = 4.77 × 10⁻⁸" (4.78), and a missing bracket: "it
  takes 0.08727/2.12 × 10⁻⁸ s", which read as written is 4 × 10⁻¹⁰ s; and the quotient meant gave the printed days wrong
  in the last figure in 36% of variants (13% by more than one unit). Now "200 × 2.0944 ≈ 418.88",
  "10 × 10⁻⁶/209.44 ≈ 4.775 × 10⁻⁸", "0.087266/(2.122 × 10⁻⁸) s, or about 47.6 days" (1,185 of 5,610 → 0).
- `intermediate-growth`: "1.047 × √(…) = 0.867" (0.866); the spin rate now has five figures, 1.0472 (491 of 14,641 → 1).
- The other five: 0 before, 0 after.

The box figure's readouts (kinetic energy and |L| in per cent, the linear prediction) and its two arrows are what the
paragraph after it says. Both drawings agree with the text.

Recap: "so spinning spacecraft must spin about it" is stronger than the lesson's own rule, which allows a spin about the
minor axis for a short mission or with active control. Now "so a spacecraft stabilized passively by spin must spin about it".

Left: nothing.

## rocket-6dof — finished

Consistency findings: N4 (the speed is v): the table row, the α_w sentence, the hint of `mu-alpha-hopper`, the prompt of
`trim-gimbal` and the drawing. "max-q" → "Max-Q": 2 places. "round": none.

From the coordinator, applied after checking: the rule box said the bandwidth "must be several times √μ_α". The TVC lesson
derives the floor from a downward gain margin of 2: ω_c²/μ_α ≥ 2/cos φ − 1, which for a lead of 50 to 60° is
1.45 to 1.73 √μ_α, rounded up to 2. I get the same, so it is now "at least about twice √μ_α".

Last pass's edits: all right. `stuck-gimbal` sits in the section that teaches the linearized model, and no prose points to
it in its old place. "Well inside the ±8° limit": the largest gimbal angle over all variants of `trim-gimbal` is 2.22°.

Error in the prose: jet damping of "12 kg/s × (3.8 m)²" was given as 180 N·m; it is 173 (177 with the unrounded flow).
Now "about 175 N·m", twice; "a ninth of a degree of gimbal" still holds.

Problems:
- `mu-alpha-hopper`: "1240 × 1.131 × 2 = 2806" (2805) → "1240.3 × 1.1310 × 2 ≈ 2806", and ≈ in the line below it
  (21 of 55 → 0).
- `trim-gimbal`: "−0.346/10 × 7.64° = −0.265°" (−0.264) → "−0.3464/10 × 7.639° ≈ −0.265°" (172 of 360 → 0).
- `stuck-gimbal`: `arith.ts` lists all 450 variants because it cannot read arcosh. Worked by a script of my own: 0 of 450 off.

The pitch-plane figure's readouts (balance at −0.31° of gimbal, the time to double) agree with the text.

Left: nothing.

## attitude-actuators — finished

Consistency findings: hydrazine's Isp of 200 to 230 s is inside the ruled range, so nothing to do. The last pass changed
nothing here. "round" → "around": 2 places.

Example: "2√(0.524 × 40/0.02) = 2√1,047": it is 1,048 (the answer, 64.7 s, was right).

Problems:
- `wheel-speed`: "0.934/0.01 = 93.42 rad/s" (93.40) → "0.93417/0.01 = 93.42 rad/s", and ≈ before the rpm (681 of 720 → 0;
  the rpm are off by one unit in 25 of 720 when worked from the four figures shown, which the ≈ covers).
- `magnetorquer-dump`: "0.2/0.00112 = 177.8 s" (178.6): the torque was cut to three figures although it has at most four.
  It is now printed whole, so both steps are exact (0 of 684 off).
- `limit-cycle-rate`: "1.79 × 10⁻⁶ rad/s = 1.02 × 10⁻⁴ °/s" (1.03) → four figures in the rate and ≈ (301 of 1,330 off →
  41, each by one unit).
- `desat-propellant`: = → ≈, because 9.807 stands for 9.80665 (37 of 1,463 off by one unit). A fourth figure in the
  kilograms would have made it worse (253), so it keeps three.
- `slew-time`: 0 before, 0 after. `slew-time-expression` and `actuator-choice` read: right.
- `arith.ts` still lists the rad/s → rpm, s → min and kg → g steps: it does not know those units. Checked by script.

The momentum-exchange figure's sliders, buttons and numbers (67 s against 65 s, 0.5 N·m·s, a push of 0.15 N·m·s) are what
the lesson says.

Left: nothing.

## The drawings (15, all rendered in the site's fonts and looked at)

- `inertia-tensor-slender-rocket`: "roll axis" ran 4 px past the frame. The axis line is 12 units shorter and the label moved in.
- `inertia-tensor-ellipsoid`: "semi-axes √(2T / I)" lay below the frame; the box is 14 units taller. "here L ∥ ω" came out
  as a speck in the site's font; now "here L is along ω".
- `rocket-6dof-pitch-plane`: V → v; "θ = α" was crossed by the thrust's dashed line and "l_cg sin δ" by a dimension tick,
  both moved clear; the tail of the thrust arrow was cut off by the frame, so the box is 12 units taller.
- `rotations-3d-yaw-pitch-roll`: "y_b" in the last panel was crossed by a dashed line; moved clear.
- Alt text and titles that printed "l_cp", "l_cg" and "Omega_g" now say "l cp", "l cg" and "omega g" (two drawings).

## glossary-attitude — finished

All 44 entries read. N4: V → v in `normal-force-slope`. "round" → "around": 2 (`slerp`, `double-cover`).

Last pass's edits: the wording is right, but two needed a repair. The glossary page lifts the opening equation of `long`
to the top when it equals `formula:`, so once the formulas had been added `pitch-plane-model` went on "with μ_c = …" and
`control-moment-gyroscope` "acting on the wheel; …", half a sentence each (the second also repeated its own `short`).
Both are now whole sentences. The four `formula:` lines still equal the equation they stand for.

Errors:
- `spin-stabilization`: "It must spin about its axis of maximum inertia" → "To stay stable without active control, it must …".
  The entry speaks of stages too, and the lesson's rule lets a long stage spin about its long axis with active control.
- `reaction-wheel`: "momentum wheel" was listed as another name for it. It is a different use: a wheel kept at a high steady
  speed for stiffness. The name is gone from `aka` and a sentence in `long` says what it is.

## The interactive figures, checked again

The pass over the figures (`fig-attitude-control-final.md`) changed all five of this part's figures while I was working.
I read its changes against the lessons: every control, order name, readout and arrow the lessons mention is still there and
does what they say, and the wheel figure, which now times its slew by running it, shows 67.3 s for 30° (the lesson: 67 s).
No sentence needed a change.

## Changes wanted in files that are not mine

Two glossary entries go on with half a sentence once the page has lifted their equation to the top (a script over all
1,024 entries found these two and the two of mine above, no others):
- `content/04-flight/glossary-flight-2.yaml`, `static-margin`: "with $x$ measured aft from the nose and $d$ the body
  diameter. The restoring moment" → "Here $x$ is measured aft from the nose and $d$ is the body diameter. The restoring moment".
- `content/10-orbits/glossary-orbits-3.yaml`, `capture-burn`: "where $v_\text{orbit}(r_p)$ is the periapsis speed of the
  desired capture orbit." → "Here $v_\text{orbit}(r_p)$ is the periapsis speed of the desired capture orbit."

Two drawings draw outside their own box, which a phone cuts off (every drawing in the course was measured; both changes
were tried on a copy and looked at):
- `content/09-control/figures/estimation-filters-blend.svg`: the axis and the curves run 32 units past the right edge.
  `viewBox="0 0 680 260"` → `viewBox="0 0 720 260"`.
- `content/10-orbits/figures/gravity-assist-two-frames.svg`: the dotted circle runs 19 units below the box.
  `viewBox="0 0 680 330"` → `viewBox="0 0 680 352"`.

## Summary

- Finished: all 7 lessons, the glossary and the 15 drawings. Not finished: nothing.
- Consistency findings that touch these files: 5. Two needed a change (N4; Max-Q), three needed none (hydrazine's Isp, the
  test rocket's pitch inertia, N8). Also applied: the bandwidth sentence and the two drawings the coordinator sent.
- Last-pass edits repaired: 3 (one in rotations-3d, two in the glossary). The rest were right.
- Problems corrected: 18 of 46 (body-to-ned, roll-from-dcm, nose-north-angle, gimbal-lock-equivalent; quat-from-axis-angle,
  composite-angle, angle-between-attitudes; first-order-under-rotation, one-step-update; hopper-wet-dry; spin-drift-days,
  intermediate-growth; mu-alpha-hopper, trim-gimbal; wheel-speed, desat-propellant, magnetorquer-dump, limit-cycle-rate).
  No id, answer, unit, level, quick flag or tolerance was touched. One `require` was added, to `body-to-ned`: see there.
- Checks: `bun run check --part attitude` gives 0 errors and 0 warnings, run after the last edit; `arith.ts` is clean but for
  the false alarms named above and single-unit rounding ties; every numeric problem prints an answer its own checker
  accepts (1,500 variants each).
- Needs a decision: nothing.
