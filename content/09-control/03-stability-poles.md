---
id: stability-poles
title: Stability and the s-Plane
summary: How the positions of a system's poles in the complex plane decide what it does in time, and the condition for a linear system to be stable.
minutes: 95
prereqs:
  - transfer-functions
  - capacitors-rc
exercises:
  - transfer-functions
  - capacitors-rc
objectives:
  - Read the decay or growth, the frequency and the damping of a response off its poles, and the growth rate off a record
  - Decide from its poles whether a linear system is stable, and work out how long an unstable one leaves you
  - Use the Routh–Hurwitz conditions on quadratics and cubics to find the gains and lags a loop can take
  - Pick out the dominant poles and judge what can be left out of a design
practice:
  - finish-the-unstable-rocket
  - pole-list
  - faster-actuator
  - growing-swing
  - ten-good-seconds
  - integral-valve
  - wrong-capacitor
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
The standard second-order system from [the lesson on second-order differential equations](lesson:second-order-odes) has the characteristic polynomial $s^2 + 2\zeta\omega_n s + \omega_n^2$. Take $\zeta < 1$ and find its roots. How far are they from the origin, and what's the cosine of the angle between a root and the negative real axis? Then turn it around, because that's how you'll use it. Somebody shows you a pole at $\sigma + j\omega_d$. What's its damping ratio?

```formula
lhs: \zeta
answer: -sg / sqrt(sg^2 + wd^2)
vars: [sg, wd]
symbols: {sg: \sigma, wd: \omega_d}
catch:
  - answer: sg / sqrt(sg^2 + wd^2)
    say: The size is right. But σ is negative for a pole on the left, and that pole's damping should come out positive.
  - answer: -sg / wd
    say: That's the ratio of the two short sides, so it's a tangent or its inverse. The cosine needs the distance from the origin.
  - answer: wd / sqrt(sg^2 + wd^2)
    say: That's the sine of the angle from the negative real axis. A pole high up near the imaginary axis would come out heavily damped.
```

---

The quadratic formula for $s^2 + bs + c$ gives $s = \big(-b \pm \sqrt{b^2 - 4c}\big)/2$. Here $b = 2\zeta\omega_n$ and $c = \omega_n^2$, so the thing under the square root is $4\zeta^2\omega_n^2 - 4\omega_n^2 = -4\omega_n^2(1 - \zeta^2)$, which is negative because $\zeta < 1$. Its square root is $2j\,\omega_n\sqrt{1-\zeta^2}$, and after dividing by 2,

$$s = -\zeta\omega_n \pm j\,\omega_n\sqrt{1 - \zeta^2}$$

The distance from the origin is $\sqrt{\zeta^2\omega_n^2 + \omega_n^2(1-\zeta^2)}$, and the $\zeta^2$ terms cancel to leave just $\omega_n$. The real part is $-\zeta\omega_n$, so the cosine of the angle from the negative real axis is $\zeta\omega_n/\omega_n = \zeta$.

So the distance from the origin is the natural frequency, and the angle sets the damping. Rays out from the origin are lines of constant $\zeta$, and circles around it are lines of constant $\omega_n$. For a pole at $\sigma + j\omega_d$ the distance is $\sqrt{\sigma^2 + \omega_d^2}$ and the horizontal side is $-\sigma$ (positive, since the pole is on the left), so

$$\zeta = \frac{-\sigma}{\sqrt{\sigma^2 + \omega_d^2}}$$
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

The overshoot takes a little more. The step response of the pair reaches its first peak half a period of the oscillation after the step, at $t_p = \pi/\omega_d$, which is where we found its slope coming back to zero in the forced-response lesson. For the standard pair with no zeros, the overshoot, as a fraction of the step, is exactly what's left of the envelope at that moment.

:::think
Write the overshoot $M_p$ using nothing but the pole's position, $\sigma$ and $\omega_d$. If the pole moves straight out from the origin, so that both numbers double, what happens to it?

```formula
lhs: M_p
answer: exp(pi * sg / wd)
vars: [sg, wd]
symbols: {sg: \sigma, wd: \omega_d}
catch:
  - answer: exp(-pi * sg / wd)
    say: Remember that σ is negative here. This one is bigger than the step itself.
  - answer: exp(2 * pi * sg / wd)
    say: That's the envelope a whole period after the step. The first peak comes sooner.
  - answer: exp(sg / wd)
    say: Check the time you used. Half a period of an oscillation at ω_d is longer than 1/ω_d.
```

---

By the time $t_p = \pi/\omega_d$ the envelope $e^{\sigma t}$ has shrunk to

$$M_p = e^{\pi\sigma/\omega_d}$$

Double both numbers and nothing happens, because only their ratio is in it. That ratio is fixed by the direction of the pole from the origin, which is the damping. The triangle gives it:

$$\frac{\sigma}{\omega_d} = \frac{-\zeta\omega_n}{\omega_n\sqrt{1-\zeta^2}} = -\frac{\zeta}{\sqrt{1-\zeta^2}}$$

The $\omega_n$ has dropped out, so the overshoot depends on $\zeta$ alone, which is to say on the angle alone.
:::

Slide a pole outward along its ray and the response gets faster without overshooting any more or less. Here are the specifications together for a pair $\sigma \pm j\omega_d$ with $\sigma < 0$, and one more row for a pole on the unstable side:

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

```problem
id: pole-list
level: 2
params:
  p: {range: [0.4, 3], step: 0.1}
  s2: {range: [0.4, 3], step: 0.1}
  s3: {range: [0.4, 3], step: 0.1}
  w2: {range: [1.5, 5], step: 0.1}
  w3: {range: [6, 14], step: 0.5}
  far: {range: [40, 80], step: 5}
derived:
  lo: min(p, s2, s3)
  hi: max(p, s2, s3)
  mid: p + s2 + s3 - lo - hi
  now: 4 / lo
  then: 4 / mid
require: [mid > 1.25 * lo, hi > 1.2 * mid]
prompt: |
  The program that analyzes a satellite's attitude loop prints the closed-loop poles, in $\text{s}^{-1}$:

  | | |
  |:--|:--|
  | the wheel controller | $-{{p}}$ |
  | the pitch motion | $-{{s2}} \pm {{w2}}j$ |
  | the solar panels | $-{{s3}} \pm {{w3}}j$ |
  | the wheel motor | $-{{far}}$ |

  The loop settles too slowly for the customer. There's time before launch to rework one item on that list, the one that's holding things up, and move its poles far to the left. The others would stay where they are. What 2% settling time could you then promise? (Use $4/|\sigma|$.)
answer: then
unit: s
tolerance: 0.03
hints:
  - How long each item takes to die away depends on only one number in its row.
  - Once the slowest one has been dealt with, what are you waiting for?
solution: |
  How long a pole's term lasts depends only on its real part, so ignore the imaginary parts, however large they look, and put the real parts in order. The one nearest the axis is at $-{{lo}}$, and today it makes everybody wait $4/{{lo}} \approx {{now:3}}\,\text{s}$. That's the one to rework.

  Once it's out of the way you're waiting for the next one, at $-{{mid}}$:

  $$t_s \approx \frac{4}{ {{mid}} } \approx {{then:3}}\,\text{s}$$

  Anything beyond that would need a second item reworked as well. The motor's pole at $-{{far}}$ never mattered.
```

```problem
id: faster-actuator
level: 3
params:
  dm: {choice: [5, 6, 7, 8]}
  th0: {range: [8, 30], step: 1}
  p1: {range: [4, 9], step: 0.5}
  p2: {range: [12, 20], step: 1}
  m: {range: [3, 9], step: 1}
derived:
  Kp: dm / th0
  wn: sqrt(10 * Kp)
  sgg: 0.7 * wn
  sa1: p1 / 5
  sa2: p2 / 5
  s1: min(sgg, sa1)
  s2: min(sgg, sa2)
  t1: 4 / s1
  t2: 4 / s2
  gain: t1 - t2
require: [abs(sgg - sa1) > 0.12, abs(sgg - sa2) > 0.12]
prompt: |
  A small rocket's pitch obeys $\ddot\theta = \mu_c\delta$ with $\mu_c = 10\,\text{s}^{-2}$, and it's to have a PD controller giving a damping ratio of 0.7. The derivative term works on the measured pitch rate, so in the first instant after a step command only $K_p$ is at work. A step of ${{th0}}^\circ$ mustn't run the gimbal into its stop at ${{dm}}^\circ$.

  The gimbal actuator is a first-order lag with its pole at $-{{p1}}\,\text{s}^{-1}$. The team wants to design as if it obeyed instantly, and they accept that as long as its pole is at least five times as far from the imaginary axis as the pitch poles.

  A better actuator, with its pole at $-{{p2}}\,\text{s}^{-1}$, weighs ${{m}}\,\text{kg}$ more. By how many seconds would it shorten the best 2% settling time the pitch loop can have? (Use $4/|\sigma|$, and answer 0 if it wouldn't shorten it at all.)
answer: gain
unit: s
abs: 0.06
hints:
  - Two separate things keep the pitch poles from going further left. What are they?
  - The step and the gimbal's stop limit $K_p$, and $\mu_cK_p = \omega_n^2$. How far left does that let the poles go at a damping ratio of 0.7?
solution: |
  A short settling time means pitch poles far to the left, so ask what stops them, and there are two things.

  One is the gimbal's stop. The first command after a step is $K_p$ times the step, so $K_p$ can be at most ${{dm}}/{{th0}} \approx {{Kp}}$. That fixes the natural frequency, and with $\zeta = 0.7$ the real part:

  $$|\sigma| = \zeta\omega_n = 0.7 \times \sqrt{10 \times {{Kp}} } \approx {{sgg:3}}\,\text{s}^{-1}$$

  The other is the actuator, whose pole has to be five times further out than that. With the present one $|\sigma|$ can be at most ${{p1}}/5 = {{sa1}}\,\text{s}^{-1}$, and with the better one ${{p2}}/5 = {{sa2}}\,\text{s}^{-1}$.

  In each case the smaller number decides. Today it's ${{s1:3}}\,\text{s}^{-1}$, which settles in $4/{{s1:3}} \approx {{t1:.2f}}\,\text{s}$. With the better actuator it's ${{s2:3}}\,\text{s}^{-1}$ and ${{t2:.2f}}\,\text{s}$. So the new actuator buys ${{gain:.2f}}\,\text{s}$ for its ${{m}}\,\text{kg}$. Where that comes out at zero, the gimbal's travel was the limit all along, and a faster actuator with the same travel does nothing for it.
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

```problem
id: growing-swing
level: 2
params:
  A1: {range: [0.5, 1.5], step: 0.1}
  gr: {range: [1.15, 1.45], step: 0.05}
  T: {range: [1.4, 3], step: 0.1}
  lim: {range: [5, 9], step: 1}
  tb: {range: [8, 30], step: 1}
derived:
  A2: round(A1 * gr, 2)
  sg: ln(A2 / A1) / T
  R: lim / A2
  t: ln(R) / sg
  spare: t - tb
require: abs(spare) > 1.5
prompt: |
  Late in a burn, a rocket's pitch has begun to swing from side to side about the right value. It peaks at ${{A1:.2f}}^\circ$ to the left, and ${{T}}\,\text{s}$ later at ${{A2:.2f}}^\circ$ to the left again. If the pitch gets ${{lim}}^\circ$ off, the flight is ended automatically.

  From that second peak there are ${{tb}}\,\text{s}$ of burn left, after which the engine is off and small thrusters take over. How many seconds are there to spare before the swing would reach the limit? Make it negative if it gets there first. (Go by the envelope of the peaks.)
answer: spare
unit: s
abs: 0.5
hints:
  - What sort of poles give a swing like this, and what do the two peaks tell you about them?
  - The peaks grow by the same *factor* in every swing.
solution: |
  A swing that grows comes from a complex pair in the right half-plane, and its envelope is $e^{\sigma t}$. The two peaks give $\sigma$:

  $$\sigma = \frac{\ln({{A2:.2f}}/{{A1:.2f}})}{ {{T}} } \approx {{sg}}\,\text{s}^{-1}$$

  From the second peak the envelope still has to grow by a factor of ${{lim}}/{{A2:.2f}} \approx {{R}}$ to reach the limit, and that takes

  $$t = \frac{\ln {{R}} }{ {{sg}} } \approx {{t:3}}\,\text{s}$$

  against ${{tb}}\,\text{s}$ of burn, so there's ${{spare:.1f}}\,\text{s}$ to spare. Adding the same number of degrees for every swing would have given you far too long, because each swing adds more than the one before.
```

```problem
id: ten-good-seconds
type: self
level: 3
prompt: |
  A small rocket was hovered on a loose tether for ten seconds with a new pitch controller. No wind, no commands. The pitch error was $0.10^\circ$ at the start and crept up smoothly to $0.15^\circ$ by the end. The sensor's noise is about $0.02^\circ$.

  A colleague writes: "Ten seconds and it stayed within a fifth of a degree. The loop is stable. We're clear for the $90\,\text{s}$ flight."

  Write your reply. Say what else that record could mean, with a number for the $90\,\text{s}$ flight, and describe a test that would settle it.
rubric:
  - A slow pole on the right would look just like this over ten seconds, and staying small for a short time doesn't show stability
  - Reads a growth rate of ln(1.5)/10, about 0.04 per second, and finds about 4° after 90 s (each ten seconds multiplies the error by 1.5)
  - Notes that a steady drift would also fit two readings and would give only about 0.55°, or otherwise says that the record can't decide
  - Proposes a test that tells them apart, such as a longer hover, or starting from a larger error to see whether the growth scales with it
solution: |
  It stayed small, but that isn't what stable means. The error went *up* by half in ten seconds with nothing pushing on the rocket, and that's more than the sensor's noise. A single real pole a little to the right of the axis would do exactly that. Its growth rate would be $\ln 1.5/10 \approx 0.04\,\text{s}^{-1}$, and every further ten seconds would multiply the error by 1.5 again. After $90\,\text{s}$ that's

  $$0.10^\circ \times 1.5^{9} \approx 3.8^\circ$$

  and it would still be growing. A gust or a commanded turn would start it off from something much bigger than a tenth of a degree.

  It could also be harmless. If something steady is making the pitch drift at $0.005^\circ$ per second, we'd be only about $0.55^\circ$ off at the end. Two readings can't tell those apart.

  So I'd hover it again, and start it off a full degree away from upright. An unstable pole multiplies whatever it's given, so we'd see the error climb by another half a degree in ten seconds. A drift would add its $0.05^\circ$ whatever the start, and a healthy loop would bring the degree back to nearly nothing. Until we've seen that, I wouldn't fly it for $90\,\text{s}$.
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
Take $a_3s^3 + a_2s^2 + a_1s + a_0$ with all coefficients positive. Put $s = j\omega$, separate the real and imaginary parts, and find the condition on the coefficients at the moment a root crosses the axis. Give it as the value that $a_0$ must have.

```formula
lhs: a_0
answer: a1 * a2 / a3
vars: [a1, a2, a3]
symbols: {a1: a_1, a2: a_2, a3: a_3}
catch:
  - answer: a1 * a2
    say: That's right when the coefficient of s³ is 1. Keep it in.
  - answer: a1 * a3 / a2
    say: Check which coefficients ended up in which part. The even powers of s give the real part.
  - answer: a2 * a3 / a1
    say: Check which coefficients ended up in which part. The odd powers of s give the imaginary part.
```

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
lhs: \omega
catch:
  - {answer: 3 * a^2, say: "That's the square of the frequency."}
prompt: |
  In the loop $K/(s + a)^3$ under unity feedback, the gain is raised to exactly the stability limit, $K = 8a^3$. At what frequency $\omega$ (rad/s) does the loop oscillate? Answer in terms of $a$.
answer: sqrt(3) * a
answerTex: \sqrt{3}\,a
hint: At the boundary, $\omega^2 = a_1/a_3 = a_0/a_2$.
solution: |
  At $K = 8a^3$ the constant term is $a^3 + 8a^3 = 9a^3$, so the polynomial is $s^3 + 3as^2 + 3a^2s + 9a^3$. The boundary frequency satisfies $\omega^2 = a_1/a_3 = 3a^2$, so

  $$\omega = \sqrt{3}\,a$$

  The other ratio should agree, and it does: $a_0/a_2 = 9a^3/3a = 3a^2$. There's a nice way to see why the loop picks this frequency. Each lag contributes $\arctan(\sqrt3) = 60°$ of phase at this frequency, $180°$ in total, which is exactly the sign reversal that keeps an oscillation going.
```

```problem
id: finish-the-unstable-rocket
level: 1
params:
  t2: {range: [0.4, 1.4], step: 0.1}
  muc: {range: [5, 12], step: 1}
derived:
  a: ln(2) / t2
  a2: a^2
  Kp: a2 / muc
prompt: |
  This one is half done, and you finish it.

  In the thick part of the atmosphere a rocket without fins is unstable. The air pushes its nose further over, and its pitch obeys

  $$\ddot\theta = a^2\theta + \mu_c\,\delta$$

  Wind-tunnel data say that a lean left alone doubles every ${{t2}}\,\text{s}$, and the engine gives $\mu_c = {{muc}}\,\text{s}^{-2}$. The controller is PD, $\delta = -K_p\theta - K_d\dot\theta$.

  **First,** the doubling time gives the unstable pole:

  $$a = \frac{\ln 2}{ {{t2}} } \approx {{a}}\,\text{s}^{-1}$$

  **Second,** put the controller in and collect the terms. The characteristic equation of the closed loop is

  $$s^2 + \mu_cK_d\,s + (\mu_cK_p - a^2) = 0$$

  **Third,** ask what it takes for both roots to be on the left. The team already has a positive $K_d$. What value must $K_p$ exceed?
answer: Kp
tolerance: 0.03
hints:
  - For a quadratic it's enough to look at the signs of the coefficients.
solution: |
  It's a quadratic, so both roots are on the left exactly when all three coefficients are positive. The first is 1 and the second is positive because $K_d$ is. That leaves the last one, $\mu_cK_p - a^2 > 0$:

  $$K_p > \frac{a^2}{\mu_c} = \frac{ {{a}}^2 }{ {{muc}} } \approx {{Kp:3}}$$

  In vacuum, where $a = 0$, any positive $K_p$ would do. Here the engine first has to outdo the air, and only what's left over acts as a spring. Damping alone can't save the rocket: with $K_p = 0$ the last coefficient is negative however large $K_d$ is.
```

```problem
id: integral-valve
level: 3
cases:
  - {n: 1.5, verdict: "It's still stable, though with less in hand than before."}
  - {n: 2, verdict: "It's still stable, though with a good deal less in hand than before."}
  - {n: 4, verdict: "The limit has dropped below the gain in use, so the pressure would swing, further each time, until something gave. The gain has to come down along with the valve."}
  - {n: 5, verdict: "The limit has dropped below the gain in use, so the pressure would swing, further each time, until something gave. The gain has to come down along with the valve."}
params:
  tau: {range: [5, 12], step: 1}
  tv: {range: [0.3, 0.8], step: 0.1}
  K: {range: [0.1, 0.4], step: 0.05}
derived:
  sum: tau + tv
  Kmax: sum / (K * tau * tv)
  Kuse: Kmax / 3
  tv2: n * tv
  sum2: tau + tv2
  Kmax2: sum2 / (K * tau * tv2)
  ratio: Kmax2 / Kuse
require: (ratio - 1) * (3 - n) > 0.06
prompt: |
  The pressure in a test stand's supply tank follows the opening of its valve as a first-order lag, $\dfrac{K}{\tau s + 1}$. The valve itself follows its command as another one, $\dfrac{1}{\tau_v s + 1}$. The controller is a pure integrator, $K_i/s$, so that no error is left once the pressure has settled.
steps:
  - ask: |
      How large can $K_i$ be before the loop goes unstable? Find the limit in terms of $K$, $\tau$ and $\tau_v$.
    lhs: K_{i,\max}
    answer: (tau + tauv) / (K * tau * tauv)
    vars: [K, tau, tauv]
    symbols: {tau: \tau, tauv: \tau_v}
    catch:
      - {answer: (tau + tauv) / (tau * tauv), say: "The gain around the loop has K in it too."}
      - {answer: 1 / (K * tau * tauv), say: "Multiply the two lags out again. What's the coefficient of s squared?"}
      - {answer: tau * tauv / (K * (tau + tauv)), say: "That's upside down. Quicker lags should allow more gain."}
    hints:
      - Multiply $1 + L = 0$ through by $s(\tau s + 1)(\tau_v s + 1)$ and collect the powers of $s$.
      - It's a cubic, so positive coefficients aren't enough.
    solution: |
      The loop gain is $L = \dfrac{K K_i}{s(\tau s + 1)(\tau_v s + 1)}$. Clear the fraction in $1 + L = 0$ and multiply out:

      $$\tau\tau_v\,s^3 + (\tau + \tau_v)\,s^2 + s + KK_i = 0$$

      Every coefficient is positive, so what's left of the test is $a_2a_1 > a_3a_0$, which says $\tau + \tau_v > \tau\tau_v\,KK_i$. The limit is

      $$K_i = \frac{\tau + \tau_v}{K\,\tau\,\tau_v}$$
  - ask: |
      The tank has $\tau = {{tau}}\,\text{s}$ and $K = {{K}}\,\text{bar}$ per percent of opening, and the valve has $\tau_v = {{tv}}\,\text{s}$. You set $K_i$ at a third of the limit. What is it, in percent per second for each bar of error?
    answer: Kuse
    unit: "%/(bar·s)"
    tolerance: 0.03
    solution: |
      The limit is $\dfrac{ {{tau}} + {{tv}} }{ {{K}} \times {{tau}} \times {{tv}} } \approx {{Kmax}}$, and a third of it is ${{Kuse:3}}$ percent per second per bar.
  - ask: |
      The valve wears out, and the only replacement in stock has a time constant of ${{tv2}}\,\text{s}$. Somebody fits it and leaves $K_i$ alone. Divide the new limit by the $K_i$ in use. (A result under 1 means the loop is lost.)
    answer: ratio
    tolerance: 0.03
    solution: |
      With the new valve the limit is

      $$\frac{ {{tau}} + {{tv2}} }{ {{K}} \times {{tau}} \times {{tv2}} } \approx {{Kmax2}}$$

      and $K_i$ is still ${{Kuse}}$, so the ratio is ${{Kmax2}}/{{Kuse}} \approx {{ratio:3}}$. {{verdict}}

      Write the limit as $\frac{1}{K}\left(\frac{1}{\tau_v} + \frac{1}{\tau}\right)$ and you can see why the valve matters so much. The quicker of the two lags sets most of the limit, and that's the one that has slowed down.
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

```problem
id: wrong-capacitor
level: 3
params:
  Kp: {range: [0.7, 1.4], step: 0.1}
  Kd: {range: [0.3, 0.45], step: 0.01}
  R: {choice: [47, 68, 100, 150, 220]}
  Cd: {choice: [0.1, 0.15, 0.22]}
derived:
  P: round(2 * pi / sqrt(10 * Kp), 1)
  tf: Kd / Kp
  C: 1000 * tf / R
  tdraw: R * Cd
prompt: |
  A small rocket's pitch loop has plant $\mu_c/s^2$ and a PD controller with $K_p = {{Kp}}$ and $K_d = {{Kd}}\,\text{s}$, and an actuator quick enough to ignore. On its way into the computer the pitch signal goes through a resistor and a capacitor to ground, to keep noise out, and the computer makes both the P term and the D term from what comes through. The drawing calls for ${{R}}\,\text{k}\Omega$ and ${{Cd}}\,\text{µF}$.

  The loop used to settle quickly. Since the board was repaired, it doesn't settle at all. In hover the rocket swings steadily, with a period of ${{P}}\,\text{s}$, and the swing neither grows nor dies away. Nobody has touched the gains, and the resistor measures right. What capacitance is on the board, in microfarads?
answer: C
unit: µF
tolerance: 0.03
hints:
  - What does a resistor feeding a capacitor do to a signal, as a transfer function?
  - A steady swing means the loop is sitting exactly on the edge of stability.
solution: |
  A resistor feeding a capacitor is a first-order lag with time constant $RC$ ([capacitors and RC circuits](lesson:capacitors-rc)), so there's a box $\dfrac{1}{RCs + 1}$ in the loop. It makes no difference to the characteristic equation where in the ring a lag sits, so this is the slow-actuator loop again, with $RC$ in place of $\tau_a$:

  $$RC\,s^3 + s^2 + \mu_cK_d\,s + \mu_cK_p = 0$$

  A swing that neither grows nor dies away puts a pair of roots on the imaginary axis, so the Routh–Hurwitz condition holds with an equals sign, $\mu_cK_d = RC\,\mu_cK_p$. The $\mu_c$ cancels, and

  $$RC = \frac{K_d}{K_p} = \frac{ {{Kd}} }{ {{Kp}} } \approx {{tf:4}}\,\text{s}$$

  With $R = {{R}}\times10^3\,\Omega$ that's a capacitor of ${{C:3}}\,\text{µF}$, where the drawing has ${{Cd}}$. Somebody has fitted one that's far too large. The right one gives a lag of only ${{tdraw:3}}\,\text{ms}$.

  The period wasn't needed. It belongs to $\omega^2 = \mu_cK_p$, so you could use it to check the thrust.
```

:::recap
- A pole at $s = p$ puts $e^{pt}$ into the response. Its real part is the rate of decay ($<0$) or growth ($>0$), its imaginary part the frequency of oscillation, its distance from the origin $\omega_n$, and its angle from the negative real axis $\cos^{-1}\zeta$.
- Overshoot depends on the angle; the 2% settling time is about $4/|\sigma|$; an unstable pole at $+a$ doubles errors every $\ln 2/a$.
- A system is BIBO stable exactly when all its poles lie strictly in the left half-plane. Simple poles on the axis are marginal, which is not stable; repeated ones are unstable.
- Routh–Hurwitz: all coefficients positive (enough for a quadratic), plus $a_2a_1 > a_3a_0$ for a cubic. PD control of $\mu_c/s^2$ with an actuator lag $\tau_a$ needs $K_d/K_p > \tau_a$.
- The dominant poles, nearest the imaginary axis, shape the response; poles five or more times further left barely matter.
:::
