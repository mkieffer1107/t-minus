# control-1: the last look (21 December 2026)

## Where I stopped

The batch is finished; nothing is half made and there is no next lesson to start.

- **Read to the end:** feedback, transfer-functions, stability-poles, pid-control, lab-pid-tuning, frequency-domain, state-feedback, and all 42 entries of `glossary-ctrl-1.yaml`.
- **Not read:** nothing.
- **What I was about to do next:** nothing. All edits are in the working tree; I committed nothing. Every lesson of the batch and `--part control` pass `bun run check` with 0 errors and 0 warnings.
- **Worth a look when the site is next built,** because I checked these in the Markdown and not in a new picture of the page: `content/09-control/07-state-feedback.md` line 70 (two matrices, now on two lines) and line 135 (the key idea, now two lines joined by "so"); `content/09-control/06-frequency-domain.md` line 124 (the crossover, now partly in the sentence); `content/09-control/05-lab-pid-tuning.md`, the end of the last section (two problems now stand above the recap). The three drawings I changed were looked at in new pictures.
- **Optional, not in my files:** labels crossed by lines, still readable, in `src/widgets/control/splane-pole-explorer.tsx`, `pole-placement-pendulum.tsx` and `loop-bode-margins.tsx` (details under state-feedback and frequency-domain).

## How it was read

Every page read in order as a picture (desktop and phone), every drawing and figure looked at in its larger version, one variant of every problem worked through and compared with its solution. Numbers recomputed where a number is stated. The desktop pictures were also searched by a script for formulas cut off at the right edge of their column: there were two, one in frequency-domain and one in state-feedback, and both are fixed.

## feedback

Read: all.

Changed:
- "it pulls harder the farther $y$ strays, which is how a **stiffer** spring behaves" → "which is how a spring behaves". Any spring pulls harder the farther it is stretched; a stiffer one pulls harder at the same stretch, which is not what the sentence says. The guess that follows (the car settles faster) comes from adding a spring, not from its stiffness.
- "the running total of a sinusoid lags it by a quarter-cycle and is **smaller by the factor $1/\omega$**" → "is $1/\omega$ times its size". The old wording says the opposite of what it means (smaller by the factor $\omega$), and for $\omega < 1$ the integral is larger.
- Drawing `feedback-block-diagram.svg` (also shown in transfer-functions): the label "measurement" sat on the arrow going *into* the sensor, where the signal is still the output $y$. Moved to the arrow coming *out* of the sensor, as in the drawing just above it ("measured tilt" after the gyro) and as transfer-functions says ("at the summing junction the measurement is taken away from the request").

Checked and left: $a = 3.50$ and $9.90\,\text{s}^{-1}$, doubling times 0.198 and 0.070 s, $e^{35} = 1.6\times10^{15}$, the figure's defaults (0.74 = 0.8 − 0.3/5). In the broom drawing the label "0.07 s" straddles the edge of the shaded band; it is readable. On a phone "15 cm" wraps in the small table.

## transfer-functions

Read: all.

Changed:
- Worked example: "A constant pitch command is followed exactly, which is not what the car did, and **the last section** shows why" → "the next section shows why". The reason is given in the section that follows; everywhere else in this part "the last section" means the one before, so a reader would turn back.

Checked and left: poles $-2.1 \pm 2.14j$, step overshoot of the PD loop simulated at 21.0% against 4.6% without the zero, $\tau_a = 16$ ms, the example $1/(s(s-2))$. On a phone the first column of the table of three boxes is narrow (up to eight short lines); nothing is cut off.

## stability-poles

Read: all.

Changed:
- Quick check `zeta-from-poles`, second wording: "The **dominant** poles of a pitch loop lie at…" → "The poles of a pitch loop lie at…". Dominant poles are only explained in the next section.
- "**I'd keep** this triangle in your head" → "Keep this triangle in your head".
- Marginal stability, end of the think block: "**one small push** will leave the loop oscillating forever or drifting away" → "**a small steady push** will…". With the simple poles that define marginal stability a single push does not make anything drift: two paragraphs up the text says, rightly, that an integrator "holds on to whatever it was given". A steady push gives both results named.
- Drawing `stability-poles-map.svg`: the sketch of the growing oscillation stuck out of the shaded right half-plane. The shading now reaches the end of the axis (width 300 → 310).
- Drawing `stability-poles-geometry.svg`: the label "pole at −ζωₙ + jω_d" touched the hypotenuse; moved up by 7 units.

Checked and left: the factoring of $s^3 + s^2 + 2s + 8$, the Routh derivation, $0.42/0.9 = 0.47$ s against 16 ms (29 times).

## pid-control

Read: all.

Changed:
- "Each term behaves like **a piece of hardware**, and I'd keep the pictures in mind" → "like something familiar". The three pictures that follow are a spring, a damper and "a patient accountant", and the third isn't hardware.
- Think block on noise: "noise of amplitude 0.02° at 50 Hz, a fiftieth of a degree" → "noise of amplitude 0.02°, a fiftieth of a degree, at 50 Hz". The gloss stood next to the frequency.
- "**That large overshoot** is called integral windup" → "**This** is called integral windup". The next lesson says "That stored excess is called windup", and its link opened a glossary entry that said "The large overshoot that follows…". The usual meaning is the piling-up of the integral with what comes of it; the sentence now names the whole of what the paragraph describes. The glossary entry is changed to match (below).

Checked and left:
- The explorer was run with the gains the text asks for (its own model, `_ctrla-sim`). $K_p = 0.9$, $K_d = 0.42$, 20° step: 4.5% overshoot with the gimbal limit, 4.6% without. So "see what the limit does to the textbook response" has the answer "almost nothing", which a reader finds at once by switching the limit off. With $K_i = 1$: 52% overshoot, 33% with anti-windup on, as the text and caption promise.
- At 40% thrust $\omega_n = 1.90$ rad/s and $\zeta = 0.443$; the filtered gain 8.39; Ziegler–Nichols constants.

## lab-pid-tuning

Read: all. Every claim about what the rigs do was run on the lab's own simulator (`_pid-sim.ts`), and the two that failed were checked again with a separate model.

Changed:
- **After step 5, on what anti-windup leaves behind.** Old: "A PID with an integrator overshoots **a little more** than PD does even when nothing saturates, because of that extra pole and zero, and **anti-windup removes only the part the limit added**." With the gains of that very step ($K_p = 1$, $K_d = 1.6$, $K_i = 0.3$) and no saturation at all (a 2 m or a 5 m step) the PID overshoots by 36%, against 1.4% for PD; and the 20 m step with anti-windup overshoots by 22%, less than the 36%, so "only the part the limit added" can't be right. New: "A PID overshoots more than PD does even when nothing saturates, because of that extra pole and zero, and anti-windup works only while the throttle is pinned."
- **Worked example "Checking the design before flying it", last paragraph.** Old: the 5 m step clips, "and the real response comes out a little slower than the linear prediction: the simulator gives about 2.6% and 4.7 s. A 2 m step … never clips, and then the prediction is close." The clipping isn't what makes 4.7 s out of 4.4 s: the same loop with no thrust limit at all settles in 4.64 s, with the limit in 4.66 s. The difference is in the rule $4/(\zeta\omega_n)$ (the exact second-order step settles in 4.78 s). The 2 m step shows 4.2 s in the figure only because the figure's band never gets narrower than 5 cm. New: the thrust clips for a fraction of a second and the response hardly notices, a bracket saying where the 0.3 s comes from, and the 20 m step as the case where the limit does spoil the prediction (about 29 m/s² asked, pinned 3.2 s, 5.1% overshoot, 6.0 s).
- The two problems of the last section stood after the recap, so the quick check was drawn below it. This was the only lesson in the course like that. Moved above the recap, in the same section; nothing in them changed.

Checked and left: burn of 8 kg/s and 21% of the mass in a minute; periods 8.9 and 4.5 s, growth 4% a cycle without the lag and ×3 with it; step 4 (pinned 1.9 s, 58% overshoot, on the floor from the setpoint to the peak); step 5 (22%); noise (pinned 90% of the time, drifts 4 to 8 m up in the first ten seconds; filter against half $K_d$); the broom (edge at $K_i \approx 25$ with the hand's lag, 34 without; the hand glides off at 1.9 m/s).
- Step 3 says the rocket "settles below its setpoint and hovers there". That needs $K_p > 1$ (below that the sag is more than the 10 m there is). A reader who follows the steps arrives with $K_p = 2$, so it stays.

## frequency-domain

Read: all.

Changed:
- Worked example, crossover: the displayed line was wider than the page on a desktop, and "rad/s" was cut off at its right end. The last piece now follows as text: "… = 21.4", then "so $\omega_c = 4.63$ rad/s. Now the phase there."
- "we draw its Bode plot …: its magnitude in decibels and its phase in degrees, both plotted against log ω. **They suit** a loop especially well" → "It suits". The sentence is about the Bode plot.
- "A few tens of milliseconds of filtering, computing and actuating, **the figure** we guessed at the start" → "the amount". In this course "the figure" is a drawing, and one follows directly.

Checked and left: $\omega_c = 4.628$ rad/s, PM 65.16°, delay margin 246 ms, 76 ms to a 45° margin, 60 ms leaves 49.2° and a gain margin of 15.4 dB (as the figure reads), $\alpha = 11.6$ for one radian, the exact phase margin of the standard second-order loop (59° at ζ = 0.6, 65° at 0.7), the pencil's numbers against the feedback lesson.
- Figure `loop-bode-margins` (not mine): the label "gain margin 15.4 dB" crosses the dashed line at the crossover and "phase margin 49°" the one at $\omega_{180}$; both can be read.

## state-feedback

Read: all.

Changed:
- Think block on $A - BK$: the line with both matrices was wider than its box on a desktop, and the last entry and the closing bracket of the second matrix were cut off. Now two lines, "Subtract that from $A$:" and "Then form $sI$ minus the result:", each with its own matrix.
- Key idea "Pole placement for the inverted pendulum": one line with the two equations, an arrow and the two gains. On a phone only the two equations were in sight, with nothing to show that the gains, the point of the box, were off to the right; and the example goes on "From the box, $K_\theta = \ldots$". Now two lines joined by "so". Nothing else changed.
- "There's a catch…: the one input we have must be able to **push every state somewhere**" → "**reach every state**", the words of the section's heading. The old phrase took two readings.
- What controllability asks for: "the input must be able to **influence every state**, directly or through the dynamics" → "**drive the state anywhere**, directly or through the dynamics". The old condition is not controllability, and the example right after it shows as much: the tray does influence both brooms, and the pair is still uncontrollable. The glossary already had it right ("from anywhere to anywhere").
- "**That's new.** In vacuum any positive gains were stable on paper… An unstable plant puts a floor under the gain as well": first sentence deleted. The lab ("So we need $K_p > g$") and frequency-domain ("too *little* gain is also unstable") have both told the reader.
- Recap: "a point of no return, $\theta_0$ **<** $\mu_c\delta_{\max}/\mu_\alpha$" → "**=**". The inequality is the side that recovers, not the point.
- `place-k-theta`, solution: "$s^2 + 4s + 20.00$" → "20" (three places). Trailing zeros that claim precision, as in RULINGS. No value, answer or parameter changed; `arith.ts` clean.

Checked and left: both derivations of the closed-loop polynomial, $K_\theta = 1.3$, $K_\omega = 0.42$ s, the poles, 20° (it is the exact limit for any controller, not only for this one), $\mu_\alpha \approx 12$ for the broom of the feedback lesson, the figure's ranges, both rank tests, the observer's error equation and the block matrix.
- `state-feedback-two-brooms.svg` was changed by someone else while I was reading (θ₁ and θ₂ now have proper subscripts). I looked at the new version: it is clean.
- Figure `pole-placement-pendulum` (not mine), as `splane-pole-explorer` in stability-poles: the labels "stable" and "ζ=0.6" sit on a ray and "ζ=0.2" touches the axis. All can be read.

## glossary-ctrl-1.yaml

Read: all 42 entries.

Changed:
- `integral-windup`: "The large overshoot that follows when a controller's integral keeps accumulating error while the actuator is saturated…" → "The buildup of a controller's integral while the actuator is saturated and cannot respond. The stored excess then holds the actuator hard over long after the error has gone, which makes the output overshoot." See pid-control.
- `routh-hurwitz-criterion`: "$\omega^2 = a_0/a_2 = a_1/a_3$, **the frequency** at which the loop oscillates" → "with $\omega$ the frequency at which…". The formula gives the square.

Everything else agrees with the lessons and stays.

## Checks

`bun run check --lesson` for each of the seven lessons and `bun run check --part control`: 0 errors, 0 warnings. `arith.ts` on the two changed problems, `zeta-from-poles` and `place-k-theta`: clean.
