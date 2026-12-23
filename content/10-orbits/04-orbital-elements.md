---
id: orbital-elements
title: Orbital Elements
summary: The six numbers that place an orbit in three-dimensional space, how to get them from a position and a velocity, and the path over the ground that follows from them.
minutes: 105
prereqs:
  - vis-viva
  - rotations-3d
exercises:
  - rotations-3d
  - reference-frames
  - conic-orbits
  - vis-viva
objectives:
  - Define the six classical orbital elements and say what each one controls
  - Write inclination, RAAN and argument of periapsis as a 3-1-3 sequence of rotations, and carry a position through them
  - Predict a ground track from the elements, with its latitude limits and its westward shift, and read an orbit back off a track
  - Outline the conversion from a state vector to elements, and compute the inclination and RAAN from one, in the right frame
practice:
  - finish-the-point-below
  - orbit-from-a-map
  - what-changed-overnight
  - lowest-inclination
  - refund-for-three-degrees
  - next-pass-over-the-dish
  - raan-from-state
terms:
  - orbital-elements
  - inclination
  - right-ascension-of-ascending-node
  - argument-of-periapsis
  - ground-track
  - ascending-node
  - orbital-state-vector
  - vernal-equinox
  - argument-of-latitude
notes: "Elements ↔ a 3-1-3 rotation sequence (callback to rotations-3d, including the gimbal-lock analog at
  i = 0). Widget: orbit-3d (built for this lesson): globe, a/e/i/Ω/ω sliders, ground-track panel. Algorithm for
  r,v → elements in a :::derivation, with a worked numerical example."
---

The International Space Station goes around the Earth on an orbit tilted at 51.6° to the equator, and nobody picked that number for scientific reasons. It's roughly the lowest inclination that Russian rockets launched from Baikonur, at 45.9° N, can reach while their spent stages still come down on Russian and Kazakh territory rather than on China. Yet a good deal follows from it. It decides which cities the station passes over, when a launch from Florida can reach it, and how much payload such a launch gives up by heading north-east instead of due east, which is the direction where the Earth's rotation helps most.

The inclination is one of six numbers that describe an orbit. Tracking networks publish orbits every day for tens of thousands of satellites and pieces of debris, and each entry comes down to six numbers and a time. From those six you can work out where the object will be at any moment, and which parts of the world it will pass over.

## Six numbers for an orbit

Why six? At any instant the spacecraft has a position $\mathbf{r}$ and a velocity $\mathbf{v}$, three numbers each. That pair is called the [[orbital-state-vector]], and it's enough, because from it we can integrate the equation of motion forward as far as we like. Nor can we get away with fewer, because all six can be chosen freely: put a spacecraft anywhere you like, give it any velocity you like, and it will follow some orbit.

The state vector is what a navigation system measures, but it's a poor description of an orbit. All six components change from one second to the next, and none of them means anything you can picture. Hand me a position of $(-4{,}833,\ 3{,}134,\ 4{,}711)\,\text{km}$ and a velocity to go with it, and I couldn't tell you by looking whether the orbit is round or stretched, steep or nearly flat. The classical [[orbital-elements]] repackage the same six degrees of freedom so that each one has a geometric meaning, and five of them stay constant on a two-body orbit.

Most of the elements are angles, so first we need a frame to measure them in. We'll use the geocentric equatorial frame. Its origin is at the Earth's center, its $z$ axis runs along the rotation axis toward the north, its $x$ axis points toward the [[vernal-equinox]] (the direction of the Sun at the March equinox, written ♈︎), and its $y$ axis completes a right-handed set. It doesn't turn with the Earth. To a good approximation it's fixed relative to the stars, which is why we choose it: an orbit left to itself stays fixed relative to the stars too.

| Element | Symbol | Sets | Range |
|:--|:--:|:--|:--:|
| [Semi-major axis](term:semi-major-axis) | $a$ | size (energy, period) | $> 0$ for ellipses |
| [Eccentricity](term:eccentricity) | $e$ | shape | $0 \le e < 1$ for ellipses |
| [Inclination](term:inclination) | $i$ | tilt of the plane | $0°$–$180°$ |
| [RAAN](term:right-ascension-of-ascending-node) | $\Omega$ | direction in which the plane is tilted | $0°$–$360°$ |
| [Argument of periapsis](term:argument-of-periapsis) | $\omega$ | position of periapsis within the plane | $0°$–$360°$ |
| [True anomaly](term:true-anomaly) | $\nu$ | present position of the spacecraft | $0°$–$360°$ |

Three of the six we already have from [conic orbits](lesson:conic-orbits): the semi-major axis and the eccentricity give the size and shape, and the true anomaly says where the spacecraft is on the orbit right now, measured from periapsis. The other three are angles that say how the orbit sits in space, and to define them we need one more idea, the node.

## The node and three angles

Here are the three new angles, and the node they're measured from, all drawn on one orbit.

::figure[The three angles that place an orbit in space. $\Omega$ lies in the equator, from the vernal equinox to the ascending node; $i$ is the tilt between the two planes at the node; $\omega$ and $\nu$ lie in the orbital plane, from the node to periapsis and from periapsis to the spacecraft.]{src="figures/orbital-elements-angles.svg" alt="The orbital elements drawn in three dimensions. The equatorial plane is a pale disk around the Earth, with the x axis pointing to the vernal equinox and the z axis to the north. The orbit, an ellipse, lies in a plane tilted to the equator; the part below the equator is dashed. The two planes meet along the line of nodes, and the ascending node is where the orbit rises through the equator. The angle Omega is measured in the equatorial plane from the vernal equinox to the ascending node; the inclination i is the angle between the two planes at the node; the argument of periapsis omega is measured in the orbital plane from the node to periapsis; and the true anomaly nu from periapsis to the spacecraft. The angular momentum vector h stands perpendicular to the orbital plane."}

Start where the two planes meet. Unless the orbital plane and the equatorial plane are the same plane, they cut each other along a line through the Earth's center, called the *line of nodes*. The spacecraft crosses the equator at the two ends of that line, once going north and once going south. The northbound crossing is the [[ascending-node]], and the angles are measured to it or from it.

The first angle is the tilt. The **[[inclination|inclination]]** $i$ is the angle between the orbital plane and the equator, or equally between the [[specific-angular-momentum|angular momentum]] $\mathbf{h}$, which stands perpendicular to the orbit, and the $z$ axis. Below 90° the orbit is prograde, going around eastward as the Earth's surface does, and above 90° it's retrograde.

The tilt alone doesn't say which way the plane leans. Tip a dinner plate by 30° and you still have to say which edge went down. The second angle says it, by giving the position of the ascending node. The **[[right-ascension-of-ascending-node|right ascension of the ascending node]]** (RAAN), $\Omega$, is the angle in the equatorial plane, measured eastward from ♈︎ to the ascending node.

Those two fix the plane. The third angle says which way the ellipse's long axis points within it. The **[[argument-of-periapsis|argument of periapsis]]** $\omega$ is the angle in the orbital plane, measured in the direction of motion, from the ascending node to periapsis.

Some real orbits look like this.

| Orbit | $a$ (km) | $e$ | $i$ |
|---|:--:|:--:|:--:|
| Geostationary | 42,164 | $\approx 0$ | $\approx 0°$ |
| ISS | $\approx 6{,}790$ | $\approx 0.0005$ | $51.6°$ |
| Molniya | $\approx 26{,}600$ | $\approx 0.74$ | $63.4°$ |

The geostationary orbit is a circle in the equator, and the station's is nearly a circle at the 51.6° we started with. The Molniya orbit is a long ellipse with $\omega = 270°$, which puts periapsis three quarters of the way around from the ascending node, at the orbit's southernmost point. Apogee, opposite it, is as far north as the orbit reaches, and that's where the satellite spends most of each orbit, moving slowly.

:::think
For two very common kinds of orbit, some of these angles stop meaning anything. Which angles, on which orbits, and why?

---

Each angle is measured from something, so look for orbits where the something is missing. If $i = 0$ the orbit lies in the equator, the two planes don't cross along any line, and there's no node. $\Omega$, which locates the node, is undefined, and so is $\omega$, which is measured from it. If $e = 0$ the orbit is a circle, which has no periapsis, so $\omega$ is undefined, and so is $\nu$, which is measured from periapsis.

A geostationary orbit is both, and loses three elements at once. Practitioners use combinations that stay defined. For a circular orbit that's the [[argument-of-latitude]] $u = \omega + \nu$, the angle from the node straight to the spacecraft, which never needed periapsis. For an orbit that's circular and equatorial it's the true longitude $\Omega + \omega + \nu$, from ♈︎ to the spacecraft. Orbit software uses non-singular sets of elements for the same reason.
:::

```problem
id: singular-elements
type: self
level: 2
prompt: |
  A flight-dynamics program reports that a geostationary satellite's RAAN jumped from 12° to 287° overnight, and that its argument of periapsis jumped by about the same amount in the opposite direction. No thruster was fired. Explain what has happened, and suggest a better quantity to monitor.
rubric:
  - For $i \approx 0$ the line of nodes is ill-defined, so tiny changes in a near-zero inclination swing $\Omega$ arbitrarily
  - $\omega$ is measured from the node, so it swings by the opposite amount; their sum, the direction of periapsis, has hardly moved
  - Monitor quantities that remain defined, for example $\Omega + \omega$ (the longitude of periapsis), $\Omega + \omega + \nu$, or the components of the inclination vector, $i\cos\Omega$ and $i\sin\Omega$
solution: |
  Almost nothing has happened to the orbit. What has jumped is the way we describe it. A geostationary satellite's inclination is a few hundredths of a degree or less. The ascending node is where the orbit crosses the equator going north, and when the orbit lies that close to the equator, the crossing point is extremely sensitive to small perturbations: when the tilt itself is down to a thousandth of a degree or so, tipping the plane by another thousandth can move the node a quarter of the way around the equator, and from 12° back to 287° is only 85°. So $\Omega$ swings wildly. And since $\omega$ is measured *from* the node, it swings back by nearly the same amount. Their sum $\Omega + \omega$, which gives the actual direction of periapsis, has hardly moved.

  So the people who fly nearly equatorial, nearly circular orbits watch quantities that stay well defined: the longitude of periapsis $\Omega + \omega$, the true longitude $\Omega + \omega + \nu$, or the inclination vector $(i\cos\Omega,\ i\sin\Omega)$. The trouble is the orbital counterpart of [[gimbal-lock]].
```

```problem
id: what-changed-overnight
type: self
level: 2
prompt: |
  You keep an eye on other people's satellites. Here is one of them in the catalog, on two days running:

  | | Monday | Tuesday |
  |---|:--:|:--:|
  | $a$ (km) | 6,878 | 6,978 |
  | $e$ | 0.0004 | 0.0143 |
  | $i$ | 97.4° | 97.4° |
  | $\Omega$ | 112.3° | 113.3° |
  | $\omega$ | 231° | 80° |

  (The $\Omega$ of this satellite creeps by about 1° every day without anyone's help, because the Earth isn't a perfect sphere.)

  Your manager has seen the last row and asks whether it's out of control. Write back. Say what the satellite did, in which direction its engine pushed and by about how much its speed changed, where on the orbit that happened, and whether the last row means anything. ($\mu = 398{,}600\,\text{km}^3/\text{s}^2$.)
rubric:
  - It made a burn along its direction of motion, since the orbit has grown. The lowest point is $6{,}978 \times (1 - 0.0143) \approx 6{,}878$ km from the center, the old radius, and the far side has gone up 200 km
  - The speed went up by about 54 m/s, by vis-viva at the burn point
  - The plane is the same ($i$ and $\Omega$, allowing for the usual degree), so none of the push was sideways
  - Monday's $\omega$ meant almost nothing, because the orbit was nearly a circle. Tuesday's does mean something, and says that the burn was made 80° past the ascending node
solution: |
  It isn't out of control. It fired its engine, once, on purpose as far as one can tell.

  Its orbit used to be very nearly a circle, $6{,}878\,\text{km}$ from the center all the way around. Now the lowest point is at $a(1 - e) = 6{,}978 \times 0.9857 \approx 6{,}878\,\text{km}$, the same as before, and the highest is at $a(1 + e) \approx 7{,}078\,\text{km}$. When one side of an orbit stays put and the opposite side goes up, the engine pushed forward, along the motion, at the side that stayed put. From vis-viva the speed there went from $\sqrt{\mu/6{,}878} \approx 7.613$ to $\sqrt{\mu\,(2/6{,}878 - 1/6{,}978)} \approx 7.667\,\text{km/s}$, about $54\,\text{m/s}$ more.

  The inclination hasn't changed, and $\Omega$ has only moved by its usual degree. So the plane is the same and nothing was spent on turning it.

  The jump in $\omega$ looks alarming and isn't. $\omega$ says where the lowest point is, and on Monday there hardly was one: on an orbit that round, the number can be anything. On Tuesday the orbit has a real lowest point, 80° past the ascending node, and since that's where the burn was made, the satellite was near the northern end of its orbit when it fired.

  It looks like the first half of a move to a higher orbit. I'd expect a second burn on the opposite side, to raise the low point too.
```

## Three rotations

There's a cleaner way to see what the three angles do, and it's also how a program turns elements into a position: draw the orbit first somewhere simple, where it's easy to write down, and then turn it into place.

The simple place is the orbit's own *perifocal* frame, with the orbit flat in the $x$–$y$ plane, the focus (the center of the Earth) at the origin and periapsis out along the $x$ axis. There the distance is given by the [[orbit-equation|orbit equation]] from [conic orbits](lesson:conic-orbits),

$$r = \frac{p}{1 + e\cos\nu}, \qquad p = \frac{h^2}{\mu}$$

and the position is that distance pointed at the angle $\nu$, so $\mathbf{r}_{pf} = r\,(\cos\nu,\ \sin\nu,\ 0)$.

The velocity takes more work. In [the two-body problem](lesson:two-body-problem) we split it into a radial part $\dot r$, along the line from the planet, and a transverse part $r\dot\nu$, across it. The transverse part is easy: the angular momentum per kilogram is $h = r^2\dot\nu$, so $r\dot\nu = h/r$, and the orbit equation for $1/r$ gives

$$v_\perp = \frac{h}{r} = \frac{h}{p}\,(1 + e\cos\nu)$$

The radial part, $\dot r$, is yours.

:::think
Differentiate the orbit equation with respect to time. Only $\nu$ changes, and $h = r^2\dot\nu$ will get rid of $\dot\nu$ for you at the end. What is $\dot r$, in terms of $h$, $p$, $e$ and $\nu$?

```formula
lhs: \dot r
answer: h * e * sin(nu) / p
vars: [h, p, e, nu]
symbols: {nu: \nu}
catch:
  - answer: -h * e * sin(nu) / p
    say: There are two minus signs on the way, one from the quotient and one from the cosine. After periapsis the spacecraft climbs.
  - answer: p * e * sin(nu) / (1 + e * cos(nu))^2
    say: That's how the distance changes with angle. You still have to multiply by how fast the angle changes.
```

---

By the chain rule,

$$\dot r = \frac{p\,e\sin\nu\;\dot\nu}{(1 + e\cos\nu)^2}$$

That looks messy until you notice that $p/(1 + e\cos\nu)^2$ is just $r^2/p$, the orbit equation squared and divided by $p$. Then the top has $r^2\dot\nu$ in it, which is $h$ again:

$$\dot r = \frac{(r^2\dot\nu)\,e\sin\nu}{p} = \frac{h}{p}\,e\sin\nu$$
:::

Both parts carry the factor $h/p$. Since $p = h^2/\mu$, that's $\mu/h$, and since $h = \sqrt{\mu p}$, it's $\sqrt{\mu/p}$.

Now point the two parts along the perifocal axes. The radial direction is $(\cos\nu, \sin\nu)$, and the transverse direction, a quarter turn ahead of it, is $(-\sin\nu, \cos\nu)$. So

$$
\begin{aligned}
v_x &= \dot r\cos\nu - v_\perp\sin\nu \\
&= \sqrt{\tfrac{\mu}{p}}\,\big[\,e\sin\nu\cos\nu - (1 + e\cos\nu)\sin\nu\,\big] \\[6pt]
v_y &= \dot r\sin\nu + v_\perp\cos\nu \\
&= \sqrt{\tfrac{\mu}{p}}\,\big[\,e\sin^2\nu + (1 + e\cos\nu)\cos\nu\,\big]
\end{aligned}
$$

In $v_x$ the two $e\sin\nu\cos\nu$ terms cancel, and in $v_y$ the $e\sin^2\nu$ and the $e\cos^2\nu$ add up to plain $e$. That leaves

$$\mathbf{r}_{pf} = \frac{p}{1 + e\cos\nu}\begin{pmatrix}\cos\nu\\ \sin\nu\\ 0\end{pmatrix}, \qquad \mathbf{v}_{pf} = \sqrt{\frac{\mu}{p}}\begin{pmatrix}-\sin\nu\\ e + \cos\nu\\ 0\end{pmatrix}$$

So the velocity is a vector of fixed length $\sqrt{\mu/p}$, always perpendicular to the radius, plus a constant vector $e\sqrt{\mu/p}$ along $y$. I wouldn't have guessed that the velocity on an ellipse could be that simple. On a circle the constant part vanishes and the speed is the circular speed all the way around. At periapsis, where $\nu = 0$, the velocity points along $y$, at right angles to the radius, with size $(1 + e)\sqrt{\mu/p} = (1 + e)\,h/p$, and since $r_p = p/(1 + e)$ that's $h/r_p$, just as the angular momentum requires.

Now we carry the orbit into place, with the rotation matrices of [rotations in 3-D](lesson:rotations-3d). Each turns a vector about one axis by an angle $\alpha$, by the right-hand rule:

$$R_x(\alpha) = \begin{bmatrix}1&0&0\\0&\cos\alpha&-\sin\alpha\\0&\sin\alpha&\cos\alpha\end{bmatrix}, \qquad R_z(\alpha) = \begin{bmatrix}\cos\alpha&-\sin\alpha&0\\\sin\alpha&\cos\alpha&0\\0&0&1\end{bmatrix}$$

Start with the perifocal frame lying on top of the equatorial one, so that the orbit is flat in the equator with periapsis on the $x$ axis. Then make three turns.

First, turn the orbit about $z$ by $\omega$. Periapsis is now an angle $\omega$ ahead of the $x$ axis, which is about to become the line of nodes.

Second, tilt the orbit by $i$ about the $x$ axis, hinging it on the line of nodes. The half that was at positive $y$ rises above the equator, and since the spacecraft goes around counterclockwise, it enters that half as it crosses the positive $x$ axis. So the positive $x$ axis is the ascending node, as we wanted.

Third, turn the whole thing about $z$ by $\Omega$, which swings the line of nodes around the equator from ♈︎ to where it belongs.

Each of these turns is about a fixed axis of the equatorial frame, and in [rotations in 3-D](lesson:rotations-3d) we found that a turn about a fixed reference axis multiplies on the left. So the first turn sits next to the vector and the last one goes on the outside:

$$\mathbf{r} = R_z(\Omega)\,R_x(i)\,R_z(\omega)\;\mathbf{r}_{pf}$$

and the velocity goes through the same three matrices. Read from left to right, the same product is three turns about the orbit's own axes as they stand after each turn: $\Omega$ about $z$, then $i$ about the line of nodes, then $\omega$ about the orbit's normal.

The axes are $z$, $x$, $z$, a 3-1-3 sequence of [[euler-angles|Euler angles]], and every three-angle sequence breaks down at some value of its middle angle. For yaw, pitch and roll it was a pitch of 90°. Here it's $i = 0$ (or 180°). With $i = 0$ the first and last turns are about the same axis, so they simply add, and only their sum $\Omega + \omega$ means anything. So the trouble we met at $i = 0$ in the last section is a case of gimbal lock.

The figure puts all of this on a globe. Move the angle sliders one at a time: $\Omega$ swings the node around the equator, $i$ tilts the plane about the line of nodes, and $\omega$ turns the ellipse within its plane. The map underneath shows the ground track, which we'll come to at the end of the lesson.

::widget{name="orbit-3d"}

## Latitude on an orbit

One piece of that matrix product is worth working out by hand, because it gives the latitude, which is what draws the ground track. Follow the spacecraft through the three turns. The first turn adds $\omega$ to its angle, taking $(r\cos\nu,\ r\sin\nu,\ 0)$ to $(r\cos u,\ r\sin u,\ 0)$, where $u = \omega + \nu$ is the [[argument-of-latitude]], the angle from the node to the spacecraft. Two turns are left, the tilt $R_x(i)$ and the swing $R_z(\Omega)$.

:::think
Take it through those two. The latitude $\phi$ (the geocentric one, the angle of $\mathbf{r}$ above the equator) follows from how high the spacecraft ends up above the equatorial plane, because that height is $r\sin\phi$. So what is $\sin\phi$?

```formula
lhs: \sin\phi
answer: sin(i) * sin(u)
vars: [i, u]
catch:
  - answer: sin(i) * cos(u)
    say: Try it at the node, where u is zero. The spacecraft is crossing the equator there.
  - answer: cos(i) * sin(u)
    say: Try it on an orbit that lies in the equator. This gives it a latitude. Which row of the matrix is the height?
```

---

The tilt leaves the $x$ component alone and shares the $y$ component out between $y$ and $z$, and its bottom row gives a height $z = (r\sin u)\sin i$. The last turn is about $z$, and a turn about $z$ can't change a height. So

$$z = r\,\sin i\,\sin(\omega + \nu) = r \sin i \sin u$$

The same height is $r\sin\phi$. Set the two equal and $r$ cancels, which leaves $\sin\phi = \sin i\sin u$.
:::

:::key[Latitude on an orbit]
$$\sin\phi = \sin i \,\sin u$$

The latitude oscillates between $\pm i$ (or $\pm(180° - i)$ for retrograde orbits), reaching its extremes a quarter of a revolution from the ascending node.
:::

The radius has dropped out, so the latitude depends only on how far around the orbit the spacecraft has gone and on how steeply the plane is tilted. Try it on the station. Thirty degrees past its ascending node, $\sin\phi = \sin 51.6° \times \sin 30° = 0.784 \times 0.5 = 0.392$, a latitude of 23°. A quarter of the way around, $\sin u = 1$ and the latitude is the full 51.6°.

```problem
id: latitude-on-orbit
level: 1
quick: true
params:
  inc: {range: [20, 120], step: 1}
  u: {range: [20, 160], step: 5}
derived:
  s: sind(inc) * sind(u)
  phi: asind(s)
  lim: if(inc <= 90, inc, 180 - inc)
prompts:
  - |
    A satellite on an orbit inclined at ${{inc}}°$ is ${{u}}°$ past its ascending node (argument of latitude $u = {{u}}°$). What is its geocentric latitude, in degrees?
  - |
    Find the latitude of the point beneath a spacecraft whose orbit has $i = {{inc}}°$, at the moment when its argument of latitude is ${{u}}°$.
answer: phi
unit: °
abs: 0.3
hints:
  - $\sin\phi = \sin i \sin u$.
solution: |
  The latitude depends only on the tilt of the orbit and on how far around from the node the satellite has gone:

  $$\sin\phi = \sin {{inc}}° \times \sin {{u}}° = {{s:4}} \quad\Longrightarrow\quad \phi = {{phi:3}}°$$

  The track never goes beyond $\pm{{lim}}°$, which it reaches at $u = 90°$, a quarter of the way around from the node.
```

```problem
id: finish-the-point-below
level: 2
params:
  inc: {choice: [28.5, 51.6, 63.4, 74, 97.6]}
  O: {range: [10, 350], step: 10}
  u: {choice: [35, 50, 65, 115, 130, 145, 160, 205, 220, 240, 290, 305, 325]}
  G: {range: [5, 355], step: 10}
derived:
  x: cosd(u)
  y: sind(u) * cosd(inc)
  zz: sind(u) * sind(inc)
  phi: asind(zz)
  al: mod(atan2(y, x) * 180 / pi, 360)
  lam: mod(O + al - G, 360)
require: [lam > 4, lam < 356]
prompt: |
  This one is half done, and you finish it.

  A satellite is on a circular orbit with an inclination of ${{inc}}°$, and its ascending node is at $\Omega = {{O}}°$. At this moment it's ${{u}}°$ past the node. Which point of the Earth is it above? To put a longitude on it you also need to know how far the Earth has turned: right now the Greenwich meridian is ${{G}}°$ east of ♈︎.

  **First,** the satellite in its own flat orbit, with the node along $x$, is at $r\,(\cos {{u}}°,\ \sin {{u}}°,\ 0)$. Tilt that by $i$ about the $x$ axis:

  $$R_x({{inc}}°)\begin{pmatrix}\cos {{u}}°\\ \sin {{u}}°\\ 0\end{pmatrix} \approx \begin{pmatrix} {{x:.4f}} \\ {{y:.4f}} \\ {{zz:.4f}} \end{pmatrix}$$

  **Second,** the last of those is $\sin\phi$, so the latitude is $\phi \approx {{phi:.1f}}°$, and the turn that's left can't change it.

  **Third,** make that last turn and finish. What's the longitude of the point below the satellite, in degrees east of Greenwich, from 0 to 360?
answer: lam
unit: °
abs: 0.6
hints:
  - Look down on the equatorial plane from the north. At what angle from the node does the satellite's $(x, y)$ lie? Check which quarter of the circle it's in.
  - The turn by $\Omega$ just adds to that angle. That gives you an angle from ♈︎, and Greenwich is measured from ♈︎ as well.
solution: |
  A longitude is an angle in the equatorial plane, so look at $x$ and $y$ only. After the tilt they lie at an angle from the node of

  $$\operatorname{atan2}({{y:.4f}},\ {{x:.4f}}) \approx {{al:.1f}}°$$

  A plain arctangent of $y/x$ can't tell a point from the one opposite it, so the signs of $x$ and $y$ have to choose the quarter.

  The last turn is $R_z(\Omega)$, and a turn about $z$ adds its angle to that one. So the satellite is ${{O}}° + {{al:.1f}}°$ east of ♈︎. Greenwich is ${{G}}°$ east of ♈︎, and the longitude is the difference:

  $$\lambda = {{O}}° + {{al:.1f}}° - {{G}}° \quad\Longrightarrow\quad {{lam:.1f}}°$$

  once whole turns of 360° are added or taken off to bring it between 0 and 360.
```

```problem
id: lowest-inclination
level: 2
cases:
  - {pad: "Cape Canaveral, at 28.5° N", L: 28.5, towns: "Rome (41.9° N), Nairobi (1.3° S) and Santiago (33.4° S)", M: 41.9, far: Rome}
  - {pad: "Cape Canaveral, at 28.5° N", L: 28.5, towns: "Miami (25.8° N), Darwin (12.5° S) and São Paulo (23.6° S)", M: 25.8, far: Miami}
  - {pad: "Cape Canaveral, at 28.5° N", L: 28.5, towns: "Tokyo (35.7° N), Cairo (30.0° N) and Punta Arenas (53.2° S)", M: 53.2, far: Punta Arenas}
  - {pad: "Wallops Island in Virginia, at 37.8° N", L: 37.8, towns: "Tokyo (35.7° N), Cairo (30.0° N) and Santiago (33.4° S)", M: 35.7, far: Tokyo}
  - {pad: "Kourou, at 5.2° N", L: 5.2, towns: "Miami (25.8° N), Darwin (12.5° S) and São Paulo (23.6° S)", M: 25.8, far: Miami}
  - {pad: "Mahia in New Zealand, at 39.3° S", L: 39.3, towns: "Rome (41.9° N), Nairobi (1.3° S) and Santiago (33.4° S)", M: 41.9, far: Rome}
  - {pad: "Mahia in New Zealand, at 39.3° S", L: 39.3, towns: "Oslo (59.9° N), Nairobi (1.3° S) and Santiago (33.4° S)", M: 59.9, far: Oslo}
  - {pad: "Mahia in New Zealand, at 39.3° S", L: 39.3, towns: "Miami (25.8° N), Darwin (12.5° S) and São Paulo (23.6° S)", M: 25.8, far: Miami}
params:
  X: {range: [350, 700], step: 50}
derived:
  ang: X / 6371 * 180 / pi
  need: M - ang
  ans: max(L, need)
prompt: |
  A small satellite will take pictures of three cities: {{towns}}. It's launched from {{pad}}, straight into its orbit, with nothing left over for turning the plane afterward. Its camera can be pointed sideways, and reaches anything up to ${{X}}\,\text{km}$ from the point below the satellite, measured along the ground.

  The rocket carries most when the orbit is tilted as little as possible. What inclination do you ask for? ($R = 6{,}371\,\text{km}$.)
answer: ans
unit: °
abs: 0.3
hints:
  - Which city is the hardest to reach? It isn't a matter of north or south.
  - What does the pad itself have to say about the inclination? Think of the plane, and of what it has to pass through.
solution: |
  Two things keep the inclination from being zero, the cities and the pad.

  The hardest city is the one farthest from the equator, on either side of it, because the point below the satellite swings equally far north and south. That's {{far}}, at ${{M}}°$. The track doesn't have to get all the way there. At the end of its swing it runs due east or west, so a camera pointed sideways looks straight toward the pole, and ${{X}}\,\text{km}$ along the ground is

  $$\frac{ {{X}} }{6{,}371} \times \frac{180°}{\pi} \approx {{ang:.1f}}°$$

  of latitude. So the cities ask for at least ${{M}}° - {{ang:.1f}}° \approx {{need:.1f}}°$.

  The pad asks for at least ${{L}}°$, whatever the cities want. The orbit's plane goes through the center of the Earth and through the pad, and such a plane can't be tilted less than the pad's latitude ([the two-body problem](lesson:two-body-problem)).

  Both have to be met, so take the larger of the two, ${{ans:.1f}}°$.
```

## From a state vector to elements

The tracking network works the other way around: it measures a position and a velocity, and has to recover the elements. Each element except the semi-major axis is carried by a vector we can build from $\mathbf{r}$ and $\mathbf{v}$, and once we have that vector, the element is an angle or a length we can read off it.

:::derivation[From a state vector to elements]
We're given $\mathbf{r}$ and $\mathbf{v}$, in km and km/s, in the equatorial frame.

Start with the plane. It's carried by the angular momentum $\mathbf{h} = \mathbf{r}\times\mathbf{v}$, which stands perpendicular to it, and the inclination is the angle between $\mathbf{h}$ and the $z$ axis. The cosine of the angle between two vectors is their dot product over their lengths, and with the unit vector $\hat{\mathbf{z}}$ the dot product just picks out $h_z$, so $\cos i = h_z/h$. The arccosine's range, 0° to 180°, is exactly the range of $i$, so there's nothing more to decide.

Next the node. The line of nodes lies in both planes, so it's perpendicular to both of their normals, $\hat{\mathbf{z}}$ and $\mathbf{h}$, and their cross product points along it: $\mathbf{n} = \hat{\mathbf{z}}\times\mathbf{h} = (-h_y,\ h_x,\ 0)$, which taken in this order points at the ascending node. Then $\cos\Omega = n_x/n$. The catch is that $\Omega$ runs from 0° to 360° and the arccosine only returns 0° to 180°, so on its own it can't tell a node at 70° from one at 290°. The sign of $n_y$ can. If $n_y < 0$ the node is past 180°, and $\Omega$ becomes $360° - \Omega$.

Then the shape and the direction of periapsis, which come together in the eccentricity vector,

$$\mathbf{e} = \frac{\mathbf{v}\times\mathbf{h}}{\mu} - \frac{\mathbf{r}}{r}$$

It looks as if it came from nowhere, so let's check that it's constant along the orbit and that it points at periapsis with length $e$.

It's constant because its derivative is zero. $\mathbf{h}$ doesn't change, so the derivative of $\mathbf{v}\times\mathbf{h}$ is the acceleration, $-\mu\mathbf{r}/r^3$, crossed with $\mathbf{h}$. Write $\mathbf{h}$ as $\mathbf{r}\times\mathbf{v}$ and expand the triple product with $\mathbf{a}\times(\mathbf{b}\times\mathbf{c}) = \mathbf{b}\,(\mathbf{a}\cdot\mathbf{c}) - \mathbf{c}\,(\mathbf{a}\cdot\mathbf{b})$:

$$\frac{1}{\mu}\frac{d}{dt}(\mathbf{v}\times\mathbf{h}) = -\frac{\mathbf{r}\times(\mathbf{r}\times\mathbf{v})}{r^3} = -\frac{\mathbf{r}\,(\mathbf{r}\cdot\mathbf{v}) - \mathbf{v}\,r^2}{r^3} = \frac{\mathbf{v}}{r} - \frac{\mathbf{r}\,(\mathbf{r}\cdot\mathbf{v})}{r^3}$$

For the other term, differentiating $r^2 = \mathbf{r}\cdot\mathbf{r}$ gives $2r\dot r = 2\,\mathbf{r}\cdot\mathbf{v}$, so $\dot r = (\mathbf{r}\cdot\mathbf{v})/r$, and

$$\frac{d}{dt}\frac{\mathbf{r}}{r} = \frac{\mathbf{v}}{r} - \frac{\mathbf{r}\,\dot r}{r^2} = \frac{\mathbf{v}}{r} - \frac{\mathbf{r}\,(\mathbf{r}\cdot\mathbf{v})}{r^3}$$

The two are identical, so their difference, $d\mathbf{e}/dt$, is zero.

Being constant, it can be checked wherever that's easiest, which is periapsis. There $\mathbf{v}$ is perpendicular to $\mathbf{r}$, so $\mathbf{v}\times\mathbf{h}$ points straight outward along $\mathbf{r}$, with length $v_p h = h^2/r_p$ (because $h = r_p v_p$). Dividing by $\mu$ gives $p/r_p$, which is $1 + e$, since $r_p = p/(1 + e)$. Take away the unit vector $\mathbf{r}/r$ and what's left points at periapsis with length $e$. If you already have the energy and $h$, the formula from [conic orbits](lesson:conic-orbits), $e = \sqrt{1 + 2\varepsilon h^2/\mu^2}$, gives that length with less arithmetic.

The size comes from the energy per kilogram, $\varepsilon = v^2/2 - \mu/r$. In [the vis-viva lesson](lesson:vis-viva) we found that it depends only on the semi-major axis, $\varepsilon = -\mu/2a$, so $a = -\mu/2\varepsilon$.

The argument of periapsis is the angle between $\mathbf{n}$ and $\mathbf{e}$, so $\cos\omega = \mathbf{n}\cdot\mathbf{e}/(n\,e)$, with the same blind spot as before. This time ask whether periapsis is north or south of the equator. If $e_z < 0$ it's south, past the descending node, and $\omega$ becomes $360° - \omega$.

Last, the true anomaly, the angle from periapsis to the spacecraft: $\cos\nu = \mathbf{e}\cdot\mathbf{r}/(e\,r)$. Here the question is whether the spacecraft is climbing away from the planet or falling toward it, and $\mathbf{r}\cdot\mathbf{v} = r\dot r$ answers it. If $\mathbf{r}\cdot\mathbf{v} < 0$, then $r$ is shrinking, the spacecraft is past apoapsis and on its way back in, and $\nu$ becomes $360° - \nu$.

The reverse conversion, from elements to a state vector, goes through the perifocal formulas and then the three rotations. In practice a program does both, and production software handles the singular cases, $i \approx 0$ and $e \approx 0$, explicitly.
:::

## A worked conversion

Here's the whole procedure with numbers. Try the angular momentum yourself before you open the solution, because a cross product done by hand is where the signs go wrong.

:::example[Reading an orbit from a state vector]
A tracking station reports $\mathbf{r} = (-4{,}833,\ 3{,}134,\ 4{,}711)\,\text{km}$ and $\mathbf{v} = (-3.840,\ -6.415,\ 1.187)\,\text{km/s}$. Find $i$, $\Omega$, $a$ and $e$.

---

These are the numbers I said I couldn't read by looking, so let's see what's in them. The tilt is carried by the angular momentum, so start there, one component at a time:

$$\mathbf{h} = \mathbf{r}\times\mathbf{v} = \begin{pmatrix} 3{,}134 \times 1.187 - 4{,}711 \times (-6.415) \\ 4{,}711 \times (-3.840) - (-4{,}833) \times 1.187 \\ (-4{,}833)(-6.415) - 3{,}134 \times (-3.840)\end{pmatrix} = \begin{pmatrix}33{,}941\\ -12{,}353\\ 43{,}038\end{pmatrix}\text{km}^2/\text{s}$$

Its length is $|\mathbf{h}| = 56{,}186\,\text{km}^2/\text{s}$, and the inclination is the angle between it and the $z$ axis, so $\cos i = 43{,}038/56{,}186 = 0.766$ and $i = 40.0°$.

Now the node. The node vector is $(-h_y,\ h_x,\ 0) = (12{,}353,\ 33{,}941,\ 0)$, with length $36{,}119$, so $\cos\Omega = 12{,}353/36{,}119 = 0.342$. Its $y$ component is positive, which puts the node in the first half of the circle, and the arccosine stands: $\Omega = 70.0°$.

For the size we need the lengths of the two vectors, $r = 7{,}441.3\,\text{km}$ and $v = 7.5701\,\text{km/s}$. I'm keeping five figures here, because the eccentricity is about to come out of a small difference. With $\mu$ in km³/s² and lengths in km, the energy comes out in km²/s²:

$$\varepsilon = \frac{v^2}{2} - \frac{\mu}{r} = \frac{7.5701^2}{2} - \frac{398{,}600}{7{,}441.3} = 28.653 - 53.566 = -24.913\,\text{km}^2/\text{s}^2$$

and so $a = 398{,}600/(2 \times 24.913) = 8{,}000\,\text{km}$.

For the shape, rather than build the whole eccentricity vector, use the formula from conic orbits with the $\varepsilon$ and $h$ we already have: $e = \sqrt{1 + 2\varepsilon h^2/\mu^2} = \sqrt{1 - 2 \times 24.913 \times 56{,}186^2/398{,}600^2} = 0.100$.

The last two steps go the same way and give $\omega = 30.0°$ and $\nu = 50.0°$. So six numbers with no pattern you could see have turned into an orbit you can picture: an ellipse with $a = 8{,}000$ km and $e = 0.1$, inclined at 40°, whose ascending node lies 70° east of ♈︎. They come out that round because the state vector was built from round elements in the first place, which makes this a check in itself: the conversion forward and the conversion back agree.
:::

```problem
id: inclination-from-state
level: 2
params:
  inc: {range: [15, 110], step: 1}
  raan: {range: [20, 340], step: 10}
  u: {range: [10, 350], step: 10}
  z: {range: [300, 1500], step: 100}
derived:
  mu: 398600
  r0: 6371 + z
  vc: sqrt(mu / r0)
  rx: round(r0 * (cosd(raan) * cosd(u) - sind(raan) * sind(u) * cosd(inc)), 0)
  ry: round(r0 * (sind(raan) * cosd(u) + cosd(raan) * sind(u) * cosd(inc)), 0)
  rz: round(r0 * sind(u) * sind(inc), 0)
  vx: round(vc * (-cosd(raan) * sind(u) - sind(raan) * cosd(u) * cosd(inc)), 3)
  vy: round(vc * (-sind(raan) * sind(u) + cosd(raan) * cosd(u) * cosd(inc)), 3)
  vz: round(vc * cosd(u) * sind(inc), 3)
  hx: ry * vz - rz * vy
  hy: rz * vx - rx * vz
  hz: rx * vy - ry * vx
  hm: sqrt(hx^2 + hy^2 + hz^2)
  ians: acosd(hz / hm)
prompt: |
  A satellite's state vector in the Earth-centered equatorial frame is

  $$\mathbf{r} = ({{rx}},\ {{ry}},\ {{rz}})\,\text{km}, \qquad \mathbf{v} = ({{vx}},\ {{vy}},\ {{vz}})\,\text{km/s}$$

  What is its orbital inclination, in degrees?
answer: ians
unit: °
abs: 0.3
hints:
  - Work out $\mathbf{h} = \mathbf{r}\times\mathbf{v}$ one component at a time.
  - The inclination is the angle between $\mathbf{h}$ and the $z$ axis.
solution: |
  The tilt of the orbit is carried by the angular momentum, which stands perpendicular to the orbital plane, so work that out first, component by component:

  $$\mathbf{h} = \mathbf{r}\times\mathbf{v} = \big(r_y v_z - r_z v_y,\ r_z v_x - r_x v_z,\ r_x v_y - r_y v_x\big) = ({{hx:.0f}},\ {{hy:.0f}},\ {{hz:.0f}})\,\text{km}^2/\text{s}$$

  Its length is $|\mathbf{h}| = {{hm:.0f}}\,\text{km}^2/\text{s}$. The inclination is the angle between $\mathbf{h}$ and the $z$ axis, and its cosine is the $z$ component over the length:

  $$\cos i = \frac{h_z}{h} = \frac{ {{hz:.0f}} }{ {{hm:.0f}} } \quad\Longrightarrow\quad i = {{ians:3}}°$$

  There's no quadrant to check, because the arccosine's range, 0° to 180°, is exactly the range of $i$. An answer above 90° would mean a retrograde orbit, going around westward against the Earth's rotation.
```

```problem
id: raan-from-state
level: 3
params:
  inc: {range: [20, 100], step: 1}
  raan: {range: [30, 330], step: 10}
  u: {range: [10, 350], step: 10}
  z: {range: [300, 1500], step: 100}
derived:
  mu: 398600
  r0: 6371 + z
  vc: sqrt(mu / r0)
  rx: round(r0 * (cosd(raan) * cosd(u) - sind(raan) * sind(u) * cosd(inc)), 0)
  ry: round(r0 * (sind(raan) * cosd(u) + cosd(raan) * sind(u) * cosd(inc)), 0)
  rz: round(r0 * sind(u) * sind(inc), 0)
  vx: round(vc * (-cosd(raan) * sind(u) - sind(raan) * cosd(u) * cosd(inc)), 3)
  vy: round(vc * (-sind(raan) * sind(u) + cosd(raan) * cosd(u) * cosd(inc)), 3)
  vz: round(vc * cosd(u) * sind(inc), 3)
  hx: ry * vz - rz * vy
  hy: rz * vx - rx * vz
  hz: rx * vy - ry * vx
  nx: -hy
  ny: hx
  nm: sqrt(nx^2 + ny^2)
  c0: acosd(nx / nm)
  Oans: if(ny >= 0, c0, 360 - c0)
prompt: |
  For the state vector

  $$\mathbf{r} = ({{rx}},\ {{ry}},\ {{rz}})\,\text{km}, \qquad \mathbf{v} = ({{vx}},\ {{vy}},\ {{vz}})\,\text{km/s}$$

  find the right ascension of the ascending node $\Omega$, in degrees between 0 and 360.
answer: Oans
unit: °
abs: 0.4
hints:
  - The node vector is $\mathbf{n} = \hat{\mathbf{z}}\times\mathbf{h} = (-h_y,\ h_x,\ 0)$.
  - $\arccos$ never gives more than 180°. Use the sign of $n_y$ to decide which half of the circle the node is in.
solution: |
  Start with the angular momentum, $\mathbf{h} = \mathbf{r}\times\mathbf{v} = ({{hx:.0f}},\ {{hy:.0f}},\ {{hz:.0f}})\,\text{km}^2/\text{s}$.

  The line of nodes is perpendicular to both $\hat{\mathbf{z}}$ and $\mathbf{h}$, so the node vector is their cross product, $\mathbf{n} = (-h_y,\ h_x,\ 0) = ({{nx:.0f}},\ {{ny:.0f}},\ 0)$, with length ${{nm:.0f}}$. $\Omega$ is the angle from the $x$ axis to it:

  $$\cos\Omega = \frac{n_x}{n} = \frac{ {{nx:.0f}} }{ {{nm:.0f}} } \quad\Longrightarrow\quad \arccos = {{c0:.1f}}°$$

  That arccosine lies between 0° and 180°, and $\Omega$ might not, so check the quadrant with $n_y = {{ny:.0f}}$. If it's positive, the node is in the first half of the circle and $\Omega$ is the arccosine itself. If it's negative, the node is in the second half and $\Omega$ is $360°$ minus the arccosine. Here $\Omega = {{Oans:.1f}}°$.
```

```problem
id: refund-for-three-degrees
level: 3
params:
  z: {range: [420, 700], step: 20}
  ord: {choice: [45, 51.6, 53, 63.4, 97.6]}
  err: {choice: [-1.6, -0.8, -0.4, 0.4, 0.8, 1.6]}
derived:
  mu: 398600
  r: 6371 + z
  v: sqrt(mu / r)
  it: ord + err
  wr: 2 * pi * r / 86164
  ve: round(v * cosd(it) - wr, 3)
  vn: round(v * sind(it), 3)
  app: atan2(vn, ve) * 180 / pi
  off: abs(app - ord)
  vi: ve + wr
  i: atan2(vn, vi) * 180 / pi
  real: i - ord
require: abs(off) > 1
prompt: |
  A satellite was ordered for a circular orbit with an inclination of ${{ord}}°$. The GPS receiver on board has just sent its first good fix, taken as the satellite crossed the equator going north. It was ${{r}}\,\text{km}$ from the Earth's center, moving at ${{ve:.3f}}\,\text{km/s}$ toward the east and ${{vn:.3f}}\,\text{km/s}$ toward the north, and neither climbing nor falling. (A negative number toward the east means toward the west.) Receivers like this one report velocity relative to the ground.

  Somebody in your office has worked out the inclination from those two numbers. They get ${{app:.1f}}°$, say that the launch company has missed by ${{off:.1f}}°$, and have started writing a letter to ask for money back.

  Before it goes out, work out the inclination of the orbit yourself. (The Earth turns once in $86{,}164\,\text{s}$.)
answer: i
unit: °
abs: 0.15
hints:
  - In which frame is the inclination defined? The lesson chose it for a reason.
  - "Going from one frame to the other changes the velocity, by the speed at which the turning frame moves at that point. [Reference frames](lesson:reference-frames) has the rate."
solution: |
  The elements belong to a frame that doesn't turn, because only there does the orbit stay put. The receiver's numbers are relative to the ground, which does turn. So before any angle is worked out, the velocity has to be moved to the other frame.

  At the satellite's distance, a frame that turns with the Earth moves east at

  $$\omega_E\,r = \frac{2\pi}{86{,}164} \times {{r}} \approx {{wr:.4f}}\,\text{km/s}$$

  (that's at the satellite's own distance from the axis, not the ground's $0.465\,\text{km/s}$). Add it to the eastward part: ${{ve:.3f}} + {{wr:.4f}} \approx {{vi:.3f}}\,\text{km/s}$. The northward part stays as it is.

  At the equator the tilt of the orbit is just the angle of the velocity from due east:

  $$\tan i = \frac{ {{vn:.3f}} }{ {{vi:.3f}} } \quad\Longrightarrow\quad i \approx {{i:.1f}}°$$

  (If the eastward part is negative, the angle is past 90°.) So the orbit is ${{real:.1f}}°$ from what was ordered (minus means it's too low), and the letter needs different numbers. A quick check would have caught this: a satellite on a circle at this height has to move at $\sqrt{\mu/r} \approx {{v:.3f}}\,\text{km/s}$, and the receiver's two numbers don't add up to that.
```

## Ground tracks

The [[ground-track]] is the path, drawn on a map, of the point directly beneath the spacecraft. Two motions make it. The spacecraft goes around in its orbital plane, which stays fixed relative to the stars, and the Earth turns eastward beneath that plane at 360° per sidereal day, about 15° an hour. The first motion alone sets the latitude, and the second smears the track sideways from one orbit to the next.

We already have the latitude, $\sin\phi = \sin i\sin u$, so the track swings between $\pm i$, crossing the equator northbound at the ascending node and southbound half an orbit later. Nowhere poleward of latitude $i$ is ever directly beneath the spacecraft. The ISS passes over London, at 51.5° N, just inside its band, but never over Edinburgh at 56° N, although from Edinburgh it's often visible, in the southern half of the sky.

:::think
The orbital plane stays fixed relative to the stars while the Earth turns eastward beneath it. A satellite crosses the equator northbound over some longitude. One period $T$ later it's back at the ascending node, at the same point in space. The Earth takes one sidereal day, $T_\text{sid}$, for a full turn relative to the stars. How many degrees further west does it cross this time?

```formula
lhs: \Delta\lambda
answer: 360 * T / Tsid
vars: [T, Tsid]
symbols: {Tsid: 'T_\text{sid}'}
catch:
  - answer: 360 * Tsid / T
    say: That's upside down. In one short period, does the Earth make a small part of a turn or many turns?
  - answer: -360 * T / Tsid
    say: The size is right. The question already says west, so leave the sign off.
```

---

The node hasn't moved, but the ground has. The Earth turns eastward through 360° in one sidereal day, $T_\text{sid} = 86{,}164\,\text{s}$ (sidereal, because the orbit is fixed to the stars, not to the Sun), so in one period it turns through the fraction $T/T_\text{sid}$ of a full turn. The longitude that was under the node has been carried that far east, and the longitude under it now lies that many degrees *further west*. So each revolution's track is the one before it, shifted westward by

$$\Delta\lambda = 360° \times \frac{T}{T_\text{sid}}$$

For a 400 km orbit, [[keplers-third-law|Kepler's third law]], $T = 2\pi\sqrt{a^3/\mu}$ from [the vis-viva lesson](lesson:vis-viva), gives $T = 92.4\,\text{min}$, which is 5,544 s, and so $\Delta\lambda = 360° \times 5{,}544/86{,}164 = 23.2°$.
:::

The map shows that shift for two successive revolutions of the space station.

::figure[Two successive ground tracks of an orbit at 51.6° inclination and 400 km altitude. The latitude band is fixed by the inclination; the second track is the first shifted west by $\Delta\lambda = 360° \times T/T_\text{sid} = 23.2°$.]{src="figures/orbital-elements-ground-track.svg" alt="Two successive ground tracks of a 400 km orbit inclined at 51.6 degrees, on a flat map of longitude and latitude. Each track is a wave between 51.6 degrees north and 51.6 degrees south. The second revolution crosses the equator northbound 23.2 degrees of longitude further west than the first, because the Earth has turned eastward beneath the orbit during the 92.4 minute period."}

:::rule[Sketching a ground track from the elements]
1. Draw the latitude limits at $\pm i$ (or $\pm(180° - i)$ for a retrograde orbit).
2. Start at the ascending node on the equator. The track reaches $+i$ a quarter of an orbit later, crosses the equator again after half an orbit, reaches $-i$, and comes back up.
3. Shift each revolution westward from the one before by $\Delta\lambda = 360° \times T/T_\text{sid}$. For a 400 km orbit that's about 23°, which works out to roughly 15½ revolutions a day.
4. On an eccentric orbit the spacecraft hurries through the part near periapsis and dawdles near apoapsis. So the Earth's turning hardly shifts the track near periapsis, where the spacecraft is gone before the ground has moved much, and drags it a long way west near apoapsis, where the spacecraft lingers. Far enough out, the spacecraft moves eastward more slowly than the ground beneath it and the track runs backward, which is why Molniya tracks form loops over their apogees.
:::

Now suppose the period fits a whole number of times into a whole number of sidereal days. Then after that many days the shifts add up to whole turns of the Earth, the track lands back on itself, and from then on it repeats. Earth-observation satellites use repeating tracks like this to come back over the same places. In practice there's a complication: the Earth's equatorial bulge also shifts $\Omega$ a little every day, and the repeat condition has to allow for that ([perturbations](lesson:perturbations)).

```problem
id: track-shift
level: 1
cases:
  - {body: the Earth, mu: 398600, R: 6371, Tsid: 86164}
  - {body: Mars, mu: 42830, R: 3390, Tsid: 88643}
params:
  zf: {range: [0.05, 0.4], step: 0.01}
derived:
  z: round(zf * R, -1)
  r: R + z
  T: 2 * pi * sqrt(r^3 / mu)
  shift: 360 * T / Tsid
  laps: Tsid / T
prompt: |
  A satellite is on a circular orbit ${{z}}\,\text{km}$ above {{body}} (radius ${{R}}\,\text{km}$, $\mu = {{mu}}\,\text{km}^3/\text{s}^2$, sidereal rotation period ${{Tsid}}\,\text{s}$). By how many degrees of longitude does its ground track shift westward from one orbit to the next?
answer: shift
unit: °
hints:
  - Find the orbital period from Kepler's third law.
  - In that time the planet turns through $360° \times T/T_\text{sid}$.
solution: |
  First the period. The orbit's radius is measured from the center, $r = {{R}} + {{z}} = {{r}}\,\text{km}$, and with $\mu$ in km³/s² Kepler's third law gives seconds:

  $$T = 2\pi\sqrt{\frac{ {{r}}^3 }{ {{mu}} }} = {{T:4}}\,\text{s}$$

  In that time {{body}} turns eastward through the fraction $T/T_\text{sid}$ of a full turn, so the next equator crossing lands that far west:

  $$\Delta\lambda = 360° \times \frac{ {{T:4}} }{ {{Tsid}} } = {{shift:3}}°$$

  Turned the other way up, that's ${{laps:3}}$ orbits per sidereal rotation.
```

```problem
id: repeat-track
level: 3
params:
  N: {int: [13, 16]}
derived:
  mu: 398600
  R: 6371
  Tsid: 86164
  T: Tsid / N
  a: (mu * (T / (2 * pi))^2)^(1/3)
  z: a - R
prompt: |
  An Earth-observation satellite on a circular orbit is to complete exactly ${{N}}$ orbits per sidereal day ($86{,}164\,\text{s}$), so that its ground track repeats daily. Ignoring the Earth's oblateness, at what altitude must it fly? Use $\mu = 398{,}600\,\text{km}^3/\text{s}^2$ and $R = 6{,}371\,\text{km}$.
answer: z
unit: km
tolerance: 0.01
hints:
  - The required period is $T = T_\text{sid}/{{N}}$.
  - Kepler's third law then gives the radius.
solution: |
  The satellite has to go around exactly ${{N}}$ times while the Earth turns once relative to the stars, so its period is $T = 86{,}164/{{N}} = {{T:5}}\,\text{s}$. Now turn $T = 2\pi\sqrt{a^3/\mu}$ around to get the radius: divide by $2\pi$, square both sides, multiply by $\mu$ and take the cube root,

  $$a = \left(\mu \left(\frac{T}{2\pi}\right)^2\right)^{1/3} = {{a:5}}\,\text{km}$$

  That's measured from the center, so the altitude is $z = {{a:5}} - {{R}} = {{z:4}}\,\text{km}$.

  After ${{N}}$ revolutions the Earth has turned exactly once beneath the orbital plane, and the satellite is back over the same point. In reality the equatorial bulge slowly turns the orbital plane, and the true repeat altitude differs from this value by a few kilometers to some tens of kilometers.
```

```problem
id: orbit-from-a-map
level: 3
cases:
  - {L: 81.9, i: 98.1, lean: "a little to the west of north", why: "The track leans west as it goes north. A satellite going around eastward would lean the other way, so this orbit is retrograde, and its inclination is past 90°."}
  - {L: 82.6, i: 97.4, lean: "a little to the west of north", why: "The track leans west as it goes north. A satellite going around eastward would lean the other way, so this orbit is retrograde, and its inclination is past 90°."}
  - {L: 79.5, i: 100.5, lean: "to the west of north", why: "The track leans west as it goes north. A satellite going around eastward would lean the other way, so this orbit is retrograde, and its inclination is past 90°."}
  - {L: 65, i: 65, lean: "to the east of north", why: "The track leans east as it goes north, so the satellite goes around eastward and the inclination is the highest latitude itself."}
  - {L: 53.1, i: 53.1, lean: "well to the east of north", why: "The track leans east as it goes north, so the satellite goes around eastward and the inclination is the highest latitude itself."}
  - {L: 72, i: 72, lean: "to the east of north", why: "The track leans east as it goes north, so the satellite goes around eastward and the inclination is the highest latitude itself."}
params:
  z0: {range: [550, 1500], step: 10}
derived:
  mu: 398600
  Tsid: 86164
  dl: round(360 * 2 * pi * sqrt((6371 + z0)^3 / mu) / Tsid, 1)
  T: dl * Tsid / 360
  a: (mu * (T / (2 * pi))^2)^(1/3)
  z: a - 6371
prompt: |
  Somebody hands you a map of the world with a few hours of a satellite's ground track drawn on it, and nothing else. The curve looks the same in the north as in the south, so the orbit is close to a circle. How much of it can you read off the paper?
steps:
  - ask: |
      From one northbound crossing of the equator to the next, the track has moved west by $\Delta\lambda$ degrees. Find the radius $a$ of the orbit from that, the length of the sidereal day $T_\text{sid}$, and $\mu$.
    lhs: a
    answer: cbrt(mu * (dl * Tsid / (720 * pi))^2)
    vars: {mu: [100000, 500000], dl: [15, 60], Tsid: [80000, 90000]}
    symbols: {mu: \mu, dl: \Delta\lambda, Tsid: 'T_\text{sid}'}
    catch:
      - {answer: dl * Tsid / 360, say: "That's the period, and it's right. What size of orbit goes with it?"}
      - {answer: cbrt(mu * (dl * Tsid / 360)^2), say: "Kepler's third law has a factor of two pi in it."}
      - {answer: sqrt(mu * (dl * Tsid / (720 * pi))^2), say: "Check the units, or the power of the size in Kepler's third law."}
    hints:
      - The shift tells you what part of a turn the Earth made in one period.
      - Kepler's third law takes you from the period to the size.
    solution: |
      The Earth turned through $\Delta\lambda$ while the satellite went around once, so the period is $T = T_\text{sid}\,\Delta\lambda/360$. Turn $T = 2\pi\sqrt{a^3/\mu}$ around and put that in:

      $$a = \left(\mu\left(\frac{T}{2\pi}\right)^2\right)^{1/3} = \left(\mu\left(\frac{T_\text{sid}\,\Delta\lambda}{720\,\pi}\right)^2\right)^{1/3}$$
  - ask: |
      You measure a shift of ${{dl:.1f}}°$. How high above the ground is the satellite? ($T_\text{sid} = 86{,}164\,\text{s}$, $\mu = 398{,}600\,\text{km}^3/\text{s}^2$, $R = 6{,}371\,\text{km}$.)
    answer: z
    unit: km
    tolerance: 0.03
    solution: |
      The period is $86{,}164 \times {{dl:.1f}}/360 \approx {{T:.0f}}\,\text{s}$, and that gives $a \approx {{a:.0f}}\,\text{km}$. Take off the Earth's radius and it's about ${{z:.0f}}\,\text{km}$ up.

      Reading the map to a tenth of a degree fixes the height to within about 10 km. If the track had been drawn for several days you could do much better, by measuring the shift over many revolutions.
  - ask: |
      The track gets as far as ${{L}}°$ north, and no further. Where it crosses the equator going north, it's heading {{lean}}. What is the inclination of the orbit?
    answer: i
    unit: °
    abs: 0.6
    hints:
      - Two different inclinations have the same highest latitude.
      - The Earth's turning leans every track a little to the west, but not by enough to matter here.
    solution: |
      The highest latitude is $i$ for an orbit that goes around eastward, and $180° - i$ for one that goes around westward. So a track that stops at ${{L}}°$ could belong to either ${{L}}°$ or $180° - {{L}}°$, and the direction has to decide. {{why}}

      $$i = {{i}}°$$

      What the map can't tell you is $\Omega$, unless it also says at what time one of the crossings was made.
```

```problem
id: next-pass-over-the-dish
level: 3
params:
  z: {range: [480, 900], step: 20}
  ls: {range: [20, 340], step: 5}
  l0: {range: [5, 355], step: 5}
  W: {choice: [16, 18, 20]}
  early: {choice: [0, 1, 1, 1, 1, 1]} # half the variants: the first usable crossing isn't the nearest one
derived:
  mu: 398600
  Tsid: 86164
  a: 6371 + z
  T: 2 * pi * sqrt(a^3 / mu)
  sh: 360 * T / Tsid
  d: mod(l0 - ls, 360)
  near: d - W
  q: near / sh
  n: ceil(q)
  land: abs(d - n * sh)
  fr: q - floor(q)
  hrs: n * T / 3600
  Tmin: T / 60
require: [d > 50, d < 260, fr > 0.12, fr < 0.92, early == (land > sh / 2)]
prompt: |
  A satellite photographs the Earth from a circular orbit ${{z}}\,\text{km}$ up. It sends its pictures down only on the northbound half of each trip around, when it's in sunlight. Your dish stands on the equator, at longitude ${{ls}}°$ east, and it can catch a pass if the satellite crosses the equator within ${{W}}°$ of longitude on either side of it.

  The satellite has just crossed the equator northbound at ${{l0}}°$ east, and there's a picture on board that somebody is waiting for. In how many hours does the first crossing come that your dish can use? ($\mu = 398{,}600\,\text{km}^3/\text{s}^2$, $R = 6{,}371\,\text{km}$, and the Earth turns once in $86{,}164\,\text{s}$. Treat the plane of the orbit as fixed in space.)
answer: hrs
unit: h
tolerance: 0.02
hints:
  - Which way does the crossing point move from one trip to the next, and by how much? Then how far does it have to go, moving that way, to get to your dish?
  - It can only come down at certain longitudes, one for each trip. Find the first that falls inside the window.
solution: |
  The crossing point moves in jumps, always to the west, so find the size of a jump and count how many it takes.

  At $a = 6{,}371 + {{z}} = {{a}}\,\text{km}$ the period is $T = 2\pi\sqrt{a^3/\mu} \approx {{T:.0f}}\,\text{s}$, or ${{Tmin:.1f}}$ minutes. Each trip shifts the crossing west by

  $$\Delta\lambda = 360° \times \frac{ {{T:.0f}} }{86{,}164} \approx {{sh:.2f}}°$$

  From ${{l0}}°$ east, going west, it's ${{d}}°$ to your dish (add 360° if the subtraction comes out negative). The window opens ${{W}}°$ before that, after ${{d}}° - {{W}}° = {{near}}°$. The number of jumps to get there is

  $$\frac{ {{near}} }{ {{sh:.2f}} } \approx {{q:.2f}}$$

  and only whole trips count, so it takes ${{n}}$. That crossing is ${{land:.1f}}°$ from the dish, inside the window. It comes after

  $${{n}} \times {{T:.0f}}\,\text{s} \approx {{hrs:.1f}}\,\text{h}$$

  Waits like that are why companies in this business rent dishes in many places.
```

:::recap
- Six numbers describe an orbit: either the state vector $(\mathbf{r}, \mathbf{v})$ or the elements $a, e, i, \Omega, \omega, \nu$. On an unperturbed orbit only $\nu$ changes.
- $a$ and $e$ set the size and shape. $i$ sets the tilt of the plane, $\Omega$ the direction of the tilt (from ♈︎ to the ascending node), and $\omega$ the position of periapsis within the plane.
- The orbit is placed in space by the 3-1-3 rotation $R_z(\Omega)R_x(i)R_z(\omega)$. At $i = 0$ or $e = 0$ some elements become undefined, and the $i = 0$ case is the orbital form of gimbal lock.
- From a state vector: $\mathbf{h} = \mathbf{r}\times\mathbf{v}$ gives $i$, the node vector $\mathbf{n} = \hat{\mathbf{z}}\times\mathbf{h}$ gives $\Omega$, the eccentricity vector gives $e$ and $\omega$, and the energy gives $a$.
- Ground tracks stay within $\pm i$ of latitude ($\sin\phi = \sin i\sin u$) and shift westward by $360° \times T/T_\text{sid}$ on each orbit.
:::
