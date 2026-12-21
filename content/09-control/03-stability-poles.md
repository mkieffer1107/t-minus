---
id: stability-poles
title: Stability and the s-Plane
summary: How the positions of a system's poles in the complex plane decide what it does in time, and the condition for a linear system to be stable.
minutes: 38
prereqs:
  - transfer-functions
exercises:
  - transfer-functions
  - second-order-odes
objectives:
  - Predict the decay rate, oscillation frequency and damping of a response from where its poles lie
  - State the stability condition for continuous-time linear systems
  - Use the Routh–Hurwitz conditions for second- and third-order polynomials
  - Identify dominant poles
terms:
  - s-plane
  - bibo-stability
  - routh-hurwitz-criterion
  - dominant-poles
  - marginal-stability
  - unstable-pole
notes: "Widget: draggable pole pair in the s-plane ↔ impulse/step response, with lines of constant ζ and ω_n.
  An unstable pole at +a has time-to-double ln2/a (used for rockets later). Worked Routh example: PD on
  μ_c/s² with a first-order actuator lag gives K_d/K_p > τ_a, which is why the PID figure's slow-actuator
  plant needs K_d."
---

Stand the broom from [the feedback lesson](lesson:feedback) back up on your fingertip. We worked out there what its lean does, and it's short enough to do again. For a uniform broom of length $L$ pivoting on its bottom end, the weight acts halfway up, so a lean $\theta$ gives a torque $mg\,(L/2)\sin\theta$ that tips it further over, and for a small lean that's $mg\,(L/2)\,\theta$. Dividing the torque by the moment of inertia about the end, $mL^2/3$, gives the angular acceleration:

$$\ddot\theta = \frac{mg\,(L/2)\,\theta}{mL^2/3} = a^2\theta, \qquad a^2 = \frac{3g}{2L}$$

The angular acceleration is proportional to the lean itself, with a plus sign, so the further the broom leans the harder it falls. (With a minus sign this would be a pendulum.) A 1.2 m broom has $a^2 = 3 \times 9.81/2.4 \approx 12.3\,\text{s}^{-2}$, and $a \approx 3.5\,\text{s}^{-1}$.

That broom has a transfer function, just like the boxes in [the last lesson](lesson:transfer-functions). Transform $\ddot\theta = a^2\theta$ and you get $s^2\Theta = a^2\Theta$ plus terms from the starting lean and rate, so $\Theta(s)$ carries the factor

$$\frac{1}{s^2 - a^2} = \frac{1}{(s - a)(s + a)}$$

with one pole at $-a$ and one at $+a$. And that single number, the pole at $+3.5$, tells you everything about the danger. Any lean grows as $e^{3.5t}$, so it doubles every $\ln 2/3.5 \approx 0.2\,\text{s}$, which is why your hand has to keep darting about. A rocket whose center of pressure sits ahead of its center of mass has the same kind of pole, and where that pole lies decides how fast its control has to be.

So what we want is a way to look at a list of poles, points in the complex plane, and see the response in time. Once we can read that map, the question "is this loop stable?" turns into "is any pole on the right?".

## Pole positions are behaviors

Start with why a pole should mean anything in time at all. Any response whose transform is a ratio of polynomials can be split by [partial fractions](lesson:laplace-transform) into one term per pole, each of the form $A/(s - p)$. And $A/(s - p)$ is the transform of $Ae^{pt}$. So a pole at $s = p$ puts an $e^{pt}$ into the output, and the whole response is nothing but a sum of such exponentials, one for each pole. If we know where the poles are, we know which exponentials we're adding up.

A repeated pole is the one wrinkle. A double pole at $p$ also brings in a term $t\,e^{pt}$, as we saw in the Laplace lesson. On the left the exponential wins and that term dies away like the rest, but on the imaginary axis the extra factor of $t$ is going to matter.

We draw the poles on the [[s-plane]], with $\operatorname{Re}s$ across and $\operatorname{Im}s$ up. There are only two kinds of pole to read.

A real pole at $s = \sigma$ gives $e^{\sigma t}$. If $\sigma$ is negative, that's a decay with time constant $1/|\sigma|$; if it's positive, it's a growth.

A complex pair $\sigma \pm j\omega_d$ gives $e^{\sigma t}\cos(\omega_d t + \phi)$, an oscillation at $\omega_d$ inside an envelope $e^{\sigma t}$ that shrinks or swells. You can see why by taking the two poles one at a time. Each contributes $e^{\sigma t}e^{\pm j\omega_d t}$, which is complex. But the output of a real system is real, and that forces the two terms to come with conjugate coefficients, $A$ and $\bar A$. Write $A = |A|\,e^{j\phi}$ and add them:

$$Ae^{(\sigma + j\omega_d)t} + \bar A e^{(\sigma - j\omega_d)t} = |A|\,e^{\sigma t}\left(e^{j(\omega_d t + \phi)} + e^{-j(\omega_d t + \phi)}\right) = 2|A|\,e^{\sigma t}\cos(\omega_d t + \phi)$$

The imaginary parts have canceled, and what's left is a real cosine with the envelope in front.

So the horizontal position of a pole sets *how fast the response dies away or grows*, and the vertical position sets *how fast it oscillates*. The figure draws the map, with a sketch of the response next to each kind of pole.

::figure[The s-plane as a map of behaviors. Poles on the left give responses that die away, faster the further left; poles on the right give responses that grow; height above the axis sets the frequency of oscillation.]{src="figures/stability-poles-map.svg" alt="The s-plane, with the real part of s across and the imaginary part up. The right half is shaded as the unstable region. Five pole positions each carry a small sketch of the response they produce in time: a real pole on the left gives a smooth decay; a complex pair on the left gives an oscillation that dies away; a pair on the imaginary axis gives an oscillation of constant size; a real pole on the right gives a smooth growth; a complex pair on the right gives an oscillation that grows. Arrows note that the distance from the axis sets the rate of decay or growth and the height sets the frequency."}

We already know one family of complex pairs very well, and it's worth finding out where its poles land.

:::think
The standard second-order system from [the lesson on second-order differential equations](lesson:second-order-odes) has the characteristic polynomial $s^2 + 2\zeta\omega_n s + \omega_n^2$. Take $\zeta < 1$ and find its roots. How far are they from the origin? And what is the cosine of the angle between a root and the negative real axis?

---

The quadratic formula for $s^2 + bs + c$ gives $s = \big(-b \pm \sqrt{b^2 - 4c}\big)/2$. Here $b = 2\zeta\omega_n$ and $c = \omega_n^2$, so the thing under the square root is $4\zeta^2\omega_n^2 - 4\omega_n^2 = -4\omega_n^2(1 - \zeta^2)$, which is negative because $\zeta < 1$. Its square root is $2j\,\omega_n\sqrt{1-\zeta^2}$, and after dividing by 2,

$$s = -\zeta\omega_n \pm j\,\omega_n\sqrt{1 - \zeta^2}$$

The distance from the origin is $\sqrt{\zeta^2\omega_n^2 + \omega_n^2(1-\zeta^2)}$, and the $\zeta^2$ terms cancel to leave just $\omega_n$. The real part is $-\zeta\omega_n$, so the cosine of the angle from the negative real axis is $\zeta\omega_n/\omega_n = \zeta$.

So the distance from the origin is the natural frequency, and the angle sets the damping. Rays out from the origin are lines of constant $\zeta$, and circles around it are lines of constant $\omega_n$.
:::

The origin, the pole and the point on the real axis below the pole make a right triangle, and the figure below draws it. The horizontal leg is $\zeta\omega_n$, the vertical leg is the damped frequency $\omega_d = \omega_n\sqrt{1 - \zeta^2}$, and the hypotenuse is $\omega_n$. Now picture turning the damping up with $\omega_n$ held fixed. With no damping at all the pole sits on the imaginary axis at $j\omega_n$, ringing forever. As $\zeta$ rises toward 1 it swings around the circle, down and to the left, until at $\zeta = 1$ the pair meets on the real axis and the oscillation is gone. Keep this triangle in your head, because everything in the next section is read off it.

::figure[Where a second-order pole sits. Its distance from the origin is the natural frequency $\omega_n$, and the cosine of its angle from the negative real axis is the damping ratio $\zeta$.]{src="figures/stability-poles-geometry.svg" alt="The upper pole of a second-order pair in the left half of the s-plane. A right triangle joins the origin, the pole and the point on the real axis below it: the horizontal leg is zeta times the natural frequency, the vertical leg is the damped frequency, which equals the natural frequency times the square root of one minus zeta squared, and the hypotenuse is the natural frequency. The angle theta at the origin, between the hypotenuse and the negative real axis, has cosine zeta. A faint ray from the origin through the pole is a line of constant zeta, and a faint arc through the pole centered on the origin is a circle of constant natural frequency."}

```problem
id: zeta-from-poles
level: 1
quick: true
params:
  sg: {range: [0.5, 4], step: 0.25}
  wd: {range: [0.5, 5], step: 0.25}
derived:
  wn: sqrt(sg^2 + wd^2)
  zeta: sg / wn
prompts:
  - |
    A system has a pair of poles at $s = -{{sg}} \pm {{wd}}j$. What is its damping ratio $\zeta$?
  - |
    The poles of a pitch loop lie at $-{{sg}} \pm j{{wd}}\,\text{s}^{-1}$. Find the damping ratio.
answer: zeta
tolerance: 0.01
hint: The natural frequency is the pole's distance from the origin, and $\zeta = -\sigma/\omega_n$.
solution: |
  The natural frequency is the pole's distance from the origin, the hypotenuse of the triangle, and the damping ratio is the horizontal leg divided by it:

  $$\omega_n = \sqrt{ {{sg}}^2 + {{wd}}^2 } = {{wn:4}}\,\text{rad/s}, \qquad \zeta = \frac{ {{sg}} }{ {{wn:4}} } \approx {{zeta:3}}$$
```

## Reading the specifications off the plane

The step-response specifications from [the forced-response lesson](lesson:forced-response), the overshoot and the settling time and the rest, can all be read straight off the plane, and each one depends on just one thing about where the poles sit.

Settling first, because it's the easiest. The oscillation lives inside the envelope $e^{\sigma t}$, so the response has settled to within 2% once the envelope has fallen to 0.02. That happens when $e^{\sigma t} = 0.02$, which is $|\sigma|t = \ln 50 \approx 3.9$, and everybody rounds that to 4. So the settling time depends only on the real part: move the poles twice as far left and the response settles in half the time.

The overshoot takes a little more. The step response of the pair reaches its first peak half a period of the oscillation after the step, at $t_p = \pi/\omega_d$, which is where we found its slope coming back to zero in the forced-response lesson. By then the envelope has shrunk to $e^{\sigma\pi/\omega_d}$, and for the standard pair with no zeros that fraction of the step is exactly the overshoot. Now use the triangle to write $\sigma/\omega_d$ in terms of the damping:

$$\frac{\sigma}{\omega_d} = \frac{-\zeta\omega_n}{\omega_n\sqrt{1-\zeta^2}} = -\frac{\zeta}{\sqrt{1-\zeta^2}}$$

The $\omega_n$ has dropped out, so the overshoot depends on $\zeta$ alone, which is to say on the angle alone. Slide a pole outward along its ray and the response gets faster without overshooting any more or less. Here are the specifications together for a pair $\sigma \pm j\omega_d$ with $\sigma < 0$, and one more row for a pole on the unstable side:

| Specification | Set by | Formula |
|---|---|---|
| [Overshoot](term:overshoot) of a step | angle ($\zeta$) | $M_p = e^{\pi\sigma/\omega_d} = e^{-\pi\zeta/\sqrt{1-\zeta^2}}$ |
| 2% [settling time](term:settling-time) | real part | $t_s \approx 4/\lvert\sigma\rvert$ |
| Time of the first peak | imaginary part | $t_p = \pi/\omega_d$ |
| Time to double (unstable, $\sigma > 0$) | real part | $t_2 = \ln 2/\sigma$ |

The last row is the broom's: a pole on the right gives $e^{\sigma t}$, which doubles when $\sigma t = \ln 2$. You can drag a pair around in the explorer below and watch the response change with it.

::widget{name="splane-pole-explorer"}

Real systems have more than two poles, and you might expect that to wreck this neat reading. Mostly it doesn't. A pole far to the left gives a term that dies out quickly, so after a short while the only terms still alive are the slow ones, from the poles nearest the imaginary axis, and they shape almost all of the response. Those are the [[dominant-poles]]. The gimbal actuator of the test rocket, for example, has a time constant of about 16 ms, which puts its pole at $-1/0.016$, a little beyond $-60\,\text{s}^{-1}$. A pitch loop with poles near $-2 \pm 2j$, like the one we closed in the last lesson, barely notices it. The actuator's term has died to nothing within a few hundredths of a second, while the pitch is still taking a couple of seconds to settle. Its pole is about thirty times as far from the axis as the pitch poles, and the usual rule of thumb asks for only five.

:::rule[Dominant poles]
A pole (or pair) at least about five times further from the imaginary axis than the dominant pair changes the response only a little. Design with the dominant pair, then check that the remaining poles lie well to the left.
:::

```problem
id: poles-from-specs
level: 2
params:
  Mp: {choice: [2, 5, 10, 15, 20]}
  ts: {range: [1, 4], step: 0.5}
derived:
  lnM: ln(Mp / 100)
  nlnM: -lnM
  zeta: -lnM / sqrt(pi^2 + lnM^2)
  sg: 4 / ts
  wn: sg / zeta
  wd: wn * sqrt(1 - zeta^2)
prompt: |
  A pitch loop must settle to within 2% in ${{ts}}\,\text{s}$ and overshoot a step by no more than ${{Mp}}\%$. Place a pair of dominant poles that just meets both specifications. What natural frequency $\omega_n$ do they have?
answer: wn
unit: rad/s
tolerance: 0.03
hints:
  - The settling time fixes the real part, $\sigma = -4/t_s$.
  - The overshoot fixes $\zeta$. Inverting $M_p = e^{-\pi\zeta/\sqrt{1-\zeta^2}}$ gives $\zeta = -\ln M_p/\sqrt{\pi^2 + \ln^2 M_p}$. Then $\omega_n = |\sigma|/\zeta$.
solution: |
  The two specifications pin down two different things, so we can take them one at a time. The settling time gives the real part, $|\sigma| = 4/t_s = 4/{{ts}} = {{sg}}\,\text{s}^{-1}$.

  The overshoot gives the damping, but $\zeta$ is tangled up inside $M_p = e^{-\pi\zeta/\sqrt{1-\zeta^2}}$, so we have to dig it out. Take the logarithm, $\ln M_p = -\pi\zeta/\sqrt{1-\zeta^2}$, then square both sides and multiply through by $1 - \zeta^2$, which gives $(\ln M_p)^2(1 - \zeta^2) = \pi^2\zeta^2$. Collect the $\zeta^2$ terms on one side and take the square root. The logarithm is negative, so the minus sign is what keeps $\zeta$ positive:

  $$\zeta = \frac{-\ln M_p}{\sqrt{\pi^2 + (\ln M_p)^2}}$$

  Here $\ln M_p = \ln({{Mp}}/100) = {{lnM:4}}$, so

  $$\zeta = \frac{ {{nlnM:4}} }{\sqrt{\pi^2 + ({{lnM:4}})^2}} = {{zeta:4}}$$

  Now the triangle does the rest. The size of the real part is $\zeta\omega_n$, so $\omega_n = |\sigma|/\zeta = {{sg}}/{{zeta:4}} \approx {{wn:3}}\,\text{rad/s}$, and the poles are at $-{{sg}} \pm {{wd:3}}j$.
```

```problem
id: doubling-time
level: 1
params:
  a: {range: [0.5, 6], step: 0.25}
derived:
  t2: 1000 * ln(2) / a
  t2s: ln(2) / a
prompts:
  - |
    A rocket's linearized pitch dynamics have a pole at $s = +{{a}}\,\text{s}^{-1}$. How long, in milliseconds, does an uncorrected pitch error take to double?
  - |
    An unstable plant has a real pole at $+{{a}}\,\text{s}^{-1}$. Find its time to double, in ms.
answer: t2
unit: ms
solution: |
  The pole puts $e^{at}$ into the response, and that doubles when $e^{at} = 2$, that is, when $at = \ln 2$:

  $$t_2 = \frac{\ln 2}{a} = \frac{0.6931}{ {{a}}\,\text{s}^{-1} } \approx {{t2s:3}}\,\text{s} = {{t2:3}}\,\text{ms}$$

  The controller has to act well within this time. In [thrust vector control](lesson:tvc-control) we'll turn that requirement into a minimum loop bandwidth.
```

## Stable, marginal, unstable

Of all the lines on this map, the imaginary axis is the one that matters most: an exponential from a pole on its left dies away, and one from a pole on its right grows. Before we lean on that, we should say exactly what we mean by stable.

The definition engineers use is [[bibo-stability|BIBO stability]], for bounded input, bounded output: a system is stable if every bounded input gives a bounded output. For a transfer function that's a ratio of polynomials, this holds exactly when every pole has a strictly negative real part.

To see why, think about the impulse response $h(t)$, the output after a single sharp kick. It's the sum of the $e^{pt}$ terms from the poles. Any input can be built up as a string of kicks, one after another, each the size of the input at that moment, and the output now is the sum of what all those kicks have turned into. A kick that came a time $t'$ ago has had $t'$ to develop, so it contributes $h(t')$ times its size:

$$y(t) = \int_0^t h(t')\,u(t - t')\,dt'$$

If the input never exceeds some size $B$, the output can't exceed $B$ times the area under $|h|$:

$$|y(t)| \le \int_0^t |h(t')|\,|u(t - t')|\,dt' \le B\int_0^\infty |h(t')|\,dt'$$

Now each $e^{pt}$ whose real part $\sigma$ is negative has a finite area under it, $\int_0^\infty e^{\sigma t}\,dt = 1/|\sigma|$, which is just its time constant. So with every pole on the left the bound is finite and the output stays bounded. Each kick's effect dies away, and the system forgets its past. But a pole on the axis or to its right gives an infinite area, and then you can find a bounded input, timed to push in step with that term, that drives the output up without limit.

A single pole in the right half-plane, an [[unstable-pole]], is all it takes to lose stability. Its term grows without limit from any disturbance, however small. The broom has one, and so does a rocket whose aerodynamics push it away from its direction of flight.

In between sits [[marginal-stability]]: no poles on the right, but simple (non-repeated) poles on the imaginary axis. An undamped oscillator rings forever, and an integrator holds on to whatever it was given. The free response stays bounded, but it never dies away. That sounds harmless enough. Is it?

:::think
The free response of a marginally stable system stays bounded. Is the system BIBO stable? Try an integrator $1/s$ and an undamped oscillator $1/(s^2 + \omega_0^2)$, each with a well-chosen bounded input.

---

No. Feed the integrator a constant, which is certainly bounded, and it produces a ramp that grows without limit. Drive the oscillator with the bounded input $\sin\omega_0 t$, right at its own frequency, and it resonates: the output transform $Y = \omega_0/(s^2 + \omega_0^2)^2$ now has a double pole on the axis, and the response grows like $t\cos\omega_0 t$. So marginal stability is not stability. In a control loop it means that a small steady push will leave the loop oscillating forever or drifting away.
:::

:::warning[An unstable pole cannot be canceled]
If a plant has a pole at $+a$, it's tempting to put a controller zero at $+a$ to cancel it. On paper the pole then disappears from $T(s)$. In the hardware it's still there. The cancellation is never exact, and even if it were, the signals inside the loop would still contain $e^{at}$ and grow until something saturates. An unstable pole has to be *moved* by feedback, not hidden.
:::

```problem
id: marginal-not-stable
type: self
level: 2
prompts:
  - |
    A satellite's attitude, with no controller, obeys $I\ddot\theta = M$ (a double integrator). Both its poles are at $s = 0$. Is it stable, marginally stable or unstable? Explain what happens to the attitude after a short bump, and after a small constant disturbance torque.
rubric:
  - A repeated pole at the origin is not marginally stable; it is unstable (repeated poles on the axis give terms like $t$)
  - A short bump leaves a constant angular rate, so the angle drifts linearly without limit
  - A constant torque gives $\theta \propto t^2$, an unbounded output for a bounded input
solution: |
  Unstable. A simple pole at the origin would be marginal, but this one is repeated, and a repeated pole gives a term proportional to $t$. You can see it physically. A brief bump leaves the satellite turning at a constant angular velocity, and with nothing to stop it, its angle drifts away linearly forever. A small constant disturbance torque is a bounded input, and it gives $\theta = Mt^2/2I$, which grows without limit. That's why a spacecraft that has to keep pointing somewhere needs attitude control, and why the rocket's $\mu_c/s^2$ has to be stabilized and not merely steered.
```

## Routh–Hurwitz: stability without the roots

Finding the roots of a cubic by hand is tedious, and most of the time we don't need them. We want to know whether any of them lie on the right, and which gains keep them all on the left. The [[routh-hurwitz-criterion]] answers both questions from the coefficients alone, without ever solving for a root.

The first test costs nothing. Suppose all the roots are in the left half-plane. A real root at $-a$ with $a > 0$ gives a factor $(s + a)$, and a complex pair on the left gives a factor $(s^2 + bs + c)$ with $b, c > 0$ (a pair at $-\alpha \pm j\beta$ multiplies out to $s^2 + 2\alpha s + \alpha^2 + \beta^2$). Multiply any number of such factors together and every coefficient you get is a sum of products of positive numbers, so every coefficient is positive. Turned around: if a coefficient is missing or negative, the roots can't all be on the left, so the system isn't stable, and we can say so at a glance.

For a quadratic $a_2s^2 + a_1s + a_0$ with $a_2 > 0$ the converse holds too, and positive coefficients are enough. Divide through by $a_2$ and compare with $(s - r_1)(s - r_2) = s^2 - (r_1 + r_2)\,s + r_1r_2$: the two roots multiply to $a_0/a_2$ and add to $-a_1/a_2$. If the roots are real, their product is positive, so they have the same sign, and their sum is negative, so both are negative. If they're complex, their common real part is half the sum, $-a_1/2a_2$, which is negative.

For a cubic they aren't enough. Here's one with every coefficient positive:

$$s^3 + s^2 + 2s + 8 = (s + 2)(s^2 - s + 4)$$

The quadratic factor has a minus sign in the middle, so its roots have real part $+\tfrac12$, and this cubic is unstable. Something more is needed, and we can find it ourselves.

The idea is that roots can't jump. As a gain changes, the coefficients change smoothly, and the roots move smoothly with them. So a root can't get from the left half-plane to the right without crossing the imaginary axis, and at the moment it crosses, some $s = j\omega$ is a root. That gives us something to calculate.

:::think
Take $a_3s^3 + a_2s^2 + a_1s + a_0$ with all coefficients positive. Put $s = j\omega$, separate the real and imaginary parts, and find the condition on the coefficients at the moment a root crosses the axis.

---

With $s = j\omega$ we have $s^2 = -\omega^2$ and $s^3 = j^3\omega^3 = -j\omega^3$. Put those in and gather the real terms and the imaginary terms:

$$(a_0 - a_2\omega^2) + j\,\omega\,(a_1 - a_3\omega^2) = 0$$

A complex number is zero only when both its parts are, so we need $\omega^2 = a_0/a_2$ and $\omega^2 = a_1/a_3$ at the same time. (The imaginary part also vanishes at $\omega = 0$, but there the real part is $a_0$, which isn't zero.) Both can hold only if $a_0/a_2 = a_1/a_3$, that is, $a_1a_2 = a_0a_3$. That's the boundary, and on it the loop oscillates at $\omega = \sqrt{a_1/a_3}$.
:::

The boundary has two sides, and we still need to know which one is stable. The roots can only change half-planes when the coefficients pass through that boundary, so every cubic on one side of it behaves like every other, and the easiest test I know is to try one whose roots we know. $(s + 1)^3 = s^3 + 3s^2 + 3s + 1$ has all three roots at $-1$, so it's certainly stable, and for it $a_2a_1 = 3 \times 3 = 9$ is bigger than $a_3a_0 = 1$. So the stable side is

$$a_2a_1 > a_3a_0$$

Try it on the unstable cubic from a moment ago: there $a_2a_1 = 1 \times 2 = 2$, which is smaller than $a_3a_0 = 8$. The test catches it.

:::key[Routh–Hurwitz for low orders]
- Quadratic $a_2s^2 + a_1s + a_0$: stable if and only if all three coefficients have the same sign.
- Cubic $a_3s^3 + a_2s^2 + a_1s + a_0$ with $a_3 > 0$: stable if and only if all coefficients are positive **and** $a_2a_1 > a_3a_0$.
:::

(Higher orders use a table of the coefficients called the Routh array. I'll leave it out: software handles it now, and the cubic covers most of what anyone does by hand.)

```problem
id: routh-max-gain
level: 2
params:
  a: {range: [0.5, 4], step: 0.5}
derived:
  Kmax: 8 * a^3
prompt: |
  A plant $G(s) = \dfrac{1}{(s + {{a}})^3}$ (three identical lags) is under proportional control $C = K$ with unity feedback. Use the Routh–Hurwitz condition for a cubic to find the largest $K$ for which the closed loop is stable.
answer: Kmax
hints:
  - Expand $(s + a)^3 = s^3 + 3as^2 + 3a^2s + a^3$. The characteristic polynomial adds $K$ to the constant term.
  - Apply $a_2a_1 > a_3a_0$.
solution: |
  The characteristic equation is $1 + K/(s + {{a}})^3 = 0$, or, multiplying through by $(s + {{a}})^3$, $(s + {{a}})^3 + K = 0$. Expanded:

  $$s^3 + 3({{a}})\,s^2 + 3({{a}})^2\,s + ({{a}})^3 + K = 0$$

  The gain only touches the constant term. With $a_3 = 1$, the cubic condition $a_2a_1 > a_3a_0$ gives $3({{a}}) \times 3({{a}})^2 = 9({{a}})^3 > ({{a}})^3 + K$, so

  $$K < 8\,({{a}})^3 = {{Kmax}}$$

  Each lag adds phase delay, and three of them make the loop oscillate once the gain is raised far enough, just as pure delay did in [the feedback lesson](lesson:feedback).
```

```problem
id: routh-boundary-frequency
type: expression
level: 3
vars: {a: [0.5, 5]}
prompt: |
  In the loop $K/(s + a)^3$ under unity feedback, the gain is raised to exactly the stability limit, $K = 8a^3$. At what frequency $\omega$ (rad/s) does the loop oscillate? Answer in terms of `a`.
answer: sqrt(3) * a
answerTex: \sqrt{3}\,a
hint: At the boundary, $\omega^2 = a_1/a_3 = a_0/a_2$.
solution: |
  At $K = 8a^3$ the constant term is $a^3 + 8a^3 = 9a^3$, so the polynomial is $s^3 + 3as^2 + 3a^2s + 9a^3$. The boundary frequency satisfies $\omega^2 = a_1/a_3 = 3a^2$, so

  $$\omega = \sqrt{3}\,a$$

  The other ratio should agree, and it does: $a_0/a_2 = 9a^3/3a = 3a^2$. There's a nice way to see why the loop picks this frequency. Each lag contributes $\arctan(\sqrt3) = 60°$ of phase at this frequency, $180°$ in total, which is exactly the sign reversal that keeps an oscillation going.
```

## The pitch loop with a lagging actuator

In [the last lesson](lesson:transfer-functions) we closed a PD loop around the rocket's pitch and treated the gimbal actuator as if it obeyed instantly. It doesn't. It's a first-order lag, $\tau_a\dot\delta + \delta = \delta_\text{cmd}$, which chases each command with a time constant of about 16 ms, and the cubic test tells us exactly what that lag costs.

:::example[Why the pitch loop needs a derivative term]
We put the gimbal actuator of the test rocket, $1/(\tau_a s + 1)$, in front of the pitch dynamics $\mu_c/s^2$, under PD control $K_p + K_d s$. For which gains is the loop stable?

---

The three boxes are in series, so the loop gain is their product, $L = (K_p + K_d s)\,\mu_c/\big(s^2(\tau_a s + 1)\big)$, and the characteristic equation is $1 + L = 0$:

$$1 + (K_p + K_d s)\frac{\mu_c}{s^2(\tau_a s + 1)} = 0$$

Multiply through by $s^2(\tau_a s + 1)$ to clear the fraction. The 1 becomes $s^2(\tau_a s + 1) = \tau_a s^3 + s^2$, and the other term becomes $\mu_c K_d s + \mu_c K_p$, so

$$\tau_a s^3 + s^2 + \mu_c K_d\,s + \mu_c K_p = 0$$

All the coefficients are positive if $K_p, K_d > 0$. Look what happens with $K_d = 0$, though: the $s$ term is missing, so proportional control alone is unstable as soon as the actuator has any lag at all.

Now the cubic condition. Here $a_3 = \tau_a$, $a_2 = 1$, $a_1 = \mu_c K_d$ and $a_0 = \mu_c K_p$, so $a_2a_1 > a_3a_0$ reads $1 \cdot \mu_c K_d > \tau_a\,\mu_c K_p$. The $\mu_c$ cancels, and dividing by $K_p$,

$$\frac{K_d}{K_p} > \tau_a$$

Both sides are times, and the left one has a meaning. Take $K_p$ out of the controller's output on an error $e$: $K_p e + K_d\dot e = K_p\big(e + (K_d/K_p)\,\dot e\big)$. The bracket is the start of a Taylor series, $e(t + T) \approx e + T\dot e$, so the controller is acting on a straight-line forecast of the error $K_d/K_p$ seconds from now. The actuator, meanwhile, follows a steadily changing command about $\tau_a$ late, which is the ramp result of [the first-order lesson](lesson:first-order-odes). So the condition says that the derivative term has to look further ahead than the actuator lags behind.

With $\tau_a = 0.15\,\text{s}$ and $K_p = 1.5$ we need $K_d > 0.225\,\text{s}$, and you can try that on the slow-actuator plant in [PID control](lesson:pid-control). The real actuator is much quicker. The last lesson's gains, $K_p = 0.9$ and $K_d = 0.42\,\text{s}$, look $0.42/0.9 \approx 0.47\,\text{s}$ ahead, nearly thirty times the 16 ms they have to beat, so the condition is easy to meet. The margin it leaves still matters, though, as [frequency-domain design](lesson:frequency-domain) will show.
:::

```problem
id: actuator-min-kd
level: 2
params:
  taums: {range: [20, 200], step: 10}
  Kp: {range: [0.5, 3], step: 0.1}
derived:
  taua: taums / 1000
  Kdmin: taua * Kp
prompt: |
  A pitch loop has plant $\dfrac{\mu_c}{s^2}$, a gimbal actuator $\dfrac{1}{\tau_a s + 1}$ with $\tau_a = {{taums}}\,\text{ms}$, and a PD controller with $K_p = {{Kp}}$. What is the smallest derivative gain $K_d$ (in seconds) for which the loop is stable?
answer: Kdmin
unit: s
hints:
  - The characteristic polynomial is $\tau_a s^3 + s^2 + \mu_c K_d s + \mu_c K_p$.
solution: |
  Routh–Hurwitz for the cubic $\tau_a s^3 + s^2 + \mu_c K_d s + \mu_c K_p$ asks for $a_2a_1 > a_3a_0$, which here is $1 \cdot \mu_c K_d > \tau_a \mu_c K_p$. The $\mu_c$ cancels, leaving

  $$K_d > \tau_a K_p = {{taua}} \times {{Kp}} = {{Kdmin:3}}\,\text{s}$$

  That's the bare minimum for stability. A loop you'd actually want to fly needs a good deal more.
```

:::recap
- A pole at $s = p$ puts $e^{pt}$ into the response. Its real part is the rate of decay ($<0$) or growth ($>0$), its imaginary part the frequency of oscillation, its distance from the origin $\omega_n$, and its angle from the negative real axis $\cos^{-1}\zeta$.
- Overshoot depends on the angle; the 2% settling time is about $4/|\sigma|$; an unstable pole at $+a$ doubles errors every $\ln 2/a$.
- A system is BIBO stable exactly when all its poles lie strictly in the left half-plane. Simple poles on the axis are marginal, which is not stable; repeated ones are unstable.
- Routh–Hurwitz: all coefficients positive (enough for a quadratic), plus $a_2a_1 > a_3a_0$ for a cubic. PD control of $\mu_c/s^2$ with an actuator lag $\tau_a$ needs $K_d/K_p > \tau_a$.
- The dominant poles, nearest the imaginary axis, shape the response; poles five or more times further left barely matter.
:::
