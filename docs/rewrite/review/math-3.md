# Review: math-3

Five lessons, all read in full (prose, examples, think blocks, problems, hints, solutions, captions). None of them is in the "Writers' corrections on 12 December" list. Every problem was sampled with `bun scripts/content.ts sample`, and every number in prose and worked examples was recomputed. SVG figures were checked from their text and geometry; I did not see them rendered, and I did not run the widgets (only read their source for labels and controls).

## laplace-transform   verdict: minor
Physics: Re-derived the weight $K = e^{-st}$ from integration by parts, the step, exponential, $te^{-at}$ (by $d/da$), cosine and sine transforms, the shift rule, the derivative rule for $\dot x$ and $\ddot x$, the first-order lag step response, the door closer ($X = (s+3)/((s+1)(s+2))$, $A = 2$, $B = -1$, $x = 2e^{-t} - e^{-2t}$, checked $x(0) = 1$, $\dot x(0) = 0$), the complex-root example ($\tfrac12 e^{-t}\sin 2t$), the chain $b/(s^2(\tau s+1))$, the 10 Hz actuator ($\tau = 15.9$ ms, pole at $-63\,\text{s}^{-1}$), the fifth-order count of the opening chain, $G(0) = 1/k$. All problems: templates and sampled variants correct (cover-up, thermocouple 208.87 °C, overdamped servo 0.3996, ringing 1.103 Hz, etc.). One error of reasoning (not of result), line 153: "Two signals that differ by a constant have the same derivative, so the derivative's transform can't be built from $X(s)$ alone" is a non sequitur, since $X(s)$ does differ for the two signals (by $c/s$) and in fact determines $x(0)$. The real reason is that the one-sided transform sees a jump from 0 to $x(0)$ at switch-on, which $sX$ counts and $-x(0)$ removes. Fixed.
Prose: Reads well; a real lecture, opening on the pitch-loop puzzle ("Since when can you multiply differential equations?") and answering it at the end. The poles section ends in a run of four bold-led bullets ("**If the real part is negative,**…"), acceptable as parallel cases but slightly list-like.
Figures: Pitch-chain SVG matches the text (three boxes, the three ODEs, product of fractions). The s-plane figure has no sentence telling the reader what to look at before it appears; the paragraph after it does the work ("read a response off a map of the poles"), which is enough.
Fixed by me: line 153, the explanation of why $x(0)$ appears in the derivative rule (rewritten as the switch-on jump).
For the editor:
- Problem solutions print exponents as `e^{-1t}` and `e^{-1\,t}` when the parameter is 1 (`step-response-overdamped`, `read-the-poles`, `pole-oscillation-frequency`). Cosmetic; a template fix.
- The `cover-up-coefficient` solution writes $x(t) = \dots$ although the prompt only defines $X(s)$; harmless, but "its inverse, $x(t)$" would be cleaner.

## fourier   verdict: minor
Physics: Re-derived the product-to-sum identities and orthogonality, $b_k = (2/T)\int x\sin$, the square-wave integral half by half ($b_k = 4A/\pi k$, odd only), the half-wave-symmetry argument for missing even harmonics, the Leibniz series at the flat top, Gibbs ≈ 9% of the jump, Parseval and $8/\pi^2 = 81\%$, the limit to the transform, the aliasing phase argument ($2\pi nm$), 700 → 300 Hz, all five alias cases, the rectangular-pulse transform $w\,\mathrm{sinc}$, the scaling theorem $\tfrac1a X(f/a)$, 0.1 ms → 10 kHz, the first-order low-pass magnitude and $f_c = 1/2\pi\tau$. Sampled problems all correct. One imprecision, line 58: "$|c_k|$ is the strength of harmonic $k$"; for $k \ge 1$ it is half the amplitude, which matters if the reader later compares with $b_k$. Fixed with a parenthesis.
Prose: Good. The opening (accelerometer trace vs spectrum analyzer) starts on a thing, not a tour. The derivations are fully walked through and the voice holds through them.
Figures: Stacked-harmonics SVG and aliasing SVG agree with the text (1, ⅓, ⅕; 700 Hz with 1 ms samples and a dashed 300 Hz wave). The widget's second view ("Pulse width vs spectrum") exists, so the pointer at line 255 is right. Fine.
Fixed by me: line 58, $|c_k|$ is half the amplitude for $k \ge 1$.
For the editor:
- Line 285 says the first-order low-pass filter is "of the Laplace lesson" with $H(j\omega) = 1/(1+j\omega\tau)$. The Laplace lesson has the first-order lag $1/(\tau s+1)$ and the rule "put $s = j\omega$", but never calls it a low-pass filter or writes $H(j\omega)$. True, but a reader may not recognize it; "the first-order lag of the Laplace lesson, $1/(\tau s + 1)$, with $s = j\omega$" would connect them.
- `sharp-edges` solution: with the cutoff at the fundamental, the fundamental is passed at 0.71 and the third at 0.32, so "a little of the third" is a fair description; "five to ten times the clock frequency" is a common rule of thumb, unsourced.

## nonlinear-linearization   verdict: minor
Physics: Recomputed the skydiver ($v^* = 55.4$ m/s ≈ 199 km/h, $f' = -0.354\,\text{s}^{-1}$, $\tau = 2.82$ s, 5 → 1.84 → 0.25 m/s), $\tau = v^*/2g$, the pendulum Jacobian and eigenvalues, the damped case $\lambda^2 + c\lambda + g/L$, the buckled-strut problem ($J_{21} = -2a$ at $x^*$, $+a$ at the origin), the broom's equation of motion in the hand's frame (signs and lever arms agree with the figure), its $A$ and $B$, $\sqrt{L/g} = 0.32$ s, the small-angle error (0.5% at 10°, 4.6% at 30° as a fraction of $\theta$), and $T_0(1 + \theta_0^2/16)$ = 1.7% at 30°. Sampled problems correct as computed.
One real physics issue:
- Line 255 and problem `broom-growth`: "a tilt of one degree becomes ten degrees in about 0.7 s" uses pure $e^{\lambda t}$ growth. A broom that starts at a small tilt *from rest* contains both modes and goes as $\cosh\lambda t$; tenfold then takes $\operatorname{arccosh}(10)/\lambda = 0.96$ s, not 0.73 s. I hedged the prose (now "once the growing mode has taken over… If the broom starts from rest… nearer 1 s"). The problem is not fixed: its prompt says "starts with a very small tilt and no control" and the answer is $\ln(\text{ratio})/\lambda$. For ratio 2 the from-rest answer is $\operatorname{arccosh} 2/\lambda$, nearly twice $\ln 2/\lambda$. Either reword the prompt ("once the unstable mode dominates, how long does the tilt take to grow by a factor of…") or change the answer to `acosh(ratio) / lam` and say "starting from rest".
Prose: Lively and well paced: the broom and the nail as the frame, the falling body as the one-state warm-up, the Jacobian built entry by entry. "That's how long you've got" is a good line.
Figures: Tangent SVG and broom SVG agree with the text and with each other (lever arms $L\sin\varphi$, $L\cos\varphi$, $mu$ backward). The widget paragraph (line 165) says "At the inverted equilibrium the linear model runs off…" but doesn't tell the reader to switch the widget's "Linearize about" control to "Inverted"; one clause would fix that.
Fixed by me: "roughly eight seconds" → "about eight and a half seconds" (3τ = 8.5 s); the from-rest hedge at line 255; "act faster than $1/\lambda$" (a rate compared with a time) → "act in a time well under $1/\lambda$".
For the editor:
- `broom-growth` problem, as above (most serious item in this chunk).
- Line 165: tell the reader to switch the widget to the inverted equilibrium.
- Line 266, "A bigger rocket usually has a smaller $\lambda$": plausible by scaling (restoring torque ~ size³, inertia ~ size⁵), and hedged with "usually". Left as is.

## probability-noise   verdict: good
Physics: Recomputed $e^{-2} = 0.135$, the one-sided $3\sigma$ tail (0.135%, 1 in 741, once every 7.4 s at 100 Hz), RSS examples (14.1; 26.9 vs 45; 400 of 725), $\sigma/\sqrt N$ and $\sqrt{10} = 3.16$, the covariance formulas, the $\Delta v$ propagation (0.00395, 0.00526, 0.00658, 22.5 m/s), the least-squares example ($A^TA$, $A^T y = (9.2, 13.3)$, det 6, $a = 1.017$, $b = 2.05$, residuals $+0.083, -0.167, +0.083$), the slope formula and $\sigma_b$, and inverse-variance fusion including the minimizing $w$. The $\Delta v$ example's numbers (3,413 m/s; 126,500 → 19,000 kg) match the Falcon 9 second stage in `staging` and `stress-strain`. The ASDS deck "about 50 m wide" is right (about 52 m). All sampled problems correct.
Prose: Reads naturally. The pressure-sensor think block (a healthy sensor trips a 3σ rule every 7 s) is a good example of the voice reacting to its own number.
Figures: Gaussian and least-squares SVGs agree with the text (68.3/95.4/99.7; slope 2.05, residuals ±0.08/−0.17). The `noise-averaging` widget is dropped in with no sentence saying what to do with it (it has sliders for $\sigma$ and $N$ and a readout of $\sigma/\sqrt N$); one sentence before it ("Slide $N$ up and watch the average settle…") would help.
Fixed by me: nothing.
For the editor:
- Add a sentence introducing the `noise-averaging` widget.
- The $\Delta v$ example could say that these are roughly the Falcon 9 second stage of the staging lesson, which would tie it to a number the reader has met.

## optimization   verdict: good
Physics: Re-derived the tank ($r^3 = V/2\pi$, $h = 2r$, $A'' > 0$), the gradient-perpendicular-to-contour and steepest-ascent arguments, the Hessian eigen-decomposition, the worked two-variable example ($(2,-1)$, eigenvalues 3 and 1, $f = -3$) and the problem's general $-p^2/3$, the thruster split ($\lambda = 2$, $(1,2)$, $f = 5$, $f_{\min} = c^2/(a^2+b^2)$, 5.202 at $c = 5.1$), $\lambda = df^*/dc$, the tank multiplier $2/r$ (also checked directly: $dA^*/dV = 2/r$), the gradient-descent stability bound $2/\lambda$, the optimal fixed step and $\rho = (\kappa-1)/(\kappa+1)$, $\kappa = 100 \to 0.98$ (about 350 steps per factor of 1000). The zig-zag SVG's ellipses have axis ratio $\sqrt{10}$, consistent with $\kappa = 10$ in the caption. All sampled problems correct.
Prose: Good, with the right amount of talk. The apology for reusing $\lambda$ as a curvature is honest and well placed.
Figures: Both SVGs agree with the text ((1, 2), $f = 5$, the line $u_1 + 2u_2 = 5$; $\kappa = 10$). Fine.
Fixed by me: nothing.
For the editor:
- Line 289 ends the failure list with "This is the practical reason for caring about convexity", close to a moral; harmless.
- Line 232: "active, in which case… $\lambda > 0$" is strictly $\lambda \ge 0$ (degenerate cases), and the sign depends on convention; fine at this level.

Glossary: the short and long entries for the lessons' main terms (laplace-transform, transfer-function, pole, zero, s-domain, fourier-series, spectrum, time-frequency-tradeoff, jacobian, local-stability, equilibrium-point, root-sum-square, gaussian-distribution, least-squares, covariance, lagrange-multiplier, gradient-descent, convex-function) agree with the lessons.

Not checked: how any figure or widget looks when rendered; glossary entries other than those listed.
