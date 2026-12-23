---
id: frequency-domain
title: "Frequency-Domain Design: Bode, Margins and Delay"
summary: How to judge a loop's stability, and how far it is from losing it, from its open-loop frequency response, and why time delay limits how fast a loop can be.
minutes: 110
prereqs:
  - pid-control
  - ac-impedance-filters
exercises:
  - ac-impedance-filters
  - transfer-functions
  - pid-control
objectives:
  - Sketch the Bode plot of a loop transfer function from its factors, and recognize the factors in a measured one
  - Read the gain margin, phase margin and crossover frequency off a Bode plot
  - Work out the phase lag of a time delay and what it does to the margins
  - Explain how lead compensation (derivative action) adds phase, and what it costs
practice:
  - finish-the-throttle-loop
  - lighter-and-later
  - the-missing-decade
  - gyro-or-computer
  - filter-for-the-ripple
  - it-started-to-ring
  - gain-both-ways
terms:
  - gain-margin
  - phase-margin
  - crossover-frequency
  - control-bandwidth
  - time-delay
  - lead-compensation
  - nyquist-criterion
  - loop-shaping
notes: "Phase lag of delay = ω T_d. Rule of thumb: 45-60° phase margin, 6 dB gain margin. Nyquist at intuition
  level only (encirclements stated, not proven). Widget: loop Bode with gain and delay sliders, margins
  annotated, linked closed-loop step response. The widget's nominal loop is the test rocket PD design from
  pid-control (μ_c K_p = 9, μ_c K_d = 4.2): ω_c = 4.63 rad/s, PM 65°, delay margin 246 ms; 60 ms → PM 49°."
---

The PD pitch loop we designed for the test rocket (the small single-engine vehicle that takes off and lands vertically, our example vehicle for all of the control lessons) has its poles at $-2.1 \pm 2.1j$, well into the left half-plane, so on paper it's comfortably stable. Now let's put it on real hardware. The gyro filters its output before we ever see it, the flight computer runs the control law only a hundred times a second, and the gimbal actuator takes a moment to swing the engine once it's told to. Each of those holds the signal back a little, and together they add a delay of perhaps a few tens of milliseconds. Is the loop still stable? And if it is, how close did it come?

You'd think the pole positions would tell us, but they can't, easily. A pure delay hands on whatever it's given, unchanged, $T_d$ seconds late. Feed it an exponential $e^{st}$ and out comes $e^{s(t - T_d)} = e^{-sT_d}\,e^{st}$, the same exponential multiplied by $e^{-sT_d}$, so that factor is the delay's [[transfer-function|transfer function]], just as a derivative, which turns $e^{st}$ into $s\,e^{st}$, has the transfer function $s$. But $e^{-sT_d}$ isn't a ratio of polynomials. Put it in the loop and the characteristic equation stops being a polynomial too: it has infinitely many roots, and [[routh-hurwitz-criterion|Routh–Hurwitz]] has nothing to work on. Nor can we set delay aside as an awkward special case, because back in [the feedback lesson](lesson:feedback) it was delay, and nothing else, that turned a well-behaved loop unstable.

The way out is to stop asking where the poles are and follow a sine wave around the loop instead. In that picture delay is exact and simple to handle, and we learn more than whether the loop is stable. We learn *how far* it is from going unstable: how much extra gain or extra delay it could swallow before it fails.

## The loop at one frequency

So picture a sinusoid at some frequency $\omega$ already traveling around the loop. Each time it passes through the [[loop-gain|loop transfer function]] $L$, which is everything it meets on one trip around (controller times plant, $L = CG$), its amplitude is multiplied by $|L(j\omega)|$ and its phase is shifted by $\angle L(j\omega)$. (It's $L(j\omega)$ that acts on it because a sinusoid at $\omega$ is the real part of $e^{j\omega t}$, which is $e^{st}$ with $s = j\omega$.) Then it reaches the summing junction, and the minus sign there turns it upside down. Now suppose $L$ happened to shift it by exactly $-180°$, half a cycle, and left its size alone. Half a cycle late is the same as upside down, and the minus sign turns it upside down again, so the wave comes back exactly in step with the one that went in. It can go around forever with no input at all, an oscillation the loop makes for itself.

::figure[A sinusoid followed once around the loop. If $L$ delays it by half a cycle without changing its size, the minus sign at the junction turns it back into the wave that went in, and the loop sustains it with no input at all.]{src="figures/frequency-domain-loop-sine.svg" alt="A feedback loop with a summing junction on the left, a box L of j omega on the top path, and the return path along the bottom. Small sketches of a sinusoid show it entering L, and leaving L shifted by half a cycle, so that it is upside down but the same size. It returns unchanged along the bottom path, and the minus sign at the junction turns it over, which makes it the same wave that entered L."}

That puts the edge of instability at $L(j\omega) = -1$: **a gain of 1 and a phase of $-180°$, both at the same frequency.** The algebra of [transfer functions](lesson:transfer-functions) says the same thing. Closing the loop around $L$ gives the [[closed-loop-transfer-function|closed-loop transfer function]] $Y/R = L/(1 + L)$, so the closed-loop poles, the values of $s$ that make its denominator zero, are the roots of

$$1 + L(s) = 0$$

When a loop sits right on the border of stability, a pair of those roots lies on the imaginary axis at $s = \pm j\omega$. Put $s = j\omega$ into the equation and it says $L(j\omega) = -1$ there. So everything from here on is one question, asked in several ways: how close does $L(j\omega)$ come to the point $-1$?

To see $L(j\omega)$ at a glance we draw its [[bode-plot]], as we did for filters in [the AC circuits lesson](lesson:ac-impedance-filters): its magnitude in decibels and its phase in degrees, both plotted against $\log\omega$. It suits a loop especially well, because a loop is a chain of pieces multiplied together, $L = CG$, and the logarithm turns products into sums. A magnitude in decibels is $20\log_{10}$ of the size, so

$$20\log_{10}|CG| = 20\log_{10}|C| + 20\log_{10}|G|$$

and the phase of a product is the sum of the phases anyway. So the Bode plot of $L$ is just the *sum* of the plots of its factors, and once you know a handful of factors you can sketch most loops by adding them up:

| Factor | Magnitude | Phase |
|---|---|---|
| Integrator $1/s$ | slope $-20$ dB/decade | $-90°$ |
| Double integrator $\mu_c/s^2$ | slope $-40$ dB/decade | $-180°$ |
| Lag $1/(\tau s + 1)$ | flat, then $-20$ dB/dec beyond $1/\tau$ | $0°$ to $-90°$ ($-45°$ at $1/\tau$) |
| PD $K_p + K_d s$ | flat, then $+20$ dB/dec beyond $K_p/K_d$ | $0°$ to $+90°$ |
| Delay $e^{-sT_d}$ | $0$ dB (unchanged) | $-\omega T_d$ rad |

You get every row by putting $s = j\omega$ and looking at the complex number that comes out. The integrator becomes $1/(j\omega)$, and multiplying top and bottom by $j$ (with $j^2 = -1$) turns that into $-j/\omega$. Its size, $1/\omega$, falls by a factor of 10 for every factor of 10 in frequency, and a factor of 10 in amplitude is 20 dB, so that's $-20$ dB per decade. And $-j$ points straight down in the complex plane, which is a phase of $-90°$. The double integrator is that twice over, $-40$ dB per decade and $-180°$. The lag is close to 1 when $\omega$ is well below $1/\tau$, because then the $\tau s$ is tiny next to the 1, and close to an integrator, $1/(\tau j\omega)$, when $\omega$ is well above it, so it starts flat at $0°$ and ends up sloping down at $-90°$. The PD term is the mirror image, flat at first and then rising like $K_d s$. The delay's row takes a little more thought, and it gets a section of its own.

:::think
Try it on the test rocket's pitch loop from [PID control](lesson:pid-control). There the plant was the double integrator $\mu_c/s^2$ with $\mu_c = 10\,\text{s}^{-2}$, and the PD gains gave $\mu_c K_p = 9$ and $\mu_c K_d = 4.2$, so

$$L(s) = \frac{\mu_c(K_p + K_d s)}{s^2} = \frac{9 + 4.2\,s}{s^2}$$

Sketch its Bode plot. What's the phase at very low frequency, and at very high frequency? Where does the slope change?

---

At low frequency the PD term is nearly just the $9$, so $L \approx 9/s^2$: a slope of $-40$ dB/dec and a phase of $-180°$. The bare double integrator sits exactly on the edge. The slope changes at the PD corner, $\omega = 9/4.2 \approx 2.1\,\text{rad/s}$. Above it the PD term grows like $4.2\,s$, one of the $s$'s on the bottom cancels, and $L \approx 4.2/s$, with a slope of $-20$ dB/dec and a phase climbing toward $-90°$. So it's the derivative term, and only that, that lifts the phase off $-180°$.
:::

## Margins: how far from the edge

A loop that's stable on paper can be pushed to $-1$ in two ways. It can have more gain than we assumed, because the engine is a bit stronger or the vehicle lighter than the model said. Or it can have more phase lag than we assumed, because the actuator is slower than its datasheet or there's an extra delay we didn't count. So we keep a margin against each, a measure of how much of it the loop could absorb. Those two margins and one frequency are the three numbers that sum up the state of a loop, and all three are read off the Bode plot of $L$.

The frequency is the [[crossover-frequency]] $\omega_c$, where $|L(j\omega_c)| = 1$, which is 0 dB. Below $\omega_c$ the loop gain is bigger than 1 and the feedback has real authority over what happens. Above it the gain is less than 1 and the feedback fades out. That's why the closed-loop [[control-bandwidth]], the range of frequencies the loop can actually follow, comes out roughly the size of $\omega_c$.

The first margin is the [[phase-margin]], how far the phase at crossover still is from $-180°$:

$$\text{PM} = 180° + \angle L(j\omega_c)$$

The second is the [[gain-margin]]. Find the frequency $\omega_{180}$ where the phase is $-180°$, and ask by what factor the gain could be multiplied before $|L|$ reached 1 there:

$$\text{GM} = \frac{1}{|L(j\omega_{180})|}$$

It's usually quoted in decibels, $20\log_{10}\text{GM}$.

Notice how the two margins are set up. Each is measured at the frequency where the *other* half of the edge condition already holds. At crossover the size is already 1, so the only question left is how much more lag it would take to bring the phase to $-180°$. At $\omega_{180}$ the phase is already $-180°$, so the only question is how much more gain would bring the size up to 1. The figure marks both on a typical loop.

::figure[The two margins on a Bode diagram. The phase margin is read at the frequency where the magnitude crosses 0 dB; the gain margin at the frequency where the phase crosses $-180°$.]{src="figures/frequency-domain-margins.svg" alt="A Bode diagram of a loop with an integrator and two lags. Top panel: the magnitude of L in decibels against frequency on a log scale, falling steadily and crossing the 0 dB line at the crossover frequency. Bottom panel: the phase of L, starting near minus 90 degrees and falling, and crossing the minus 180 degree line at a frequency higher than the crossover. A vertical arrow in the phase panel at the crossover frequency marks the phase margin, the gap between the phase curve and minus 180 degrees. A vertical arrow in the magnitude panel, at the frequency where the phase crosses minus 180 degrees, marks the gain margin, the gap between the magnitude curve and 0 dB."}

```problem
id: finish-the-throttle-loop
level: 1
params:
  K: {range: [4, 12], step: 0.5}
  t1: {range: [20, 60], step: 5}
  t2: {range: [80, 200], step: 10}
derived:
  T1: t1 / 1000
  T2: t2 / 1000
  w: 1 / sqrt(T1 * T2)
  x1: w * T1
  x2: w * T2
  h1: sqrt(1 + x1^2)
  h2: sqrt(1 + x2^2)
  mag: K / (w * h1 * h2)
  gm: 1 / mag
  db: 20 * log10(gm)
require: db > 8
prompt: |
  This one is half done, and you finish it.

  A flight computer holds an engine's chamber pressure at its setpoint by moving a throttle valve. The controller is a pure integrator, the valve lags by ${{t1}}\,\text{ms}$ and the feed line and chamber together lag by ${{t2}}\,\text{ms}$, so

  $$L(s) = \frac{K}{s\,(\tau_1 s + 1)(\tau_2 s + 1)}, \qquad K = {{K}}\,\text{s}^{-1}, \quad \tau_1 = {{T1}}\,\text{s}, \quad \tau_2 = {{T2}}\,\text{s}$$

  What's its gain margin, in decibels?

  **First,** the phase. The integrator gives $-90°$, and the lags take off $\arctan\omega\tau_1$ and $\arctan\omega\tau_2$.

  **Second,** the frequency where that comes to $-180°$. The two arctangents have to add up to $90°$, and two angles do that when their tangents multiply to 1. So $\omega^2\tau_1\tau_2 = 1$, and

  $$\omega_{180} = \frac{1}{\sqrt{\tau_1\tau_2}} = \frac{1}{\sqrt{ {{T1}} \times {{T2}} }} \approx {{w}}\,\text{rad/s}$$

  **Third,** find the size of $L$ at that frequency, and turn it into a margin.
answer: db
unit: dB
abs: 0.3
hints:
  - The sizes of the factors multiply. A lag $\tau s + 1$ on the bottom divides by $\sqrt{1 + (\omega\tau)^2}$.
  - The gain margin is the factor by which the gain could still grow before $|L|$ reached 1 there.
solution: |
  Each factor on the bottom divides by its own size. The integrator's is $\omega$, and a lag's is $\sqrt{1 + (\omega\tau)^2}$. With $\omega_{180}\tau_1 = {{x1}}$ and $\omega_{180}\tau_2 = {{x2}}$,

  $$|L| = \frac{ {{K}} }{ {{w}} \times \sqrt{1 + {{x1}}^2} \times \sqrt{1 + {{x2}}^2} } \approx {{mag:4}}$$

  The gain could grow by the reciprocal of that before $|L|$ reached 1:

  $$\text{GM} = \frac{1}{ {{mag:4}} } \approx {{gm:4}}, \qquad 20\log_{10}{{gm:4}} \approx {{db:3}}\,\text{dB}$$

  The usual minimum is 6 dB, so there's room to turn this loop up.
```

## How much margin is enough

No amount of mathematics can settle this. It depends on how far the real vehicle might stray from its model, and engineers have come to aim for these:

:::rule[Target margins]
Aim for a phase margin of **45° to 60°** and a gain margin of **at least 6 dB**, which is a factor of 2. When one [[dominant-poles|dominant pair of poles]] shapes the closed loop, its [[damping-ratio|damping ratio]] is roughly the phase margin in degrees divided by 100, $\zeta \approx \text{PM}/100$, good up to about 60°. So a 45° margin gives $\zeta \approx 0.45$, and about 20% [[overshoot]].
:::

It's worth seeing where $\zeta \approx \text{PM}/100$ comes from, since it turns the new number into one you already have a feel for. Take the simplest loop that closes into the standard second-order system, $L = \omega_n^2/[s(s + 2\zeta\omega_n)]$. Multiply $1 + L = 0$ through by $s(s + 2\zeta\omega_n)$ and you get $s^2 + 2\zeta\omega_n s + \omega_n^2 = 0$, the familiar pair of poles with damping ratio $\zeta$. Now let's get that loop's phase margin, and see how it depends on $\zeta$.

:::think
Say the loop crosses over at $\omega_c$. Put $s = j\omega_c$ into the two factors on the bottom, $s$ and $s + 2\zeta\omega_n$, add up the lags they cause, and find the phase margin in radians.

```formula
lhs: \text{PM}
answer: atan(2 * zeta * wn / wc)
vars: [zeta, wn, wc]
symbols: {zeta: \zeta, wn: \omega_n, wc: \omega_c}
catch:
  - answer: atan(wc / (2 * zeta * wn))
    say: That's the lag of the second factor. The margin is what's left of half a cycle once both lags have been taken off.
  - answer: pi - atan(wc / (2 * zeta * wn))
    say: The plain s on the bottom is an integrator. It costs some phase too.
  - answer: pi / 2 + atan(wc / (2 * zeta * wn))
    say: That's the whole lag of the loop. How far is it from half a cycle?
```

---

The integrator costs $\pi/2$ at every frequency. The other factor is the complex number $2\zeta\omega_n + j\omega_c$, whose angle is $\arctan(\omega_c/2\zeta\omega_n)$, and because it's on the bottom that's a lag. Half a cycle is $\pi$, so what's left is

$$\text{PM} = \pi - \frac{\pi}{2} - \arctan\frac{\omega_c}{2\zeta\omega_n} = \arctan\frac{2\zeta\omega_n}{\omega_c}$$

The last step is a right triangle: its two sharp angles add up to $\pi/2$, and the tangent of one is the tangent of the other upside down.
:::

We still need $\omega_c$. When the damping is light, $2\zeta\omega_n$ is small next to $\omega_c$, the loop is nearly $\omega_n^2/s^2$, and it crosses over close to $\omega_n$. Then the margin is about $\arctan 2\zeta$, and for a small angle that's $2\zeta$ radians, or $115\,\zeta$ in degrees. There's the rule already, give or take. For the exact answer set $|L| = 1$, which is $\omega_c^2(\omega_c^2 + 4\zeta^2\omega_n^2) = \omega_n^4$, a quadratic in $\omega_c^2$, and its positive root is

$$\omega_c = \omega_n\sqrt{\sqrt{1 + 4\zeta^4} - 2\zeta^2}$$

Put that into the arctangent and $\omega_n$ cancels, so the margin depends on $\zeta$ alone:

| $\zeta$ | Phase margin |
|:--:|:--:|
| 0.3 | 33° |
| 0.45 | 48° |
| 0.6 | 59° |
| 0.8 | 70° |

Up to about 60° that's very nearly the straight line $\text{PM} = 100\zeta$ degrees, and the rule is that line read backward. Past 60° the true curve bends away. And much below 45° the damping gets thin and the step response starts to ring.

## The test rocket's margins

:::example[Margins of the test rocket's design]
Find $\omega_c$ and the phase margin for $L = (9 + 4.2s)/s^2$.

---

The phase margin is read at the crossover, so there are two jobs and they come in that order: find the frequency where the size of $L$ is 1, then find the phase there.

Let's guess before calculating. At the PD corner, $\omega = 9/4.2 \approx 2.14\,\text{rad/s}$, the two parts of the top are equal, $9 + 9j$, which has a size of $9\sqrt2 \approx 12.7$, and the bottom is $\omega^2 \approx 4.6$. So $|L|$ is still about 2.8 there, well above 1, and the crossover has to be higher up, where the derivative's lead has had longer to build. We should expect a healthy margin.

For the crossover, put $s = j\omega$. The top becomes $9 + 4.2j\omega$, whose squared size is $81 + 17.64\,\omega^2$, and the bottom becomes $(j\omega)^2 = -\omega^2$, whose squared size is $\omega^4$. Setting the ratio to 1,

$$|L(j\omega)|^2 = \frac{81 + 17.64\,\omega^2}{\omega^4} = 1$$

Multiply through by $\omega^4$ and this is a quadratic in $\omega^2$. Take the positive root, since $\omega^2$ can't be negative:

$$\omega^4 - 17.64\,\omega^2 - 81 = 0 \;\Longrightarrow\; \omega_c^2 = \frac{17.64 + \sqrt{17.64^2 + 4 \times 81}}{2} = 21.4$$

so $\omega_c = 4.63\,\text{rad/s}$. Now the phase there. The factor $1/s^2$ contributes $-180°$ at every frequency, and the PD term $9 + 4.2j\omega$ contributes the angle of that complex number, $\arctan(4.2\,\omega_c/9) = \arctan(2.16) = 65.2°$. So

$$\text{PM} = 180° + (-180° + 65.2°) = 65°$$

That's as healthy as we guessed, a little above the target range. It's also a check on the rule of thumb. These gains came from a design for $\zeta = 0.7$ in [PID control](lesson:pid-control), and $\text{PM}/100$ would have guessed 0.65, a little low, which is what we'd expect just past 60°.

The phase never comes back down to $-180°$, because the PD lead only grows toward $+90°$ as the frequency rises. So there's no $\omega_{180}$ at all, and the gain margin is infinite. This design is very comfortable, at least until we add delay.
:::

I should be honest about one thing. Judging stability from those two crossings is a shortcut that works for most loops, but it isn't the whole story. The complete test is the [[nyquist-criterion]], which looks at the whole curve that $L(j\omega)$ traces in the complex plane as $\omega$ runs over all frequencies, and counts how many times that curve goes around the point $-1$. I'll just state it rather than prove it. When $L$ has no poles in the right half-plane, the closed loop is stable if the curve doesn't encircle $-1$, and the margins measure how close it passes.

The interesting case is a plant that's unstable on its own, open loop, such as a rocket flying through the air with its center of pressure ahead of its center of mass. Then the curve has to encircle $-1$, once counterclockwise for each unstable pole. And for that kind of loop too *little* gain is also unstable, which makes sense, because a weak controller can't catch a plant that's running away. So the gain margin has a lower limit as well as an upper one. [Thrust vector control](lesson:tvc-control) deals with that case.

```problem
id: pd-loop-phase-margin
level: 2
params:
  a: {range: [4, 25], step: 1}
  b: {range: [2, 8], step: 0.5}
derived:
  wc: sqrt((b^2 + sqrt(b^4 + 4 * a^2)) / 2)
  pm: atand(b * wc / a)
prompt: |
  A PD-controlled double integrator has the loop transfer function $L(s) = \dfrac{ {{a}} + {{b}}\,s}{s^2}$. Find its phase margin in degrees.
answer: pm
unit: °
hints:
  - Write $L$ as $(a + bs)/s^2$. Setting $|L(j\omega)| = 1$ then gives $\omega^4 - b^2\omega^2 - a^2 = 0$, a quadratic in $\omega^2$.
  - At crossover the phase is $-180° + \arctan(b\,\omega_c/a)$.
solution: |
  First find the crossover. Write $L$ as $(a + bs)/s^2$, with $a = {{a}}$ and $b = {{b}}$. With $s = j\omega$ its squared size is $(a^2 + b^2\omega^2)/\omega^4$, and setting that to 1 gives a quadratic in $\omega^2$, whose positive root is

  $$\omega_c^2 = \frac{b^2 + \sqrt{b^4 + 4a^2}}{2} \;\Longrightarrow\; \omega_c = {{wc:4}}\,\text{rad/s}$$

  The double integrator contributes $-180°$ at every frequency, so the phase margin is just the lead of the PD term at crossover:

  $$\text{PM} = \arctan\frac{ {{b}} \times {{wc:4}} }{ {{a}} } = {{pm:3}}^\circ$$
```

```problem
id: the-missing-decade
level: 3
params:
  wn: {range: [0.25, 0.5], step: 0.05}
  zeta: {range: [0.35, 0.8], step: 0.05}
derived:
  a0: wn^2
  b0: 2 * zeta * wn
  s1: sqrt(a0^2 + (b0 * 0.01)^2) / 0.0001
  s2: sqrt(a0^2 + (b0 * 0.02)^2) / 0.0004
  s3: sqrt(a0^2 + (b0 * 5)^2) / 25
  s4: sqrt(a0^2 + (b0 * 10)^2) / 100
  m1: round(20 * log10(s1), 1)
  m2: round(20 * log10(s2), 1)
  m3: round(20 * log10(s3), 1)
  m4: round(20 * log10(s4), 1)
  p1: round(-180 + atand(b0 * 0.01 / a0))
  p2: round(-180 + atand(b0 * 0.02 / a0))
  p3: round(-180 + atand(b0 * 5 / a0))
  p4: round(-180 + atand(b0 * 10 / a0))
  L1: 10^(m1 / 20)
  L4: 10^(m4 / 20)
  a: 0.0001 * L1
  b: 10 * L4
  wc: sqrt((b^2 + sqrt(b^4 + 4 * a^2)) / 2)
  pm: atand(b * wc / a)
prompt: |
  A satellite's attitude loop, a PD controller driving reaction wheels, has been tested on an air bearing. The engineers sent sine waves around the loop and recorded the size and the phase of $L(j\omega)$:

  | $\omega$ (rad/s) | Size of $L$ (dB) | Phase |
  |:--:|:--:|:--:|
  | 0.01 | ${{m1:.1f}}$ | ${{p1}}°$ |
  | 0.02 | ${{m2:.1f}}$ | ${{p2}}°$ |
  | 0.04 to 3 | not usable | not usable |
  | 5 | ${{m3:.1f}}$ | ${{p3}}°$ |
  | 10 | ${{m4:.1f}}$ | ${{p4}}°$ |

  In between, the bearing's own swinging spoiled every reading, and in orbit there won't be a bearing. The satellite is stiff, and the wheels respond far faster than anything in the table. What phase margin will the loop have in orbit?
answer: pm
unit: °
tolerance: 0.03
hints:
  - The crossover is somewhere in the gap. What transfer function has both of these ends?
  - A PD controller around a rigid body in space gives $L = (a + bs)/s^2$. Which of $a$ and $b$ shows at the low end, and which at the high end?
solution: |
  The margin is read where the size crosses 0 dB, and that's in the gap, so we have to reconstruct what we can't see. The ends tell us what it is. From 0.01 to 0.02 the size falls by about 12 dB for a doubling, which is $-40$ dB per decade, with a phase near $-180°$: a double integrator. From 5 to 10 it falls by about 6 dB, $-20$ dB per decade, with a phase near $-90°$. That's PD control of a rigid body, $L = (a + bs)/s^2$, with $a$ in charge at the low end and $b$ at the high end.

  At 0.01 rad/s, $|L| \approx a/\omega^2$, and ${{m1:.1f}}$ dB is a factor of $10^{ {{m1:.1f}}/20} \approx {{L1:4}}$:

  $$a \approx {{L1:4}} \times 0.01^2 \approx {{a:3}}\,\text{s}^{-2}$$

  At 10 rad/s, $|L| \approx b/\omega$, and ${{m4:.1f}}$ dB is a factor of ${{L4:4}}$:

  $$b \approx {{L4:4}} \times 10 \approx {{b:3}}\,\text{s}^{-1}$$

  Now it's the test rocket's calculation over again. Setting $|L| = 1$ gives $\omega_c^4 - b^2\omega_c^2 - a^2 = 0$, whose positive root is $\omega_c \approx {{wc:3}}\,\text{rad/s}$, inside the gap as we expected, and

  $$\text{PM} = \arctan\frac{b\,\omega_c}{a} \approx {{pm:3}}°$$

  I'd still want the test repeated on a better bearing before flying, and now you know what it ought to show.
```

## Delay removes phase

What does a pure delay do to a sine wave? It doesn't make it any bigger or smaller. It just shows up $T_d$ seconds late. To turn that lateness into a phase, compare it with the length of a cycle. One period at frequency $\omega$ lasts $2\pi/\omega$ seconds and is worth $2\pi$ radians of phase. A delay of $T_d$ is the fraction $T_d\omega/2\pi$ of a period, so it costs that fraction of $2\pi$, which is $\omega T_d$ radians. The transfer function says the same thing. At $s = j\omega$ the delay's $e^{-sT_d}$ becomes $e^{-j\omega T_d}$, a complex number of size 1 at the angle

$$\angle e^{-j\omega T_d} = -\omega T_d \quad\text{radians}$$

So on a Bode plot a [[time-delay]] doesn't touch the gain curve at all, and it bends the phase curve down more and more steeply as the frequency rises, because the same few milliseconds are a bigger and bigger fraction of a shorter and shorter cycle. That makes it easy to account for. The crossover $\omega_c$ is set by the gain curve alone, so adding delay doesn't move it, and all the delay does is take $\omega_c T_d$ off the phase margin, right at the frequency where the margin is read.

:::think
So how much delay brings the loop to the edge of instability? Take the phase margin $\text{PM}$ in radians.

```formula
lhs: T_{d,\max}
answer: PM / wc
vars: [PM, wc]
symbols: {PM: '\text{PM}', wc: \omega_c}
catch:
  - answer: PM * wc
    say: Check the units. A margin in radians times a frequency in radians per second isn't a time.
  - answer: (pi - PM) / wc
    say: That's how far the loop has already turned the wave. What's left before the edge?
  - answer: pi / wc
    say: A delay would need to take that much only if the rest of the loop took nothing.
```

---

The margin that's left is $\text{PM} - \omega_c T_d$, and the loop is on the edge when none is left:

$$\text{PM} - \omega_c T_d = 0 \qquad\Longrightarrow\qquad T_{d,\max} = \frac{\text{PM}}{\omega_c}$$

The margin has to be in radians here, because $\omega_c T_d$ is.
:::

:::key[Delay and phase margin]
$$\text{PM}_{\text{with delay}} = \text{PM} - \omega_c T_d \qquad\Longrightarrow\qquad T_{d,\max} = \frac{\text{PM (rad)}}{\omega_c}$$

$T_{d,\max}$ is the **delay margin**, the extra delay that would bring the loop to the edge. A fast loop has a large $\omega_c$, so it tolerates little delay.
:::

Let's try it on the test rocket. The design had $\text{PM} = 65°$ at $\omega_c = 4.63\,\text{rad/s}$, and in radians the margin, 65.2° before rounding, is $65.2 \times \pi/180 = 1.14$, so the delay margin is $1.14/4.63 = 0.246\,\text{s}$. That's about a quarter of a second, which sounds like a lot. But we don't want to fly at the edge. If we want to keep a 45° margin, the loop can afford to lose only $65° - 45° = 20°$, which is $0.35\,\text{rad}$, and that buys $0.35/4.63 \approx 0.076\,\text{s}$, or 76 ms, of delay. A few tens of milliseconds of filtering, computing and actuating, the amount we guessed at the start, is already eating a good part of that.

::widget{name="loop-bode-margins"}

The figure starts with 60 ms of delay, which costs $4.63 \times 0.060 = 0.28\,\text{rad}$, about 16°, and so has already brought the phase margin down from 65° to 49°. Raise the delay toward 250 ms and watch the step response start to ring and then diverge, while the gain curve stays exactly where it was.

:::think
In [the feedback lesson](lesson:feedback) we found that the loop $\dot y = -K\,y(t - T_d)$ goes unstable at $KT_d = \pi/2$. That loop is an integrator with gain $K$ seen through a delay, $L(s) = K e^{-sT_d}/s$. Can you get the same result from the phase margin?

---

Delay doesn't change the size, so $|L(j\omega)| = K/\omega$, which is 1 at $\omega_c = K$. At that frequency the integrator contributes $-90°$, which is $-\pi/2$, and the delay contributes $-\omega_c T_d = -KT_d$ radians. So

$$\text{PM} = \pi + \left(-\frac{\pi}{2} - KT_d\right) = \frac{\pi}{2} - KT_d$$

which reaches zero at $KT_d = \pi/2$. It's the same answer, and now we can also see how much margin any particular gain leaves.
:::

Delay isn't only computer latency, either. An actuator that responds like a lag $1/(\tau_a s + 1)$ has a phase of $-\arctan(\omega\tau_a)$, and when $\omega\tau_a$ is small the arctangent is close to its argument, so the phase is about $-\omega\tau_a$. That's exactly what a delay of $\tau_a$ would cost, so an actuator that's quick compared with the loop eats phase near crossover like a delay equal to its time constant. The test rocket's gimbal actuator, with $\tau_a \approx 16\,\text{ms}$ ([transfer functions](lesson:transfer-functions)), has $\omega_c\tau_a = 4.63 \times 0.016 = 0.074$ at our crossover, so it takes about $0.074\,\text{rad}$, or 4°. Sampling in a digital controller adds roughly another half a sample period ([digital control](lesson:digital-control) counts this). Add them all up along the chain from sensor to nozzle, and each millisecond of it costs $\omega_c \times 1\,\text{ms}$ radians of phase margin, more for a faster loop.

```problem
id: delay-phase-lag
level: 1
quick: true
params:
  w: {range: [2, 30], step: 1}
  Tms: {range: [10, 100], step: 5}
derived:
  lagr: w * Tms / 1000
  lag: deg(lagr)
prompts:
  - |
    A loop crosses over at $\omega_c = {{w}}\,\text{rad/s}$. How much phase margin, in degrees, does a ${{Tms}}\,\text{ms}$ delay cost it?
  - |
    What phase lag, in degrees, does a delay of ${{Tms}}\,\text{ms}$ add at ${{w}}\,\text{rad/s}$?
answer: lag
unit: °
hint: A delay $T_d$ shifts the phase by $-\omega T_d$ radians.
solution: |
  The lag is $\omega T_d$, with the delay converted to seconds by dividing by 1,000. That gives radians, and multiplying by $180/\pi$ turns it into degrees:

  $$\omega T_d = {{w}} \times {{Tms}}/1{,}000 = {{lagr}}\,\text{rad} = {{lag:3}}^\circ$$
```

```problem
id: delay-for-45-margin
level: 2
params:
  a: {range: [4, 25], step: 1}
  b: {range: [3, 8], step: 0.5}
derived:
  wc: sqrt((b^2 + sqrt(b^4 + 4 * a^2)) / 2)
  pm: atand(b * wc / a)
  spare: rad(pm - 45)
  Tms: 1000 * spare / wc
  Ts: spare / wc
require: pm > 52
prompt: |
  The loop $L(s) = \dfrac{ {{a}} + {{b}}\,s}{s^2}$ has crossover $\omega_c = {{wc:4}}\,\text{rad/s}$ and phase margin ${{pm:4}}^\circ$. How much delay, in milliseconds, can be added before the phase margin falls to $45°$?
answer: Tms
unit: ms
hints:
  - Delay leaves $\omega_c$ where it is and subtracts $\omega_c T_d$ radians of phase.
solution: |
  The phase we can afford to give up is ${{pm:4}}^\circ - 45^\circ$. Delay doesn't move the crossover, and it costs $\omega_c T_d$ radians there. So turn the spare phase into radians, set $\omega_c T_d$ equal to it, and divide by $\omega_c$:

  $$T_d = \frac{({{pm:4}} - 45) \times \pi/180}{ {{wc:4}} } \approx {{Ts:3}}\,\text{s} = {{Tms:3}}\,\text{ms}$$
```

```problem
id: integrator-delay-gm
level: 2
params:
  K: {range: [2, 20], step: 1}
  Tms: {range: [10, 60], step: 5}
derived:
  Td: Tms / 1000
  w180: pi / (2 * Td)
  gm: w180 / K
  gmdb: 20 * log10(gm)
require: K * Td < 0.6
prompt: |
  A loop $L(s) = \dfrac{ {{K}}\,e^{-sT_d} }{s}$ has a delay $T_d = {{Tms}}\,\text{ms}$. What is its gain margin in decibels?
answer: gmdb
unit: dB
hints:
  - The phase reaches $-180°$ when the delay has taken another $90°$ off the integrator's $-90°$, that is, at $\omega T_d = \pi/2$.
solution: |
  The integrator gives $-90°$ and the delay $-\omega T_d$, so in radians the phase is $-\pi/2 - \omega T_d$. That reaches $-180°$, which is $-\pi$, when $\omega T_d = \pi/2$:

  $$\omega_{180} = \frac{\pi}{2T_d} = {{w180:5}}\,\text{rad/s}$$

  At that frequency $|L| = K/\omega_{180} = {{K}}/{{w180:5}}$, so the gain could be multiplied by the reciprocal of that before $|L|$ reached 1:

  $$\text{GM} = \frac{\omega_{180}}{K} = {{gm:4}}, \qquad 20\log_{10}{{gm:4}} \approx {{gmdb:3}}\,\text{dB}$$
```

```problem
id: integrator-delay-pm
type: expression
level: 2
vars: {K: [1, 10], T: [0.01, 0.1]}
lhs: \text{PM}
catch:
  - {answer: pi / 2 + K * T, say: "Does delay add to the margin or take away from it?"}
  - {answer: pi - K * T, say: "The integrator has taken some phase as well."}
prompt: |
  Write the phase margin, in **radians**, of $L(s) = K e^{-sT}/s$, in terms of the gain $K$ and the delay $T$.
answer: pi / 2 - K * T
answerTex: \frac{\pi}{2} - KT
solution: |
  The delay doesn't change the size, so $|L(j\omega)| = K/\omega$ and the crossover is at $\omega_c = K$. The phase there is the integrator's $-\pi/2$ plus the delay's $-KT$, so

  $$\text{PM} = \pi + \left(-\frac{\pi}{2} - KT\right) = \frac{\pi}{2} - KT$$
```

```problem
id: lighter-and-later
level: 2
cases:
  - {f1: 0.1, m1: 22.2, p1: -151, f2: 0.3, m2: 8.2, p2: -128, f3: 0.7, m3: 0, p3: -127, f4: 1.6, m4: -7.5, p4: -151, f5: 2.5, m5: -11.6, p5: -180, f6: 5, m6: -18.7, p6: -262}
  - {f1: 0.1, m1: 25.7, p1: -159, f2: 0.3, m2: 10.2, p2: -136, f3: 0.8, m3: 0, p3: -129, f4: 1.9, m4: -8.0, p4: -151, f5: 3, m5: -12.3, p5: -180, f6: 6, m6: -19.7, p6: -259}
  - {f1: 0.1, m1: 19.8, p1: -147, f2: 0.3, m2: 6.6, p2: -127, f3: 0.6, m3: 0, p3: -128, f4: 1.3, m4: -7.0, p4: -152, f5: 2, m5: -10.9, p5: -180, f6: 4, m6: -17.6, p6: -263}
  - {f1: 0.1, m1: 28.8, p1: -162, f2: 0.3, m2: 12.7, p2: -138, f3: 1, m3: 0, p3: -127, f4: 2.5, m4: -8.5, p4: -151, f5: 4, m5: -13.2, p5: -180, f6: 8, m6: -21.3, p6: -256}
  - {f1: 0.1, m1: 23.4, p1: -151, f2: 0.3, m2: 9.5, p2: -128, f3: 0.8, m3: 0, p3: -129, f4: 1.6, m4: -6.3, p4: -151, f5: 2.5, m5: -10.4, p5: -180, f6: 5, m6: -17.5, p6: -262}
  - {f1: 0.1, m1: 25.9, p1: -156, f2: 0.3, m2: 11.0, p2: -132, f3: 0.9, m3: 0, p3: -129, f4: 1.9, m4: -6.8, p4: -151, f5: 3, m5: -11.2, p5: -180, f6: 6, m6: -18.6, p6: -260}
  - {f1: 0.1, m1: 26.9, p1: -156, f2: 0.3, m2: 11.9, p2: -131, f3: 1, m3: 0, p3: -126, f4: 2.2, m4: -7.2, p4: -150, f5: 3.5, m5: -11.7, p5: -180, f6: 7, m6: -19.5, p6: -259}
  - {f1: 0.1, m1: 22.1, p1: -157, f2: 0.3, m2: 7.2, p2: -134, f3: 0.6, m3: 0, p3: -129, f4: 1.6, m4: -9.1, p4: -152, f5: 2.5, m5: -13.2, p5: -180, f6: 5, m6: -20.3, p6: -260}
params:
  need: {choice: [40, 45]}
  I0: {range: [8000, 11000], step: 500}
derived:
  gm: -m5
  room: gm - 6
  fac: 10^(room / 20)
  Imin: I0 / fac
  pm: 180 + p3
  lagp: -p3
  sp: pm - need
  sprad: rad(sp)
  w3: 2 * pi * f3
  Tb: sprad / w3
  tms: 1000 * Tb
prompt: |
  The pitch loop of a small rocket has been swept on a test bench, with its real computer and gimbal actuator in the loop and the rocket itself simulated. This is the loop transfer function as measured, everything included. (The instrument gives its frequencies in hertz.)

  | Frequency (Hz) | Size of $L$ (dB) | Phase |
  |:--:|:--:|:--:|
  | ${{f1}}$ | ${{m1:.1f}}$ | ${{p1}}°$ |
  | ${{f2}}$ | ${{m2:.1f}}$ | ${{p2}}°$ |
  | ${{f3}}$ | ${{m3:.1f}}$ | ${{p3}}°$ |
  | ${{f4}}$ | ${{m4:.1f}}$ | ${{p4}}°$ |
  | ${{f5}}$ | ${{m5:.1f}}$ | ${{p5}}°$ |
  | ${{f6}}$ | ${{m6:.1f}}$ | ${{p6}}°$ |

  Two people want something changed, and each has come to ask you how far they can go. Take the requests one at a time.
steps:
  - ask: |
      The simulated rocket had full tanks and a pitch moment of inertia of ${{I0:int}}\,\text{kg·m}^2$. As the tanks empty the inertia falls, while the thrust, the lever arm and the controller's gains stay the same. The project's rule is a gain margin of at least 6 dB. How low may the inertia go before the rule is broken?
    answer: Imin
    unit: kg·m²
    tolerance: 0.03
    hints:
      - The rocket enters the loop only through $\mu_c = Fl_{cg}/I$, the angular acceleration per radian of gimbal, from [transfer functions](lesson:transfer-functions). What does a smaller $I$ do to the size of $L$, and what does it do to the phase?
      - The gain margin is read where the phase is $-180°$.
    solution: |
      The inertia only appears in $\mu_c = Fl_{cg}/I$ ([transfer functions](lesson:transfer-functions)), which multiplies the whole of $L$. So a lighter rocket raises the gain curve by the same factor everywhere and leaves the phase alone, and that's exactly the change a gain margin measures.

      The phase reaches $-180°$ at ${{f5}}\,\text{Hz}$, where the size is ${{m5:.1f}}\,\text{dB}$, so the margin with full tanks is ${{gm:.1f}}\,\text{dB}$. Keeping 6 of those leaves ${{room:.1f}}\,\text{dB}$ to give away, a factor of

      $$10^{ {{room:.1f}}/20} \approx {{fac:4}}$$

      and the inertia may fall by that factor, to ${{I0:int}}/{{fac:4}} \approx {{Imin:3}}\,\text{kg·m}^2$. If the rocket will get lighter than that, the gains have to be turned down on the way. (More gain also moves the crossover up, to where the phase is worse, so I'd check the phase margin again with the tanks empty.)
  - ask: |
      Now the avionics group. With the tanks full, they'd like to send the gimbal commands over a shared data bus, which holds every command back by a fixed time. The phase margin must stay at ${{need}}°$ or more. What's the longest time you'd let them have, in milliseconds?
    answer: tms
    unit: ms
    tolerance: 0.03
    hints:
      - Which row of the table does the phase margin come from?
      - The bus costs $\omega T$ radians, with $\omega$ in radians per second.
    solution: |
      The phase margin is read where the size is 0 dB. That's the row at ${{f3}}\,\text{Hz}$, where the phase is ${{p3}}°$, so the margin is $180° - {{lagp}}° = {{pm}}°$. We can give away ${{pm}}° - {{need}}° = {{sp}}°$, which is ${{sprad:4}}\,\text{rad}$.

      A delay leaves the sizes alone, so the crossover stays where it is, at $2\pi \times {{f3}} \approx {{w3:4}}\,\text{rad/s}$, and there it costs $\omega_c T$:

      $$T = \frac{ {{sprad:4}} }{ {{w3:4}} } \approx {{Tb:3}}\,\text{s} = {{tms:3}}\,\text{ms}$$

      The delays already in the computer and the actuator don't come off this. They were in the loop when it was measured.
```

```problem
id: filter-for-the-ripple
level: 3
params:
  fv: {range: [30, 80], step: 5}
  B: {choice: [0.1, 0.15, 0.2]}
  N: {range: [4, 9], step: 1}
  wc: {range: [4, 9], step: 0.5}
  pm: {range: [55, 68], step: 1}
derived:
  A: N * B
  wv: 2 * pi * fv
  x: sqrt(N^2 - 1)
  tau: x / wv
  taums: 1000 * tau
  y: wc * tau
  loss: atand(y)
  left: pm - loss
prompt: |
  In a static firing, the turbopump shakes the rate gyro at ${{fv}}\,\text{Hz}$, and the shaking comes out of the flight computer as a ripple of $\pm{{A}}°$ on the gimbal command. The actuator's maker will accept no more than $\pm{{B}}°$ at that frequency. The plan is to put one resistor and one capacitor, a simple low-pass filter, in the wire that carries the command to the actuator.

  Without the filter, the attitude loop crosses over at ${{wc}}\,\text{rad/s}$ with a phase margin of ${{pm}}°$. If you filter just hard enough to satisfy the actuator's maker, what phase margin is left? (The filter also lowers the crossover a little. Ignore that.)
answer: left
unit: °
tolerance: 0.012
hints:
  - The filter has only one number to choose, its $RC$. Which of the two groups settles it?
  - For the RC low-pass of [the AC circuits lesson](lesson:ac-impedance-filters), $|H| = 1/\sqrt{1 + (\omega RC)^2}$ and the lag is $\arctan\omega RC$.
solution: |
  The filter has one number in it, $RC$, and the ripple decides that number. Then the loop has to live with it.

  The ripple must shrink by a factor of ${{A}}/{{B}} = {{N}}$. An RC low-pass ([the AC circuits lesson](lesson:ac-impedance-filters)) passes the fraction $1/\sqrt{1 + (\omega RC)^2}$, so we need $\sqrt{1 + (\omega RC)^2} = {{N}}$ at $\omega = 2\pi \times {{fv}} \approx {{wv:4}}\,\text{rad/s}$:

  $$RC = \frac{\sqrt{ {{N}}^2 - 1}}{ {{wv:4}} } \approx {{tau:4}}\,\text{s}$$

  At the crossover the same filter lags by

  $$\arctan({{wc}} \times {{tau:4}}) \approx {{loss:3}}°$$

  and that comes straight off the margin, which drops from ${{pm}}°$ to about ${{left:3}}°$.

  Notice how the price depends on the distance between the two frequencies. A turbopump that shook at twice the frequency would cost about half as many degrees, and a faster attitude loop would pay more for the same filter.
```

```problem
id: it-started-to-ring
level: 3
params:
  wn: {range: [2, 4], step: 0.5}
  zeta: {range: [0.6, 0.8], step: 0.1}
  mult: {choice: [1, 1.2, 1.3, 1.4, 1.5]}
derived:
  a: wn^2
  b: round(2 * zeta * wn, 1)
  wc: sqrt((b^2 + sqrt(b^4 + 4 * a^2)) / 2)
  t10: round(20 * pi / (mult * wc), 1)
  P: t10 / 10
  w: 2 * pi / P
  x: b * w / a
  lead: atan(x)
  leadd: deg(lead)
  T: lead / w
  tms: 1000 * T
  size: sqrt(a^2 + (b * w)^2) / w^2
  k: 1 / size
prompt: |
  A pitch loop was designed as

  $$L(s) = \frac{ {{a}} + {{b}}\,s}{s^2}$$

  and it flew well. Then the flight software was updated. On the test bench the rocket now rocks back and forth on its own, by a fraction of a degree, neither growing nor dying away. The gimbal is nowhere near its stops. Ten full swings take ${{t10:.1f}}\,\text{s}$.

  The update can have done two things. It can have added delay, and it can have changed the gain of the whole loop by some factor. Nobody is sure about either. How much delay is there in the loop now, in milliseconds?
answer: tms
unit: ms
tolerance: 0.03
hints:
  - A swing that neither grows nor dies away is a wave that goes around the loop and comes back exactly as it was. What must $L$ be at that frequency?
  - Gain and delay affect different halves of that condition.
solution: |
  A steady swing is a loop sitting right on the edge, so at the frequency of the swing the whole loop, as it is now, equals $-1$. That's two conditions, a size of 1 and a phase of $-180°$. An unknown gain only touches the first, and an unknown delay only touches the second, so the phase alone will give us the delay.

  One swing takes ${{P:.2f}}\,\text{s}$, so $\omega = 2\pi/{{P:.2f}} \approx {{w:4}}\,\text{rad/s}$. There the double integrator gives $-180°$ and the PD term gives back

  $$\arctan\frac{ {{b}} \times {{w:4}} }{ {{a}} } \approx {{lead:4}}\,\text{rad}$$

  For the total to be $-180°$ the delay must take away exactly that much, $\omega T = {{lead:4}}$:

  $$T = \frac{ {{lead:4}} }{ {{w:4}} } \approx {{T:3}}\,\text{s} = {{tms:3}}\,\text{ms}$$

  The size settles the other question. With the design gains it would be $|L| = {{size:3}}$ at this frequency, and it has to be 1, so the loop gain is now ${{k:3}}$ times what it was. (At 1.00 the delay did it alone, and the loop swings at its old crossover of ${{wc:3}}\,\text{rad/s}$.) If you'd divided the design's phase margin by the design's crossover, you'd have found the delay that brings the *old* loop to the edge, and unless the gain is untouched that's a different number.
```

## Adding phase: lead compensation

Go back to the double integrator for a moment. On its own it sits at exactly $-180°$ at every frequency, with no phase margin anywhere. The only thing that made the test rocket's loop stable was the phase *lead* of the derivative term, the $+65°$ we found at crossover. So when delay takes phase away, the obvious move is to put more lead back.

But a pure derivative is no good in practice. Its gain, $K_d\omega$, keeps rising with frequency without limit, and at high frequency most of what a sensor reports is noise, so a pure derivative would hand the actuator an enormous amount of it. What engineers use instead is a [[lead-compensation|lead compensator]],

$$C(s) = K\,\frac{1 + s/z}{1 + s/p}, \qquad p > z$$

which is a PD term with a [[derivative-filter]] built in. A line of algebra shows it. Write the top as $(1 + s/p) + s\,(1/z - 1/p)$ and divide each piece by the bottom:

$$K\,\frac{1 + s/z}{1 + s/p} = K + K\left(\frac1z - \frac1p\right)\frac{s}{1 + s/p}$$

The first term is a proportional gain. The second is a derivative, $s$, with the gain $K(1/z - 1/p)$, passed through a first-order filter whose time constant is $1/p$.

For the phase, the first form is easier to read. The numerator is the PD part. It starts adding lead around $\omega = z$, and on its own that lead would rise all the way to $90°$. The denominator is the filter, and around $\omega = p$ it takes the lead back again and stops the gain climbing. In between the two corners the phase is positive,

$$\phi(\omega) = \arctan\frac{\omega}{z} - \arctan\frac{\omega}{p}$$

Where is it biggest? On a logarithmic frequency axis the two corners look exactly alike, one rising and one falling, so you'd guess the peak sits halfway between them on that axis, which is the geometric mean $\omega = \sqrt{zp}$. And the farther apart the corners, the more room the lead has to build before the pole cuts it off, so the closer the peak should come to the full $90°$. The guess is right, and here's the calculus if you'd like to see it.

:::derivation[Where a lead compensator peaks]
To find the peak, set the derivative of the phase with respect to $\omega$ to zero. The derivative of $\arctan(\omega/z)$ is $z/(z^2 + \omega^2)$, and the same for $p$, so

$$\frac{d}{d\omega}\left[\arctan\frac{\omega}{z} - \arctan\frac{\omega}{p}\right] = \frac{z}{z^2 + \omega^2} - \frac{p}{p^2 + \omega^2} = 0$$

Cross-multiplying, $z(p^2 + \omega^2) = p(z^2 + \omega^2)$. Gather the $\omega^2$ terms on one side and you get $\omega^2(p - z) = zp(p - z)$, and since $p \neq z$ we can divide out the $(p - z)$, leaving $\omega = \sqrt{zp}$, the geometric mean we guessed.
:::

Now the height, which is the number we're really after: how much lead can we get for a given spread between the corners? Call the spread $\alpha = p/z$. At the peak $\omega/z = \sqrt{zp}/z = \sqrt\alpha$ and $\omega/p = \sqrt{zp}/p = 1/\sqrt\alpha$, so

$$\phi_{\max} = \arctan\sqrt\alpha - \arctan\frac{1}{\sqrt\alpha}$$

:::think
That's a difference of two angles whose tangents you know. Use $\tan(A - B) = \dfrac{\tan A - \tan B}{1 + \tan A\tan B}$ to find its tangent.

```formula
lhs: \tan\phi_{\max}
answer: (alpha - 1) / (2 * sqrt(alpha))
vars: [alpha]
symbols: {alpha: \alpha}
catch:
  - answer: sqrt(alpha) - 1 / sqrt(alpha)
    say: That's the top of the identity. What does the bottom come to?
  - answer: (alpha - 1) / (alpha + 1)
    say: That's the sine of the angle, one step further on. Here we want its tangent.
```

---

On the bottom, $\tan A\tan B = \sqrt\alpha \times 1/\sqrt\alpha = 1$, so the bottom is just 2, and

$$\tan\phi_{\max} = \frac{\sqrt\alpha - 1/\sqrt\alpha}{2} = \frac{\alpha - 1}{2\sqrt\alpha}$$

where the last step multiplies top and bottom by $\sqrt\alpha$.
:::

People usually quote the sine instead, because the square root goes away. Draw a right triangle with opposite side $\alpha - 1$ and adjacent side $2\sqrt\alpha$. Its hypotenuse is $\sqrt{(\alpha - 1)^2 + 4\alpha} = \sqrt{\alpha^2 + 2\alpha + 1} = \alpha + 1$, so

$$\sin\phi_{\max} = \frac{\alpha - 1}{\alpha + 1} = \frac{p - z}{p + z}, \qquad \alpha = p/z$$

Check it at the two extremes. With $\alpha = 1$ the zero and the pole are at the same place and cancel, and the formula gives no lead, as it should. As $\alpha \to \infty$ it gives $\sin\phi_{\max} \to 1$, so the lead approaches $90°$, which is what a pure derivative would give.

Put that peak right at the crossover frequency (choosing $K$ so that the crossover lands there) and the phase margin goes up by $\phi_{\max}$. The price is paid at high frequency. At low frequency both $s/z$ and $s/p$ are tiny, and the compensator is just $K$. Well above $p$ it's the 1s that are tiny, and $C \approx K\,(s/z)/(s/p) = Kp/z = K\alpha$. So up there the gain is $\alpha$ times its low-frequency value, and anything up there, sensor noise included, comes through $\alpha$ times stronger than the slow signals we actually care about. Ask for a lot of lead and you've asked for a big $\alpha$, and a noisy gimbal with it.

```problem
id: lead-ratio
level: 2
params:
  phi: {range: [20, 60], step: 5}
derived:
  sp: sind(phi)
  alpha: (1 + sp) / (1 - sp)
prompt: |
  Delay has cost a loop ${{phi}}^\circ$ of phase margin. A lead compensator $\dfrac{1 + s/z}{1 + s/p}$ is to restore it with its maximum phase lead, placed at crossover. What pole–zero ratio $\alpha = p/z$ is needed?
answer: alpha
tolerance: 0.01
hints:
  - $\sin\phi_{\max} = (\alpha - 1)/(\alpha + 1)$. Solve for $\alpha$.
solution: |
  Start from $\sin\phi_{\max} = \dfrac{\alpha - 1}{\alpha + 1}$. Multiply both sides by $\alpha + 1$ to get $\alpha\sin\phi_{\max} + \sin\phi_{\max} = \alpha - 1$, collect the terms in $\alpha$ on one side, $\alpha\,(1 - \sin\phi_{\max}) = 1 + \sin\phi_{\max}$, and divide:

  $$\alpha = \frac{1 + \sin\phi_{\max}}{1 - \sin\phi_{\max}} = \frac{1 + {{sp:4}}}{1 - {{sp:4}}} = {{alpha:3}}$$

  High-frequency noise gets amplified by that same factor ${{alpha:3}}$ relative to low frequencies, which is why big phase boosts are costly.
```

## Shaping the loop, and the limit delay sets

Lead compensation is one tool of [[loop-shaping]], which is how most loops are designed in the frequency domain. Rather than placing poles, we choose the controller $C$ so that the curve of $|L|$ has the shape we want. We want it large at low frequency. The tracking error is $E = R/(1 + L)$ ([transfer functions](lesson:transfer-functions)), so where $|L|$ is big the error is small, and a slow disturbance, like a steady wind, gets divided down the same way. We want it to cross 0 dB with a gentle slope, about $-20$ dB per decade, at a frequency where the phase margin is healthy. And above that we want it to fall away quickly, so the loop ignores sensor noise and the unmodeled flexing of a long, thin rocket.

Why a slope of $-20$ dB per decade at crossover, in particular? Look back at the table. Each integrator contributes $-20$ dB/dec and $-90°$ together, and the double integrator, $-40$ dB/dec, sits at $-180°$, the edge. So a slope of $-20$ dB/dec goes with a phase of roughly $-90°$, which is a comfortable 90° from trouble. That isn't a coincidence of these particular factors. Bode proved that for loops with no right-half-plane poles or zeros and no delay, the phase at a frequency is set mostly by the local slope of the magnitude around it, in just this proportion: about $-90°$ for every $-20$ dB per decade of slope. The proof is beyond this book, but the rule of thumb it gives is the one designers use.

Delay falls outside that result. It takes phase and leaves the magnitude alone, so the slope of the gain curve gives no warning of it, and in the end it's delay that limits how fast a loop can be.

:::warning[The limit that no compensator removes]
Lead can add phase, but delay takes it away again, and takes more the higher the frequency. However clever the controller, a loop with a delay $T_d$ can't cross over much above about $1/T_d$ and keep a healthy margin. So delay caps the speed of control, and a plant that runs away faster than that cap allows can't be controlled at all.
:::

Where does the $1/T_d$ come from? At $\omega_c = 1/T_d$ the delay alone costs $\omega_c T_d = 1$ radian, which is 57.3°. A lead compensator can hand that back, but put $\phi_{\max} = 57.3°$ into $\sin\phi_{\max} = (\alpha - 1)/(\alpha + 1)$, solve for $\alpha$, and it comes to about 12, so the noise at high frequency comes through twelve times stronger than before. Push the crossover to $2/T_d$ and the delay takes 2 radians, 115°, which is more than one lead compensator can give at all, since its lead never quite reaches 90°. Somewhere around $1/T_d$, then, the phase that delay takes starts to outrun anything a compensator can sensibly put back.

The pencil on a fingertip, from [the feedback lesson](lesson:feedback), is the everyday case of a plant that runs away too fast. Its lean grows as $e^{at}$ with $a \approx 9.9\,\text{s}^{-1}$, so it doubles in about 0.07 s. To catch it, a loop has to respond faster than that, which means a crossover above about 10 rad/s, and in practice comfortably above. But the eye and hand together have a delay of roughly 0.1 to 0.2 s, and that caps their crossover at about $1/T_d$, somewhere between 5 and 10 rad/s. So the pencil needs a faster loop than the hand's own delay allows.

```problem
id: gyro-or-computer
level: 3
params:
  a1: {range: [12, 18], step: 1}
  a2: {range: [22, 30], step: 2}
  T: {range: [30, 44], step: 2}
  cut: {range: [8, 18], step: 2}
derived:
  T2: T - cut
  s1: (a1 - 1) / (a1 + 1)
  s2: (a2 - 1) / (a2 + 1)
  phi1: asind(s1)
  phi2: asind(s2)
  sp1: rad(phi1 - 45)
  sp2: rad(phi2 - 45)
  Ts: T / 1000
  T2s: T2 / 1000
  w0: 1000 * sp1 / T
  wg: 1000 * sp2 / T
  wq: 1000 * sp1 / T2
  gain: wg - wq
  dif: abs(gain)
  more: phi2 - phi1
require: dif > 0.7
prompt: |
  A small spacecraft's attitude obeys $\ddot\theta = \mu_c\,\delta$, a double integrator, and there's a delay $T$ in the loop. You control it with a lead compensator, with its peak placed right at the crossover. The ratio $\alpha = p/z$ can't be made as large as you like, because the gyro's noise comes through multiplied by it.

  You'd like the loop as fast as it will go while keeping a phase margin $M$.
steps:
  - ask: |
      Find the highest crossover frequency you can have, in terms of $\alpha$, $M$ and $T$, with the margin in radians.
    lhs: \omega_c
    answer: (asin((alpha - 1) / (alpha + 1)) - M) / T
    vars: {alpha: [8, 40], M: [0.4, 0.8], T: [0.01, 0.1]}
    symbols: {alpha: \alpha}
    catch:
      - {answer: asin((alpha - 1) / (alpha + 1)) / T, say: "At that frequency the delay eats all of the lead. You wanted to keep some."}
      - {answer: (asin((alpha - 1) / (alpha + 1)) + M) / T, say: "The margin you keep isn't available to pay for delay. Which way does it go in the budget?"}
      - {answer: (pi - asin((alpha - 1) / (alpha + 1)) - M) / T, say: "The double integrator has already used up the whole half cycle. The lead is all you have."}
    hints:
      - Add up the phase at the crossover. The double integrator gives $-180°$ at every frequency.
      - What the lead gives must cover the margin and the delay's lag. The lead's peak is $\sin\phi_{\max} = (\alpha - 1)/(\alpha + 1)$.
    solution: |
      Add up the phase at the crossover. The double integrator gives $-\pi$, the compensator adds its peak $\phi_{\max}$, and the delay takes $\omega_c T$. What's left above $-\pi$ is the margin:

      $$M = \phi_{\max} - \omega_c T$$

      Solve for $\omega_c$, and put in the peak from $\sin\phi_{\max} = (\alpha - 1)/(\alpha + 1)$:

      $$\omega_c = \frac{1}{T}\left(\arcsin\frac{\alpha - 1}{\alpha + 1} - M\right)$$
  - ask: |
      The gyro you have is noisy enough to limit $\alpha$ to ${{a1}}$. The delay is ${{T}}\,\text{ms}$, and you want to keep $45°$. How fast can the loop cross over?
    answer: w0
    unit: rad/s
    tolerance: 0.04
    solution: |
      The lead first: $\arcsin({{s1:4}}) \approx {{phi1:.1f}}°$. Take off the $45°$ and turn what's left into radians, ${{sp1:4}}$, which is all we have to spend on delay:

      $$\omega_c = \frac{ {{sp1:4}} }{ {{Ts}} } \approx {{w0:3}}\,\text{rad/s}$$
  - ask: |
      There's money for one improvement. A quieter gyro would let you raise $\alpha$ to ${{a2}}$. A quicker computer would bring the delay down to ${{T2}}\,\text{ms}$. Which makes the faster loop, still with $45°$ of margin? Answer with the crossover you'd gain by buying the gyro rather than the computer, in rad/s, and make it negative if the computer is better.
    answer: gain
    unit: rad/s
    abs: 0.3
    solution: |
      With the gyro, the lead goes up to $\arcsin({{s2:4}}) \approx {{phi2:.1f}}°$, which leaves ${{sp2:4}}\,\text{rad}$ to spend at the old delay: $\omega_c = {{sp2:4}}/{{Ts}} \approx {{wg:.2f}}\,\text{rad/s}$.

      With the computer, the budget is still ${{sp1:4}}\,\text{rad}$, but it lasts longer: $\omega_c = {{sp1:4}}/{{T2s}} \approx {{wq:.2f}}\,\text{rad/s}$.

      So the gyro gains ${{gain:.2f}}\,\text{rad/s}$ on the computer, and if that's negative you'd buy the computer. Going from ${{a1}}$ to ${{a2}}$ in $\alpha$ adds only ${{more:.1f}}°$ of lead, because the peak creeps toward $90°$ more and more slowly. The delay divides the whole budget, so every millisecond off it counts.
```

```problem
id: gain-both-ways
type: self
level: 3
prompts:
  - |
    In this lesson's Bode figure, with a large delay such as 200 ms, the phase margin of the PD-controlled double integrator is largest at one particular loop gain: raising the gain above it reduces the margin, and so does lowering the gain below it. Explain why each direction does harm.
  - |
    A PD pitch loop with significant delay has too little phase margin. A colleague suggests turning the gain down "to calm it". Explain why that may not help, and what limits the gain from above.
rubric:
  - Gain changes move the crossover frequency $\omega_c$; delay costs $\omega_c T_d$, so higher gain loses more phase to delay
  - At low frequency the PD lead fades and the double integrator's phase returns to $-180°$, so lower gain (lower $\omega_c$) also loses phase
  - Hence there is a best gain in between; if even that has too little margin, delay must be cut or lead added
solution: |
  Changing the gain slides the whole gain curve up or down, and that moves the crossover frequency. The phase margin is then whatever the phase curve happens to give at the new $\omega_c$, and the phase curve itself hasn't moved. Raise the gain and $\omega_c$ moves up, to where the delay's lag $\omega T_d$ is bigger. Lower it and $\omega_c$ moves down toward the region below the PD corner, where the derivative's lead has faded and the double integrator's $-180°$ takes over again. So the phase margin peaks at some gain in between, and turning the gain down past that point makes things worse, not calmer. If even the best gain leaves too little margin, there are only two remedies: take delay out of the loop, or add phase with lead compensation.
```

:::recap
- A loop is on the edge of instability when $L(j\omega) = -1$, a gain of 1 at a phase of $-180°$. Bode plots of $L$ show how close it comes, and the factors of $L$ add on a Bode plot.
- The crossover $\omega_c$ is where $|L| = 1$. Phase margin $= 180° + \angle L(j\omega_c)$, with 45° to 60° as the target. Gain margin $= 1/|L(j\omega_{180})|$, with at least 6 dB as the target.
- A delay $T_d$ adds the phase $-\omega T_d$ without changing the gain. It cuts the phase margin by $\omega_c T_d$, so the delay margin is $\text{PM}/\omega_c$.
- Derivative action, or a lead compensator $(1 + s/z)/(1 + s/p)$ with $\sin\phi_{\max} = (\alpha - 1)/(\alpha + 1)$, adds phase at the price of gain at high frequency.
- Delay limits the speed of a loop: it can't cross over much above $1/T_d$, so a plant that runs away faster than that can't be controlled.
:::
