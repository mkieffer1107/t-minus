# fig-attitude-control: editor's report

I settled all seven "For the editor" items and re-read the proofreader's five wording changes. I made six changes in six files on my list and added one test file. No lesson sentence needs changing.

## 1. momentum-exchange: the slew took 70.3 s against the 66.9 s shown beside it (fixed)

**Found.** The proofreader was right. I stepped the model the way the figure does (dt × WARP a frame, at 30, 60 and 120 fps). At 60 fps the 30° slew coasts from 26.8 to 41.5 s, reaches "holding" at 70.33 s and is at rest at 71.33 s. So the readout counted "67 of 66.9 s", "68 …", "69 …", "70 of 66.9 s".

The 66.9 s is the right number. It is the minimum time for a body limited to 0.02 N·m and 0.5 N·m·s, the lesson's 25 + 16.9 + 25 s, and the lesson says "67 s in all" for this figure (07-attitude-actuators.md l.110). The 3.4 s extra came from the controller, not from the physics:

- The rate loop's time constant, `LOOP = 0.25` s, left the body running about a·LOOP ahead of the braking curve. A 4% torque margin (`PROFILE = 0.96`) cannot absorb a fixed rate excess as the rate falls toward zero.
- From about 2° to go, the body could not stop in time even at full torque. It arrived at 65.9 s, still turning at 0.03°/s, and overshot by 0.021°.
- It then crept back for about 4 s, until the rate fell under the "holding" threshold of 1e-5 rad/s.

**Changed.** `src/widgets/attitude/_momentum-exchange-model.ts` l.35. This is one constant; the controller's structure, KP and PROFILE are unchanged.
- old: `const LOOP = 0.25; // s, time constant of the rate loop`
- new: `const LOOP = 0.05; // s, time constant of the rate loop: fast enough to stay on the braking curve to the end, so the slew takes the lesson's time`

**Result.**
- The 30° slew coasts from 25.33 s, the lesson's 25 s plus loop lag. It stops coasting at 41.50 s.
- It is "holding" and at rest at 67.33 s, or 67.25 to 67.33 s at 30 to 120 fps. The overshoot is 0.0001°.
- The readout now ends "66 of 66.9 s", "67 of 66.9 s", then "66.9 s". The caption's "the slew takes 67 s instead of 65" and the lesson's "67 s in all" are now true of the figure.

Over 1,668 slews (targets ±5° to ±180°, 0 to 3 pushes stored in the wheel, 30 to 144 fps):

| | finishes after the formula's time | largest overshoot | holding/slewing flicker |
|---|---|---|---|
| before | 2.9 to 4.0 s late | 0.021° | 29 times |
| after | 0.0 to 1.07 s late (typically 0.5 s) | 0.0001° | none |

**Other behavior.**
- Pushes: a push still knocks the body 0.8°. It is back and still after 18.2 s of simulated time; this was 22.5 s.
- Dumps: a dump still holds the body still (0.0000°). It uses exactly `gasFor(H)`; a full wheel costs 1.457 g, the caption's "about 1.5 g".
- A fourth push still leaves the body "drifting".
- Integration: the step is at most 0.02 s, so dt/LOOP ≤ 0.4 and the loop is stable.

The existing `tests/momentum-exchange.test.ts` passes unchanged: its 66 to 72 s window now holds 67.3 s.

## 2. euler-angles: "2 (gimbal lock)" at 85° as well as 90° (fixed)

**Found.** `spread` is the angle between the first and last gimbal axes. For every sequence it is 90° − |middle angle|, exactly 0 at ±90° (I checked all 5° slider positions of all three orders).

The test `spread < 7.5` therefore also fires at ±85°, and in the "pitch → yaw → roll" order at yaw ±95°. There the figure showed "Independent rotations: 2 (gimbal lock)", red rings and the "GIMBAL LOCK" banner. That is false: three rotations remain, badly conditioned. The lesson puts the lock at θ = ±90° and says "close to it things are nearly as bad" (01-rotations-3d.md l.313). The figure already has a state for that: "3 (nearly 2)", in warn tone, for spread < 25°.

**Changed.** `src/widgets/attitude/euler-angles.tsx` l.72.
- old: `const locked = spread < 7.5;`
- new:
  ```ts
  // Locked only when the axes coincide (middle angle ±90°); one slider step short of that, three rotations remain.
  const locked = spread < 0.01;
  ```

**Result.**
- At ±85° the figure shows "Angle between yaw and roll axes 5.0°" and "Independent rotations 3 (nearly 2)", both in warn tone, with no red and no banner.
- At ±90° nothing changed.
- Floating-point rounding gives spread exactly 0 at ±90°, and the next slider step is 5°, so 0.01° is safe.
- The caption ("Slide the pitch to 90°") and the lesson ("Set the pitch to 90° in the figure") already point at 90°.

## 3. tumbling-box: "Half-flips so far" → "Flips so far" (proofreader's change kept)

**Checked.** I ran the figure's own simulation. Every counted event, a sign change of the spin-axis rate, is the box turning over through half a turn: between events the spin axis's vertical component alternates +1.00, −1.00, +1.00, …. The middle axis gives 6, 8 and 13 events in 24 s at nudges of 0.1°, 1° and 10°; the other two axes give 0 at every nudge.

The lesson calls exactly that a flip: "it flipped over through half a turn. It spun on for a while the other way up, flipped back" (05-eulers-equations.md l.30). So does the caption: "the box flips, then flips back". So the label, the count and the lesson agree with "Flips so far".

**Changed** (a code comment only, so the next reader of the code is not misled). `src/widgets/attitude/tumbling-box.tsx` l.66:
- old: `// Times at which the spin-axis component changes sign: each one is half a flip.`
- new: `// Times at which the spin-axis component changes sign: each one is a flip, the box turning over through half a turn.`

## 4. pitch-plane caption: "Drag the CP behind the CG" (fixed)

The CP marker cannot be dragged: the Svg is not `interactive`, and the CP is set by the "CP ahead of CG, l_cp" slider. A reader told to drag it would try the drawing first.

**Changed.** `src/widgets/attitude/pitch-plane.tsx` caption.
- old: "Drag the CP behind the CG, or set the speed to zero, and compare."
- new: "Move the CP behind the CG, or set the speed to zero, and compare."

## 5. sampled-pitch-loop caption: "4 times a second" next to "sampled at 3.5 Hz" (fixed)

The slider and the legend both show one decimal below 10 Hz (`fx(fs, fs < 10 ? 1 : 0)`), but the caption used `fx(fs, 0)`.

**Changed.** `src/widgets/control/sampled-pitch-loop.tsx` caption.
- old: `updates the gimbal {fx(fs, 0)} times a second`
- new: `updates the gimbal {fx(fs, fs < 10 ? 1 : 0)} times a second`

At 3.5 Hz it now reads "3.5 times a second"; at the default it still reads "20 times a second". The lesson (09-digital-control.md) quotes no rate from the caption.

## 6. euler-angles banner "GIMBAL LOCK: yaw = roll" (left)

This one is taste, and the clearer wording does not fit.
- The wording is clear in context: right above it the readout says "Angle between yaw and roll axes 0.0°", and the caption says "both sliders now turn the rocket about the same line".
- "GIMBAL LOCK: yaw axis = roll axis" measures about 217 px in Inter bold at 12.5 px, or 222 px with "pitch". The banner is centered at x = 566 in a 660-wide drawing, with the 3-D scene ending at 444, so it would run about 14 px past the drawing's right edge in the wide layout.
- The narrow layout has no room for a second line: y = 300 maps to 620 of 630.

## 7. lqr-pitch-designer: pole-map axis label "imag (1/s)" (fixed)

**Changed.** `src/widgets/control/lqr-pitch-designer.tsx`.
- old: `y={{ label: "imag (1/s)", … }}`
- new: `y={{ label: "imaginary part (1/s)", … }}`

This matches its x axis ("real part (1/s)") and the book's other pole map (math/ode-root-locations: "imaginary part (rad/s)"). It fits:
- the label measures about 105 px at 11.5 px Inter;
- the plot area is 116 px tall (height 170 − 10 − 44) at every width, because Plot draws 1:1;
- the rotated label sits at x = 14, clear of the tick numbers.

## The proofreader's own wording changes, re-read

- **momentum-exchange, minus signs in the body readout and the target slider: kept.** `wrapDeg` zeroes |angle| < 0.05°, so a negative zero cannot appear. The values −0.05 and below round to "−0.1" or lower.
- **tumbling-box: kept.** "for ever" → "forever" is American spelling. "Half-flips so far" → "Flips so far" is item 3.
- **tvc-loop-designer: `0.5/τ` → `0.5/(τa+τ)` kept.** It is right: the number is 0.5/(τ_a + delay), 16.2 at the defaults. In the lesson τ is the delay alone, so the old label would read as 33 rad/s; the lesson writes the ceiling as 0.5/(τ_a + τ) (12-tvc-control.md l.238 and l.248).
  - One small residual, which I left. I measured the label with the bundled Inter metrics. When the two limits are within 90 px, the ceiling label is anchored to the right of its mark. In one corner (actuator about 20 Hz, delay 0 to 2 ms, μα about 10 to 19) it then runs past the ruler on narrow screens: by 11 px at the 300 px minimum ruler width, 4 px at 330 and under 1 px at 345.
  - `.w-svg` has `overflow: visible`, and the phone stage padding is 5.6 px. So it is clipped only on rulers under about 325 px wide, by at most about 5 px of the last digit.
  - The old 12-character label never overflowed. I judged the correct formula worth more than this corner case. Making it fit would mean changing the label-placement logic, which the brief says to keep.

## Lesson sentences that now need changing

None. With the fixes the figures agree with what the lessons say:
- 07-attitude-actuators.md l.110: "Command 30° and the wheel fills, the body coasts and brakes, 67 s in all."
- 01-rotations-3d.md l.291: "Set the pitch to 90° in the figure …"
- 01-rotations-3d.md l.313: "At θ = ±90° … close to it things are nearly as bad".
- 05-eulers-equations.md l.30: "flipped over through half a turn … flipped back".

No problem quotes any number that changed.

## Tests

- New: `tests/qa-fig-attitude-control.test.tsx` (3 tests). Each would have failed on the old code.
  - The ±30° slew reaches "holding" between 0 and 0.6 s after the formula's 66.9 s, overshooting by less than 0.01°.
  - euler-angles renders "3 (nearly 2)" and no lock at pitch ±85°, and "2 (gimbal lock)" with the banner at ±90°.
  - sampled-pitch-loop's caption reads "3.5 times a second" at 3.5 Hz and "20 times a second" by default.
- `bun run typecheck`: clean, no errors anywhere.
- `bun test tests/widgets.test.tsx tests/qa-widgets-a.test.tsx tests/qa-widgets-b.test.tsx tests/momentum-exchange.test.ts tests/qa-fig-attitude-control.test.tsx`: 137 pass, 0 fail.
- Full `bun test`: 492 pass, 0 fail, across 36 files.
- No existing test pinned the old behavior.
