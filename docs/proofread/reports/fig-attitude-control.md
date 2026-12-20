# fig-attitude-control: report

I read all 23 files on my list and compared each figure with the passage that shows it (grep `name="…"` in content/). For every readout I worked out the value at the default settings in a scratch script (bun, importing the figure's own helpers) and compared it with the lesson. I made 5 text fixes in 3 files. I changed no logic, numbers, layout or styling.

Checks: `bun run typecheck` is clean, with no errors in any file. `bun test tests/widgets.test.tsx tests/qa-widgets-a.test.tsx tests/qa-widgets-b.test.tsx tests/momentum-exchange.test.ts`: 134 pass, 0 fail. No test quotes any text I changed.

## Attitude (src/widgets/attitude/)

- `_momentum-exchange-art.ts`: read, nothing wrong. It holds geometry only; `toFixed` is used only for SVG coordinates. The aria label in momentum-exchange.tsx describes its parts correctly.
- `_momentum-exchange-model.ts`: read, nothing wrong. It has no reader-visible text. Its constants match the lesson's example: I = 40 kg·m², 0.02 N·m, 0.5 N·m·s, 6,000 rpm, cold N₂ Isp 70 s, 0.5 m arm.
- `_rot3d.ts`: read, nothing wrong. Its only visible output is `fx`, which uses a real minus and shows "—" for non-finite values.
- `_scene3d.tsx`: read, nothing wrong. It has no visible text of its own. The British spellings in it, "colour" and "centre", are in comments and identifiers only.
- `euler-angles.tsx`: read, nothing certainly wrong. At the defaults (20°, 15°, 0°), "Angle between yaw and roll axes" reads 75.0° = acos(sin 15°). The matrix panel matches R = R_z R_y R_x. The caption agrees with the lesson's "They do the same thing, in opposite directions". Notes are under For the editor.
- `momentum-exchange.tsx`: two fixes, both for hyphens used as minus signs.
  - In `readings()`, the "Body" readout: `` `${deg.toFixed(1)}° · …` `` → `` `${deg.toFixed(1).replace("-", "−")}° · …` ``. Target angles run from −180° to 180°, so a body at −30° printed "-30.0°". `wrapDeg` already zeroes |angle| < 0.05°, so "−0.0" cannot appear. The other readouts (wheel, momentum) already use `signed`/`n2` with a real minus.
  - The "Target angle" slider (min −180): `format={(v) => v.toFixed(0)}` → `format={(v) => v.toFixed(0).replace("-", "−")}`. The slider showed "-30°", and the same string feeds its aria-valuetext.
  - Checked: the caption's numbers are right. Predicted slew 66.9 s ("67 s instead of 65"); dumping a full wheel takes 1.457 g of gas ("about 1.5 g"); 10× real time; 6,000 rpm. There is a behavior note under For the editor.
- `pitch-plane.tsx`: read, nothing certainly wrong. At the defaults (α = 4°, δ = 0, l_cp = 2 m, V = 50 m/s) the figure gives:
  - q = 1531 Pa, N_α = 3464 N/rad, μ_α = 0.770 s⁻² and μ_c = 10.0 s⁻²
  - θ̈ = 3.1 °/s²
  - time to double 0.79 s; the lesson says ≈ 0.8 s
  - a balancing gimbal of −0.30°; the lesson says "about a third of a degree"

  The moment-panel labels are right, and every number on it goes through `fx`. There is a minor wording note under For the editor.
- `quaternion-rotation.tsx`: read, nothing wrong. At the defaults (heading 45°, tilt 35°, angle 120°) the figure shows n̂ = (0.58, 0.58, 0.57), cos(θ/2) = 0.500 and sin(θ/2) = 0.866, and "Same attitude as: θ = 480°, with −q". That is right, since q(θ + 360°) = −q(θ). Every displayed number is either non-negative or goes through `fx`.
- `tumbling-box.tsx`: two fixes.
  - Caption: "flips back, for ever, while" → "flips back, forever, while". This is American spelling, AUTHORING §3.
  - Readout: `label="Half-flips so far"` → `label="Flips so far"`. The counter adds one each time the spin-axis rate changes sign, which is once each time the box turns over through half a turn. The lesson calls that turnover a flip: "it flipped over through half a turn … flipped back" (05-eulers-equations.md l.30). So does the figure's own caption: "the box flips, then flips back". After the caption's "flips, then flips back", the old label read "Half-flips so far: 2". See For the editor in case "half-flip" was meant.
  - Checked: inertias are 0.131 / 0.344 / 0.453 (least, middle, greatest). The linear predictions are "stable: wobbles at 0.66 Ω", "unstable: grows as exp(0.63 Ωt)" and "stable: wobbles at 0.88 Ω", which agree with the lesson's formula. "ω₂ (green)" is correct, since C.s3 is green.

## Control (src/widgets/control/)

- `_ctrla-sim.ts`: read, nothing wrong. Its visible output is `fx`, which uses a real minus. The overshoot it returns is never negative, so the "Overshoot" readout's `toFixed` is safe.
- `_ctrla-splane.tsx`: read, nothing wrong. Its labels are unstable/stable, the ζ rays, the ωₙ arc numbers, "Re s" and "Im s".
- `_ctrlb-lqr.ts`: read, nothing wrong. It has no visible text; "stabilising" appears only in a comment.
- `_ctrlb-tvc.ts`: read, nothing wrong. It has no visible text.
- `_ctrlb-util.ts`: read, nothing wrong. `fx` and `dbText` use a real minus, "∞" and "—".
- `feedback-loop-delay.tsx`: read, nothing wrong. At the defaults (gain 4, no delay, disturbance on) the figure gives:
  - "Settles at" 0.740, which is 0.8 − 0.06
  - a speed-up of 5.0×
  - no gain limit

  All of these match the lesson.
- `kalman-1d-tracker.tsx`: read, nothing wrong. At the defaults (seed 7) the figure gives:
  - final K = 0.139, the same as the lesson's steady-state formula for Q = 0.09 and R = 4
  - the filter's own σ is 0.75 m and the actual RMS error 0.66 m, so the verdict is "consistent"
  - raw sensor error 1.75 m

  With Q = 0.001 the verdict turns "overconfident", as the caption says. With R = 0.04 the gain rises to 0.75 ("chases every dot"). The first gain is 0.96, falling as the caption says. The truth line is C.muted, which is gray, as the caption says.
- `loop-bode-margins.tsx`: read, nothing wrong. Defaults: ωc 4.63 rad/s, PM 49.2°, GM 15.4 dB, extra delay allowed 186 ms. The lesson says "65° to 49°" and "toward 250 ms".
- `lqr-pitch-designer.tsx`: read, nothing wrong.
  - At the defaults (2°, 30°/s, 8°): K = [4.48, 1.05 s, 0.154], the lesson's [4.48, 1.05 s, 0.15]. The rigid-body poles are −4.9 ± 4.1j, so 6.34 rad/s, with ζ 0.77; that is the lesson's "a shade slower and less damped" than 6.4 and 0.8. Peak gimbal is 2.6°.
  - The think block's setting (θmax 20°, δmax 1°) gives poles at −1.90 and −2.12, "near −2" as it says, and the peak lean grows from 0.59° to 5.1°.
  - "(gray)" is correct, since the open-loop dots are C.faint. The figure uses "you" throughout and never "we".
- `pid-step-explorer.tsx`: read, nothing wrong. The lesson's settings (Kp 0.9, Kd 0.42, K_i ≈ 1) can be reached with the sliders' steps. Derivative on measurement is as the lesson says (l.348). The overshoot readout is never negative.
- `pole-placement-pendulum.tsx`: read, nothing wrong. At the defaults Kθ = 1.30 and Kω = 0.42 s, and the point of no return is 20.0°, as in the lesson's example. The μα maximum of 9 is as the lesson says, and "below" is right.
- `sampled-pitch-loop.tsx`: read, nothing wrong. At 20 Hz the figure gives:
  - f_s/f_c = 13.9
  - phase lost at crossover 13.0°
  - largest |z| 0.793; the lesson says 0.79
  - decay time 0.22 s

  The loop goes unstable at 4.12 Hz, or 12.37 Hz when one sample late; the lesson says 4.1 and 12.4 Hz. At 100 Hz with a late sample it loses 7.8°, the lesson's "about 8°". The caption's "the safe rate roughly triples" holds: 12.4/4.1 = 3.0.
- `splane-pole-explorer.tsx`: read, nothing wrong. At the defaults it shows "−1.00 ± 2.00j", ωn 2.24, ζ 0.45, envelope 1.00 s and an overshoot marker of 21%. "blue rays" is correct (accent2).
- `tvc-loop-designer.tsx`: one fix.
  - The ceiling label on the frequency ruler: `` `0.5/τ = ${fx(wHigh, 1)}` `` → `` `0.5/(τa+τ) = ${fx(wHigh, 1)}` ``. The number is 0.5/(τ_a + delay), which is 16.2 at the defaults. In the lesson τ is the loop delay alone ("the loop has τ = 0.015 s of delay"). The lesson's key box writes the ceiling as 0.5/(τ_a + τ), and the text says "0.5/(0.016 + 0.015) ≈ 16 rad/s". Read with the lesson's symbols, the old "0.5/τ" would be 33 rad/s.
  - Layout: the label is five characters longer, about 90 px at size 10. The two ceiling/floor labels are anchored apart when they are closer than 90 px and centered otherwise; centered, their half-widths add to about 75 px, under that 90 px. The highest the ceiling can go is 62.8 rad/s (no delay, 20 Hz actuator), and there the label still ends inside the ruler, at 640 px and at the 300 px minimum width.
  - Checked: at the defaults the figure gives PM 46°, "Gain may fall by 20.0 dB", "Gain may rise by 18.2 dB", ωc 9.0 rad/s and peak gimbal 2.8°, and the ruler runs from 4.0 to 16.2. All of that matches the lesson.
  - Checked: the think block (μα = 12) gives PM 45°, fall 10.5 dB and rise 18.2 dB. The gimbal reaches the 8° stop, "Peak gimbal" reads "8° (at the stop)", and θ passes 40° at 1.8 s.
  - Checked: the caption's last step (80 ms delay, μα 30) closes the window: floor 11.0, ceiling 5.2.

## For the editor

1. **momentum-exchange: the slew takes longer than the figure predicts (behavior; not changed).** The "Slew time" readout and the caption both predict 66.9 s (the caption says "67 s"), but the simulated 30° slew takes about 70.3 s.
   - **Evidence:** I ran a 30° slew from rest through the model's own `step` in 0.02 s steps. It goes from slewing to coasting at 26.8 s, back to slewing at 41.4 s, and to holding at 70.30 s; it is at rest at 71.3 s.
   - **Cause:** the braking curve uses `PROFILE = 0.96` of full torque, and the rate loop adds a lag of `LOOP = 0.25` s (`_momentum-exchange-model.ts` l.33, l.35).
   - **What the reader sees:** the readout counts past its own prediction, "67 of 66.9 s" … "70 of 66.9 s".
   - `tests/momentum-exchange.test.ts` accepts anything from 66 to 72 s, so the gap is known. Options: leave it; predict with the 0.96 factor plus the loop lag; or word the readout and caption as "about 67 s".
2. **euler-angles: the lock threshold reads gimbal lock at 85° as well as 90° (behavior).** The test is `spread < 7.5°` (l.72), and the sliders move in 5° steps. So pitch ±85° already shows "Independent rotations: 2 (gimbal lock)", the red rings and the "GIMBAL LOCK" banner, as well as ±90°. The lesson puts the lock at θ = ±90° and says only that "close to it things are nearly as bad" (01-rotations-3d.md l.313). At 85° there are still three independent rotations, badly conditioned. The threshold does echo Apollo's freeze at 85° (l.324). If the readout should agree with the lesson, either make the lock test hold only at ±90° or show "3 (nearly 2)" at 85°.
3. **tumbling-box: undo "Flips so far" if "half-flip" was meant.** The code comment at l.66 says "each one is half a flip", so the author may have counted over-and-back as one flip. If so, restore "Half-flips so far" and reword the caption instead. As it stood, the label disagreed with the caption and with the lesson's l.30.
4. **pitch-plane caption, minor wording (left).** "Drag the CP behind the CG" refers to the "CP ahead of CG, l_cp" slider. The CP marker in the drawing cannot be dragged, while other figures (pole-placement) do have draggable marks, so a reader may try to drag it. "Move the CP behind the CG" would avoid that.
5. **sampled-pitch-loop caption, minor (left).** The caption rounds the rate to a whole number ("updates the gimbal 4 times a second"), while the legend shows one decimal below 10 Hz. At 3.5 Hz the caption says "4 times a second" and the legend "sampled at 3.5 Hz". Fixing it would mean changing a format expression, so I left it.
6. **euler-angles banner, minor (left).** "GIMBAL LOCK: yaw = roll" means that the yaw and roll axes coincide. It could be read as saying the two angles are equal. "yaw axis = roll axis" would be unambiguous, but the banner's width is fixed, so I left it.
7. **lqr-pitch-designer axis label, cosmetic.** The pole map's axes are labelled "real part (1/s)" and "imag (1/s)". The second could be "imaginary part (1/s)" if it fits.

Nothing was wrong in any formula or constant on my list. I found no reader-visible "Hopper": it appears only in code comments in pitch-plane, loop-bode-margins, lqr-pitch-designer, pid-step-explorer, pole-placement-pendulum and sampled-pitch-loop. There are no exclamation marks. Every "—" is a placeholder for a missing value, not punctuation. No figure mixes "you" and "we".
