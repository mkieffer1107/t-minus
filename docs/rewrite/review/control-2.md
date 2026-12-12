# Review: control-2

Five lessons of Part 9 (Control), read in full: prose, examples, think blocks, problems, solutions, hints, captions. Every problem was sampled (`bun scripts/content.ts sample`) and at least one variant's answer and solution recomputed by hand. The widgets' source was read for their default values and slider ranges; the SVGs were checked by their text labels only (curve geometry not measured). `bun run check --lesson` is 0 errors, 0 warnings for every lesson I edited.

## frequency-domain   verdict: minor
Physics: Recomputed all of it. Closed-loop poles of $s^2 + 4.2s + 9$ are $-2.1 \pm 2.14j$ (text rounds to $\pm 2.1j$, fine). Crossover $\omega_c^2 = 21.42$, $\omega_c = 4.628$ rad/s; PM $= \arctan 2.16 = 65.2°$. $\zeta = 0.45$ gives 20.5% overshoot. Checked $\text{PM} \approx 100\zeta$ against the exact formula for $L = \omega_n^2/[s(s+2\zeta\omega_n)]$: 47.6° at $\zeta = 0.45$, 59.2° at 0.6, 65.2° at 0.7, so "good to about 60°" and "0.65 is a little low" are right. Delay margin $1.138/4.628 = 0.246$ s; 20° spare → 75 ms; 60 ms costs 15.9° → PM 49°. Actuator $\tau_a = 16$ ms (matches `transfer-functions`) costs 0.074 rad, 4.2°. Lead-compensator peak derivation re-derived ($\omega = \sqrt{zp}$, $\tan\phi = (\alpha-1)/2\sqrt\alpha$, hypotenuse $\alpha+1$). $\phi_{\max} = 57.3°$ needs $\alpha = 11.6$ ("about 12"). $2/T_d$ costs 114.6°. Pencil $a = 9.9\ \text{s}^{-1}$ doubles in 0.070 s (matches `feedback`). Integrator-plus-delay PM $= \pi/2 - KT_d$ matches `feedback`'s $KT_d = \pi/2$. Nyquist statement (one counterclockwise encirclement per open-loop RHP pole; low-gain limit for an unstable plant) is right. Bode gain–phase rule (−90° per −20 dB/dec, minimum phase, no delay) is right. Widget defaults (gain ×1, 60 ms, slider to 400 ms) agree with the text. All seven problems checked out.
Corrections list: not in it.
Prose: Reads well. A real voice, the derivations are walked through, the read-backs are good ("Half a cycle late is the same as upside down"). A few soft spots:
- "It's worth seeing where $\zeta \approx \text{PM}/100$ comes from" promises a derivation, but the paragraph then says the PM "can be worked out exactly" and doesn't show it. Either display the exact formula, $\text{PM} = \arctan\big(2\zeta/\sqrt{\sqrt{1+4\zeta^4} - 2\zeta^2}\big)$, with two or three numbers (47.6°, 59.2°, 65.2° above), or drop the promise.
- The widget is placed after the delay-margin paragraph and only explained after it ("The figure starts with 60 ms…"). That works, but one sentence before it would be better.
Figures: Captions and SVG labels agree with the text. The lead-compensation section (about 700 words of algebra, from "Adding phase" to the `lead-ratio` problem) has no picture. A small Bode sketch of $(1+s/z)/(1+s/p)$ (magnitude stepping up by $\alpha$, phase hump peaking at $\sqrt{zp}$) would help a lot.
Fixed by me: `integrator-delay-gm` solution had the chain "GM $= \omega_{180}/K = 8.27 = 20\log_{10} 8.27 = 18.3$ dB", which equates a ratio with its decibel value. Split into two statements.
For the editor:
1. Show the exact PM(ζ) formula, or reword the "It's worth seeing" paragraph (see Prose).
2. Add a lead-compensator Bode sketch (see Figures).
3. `delay-for-45-margin` solution writes "$\text{rad}(79.1 - 45)$", which is code notation. "$(79.1° - 45°) \times \pi/180$" would read better.

## state-feedback   verdict: good
Physics: All checked out. $\det(sI - A) = s^2 - \mu_\alpha$; time to double $\ln 2/2 = 0.35$ s. Rederived $\det(sI - A + BK) = s^2 + \mu_c K_\omega s + (\mu_c K_\theta - \mu_\alpha)$. Pole-placement gains $K_\theta = 1.3$, $K_\omega = 0.42$ s give $s^2 + 4.2s + 9$, roots $-2.1 \pm 2.14j$. Point of no return $10 \times 8°/4 = 20°$ (a correct bound from rest). Negative-constant-term argument is right. The "broom's is about 12" matches `feedback`'s broom $a \approx 3.5\ \text{s}^{-1}$ ($a^2 = 12.25$). Widget $\mu_\alpha$ slider max is 9, as the text says. Two-broom uncontrollability, the Taylor series $Bu\,t + ABu\,t^2/2 + \dots$, the controllability matrix (det $= -\mu_c^2$), the observability with $H = [1\ 0]$, the observer error equation, the block-triangular separation argument, and the rate-gyro-only observability (det $= -\mu_\alpha$) are all right. All six problems checked out.
Corrections list: not in it.
Prose: Good. It's conversational and the reasoning carries from one sentence to the next ("The angle gain has to *cancel* the aerodynamic instability before any of it is left over to act as a spring"). Nothing that needs work. "That's new. In vacuum any positive gains were stable on paper, and the danger, once delay came in, was too much gain" slightly simplifies `frequency-domain`, which shows that with delay too little gain also hurts. Harmless here.
Figures: Fine. The loop drawing and the two-brooms drawing are introduced before they appear and match the text.
Fixed by me: nothing.
For the editor: nothing of substance.

## lqr   verdict: minor
Physics: Recomputed the multi-state design independently: I wrote my own Riccati integrator, not the widget's code. With $\mu_\alpha = 4$, $\mu_c = 10$, $\tau_a = 1/(2\pi \cdot 10) = 15.9$ ms and Bryson weights 2°, 30°/s, 0, 8°, I get $K = [4.482,\ 1.045,\ 0.154]$, matching the text. The full three-state loop has dominant poles at $\omega_n = 6.34$, $\zeta = 0.77$ (plus a fast real pole at −63). The two-state read-back gives $\sqrt{40.8} = 6.39$, $\zeta = 0.82$. So "a shade slower and less damped" is right. With very expensive control the rigid-body poles go to a double pole at −2.00, as the think block says. Scalar LQR: re-derived $J(k)$, the stationary condition $rbk^2 - 2rak - bq = 0$, the sign choice, the pole $-\sqrt{a^2 + b^2q/r}$, the Riccati substitution $k = bP/r$, and $J_{\min} = Px_0^2$ (verified algebraically). Checked the claim that the effort term alone is minimized at $k = 2a/b$ (true). The cost-to-go derivation and the matrix ARE derivation are right. Example: $\sqrt{260} = 16.12$, $k = 1.81$, $\tau = 62$ ms, first push 9.1°. The note on LQR's guaranteed margins (≥60° PM, GM from ½ to ∞, single input, full state) is right. All eight problems checked out.
Corrections list: Both confirmed. (1) The opening's 3 rad/s: `state-feedback`'s example places $\omega_n = 3$, $\zeta = 0.7$, so 3 is right. The baseline's "6 rad/s" was the TVC lesson's design, not the one the text refers to. (2) The hand-PD comparison: the baseline said the first two LQR gains were "close to the PD gains we would have found by hand". That was false (4.48 and 1.05 against 1.3 and 0.42). The new computed comparison (≈6.4 rad/s, ζ≈0.8, about twice as fast) is right, as recomputed above.
Prose: Strong. The bowl, the think blocks and "I'll admit, because squares make the mathematics come out linear" are good. Small points:
- "The figure's readouts give the full three-state loop" refers to the widget one paragraph before it appears.
- `schedule-integrator` gives $b$ in $\text{s}^{-1}$ for $\dot\omega = b\,u$, which makes $u$ a rate. That's dimensionally consistent but odd for a "control effectiveness". Saying what $u$ is would help.
Figures: Captions agree with the text (cost bowl drawn for $a = 2$, $b = 10$, $q/r = 2.56$, the numbers of the example). I could not check the bowl's curve positions from the SVG text. The section "Where the Riccati equation comes from" plus the matrix derivation is about 900 words with no picture. That may be acceptable for a derivation. A sketch of $V = Px^2$ with the push sliding the state downhill is the only idea I have, and it is not essential.
Fixed by me:
- "It's the standard method of modern flight control" became "one of the standard tools of modern flight control". Classical gain-scheduled PID and loop shaping still fly on most launch vehicles, so the original overclaims.
- "where the response takes seconds and the vehicle changes over minutes" became "where the attitude loop settles in about a second and the vehicle changes over tens of seconds to minutes". The loop just designed has $\omega_n \approx 6$ rad/s, and dynamic pressure changes over tens of seconds.
For the editor:
1. Consider one sentence introducing the widget before the "figure's readouts" mention.
2. `schedule-integrator`: say what $u$ is, or give $b$ units that read as a control effectiveness.

## digital-control   verdict: minor
Physics: Recomputed the loop of the widget and of `tvc-control` ($K_p = 4$, $K_d = 0.84$ s, $\mu_\alpha = 4$, $\mu_c = 10$): continuous poles $-4.2 \pm 4.29j$, crossover 9.05 rad/s, PM 62.2°, delay margin 0.120 s. Phase-rule estimates of 4.2 and 12.5 Hz are right. I wrote my own exact zero-order-hold discretization of the sampled loop, with and without a one-sample computation delay. It gives $\max|z| = 0.793$ at 20 Hz (text: 0.79). The stability edges are **4.12 Hz** without the delay and **12.37 Hz** with it (text: 4.1 and 12.4). The $z = e^{sT}$ map numbers in the figure ($0.81$; $0.79 \pm 0.17j$) are right. The Tustin example coefficients (0.6, 0.2, DC gain 1) are right. The backward-Euler origin of $a = \tau/(\tau+T)$ in the code is right. The derivative-on-measurement sign and the anti-windup condition are right. The Tustin stability argument and the forward-Euler disk are right. The 100 Hz budget (15 ms, 0.135 rad, 7.7°) and the 15 ms default of the TVC widget agree. All eight problems checked out. I also confirmed that the phase rule always beats the bandwidth rule over `rate-from-phase-budget`'s parameter range, as its solution claims.
Corrections list: Confirmed. 4.1 Hz is right and the baseline's "near 4.5 Hz" was wrong. The exact sampled loop crosses $|z| = 1$ at 4.12 Hz; at 4.5 Hz $\max|z| = 0.61$, comfortably stable.
Prose: Reads well, especially the staircase think block and the closing puzzle that resolves the opening. Two glitches, fixed (below). The glossary entry `control-loop-rate` says 10–30 times the bandwidth where the lesson says 10 to 20, a small inconsistency.
Figures: Fine. The ZOH and s-to-z drawings agree with the text. The widget appears before the discussion that uses its readout, which is fine.
Fixed by me:
- "Multiplying a signal by $z$ means 'one sample later'…" was clarified to "take the value one sample later" / "take the value one sample earlier, a delay of one sample". As first written it could be read the wrong way round.
- The example called $1/(\tau s + 1)$ "a [[derivative-filter]]". It is now "a first-order low-pass filter, the kind used as a [[derivative-filter]]", which is what the example and the later text treat it as.
For the editor:
1. The `control-loop-rate` glossary entry (10–30×) against the lesson (10–20×): pick one.

## estimation-filters   verdict: minor
Physics: All checked out. Low-pass variance $\alpha/(2-\alpha)$ re-derived; $\alpha = 0.02$ gives 0.0101; $\tau = 0.5$ s; 5° lag at 10°/s. Complementary-filter continuous form and the high-pass/low-pass split re-derived. Example: noise 0.20°, bias error $0.98 \times 0.01/0.02 = 0.49 ≈ 0.5°$. Optimal blend and $1/\sigma^2$ addition re-derived; figure numbers ($K = 0.64$, $\sigma = 1.2$) right. All three steps of the Kalman table recomputed (0.858/2.025, 0.830/1.388, 1.266/1.084). Steady state $P^- = 0.684$, $K = 0.146$. The widget's barometer and hovering-vehicle description matches its source. All seven problems checked out.
Corrections list: not in it.
Prose: Good, plain and well paced. The opening starts on the thing itself. Small points:
- `comp-bias-error` solution calls $\beta T/(1-\beta)$ "the filter's time constant", where the lesson defined $\tau = T/(1-\beta)$. The two differ by the factor $\beta$ (0.990 against 1.0 s). It's harmless, but say "about the time constant".
- `tuning-q-r`'s single solution refers to "the symptoms in the question (smooth, lagging, errors several times σ)", which only the second prompt mentions. With the first prompt the solution points at something that isn't there.
Figures: The blend and the cycle drawings match. Two stretches of about 700 words have no picture. (1) "Filtering: trading noise for lag": a plot of a noisy reading, its filtered version and the 5° lag on a ramp would make the trade visible. (2) "The complementary filter": a two-branch block diagram (gyro → ∫ → high-pass, accelerometer → low-pass, summed) would show the "complement" at a glance.
Fixed by me: "every attitude estimate that has flown is some way of combining a pair like this" became "just about every…", since "every" is too absolute.
For the editor:
1. Add the two figures above if the budget allows.
2. Make the `tuning-q-r` solution not depend on prompt 2's wording.
3. `comp-bias-error`: "about the time constant".

## Not checked
The curve geometry inside the SVGs (only their text labels), how the widgets look and behave in the app (I read their source only), and the second variant of every problem in detail. I computed the first variant and spot-checked the others' structure.
