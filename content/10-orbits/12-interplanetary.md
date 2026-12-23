---
id: interplanetary
title: "Interplanetary Transfers: Patched Conics"
summary: How a trajectory from one planet to another is built from three two-body problems (a departure hyperbola, an ellipse around the Sun and an arrival hyperbola), and when such a trajectory can be flown.
minutes: 100
prereqs:
  - oberth-plane-changes
  - keplers-equation
exercises:
  - orbital-maneuvers
  - vis-viva
  - oberth-plane-changes
  - rocket-equation
objectives:
  - Find a body's sphere of influence, and split a trip into the three pieces of a patched conic
  - Compute a heliocentric Hohmann transfer, its $v_\infty$ at each end, and the burn that captures the spacecraft
  - Compute the departure burn from a parking orbit, what a given stage can send, and why it pays to burn deep in the well
  - Work out from the phase angle and the synodic period when the next launch window comes
practice:
  - finish-the-arrival
  - hohmann-vinf
  - orbit-an-asteroid
  - next-window
  - room-on-the-stage
  - stopped-early
  - station-up-high
terms:
  - patched-conics
  - sphere-of-influence
  - characteristic-energy
  - trans-mars-injection
  - capture-burn
  - departure-hyperbola
  - heliocentric-orbit
notes: "Earth→Mars worked end to end: v∞ ≈ 2.94 km/s, TMI from 400 km LEO ≈ 3.6 km/s, transit ≈ 259 days. C3 =
  v∞². These exact numbers are reused in the capstone. Static figures: the patched conic as three pieces, and
  the phase-angle geometry; points to the porkchop plot and the orbit sandbox for the interactive versions."
---

Getting from the launch pad into low Earth orbit costs about 9.4 km/s. Getting from low Earth orbit onto a path to Mars costs about 3.6 km/s more, less than half as much, and it buys a trip of some 600 million kilometers. After that one burn the spacecraft coasts for about 259 days, falling around the Sun on an ellipse that touches the orbit of Mars, and the coast costs nothing.

So the hard part of going to Mars is the timing. The spacecraft has to leave when Mars is in the right place, and that comes around only once every 26 months.

## Where the Sun takes over

A spacecraft on its way to Mars is pulled by the Sun, the Earth and Mars the whole way, and solving that motion exactly takes a computer. But for most of the trip one pull dominates: the Earth's near the Earth, Mars's near Mars, and the Sun's in the long stretch between them. So engineers draw a boundary around each planet, its [[sphere-of-influence]], and inside it they treat the planet as the only body pulling on the spacecraft, outside it only the Sun.

Where should that boundary go? The place you'd probably guess first is where the two pulls are equal. Take a planet of mass $m$ a distance $a$ from a Sun of mass $M$, and put the spacecraft a distance $r$ from the planet, close enough that it's still about $a$ from the Sun. The pulls balance when

$$\frac{GM}{a^2} = \frac{Gm}{r^2} \qquad\Longrightarrow\qquad r = a\sqrt{\frac{m}{M}}$$

For the Earth that's about 259,000 km, and it answers the wrong question.

Think about what the Sun does to a spacecraft near the Earth. It pulls on it hard, but it pulls on the Earth almost exactly as hard and in almost the same direction, so the two fall toward the Sun together, and that shared fall does nothing to the spacecraft's orbit *around the Earth*. What disturbs that orbit is only the difference between the Sun's pull on the spacecraft and its pull on the Earth, the Sun's tidal acceleration. The Sun's pull, $GM/a^2$, changes with distance at the rate

$$\frac{d}{da}\left(\frac{GM}{a^2}\right) = -\frac{2GM}{a^3}$$

so across a distance $r$ it changes by about $2GMr/a^3$. That's along the line to the Sun. Off to the side the two pulls are the same size and differ only in direction, by an angle of about $r/a$, so the difference there is $GMr/a^3$. I'm going to drop the factor of 2 and call the tide $GMr/a^3$, and we'll see that it hardly matters.

So here's a better question: where are the two simplified descriptions equally wrong?

Close to the planet we use the planet as the central body and leave the Sun's tide out. The error we're making is that tide compared with the pull we kept:

$$\frac{GMr/a^3}{Gm/r^2} = \frac{M}{m}\left(\frac{r}{a}\right)^3$$

Near the planet that's tiny, and it grows quickly, as $r^3$, as we move out. Far from the planet we use the Sun as the central body and leave the planet out. Now the error is the planet's pull compared with the Sun's:

$$\frac{Gm/r^2}{GM/a^2} = \frac{m}{M}\left(\frac{a}{r}\right)^2$$

and that one is large near the planet and dies away as $1/r^2$. One error grows with distance and the other shrinks, so somewhere they cross, and that's where we switch.

:::think
Find the distance from the planet where the two errors are equal.

```formula
lhs: r_\text{SOI}
answer: a * (m / M)^(2/5)
vars: [a, m, M]
catch:
  - answer: a * (m / M)^(1/2)
    say: That's where the two pulls are equal. Set the two errors equal instead.
  - answer: a * (M / m)^(2/5)
    say: That's farther from the planet than the Sun is. Check which mass went on top.
  - answer: a * (m / M)^(1/3)
    say: That's where the first error reaches 1. Set it equal to the second one.
  - answer: a * (m / M)^(2/3)
    say: Collect the powers of r again. There are three on one side, and two come over from the other.
```

---

Set them equal,

$$\frac{M}{m}\left(\frac{r}{a}\right)^3 = \frac{m}{M}\left(\frac{a}{r}\right)^2$$

and multiply both sides by $(m/M)(r/a)^2$, which gathers every $r/a$ on the left and every mass ratio on the right: $(r/a)^5 = (m/M)^2$. Take the fifth root and multiply by $a$:

$$r_\text{SOI} \approx a\left(\frac{m}{M}\right)^{2/5}$$
:::

The odd power is the fifth root of a square, and the fifth root is there because the two errors run in opposite directions, one as $r^3$ and the other as $r^{-2}$.

Now put in the Earth, whose mass is $m/M = 3.0\times10^{-6}$ of the Sun's. Raised to the power $2/5$ that's $0.00618$, so

$$r_\text{SOI} \approx 1.496\times10^8\,\text{km} \times 0.00618 \approx 925{,}000\,\text{km}$$

That's a little more than twice the Moon's distance, and more than three times the equal-pull radius we guessed first.

I should admit that the boundary is a convention. We threw away a factor of between 1 and 2 in the tide, depending on direction. Put a 2 back and $(r/a)^5$ changes by a factor of 2, so $r$ changes by $2^{1/5}$, about 15%. That's as far as the choice can move it, and our results hardly depend on exactly where the boundary sits.

```problem
id: soi-radius
level: 1
cases:
  - {planet: Earth, a: 1.496e8, ratio: 3.003e-6}
  - {planet: Venus, a: 1.082e8, ratio: 2.448e-6}
  - {planet: Mars, a: 2.279e8, ratio: 3.227e-7}
  - {planet: Jupiter, a: 7.785e8, ratio: 9.546e-4}
derived:
  rsoi: a * ratio^0.4
  frac: 100 * rsoi / a
prompts:
  - |
    {{planet}} orbits ${{a}}\,\text{km}$ from the Sun, and its mass is ${{ratio}}$ times the Sun's. Estimate the radius of its sphere of influence, in km.
  - |
    In a patched-conic analysis, at what distance from {{planet}} (distance from the Sun ${{a}}\,\text{km}$, mass ratio to the Sun ${{ratio}}$) should the calculation switch from planet-centered to Sun-centered motion? Answer in km.
answer: rsoi
unit: km
hint: The sphere of influence ends at $r_\text{SOI} \approx a\,(m/M)^{2/5}$, where $a$ is the planet's distance from the Sun.
solution: |
  The switch goes where the planet-centered and the Sun-centered descriptions are equally wrong, which is at

  $$r_\text{SOI} \approx a\left(\frac{m}{M}\right)^{2/5} = {{a}} \times ({{ratio}})^{0.4} = {{rsoi:3}}\,\text{km}$$

  That sounds like a long way, but it's only ${{frac:2}}\,\%$ of the planet's distance from the Sun, and that's why the heliocentric leg can be treated as running from the center of one planet to the center of the other.
```

```problem
id: orbit-an-asteroid
level: 2
params:
  D: {range: [2, 16], step: 1}
  rho: {range: [1500, 2700], step: 100}
  aa: {range: [1.4, 3.0], step: 0.1}
derived:
  Rm: 500 * D
  m: 4 / 3 * pi * Rm^3 * rho
  ratio: m / 1.989e30
  soi: aa * 1.496e8 * ratio^0.4
  r: soi / 2
  rm: r * 1000
  gm: 6.674e-11 * m
  T: 2 * pi * sqrt(rm^3 / gm)
  days: T / 86400
  Rk: D / 2
require: r > 1.5 * Rk
prompt: |
  A mission is going to a small asteroid and wants to go into orbit around it. The asteroid is a rough ball about ${{D}}\,\text{km}$ across. From its color people guess that it's made of rock with a density of about ${{rho}}\,\text{kg/m}^3$. It goes around the Sun at ${{aa}}\,\text{AU}$.

  To be safe, the mission's rule is that the orbit may reach out to half the distance at which the Sun takes over, and no farther. How many days does one lap take in the widest circular orbit they're allowed? (The Sun's mass is $1.989\times10^{30}\,\text{kg}$, $G = 6.674\times10^{-11}\,\text{N\,m}^2/\text{kg}^2$ and $1\,\text{AU} = 1.496\times10^8\,\text{km}$.)
answer: days
unit: days
tolerance: 0.04
hints:
  - You need the asteroid's mass first, and you have what it takes to estimate it.
  - The distance at which the Sun takes over is the sphere of influence.
solution: |
  Everything here depends on the asteroid's mass. It's a ball of radius ${{Rm:int}}\,\text{m}$, so

  $$m = \tfrac43\pi \times {{Rm:int}}^3 \times {{rho}} \approx {{m:e3}}\,\text{kg}$$

  which is ${{ratio:e3}}$ of the Sun's. The Sun takes over at the edge of the sphere of influence,

  $$r_\text{SOI} = a\left(\frac mM\right)^{2/5} = {{aa}} \times 1.496\times10^8 \times ({{ratio:e3}})^{0.4} \approx {{soi:4}}\,\text{km}$$

  so the widest orbit allowed has a radius of ${{r:4}}\,\text{km}$. Kepler's third law, with that radius in meters and $Gm = {{gm:4}}\,\text{m}^3/\text{s}^2$, gives

  $$T = 2\pi\sqrt{\frac{r^3}{Gm}} \approx {{T:e3}}\,\text{s} = {{days:3}}\,\text{days}$$

  The radius is measured from the middle of the asteroid, whose surface is at ${{Rk}}\,\text{km}$. For a small spacecraft with big solar panels I'd stay well inside this, because the pressure of sunlight pulls at it too, and our rule doesn't know about that.
```

## Three two-body problems in a row

With the boundaries drawn, the trip to Mars comes apart into three two-body problems, each of a kind we already know how to solve. This is the method of [[patched-conics]], and the figure shows the pieces. First there's a [[departure-hyperbola]] around the Earth, from the burn in the parking orbit out to the edge of the sphere of influence. Then a [[heliocentric-orbit]], an ellipse around the Sun, from the Earth's orbit out to that of Mars. Last comes a hyperbola around Mars, which ends in a [[capture-burn]] into orbit or in a landing.

::figure[A trip to Mars as three conics. Each planet's sphere of influence, magnified on the right, holds a hyperbola around that planet; between them the spacecraft is on an ellipse around the Sun, and at the joins its velocity relative to the planet is $\mathbf v_\infty$.]{src="figures/interplanetary-patched-conics.svg" alt="A trip to Mars built from three pieces. In the middle, seen from the Sun, the spacecraft follows half of a transfer ellipse from the Earth's orbit out to the orbit of Mars. Each end is magnified in a circle that stands for the planet's sphere of influence. At the Earth, a burn in a low parking orbit puts the spacecraft on a departure hyperbola that leaves the sphere of influence with the excess speed v-infinity along the Earth's direction of motion. At Mars, the spacecraft enters the sphere of influence on an arrival hyperbola, and a capture burn at its closest point puts it into orbit around Mars."}

At each join the two pieces have to agree, and what they share is the [[hyperbolic-excess-velocity]] $v_\infty$ from [vis-viva](lesson:vis-viva). On the hyperbola it's the speed the spacecraft has left once it's far from the planet, which here means at the edge of the sphere of influence. Seen from the Sun, the spacecraft's velocity is the planet's with $\mathbf v_\infty$ added on, so on the ellipse $\mathbf v_\infty$ is the difference between two heliocentric velocities:

$$\mathbf v_\infty = \mathbf v_\text{spacecraft} - \mathbf v_\text{planet}$$

:::think
The sphere of influence is nearly two million kilometers across, and yet when we work out the heliocentric ellipse we'll start it at the Earth's center, exactly 1 AU from the Sun. Why isn't that a large error?

---

Because on the Sun's scale the whole sphere of influence is a point. Its radius of 925,000 km is only 0.6% of the 150 million km to the Sun, and the spacecraft is inside it for only a few days. In those days the Earth moves millions of kilometers along its orbit, but the spacecraft moves with it, since it started out with the Earth's velocity and $\mathbf v_\infty$ is a small addition on top. Patched conics usually gets $\Delta v$ right to within a few percent, and navigation teams then refine the trajectory by integrating all the forces numerically.
:::

## The heliocentric leg

To start with I'll assume that the Earth and Mars move on circular orbits in the same plane, at $1.000$ and $1.524\,\text{AU}$ from the Sun. Neither is quite true, and we'll come back to that at the end. Between two circular orbits the cheapest route with two burns is the [Hohmann transfer](lesson:orbital-maneuvers), an ellipse whose perihelion is on the Earth's orbit and whose aphelion is on that of Mars: the same [[hohmann-transfer|transfer]] that lifts a satellite to geostationary orbit, with the Sun at the focus.

Every speed on that ellipse comes from the [[vis-viva-equation|vis-viva equation]],

$$v^2 = \mu\left(\frac{2}{r} - \frac{1}{a}\right)$$

with the Sun's gravitational parameter, $\mu_\odot = 1.327\times10^{11}\,\text{km}^3/\text{s}^2$, in place of the Earth's. On a circle $r = a$ and it gives the circular speed $\sqrt{\mu/r}$, which is how we'll get the speeds of the planets themselves.

:::example[Earth to Mars, seen from the Sun]
We want the spacecraft's $v_\infty$ when it leaves the Earth and when it reaches Mars, and how long it spends in transit. Take $r_E = 1.496\times10^8\,\text{km}$ and $r_M = 1.5237\,\text{AU} = 2.2795\times10^8\,\text{km}$.

---

We need the planets' speeds and the spacecraft's, and vis-viva gives them all once we know how big the ellipse is.

So first the ellipse. It reaches from the Earth's orbit on one side of the Sun to the orbit of Mars on the other, so its long axis is $r_E + r_M$ and its semi-major axis is half of that: $a_t = (r_E + r_M)/2 = 1.888\times10^8\,\text{km}$, or 1.262 AU.

Now the Earth end, where the spacecraft is at perihelion. The Earth itself goes around at its circular speed, $\sqrt{\mu_\odot/r_E} = 29.78\,\text{km/s}$. The transfer ellipse, at the same radius, needs

$$v_p = \sqrt{\mu_\odot\left(\frac{2}{r_E} - \frac{1}{a_t}\right)} = 32.73\,\text{km/s}$$

That's faster than the Earth, as it has to be, since the ellipse swings out wider than the Earth's circle. At perihelion the velocity is at right angles to the radius, and so is the Earth's on its circle, so the two point the same way and we can subtract the speeds. The two are close, so keep one more digit of each for the subtraction: $v_\infty = 32.728 - 29.783 = 2.945\,\text{km/s}$, which I'll quote as 2.94 from here on, since before rounding it's 2.9447.

At the Mars end the spacecraft arrives at aphelion with $v_a = \sqrt{\mu_\odot(2/r_M - 1/a_t)} = 21.48\,\text{km/s}$. Mars goes around at $\sqrt{\mu_\odot/r_M} = 24.13\,\text{km/s}$. The two velocities again point the same way, and this time the spacecraft is the slower one: $v_\infty = 24.13 - 21.48 = 2.65\,\text{km/s}$.

Last, the time. The trip runs from perihelion to aphelion, which is half of one orbit, so it takes half the period. [[keplers-third-law|Kepler's third law]] gives the period as $2\pi\sqrt{a^3/\mu}$, and half of that is

$$t = \pi\sqrt{\frac{a_t^3}{\mu_\odot}} = 2.237\times10^7\,\text{s} = 259\,\text{days}$$

So at the end it's Mars that does the catching up. The spacecraft drifts out to the orbit of Mars more slowly than the planet moves along it, and Mars comes up on it from behind.
:::

Going inward, to Venus, is the same construction turned around. Now the spacecraft has to fall toward the Sun, so it leaves the Earth going *slower* than the Earth, and its $v_\infty$ points backward, against the Earth's motion. It comes to 2.50 km/s, and the trip takes 146 days, shorter because the ellipse is smaller.

```problem
id: hohmann-vinf
level: 2
cases:
  - {planet: Venus, a2: 0.7233}
  - {planet: Mars, a2: 1.5237}
  - {planet: Jupiter, a2: 5.2029}
  - {planet: Saturn, a2: 9.537}
derived:
  r1: 1.496e8
  r2: a2 * r1
  at: (r1 + r2) / 2
  vE: sqrt(1.327e11 / r1)
  vp: sqrt(1.327e11 * (2 / r1 - 1 / at))
  vinf: abs(vp - vE)
prompts:
  - |
    A spacecraft leaves the Earth (circular orbit, $1\,\text{AU} = 1.496\times10^8\,\text{km}$) on a Hohmann transfer to {{planet}} (circular orbit at ${{a2}}\,\text{AU}$). What is its hyperbolic excess speed $v_\infty$ relative to the Earth, in km/s? Take $\mu_\odot = 1.327\times10^{11}\,\text{km}^3/\text{s}^2$.
  - |
    What $v_\infty$, in km/s, must a launch give a spacecraft for a Hohmann transfer from the Earth's orbit (1 AU) to that of {{planet}} (${{a2}}$ AU)? Treat both orbits as circular and coplanar; $\mu_\odot = 1.327\times10^{11}\,\text{km}^3/\text{s}^2$, $1\,\text{AU} = 1.496\times10^8\,\text{km}$.
answer: vinf
unit: km/s
hints:
  - The transfer ellipse touches both orbits, so its semi-major axis is the average of the two radii, $a_t = (r_1 + r_2)/2$.
  - $v_\infty$ is the difference between the transfer speed at the Earth's orbit, from vis-viva, and the Earth's own circular speed.
solution: |
  First the transfer ellipse. It touches the Earth's orbit at one end and that of {{planet}} at the other, so its semi-major axis is the average of the two radii, $a_t = (1 + {{a2}})/2\,\text{AU}$, or ${{at:4}}\,\text{km}$.

  Next, how fast the Earth itself is moving, which is the circular speed at 1 AU: $v_E = \sqrt{\mu_\odot/r_1} = {{vE:5}}\,\text{km/s}$.

  Then the speed the transfer ellipse needs at 1 AU, from vis-viva:

  $$v = \sqrt{\mu_\odot\left(\frac{2}{r_1} - \frac{1}{a_t}\right)} = {{vp:5}}\,\text{km/s}$$

  At 1 AU the ellipse is at one of its ends, where its velocity is at right angles to the radius, just like the Earth's. So the two velocities lie along the same line, and $v_\infty$ is the difference of the speeds:

  $$v_\infty = |{{vp:5}} - {{vE:5}}| = {{vinf:4}}\,\text{km/s}$$

  For an outer planet the spacecraft leaves faster than the Earth, and for Venus slower; the absolute value takes care of the sign.
```

## Leaving the Earth: the departure burn

So the spacecraft has to leave the Earth's sphere of influence with 2.94 km/s to spare. You might expect that to be the size of the burn, and it isn't. The spacecraft starts in a parking orbit 400 km up, already moving at 7.67 km/s, and it needs a hyperbola that comes out at 2.94 km/s.

The energy connects the speed at the burn with the speed far away. Once the engine is off, the energy per kilogram, $v^2/2 - \mu/r$, stays the same all along the hyperbola (this is vis-viva with $a < 0$). Just after the burn the spacecraft is at radius $r$ with speed $v_p$; far away the potential term has gone to zero and only $v_\infty^2/2$ is left.

:::think
How big is the burn that takes a spacecraft from a circular parking orbit of radius $r$ to a hyperbola with the excess speed $v_\infty$?

```formula
lhs: \Delta v
answer: sqrt(vinf^2 + 2 * mu / r) - sqrt(mu / r)
vars: [vinf, mu, r]
symbols: {vinf: v_\infty, mu: \mu}
catch:
  - answer: sqrt(vinf^2 + 2 * mu / r)
    say: That's the speed it needs just after the burn. It wasn't standing still before.
  - answer: vinf + sqrt(2 * mu / r) - sqrt(mu / r)
    say: Energies add, and speeds don't. Write the energy down at both ends first.
  - answer: sqrt(vinf^2 + mu / r) - sqrt(mu / r)
    say: Nearly. Multiply every term of the energy equation by 2.
```

---

Set the two energies equal, multiply by 2 and take the square root:

$$\frac{v_p^2}{2} - \frac{\mu}{r} = \frac{v_\infty^2}{2} \quad\Longrightarrow\quad v_p = \sqrt{v_\infty^2 + \frac{2\mu}{r}}$$

That's the speed it needs, and it already has the speed of the parking orbit, $\sqrt{\mu/r}$. The burn is the difference:

$$\Delta v = \sqrt{v_\infty^2 + \frac{2\mu}{r}} - \sqrt{\frac{\mu}{r}}$$
:::

Launch-vehicle engineers call $v_\infty^2$ (twice the energy per kilogram that the spacecraft leaves with) $C_3$, the [[characteristic-energy]], and quote a launch vehicle's payload as a function of it. For the Hohmann trip to Mars, $C_3 = v_\infty^2 \approx 8.67\,\text{km}^2/\text{s}^2$, using the unrounded $v_\infty$ of 2.945 km/s.

:::think
At $r = 6{,}378 + 400 = 6{,}778\,\text{km}$, with $\mu = 398{,}600\,\text{km}^3/\text{s}^2$ for the Earth, work out the [[trans-mars-injection]] burn $\Delta v = v_p - v_\text{circ}$. Then compare it with a naive plan: first burn up to escape speed, coast out of the Earth's gravity well, and only then add the 2.94 km/s. Which plan is cheaper, and by how much?

---

Just after the burn the spacecraft needs

$$\begin{aligned} v_p &= \sqrt{2.945^2 + \frac{2 \times 398{,}600}{6{,}778}} \\ &= \sqrt{8.67 + 117.62} = 11.24\,\text{km/s} \end{aligned}$$

and it already has the circular speed, so the burn is

$$\Delta v = 11.24 - 7.67 = 3.57 \approx 3.6\,\text{km/s}$$

For the naive plan we need the escape speed here, $\sqrt{2\mu/r} = \sqrt{117.62} = 10.85\,\text{km/s}$. Reaching it costs $10.85 - 7.67$, and then the whole 2.94 goes on top, far from the Earth, so the plan costs $(10.85 - 7.67) + 2.94 = 6.12\,\text{km/s}$. The single burn deep in the well saves about 2.5 km/s.
:::

That's a big saving for the same result, and it's the [[oberth-effect|Oberth effect]], which we met alongside [plane changes](lesson:oberth-plane-changes). A burn $\Delta v$ along the motion adds about $v\,\Delta v$ of energy per kilogram, so each meter per second is worth most where the spacecraft is already fast. In the parking orbit it's doing 7.67 km/s, while the naive plan spends its last 2.94 km/s far out, where the spacecraft has coasted up out of the well and is barely moving.

The energy equation shows it another way. Written as $v_p^2 = v_\infty^2 + v_\text{esc}^2$, with $v_\text{esc} = \sqrt{2\mu/r}$, it says that the excess speed and the escape speed add in quadrature, like the two legs of a right triangle and its hypotenuse. A short leg of 2.94 km/s set against a long one of 10.85 km/s lengthens the hypotenuse by only 0.39 km/s, so one burn of 3.57 km/s deep in the well does what escaping first and adding $v_\infty$ afterward would do for 6.12.

:::key[Departure and capture burns]
$$\begin{gathered} \Delta v_\text{depart} = \sqrt{v_\infty^2 + \frac{2\mu}{r_p}} - v_\text{parking} \\ C_3 = v_\infty^2 \end{gathered}$$

For the Earth–Mars Hohmann transfer from a 400 km parking orbit: $v_\infty = 2.94\,\text{km/s}$, $C_3 = 8.7\,\text{km}^2/\text{s}^2$, and the trans-Mars injection burn is $\approx 3.6\,\text{km/s}$.
:::

Arrival is the same formula run backward. The spacecraft falls into the sphere of influence of Mars with $v_\infty = 2.65\,\text{km/s}$ and brakes at the bottom of its hyperbola, where it's fastest and a burn does the most good. Mars has $\mu = 4.283\times10^4\,\text{km}^3/\text{s}^2$ and a radius of 3,390 km, so braking 400 km up, at $r = 3{,}790\,\text{km}$, into a circular orbit costs $\sqrt{2.65^2 + 2\mu/r} - \sqrt{\mu/r} = 5.44 - 3.36 = 2.08\,\text{km/s}$. Capture into a long ellipse costs under 1 km/s (just barely bound, it would be $5.44 - \sqrt{2\mu/r} = 0.69\,\text{km/s}$), which is why orbiters are captured into loose orbits and then lower them by dipping into the atmosphere again and again (aerobraking). Many landers don't stop in orbit at all but go from the arrival hyperbola straight into the atmosphere, which is the subject of [the Mars mission capstone](lesson:mars-mission).

```problem
id: departure-burn
level: 1
quick: true
params:
  C3: {range: [8, 20], step: 0.5}
  z: {range: [200, 600], step: 50}
derived:
  vinf: sqrt(C3)
  r: 6378 + z
  vc: sqrt(398600 / r)
  vp: sqrt(C3 + 2 * 398600 / r)
  dv: vp - vc
prompts:
  - |
    A mission needs a launch energy $C_3 = {{C3}}\,\text{km}^2/\text{s}^2$. The upper stage starts from a circular parking orbit at ${{z}}\,\text{km}$ ($R = 6{,}378\,\text{km}$, $\mu = 398{,}600\,\text{km}^3/\text{s}^2$). How large is the departure burn, in km/s?
  - |
    From a ${{z}}\,\text{km}$ circular parking orbit, how much $\Delta v$ must a departure stage provide to reach $C_3 = {{C3}}\,\text{km}^2/\text{s}^2$? Use $R = 6{,}378\,\text{km}$ and $\mu = 398{,}600\,\text{km}^3/\text{s}^2$.
answer: dv
unit: km/s
hint: $C_3$ is just $v_\infty^2$, and at the burn the speed has to be $v_p = \sqrt{v_\infty^2 + 2\mu/r}$.
solution: |
  Start with what the stage already has. At $r = 6{,}378 + {{z}} = {{r}}\,\text{km}$ the speed in the parking orbit is $\sqrt{\mu/r} = {{vc:4}}\,\text{km/s}$.

  Now what it needs. $C_3$ is $v_\infty^2$, and energy conservation along the hyperbola says that just after the burn the speed has to be

  $$\begin{aligned} v_p &= \sqrt{C_3 + \frac{2\mu}{r}} = \sqrt{ {{C3}} + \frac{2 \times 398{,}600}{ {{r}} } } \\ &= {{vp:5}}\,\text{km/s} \end{aligned}$$

  The burn makes up the difference, $\Delta v = {{vp:5}} - {{vc:4}} \approx {{dv:3}}\,\text{km/s}$, and sends the spacecraft off with $v_\infty = {{vinf:3}}\,\text{km/s}$.
```

```problem
id: room-on-the-stage
level: 2
params:
  C3: {range: [9, 25], step: 0.5}
  mp: {range: [8, 15], step: 0.5}
  ms: {range: [2.1, 2.5], step: 0.1}
  q: {choice: [0.8, 0.86, 0.92, 1.08, 1.14, 1.2]}
derived:
  r: 6578
  vc: sqrt(398600 / r)
  vp: sqrt(C3 + 2 * 398600 / r)
  dv: vp - vc
  R: exp(dv / 4.4)
  mf: mp / (R - 1)
  top: mf - ms
  sc: round(top * q, 1)
  room: top - sc
prompt: |
  An upper stage is waiting in a circular parking orbit at 200 km with a probe on its nose. It has ${{mp}}\,\text{t}$ of propellant left, and it weighs ${{ms}}\,\text{t}$ empty. Its engine gives $100\,\text{kN}$ with an exhaust velocity of $4.4\,\text{km/s}$. The probe's trajectory asks for $C_3 = {{C3}}\,\text{km}^2/\text{s}^2$.

  The probe weighs ${{sc:.1f}}\,\text{t}$ at the moment, and its builders would like to know whether they have room to add anything. How much heavier could it be, in metric tons? Make it negative if it's too heavy already. ($R = 6{,}378\,\text{km}$, $\mu = 398{,}600\,\text{km}^3/\text{s}^2$. Treat the burn as a single kick.)
answer: room
unit: t
abs: 0.12
hints:
  - The trajectory is stated as an energy and the stage as kilograms. What do they both turn into?
  - Find the burn from $C_3$, and then the mass that the stage can still have when its propellant is gone.
solution: |
  The trajectory comes as an energy and the stage as kilograms, and they meet in a $\Delta v$. In the parking orbit, at $r = 6{,}578\,\text{km}$, the stage is moving at ${{vc:.3f}}\,\text{km/s}$, and it needs

  $$v_p = \sqrt{C_3 + \frac{2\mu}{r}} = \sqrt{ {{C3}} + \frac{2 \times 398{,}600}{6{,}578} } \approx {{vp:.3f}}\,\text{km/s}$$

  so the burn is ${{dv:.3f}}\,\text{km/s}$. By [the rocket equation](lesson:rocket-equation) that takes a mass ratio of

  $$e^{ {{dv:.3f}}/4.4 } \approx {{R:.3f}}$$

  The propellant is ${{mp}}\,\text{t}$, so what's left at the end may weigh ${{mp}}/({{R:.3f}} - 1) \approx {{mf:.2f}}\,\text{t}$. The empty stage is ${{ms}}\,\text{t}$ of that, which leaves ${{top:.2f}}\,\text{t}$ for the probe. It weighs ${{sc:.1f}}$ now, so there's room for ${{room:.2f}}\,\text{t}$, and if that's negative, it's that much too heavy.

  The thrust didn't matter here. A real planner would also hold back some propellant for a stage that performs a little worse than promised.
```

```problem
id: stopped-early
level: 3
params:
  C3: {range: [8, 16], step: 0.5}
  z: {range: [180, 500], step: 20}
  s: {range: [4, 14], step: 1}
  b: {range: [15, 40], step: 1}
derived:
  r: 6378 + z
  vinf: sqrt(C3)
  vp: sqrt(C3 + 2 * 398600 / r)
  g: vp / vinf
  loss: s * g
  tol: b / g
prompt: |
  A probe has just left for Mars, and the stage that sent it cut off a little early. We'd like to know what a small error in the departure burn does to the speed that's left once the probe has climbed away from the Earth.
steps:
  - ask: |
      Let the speed just after the burn be $v_p$ and the excess speed $v_\infty$. If $v_p$ comes out short by a small amount, by how many times that amount is $v_\infty$ short?
    lhs: \frac{\delta v_\infty}{\delta v_p}
    answer: vp / vinf
    vars: {vp: [10.8, 13], vinf: [2, 6]}
    symbols: {vp: v_p, vinf: v_\infty}
    catch:
      - {answer: vinf / vp, say: "Turn it over. Differentiate the energy equation and see which speed multiplies which change."}
      - {answer: "vp / vp", say: "The energies differ by a constant, and the speeds don't. Differentiate the energy equation."}
    hints:
      - The probe burned at a fixed height, so in $v_p^2 - 2\mu/r = v_\infty^2$ only the two speeds change.
    solution: |
      The burn happens at one height, so $2\mu/r$ is fixed in $v_\infty^2 = v_p^2 - 2\mu/r$. A small change on each side ([as in approximations](lesson:approximations)) gives

      $$2v_\infty\,\delta v_\infty = 2v_p\,\delta v_p \quad\Longrightarrow\quad \frac{\delta v_\infty}{\delta v_p} = \frac{v_p}{v_\infty}$$

      It's the Oberth effect again. Every meter per second at the bottom of the well is worth several at the top, and so is every one that's missing.
  - ask: |
      The probe was supposed to leave a ${{z}}\,\text{km}$ parking orbit with $C_3 = {{C3}}\,\text{km}^2/\text{s}^2$, and the burn came out ${{s}}\,\text{m/s}$ short. How much is missing from $v_\infty$? ($R = 6{,}378\,\text{km}$, $\mu = 398{,}600\,\text{km}^3/\text{s}^2$.)
    answer: loss
    unit: m/s
    tolerance: 0.035
    solution: |
      The two speeds are $v_\infty = \sqrt{ {{C3}} } \approx {{vinf:4}}\,\text{km/s}$ and

      $$v_p = \sqrt{ {{C3}} + \frac{2 \times 398{,}600}{ {{r}} } } \approx {{vp:4}}\,\text{km/s}$$

      so the error grows by a factor of ${{vp:4}}/{{vinf:4}} \approx {{g:3}}$, to ${{loss:3}}\,\text{m/s}$.
  - ask: |
      The next probe leaves the same parking orbit with the same $C_3$, and you're writing the requirement on its stage. The probe can correct its speed once it's far from the Earth, and it has ${{b}}\,\text{m/s}$ of its own set aside for that. How far off may the stage's burn be, at most?
    answer: tol
    unit: m/s
    tolerance: 0.03
    solution: |
      It's the same factor, used backward:

      $$\frac{ {{b}} }{ {{g:3}} } \approx {{tol:3}}\,\text{m/s}$$

      The whole burn is about three and a half kilometers per second, so that's one part in several hundred. If a probe can turn its own thrusters on within minutes of the cutoff, while it's still low and fast, it saves most of this. Usually nobody knows the error well enough by then.
```

```problem
id: station-up-high
type: self
level: 3
prompt: |
  A colleague is planning a filling station for ships to Mars and wants it in a circular orbit $100{,}000\,\text{km}$ from the Earth's center. "The Earth hardly pulls on you up there," they write. "From the station it takes only $2.1\,\text{km/s}$ to leave for Mars, and from low orbit it takes $3.6$. So every ship should go up to the station first, fill up, and leave from there."

  Write your reply. Check the $2.1$, work out what a ship starting from a 400 km orbit spends altogether by going through the station, and say what you'd tell them. ($v_\infty = 2.94\,\text{km/s}$, $\mu = 398{,}600\,\text{km}^3/\text{s}^2$, $R = 6{,}378\,\text{km}$.)
rubric:
  - The $2.1\,\text{km/s}$ is right
  - Getting from the 400 km orbit up to the station costs about $4.1\,\text{km/s}$ (a Hohmann transfer), so the whole way costs about $6.2$ against $3.6$
  - Gives the reason. The ship pays to stop at the top of the well, and loses the benefit of burning where it's fast
  - Recommends filling up in low orbit, or says under what condition the high station could still make sense
solution: |
  "Your $2.1$ is right. At $100{,}000\,\text{km}$ the station goes around at $1.996\,\text{km/s}$, and a ship needs $\sqrt{2.94^2 + 2 \times 398{,}600/100{,}000} \approx 4.08\,\text{km/s}$ to leave with enough to spare, so the burn is about $2.08\,\text{km/s}$.

  "But the ship has to get to you first. From 400 km up to your station is a Hohmann transfer, with burns of $2.83$ and $1.29\,\text{km/s}$, or $4.1$ in all. Then comes the $2.1$, and that makes $6.2\,\text{km/s}$. A ship that burns once, in low orbit, needs $3.6$.

  "The second of those three burns is the worst of it. It's spent on settling into the station's orbit, and the ship has to pay to leave again. And the last burn is made where the ship is slow, so each meter per second adds little energy. Low down it's doing $7.7\,\text{km/s}$ and the same meter per second is worth about three times as much.

  "So I'd put the station in low orbit. A high one could make sense for a ship too heavy to push out of low orbit with one tankful, or if the propellant came from the Moon, but then we'd have to count what it costs to bring the propellant there."
```

```problem
id: oberth-saving
level: 3
params:
  vinf: {range: [2, 7], step: 0.25}
  z: {range: [200, 800], step: 100}
derived:
  r: 6378 + z
  vc: sqrt(398600 / r)
  vesc: sqrt(2 * 398600 / r)
  direct: sqrt(vinf^2 + vesc^2) - vc
  naive: (vesc - vc) + vinf
  saving: naive - direct
prompt: |
  A probe in a ${{z}}\,\text{km}$ circular orbit must leave the Earth with $v_\infty = {{vinf}}\,\text{km/s}$. Plan A burns once in the parking orbit. Plan B first burns to escape speed, coasts out of the Earth's gravity well, and then burns ${{vinf}}\,\text{km/s}$ far from the Earth. How many km/s does plan A save? ($R = 6{,}378\,\text{km}$, $\mu = 398{,}600\,\text{km}^3/\text{s}^2$.)
answer: saving
unit: km/s
hints:
  - Plan A costs $\sqrt{v_\infty^2 + v_\text{esc}^2} - v_\text{circ}$.
  - Plan B costs $(v_\text{esc} - v_\text{circ}) + v_\infty$.
solution: |
  Both plans start from the same orbit. At $r = {{r}}\,\text{km}$ the parking orbit's speed is $v_\text{circ} = {{vc:5}}\,\text{km/s}$, and the escape speed is $\sqrt2$ times that, $v_\text{esc} \approx {{vesc:5}}\,\text{km/s}$.

  Plan A needs a speed after the burn whose square is $v_\infty^2 + v_\text{esc}^2$, and the burn supplies whatever that is beyond the circular speed: $\sqrt{ {{vinf}}^2 + {{vesc:5}}^2 } - {{vc:5}} \approx {{direct:4}}\,\text{km/s}$.

  Plan B pays for escape first and then for the whole of $v_\infty$ on top: $({{vesc:5}} - {{vc:5}}) + {{vinf}} \approx {{naive:4}}\,\text{km/s}$.

  So plan A saves ${{saving:3}}\,\text{km/s}$. That's the Oberth effect: speed added deep in the well, where the spacecraft is already moving fast, buys more energy for each meter per second.
```

```problem
id: finish-the-arrival
level: 2
cases:
  - {planet: Mars, mu: 42830, R: 3390, r2: 2.2795e8}
  - {planet: Venus, mu: 324860, R: 6052, r2: 1.082e8}
params:
  z: {range: [250, 500], step: 25}
  A: {range: [20000, 60000], step: 5000}
derived:
  mus: 1.327e11
  r1: 1.496e8
  at: (r1 + r2) / 2
  vs: sqrt(mus * (2 / r2 - 1 / at))
  vp: sqrt(mus / r2)
  vinf: abs(vs - vp)
  r: R + z
  ra: R + A
  a: (r + ra) / 2
  vh: sqrt(vinf^2 + 2 * mu / r)
  ve: sqrt(mu * (2 / r - 1 / a))
  dv: vh - ve
  vc: sqrt(mu / r)
  dvc: vh - vc
prompt: |
  This one is half done, and you finish it.

  An orbiter is on its way to {{planet}} along a Hohmann transfer. It's going to brake at the lowest point of its arrival, ${{z}}\,\text{km}$ up, just enough to be left on a long ellipse that climbs to ${{A}}\,\text{km}$ above the surface. How big is the burn?

  **First,** the ellipse around the Sun. It reaches from $1.496\times10^8\,\text{km}$ to ${{r2:e4}}\,\text{km}$, and at the {{planet}} end vis-viva gives a speed of ${{vs:.3f}}\,\text{km/s}$, seen from the Sun.

  **Second,** {{planet}} itself goes around the Sun at ${{vp:.3f}}\,\text{km/s}$, in the same direction.

  **Third,** from here on only {{planet}} pulls. Its radius is ${{R}}\,\text{km}$ and its $\mu$ is ${{mu}}\,\text{km}^3/\text{s}^2$. Take it from there.
answer: dv
unit: km/s
tolerance: 0.025
hints:
  - How fast is the orbiter moving as {{planet}} sees it, while it's still far away?
  - At the low point you need two speeds, the one it arrives with and the one the ellipse has there. The ellipse's semi-major axis comes from its two ends, measured from the planet's center.
solution: |
  Seen from {{planet}}, the orbiter comes in with the difference of the two speeds, $v_\infty = |{{vs:.3f}} - {{vp:.3f}}| \approx {{vinf:.3f}}\,\text{km/s}$.

  It falls to $r = {{R}} + {{z}} = {{r}}\,\text{km}$, and energy conservation says how fast it's going there:

  $$v = \sqrt{v_\infty^2 + \frac{2\mu}{r}} = \sqrt{ {{vinf:.3f}}^2 + \frac{2 \times {{mu}} }{ {{r}} } } \approx {{vh:.3f}}\,\text{km/s}$$

  The ellipse we want runs from ${{r}}$ to ${{R}} + {{A}} = {{ra}}\,\text{km}$, so $a = {{a}}\,\text{km}$, and at its low point the speed is

  $$\sqrt{\mu\left(\frac2r - \frac1a\right)} \approx {{ve:.3f}}\,\text{km/s}$$

  The burn takes off the difference, ${{dv:.3f}}\,\text{km/s}$. Going straight into a circle at the same height would have taken ${{dvc:.2f}}\,\text{km/s}$, and that's why orbiters arrive on long ellipses.
```

```problem
id: mars-capture
level: 2
params:
  vinf: {range: [2.0, 4.0], step: 0.1}
  z: {range: [200, 1000], step: 100}
derived:
  r: 3390 + z
  vh: sqrt(vinf^2 + 2 * 42830 / r)
  vc: sqrt(42830 / r)
  dv: vh - vc
prompt: |
  A spacecraft arrives at Mars with $v_\infty = {{vinf}}\,\text{km/s}$ and aims the periapsis of its hyperbola at ${{z}}\,\text{km}$ altitude. What braking burn there puts it into a circular orbit at that altitude? For Mars, $R = 3{,}390\,\text{km}$ and $\mu = 42{,}830\,\text{km}^3/\text{s}^2$.
answer: dv
unit: km/s
hint: Find the speed on the hyperbola at periapsis from conservation of energy, then subtract the circular speed at the same radius.
solution: |
  The spacecraft is fastest at the bottom of its hyperbola, and that's where it brakes. At $r = 3{,}390 + {{z}} = {{r}}\,\text{km}$, conservation of energy gives the speed it arrives with,

  $$v_\text{hyp} = \sqrt{v_\infty^2 + \frac{2\mu}{r}} = \sqrt{ {{vinf}}^2 + \frac{2 \times 42{,}830}{ {{r}} } } = {{vh:4}}\,\text{km/s}$$

  and a circular orbit at the same radius needs only the circular speed, so the burn has to take off the difference:

  $$\begin{aligned} v_\text{circ} &= \sqrt{\mu/r} = {{vc:4}}\,\text{km/s} \\ \Delta v &= v_\text{hyp} - v_\text{circ} \approx {{dv:3}}\,\text{km/s} \end{aligned}$$

  Capture into a long ellipse, with a periapsis speed somewhere between $v_\text{circ}$ and $v_\text{hyp}$, would cost much less.
```

## When to go

The spacecraft takes 259 days to get out to the orbit of Mars, and Mars has to be at the meeting point when it gets there. So where does Mars have to be on the day we launch?

Kepler's third law makes a period grow as $a^{3/2}$, so scaled to the Earth's 365.26 days at 1 AU it reads $T = 365.26\,a^{3/2}$ days, with $a$ in AU. For Mars that's $365.26 \times 1.524^{3/2} = 687$ days, so in the 259 days of the trip Mars moves $360° \times 259/687 = 135.7°$ along its orbit, while the spacecraft sweeps 180°, from one end of its ellipse to the other. The two have to arrive at the same point, so at launch Mars must already be ahead of the Earth by the difference:

$$\varphi = 180° - 135.7° = 44.3°$$

That's the phase angle, and the figure draws it.

::figure[The Hohmann geometry for Mars. The spacecraft sweeps 180° while Mars moves 136°, so Mars must lead the Earth by 44° on the day of launch.]{src="figures/interplanetary-phase-angle.svg" alt="The geometry of a Hohmann launch to Mars, seen from above the Sun. At launch the Earth is at the start of a half-ellipse that reaches the orbit of Mars on the far side of the Sun, 180 degrees around. The flight takes 259 days, in which Mars moves 136 degrees along its orbit, so at launch Mars must already be 44 degrees ahead of the Earth. By the time the spacecraft arrives, the Earth has moved about 255 degrees around its own orbit."}

How often does Mars lead the Earth by 44°? The Earth goes around faster and keeps gaining on Mars, and the same geometry comes back each time it has gained one full lap. That interval is the [[synodic-period]], which we met in [rendezvous](lesson:rendezvous).

:::think
Find it from the two years, $T_E$ for the Earth and $T_M$ for Mars.

```formula
lhs: T_\text{syn}
answer: 1 / (1 / TE - 1 / TM)
vars: [TE, TM]
symbols: {TE: T_E, TM: T_M}
catch:
  - answer: TM - TE
    say: That's how much longer one year is than the other. How far does the Earth gain in a day?
  - answer: 1 / (1 / TE + 1 / TM)
    say: That would be right if they went around in opposite directions.
  - answer: 1 / TE - 1 / TM
    say: That's the rate, in laps per day. How long does a whole lap take at that rate?
```

---

The Earth's angle around the Sun grows at $2\pi/T_E$ and that of Mars at $2\pi/T_M$, so the angle between them changes at the difference, and the geometry repeats when that difference has added up to a full turn: $(2\pi/T_E - 2\pi/T_M)\,T_\text{syn} = 2\pi$. Divide through by $2\pi\,T_\text{syn}$:

$$\begin{aligned} \frac{1}{T_\text{syn}} &= \frac{1}{T_E} - \frac{1}{T_M} = \frac{1}{365.26\,\text{d}} - \frac{1}{687.0\,\text{d}} \\ \Longrightarrow\quad T_\text{syn} &= 780\,\text{days} \end{aligned}$$

That's 25.6 months.
:::

So here's the **26-month** interval between Mars missions from the beginning of this lesson. (In degrees, the Earth gains $360/365.26 - 360/687.0 = 0.986 - 0.524 = 0.46°$ a day.) A mission that misses its window waits more than two years for the next one.

Coming home is harder to arrange. The trip back is the same ellipse flown inward, and it takes another 259 days.

:::think
How long does a crew have to wait at Mars before they can start back? Find out where the Earth has to be when they leave Mars, and where it is when they arrive. In 259 days the Earth covers $360° \times 259/365.26 = 255°$.

---

On the way back the Earth plays the part Mars played: while the spacecraft sweeps 180° in 259 days, the Earth covers 255°. So when the spacecraft leaves Mars, the Earth has to be $255° - 180° = 75°$ *behind* Mars. But on the way out the Earth did those same 255° against the spacecraft's 180°, so when the spacecraft arrived the Earth was about 75° *ahead*. Getting from 75° ahead to 75° behind means gaining $360° - 150° = 210°$ at 0.46° a day, or, before rounding, 209.7° at 0.4616° a day. That's about 454 days waiting at Mars.
:::

So the round trip takes $259 + 454 + 259 = 972$ days, roughly 2.7 years. It's the [[conjunction-class-mission|conjunction-class mission]] that the capstone plans.

:::warning[Real windows are not identical]
The orbit of Mars has $e = 0.093$ and is inclined 1.85° to the Earth's, so the cost differs from one window to the next. The minimum C3 runs from about 8 km²/s² in the best years to well above 10 in the worst, on a cycle of about 15 to 17 years. Real mission design replaces the Hohmann ellipse with [Lambert's problem](lesson:lamberts-porkchop), solved for every pair of departure and arrival dates.
:::

You can choose the departure day and $v_\infty$ and fly the transfer yourself in [the orbit sandbox](lesson:lab-orbit-sandbox).

```problem
id: synodic-period
level: 1
quick: true
cases:
  - {planet: Mars, T2: 687.0}
  - {planet: Venus, T2: 224.7}
  - {planet: Jupiter, T2: 4332.6}
  - {planet: Saturn, T2: 10759}
derived:
  syn: 1 / abs(1 / 365.26 - 1 / T2)
  months: syn / 30.44
prompts:
  - |
    {{planet}} orbits the Sun in ${{T2}}$ days and the Earth in $365.26$ days. How often, in days, do launch windows from the Earth to {{planet}} recur?
  - |
    What is the synodic period of {{planet}} (orbital period ${{T2}}\,\text{days}$) as seen from the Earth (365.26 days)? Answer in days.
answer: syn
unit: days
hint: The faster planet has to gain exactly one lap on the slower one, so subtract the two angular rates.
solution: |
  Each planet's angle around the Sun grows by $1/T$ of a turn per day, so the faster one gains on the slower at the difference of the two rates. Once it has gained a whole turn, the same geometry is back:

  $$\begin{aligned} \frac{1}{T_\text{syn}} &= \left|\frac{1}{365.26} - \frac{1}{ {{T2}} }\right| \\ \Longrightarrow\quad T_\text{syn} &= {{syn:4}}\,\text{days} \approx {{months:3}}\,\text{months} \end{aligned}$$
```

```problem
id: phase-angle
level: 2
cases:
  - {planet: Mars, a2: 1.5237, side: ahead of}
  - {planet: Jupiter, a2: 5.2029, side: ahead of}
  - {planet: Venus, a2: 0.7233, side: behind}
derived:
  at: (1 + a2) / 2
  tof: 0.5 * 365.26 * at^1.5
  T2: 365.26 * a2^1.5
  sweep: 360 * tof / T2
  phi: 180 - sweep
  ans: abs(phi)
prompt: |
  For a Hohmann transfer from the Earth (1 AU, period 365.26 days) to {{planet}} (${{a2:.4f}}\,\text{AU}$, circular orbit), how many degrees from the Earth, measured around the Sun, must {{planet}} be at the moment of departure? Give the size of the angle.
answer: ans
unit: °
hints:
  - In solar units Kepler's third law reads $T = 365.26\,a^{3/2}$ days, with $a$ in AU. The transfer takes half the period of the transfer ellipse.
  - During the transfer the spacecraft sweeps 180°. How far does {{planet}} move in the same time?
solution: |
  First, how long the trip takes. The transfer ellipse has $a_t = (1 + {{a2:.4f}})/2\,\text{AU}$, and the trip is half its period, so it takes $\tfrac12 \times 365.26 \times \left(\frac{1 + {{a2:.4f}}}{2}\right)^{3/2} = {{tof:5}}\,\text{days}$.

  Meanwhile {{planet}} keeps moving along its own orbit. Its period is $365.26 \times {{a2:.4f}}^{3/2} = {{T2:5}}\,\text{days}$, so during the transfer it covers $360° \times {{tof:5}}/{{T2:5}} = {{sweep:4}}°$.

  The spacecraft sweeps 180° from one end of the ellipse to the other, and the two have to meet there, so at departure {{planet}} must be $|180° - {{sweep:4}}°| = {{ans:3}}°$ {{side}} the Earth.
```

```problem
id: next-window
level: 3
cases:
  - {planet: Mars, a2: 1.5237}
  - {planet: Jupiter, a2: 5.2029}
  - {planet: Saturn, a2: 9.537}
params:
  N: {range: [20, 160], step: 5}
derived:
  at: (1 + a2) / 2
  tof: 0.5 * 365.26 * at^1.5
  T2: 365.26 * a2^1.5
  sweep: 360 * tof / T2
  phi: 180 - sweep
  rE: 360 / 365.26
  r2: 360 / T2
  rate: rE - r2
  back: 360 - phi
  since: back / rate
  pre: phi / rate
  days: since - N
prompt: |
  ${{N}}$ days ago {{planet}} was in opposition: the Sun, the Earth and {{planet}} stood in a line, with the Earth in the middle. You're asked when a spacecraft can next leave the Earth for {{planet}} on the cheapest trajectory.

  How many days from now is it? Take both orbits as circular and in one plane. {{planet}} is at ${{a2:.4f}}\,\text{AU}$, and the Earth's year is 365.26 days.
answer: days
unit: days
tolerance: 0.02
hints:
  - Where does {{planet}} have to be, relative to the Earth, on the day of departure?
  - On the day of the opposition the angle between them was zero. Which of the two is ahead since then, and how fast does the angle grow?
solution: |
  Two questions. Where must {{planet}} be on the day of departure, and how long does it take to get into that position?

  The cheapest trajectory is a Hohmann transfer, with $a_t = (1 + {{a2:.4f}})/2 = {{at:.4f}}\,\text{AU}$, and it takes $\tfrac12 \times 365.26 \times {{at:.4f}}^{3/2} \approx {{tof:4}}$ days. {{planet}}'s year is $365.26 \times {{a2:.4f}}^{3/2} \approx {{T2:5}}$ days, so in that time it moves ${{sweep:4}}°$. At departure it must be $180° - {{sweep:4}}° \approx {{phi:4}}°$ ahead of the Earth.

  At the opposition the two were side by side. Since then the Earth, on the inside, has been pulling ahead, by

  $$\frac{360°}{365.26} - \frac{360°}{ {{T2:5}} } \approx {{rate:4}}°\text{ a day}$$

  To have {{planet}} ${{phi:4}}°$ *ahead*, the Earth has to gain nearly a whole lap on it, all but those ${{phi:4}}°$: that's $360° - {{phi:4}}° \approx {{back:4}}°$, and it takes ${{back:4}}/{{rate:4}} \approx {{since:4}}$ days from the opposition. ${{N}}$ of them have gone by, so it's another ${{days:3}}$ days.

  The last chance was ${{phi:4}}/{{rate:4}} \approx {{pre:int}}$ days *before* the opposition. By the time a planet is at its brightest in the sky, the window has closed.
```

```problem
id: why-not-opposition
type: self
level: 2
prompt: |
  Mars is closest to the Earth at opposition, when the Sun, the Earth and Mars lie in a line. A friend suggests launching then, "because the trip is shortest". In three or four sentences, explain why Hohmann-type missions launch about three months before opposition instead.
rubric:
  - The spacecraft travels for about 259 days, during which Mars moves about 136° along its orbit
  - The transfer sweeps 180° around the Sun, so Mars must lead the Earth by about 44° at launch, which happens roughly 3 months before opposition
  - Launching at opposition would require a faster trajectory with much more energy (a higher C3)
  - (Bonus) The distance at launch is irrelevant; what matters is where Mars will be at arrival
solution: |
  The spacecraft doesn't fly straight to where Mars is at launch. It falls around the Sun on a 259-day half-ellipse, sweeping 180°, and Mars moves about 136° in that time, so for the two to meet, Mars has to start about 44° ahead of the Earth. The Earth gains on Mars at about 0.46° a day, so that alignment comes roughly 96 days before opposition, when the gap has closed to nothing. Launching at opposition would put the meeting point in the wrong place, unless the spacecraft flew a much faster and more expensive trajectory.
```

:::recap
- Patched conics joins a departure hyperbola, a heliocentric ellipse and an arrival hyperbola through $\mathbf v_\infty = \mathbf v_\text{sc} - \mathbf v_\text{planet}$ at the sphere of influence, whose radius is $r_\text{SOI} \approx a(m/M)^{2/5}$.
- The Earth–Mars Hohmann transfer has $v_\infty = 2.94$ km/s leaving the Earth and 2.65 km/s arriving at Mars, with 259 days in transit.
- The departure burn is $\sqrt{v_\infty^2 + 2\mu/r} - v_\text{park}$: about 3.6 km/s from 400 km, with $C_3 = v_\infty^2 \approx 8.7$ km²/s². Burning deep in the well saves ≈ 2.5 km/s.
- The launch comes when Mars leads the Earth by ≈ 44°, and that geometry recurs every synodic period, 780 days or about 26 months.
:::
