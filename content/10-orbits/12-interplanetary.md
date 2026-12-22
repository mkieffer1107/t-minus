---
id: interplanetary
title: "Interplanetary Transfers: Patched Conics"
summary: How a trajectory from one planet to another is built from three two-body problems (a departure hyperbola, an ellipse around the Sun and an arrival hyperbola), and when such a trajectory can be flown.
minutes: 37
prereqs:
  - oberth-plane-changes
  - keplers-equation
exercises:
  - orbital-maneuvers
  - oberth-plane-changes
  - vis-viva
objectives:
  - Find a planet's sphere of influence and split a trip into the three pieces of a patched conic
  - Compute a heliocentric Hohmann transfer and its $v_\infty$ at each end
  - Compute the departure burn from a parking orbit and explain the saving from the Oberth effect
  - Explain the phase angle and the synodic period, and why Mars launch windows come every 26 months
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

and that one is large near the planet and dies away as $1/r^2$. One error grows with distance and the other shrinks, so somewhere they cross, and that's where we switch. Set them equal,

$$\frac{M}{m}\left(\frac{r}{a}\right)^3 = \frac{m}{M}\left(\frac{a}{r}\right)^2$$

and multiply both sides by $(m/M)(r/a)^2$, which gathers every $r/a$ on the left and every mass ratio on the right: $(r/a)^5 = (m/M)^2$. Take the fifth root and multiply by $a$:

$$r_\text{SOI} \approx a\left(\frac{m}{M}\right)^{2/5}$$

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

First the ellipse. It reaches from the Earth's orbit on one side of the Sun to the orbit of Mars on the other, so its long axis is $r_E + r_M$ and its semi-major axis is half of that: $a_t = (r_E + r_M)/2 = 1.888\times10^8\,\text{km}$, or 1.262 AU.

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

The energy connects the speed at the burn with the speed far away. Once the engine is off, the energy per kilogram, $v^2/2 - \mu/r$, stays the same all along the hyperbola (this is vis-viva with $a < 0$). Just after the burn the spacecraft is at radius $r$ with speed $v_p$; far away the potential term has gone to zero and only $v_\infty^2/2$ is left. Set the two equal, multiply by 2 and take the square root:

$$\frac{v_p^2}{2} - \frac{\mu}{r} = \frac{v_\infty^2}{2} \quad\Longrightarrow\quad v_p = \sqrt{v_\infty^2 + \frac{2\mu}{r}}$$

Launch-vehicle engineers call $v_\infty^2$ (twice the energy per kilogram on the right-hand side) $C_3$, the [[characteristic-energy]], and quote a launch vehicle's payload as a function of it. For the Hohmann trip to Mars, $C_3 = v_\infty^2 \approx 8.67\,\text{km}^2/\text{s}^2$, using the unrounded $v_\infty$ of 2.945 km/s.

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

How often does Mars lead the Earth by 44°? The Earth goes around faster and keeps gaining on Mars, and the same geometry comes back each time it has gained one full lap. That interval is the [[synodic-period]], which we met in [rendezvous](lesson:rendezvous). The Earth's angle around the Sun grows at $2\pi/T_E$ and that of Mars at $2\pi/T_M$, so the angle between them changes at the difference, and the geometry repeats when that difference has added up to a full turn: $(2\pi/T_E - 2\pi/T_M)\,T_\text{syn} = 2\pi$. Divide through by $2\pi\,T_\text{syn}$:

$$\begin{aligned} \frac{1}{T_\text{syn}} &= \frac{1}{T_E} - \frac{1}{T_M} = \frac{1}{365.26\,\text{d}} - \frac{1}{687.0\,\text{d}} \\ \Longrightarrow\quad T_\text{syn} &= 780\,\text{days} \end{aligned}$$

That's 25.6 months, the **26-month** interval between Mars missions. (In degrees, the Earth gains $360/365.26 - 360/687.0 = 0.986 - 0.524 = 0.46°$ a day.) A mission that misses its window waits more than two years for the next one.

Coming home is harder to arrange. The trip back is the same ellipse flown inward, and now the Earth plays the part Mars played: while the spacecraft sweeps 180° in 259 days, the Earth covers $360° \times 259/365.26 = 255°$. So when the spacecraft leaves Mars, the Earth has to be $255° - 180° = 75°$ *behind* Mars. But on the way out the Earth did those same 255° against the spacecraft's 180°, so when the spacecraft arrived the Earth was about 75° *ahead*. Getting from 75° ahead to 75° behind means gaining $360° - 150° = 210°$ at 0.46° a day, or, before rounding, 209.7° at 0.4616° a day. That's about 454 days waiting at Mars, and $259 + 454 + 259 = 972$ days, roughly 2.7 years, for the round trip: the [[conjunction-class-mission|conjunction-class mission]] that the capstone plans.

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
