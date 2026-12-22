---
id: orbital-maneuvers
title: Impulsive Maneuvers and the Hohmann Transfer
summary: How a burn at one point of an orbit changes the orbit on the far side, and the two-burn transfer between circular orbits that uses the least propellant.
minutes: 40
prereqs:
  - vis-viva
  - rocket-equation
exercises:
  - vis-viva
  - rocket-equation
objectives:
  - Predict how prograde, retrograde and radial burns reshape an orbit
  - Derive the two burns of a Hohmann transfer and its time of flight
  - Work out the propellant a transfer needs with the rocket equation
  - Explain when a bi-elliptic transfer costs less than a Hohmann transfer
terms:
  - hohmann-transfer
  - impulsive-maneuver
  - prograde
  - retrograde
  - transfer-orbit
  - bi-elliptic-transfer
  - apogee-kick
notes: "Transfer orbits are the heart of the part, so this lesson deserves particular care. LEO→GEO worked (≈ 2.4 + 1.5
  km/s coplanar). Widget: interactive Hohmann; choose r1, r2, see both burns, Δv and time; animate the
  transfer. Earth radius 6378 km (equatorial) throughout, so 400 km gives 7.67 km/s and 92.6 min."
---

A communications satellite has just been let go by its launch vehicle on a circular orbit 400 km up, where it's moving at 7.67 km/s. It's headed for geostationary orbit, 36,000 km up, and satellites out there move at only 3.07 km/s.

So it has to lose 4.6 km/s on the way, you'd think, and the way to lose speed is to fire the engine against the motion and brake. That isn't how it's done. To get there, an engine has to push the satellite **forward** along its path, twice, adding about 3.9 km/s in all, and after all that it still arrives moving more slowly than when it started.

Both halves of that are true. Once you see how they fit together, the [[vis-viva-equation]] and a pocket calculator are all it takes to plan a transfer between two circular orbits around the Earth or any other planet, and the same arithmetic, done around the Sun, gives a first plan for getting from one planet to the next.

## A burn at one point changes the far side

Most of the burns a spacecraft makes in orbit last a few minutes, and the orbits they change take an hour and a half or more to go around. So when we plan, we pretend each burn happens all at once. The velocity jumps by $\Delta\mathbf{v}$, and the spacecraft doesn't get to move while it does. That's an [[impulsive-maneuver]]. It's an idealization, a good one as long as the burn is short compared with the orbit, and it makes the problem simple: the new orbit is whichever conic passes through the same place with the new velocity.

The directions you can push in are named relative to the motion. [[prograde|Prograde]] is along the velocity, the way the spacecraft is already going, and [[retrograde]] is straight against it. *Radial* is along $\hat{\mathbf r}$, directly away from the planet or directly toward it. And *normal* is at right angles to the plane of the orbit. Pushing that way tilts the plane, and we'll leave it for [the next lesson](lesson:oberth-plane-changes).

To find the new orbit we need one equation from [the vis-viva lesson](lesson:vis-viva). It gives the speed at a distance $r$ from the planet's center, on an orbit whose semi-major axis is $a$:

$$v^2 = \mu\left(\frac{2}{r} - \frac{1}{a}\right)$$

Read the other way around, it tells us something we'll use straight away: if you know where you are and how fast you're going, you know how big your orbit is, and it doesn't matter which way you're heading.

:::think
A spacecraft on a circular orbit makes a short prograde burn. Where is it on its *new* orbit at that moment: at periapsis, at apoapsis, or somewhere in between? And what happens to the point on the far side of the planet?

---

It's at **periapsis**. On a circle the velocity is always at right angles to $\mathbf r$, and a prograde burn makes the velocity longer without turning it, so just after the burn it's still at right angles. A point where the velocity is perpendicular to the radius is an apsis, either the nearest point of the orbit or the farthest. To tell which, look at the speed. The spacecraft is now going faster than the circular speed $\sqrt{\mu/r}$ for this radius, so gravity can't bend its path around as tightly as the circle, and it starts to climb. If it climbs away from here, then here is the lowest point.

Now the far side. In the [[vis-viva-equation|vis-viva equation]], more speed at the same $r$ means a smaller $1/a$, which is a bigger [[semi-major-axis]], so the orbit has grown. But it can't have grown at the burn point, because the spacecraft didn't move during the burn and the new orbit has to pass through where it is. So all of the growth shows up on the far side, and the opposite point rises.
:::

A retrograde burn is the same thing run backward, and the drawing puts the two side by side, starting from the same circle.

::figure[A burn changes the far side of the orbit. A prograde burn makes the burn point the periapsis of a larger ellipse; a retrograde burn makes it the apoapsis of a smaller one.]{src="figures/orbital-maneuvers-far-side.svg" alt="Two panels, each starting from the same dashed circular orbit with a burn made at the point on its right. On the left a prograde burn, along the motion, turns the burn point into the periapsis of a larger ellipse whose far side is raised well above the circle. On the right a retrograde burn, against the motion, turns the burn point into the apoapsis of a smaller ellipse whose far side drops toward the planet. In both, the burn point itself stays on the new orbit."}

Nearly everything else in this lesson is built on that picture, so I'd write it down as the first rule of getting around in orbit.

:::rule[Burn at one apsis to move the other]
A prograde burn raises the opposite side of the orbit, and a retrograde burn lowers it. The point where you burned doesn't move: the spacecraft comes back through it on every orbit until the next burn.
:::

Pushing radially, straight up or straight down, does something quite different. The kick is at right angles to the motion, so it adds nothing to the along-track part of the velocity, $v_\perp$, and the [[specific-angular-momentum]] $h = r v_\perp$ doesn't change at all. The energy hardly changes either. Starting from a circle, the new speed is the hypotenuse of a right triangle whose sides are $v$ and $\Delta v$, so $v^2$ becomes $v^2 + \Delta v^2$ and the energy per kilogram goes up by only $\tfrac12 \Delta v^2$. For a 10 m/s kick that's 50 J/kg. The same 10 m/s pointed prograde in low orbit, at 7.67 km/s, adds about 77,000.

What a radial burn does do is tilt the velocity. The spacecraft now has some speed outward (or inward), and the orbit becomes slightly eccentric while staying about the same size: one side rises, the opposite side falls, and the [[line-of-apsides]] ends up a quarter of a revolution from the burn point. The quarter comes straight out of the orbit equation from [conic orbits](lesson:conic-orbits),

$$r = \frac{p}{1 + e\cos\nu}, \qquad p = \frac{h^2}{\mu}$$

On the old circle, $e$ was zero and $p$ was just the radius. The burn didn't change $h$, so $p$ is still that radius, and the spacecraft is still at it. So at the burn point $r = p$, which needs $1 + e\cos\nu = 1$, or $\cos\nu = 0$: the spacecraft is 90° from periapsis. All of this makes radial burns handy for small corrections and wasteful for nearly anything else.

```problem
id: raise-apoapsis
level: 1
quick: true
cases:
  - {body: Earth, mu: 398600, R: 6378}
  - {body: the Moon, mu: 4903, R: 1737}
  - {body: Mars, mu: 42830, R: 3390}
params:
  z1: {range: [150, 500], step: 50}
  z2: {range: [1000, 5000], step: 250}
derived:
  r1: R + z1
  r2: R + z2
  a: (r1 + r2) / 2
  vc: sqrt(mu / r1)
  vp: sqrt(mu * (2 / r1 - 1 / a))
  dv: 1000 * (vp - vc)
prompts:
  - |
    A spacecraft is on a circular orbit ${{z1}}\,\text{km}$ above {{body}} ($R = {{R}}\,\text{km}$, $\mu = {{mu}}\,\text{km}^3/\text{s}^2$). How big a prograde burn raises the far side of its orbit to ${{z2}}\,\text{km}$ altitude? Give the answer in m/s.
  - |
    A spacecraft is on a circular orbit around {{body}} at an altitude of ${{z1}}\,\text{km}$ ($R = {{R}}\,\text{km}$, $\mu = {{mu}}\,\text{km}^3/\text{s}^2$). How large a prograde burn, in m/s, puts the apoapsis at an altitude of ${{z2}}\,\text{km}$?
answer: dv
unit: m/s
hints:
  - The burn point becomes the periapsis, so the new orbit reaches from $r_p = R + z_1$ out to $r_a = R + z_2$. Its semi-major axis is the average of the two.
  - Use the vis-viva equation at $r_p$ to get the speed the new orbit needs there, then take away the circular speed the spacecraft already has.
solution: |
  Measure from the planet's center. The radii are $r_1 = {{R}} + {{z1}} = {{r1}}\,\text{km}$ and $r_2 = {{R}} + {{z2}} = {{r2}}\,\text{km}$, and the new orbit reaches from one to the other, so its semi-major axis is their average, $a = (r_1 + r_2)/2 = {{a}}\,\text{km}$.

  The spacecraft is moving at the circular speed now, and the new orbit needs the vis-viva speed at its periapsis:

  $$v_c = \sqrt{\mu/r_1} = {{vc:.4f}}\,\text{km/s}, \qquad v_p = \sqrt{\mu\left(\frac{2}{r_1} - \frac{1}{a}\right)} = {{vp:.4f}}\,\text{km/s}$$

  The burn is the difference, turned from km/s into m/s:

  $$\Delta v = v_p - v_c = {{dv:3}}\,\text{m/s}$$

  That's small next to the orbital speed, and it has moved the far side of the orbit by hundreds or thousands of kilometers.
```

```problem
id: burn-directions
type: self
level: 1
prompts:
  - |
    A spacecraft is at the **apoapsis** of an elliptical orbit. Describe what happens to the orbit if it makes (a) a short prograde burn, (b) a short retrograde burn, (c) a short radial burn outward.
  - |
    A satellite on an elliptical orbit needs to raise its periapsis without changing its apoapsis much. Where should it burn, and in which direction? Why is a radial burn a poor way to do it?
rubric:
  - A prograde burn at apoapsis raises the opposite point (periapsis) and a retrograde burn lowers it; the burn point itself stays on the orbit
  - Along-track burns change the energy and so the semi-major axis, and the best place to change one apsis is at the other
  - A radial burn leaves the angular momentum unchanged, barely changes the energy, and mainly rotates the line of apsides and changes the eccentricity
solution: |
  Start from the rule: the burn point stays on the new orbit, so whatever changes has to change somewhere else. At apoapsis a **prograde** burn adds energy and makes $a$ bigger. The apoapsis radius can't move, because that's where the spacecraft is, so the extra length goes to the far end and the periapsis rises. A **retrograde** burn does the opposite and lowers the periapsis, which is how a spacecraft sets itself up for reentry.

  A **radial** burn adds nothing to $v_\perp$, so $h = r v_\perp$ stays the same, and the energy goes up only by $\tfrac12\Delta v^2$. What it mostly does is tilt the velocity. The line of apsides turns and the eccentricity changes, with one part of the orbit rising while another falls. So if what you want is a higher periapsis, the efficient way to get it is a prograde burn at apoapsis.
```

## The Hohmann transfer

Now let's put two burns together. The spacecraft is on a circle of radius $r_1$, and we want it on a bigger circle, of radius $r_2$, in the same plane.

The rule tells us how to start. Burn prograde, just hard enough that the far side of the orbit rises to $r_2$, and then coast half an orbit around to that far side. Now the spacecraft is at the right radius, but it's at the apoapsis of an ellipse, moving too slowly to stay up there, and if we leave it alone it will fall all the way back down to $r_1$. So we use the rule again. A second prograde burn, made here at apoapsis, raises the opposite side of the orbit, and if we raise it all the way to $r_2$ the orbit is a circle at $r_2$. The ellipse in between is a [[transfer-orbit]], and the whole maneuver (burn, coast half an ellipse, burn) is the [[hohmann-transfer]].

::figure[A Hohmann transfer between circles whose radii differ by a factor of three. Both burns are prograde and tangent to the orbit. A target waiting on the outer circle has to be ahead of the spacecraft by the phase angle $\varphi$ at the first burn, so that the two reach the meeting point together.]{src="figures/orbital-maneuvers-hohmann.svg" alt="A Hohmann transfer between two circular orbits, the outer three times the radius of the inner. The spacecraft makes a prograde burn, delta v one, on the inner circle; this point becomes the periapsis of a transfer ellipse that just touches the outer circle on the opposite side of the planet. After half an orbit it reaches apoapsis and makes a second prograde burn, delta v two, to circularize. A target on the outer circle must be ahead of the spacecraft by the phase angle phi at the moment of the first burn, so that it moves around to the meeting point while the spacecraft coasts."}

Why should both burns point straight along the motion, and why at opposite ends of the ellipse? You could imagine tipping the first burn a little outward, to start the climb sooner. The answer is energy. A small burn $\Delta v$ along the velocity raises the kinetic energy per kilogram, $\tfrac12 v^2$, by about $v\,\Delta v$, and the same burn at an angle $\theta$ to the velocity raises it by only about $v\,\Delta v\cos\theta$, so pointing along the motion buys the most energy for each meter per second. As for the ends, any ellipse that joins the two circles has to come down to $r_1$ or below and reach out to $r_2$ or beyond. The smallest of them, which is also the one with the least energy, just touches both, with its periapsis on the inner circle and its apoapsis on the outer, and burning where it touches keeps both burns along the motion.

I've given you an argument for this route, not a proof. That it really is the cheapest of all two-burn transfers between circles in one plane was proved only decades after Hohmann proposed it, and we'll take it as given.

:::think
The transfer ellipse has its periapsis at $r_1$ and its apoapsis at $r_2$. What's its semi-major axis? And how fast is the spacecraft going at each end? The vis-viva equation is all you need.

---

The major axis runs from periapsis to apoapsis, straight through the planet's center, so it's $r_1 + r_2$ long and the semi-major axis is half that:

$$a_t = \frac{r_1 + r_2}{2}$$

At periapsis, put $r = r_1$ and $a = a_t$ into vis-viva. Since $1/a_t = 2/(r_1 + r_2)$,

$$v_p^2 = \mu\left(\frac{2}{r_1} - \frac{2}{r_1 + r_2}\right)$$

To see what that is, take $2\mu/r_1$ outside the bracket and put what's left over a common denominator:

$$v_p^2 = \frac{2\mu}{r_1}\left(1 - \frac{r_1}{r_1 + r_2}\right) = \frac{2\mu}{r_1}\cdot\frac{r_2}{r_1 + r_2} = \frac{\mu}{r_1}\cdot\frac{2 r_2}{r_1 + r_2}$$

At apoapsis it's the same algebra with $r_1$ and $r_2$ trading places, and $v_a^2 = \dfrac{\mu}{r_2}\cdot\dfrac{2 r_1}{r_1 + r_2}$.

Both have the same shape: the local circular speed squared, $\mu/r$, times a correction factor. At periapsis the factor $2r_2/(r_1 + r_2)$ is bigger than 1, because $r_2 > r_1$, and that's right, since the spacecraft has to be faster than circular to climb. At apoapsis the factor $2r_1/(r_1 + r_2)$ is less than 1, because the spacecraft gets there too slowly to stay.
:::

Each burn is the gap between the ellipse's speed and the circular speed at the same point. At the bottom the spacecraft has $\sqrt{\mu/r_1}$ and needs $v_p$, so $\Delta v_1 = v_p - \sqrt{\mu/r_1}$. At the top it arrives with $v_a$ and needs $\sqrt{\mu/r_2}$, so $\Delta v_2 = \sqrt{\mu/r_2} - v_a$. Take the square roots of $v_p^2$ and $v_a^2$, pull the circular speed out in front, and you have the two burns in the box below.

Before trusting them, check one thing. Angular momentum per kilogram is conserved on the coast, and at both ends the velocity is at right angles to the radius, so $r_1 v_p$ has to equal $r_2 v_a$. Multiply each speed by its radius, taking the radius inside the square root, and both come out as $\sqrt{2\mu\,r_1 r_2/(r_1 + r_2)}$.

The coast is half a trip around the transfer ellipse, so it takes half its period. [[keplers-third-law|Kepler's third law]], from [the vis-viva lesson](lesson:vis-viva), gives the period of an orbit with semi-major axis $a$ as $T = 2\pi\sqrt{a^3/\mu}$, and half of that, with $a = a_t$, is the time of flight.

:::key[The Hohmann transfer]
$$\Delta v_1 = \sqrt{\frac{\mu}{r_1}}\left(\sqrt{\frac{2 r_2}{r_1 + r_2}} - 1\right), \qquad \Delta v_2 = \sqrt{\frac{\mu}{r_2}}\left(1 - \sqrt{\frac{2 r_1}{r_1 + r_2}}\right)$$

$$t_\text{transfer} = \pi\sqrt{\frac{a_t^3}{\mu}}, \qquad a_t = \frac{r_1 + r_2}{2}$$

A transfer downward is the mirror image, with the same two burns made retrograde.
:::

Going up, then, both burns are prograde: speed up at the bottom to climb, and speed up again at the top to stay there. The first burn always comes out the bigger of the two, though its bracket is actually the smaller fraction. What decides it is the circular speed in front, which is bigger down low than up high, and that wins every time. And the time of flight depends on nothing but the size of the ellipse.

```problem
id: dv1-formula
type: expression
level: 2
vars: {mu: [100000, 500000], r1: [6500, 8000], r2: [9000, 50000]}
prompt: |
  Starting from the vis-viva equation, write the first Hohmann burn $\Delta v_1$ for a transfer from a circular orbit of radius `r1` to one of radius `r2 > r1`, around a body with gravitational parameter `mu`.
answer: sqrt(mu / r1) * (sqrt(2 * r2 / (r1 + r2)) - 1)
answerTex: \sqrt{\mu/r_1}\left(\sqrt{2r_2/(r_1+r_2)} - 1\right)
solution: |
  The transfer ellipse reaches from $r_1$ to $r_2$, so $a_t = (r_1 + r_2)/2$ and $1/a_t = 2/(r_1 + r_2)$. Put that into the vis-viva equation at $r_1$, take $2\mu/r_1$ out of the bracket, and put what's left over a common denominator:

  $$v_p^2 = \mu\left(\frac{2}{r_1} - \frac{2}{r_1 + r_2}\right) = \frac{2\mu}{r_1}\cdot\frac{(r_1 + r_2) - r_1}{r_1 + r_2} = \frac{\mu}{r_1}\cdot\frac{2 r_2}{r_1 + r_2}$$

  The spacecraft already has the circular speed $\sqrt{\mu/r_1}$, so the burn is $v_p$ minus that. Take the square root and pull $\sqrt{\mu/r_1}$ out in front:

  $$\Delta v_1 = \sqrt{\frac{\mu}{r_1}}\left(\sqrt{\frac{2r_2}{r_1 + r_2}} - 1\right)$$

  As a check, let $r_2$ shrink to $r_1$. The bracket goes to $\sqrt{1} - 1 = 0$, and it costs nothing to go nowhere, as it should.
```

## Planning a transfer

Formulas like these are easier to believe once you've used them on something. In the figure you can pick the two orbits and play the transfer; after it, we'll take a satellite from low orbit to geostationary by hand.

::widget{name="hohmann-transfer"}

:::example[Low Earth orbit to geostationary orbit]
Move a satellite from a 400 km circular orbit to the geostationary radius, $r_2 = 42{,}164\,\text{km}$, in the equatorial plane. Use $\mu = 398{,}600\,\text{km}^3/\text{s}^2$ and the Earth's equatorial radius, $R = 6{,}378\,\text{km}$. (The earlier lessons used the mean radius, 6,371 km. I've switched because these transfers are flown in or near the equatorial plane, and that's the radius the published figures for them use. It moves the 400 km orbit's period from 92.4 to 92.6 minutes and nothing else you'd notice.)

---

From the opening we expect about 4 km/s in all, with the bigger burn first.

Distances are measured from the Earth's center, so the low orbit has $r_1 = 6{,}378 + 400 = 6{,}778\,\text{km}$. The transfer ellipse reaches from there out to the geostationary radius, and its semi-major axis is the average of the two:

$$a_t = \frac{6{,}778 + 42{,}164}{2} = 24{,}471\,\text{km}$$

The first burn is made at the inner end, which is the ellipse's perigee (around the Earth, periapsis and apoapsis are called perigee and apogee). There the satellite is moving at the circular speed, $\sqrt{398{,}600/6{,}778} = 7.669\,\text{km/s}$. To be on the transfer ellipse it needs the vis-viva speed at $r_1$:

$$v_p = \sqrt{398{,}600\left(\frac{2}{6{,}778} - \frac{1}{24{,}471}\right)} = 10.066\,\text{km/s} \quad\Longrightarrow\quad \Delta v_1 = 2.397\,\text{km/s}$$

Then it coasts for half the ellipse's period, $t = \pi\sqrt{24{,}471^3/398{,}600} = 19{,}050\,\text{s} \approx 5.29\,\text{h}$, and all that time it's climbing and trading speed for height. By the time it reaches apogee it has slowed to

$$v_a = \sqrt{398{,}600\left(\frac{2}{42{,}164} - \frac{1}{24{,}471}\right)} = 1.618\,\text{km/s}$$

which is well short of what a circular orbit at this radius needs, $\sqrt{398{,}600/42{,}164} = 3.075\,\text{km/s}$. The second burn makes up the difference, $\Delta v_2 = 1.457\,\text{km/s}$.

The total is $2.40 + 1.46 \approx 3.85\,\text{km/s}$, spent over about five and a quarter hours. That's close to the 4 km/s we expected, with the bigger burn first.

The burn at apogee is called the [[apogee-kick]]. For decades it was made by a solid motor built into the satellite. Today it's usually made by a small liquid engine, often in a series of burns rather than one. And a real satellite has one more thing to pay for. Unless it was launched from the equator, its orbit is tilted, and swinging the plane onto the equator costs extra; that's [the next lesson](lesson:oberth-plane-changes).
:::

Now we can settle the puzzle from the start. Follow the satellite's speed through the transfer, and next to it the [[specific-orbital-energy]], which [the vis-viva lesson](lesson:vis-viva) showed depends on the size of the orbit alone:

$$\varepsilon = -\frac{\mu}{2a}$$

| | Speed (km/s) | $\varepsilon$ (MJ/kg) |
|---|:--:|:--:|
| On the 400 km circle | 7.67 | $-29.4$ |
| Just after the first burn | 10.07 | $-8.1$ |
| At apogee, before the second burn | 1.62 | $-8.1$ |
| On the geostationary circle | 3.07 | $-4.7$ |

The burns added 2.40 and 1.46 km/s, and each one raised the energy. The speed is another matter. Between the burns, with the engine off, the energy stays put while the satellite climbs 35,000 km, and it pays for the climb with speed, slowing from 10.07 to 1.62 km/s. That's where the speed went: into height. What the burns bought was energy, and energy is what sets the size of the orbit.

And on a circle, more energy means less speed. There $v^2 = \mu/r$, so the kinetic energy per kilogram is $\tfrac12 v^2 = \mu/2r$, which is exactly $-\varepsilon$. Raise $\varepsilon$ toward zero and $\tfrac12 v^2$ has to go down. A higher circular orbit has more energy and less speed, both at once.

There's one more practical point, and it matters whenever the spacecraft has to meet something at the far end. The spacecraft reaches the outer circle exactly 180° around from where it burned, and the target has to be there at the same moment. But the target doesn't wait. It goes once around its circle, 360°, in its period $T_2 = 2\pi\sqrt{r_2^3/\mu}$, so it turns at the angular rate $n_2 = 2\pi/T_2 = \sqrt{\mu/r_2^3}$, and during the coast it moves through the angle $n_2\,t_\text{transfer}$. So at the first burn it has to be that much short of the meeting point, which puts it ahead of the spacecraft by

$$\varphi = 180° - n_2\,t_\text{transfer}$$

That's the phase angle in the Hohmann drawing. For GEO the target turns once per sidereal day, 86,164 s, so in the 19,050 s coast it moves through $360° \times 19{,}050/86{,}164 = 79.6°$, and the spacecraft has to start with its target about $180° - 79.6° \approx 100°$ ahead. Needing to start at the right angle, and so at the right time, is where launch windows come from, and it comes back in [rendezvous](lesson:rendezvous) and in the timing of [interplanetary transfers](lesson:interplanetary).

:::aside[A city engineer's orbits]
Walter Hohmann was a civil engineer in Essen when he published this transfer, in 1925, in a book about how the other planets might be reached. That was three decades before anything had been put into orbit. He worked it out with pencil and paper and the [[vis-viva-equation|vis-viva equation]].
:::

```problem
id: hohmann-total
level: 2
cases:
  - {body: Earth, mu: 398600, R: 6378}
  - {body: the Moon, mu: 4903, R: 1737}
  - {body: Mars, mu: 42830, R: 3390}
params:
  z1: {range: [200, 600], step: 50}
  z2: {range: [2000, 12000], step: 500}
derived:
  r1: R + z1
  r2: R + z2
  a: (r1 + r2) / 2
  v1: sqrt(mu / r1)
  vp: sqrt(mu * (2 / r1 - 1 / a))
  va: sqrt(mu * (2 / r2 - 1 / a))
  v2: sqrt(mu / r2)
  dv1: vp - v1
  dv2: v2 - va
  total: dv1 + dv2
prompts:
  - |
    Plan a Hohmann transfer around {{body}} ($R = {{R}}\,\text{km}$, $\mu = {{mu}}\,\text{km}^3/\text{s}^2$) from a circular orbit at ${{z1}}\,\text{km}$ altitude to one at ${{z2}}\,\text{km}$. What is the total $\Delta v$, in km/s?
  - |
    A spacecraft orbiting {{body}} ($R = {{R}}\,\text{km}$, $\mu = {{mu}}\,\text{km}^3/\text{s}^2$) moves from a ${{z1}}\,\text{km}$ circular orbit to a ${{z2}}\,\text{km}$ circular orbit with two tangential burns. Find the total $\Delta v$ in km/s.
answer: total
unit: km/s
hints:
  - Work with radii from the center, and find the semi-major axis of the transfer ellipse first.
  - You need four speeds (circular at $r_1$, on the ellipse at $r_1$, on the ellipse at $r_2$, circular at $r_2$), and then two subtractions.
solution: |
  Measure from the center: $r_1 = {{r1}}\,\text{km}$, $r_2 = {{r2}}\,\text{km}$, and the transfer ellipse has $a_t = (r_1 + r_2)/2 = {{a}}\,\text{km}$.

  Now the four speeds. The circular ones are $\sqrt{\mu/r}$, and the ellipse's come from vis-viva with $a = a_t$:

  | | circular | on the transfer ellipse |
  |---|:--:|:--:|
  | at $r_1$ | ${{v1:.4f}}$ km/s | ${{vp:.4f}}$ km/s |
  | at $r_2$ | ${{v2:.4f}}$ km/s | ${{va:.4f}}$ km/s |

  Each burn is the gap between the two speeds in its row:

  $$\Delta v_1 = {{vp:.4f}} - {{v1:.4f}} = {{dv1:.3f}}\,\text{km/s}, \qquad \Delta v_2 = {{v2:.4f}} - {{va:.4f}} = {{dv2:.3f}}\,\text{km/s}$$

  The total is $\Delta v_1 + \Delta v_2 \approx {{total:.3f}}\,\text{km/s}$. Both burns pushed the spacecraft forward, and yet it ends up on an orbit slower than the one it started on.
```

```problem
id: hohmann-time
level: 1
cases:
  - {body: Earth, mu: 398600, R: 6378}
  - {body: Mars, mu: 42830, R: 3390}
params:
  z1: {range: [200, 800], step: 50}
  z2: {range: [5000, 40000], step: 1000}
derived:
  a: (2 * R + z1 + z2) / 2
  t: pi * sqrt(a^3 / mu)
  th: t / 3600
prompts:
  - |
    How long does a Hohmann transfer around {{body}} ($R = {{R}}\,\text{km}$, $\mu = {{mu}}\,\text{km}^3/\text{s}^2$) take, from a ${{z1}}\,\text{km}$ circular orbit to a ${{z2}}\,\text{km}$ one? Answer in hours.
  - |
    A spacecraft coasts on a Hohmann transfer ellipse around {{body}} between circular orbits at ${{z1}}\,\text{km}$ and ${{z2}}\,\text{km}$ altitude ($R = {{R}}\,\text{km}$, $\mu = {{mu}}\,\text{km}^3/\text{s}^2$). How many hours pass between the burns?
answer: th
unit: h
hint: The coast is exactly half a period of the transfer ellipse.
solution: |
  Measured from the center, the transfer ellipse reaches from $R + z_1$ out to $R + z_2$, so its semi-major axis is

  $a_t = \dfrac{(R + z_1) + (R + z_2)}{2} = {{a}}\,\text{km}$

  The coast is half its period, and Kepler's third law gives the whole period as $2\pi\sqrt{a^3/\mu}$, so

  $$t = \pi\sqrt{\frac{a_t^3}{\mu}} = \pi\sqrt{\frac{ {{a}}^3}{ {{mu}} }} = {{t:4}}\,\text{s} = {{th:3}}\,\text{h}$$
```

```problem
id: arrive-slower
type: self
level: 2
prompt: |
  A friend objects: "A Hohmann transfer to GEO adds 3.9 km/s with two forward burns, but the satellite ends up 4.6 km/s *slower* than it started. Something doesn't add up." Explain, using energy, where the speed went.
rubric:
  - Between the burns the spacecraft climbs, converting kinetic energy into gravitational potential energy, so it slows from about 10.1 to 1.6 km/s
  - Each burn adds kinetic energy, and the total orbital energy −μ/2a rises from about −29 to −5 MJ/kg
  - A higher circular orbit has more total energy but less speed (the kinetic energy is −ε and the potential energy 2ε)
solution: |
  Speed isn't conserved between the burns, but energy is. After the first burn the satellite coasts upward for five hours, and as it climbs its kinetic energy turns into potential energy, so its speed falls from $10.07$ to $1.62\,\text{km/s}$. The second burn brings the speed back up, but only to the circular speed at the new height.

  What the burns paid for was total energy: $\varepsilon = -\mu/2a$ rises from $-29.4\,\text{MJ/kg}$ in LEO to $-4.7\,\text{MJ/kg}$ in GEO. And on a circular orbit the kinetic energy per kilogram is $-\varepsilon$ and the potential energy is $2\varepsilon$, so raising the total energy *lowers* the speed. A higher orbit is slower and has more energy, both at once.
```

## The cost in propellant

A $\Delta v$ is only a plan. What it costs is paid in kilograms of propellant, and the [rocket equation](lesson:rocket-equation) turns the one into the other:

$$\Delta v = v_e \ln\frac{m_0}{m_f}$$

Divide both sides by $v_e$, take the exponential, and turn the fraction upside down, and it says that each burn multiplies the spacecraft's mass by $m_f/m_0 = e^{-\Delta v/v_e}$.

Now make two burns with the same engine. The mass is multiplied by $e^{-\Delta v_1/v_e}$ and then by $e^{-\Delta v_2/v_e}$, and multiplying exponentials adds their exponents, so together they multiply it by $e^{-(\Delta v_1 + \Delta v_2)/v_e}$. That means we can add up the $\Delta v$ of all the burns first and use the rocket equation just once, as long as the same engine, with the same $v_e$, makes them all. It's why mission planners keep a [[delta-v]] budget in meters per second and only turn it into kilograms of propellant at the end.

:::rule[Typical numbers]
LEO to GEO, in one plane, costs about 3.9 km/s. A storable bipropellant apogee engine has $I_{sp} \approx 320\,\text{s}$, so $v_e \approx 3.14\,\text{km/s}$, and a satellite that makes only the apogee burn ($1.46\,\text{km/s}$) spends $1 - e^{-1.46/3.14}$, about 37% of its mass, on it. Making both burns with the same engine would take about 71%. So the launch vehicle usually makes the first burn and leaves the satellite on a transfer orbit, and the satellite finishes the transfer itself.
:::

```problem
id: transfer-propellant
level: 2
params:
  z1: {range: [250, 600], step: 50}
  m0: {range: [2000, 6000], step: 250}
  isp: {range: [300, 460], step: 10}
derived:
  mu: 398600
  r1: 6378 + z1
  r2: 42164
  a: (r1 + r2) / 2
  dv1: sqrt(mu * (2 / r1 - 1 / a)) - sqrt(mu / r1)
  dv2: sqrt(mu / r2) - sqrt(mu * (2 / r2 - 1 / a))
  dv: dv1 + dv2
  ve: isp * 9.80665 / 1000
  vem: isp * 9.80665
  ratio: exp(dv / ve)
  mp: m0 * (1 - 1 / ratio)
prompts:
  - |
    A ${{m0}}\,\text{kg}$ spacecraft on a ${{z1}}\,\text{km}$ circular, equatorial Earth orbit has to reach the geostationary radius ($42{,}164\,\text{km}$) by a Hohmann transfer, using its own engine ($I_{sp} = {{isp}}\,\text{s}$) for both burns. How much propellant does it use? Take $\mu = 398{,}600\,\text{km}^3/\text{s}^2$ and $R = 6{,}378\,\text{km}$.
  - |
    An upper stage and satellite with a total mass of ${{m0}}\,\text{kg}$ are on a ${{z1}}\,\text{km}$ circular equatorial orbit. The engine has $I_{sp} = {{isp}}\,\text{s}$. How many kilograms of propellant does a Hohmann transfer to GEO ($r = 42{,}164\,\text{km}$) burn? Take $\mu = 398{,}600\,\text{km}^3/\text{s}^2$ and $R = 6{,}378\,\text{km}$.
answer: mp
unit: kg
hints:
  - Find the total $\Delta v$ of both burns first.
  - Then $m_0/m_f = e^{\Delta v / v_e}$ with $v_e = I_{sp} g_0$. Watch the units, km/s against m/s.
solution: |
  Start with the total $\Delta v$. The orbit is at $r_1 = {{r1}}\,\text{km}$ and the transfer ellipse has $a_t = {{a}}\,\text{km}$, and the circular speeds and vis-viva give the two burns, as in the worked example:

  $$\Delta v_1 = {{dv1:4}}\,\text{km/s}, \quad \Delta v_2 = {{dv2:4}}\,\text{km/s}, \quad \Delta v \approx {{dv:4}}\,\text{km/s}$$

  Now the rocket equation. The exhaust velocity, in km/s to match, is $v_e = {{isp}}\,\text{s} \times 9.80665\,\text{m/s}^2 = {{vem:.1f}}\,\text{m/s} = {{ve:.4f}}\,\text{km/s}$, so

  $$\frac{m_0}{m_f} = e^{ {{dv:4}} / {{ve:.4f}} } \approx {{ratio:4}}$$

  The propellant is the mass that's gone, $m_0 - m_f$, which is $m_0$ times $1 - m_f/m_0$:

  $$m_p = m_0\left(1 - \frac{m_f}{m_0}\right) = {{m0}} \times \left(1 - \frac{1}{ {{ratio:4}} }\right) \approx {{mp:.0f}}\,\text{kg}$$

  More than half of the vehicle is propellant, for a trip that never leaves Earth orbit.
```

## When two burns are not the best

Hohmann guessed that his transfer was the cheapest there is, and among two-burn transfers between circles in the same plane, it is. Allow a third burn, though, and there's an exception, and an odd one.

A [[bi-elliptic-transfer]] starts by overshooting. The first burn raises the apoapsis to some radius $r_b$ far *beyond* the target. Out at that distant apoapsis, where the spacecraft is barely moving, it burns prograde again, just enough to raise its periapsis from $r_1$ to $r_2$. Then it falls back in to $r_2$, which is now the periapsis of its new ellipse, and burns retrograde to slow down onto the circle. The middle burn is small because the speed out there is small.

How could going too far and coming back ever cost less than going straight there? Look at what happens to the Hohmann cost as the target moves out.

:::think
Suppose the outer target is very far away, $r_2 \gg r_1$. What does a Hohmann transfer cost then, as a fraction of the starting circular speed $v_1 = \sqrt{\mu/r_1}$? Compare it with escaping altogether, by burning from $v_1$ to the escape speed $\sqrt2\,v_1$ and then, at a great distance, adjusting the orbit for almost nothing.

---

Take the two burns from the box and let $r_2$ grow. In the first, $2r_2/(r_1 + r_2)$ creeps up toward 2, so

$$\Delta v_1 = v_1\left(\sqrt{\frac{2r_2}{r_1 + r_2}} - 1\right) \;\longrightarrow\; v_1(\sqrt2 - 1) = 0.414\,v_1$$

In the second, the bracket stays below 1 while the circular speed in front of it, $\sqrt{\mu/r_2}$, goes to zero, so $\Delta v_2 \to 0$. The total heads for $0.414\,v_1$, which is exactly the cost of escaping.

So the Hohmann cost can't keep rising as the target moves out. It rises at first, reaches a maximum at $r_2/r_1 \approx 15.6$, where it's $0.536\,v_1$, and then *falls back* toward $0.414\,v_1$. Already at geostationary distance a Hohmann transfer costs more than escaping: 3.85 km/s, against $0.414 \times 7.67 = 3.18\,\text{km/s}$ to leave the Earth from the same low orbit. So once the target is far enough out, it can pay to overshoot it and come back.
:::

To find the crossover, push the bi-elliptic transfer to its limit and let $r_b$ go to infinity. The first burn is then an escape burn, $(\sqrt2 - 1)\,v_1$. The middle burn, made infinitely far away, costs nothing. And the spacecraft falls back to $r_2$ on a parabola, arriving at the local escape speed $\sqrt2\,v_2$, where $v_2 = \sqrt{\mu/r_2}$, so the last burn has to take off another $(\sqrt2 - 1)\,v_2$. In all,

$$\Delta v_\text{bi-elliptic} \;\longrightarrow\; (\sqrt2 - 1)(v_1 + v_2)$$

That's a little more than escaping, by $(\sqrt2 - 1)\,v_2$, which is small when the target is far out. Set it equal to the Hohmann total and solve numerically, and the two cross at $r_2/r_1 = 11.94$.

So the exact results are these. The bi-elliptic transfer is cheaper for **any** $r_b$ beyond the target once $r_2/r_1 > 15.58$, and for a large enough $r_b$ once $r_2/r_1 > 11.94$. The saving is a few percent, and it's paid for in time: the trip out to $r_b$ and back takes far longer, often many times the Hohmann time. For LEO to GEO, $r_2/r_1 \approx 6$, so there the Hohmann transfer is clearly the better one.

:::note
Low-thrust engines can't make impulsive burns at all. An [ion engine](lesson:electric-propulsion) pushes so gently that the spacecraft spirals slowly outward, and the $\Delta v$ for a slow spiral between two circles is just the difference of their circular speeds: $7.67 - 3.07 = 4.6\,\text{km/s}$ from LEO to GEO, about 20% more than the Hohmann transfer. (That's the 4.6 km/s from the opening, turning up as the cost of the spiral.) But an electric engine's exhaust velocity is five to ten times higher, so it still uses far less propellant.
:::

```problem
id: bielliptic-saving
level: 3
params:
  x: {choice: [20, 25, 30, 40]}
  y: {choice: [60, 80, 100]}
derived:
  mu: 398600
  r1: 7000
  r2: x * r1
  rb: y * r1
  v1: sqrt(mu / r1)
  ah: (r1 + r2) / 2
  hoh: (sqrt(mu * (2 / r1 - 1 / ah)) - v1) + (sqrt(mu / r2) - sqrt(mu * (2 / r2 - 1 / ah)))
  a1: (r1 + rb) / 2
  a2: (r2 + rb) / 2
  b1: sqrt(mu * (2 / r1 - 1 / a1)) - v1
  b2: sqrt(mu * (2 / rb - 1 / a2)) - sqrt(mu * (2 / rb - 1 / a1))
  b3: sqrt(mu * (2 / r2 - 1 / a2)) - sqrt(mu / r2)
  bie: b1 + b2 + b3
  save: 1000 * (hoh - bie)
prompt: |
  Around the Earth ($\mu = 398{,}600\,\text{km}^3/\text{s}^2$), compare two ways of going from a circular orbit at $r_1 = 7{,}000\,\text{km}$ to one at $r_2 = {{x}}\,r_1$: a Hohmann transfer, and a bi-elliptic transfer whose intermediate apoapsis is $r_b = {{y}}\,r_1$. How many m/s does the bi-elliptic transfer save?
answer: save
unit: m/s
tolerance: 0.05
hints:
  - |
    The bi-elliptic transfer uses two ellipses, one from $r_1$ out to $r_b$ (semi-major axis $(r_1 + r_b)/2$) and one from $r_b$ back in to $r_2$ (semi-major axis $(r_2 + r_b)/2$).
  - |
    There are three burns: prograde at $r_1$, prograde at $r_b$ to raise the periapsis to $r_2$, and retrograde at $r_2$ to circularize. Add up their sizes.
solution: |
  First the radii and the starting speed: $r_2 = {{r2}}\,\text{km}$, $r_b = {{rb}}\,\text{km}$ and $v_1 = {{v1:.4f}}\,\text{km/s}$.

  **Hohmann** ($a = {{ah}}\,\text{km}$): the two burns come to ${{hoh:.4f}}\,\text{km/s}$. That's the number to beat.

  **Bi-elliptic.** The first ellipse, from $r_1$ out to $r_b$, has $a_1 = {{a1}}\,\text{km}$, and the second, from $r_b$ back in to $r_2$, has $a_2 = {{a2}}\,\text{km}$. Each burn takes the spacecraft from one orbit's speed to the next one's at the same radius, with every speed from vis-viva:

  | Burn | Where | From, to | Size |
  |---|---|---|:--:|
  | 1 | at $r_1$ | circular, to the periapsis speed of the first ellipse | ${{b1:.4f}}\,\text{km/s}$ |
  | 2 | at $r_b$ | apoapsis speed of the first ellipse, to that of the second | ${{b2:.4f}}\,\text{km/s}$ |
  | 3 | at $r_2$, retrograde | periapsis speed of the second ellipse, to circular | ${{b3:.4f}}\,\text{km/s}$ |

  Added up before rounding, they come to ${{bie:.4f}}\,\text{km/s}$, a saving of ${{save:.0f}}\,\text{m/s}$. That's a few percent, and it's paid for with a much longer trip, since the spacecraft goes out to ${{y}}$ times the starting radius. The tolerance is wider here because the answer is a small difference between two large numbers.
```

:::recap
- A short burn is treated as an impulse: the velocity changes, the position doesn't, and the new conic follows from the [[vis-viva-equation|vis-viva equation]].
- A prograde burn at one apsis raises the other, and a retrograde burn lowers it; the burn point stays on the orbit. A radial burn raises one side, lowers the other and hardly changes the size; it's wasteful for nearly anything but small corrections.
- The Hohmann transfer uses an ellipse with $a_t = (r_1 + r_2)/2$, two prograde burns found from the vis-viva equation, and a coast of half the ellipse. LEO (400 km) to GEO costs $2.40 + 1.46 \approx 3.85\,\text{km/s}$ and takes 5.3 hours.
- Add up the $\Delta v$ of all the burns first, then pay for it once, with the rocket equation.
- For $r_2/r_1 \gtrsim 12$–$16$ a three-burn bi-elliptic transfer is slightly cheaper but much slower.
:::
