---
id: two-body-problem
title: The Two-Body Problem
summary: How two bodies pulling on each other reduce to one body in a fixed field, and the two quantities that stay the same all the way around its orbit.
minutes: 36
prereqs:
  - gravitation
  - rotational-dynamics
exercises:
  - gravitation
  - rotational-dynamics
objectives:
  - Reduce two-body motion to one body moving under a central force
  - Define and use the specific orbital energy and the specific angular momentum
  - Show that the motion stays in a fixed plane, and say what that means for launch sites
  - Derive the equal-areas law from the conservation of angular momentum
terms:
  - two-body-problem
  - specific-angular-momentum
  - specific-orbital-energy
  - central-force
  - keplers-second-law
  - orbital-plane
  - barycentre
notes: 'Notation for the whole part: μ, r, v, h (specific angular momentum), ε (specific energy); altitude is
  written z or "altitude" here to avoid clashing with h. Widget: equal-areas (built for this lesson).'
---

Strictly speaking, the Moon doesn't orbit the Earth. The Earth and the Moon both orbit a point between them, their common center of mass, and that point lies about 4,700 km from the Earth's center. That's inside the Earth, roughly three quarters of the way from the center to the surface, so the Earth isn't swinging about much, but it is swinging: once a month its center goes around that point in a small circle. Pluto and its moon Charon do the same thing, except that their balance point lies out in empty space, outside Pluto altogether. Even the Sun moves this way, mostly because of Jupiter.

So "a satellite orbits a planet" is already an approximation. We can make it exact, and when we do, Newton's [[inverse-square-law|law of gravitation]] hands us two numbers that don't change as a body coasts along its orbit: an energy and an angular momentum, both per kilogram. Those two will do most of the work in every orbit calculation in this part of the book.

One of them also holds a law about how planets move that Kepler dug out of Tycho Brahe's observations of Mars, after years of arithmetic. We'll get it in three lines.

## Two bodies become one

Take two point masses, $m_1$ and $m_2$, at positions $\mathbf{r}_1$ and $\mathbf{r}_2$, and let nothing act on them except their gravity on each other: no air, no third body, no lumpy planet. That idealization is called the [[two-body-problem]]. Let $\mathbf{r} = \mathbf{r}_2 - \mathbf{r}_1$ be the arrow from the first body to the second, and $r$ its length.

The [law of gravitation](lesson:gravitation) says that each body pulls on the other with a force $Gm_1m_2/r^2$, along the line between them. The first body is pulled toward the second, which is the direction of $+\mathbf{r}$, and the second toward the first, along $-\mathbf{r}$. So Newton's second law, applied to each body in turn, gives

$$m_1\ddot{\mathbf{r}}_1 = +\frac{G m_1 m_2}{r^3}\,\mathbf{r}, \qquad m_2\ddot{\mathbf{r}}_2 = -\frac{G m_1 m_2}{r^3}\,\mathbf{r}$$

If the $r^3$ looks wrong to you, it's the inverse square in disguise. $\mathbf{r}/r$ is a unit vector pointing from the first body to the second, so $\mathbf{r}/r^3$ is that unit vector divided by $r^2$. Writing it this way just lets the vector carry its own direction.

That's two vector equations, which is six coordinates all changing with time, and they're tangled together because $r$ depends on both positions. It looks like a mess. But two simple ways of combining the equations pull it apart.

:::think
Try two things. First add the two equations. Then divide each one by its own mass and subtract the first from the second. What does each combination tell you?

---

When we add them, the right-hand sides cancel. They're equal and opposite, which is Newton's third law: each body pulls on the other exactly as hard as it's pulled. So

$$m_1\ddot{\mathbf{r}}_1 + m_2\ddot{\mathbf{r}}_2 = 0$$

The left side is the rate of change of the total momentum, $m_1\dot{\mathbf{r}}_1 + m_2\dot{\mathbf{r}}_2$, so the total momentum never changes. Divide it by the total mass and the same statement becomes one about the [[center-of-mass]], $(m_1\mathbf{r}_1 + m_2\mathbf{r}_2)/(m_1+m_2)$: it doesn't accelerate. It coasts along in a straight line at constant speed. A frame that moves along with it is an inertial frame, so we can work in that frame, where the center of mass sits still, and set it aside.

Dividing each equation by its own mass gives each body's acceleration. The first is pulled toward the second at $Gm_2/r^2$, and the second toward the first at $Gm_1/r^2$. What we're after is how the bodies move relative to each other, which is the acceleration of $\mathbf{r} = \mathbf{r}_2 - \mathbf{r}_1$, so we subtract:

$$\ddot{\mathbf{r}} = \ddot{\mathbf{r}}_2 - \ddot{\mathbf{r}}_1 = -\frac{G m_1}{r^3}\,\mathbf{r} - \frac{G m_2}{r^3}\,\mathbf{r} = -\frac{G(m_1+m_2)}{r^3}\,\mathbf{r}$$

The two accelerations add, because the bodies are falling toward each other and each one's fall closes the gap. All the motion that's left is in that one vector, $\mathbf{r}$.
:::

Look at how the masses come into that last equation. Only their sum appears. The satellite falls toward the planet and the planet falls toward the satellite, and as far as the gap between them is concerned, all that matters is how fast it's closing, which is the two falls added together. So the planet's mass and the satellite's go into a single constant, $\mu = G(m_1 + m_2)$, and the whole problem comes down to one equation.

:::key[The two-body equation of motion]
$$\ddot{\mathbf{r}} = -\frac{\mu}{r^3}\,\mathbf{r}, \qquad \mu = G(m_1+m_2)$$

This is the equation of one body moving in a fixed inverse-square field centered on the other. Once it is solved, the motion of both bodies follows: each orbits the common center of mass, the [[barycentre]], and the smaller body takes the larger share of the separation.
:::

Once we know $\mathbf{r}$, where is each body? Put the barycenter at the origin. Then the definition of the center of mass says $m_1\mathbf{r}_1 + m_2\mathbf{r}_2 = 0$, so $\mathbf{r}_1$ and $\mathbf{r}_2$ point in opposite directions, and the two bodies are always on opposite sides of the barycenter. To find how far each one is from it, write $\mathbf{r}_2 = \mathbf{r}_1 + \mathbf{r}$, put that in, and solve for $\mathbf{r}_1$:

$$m_1\mathbf{r}_1 + m_2(\mathbf{r}_1 + \mathbf{r}) = 0 \quad\Longrightarrow\quad \mathbf{r}_1 = -\frac{m_2}{m_1+m_2}\,\mathbf{r}, \qquad \mathbf{r}_2 = \mathbf{r}_1 + \mathbf{r} = \frac{m_1}{m_1+m_2}\,\mathbf{r}$$

So the distances are $r_1 = r\,m_2/(m_1+m_2)$ and $r_2 = r\,m_1/(m_1+m_2)$, in the inverse ratio of the masses, and the lighter body is the one farther out. As $\mathbf{r}$ turns, each body traces a copy of the relative orbit, shrunk by its own factor. The drawing shows it for a pair whose masses are in the ratio four to one.

::figure[Both bodies circle the barycenter, always on opposite sides of it. The lighter body is four times as far from it as the heavier one, so it moves on a circle four times as large and four times as fast.]{src="figures/two-body-problem-barycenter.svg" alt="Two bodies with masses in the ratio four to one, both circling their common center of mass, the barycenter, which lies on the line between them. The heavy body sits a fifth of the separation from the barycenter and moves on a small circle; the light body sits four fifths of the separation away and moves on a large circle. They are always on opposite sides of it, moving in opposite directions."}

For a spacecraft, $m_2$ is some twenty orders of magnitude smaller than the planet's mass. Then $\mu = G(m_1 + m_2)$ is the planet's own [[gravitational-parameter]] $GM$ for every practical purpose, the barycenter sits at the planet's center, and the planet may as well be fixed. That's how I'll treat it through most of this part of the book. For the Earth and the Moon, though, the mass ratio $m_2/m_1$ is 1.2%, and the correction is no longer negligible.

:::note
The model leaves some things out, and it's worth knowing what. The Earth isn't a sphere, and its equatorial bulge turns the plane of a low orbit by several degrees a day. Low orbits also pass through the thin upper atmosphere. And the Sun and the Moon pull on everything. Over a single orbit these effects are small, but over weeks they aren't, and the lesson on [perturbations](lesson:perturbations) deals with them. Three or more bodies all pulling on one another at once is a different and much harder subject, taken up in [the three-body problem](lesson:three-body).
:::

```problem
id: barycentre-distance
level: 1
quick: true
cases:
  - {pair: the Earth and the Moon, big: the Earth, m1: 5.972e24, m2: 7.346e22, d: 384400, R: 6371}
  - {pair: Pluto and Charon, big: Pluto, m1: 1.303e22, m2: 1.586e21, d: 19596, R: 1188}
  - {pair: the Sun and Jupiter, big: the Sun, m1: 1.989e30, m2: 1.898e27, d: 778.5e6, R: 696000}
derived:
  x: d * m2 / (m1 + m2)
  ratio: x / R
prompts:
  - |
    The centers of {{pair}} are ${{d}}\,\text{km}$ apart, and their masses are ${{m1:e3}}\,\text{kg}$ and ${{m2:e3}}\,\text{kg}$. How far from the center of {{big}} is their barycenter, in km?
  - |
    How far is the common center of mass of {{pair}} from the center of {{big}}? The masses are ${{m1:e3}}$ and ${{m2:e3}}\,\text{kg}$, and the centers are ${{d}}\,\text{km}$ apart.
answer: x
unit: km
hint: The center of mass splits the separation in the inverse ratio of the masses, so its distance from the big body is the fraction $m_2/(m_1+m_2)$ of the separation.
solution: |
  Put the big body at the origin and the small one at distance $d$. The center of mass is the mass-weighted average of the two positions, and since the big body sits at zero, only the small body's term is left:

  $$x = \frac{m_2\,d}{m_1+m_2} = \frac{ {{m2:e3}} \times {{d}} }{ {{m1:e3}} + {{m2:e3}} } = {{x}}\,\text{km}$$

  That's ${{ratio:3}}$ times the radius of {{big}} (${{R}}\,\text{km}$). If the ratio is below 1, the balance point is inside the body, and it looks as though the small body simply orbits the big one. If it's above 1, both bodies visibly circle a point in empty space.
```

## The angular momentum

From here on the planet sits still and a spacecraft coasts around it. The pull on the spacecraft always points along $\mathbf{r}$, straight at the planet's center. A force that always aims at one fixed point is called a [[central-force]], and in [rotational dynamics](lesson:rotational-dynamics) we saw what that buys us. The torque about the center is $\boldsymbol\tau = \mathbf{r}\times\mathbf{F}$, and a force along $\mathbf{r}$ has no lever arm, so a central force exerts no [[torque]] about its center. With no torque, the angular momentum $\mathbf{L} = m\,\mathbf{r}\times\mathbf{v}$ can't change.

The mass has already dropped out of the equation of motion, so let's divide it out of $\mathbf{L}$ as well and work per kilogram. What's left is the [[specific-angular-momentum]]

$$\mathbf{h} = \mathbf{r}\times\mathbf{v}$$

whose units are a distance times a speed, $\text{km}^2/\text{s}$ in the units orbital work uses.

We could take its conservation on trust from the torque argument, but I'd rather see it come straight out of the equation of motion, $\ddot{\mathbf{r}} = -\mu\mathbf{r}/r^3$, and it only takes two lines. Differentiate with the product rule, keeping the factors in their order, because a cross product changes sign if you swap them:

$$\dot{\mathbf{h}} = \dot{\mathbf{r}}\times\mathbf{v} + \mathbf{r}\times\dot{\mathbf{v}}$$

Now $\dot{\mathbf{r}}$ is just $\mathbf{v}$, and $\dot{\mathbf{v}}$ is the acceleration $\ddot{\mathbf{r}}$, which is $-\mu\mathbf{r}/r^3$:

$$\dot{\mathbf{h}} = \mathbf{v}\times\mathbf{v} + \mathbf{r}\times\left(-\frac{\mu}{r^3}\,\mathbf{r}\right)$$

The cross product of two parallel vectors is zero, and both terms are of that kind: the first is $\mathbf{v}$ crossed with itself, and the second is $\mathbf{r}$ crossed with a multiple of itself. So $\dot{\mathbf{h}} = 0$, and $\mathbf{h}$ is constant in direction and in size. The first term would vanish for any motion at all. The second vanishes because the force points along $\mathbf{r}$, and that's where the physics is.

:::think
So $\mathbf{h}$ is a fixed vector. What does that tell you about the direction of $\mathbf{r}$ at every moment of the flight?

---

A cross product is perpendicular to both of its factors, so $\mathbf{r}\cdot\mathbf{h} = 0$ at every instant. The position vector always lies in the plane through the planet's center that's perpendicular to $\mathbf{h}$, and since $\mathbf{h}$ never changes, neither does that plane. The same argument works for the velocity.

So the whole orbit lies in one fixed [[orbital-plane]] through the center of the planet, and a problem in three dimensions has become a problem in two without any more work.
:::

Notice where that plane goes. It always passes through the center of the Earth, and at the moment of launch it passes through the launch site as well. Not for long, though, because the plane stays fixed while the turning Earth carries the site out of it. That matters a great deal for where rockets are launched from, and, as [launch windows](lesson:launch-windows) will show, for when. A rocket launched due east from Cape Canaveral, at latitude 28.5°, goes into an orbit inclined at 28.5° to the equator, and nothing it does afterward will change that except a burn to turn the plane. Those [plane changes](lesson:oberth-plane-changes) are among the costliest maneuvers in spaceflight.

That's the direction of $\mathbf{h}$. Its size depends only on the part of the velocity that points across $\mathbf{r}$. The magnitude of a cross product is $rv\sin\alpha$, where $\alpha$ is the angle between the two vectors, and $v\sin\alpha$ is exactly the part of $\mathbf{v}$ that points across $\mathbf{r}$; the part along $\mathbf{r}$ contributes nothing. Orbital work doesn't use $\alpha$, though. It gives the direction of flight by the [[flight-path-angle]] $\gamma$, the angle of the velocity above the local horizontal, which is the line perpendicular to $\mathbf{r}$, as in the drawing. So $\alpha = 90° - \gamma$, the part across is $v\sin(90° - \gamma) = v\cos\gamma$, and

$$h = r\,v_\perp = r\,v\cos\gamma$$

::figure[The velocity splits into a radial part along $\mathbf{r}$ and a transverse part across it. Only the transverse part, $v\cos\gamma$, enters the angular momentum.]{src="figures/two-body-problem-velocity-parts.svg" alt="A spacecraft on its orbit with the radius vector r drawn from the planet's center. Its velocity v makes the flight-path angle gamma with the local horizontal, the line perpendicular to r. The velocity splits into a radial part, v sin gamma, along r, and a transverse part, v cos gamma, across r. Only the transverse part contributes to r cross v, so h equals r v cos gamma."}

Try it at the extremes. A spacecraft moving horizontally has $\gamma = 0$ and $h = rv$, the most it can carry at that speed and radius. One climbing steeply at the same speed and radius carries less. And a body falling straight in, with $\gamma = -90°$, carries none at all.

```problem
id: h-from-state
level: 1
cases:
  - {body: the Earth, mu: 398600, R: 6371}
  - {body: Mars, mu: 42830, R: 3390}
  - {body: the Moon, mu: 4903, R: 1737}
params:
  zf: {range: [0.05, 0.4], step: 0.01}
  f: {range: [1.0, 1.2], step: 0.01}
  gam: {range: [2, 25], step: 1}
derived:
  z: round(zf * R, -1)
  r: R + z
  v: round(sqrt(mu / r) * f, 2)
  h: r * v * cosd(gam)
prompts:
  - |
    A spacecraft is ${{z}}\,\text{km}$ above {{body}} (radius ${{R}}\,\text{km}$), moving at ${{v}}\,\text{km/s}$ with a flight-path angle of ${{gam}}°$. What is the magnitude of its specific angular momentum, in $\text{km}^2/\text{s}$?
  - |
    A probe ${{z}}\,\text{km}$ above {{body}} (radius ${{R}}\,\text{km}$) is moving at ${{v}}\,\text{km/s}$, with its velocity ${{gam}}°$ above the local horizontal. Find $h$ in $\text{km}^2/\text{s}$.
answer: h
unit: km²/s
hints:
  - Only the horizontal part of the velocity counts, $v_\perp = v\cos\gamma$, and $r$ is measured from the center of the body, not from its surface.
solution: |
  First the radius, measured from the center: $r = {{R}} + {{z}} = {{r}}\,\text{km}$. Only the part of the velocity across $\mathbf{r}$ contributes to $\mathbf{r}\times\mathbf{v}$, and with the flight-path angle measured from the horizontal, that part is $v\cos\gamma$. So

  $$h = r\,v\cos\gamma = {{r}} \times {{v}} \times \cos {{gam}}° = {{h}}\,\text{km}^2/\text{s}$$
```

```problem
id: plane-through-centre
type: self
level: 2
prompts:
  - |
    A launch company in Norway, at 69° N, would like to put a satellite into an equatorial orbit using only the climb to orbit, with no plane-change burn afterward. Explain in three or four sentences why it can't, and say what the lowest inclination is that it can reach directly.
  - |
    Why can't a rocket launched from a site at latitude $\phi$ reach an orbit with an inclination smaller than $\phi$ without a separate plane-change maneuver? Answer in a few sentences, using the conservation of angular momentum.
rubric:
  - Gravity is a central force, so $\mathbf{h}$ is fixed and the orbit stays in one plane
  - That plane always contains the center of the Earth, and at the moment of launch it contains the launch site, because the climb to orbit is flown within it
  - A plane through the Earth's center and a point at latitude $\phi$ is inclined at least $\phi$ to the equator, so $i \ge \phi$ (69° for a site at 69° N); a launch due east achieves exactly that
solution: |
  Once the engines stop, the only force is gravity, and it points at the Earth's center. It exerts no torque about that center, so $\mathbf{h} = \mathbf{r}\times\mathbf{v}$ is fixed and the orbit stays in one plane through the center of the Earth.

  The climb to orbit is flown within that same plane, without turning aside, so at the moment of launch the plane also passed through the launch site, a point at latitude $\phi$. (The site doesn't stay in the plane, since the turning Earth carries it out straight afterward.) A plane through the Earth's center and a point at latitude $\phi$ is tilted at least $\phi$ to the equator. So the best a launch from latitude $\phi$ can do directly is $i = \phi$, by launching due east; from a site in Norway at 69° N, that's about 69°. Anything lower means turning the plane later, which is costly, and is best done far from the Earth, where the spacecraft is moving slowly.
```

## The energy

The second conserved quantity is an energy, and we should expect one. Gravity always points at the center, with a strength that depends only on the distance, and a force like that can be written as the slope of a potential, so the kinetic and potential energy together ought to stay fixed. In [gravitation](lesson:gravitation) we got there by working out the potential first. Here I'd rather get it the way we just got $\mathbf{h}$, straight from the equation of motion, because then you can watch both conserved quantities come out of the one equation by the same kind of move, with a dot product where the cross product was.

Work is force times displacement, so the rate of doing work is force times velocity. To get at the energy, then, we dot the equation of motion, $\dot{\mathbf{v}} = -\mu\mathbf{r}/r^3$, with $\mathbf{v}$:

$$\mathbf{v}\cdot\dot{\mathbf{v}} = -\frac{\mu}{r^3}\,\mathbf{r}\cdot\mathbf{v}$$

The left side is a derivative in disguise. Differentiate $v^2 = \mathbf{v}\cdot\mathbf{v}$ and you get $2\,\mathbf{v}\cdot\dot{\mathbf{v}}$, so the left side is $\frac{d}{dt}\big(\tfrac12 v^2\big)$.

The right side gives way to the same move. Since $\mathbf{v} = \dot{\mathbf{r}}$, it contains $\mathbf{r}\cdot\dot{\mathbf{r}}$, and differentiating $\mathbf{r}\cdot\mathbf{r} = r^2$ gives $2\,\mathbf{r}\cdot\dot{\mathbf{r}} = 2r\dot r$, so $\mathbf{r}\cdot\dot{\mathbf{r}} = r\dot r$. Don't read $\dot r$ as the speed. It's how fast the distance from the center is changing, and on a low circular orbit the speed is 7.7 km/s while $\dot r$ is zero. The right side becomes

$$-\frac{\mu}{r^3}\,r\dot r = -\frac{\mu}{r^2}\,\dot r = \frac{d}{dt}\left(\frac{\mu}{r}\right)$$

where the last step is the chain rule read backward: the derivative of $\mu/r$ with respect to $r$ is $-\mu/r^2$, and multiplying by $\dot r$ turns it into a derivative with respect to time. Now both sides are rates of change. Move everything to one side,

$$\frac{d}{dt}\left(\frac{v^2}{2} - \frac{\mu}{r}\right) = 0$$

and the quantity in the brackets never changes.

:::key[The two conserved quantities]
$$\mathbf{h} = \mathbf{r}\times\mathbf{v}, \qquad \varepsilon = \frac{v^2}{2} - \frac{\mu}{r}$$

The [[specific-angular-momentum|specific angular momentum]] $\mathbf{h}$ and the [[specific-orbital-energy]] $\varepsilon$ are constant along any coasting orbit. Bound orbits have $\varepsilon < 0$.
:::

$\varepsilon$ is the kinetic energy per kilogram minus the depth of the potential well per kilogram (the potential energy $-\mu m/r$ from gravitation, with the $m$ divided out). As the body climbs it trades speed for height, and as it falls it trades the height back, and the total stays where it was. It's the same energy that appeared in [gravitation](lesson:gravitation), now with a name of its own.

Its sign tells us whether the body can ever get away. Far from the planet $\mu/r$ goes to zero, so a body that made it out to infinity would have $\varepsilon = v^2/2$, which can't be negative. A body with $\varepsilon < 0$ can never get there, and it's bound.

:::rule[Work per kilogram, in km and s]
Orbital calculations are done in km and km/s, with $\mu$ in $\text{km}^3/\text{s}^2$ (for the Earth, $398{,}600$). The energy $\varepsilon$ then comes out in $\text{km}^2/\text{s}^2$, which is numerically equal to MJ/kg. Mixing meters and kilometers is the most common error in this kind of arithmetic.
:::

Try both on the 400 km circular orbit. Measured from the center that's $r = 6{,}771\,\text{km}$, and the speed is $7.673\,\text{km/s}$. The kinetic term is $7.673^2/2 = 29.44$ and the potential term is $398{,}600/6{,}771 = 58.87$, so $\varepsilon = 29.44 - 58.87 = -29.43\,\text{km}^2/\text{s}^2$, which is the $-29.4\,\text{MJ/kg}$ we had in gravitation. On a circle the velocity is horizontal, so $\cos\gamma = 1$ and $h = 6{,}771 \times 7.673 \approx 51{,}950\,\text{km}^2/\text{s}$.

What the pair is really for is getting from one point of an orbit to another.

:::example[Two snapshots, one orbit]
A satellite is at $r = 7{,}000\,\text{km}$ from the Earth's center, moving at $8.20\,\text{km/s}$ with its velocity $10°$ above the horizontal. Some time later it is at $r = 9{,}000\,\text{km}$. How fast is it moving then, and at what flight-path angle?

---

It has climbed, so we expect it to be slower. What happens to the angle is less obvious, so let's see.

The energy gives us the speed. At the first point

$$\varepsilon = \frac{8.20^2}{2} - \frac{398{,}600}{7{,}000} = 33.62 - 56.94 = -23.32\,\text{km}^2/\text{s}^2$$

The energy at the second point is the same, so set $v_2^2/2 - \mu/r_2$ equal to it and solve for $v_2$:

$$v_2 = \sqrt{2\left(\varepsilon + \frac{\mu}{r_2}\right)} = \sqrt{2\,(-23.32 + 44.29)} = 6.48\,\text{km/s}$$

The angular momentum gives us the direction. $h = 7{,}000 \times 8.20 \times \cos 10° = 56{,}530\,\text{km}^2/\text{s}$, and it's the same at the second point, so there the horizontal part of the velocity is $v_\perp = h/r_2 = 6.28\,\text{km/s}$. The horizontal part over the whole speed is the cosine of the flight-path angle, and since a cosine this close to 1 is touchy, carry one more figure in each speed:

$$\cos\gamma_2 = \frac{v_\perp}{v_2} = \frac{6.281}{6.475} = 0.970 \quad\Longrightarrow\quad \gamma_2 = 14.1°$$

The satellite has slowed while climbing, as we expected, and it's climbing more steeply than before. To keep $h$ fixed, the horizontal part of the velocity had to shrink in proportion to $1/r$, from $8.20\cos 10° = 8.08$ to 6.28 km/s, which is a little more than the speed itself shrank, so the velocity has tipped a little further upward. And we got all of this without following the satellite along its path at all: the two conservation laws took the speed and direction at one point straight to the speed and direction at the other.
:::

```problem
id: speed-at-new-radius
level: 2
cases:
  - {body: the Earth, mu: 398600, R: 6371}
  - {body: Mars, mu: 42830, R: 3390}
  - {body: the Moon, mu: 4903, R: 1737}
params:
  k1: {range: [1.05, 1.3], step: 0.01}
  k2: {range: [1.4, 2.5], step: 0.05}
  f: {range: [1.12, 1.3], step: 0.01}
derived:
  r1: round(k1 * R, -1)
  r2: round(k2 * R, -1)
  v1: round(f * sqrt(mu / r1), 2)
  eps: v1^2 / 2 - mu / r1
  v2sq: 2 * (eps + mu / r2)
  v2: sqrt(v2sq)
require: v2sq > 0.5
prompt: |
  A spacecraft coasting around {{body}} ($\mu = {{mu}}\,\text{km}^3/\text{s}^2$) passes $r = {{r1}}\,\text{km}$ from the center at ${{v1}}\,\text{km/s}$. Some time later it's at $r = {{r2}}\,\text{km}$. How fast is it moving there, in km/s?
answer: v2
unit: km/s
hints:
  - The specific orbital energy $\varepsilon = v^2/2 - \mu/r$ is the same at both points.
solution: |
  Nothing but gravity acts during the coast, so the energy per kilogram is the same at both points. Work it out at the first point, where we know both the speed and the radius:

  $$\varepsilon = \frac{ {{v1}}^2 }{2} - \frac{ {{mu}} }{ {{r1}} } = {{eps:5}}\,\text{km}^2/\text{s}^2$$

  At the second point $v_2^2/2 - \mu/r_2$ has to equal the same $\varepsilon$, and solving that for the speed gives

  $$v_2 = \sqrt{2\left(\varepsilon + \frac{\mu}{r_2}\right)} = \sqrt{2\left({{eps:5}} + \frac{ {{mu}} }{ {{r2}} }\right)} = {{v2:3}}\,\text{km/s}$$

  The spacecraft slowed as it climbed, just as a ball thrown upward does. And notice that we never needed to know which way it was moving.
```

```problem
id: flight-path-angle-later
level: 3
params:
  r1: {range: [6800, 7400], step: 50}
  f: {range: [1.08, 1.22], step: 0.01}
  g1: {range: [0, 12], step: 1}
  r2: {range: [8500, 11000], step: 250}
derived:
  mu: 398600
  v1: round(f * sqrt(mu / r1), 2)
  eps: v1^2 / 2 - mu / r1
  v2sq: 2 * (eps + mu / r2)
  v2: sqrt(v2sq)
  h: r1 * v1 * cosd(g1)
  vp2: h / r2
  c2: vp2 / v2
  g2: acosd(c2)
require: [v2sq > 1, c2 < 0.995]
prompt: |
  A satellite is ${{r1}}\,\text{km}$ from the Earth's center, moving at ${{v1}}\,\text{km/s}$ with a flight-path angle of ${{g1}}°$. Later, climbing, it reaches $r = {{r2}}\,\text{km}$. What is its flight-path angle there, in degrees? Use $\mu = 398{,}600\,\text{km}^3/\text{s}^2$.
answer: g2
unit: °
abs: 0.4
hints:
  - Conservation of energy gives the speed at the new radius.
  - Conservation of angular momentum gives the horizontal component of the velocity there. Compare the two.
solution: |
  At the new radius there are two things we don't know, the speed and the direction, and we have two conservation laws to find them with.

  The energy gives the speed. $\varepsilon = {{v1}}^2/2 - 398{,}600/{{r1}} = {{eps:5}}\,\text{km}^2/\text{s}^2$, and it's the same at the new radius, so

  $$v_2 = \sqrt{2\,(\varepsilon + \mu/r_2)} = {{v2:5}}\,\text{km/s}$$

  The angular momentum gives the horizontal part of that speed. $h = {{r1}} \times {{v1}} \times \cos {{g1}}° = {{h:5}}\,\text{km}^2/\text{s}$, and it's the same at the new radius, so there $v_\perp = h/r_2 = {{vp2:5}}\,\text{km/s}$. The horizontal part over the whole speed is the cosine of the flight-path angle:

  $$\cos\gamma_2 = \frac{v_\perp}{v_2} = {{c2:4}} \quad\Longrightarrow\quad \gamma_2 \approx {{g2:.1f}}°$$

  It took both laws. Energy on its own gives the speed, and angular momentum on its own gives the horizontal speed; only the two together give the direction.
```

## Equal areas in equal times

Kepler found a rule in the motion of Mars long before anyone could explain it: the line from the Sun to the planet sweeps out area at a steady rate. It's the conservation of $\mathbf{h}$, seen as geometry, and polar coordinates are what let us see it.

So work in polar coordinates $(r, \theta)$ in the orbital plane, with $\theta$ the angle the radius vector has turned through. The velocity has two parts. The radial part is $\dot r$, how fast the distance is changing. The transverse part is $r\dot\theta$, because a point at radius $r$ turning at $\dot\theta$ radians per second moves sideways at $r\dot\theta$. Only the transverse part counts in $\mathbf{r}\times\mathbf{v}$, as we saw with the flight-path angle, so

$$h = r\,v_\perp = r^2\dot\theta$$

:::think
In a short time $dt$ the radius vector turns through $d\theta$ and sweeps out a thin, nearly triangular sliver. What is its area $dA$, and what then is $dA/dt$?

---

The sliver is a triangle with two sides of length $r$ and the small angle $d\theta$ between them. Take one side as the base; the height is the short arc $r\,d\theta$. Half the base times the height is

$$dA = \tfrac12\,r \cdot r\,d\theta$$

and dividing by $dt$,

$$\frac{dA}{dt} = \frac12 r^2\dot\theta = \frac{h}{2}$$

That's half of $h$, and $h$ doesn't change, so the line from the planet to the spacecraft sweeps out area at a steady rate.
:::

:::key[Kepler's second law]
The line from the central body to an orbiting body sweeps out equal areas in equal times. The rate is $dA/dt = h/2$.
:::

Now look back at what you needed for that. Only that $h$ is constant, and that needed only a force pointing at the center. The inverse square never came into it. So [[keplers-second-law|Kepler's second law]] holds for any central force whatever. It's the conservation of angular momentum, written as a statement about areas.

You can watch it in the figure. Each shaded slice is swept in the same time, and the readout of $h = r\,v_\perp$ stays put while the distance and the speed trade off against each other. Push the eccentricity up and look at the shapes of the slices.

::widget{name="equal-areas"}

The law sets the rhythm of every eccentric orbit. Close to the planet the radius is short, so to sweep its fixed share of area the sliver has to be wide, and the spacecraft moves fast. Far from the planet the radius is long, the sliver is thin, and the spacecraft moves slowly. At the nearest and farthest points of the orbit, called periapsis and apoapsis (perigee and apogee when the planet is the Earth), the velocity is purely transverse ($\gamma = 0$), so there $h = r_p v_p = r_a v_a$, and

$$\frac{v_a}{v_p} = \frac{r_p}{r_a}$$

A Molniya communications satellite passes perigee about 6,900 km from the Earth's center at 10.0 km/s, and reaches apogee at 46,200 km. The ratio predicts a speed at apogee of $10.0 \times 6{,}900/46{,}200 = 1.5\,\text{km/s}$, and that's what the satellite really does: it crawls along up there at less than a sixth of its perigee speed. In the [next lesson](lesson:conic-orbits) we'll find the shape of an orbit like this, and in [Kepler's equation](lesson:keplers-equation) how long the satellite spends near apogee.

:::aside[Kepler's order of discovery]
Kepler found the equal-areas law in 1602, before he knew that Mars moved on an ellipse, so he was testing it on the wrong shape. It took him about three more years of laborious calculation to arrive at the ellipse. Newton showed some eighty years later that both laws follow from a single force law.
:::

```problem
id: apoapsis-speed-expression
type: expression
level: 1
quick: true
vars: {vp: [1, 11], rp: [6600, 20000], ra: [20000, 80000]}
prompt: |
  A spacecraft passes periapsis at radius `rp` with speed `vp`. Its apoapsis is at radius `ra`. Write an expression for its speed at apoapsis.
answer: vp * rp / ra
answerTex: v_p\,r_p / r_a
solution: |
  At periapsis and at apoapsis the velocity is square to the radius, so at those two points $h = rv$ exactly, with no cosine. $h$ is the same at both, so

  $$r_p v_p = r_a v_a \qquad\Longrightarrow\qquad v_a = \frac{v_p\,r_p}{r_a}$$
```

```problem
id: areal-rate-sweep
level: 2
cases:
  - {body: the Earth, mu: 398600, R: 6371}
  - {body: Mars, mu: 42830, R: 3390}
  - {body: the Moon, mu: 4903, R: 1737}
params:
  zf: {range: [0.03, 0.3], step: 0.01}
derived:
  z: round(zf * R, -1)
  r: R + z
  v: sqrt(mu / r)
  h: r * v
  rate: h / 2
  T: 2 * pi * r^2 / h
  Tmin: T / 60
prompt: |
  A satellite is on a circular orbit ${{z}}\,\text{km}$ above {{body}} ($\mu = {{mu}}\,\text{km}^3/\text{s}^2$, radius ${{R}}\,\text{km}$). Find the rate at which its radius vector sweeps out area, and use it to find the orbital period in minutes.
answer: Tmin
unit: min
hints:
  - On a circle $v = \sqrt{\mu/r}$ and the velocity is entirely perpendicular to the radius, so $h = rv$.
  - In one period the radius vector sweeps the whole disc, of area $\pi r^2$, at the rate $h/2$.
solution: |
  Start with the speed and the angular momentum. The radius is $r = {{R}} + {{z}} = {{r}}\,\text{km}$, the circular orbit speed from gravitation is $v = \sqrt{ {{mu}}/{{r}} } = {{v:5}}\,\text{km/s}$, and since the velocity on a circle is all horizontal, $h = rv = {{h:5}}\,\text{km}^2/\text{s}$.

  The radius vector sweeps area at $h/2 = {{rate:5}}\,\text{km}^2/\text{s}$. In one revolution it sweeps the whole disc, so the period is the disc's area divided by that rate:

  $$T = \frac{\pi r^2}{h/2} = \frac{\pi \times {{r}}^2}{ {{rate:5}} } \approx {{T:4}}\,\text{s} = {{Tmin:3}}\,\text{min}$$

  That's the same as $2\pi r / v$, as it has to be. The areal-rate method is the one that generalizes: in [vis-viva](lesson:vis-viva) it gives the period of any ellipse.
```

:::recap
- Two bodies under their mutual gravity reduce to one: $\ddot{\mathbf{r}} = -\mu\mathbf{r}/r^3$ with $\mu = G(m_1+m_2)$. Both bodies circle their barycenter, on opposite sides of it.
- Gravity is a central force, so $\mathbf{h} = \mathbf{r}\times\mathbf{v}$ is constant and the orbit stays in a fixed plane through the planet's center. That's why the latitude of the launch site limits the inclination.
- The specific energy $\varepsilon = v^2/2 - \mu/r$ is constant too, and bound orbits have $\varepsilon < 0$.
- $h = r v\cos\gamma = r^2\dot\theta$, and the radius vector sweeps out area at the rate $h/2$. That's Kepler's second law, and it holds for any central force.
- At periapsis and apoapsis $r_p v_p = r_a v_a$, so a spacecraft moves fastest at periapsis and slowest at apoapsis.
:::
