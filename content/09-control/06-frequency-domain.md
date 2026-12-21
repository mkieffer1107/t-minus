---
id: frequency-domain
title: "Frequency-Domain Design: Bode, Margins and Delay"
summary: How to judge a loop's stability, and how far it is from losing it, from its open-loop frequency response, and why time delay limits how fast a loop can be.
minutes: 44
prereqs:
  - pid-control
  - ac-impedance-filters
exercises:
  - ac-impedance-filters
  - transfer-functions
  - pid-control
objectives:
  - Sketch the Bode plot of a loop transfer function from its factors
  - Read the gain margin, phase margin and crossover frequency off a Bode plot
  - Work out the phase lag of a time delay and what it does to the margins
  - Explain how lead compensation (derivative action) adds phase, and what it costs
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

## How much margin is enough

No amount of mathematics can settle this. It depends on how far the real vehicle might stray from its model, and engineers have come to aim for these:

:::rule[Target margins]
Aim for a phase margin of **45° to 60°** and a gain margin of **at least 6 dB**, which is a factor of 2. When one [[dominant-poles|dominant pair of poles]] shapes the closed loop, its [[damping-ratio|damping ratio]] is roughly the phase margin in degrees divided by 100, $\zeta \approx \text{PM}/100$, good up to about 60°. So a 45° margin gives $\zeta \approx 0.45$, and about 20% [[overshoot]].
:::

It's worth seeing where $\zeta \approx \text{PM}/100$ comes from, since it turns the new number into one you already have a feel for. Take the simplest loop that closes into the standard second-order system, $L = \omega_n^2/[s(s + 2\zeta\omega_n)]$. Multiply $1 + L = 0$ through by $s(s + 2\zeta\omega_n)$ and you get $s^2 + 2\zeta\omega_n s + \omega_n^2 = 0$, the familiar pair of poles with damping ratio $\zeta$. That loop's phase margin can be worked out exactly, by the same two steps we're about to take for the test rocket, and it depends on $\zeta$ alone. Plotted against $\zeta$, up to about 60°, it lies very nearly on the straight line $\text{PM} = 100\zeta$ degrees, and the rule is that line read backward. Past 60° the true curve bends away. And much below 45° the damping gets thin and the step response starts to ring.

:::example[Margins of the test rocket's design]
Find $\omega_c$ and the phase margin for $L = (9 + 4.2s)/s^2$.

---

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

## Delay removes phase

What does a pure delay do to a sine wave? It doesn't make it any bigger or smaller. It just shows up $T_d$ seconds late. To turn that lateness into a phase, compare it with the length of a cycle. One period at frequency $\omega$ lasts $2\pi/\omega$ seconds and is worth $2\pi$ radians of phase. A delay of $T_d$ is the fraction $T_d\omega/2\pi$ of a period, so it costs that fraction of $2\pi$, which is $\omega T_d$ radians. The transfer function says the same thing. At $s = j\omega$ the delay's $e^{-sT_d}$ becomes $e^{-j\omega T_d}$, a complex number of size 1 at the angle

$$\angle e^{-j\omega T_d} = -\omega T_d \quad\text{radians}$$

So on a Bode plot a [[time-delay]] doesn't touch the gain curve at all, and it bends the phase curve down more and more steeply as the frequency rises, because the same few milliseconds are a bigger and bigger fraction of a shorter and shorter cycle. That makes it easy to account for. The crossover $\omega_c$ is set by the gain curve alone, so adding delay doesn't move it, and all the delay does is take $\omega_c T_d$ off the phase margin, right at the frequency where the margin is read.

:::key[Delay and phase margin]
$$\text{PM}_{\text{with delay}} = \text{PM} - \omega_c T_d \qquad\Longrightarrow\qquad T_{d,\max} = \frac{\text{PM (rad)}}{\omega_c}$$

$T_{d,\max}$ is the **delay margin**, the extra delay that would bring the loop to the edge. A fast loop has a large $\omega_c$, so it tolerates little delay.
:::

The second formula is just the first with the margin set to zero and solved for $T_d$. Let's try it on the test rocket. The design had $\text{PM} = 65°$ at $\omega_c = 4.63\,\text{rad/s}$, and in radians the margin, 65.2° before rounding, is $65.2 \times \pi/180 = 1.14$, so the delay margin is $1.14/4.63 = 0.246\,\text{s}$. That's about a quarter of a second, which sounds like a lot. But we don't want to fly at the edge. If we want to keep a 45° margin, the loop can afford to lose only $65° - 45° = 20°$, which is $0.35\,\text{rad}$, and that buys $0.35/4.63 \approx 0.076\,\text{s}$, or 76 ms, of delay. A few tens of milliseconds of filtering, computing and actuating, the amount we guessed at the start, is already eating a good part of that.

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
prompt: |
  Write the phase margin, in **radians**, of $L(s) = K e^{-sT}/s$, using `K` and `T` (the delay).
answer: pi / 2 - K * T
answerTex: \frac{\pi}{2} - KT
solution: |
  The delay doesn't change the size, so $|L(j\omega)| = K/\omega$ and the crossover is at $\omega_c = K$. The phase there is the integrator's $-\pi/2$ plus the delay's $-KT$, so

  $$\text{PM} = \pi + \left(-\frac{\pi}{2} - KT\right) = \frac{\pi}{2} - KT$$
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

Where is it biggest? On a logarithmic frequency axis the two corners look exactly alike, one rising and one falling, so you'd guess the peak sits halfway between them on that axis, which is the geometric mean $\omega = \sqrt{zp}$. And the farther apart the corners, the more room the lead has to build before the pole cuts it off, so the closer the peak should come to the full $90°$. Working out the height of the peak (it's done below) gives

$$\sin\phi_{\max} = \frac{p - z}{p + z} = \frac{\alpha - 1}{\alpha + 1}, \qquad \alpha = p/z$$

Check it at the two extremes. With $\alpha = 1$ the zero and the pole are at the same place and cancel, and the formula gives no lead, as it should. As $\alpha \to \infty$ it gives $\sin\phi_{\max} \to 1$, so the lead approaches $90°$, which is what a pure derivative would give.

:::derivation[The peak of a lead compensator]
To find the peak, set the derivative of the phase with respect to $\omega$ to zero. The derivative of $\arctan(\omega/z)$ is $z/(z^2 + \omega^2)$, and the same for $p$, so

$$\frac{d}{d\omega}\left[\arctan\frac{\omega}{z} - \arctan\frac{\omega}{p}\right] = \frac{z}{z^2 + \omega^2} - \frac{p}{p^2 + \omega^2} = 0$$

Cross-multiplying, $z(p^2 + \omega^2) = p(z^2 + \omega^2)$. Gather the $\omega^2$ terms on one side and you get $\omega^2(p - z) = zp(p - z)$, and since $p \neq z$ we can divide out the $(p - z)$, leaving $\omega = \sqrt{zp}$, the geometric mean we guessed.

Now the height. At that frequency $\omega/z = \sqrt{zp}/z = \sqrt{\alpha}$ and $\omega/p = 1/\sqrt{\alpha}$. We want the difference of two arctangents, and for that there's the identity $\tan(A - B) = (\tan A - \tan B)/(1 + \tan A\tan B)$. Here $\tan A\tan B = \sqrt\alpha \times 1/\sqrt\alpha = 1$, so the bottom is just 2, and

$$\tan\phi_{\max} = \frac{\sqrt\alpha - 1/\sqrt\alpha}{2} = \frac{\alpha - 1}{2\sqrt\alpha}$$

To turn a tangent into a sine, draw a right triangle with opposite side $\alpha - 1$ and adjacent side $2\sqrt\alpha$. Its hypotenuse is $\sqrt{(\alpha - 1)^2 + 4\alpha} = \sqrt{\alpha^2 + 2\alpha + 1} = \alpha + 1$, so $\sin\phi_{\max} = (\alpha - 1)/(\alpha + 1)$.
:::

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
