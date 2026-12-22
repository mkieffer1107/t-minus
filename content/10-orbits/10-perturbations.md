---
id: perturbations
title: "Perturbations: Real Orbits Drift"
summary: The small forces beyond point-mass gravity (the Earth's equatorial bulge, the upper atmosphere, the Moon, the Sun and sunlight), what each does to an orbit, and how missions fight them or put them to use.
minutes: 36
prereqs:
  - orbital-elements
  - aero-forces
exercises:
  - orbital-elements
  - aero-forces
objectives:
  - Compute the nodal regression caused by the Earth's oblateness
  - Find the inclination of a Sun-synchronous orbit at a given altitude
  - Estimate the orbital decay caused by drag and the Δv needed to counter it
  - Say which perturbation dominates in each altitude range
terms:
  - orbital-perturbation
  - j2-perturbation
  - nodal-regression
  - sun-synchronous-orbit
  - orbital-decay
  - station-keeping
  - apsidal-rotation
  - critical-inclination
notes: "dΩ/dt = −(3/2) J2 (R/p)² n cos i. SSO: +0.9856°/day. Critical inclination 63.4° (Molniya). ISS reboost
  and drag make-up as station-keeping budgets. Widget: sun-sync-designer. J2 = 1.08263e-3 with R = 6378.137 km.
  Densities are order-of-magnitude, hedged."
---

Left to itself, the International Space Station would come down. It loses something like 50 to 150 meters of altitude a day, depending on how active the Sun is, and every few weeks or months an engine burn lifts it back up. Nothing in the orbits we've drawn so far allows for that. The orbits of the [two-body problem](lesson:two-body-problem) are conics fixed in space, and a satellite on one would go around the same path forever.

The same Earth that drags the station down does something useful for weather and Earth-imaging satellites. It isn't quite round. It bulges at the equator, and the bulge slowly turns the planes of orbits. At the right inclination the turning keeps pace with the Sun, and then every picture of a given place is taken at the same local time of day, all year.

So real orbits drift, and every force that makes them drift is small next to the planet's main pull. Size is a poor guide to which of them matter, though. The force that will end the station's life is ten thousand times weaker than the one that turns its plane.

## A ranking of small forces

Everything in the Orbits part so far has assumed that the only force on a satellite is the planet's pull toward its center, $\mu/r^2$, as if all the planet's mass sat at one point. Any other acceleration, whatever causes it, is an [[orbital-perturbation]]. Here are the main ones at three heights (400 km; 20,200 km, where GPS flies; and GEO, at 35,786 km), with the drag row worked out for a satellite with a [[ballistic-coefficient]] of about $100\,\text{kg/m}^2$:

| Acceleration (m/s²) | 400 km | GPS | GEO |
|---|:--:|:--:|:--:|
| Point-mass gravity | 8.7 | 0.56 | 0.22 |
| Earth's oblateness ($J_2$) | $1\times10^{-2}$ | $5\times10^{-5}$ | $8\times10^{-6}$ |
| Moon (tidal) | $1\times10^{-6}$ | $5\times10^{-6}$ | $7\times10^{-6}$ |
| Sun (tidal) | $5\times10^{-7}$ | $2\times10^{-6}$ | $3\times10^{-6}$ |
| Air drag | $\sim10^{-6}$ | none | none |
| Sunlight pressure | $\sim10^{-7}$ | $\sim10^{-7}$ | $\sim10^{-7}$ |

The Moon and the Sun pull on a satellite far harder than those two rows say, but they pull on the Earth nearly as hard and in nearly the same direction, and the two fall toward them together. Only the difference between the pulls, the *tidal* part, changes the orbit, and that's what the table gives.

Now read down the 400 km column. The Earth's equatorial bulge, the row marked $J_2$, is far ahead of everything else, at about a thousandth of gravity itself. Drag, at around $10^{-6}\,\text{m/s}^2$, is ten thousand times weaker than the bulge, so you'd expect it hardly to matter. Yet drag is the one that brings satellites down.

That's because the direction of a force matters as much as its size. Drag always points against the velocity, so on every lap it takes a little energy out of the orbit, and nothing puts it back. The bulge pulls far harder, but over a lap its pulls give back what they take, and on average they leave the energy alone. What they do instead is turn the orbit in space or make its shape oscillate, and so do the Moon and the Sun. An orbit that turns can still be used. One that loses energy comes down, unless an engine keeps putting the energy back.

:::rule[Which force matters where]
- **Below about 600 km:** drag decides how long a satellite lives, and $J_2$ turns the orbit plane.
- **From 600 km up to medium Earth orbit (MEO), where GPS flies:** $J_2$ dominates, and drag fades with height until lifetimes run to decades or centuries.
- **GEO:** the Moon and the Sun tilt the orbit by roughly 0.8° a year, while sunlight pressure and the Earth's slightly non-circular equator push satellites east or west of their places. Holding a GEO satellite in place costs about 50 m/s a year, nearly all of it to undo the tilt.
:::

```problem
id: rank-perturbations
type: self
level: 1
prompts:
  - |
    Take two satellites, one at 400 km and one in geostationary orbit. For each, name the perturbation or perturbations that dominate, and say what each one does to the orbit over a few months.
  - |
    In low orbit, air drag gives an acceleration about ten thousand times smaller than the one from the Earth's oblateness. Explain why drag is nevertheless the perturbation that ends a low satellite's life. Then say which perturbations matter for a satellite in geostationary orbit, and what they do.
rubric:
  - In LEO the oblateness ($J_2$) is the largest perturbation and turns the orbit plane (nodal regression) and the line of apsides; drag is small but drains energy steadily
  - Drag always opposes the motion, so it removes energy on every orbit and the semi-major axis shrinks until reentry; the other forces mostly rotate the orbit or make it oscillate without a net loss of energy
  - At GEO the tidal pulls of the Moon and Sun tilt the orbit by about 0.8° a year and sunlight pressure matters; there is no drag
solution: |
  At 400 km the Earth's equatorial bulge, $J_2$, gives by far the biggest perturbing acceleration, about $10^{-2}\,\text{m/s}^2$. Over months it swings the orbit plane around (that's nodal regression, about 5° a day for the ISS) and turns the ellipse within its plane. What it doesn't do, on average, is change the orbit's energy, so on its own it never brings anything down.

  Drag is only about $10^{-6}\,\text{m/s}^2$, but it always pushes against the velocity, so it takes a little energy away on every orbit and never gives any back. The semi-major axis shrinks steadily, the satellite sinks into denser air, and the decay speeds up until it reenters.

  In GEO there's no air at all. Up there the tidal pulls of the Moon and the Sun are about as big as $J_2$, and they tilt the orbit by about 0.8° a year. Sunlight pressure matters too, for satellites with large solar panels.
```

## The bulge that turns orbits

The Earth spins once a day, and so it's flattened: its equatorial radius is 6,378 km and its polar radius 21 km less. That leaves a slight ring of extra mass around the equator, and a satellite in low orbit passes a few hundred kilometers above it twice on every lap, about thirty times a day.

The gravity of a body that isn't a perfect sphere is written as the point-mass pull plus a series of corrections, and for the Earth the first and by far the largest is the one for the flattening. Its size is a pure number, $J_2 = 1.0826\times10^{-3}$, and the bulge's effect on orbits is called the [[j2-perturbation]] after it. So what does it do?

:::think
Picture a satellite on an orbit tilted to the equator. For half of each lap it's north of the equator and the bulge pulls it slightly down toward the equatorial plane; for the other half it's south and the bulge pulls it slightly up. Both pulls try to twist the orbit toward lying flat in the equator, and averaged over many laps they add up to a steady torque on the orbit's angular momentum vector, roughly at right angles to it. What does a spinning top do when you push its axis sideways?

---

It doesn't fall over in the direction you push. Its axis swings around, at right angles to the push, and that's [[precession]]. The orbit's angular momentum vector does the same. It keeps its tilt from the Earth's axis, so the inclination doesn't change, but it swings slowly around the axis and the plane swings with it. The line of nodes turns, so the [[right-ascension-of-ascending-node]] drifts. For a prograde orbit the drift is westward, against the satellite's direction of motion, and it's called [[nodal-regression]].
:::

::figure[The bulge pulls the northern half of an inclined orbit down toward the equator and the southern half up. Like a top pushed sideways, the orbit doesn't tip over: its angular momentum $\mathbf h$ swings around the spin axis at a fixed tilt, and the line of nodes turns westward.]{src="figures/perturbations-bulge-twist.svg" alt="Side view of the Earth, its flattening exaggerated, with an orbit inclined to the equator. At the orbit's northernmost point the bulge pulls the satellite down toward the equatorial plane, and at its southernmost point it pulls it up. The two pulls try to twist the orbit into the equator. The orbit's angular momentum vector h, perpendicular to the orbit plane, does not tip over; it swings slowly around the Earth's spin axis on a cone, keeping its tilt, so the line of nodes turns westward."}

## How fast the node moves

The full derivation of the rate uses Lagrange's planetary equations, which say how each orbital element drifts under a small force, and they're more machinery than we need. I'd rather get every factor but the number in front from a torque and an angular momentum, and let the box below supply the number.

The trick is that the node moves slowly, a few degrees a day against fifteen or so laps, so over many laps the satellite might as well be smeared into a ring of mass along its orbit. A spinning ring under a steady torque is a gyroscope, and it precesses at the torque divided by the angular momentum that has to swing around. Let's find those two, for a circular orbit of radius $a$.

First the torque. The bulge's pull must be proportional to the extra mass, which is what $J_2$ measures, and it must fade with distance faster than the main pull, because from far away a flattened Earth looks more and more like a sphere. It fades two powers of $r$ faster (the box shows its potential going as $1/r^3$, against $1/r$ for the point mass), so as a fraction of the main pull it's about $J_2(R/a)^2$, with $R$ the equatorial radius. Multiply by the main pull per unit mass, $\mu/a^2$, and by a lever arm of about $a$, and the torque per unit mass is of order

$$J_2\left(\frac{R}{a}\right)^2\frac{\mu}{a^2}\times a = \frac{J_2\,\mu R^2}{a^3}$$

It must also vanish at two tilts. An equatorial orbit lies in the bulge's plane and is pulled equally from every side. A polar orbit is pulled toward the equator, but every such pull lies in the orbit's own plane, and a force in the plane can't twist the plane. The careful calculation gives a factor $\sin i\cos i$, which has both zeros:

$$\tau \sim \frac{J_2\,\mu R^2}{a^3}\sin i\cos i$$

Now the angular momentum. At the [[circular-orbit-speed]] $v = \sqrt{\mu/a}$ it's $h = av = \sqrt{\mu a}$ per unit mass, or, with the [[mean-motion]] $n = \sqrt{\mu/a^3}$ from [Kepler's equation](lesson:keplers-equation), $h = na^2$ (since $\sqrt{\mu/a^3}\,a^2 = \sqrt{\mu a}$). Only part of it has to move. $\mathbf h$ is tilted from the spin axis by $i$ and swings around that axis on a cone, so its component along the axis, $h\cos i$, stays put and only $h\sin i$ goes around. The node turns at the torque divided by that:

$$\dot\Omega \sim \frac{\tau}{h\sin i} = \frac{J_2\,\mu R^2\sin i\cos i/a^3}{na^2\sin i}$$

The $\sin i$ cancels, and to tidy what's left, split off $\mu/a^3$, which is $n^2$ by the definition of $n$:

$$\begin{aligned} \dot\Omega &\sim \frac{J_2 R^2\cos i}{na^2}\cdot\frac{\mu}{a^3} = \frac{J_2 R^2\cos i}{na^2}\,n^2 \\ &= J_2\left(\frac{R}{a}\right)^2 n\cos i \end{aligned}$$

Look at what happened to the inclination. The torque vanishes for an equatorial orbit, but so does the part of $\mathbf h$ that has to swing around, and the two zeros cancel. That's why only $\cos i$ is left, and why the drift is fastest for orbits close to the equator. The number in front and the sign need the average done properly, which for a circular orbit takes a few more lines.

:::derivation[The factor of 3/2, for a circular orbit]
Per unit mass, the bulge adds to the potential energy the term

$$\Phi_2 = \frac{\mu J_2 R^2}{r^3}\cdot\frac{3\sin^2\phi - 1}{2}$$

where $\phi$ is the latitude. It's lowest at the equator, where $3\sin^2\phi - 1$ is $-1$, so it draws mass toward the equatorial plane.

On a circular orbit of radius $a$, a satellite that has gone an angle $u$ from the ascending node is at $\sin\phi = \sin i\,\sin u$ (at $u = 90°$ that's latitude $i$, its farthest north). The average of $\sin^2 u$ over a lap is $\tfrac12$, so the average of $3\sin^2\phi - 1$ is $\tfrac32\sin^2 i - 1$, and the ring's average energy is

$$\begin{aligned} \langle\Phi_2\rangle &= \frac{\mu J_2 R^2}{2a^3}\left(\frac32\sin^2 i - 1\right) \\ &= \frac{\mu J_2 R^2}{4a^3}\left(3\sin^2 i - 2\right) \end{aligned}$$

A torque is the change in energy per unit angle of turning. Tilting the ring by $di$ about its line of nodes changes its energy by $(\partial\langle\Phi_2\rangle/\partial i)\,di$, and the derivative of $3\sin^2 i$ is $6\sin i\cos i$, so the torque has the size

$$\begin{aligned} \left|\frac{\partial\langle\Phi_2\rangle}{\partial i}\right| &= \frac{6\,\mu J_2 R^2}{4a^3}\sin i\cos i \\ &= \frac32\,\frac{\mu J_2 R^2}{a^3}\sin i\cos i \end{aligned}$$

and it acts to lower $i$, since a flatter ring has less energy. Dividing by $na^2\sin i$ as before gives $|\dot\Omega| = \tfrac32 J_2 (R/a)^2 n\cos i$, and a prograde orbit responds with a westward drift of the node, which is the minus sign.

For an eccentric orbit the average of $1/r^3$ is $1/[a^3(1-e^2)^{3/2}]$ and $h$ gains a factor $\sqrt{1-e^2}$. Together they put $(1-e^2)^2$ in the denominator, which turns $a^2$ into $p^2$.
:::

:::key[Nodal regression]
$$\frac{d\Omega}{dt} = -\frac32\,J_2\left(\frac{R}{p}\right)^2 n\cos i$$

Here $R$ is the equatorial radius, $p = a(1 - e^2)$ the [[semi-latus-rectum]] and $n$ the [[mean-motion]]. For a circular orbit $p = a$.
:::

$J_2$ and $(R/p)^2$ are pure numbers, so the rate has the units of $n$, radians per second. It fades fast with height: $(R/a)^2$ times an $n$ that goes as $a^{-3/2}$ makes $(R/a)^{3.5}$. It's largest near the equator and zero for polar orbits ($\cos i = 0$). And for a retrograde orbit ($i > 90°$) the cosine is negative, so the node moves eastward.

Try it on the space station: a circular orbit at 400 km, so $a = 6{,}778\,\text{km}$, inclined at $51.64°$. Then $n = \sqrt{\mu/a^3} = 1.131\times10^{-3}\,\text{rad/s}$, $(R/a)^2 = (6{,}378/6{,}778)^2 = 0.8855$ and $\cos 51.64° = 0.6206$, so

$$\begin{aligned} \dot\Omega &= -1.5 \times 1.0826\times10^{-3} \times 0.8855 \times 1.131\times10^{-3} \times 0.6206 \\ &= -1.01\times10^{-6}\,\text{rad/s} \approx -5.0°\text{/day} \end{aligned}$$

where the last step multiplies by 86,400 seconds per day and $180/\pi$ degrees per radian. At 5° a day the station's plane goes all the way around in about 72 days.

That's behind something from [the launch-windows lesson](lesson:launch-windows): the station's windows come about 24 clock minutes earlier each day. The Earth turns 360° in a sidereal day of 1,436 minutes, a quarter of a degree a minute, so a plane that has slid 5° west is reached $5/0.25 = 20$ minutes sooner. The other 4 minutes would be there anyway, because the Earth turns once in 23 h 56 min, not in 24 h.

```problem
id: nodal-rate
level: 1
quick: true
cases:
  - {body: Earth, mu: 398600, R: 6378, J2: 0.0010826}
  - {body: Mars, mu: 42830, R: 3396, J2: 0.001956}
params:
  z: {range: [300, 1200], step: 50}
  i: {range: [20, 80], step: 1}
derived:
  a: R + z
  n: sqrt(mu / a^3)
  q: (R / a)^2
  rate: -1.5 * J2 * q * n * cosd(i)
  dpd: deg(rate) * 86400
prompts:
  - |
    A satellite is in a circular orbit ${{z}}\,\text{km}$ above {{body}}, inclined at ${{i}}°$. For {{body}}, the equatorial radius is $R = {{R}}\,\text{km}$, $\mu = {{mu}}\,\text{km}^3/\text{s}^2$ and $J_2 = {{J2}}$. How fast does the orbit's ascending node move, in degrees per day? (A negative rate means westward.)
  - |
    Find the nodal regression rate, in °/day, for a circular orbit ${{z}}\,\text{km}$ up and inclined at ${{i}}°$ around {{body}} (equatorial radius $R = {{R}}\,\text{km}$, $\mu = {{mu}}\,\text{km}^3/\text{s}^2$, $J_2 = {{J2}}$). Give a negative number for westward motion.
answer: dpd
unit: °/day
hints:
  - For a circular orbit $p = a = R + z$. Work out the mean motion $n = \sqrt{\mu/a^3}$ in rad/s.
  - The formula gives radians per second. Convert to degrees per day at the end.
solution: |
  The orbit is circular, so $p = a$, measured from the center: $a = {{a}}\,\text{km}$. With $\mu$ in km³/s² and $a$ in km, the mean motion comes out in rad/s, $n = \sqrt{\mu/a^3} = {{n:e4}}\,\text{rad/s}$, and the size factor is $(R/a)^2 = {{q:4}}$. Put them into the regression formula:

  $$\dot\Omega = -\tfrac32 J_2 \left(\frac{R}{a}\right)^2 n\cos i = {{rate:e2}}\,\text{rad/s}$$

  That's radians per second. A day has $86{,}400\,\text{s}$ and a radian is $180/\pi$ degrees, so multiplying by both, before rounding, gives $\dot\Omega = {{dpd:3}}°/\text{day}$. It's negative, westward, as it has to be for a prograde orbit.
```

## The ellipse turns too

The bulge also turns an elliptical orbit within its own plane, so the line of apsides rotates and the [[argument-of-periapsis]] $\omega$ drifts. That's [[apsidal-rotation]]. The same kind of averaging, applied to the orbit's shape instead of its tilt, gives the rate; the derivation is longer, and I'll just quote the result:

$$\frac{d\omega}{dt} = \frac34\,J_2\left(\frac{R}{p}\right)^2 n\,(4 - 5\sin^2 i)$$

For an equatorial orbit the bracket is 4 and the periapsis moves forward, and that much we can see without any averaging. In the equatorial plane the bulge's extra pull falls off as $1/r^4$, so gravity as a whole weakens with distance a little faster than $1/r^2$. In [conic orbits](lesson:conic-orbits) we saw that an orbit closes on itself because the pull is an exact inverse square. In a field that weakens slightly faster, the satellite needs a little more than a full turn to get from one periapsis to the next, so each periapsis lands a little farther around than the last.

Tilt the orbit and the bracket shrinks. At $\sin^2 i = 4/5$ it's zero, and beyond that the periapsis moves backward. So at $\sin i = \sqrt{0.8}$, which is $i = 63.4°$, the ellipse doesn't turn at all. That's the [[critical-inclination]].

The Soviet Union put it to use. It needed communication satellites for its high northern latitudes, where a satellite over the equator sits too low in the sky, and its Molniya satellites flew highly eccentric 12-hour orbits inclined at close to 63.4°, now called the [[molniya-orbit]]. A satellite moves slowly near apogee, so each one hung high over the northern hemisphere for hours, and at any other inclination the apogee would have wandered south.

```problem
id: apsidal-molniya
level: 2
params:
  i: {choice: [45, 50, 55, 60, 70, 75]}
  e: {range: [0.68, 0.74], step: 0.01}
derived:
  mu: 398600
  R: 6378
  J2: 0.0010826
  a: 26560
  p: a * (1 - e^2)
  n: sqrt(mu / a^3)
  br: 4 - 5 * sind(i)^2
  wdot: 0.75 * J2 * (R / p)^2 * n * br
  dpd: deg(wdot) * 86400
  yr: dpd * 365.25
prompt: |
  A Molniya-type orbit has $a = 26{,}560\,\text{km}$ and $e = {{e}}$, but by mistake it was launched at $i = {{i}}°$ instead of $63.4°$. How fast does its argument of perigee drift, in degrees per day? Give a positive number if the perigee moves forward, in the direction of flight, and a negative one if it moves backward. ($\mu = 398{,}600\,\text{km}^3/\text{s}^2$, $R = 6{,}378\,\text{km}$, $J_2 = 1.0826\times10^{-3}$.)
answer: dpd
unit: °/day
tolerance: 0.03
hints:
  - Use $p = a(1 - e^2)$. A high eccentricity makes $p$ much smaller than $a$, and that makes the effect stronger.
  - $\dot\omega = \tfrac34 J_2 (R/p)^2 n (4 - 5\sin^2 i)$.
solution: |
  The eccentricity is high, so start with $p$, which comes out much smaller than $a$: $p = 26{,}560(1 - {{e}}^2) = {{p:5}}\,\text{km}$. The mean motion depends only on $a$, $n = {{n:e4}}\,\text{rad/s}$, and the inclination bracket is $4 - 5\sin^2 {{i}}° = {{br}}$. Then

  $$\dot\omega = \tfrac34 J_2\left(\frac{R}{p}\right)^2 n\,(4 - 5\sin^2 i) = {{wdot:e3}}\,\text{rad/s} = {{dpd:4}}°/\text{day}$$

  That looks small, but over a year it comes to ${{yr:3}}°$, enough to swing the apogee away from the latitudes the satellite was meant to serve. At $63.4°$ the bracket would have been zero and the perigee would have stayed put.
```

## Sun-synchronous orbits

So far the bulge has been a nuisance. But its drift is predictable, and the rate depends on the inclination, so we can pick the rate we want. One rate in particular is worth picking.

The Earth goes around the Sun once in 365.24 days, so the direction to the Sun swings eastward against the stars by

$$\frac{360°}{365.24\ \text{days}} \approx 0.9856°\ \text{per day}$$

An orbit plane fixed in space faces the Sun squarely in one season and is edge-on to it a quarter of a year later, so the lighting under the satellite changes all year. If instead the node moved eastward at exactly 0.9856° a day, the plane would turn with the Sun and keep the same angle to it in every season. That's a [[sun-synchronous-orbit]].

::figure[Seen from above the Earth's orbit, at four points in the year: a plane fixed in space (left) and a Sun-synchronous plane (right), which turns once a year with the Earth.]{src="figures/perturbations-sun-sync.svg" alt="Two views from above the Earth's orbit, each showing the Earth at four points of its year around the Sun with a satellite's orbit plane seen edge-on. On the left the plane is fixed in space: it faces the Sun squarely in one season and is edge-on to it a quarter of a year later. On the right, a Sun-synchronous plane turns by about one degree a day, once a year, and so keeps the same angle to the Sun in every season."}

Can the bulge supply that? The regression rate for a circular orbit,

$$\dot\Omega = -\frac32 J_2\left(\frac{R}{a}\right)^2 n\cos i$$

is westward for every prograde orbit, so to get an eastward drift we need $\cos i < 0$: a retrograde orbit, going around slightly against the Earth's spin. How far past 90°? The station gives a guess. At 400 km its node moved 5.0° a day with $\cos i = 0.6206$, so with $|\cos i| = 1$ it would move about $5.0/0.6206 \approx 8°$ a day. We want about 1°, an eighth of that, so $\cos i \approx -1/8$ and $i \approx 97°$.

To do it properly, set $\dot\Omega$ equal to the Sun's rate in radians per second, $\dot\Omega_\text{SSO} = 2\pi/(365.24 \times 86{,}400\,\text{s}) = 1.991\times10^{-7}\,\text{rad/s}$, and solve for $\cos i$:

$$\cos i = -\frac{\dot\Omega_\text{SSO}}{\tfrac32 J_2 (R/a)^2 n}$$

In the figure below, pick an altitude and slide the inclination until the plane holds its angle to the Sun all year.

::widget{name="sun-sync-designer"}

:::example[A 700 km Earth-imaging orbit]
What inclination makes a circular orbit at 700 km Sun-synchronous?

---

Measured from the center, $a = 6{,}378 + 700 = 7{,}078\,\text{km}$, so with $\mu$ in km³/s² the mean motion is $n = \sqrt{398{,}600/7{,}078^3} = 1.060\times10^{-3}\,\text{rad/s}$, and $(R/a)^2 = (6{,}378/7{,}078)^2 = 0.8120$. Then

$$\begin{aligned} \cos i &= -\frac{1.991\times10^{-7}}{1.5 \times 1.0826\times10^{-3} \times 0.8120 \times 1.060\times10^{-3}} \\ &= -0.1424 \quad\Longrightarrow\quad i = 98.2° \end{aligned}$$

That's a degree further from polar than our guess at 400 km, as it should be: higher up the bulge's grip is weaker, so the orbit has to tilt further from 90° to get the same rate.

Now every daytime pass over a given latitude happens at the same local solar time, all year, and by choosing which way the plane faces the Sun at the start we choose that time. Imaging satellites often cross the equator at around 10:30 in the morning, when the shadows are long enough to show relief and the afternoon clouds haven't formed yet. Dawn–dusk orbits follow the line between day and night and stay almost permanently in sunlight, which makes the solar panels and the thermal design simpler.
:::

The price is paid at launch. A 98° orbit is retrograde, so instead of being helped by the Earth's eastward spin the rocket has to cancel it, as we saw in [the launch-windows lesson](lesson:launch-windows). The [orbit zoo](lesson:orbit-zoo) puts the Sun-synchronous orbit beside the other orbits that missions choose for a purpose.

```problem
id: sso-inclination
level: 2
cases:
  - {body: Earth, mu: 398600, R: 6378, J2: 0.0010826, yr: 365.2422}
  - {body: Mars, mu: 42830, R: 3396, J2: 0.001956, yr: 686.98}
params:
  z: {range: [250, 1000], step: 50}
derived:
  a: R + z
  n: sqrt(mu / a^3)
  q: (R / a)^2
  wsun: 2 * pi / (yr * 86400)
  ci: -wsun / (1.5 * J2 * q * n)
  i: acosd(ci)
prompts:
  - |
    You're designing a Sun-synchronous circular orbit ${{z}}\,\text{km}$ above {{body}}. {{body}} goes around the Sun once every ${{yr:5}}$ Earth days, and its equatorial radius is $R = {{R}}\,\text{km}$, with $\mu = {{mu}}\,\text{km}^3/\text{s}^2$ and $J_2 = {{J2}}$. What inclination does the orbit need, in degrees?
  - |
    What inclination makes a circular orbit ${{z}}\,\text{km}$ above {{body}} Sun-synchronous? The planet's year lasts ${{yr:5}}$ Earth days; its equatorial radius is $R = {{R}}\,\text{km}$, $\mu = {{mu}}\,\text{km}^3/\text{s}^2$, $J_2 = {{J2}}$.
answer: i
unit: °
abs: 0.1
hints:
  - The node has to go around once in each of the planet's years, so its rate is $2\pi/(\text{year in seconds})$ rad/s.
  - Set $-\tfrac32 J_2 (R/a)^2 n\cos i$ equal to that rate and solve for $\cos i$.
solution: |
  The node has to make one full turn, $2\pi$ radians, in one of the planet's years, so the rate it needs is $\dot\Omega = 2\pi/({{yr:5}} \times 86{,}400) = {{wsun:e4}}\,\text{rad/s}$.

  Next the orbit: $a = {{a}}\,\text{km}$, $n = {{n:e4}}\,\text{rad/s}$ and $(R/a)^2 = {{q:4}}$. Set the regression rate equal to the rate we need and solve for $\cos i$:

  $$\cos i = -\frac{ {{wsun:e4}} }{1.5 \times {{J2}} \times {{q:4}} \times {{n:e4}} } \approx {{ci:4}} \quad\Longrightarrow\quad i = {{i:4}}°$$

  The cosine is negative, so the orbit is slightly retrograde, which it has to be for the node to move eastward. (Mars, with its longer year and larger $J_2$, needs only a few degrees beyond polar.)
```

## Drag, decay and station-keeping

Now the force that actually ends satellites' lives. From [aerodynamic forces](lesson:aero-forces), drag decelerates a body at

$$a_D = \frac{q}{\beta}, \qquad q = \tfrac12\rho v^2, \qquad \beta = \frac{m}{C_D A}$$

with $q$ the [[dynamic-pressure]] and $\beta$ the [[ballistic-coefficient]]. Force times speed is the rate of doing work, so per kilogram, drag drains the orbit's energy at

$$\dot\varepsilon = -\frac{q}{\beta}\,v = -\frac{\rho v^3}{2\beta}$$

The obvious guess is that this slows the satellite down until it falls.

:::think
For a nearly circular orbit the [[specific-orbital-energy]] is $\varepsilon = -\mu/2a$ (from [vis-viva](lesson:vis-viva)) and $v^2 = \mu/a$. Find $da/dt$. Then decide: as drag takes energy away, does the satellite slow down or speed up?

---

Differentiate the energy with respect to time. The derivative of $-1/a$ is $+\dot a/a^2$, so

$$\dot\varepsilon = \frac{\mu}{2a^2}\,\dot a \qquad\Longrightarrow\qquad \dot a = \frac{2a^2}{\mu}\,\dot\varepsilon$$

Put in the drag loss with $v^3 = (\mu/a)^{3/2}$. The 2s cancel, $a^2/a^{3/2}$ leaves $a^{1/2}$ and $\mu^{3/2}/\mu$ leaves $\mu^{1/2}$:

$$\dot a = -\frac{2a^2}{\mu}\cdot\frac{\rho}{2\beta}\left(\frac{\mu}{a}\right)^{3/2} = -\frac{\rho\sqrt{\mu a}}{\beta}$$

The orbit shrinks, and since $v = \sqrt{\mu/a}$, the satellite **speeds up**. It loses energy, but it also falls. On a circular orbit the kinetic energy per kilogram is $\mu/2a = -\varepsilon$ and the potential energy is $-\mu/a = 2\varepsilon$, so when drag lowers $\varepsilon$ by some amount, the potential energy drops by twice that, which is gravity doing twice as much work on the sinking satellite as drag takes away, and the kinetic energy rises by as much as the total fell.
:::

In SI units $\dot a$ comes out in meters per second: $(\text{kg/m}^3)(\text{m}^2/\text{s})/(\text{kg/m}^2) = \text{m/s}$. Denser air, or a smaller $\beta$, means faster decay.

This [[orbital-decay]] feeds on itself: a lower orbit meets denser air and sinks faster still, and the last hundred kilometers or so go in days. The hard part is $\rho$. Above 200 km the density depends on the Sun's ultraviolet output: that light heats the thin upper air, and a hotter upper atmosphere swells and puts more air at a given height. So the density there follows the Sun's 11-year cycle, changing about tenfold at 400 km, and jumps during solar storms. Rough values for the middle of the cycle are:

| Altitude (km) | Density (kg/m³) |
|:--:|:--:|
| 300 | $2\times10^{-11}$ |
| 400 | $3\times10^{-12}$ |
| 500 | $5\times10^{-13}$ |
| 600 | $1\times10^{-13}$ |
| 800 | $1\times10^{-14}$ |

:::example[Keeping the ISS up]
Take the ISS at 400 km ($a = 6{,}778\,\text{km}$), with $\beta \approx 150\,\text{kg/m}^2$ (very roughly, since it depends on how the solar arrays are turned) and $\rho = 3\times10^{-12}\,\text{kg/m}^3$. How much altitude does it lose each day, and how much $\Delta v$ a year does it need to hold its altitude?

---

**Decay rate.** In SI units, $\sqrt{\mu a} = \sqrt{3.986\times10^{14} \times 6.778\times10^6} = 5.20\times10^{10}\,\text{m}^2/\text{s}$, so

$$\begin{aligned} \dot a &= -\frac{3\times10^{-12} \times 5.20\times10^{10}}{150} \\ &= -1.04\times10^{-3}\,\text{m/s} \approx -90\,\text{m/day} \end{aligned}$$

after multiplying by 86,400 seconds in a day. That's inside the 50 to 150 meters a day we started with.

**Station-keeping budget.** To hold altitude, the engines have to cancel drag's deceleration, on average, all the time. The orbital speed is $v = \sqrt{\mu/a} = 7{,}669\,\text{m/s}$, so

$$a_D = \frac{\rho v^2}{2\beta} = \frac{3\times10^{-12} \times 7{,}669^2}{2 \times 150} = 5.9\times10^{-7}\,\text{m/s}^2$$

That's tiny, but it never stops, and over a year ($3.16\times10^7\,\text{s}$) it adds up to about $19\,\text{m/s}$. Visiting cargo ships do these reboosts, about a meter per second at a time.
:::

Holding an orbit against a slow drift with small, regular burns is called [[station-keeping]]. Satellites in the large low-orbit constellations do it almost continuously, with electric thrusters. GEO satellites do it all their working lives, mostly against the tilt from the Moon and the Sun, and a GEO satellite is usually retired when its station-keeping propellant runs out.

```problem
id: decay-formula
type: expression
level: 2
vars: {rho: [1e-13, 1e-11], mu: [3e14, 5e14], a: [6.6e6, 7.5e6], beta: [20, 300]}
prompt: |
  For a near-circular orbit, drag removes energy per unit mass at $\dot\varepsilon = -\rho v^3/(2\beta)$, the energy is $\varepsilon = -\mu/2a$, and $v^2 = \mu/a$. Using these, write the rate of change of the semi-major axis, $da/dt$, in terms of `rho`, `mu`, `a` and `beta`.
answer: -rho * sqrt(mu * a) / beta
answerTex: -\rho\sqrt{\mu a}/\beta
solution: |
  Differentiate the energy with respect to time. The derivative of $-1/a$ is $+\dot a/a^2$, so $\dot\varepsilon = \dfrac{\mu}{2a^2}\dot a$. Solve that for $\dot a$, put in the drag loss, and write $v^3$ as $(\mu/a)^{3/2}$:

  $$\dot a = \frac{2a^2}{\mu}\left(-\frac{\rho}{2\beta}\right)\left(\frac{\mu}{a}\right)^{3/2} = -\frac{\rho\,a^{1/2}\mu^{1/2}}{\beta} = -\frac{\rho\sqrt{\mu a}}{\beta}$$

  The 2s cancel, $a^2/a^{3/2}$ leaves $a^{1/2}$, and $\mu^{3/2}/\mu$ leaves $\mu^{1/2}$. Doubling $\beta$, with a denser or more streamlined satellite, halves the decay rate.
```

```problem
id: decay-per-day
level: 2
cases:
  - {z: 300, rho: 2e-11}
  - {z: 400, rho: 3e-12}
  - {z: 500, rho: 5e-13}
params:
  beta: {range: [30, 300], step: 10}
derived:
  a: (6378 + z) * 1000
  sq: sqrt(3.986e14 * a)
  adot: rho * sq / beta
  perday: adot * 86400
prompts:
  - |
    A satellite with a ballistic coefficient of ${{beta}}\,\text{kg/m}^2$ is in a circular orbit at ${{z}}\,\text{km}$, where the air density is about ${{rho:e1}}\,\text{kg/m}^3$. Roughly how many meters of altitude does it lose per day? ($\mu = 3.986\times10^{14}\,\text{m}^3/\text{s}^2$, $R = 6{,}378\,\text{km}$.)
  - |
    Estimate the daily decay, in meters, of a circular orbit at ${{z}}\,\text{km}$ ($\rho \approx {{rho:e1}}\,\text{kg/m}^3$) for a spacecraft with $\beta = {{beta}}\,\text{kg/m}^2$. ($\mu = 3.986\times10^{14}\,\text{m}^3/\text{s}^2$, $R = 6{,}378\,\text{km}$.)
answer: perday
unit: m
hints:
  - Use $\dot a = -\rho\sqrt{\mu a}/\beta$ with everything in SI units, so $a$ in meters.
solution: |
  Work in SI units throughout, so the radius goes in meters, measured from the center: $a = {{a:e4}}\,\text{m}$. Then $\sqrt{\mu a} = {{sq:e3}}\,\text{m}^2/\text{s}$, and the decay rate is

  $$|\dot a| = \frac{\rho\sqrt{\mu a}}{\beta} = {{adot:e3}}\,\text{m/s}$$

  A day is $86{,}400\,\text{s}$, so the orbit loses about ${{perday:3}}\,\text{m}$ of altitude per day. The density is the weak link, so the estimate is good only to within a factor of a few.
```

```problem
id: reboost-budget
level: 2
params:
  z: {choice: [350, 400, 450]}
  beta: {range: [50, 250], step: 10}
  yrs: {int: [1, 10]}
derived:
  rho: if(z == 350, 8e-12, if(z == 400, 3e-12, 1.2e-12))
  v: sqrt(3.986e14 / ((6378 + z) * 1000))
  aD: rho * v^2 / (2 * beta)
  dv: aD * 3.156e7 * yrs
prompts:
  - |
    A crewed station orbits at ${{z}}\,\text{km}$, where the density is about ${{rho:e1}}\,\text{kg/m}^3$, and its ballistic coefficient is ${{beta}}\,\text{kg/m}^2$. How much $\Delta v$, in m/s, must its station-keeping supply over ${{yrs}}$ year(s) to hold altitude? ($\mu = 3.986\times10^{14}\,\text{m}^3/\text{s}^2$, $R = 6{,}378\,\text{km}$, one year $= 3.156\times10^7\,\text{s}$.)
  - |
    Estimate the drag make-up $\Delta v$, in m/s, for ${{yrs}}$ year(s) at ${{z}}\,\text{km}$ ($\rho \approx {{rho:e1}}\,\text{kg/m}^3$) for a vehicle with $\beta = {{beta}}\,\text{kg/m}^2$. ($\mu = 3.986\times10^{14}\,\text{m}^3/\text{s}^2$, $R = 6{,}378\,\text{km}$, one year $= 3.156\times10^7\,\text{s}$.)
answer: dv
unit: m/s
hints:
  - Find the orbital speed first, then the drag deceleration $\rho v^2/(2\beta)$.
  - To hold altitude, the engines have to supply that deceleration for the whole time.
solution: |
  First the speed. The orbit's radius, in meters from the center, is $r = (6{,}378 + {{z}}) \times 1{,}000$, and $v = \sqrt{\mu/r} = {{v:5}}\,\text{m/s}$. Then drag's deceleration:

  $$a_D = \frac{\rho v^2}{2\beta} = \frac{ {{rho:e1}} \times {{v:5}}^2}{2 \times {{beta}} } \approx {{aD:e3}}\,\text{m/s}^2$$

  To hold altitude the engines have to cancel that, on average, the whole time. Over ${{yrs}}$ year(s) that's $\Delta v = a_D \times {{yrs}} \times 3.156\times10^7\,\text{s} = {{dv:3}}\,\text{m/s}$. At solar maximum the density, and the cost with it, can be several times higher.
```

:::recap
- A perturbation is any force beyond point-mass gravity. In LEO the $J_2$ bulge is the largest; drag is far smaller but steadily removes energy. In GEO the Moon and Sun tilt orbits by about 0.8° a year.
- Nodal regression is $\dot\Omega = -\tfrac32 J_2 (R/p)^2 n\cos i$: about $-5°$/day for the ISS, zero for polar orbits, and positive for retrograde ones.
- A Sun-synchronous orbit has the inclination that makes $\dot\Omega = +0.9856°$/day, about 98° in LEO, and so passes each latitude at fixed local solar times.
- The line of apsides stops rotating at the critical inclination of 63.4°, the inclination of the Molniya orbits.
- Drag decay follows $\dot a = -\rho\sqrt{\mu a}/\beta$, and the satellite speeds up as it sinks. Station-keeping cancels the decay with small regular burns, about 20 m/s a year for the ISS, depending strongly on solar activity.
:::
