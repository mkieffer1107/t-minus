---
id: three-body
title: The Three-Body Problem and Lagrange Points
summary: What changes when a third body joins the two-body problem; the five places where a spacecraft can ride along with two orbiting bodies, which of them are stable, and the halo orbits flown around them.
minutes: 40
prereqs:
  - interplanetary
  - nonlinear-linearization
exercises:
  - circular-motion
  - nonlinear-linearization
objectives:
  - Set up the circular restricted three-body problem in a rotating frame
  - Use the effective potential and the Jacobi constant to find the regions a spacecraft can never reach
  - Locate the five Lagrange points and explain their stability, including the mass-ratio condition for L4 and L5
  - Estimate the distance to L1 and L2 with the Hill-sphere approximation
  - Explain what halo orbits are and why missions such as JWST fly them
terms:
  - three-body-problem
  - lagrange-point
  - halo-orbit
  - effective-potential
  - hill-sphere
  - rotating-frame-potential
notes: "r_Hill ≈ a (m/3M)^(1/3): Sun–Earth L1/L2 ≈ 1.5 million km. Widget: lagrange-points (built in orbits-3):
  effective-potential shading with L1–L3 contours and a test particle released at rest (forbidden region
  shown); L4/L5 stability μ < 0.0385 (M/m > 24.96). NRHO for Gateway as the aside. The glossary term
  rotating-frame-potential is presented as the Jacobi constant."
---

The James Webb Space Telescope goes around the Sun once a year, in step with the Earth, but it does it from 1.5 million km farther out. That shouldn't work. By [[keplers-third-law|Kepler's third law]] a year goes as $r^{3/2}$, so an orbit 1% bigger (1.5 million km is 1% of the Earth's 150 million) should take 1.5% longer, about five and a half days. Something is pulling the telescope around faster than the Sun alone would, and it's the Earth. The telescope is on the far side of us, so the Earth's pull adds to the Sun's, by exactly enough to keep it in step.

For any two bodies going around each other there are five places like that, where a small third body can ride along with the pair. The two-body problem knows nothing about them. They exist only because two bodies pull at once, so to find them we have to take on the three-body problem, the one Newton is reported to have said made his head ache.

## Adding one more body

Two bodies we can solve completely. Add a third and that's gone. The motion of three bodies pulling on one another has no general solution in closed form, and in the 1890s Poincaré showed that it's typically chaotic: two starting states that differ by almost nothing can end up doing completely different things. Mission design copes by simplifying.

The simplification that works is the **circular restricted** [[three-body-problem]], and it makes two assumptions. The first is that the two big bodies, the primaries, with masses $M$ and $m$, circle their common center of mass a distance $a$ apart, at the circular-orbit rate $\omega = \sqrt{G(M+m)/a^3}$. The second is that the third body, the spacecraft, is far too light to disturb them.

Now we watch from a frame that turns with the primaries. In it they stand still, and that's the whole point: the spacecraft moves over a fixed landscape instead of a swinging one. The price is the two [fictitious forces](lesson:circular-motion) of a rotating frame. Per kilogram, they're the [[centrifugal-force]] $\omega^2\mathbf r$, pointing straight out from the axis, and the [[coriolis-effect]] $-2\boldsymbol\omega\times\mathbf v$, a sideways push on anything that moves in the frame.

Put the origin at the center of mass, with the $x$-axis through the primaries and the rotation about $z$. Gravity is the slope of a potential, and conveniently so is the centrifugal force, so the two combine into one [[effective-potential]] per kilogram:

$$U(x, y) = -\frac{GM}{r_1} - \frac{Gm}{r_2} - \tfrac12\omega^2(x^2 + y^2)$$

Here $r_1$ and $r_2$ are the spacecraft's distances from the two primaries, and the first two terms are their ordinary gravitational potentials. The third is the centrifugal one. You can check it by taking minus its gradient, with $r^2 = x^2 + y^2$ the squared distance from the axis: $-\nabla\left(-\tfrac12\omega^2 r^2\right) = \omega^2\mathbf r$, outward and growing with distance. (I've written $U$ in the plane of the primaries, where all five Lagrange points lie.)

The Coriolis force won't go into a potential, because it depends on how the spacecraft is moving and not only on where it is. It stays as a separate term:

$$\ddot{\mathbf r} = -\nabla U - 2\boldsymbol\omega\times\dot{\mathbf r}$$

That has no closed-form solution. But one thing in it is conserved, and it's worth a lot.

:::think
In an inertial frame a spacecraft's energy isn't conserved, because the moving primaries keep changing the pull on it. That's where the flyby in the [last lesson](lesson:gravity-assist) got its energy. In the rotating frame, though, nothing in $U$ moves. Show that $E = \tfrac12 v^2 + U$, with $v$ the speed in the rotating frame, stays constant along any trajectory. What does that tell you about where a spacecraft with a given $E$ can go?

---

Differentiate. The first term gives $\mathbf v\cdot\dot{\mathbf v}$. $U$ changes only because the spacecraft moves through it, so by the chain rule $dU/dt = \nabla U\cdot\mathbf v$. Then put in the equation of motion, $\dot{\mathbf v} = -\nabla U - 2\boldsymbol\omega\times\mathbf v$:

$$\frac{dE}{dt} = \mathbf v\cdot\dot{\mathbf v} + \nabla U\cdot\mathbf v = \mathbf v\cdot\left(-\nabla U - 2\boldsymbol\omega\times\mathbf v\right) + \nabla U\cdot\mathbf v = -2\,\mathbf v\cdot(\boldsymbol\omega\times\mathbf v) = 0$$

The gradient terms cancel, and the last one is zero because $\boldsymbol\omega\times\mathbf v$ is perpendicular to $\mathbf v$. The Coriolis force always pushes at right angles to the motion, so it can turn the spacecraft but does no work on it.

And since $\tfrac12 v^2$ can't be negative, the spacecraft can only be where $U \le E$. Regions with $U > E$ are forbidden to it, however it moves. Their edge, where it could only arrive with zero speed, is called the zero-velocity curve.
:::

This conserved $E$ is the [[rotating-frame-potential|Jacobi constant]]. Astronomers usually quote $C_J = -2E$ in normalized units, so watch for the factor when you meet it elsewhere. It's the only conserved quantity the problem has. That isn't enough to solve the motion, but it's enough to draw a map, for a given $E$, of where a spacecraft can go and where it never can.

## Five points of equilibrium

A spacecraft at rest in the rotating frame feels no Coriolis force, since that needs a velocity, so the equation of motion leaves only $\ddot{\mathbf r} = -\nabla U$. It stays at rest, then, wherever $\nabla U = 0$, at the flat spots of the effective potential. There are five of them, the [Lagrange points](term:lagrange-point).

::figure[The effective potential of two bodies in their rotating frame, sketched as contour lines with the mass ratio exaggerated. L1, L2 and L3 sit at saddles of the landscape, and L4 and L5 at the tops of two hills, each the third corner of an equilateral triangle.]{src="figures/three-body-potential.svg" alt="A sketch of the effective potential in the frame rotating with two bodies, drawn as contour lines, with the mass ratio exaggerated to 9 to 1. Deep closed contours ring each body. Three Lagrange points lie on the line through the bodies: L1 between them and L2 and L3 beyond each, each at a saddle where contour lines cross. L4 and L5 lie off the line, at the tops of two broad hills, each forming an equilateral triangle with the two bodies."}

Three lie on the line through the primaries: **L1** between them, **L2** beyond the smaller body and **L3** beyond the larger. To pin them down you set the slope of $U$ along the line to zero, and clearing the fractions leaves a polynomial of the fifth degree. That gets solved numerically, and [[newtons-method|Newton's method]], which we used on [Kepler's equation](lesson:keplers-equation), finds each root in a few steps. The other two, **L4** and **L5**, sit 60° ahead of the smaller body and 60° behind it, each making an equilateral triangle with the two primaries.

:::think
Why equilateral triangles? Take a point the distance $a$ from *both* primaries, and work in the inertial frame, where all we need is for gravity to bend its path around a circle at the primaries' rate $\omega$. Which way does the total pull on it point, and is it the right size?

---

The pull toward $M$ has size $GM/a^2$ and points along $\mathbf r_M - \mathbf r$, a vector of length $a$, so as a vector it's $GM(\mathbf r_M - \mathbf r)/a^3$. The pull toward $m$ is the same with $m$ for $M$. Add them:

$$\frac{G}{a^3}\left[M(\mathbf r_M - \mathbf r) + m(\mathbf r_m - \mathbf r)\right] = \frac{G(M+m)}{a^3}(\mathbf r_\text{cm} - \mathbf r)$$

That step is just the definition of the center of mass, $M\mathbf r_M + m\mathbf r_m = (M+m)\,\mathbf r_\text{cm}$, and the factor in front is $\omega^2$. So the net pull points exactly at the center of mass, with magnitude $\omega^2 |\mathbf r - \mathbf r_\text{cm}|$, which is precisely the inward pull needed to go around the center of mass at rate $\omega$. A body there, moving with the frame, stays with the frame. Nothing in this used the ratio of the masses, so it holds for any pair.
:::

## The distance to L1 and L2

L1 and L2 are where spacecraft actually go, and when one primary is much lighter than the other, $m \ll M$, as the Earth is next to the Sun, we can find them with pencil and paper. The right half of the figure is the sum of pulls we just found at L4. The left half is the balance at L1.

::figure[Left: at L1 the two pulls oppose each other, and their difference is just the inward pull needed to go around at the primaries' rate. Right: at L4, equally far from both bodies, the two pulls add up to a pull aimed at the center of mass (+), as circular motion requires. Mass ratio 9 : 1, not to scale.]{src="figures/three-body-balance.svg" alt="Two force balances in the rotating frame. Left, at L1 between a large body M and a small body m: M pulls toward itself, m pulls the other way, and the difference between the two pulls is exactly the inward pull needed to go around with the bodies at their angular rate. Right, at L4, a point the same distance a from both bodies: the two pulls, in proportion to the two masses, add up to a single pull that points at the center of mass, the center of the circular motion, which is why L4 sits at the corner of an equilateral triangle."}

Call L1's distance from the small body $r$. A spacecraft at L1 has to go around at the primaries' rate, on a circle of radius about $a - r$ around the large body. (Strictly the circle is around the center of mass, but with $m \ll M$ that's nearly at the large body's center.) That takes an inward pull of $\omega^2(a - r)$ per kilogram, and what supplies it is the large body's pull minus the small body's pull the other way. With $m \ll M$ we can also take $\omega^2 \approx GM/a^3$. So

$$\frac{GM}{(a - r)^2} - \frac{Gm}{r^2} = \omega^2 (a - r)$$

We expect L1 to be close to the small body, since only there is its pull strong enough to count against the large one's. So $r \ll a$, and we can expand in $r/a$. On the left, take $a^2$ out of the denominator and use $(1 - r/a)^{-2} \approx 1 + 2r/a$. On the right, put in $\omega^2 = GM/a^3$ and take out the same $GM/a^2$:

$$\frac{GM}{a^2}\left(1 + \frac{2r}{a}\right) - \frac{Gm}{r^2} \approx \frac{GM}{a^2}\left(1 - \frac{r}{a}\right)$$

The big $GM/a^2$ terms cancel. They had to, because at $r = 0$ this is just the balance that keeps the small body in its own orbit. What's left is $2GMr/a^3 - Gm/r^2 = -GMr/a^3$, or

$$\frac{Gm}{r^2} = \frac{3GMr}{a^3}$$

The small body's pull, on the left, has to balance two effects. Twice $GMr/a^3$ is the large body's tide: L1 is nearer the large body than the small body is, so it's pulled harder. Once more is centrifugal: L1 goes around a smaller circle at the same rate, so it needs less inward pull, by $\omega^2 r$. Multiply both sides by $r^2 a^3/3GM$ to get $r^3 = (m/3M)\,a^3$, take the cube root, and we have the radius of the [[hill-sphere]], the region inside which the small body's gravity beats the large body's tide:

$$r_H \approx a\left(\frac{m}{3M}\right)^{1/3}$$

For the Sun and the Earth, $m/M = 3.0\times10^{-6}$. A third of that is a millionth, and the cube root of a millionth is a hundredth:

$$r_H \approx 1.496\times10^8\,\text{km} \times \left(1.0\times10^{-6}\right)^{1/3} = 1.50\times10^6\,\text{km}$$

That's the 1.5 million km we started with.

:::think
Set up the same balance at L2, a distance $r$ beyond the small body, and expand it the same way. How far out is L2?

---

At L2 the spacecraft goes around on a circle of radius $a + r$, and both bodies pull it inward, so the pulls add:

$$\frac{GM}{(a + r)^2} + \frac{Gm}{r^2} = \omega^2 (a + r)$$

Expand it as before:

$$\frac{GM}{a^2}\left(1 - \frac{2r}{a}\right) + \frac{Gm}{r^2} \approx \frac{GM}{a^2}\left(1 + \frac{r}{a}\right)$$

That's the L1 equation with the sign of every term in $r$ reversed. The $GM/a^2$ terms cancel and leave $Gm/r^2 = 3GMr/a^3$ again, so to first order L2 is as far from the small body as L1 is, on the other side.
:::

The cube root comes from the shape of the balance: the small body's pull falls as $1/r^2$ while the tide and the centrifugal term grow as $r$. That's why the Earth, with three millionths of the Sun's mass, still has its L1 and L2 a hundredth of the Sun's distance away. Here's the estimate against the exact distances from the smaller body:

| Pair | Hill estimate | L1, exact | L2, exact |
|---|:--:|:--:|:--:|
| Sun–Earth | 1.50 million km | 1.49 million km | 1.50 million km |
| Earth–Moon | 61,500 km | 58,000 km | 64,500 km |

For the Sun and the Earth it's good to 0.3%. For the Earth and the Moon it's off by about 5%, L1 closer and L2 farther. The terms we dropped were smaller than the ones we kept by roughly $r/a$, which is a hundredth for the Earth but about a sixth for the Moon.

In the figure below, a particle released at rest starts with $E$ equal to $U$ where it stands, so it can never climb above its starting level. Release one near L1 and one near L4, and keep the difference in mind for the next section.

::widget{name="lagrange-points"}

```problem
id: hill-radius
level: 1
quick: true
cases:
  - {pair: the Sun–Earth system, small: Earth, a: 1.496e8, ratio: 3.003e-6}
  - {pair: the Sun–Mars system, small: Mars, a: 2.279e8, ratio: 3.227e-7}
  - {pair: the Sun–Jupiter system, small: Jupiter, a: 7.785e8, ratio: 9.546e-4}
  - {pair: the Earth–Moon system, small: the Moon, a: 3.844e5, ratio: 0.01230}
derived:
  rH: a * cbrt(ratio / 3)
prompts:
  - |
    In {{pair}}, the smaller body is ${{a}}\,\text{km}$ from the larger and has ${{ratio}}$ times its mass. Estimate how far {{small}} is from its L1 and L2 points, in km.
  - |
    Estimate the radius of the Hill sphere of {{small}} in {{pair}}, where the separation is ${{a}}\,\text{km}$ and the mass ratio is ${{ratio}}$. Give it in km.
answer: rH
unit: km
tolerance: 0.02
hint: |
  L1 and L2 are each about one Hill radius from the small body, and $r_H \approx a\,(m/3M)^{1/3}$.
solution: |
  Divide the mass ratio by 3, take the cube root, and multiply by the separation:

  $$r_H \approx a\left(\frac{m}{3M}\right)^{1/3} = {{a}} \times \left(\frac{ {{ratio}} }{3}\right)^{1/3} = {{rH:3}}\,\text{km}$$

  L1 and L2 sit about this far from {{small}}, one on each side, with L1 a little closer than this and L2 a little farther.
```

```problem
id: hill-expression
type: expression
level: 2
vars: {a: [1, 100], m: [0.001, 1], M: [100, 10000]}
prompt: |
  A small body of mass `m` orbits a large mass `M` at distance `a`, with $m \ll M$. Along the line joining them, balance the small body's gravity against the tidal and centrifugal acceleration, to first order in $r/a$, and write the distance `r` from the small body to L1.
answer: a * cbrt(m / (3 * M))
answerTex: r \approx a\left(\frac{m}{3M}\right)^{1/3}
hints:
  - |
    A spacecraft at L1 goes around the large body at the primaries' rate, so $GM/(a-r)^2 - Gm/r^2 = \omega^2 (a - r)$, with $\omega^2 = GM/a^3$.
  - |
    Expand for small $r/a$, using $(1 - r/a)^{-2} \approx 1 + 2r/a$.
solution: |
  Put $\omega^2 = GM/a^3$ into the balance at L1. Take $a^2$ out of the first denominator and expand it, and take $GM/a^2$ out of the right-hand side:

  $$\frac{GM}{a^2}\left(1 + \frac{2r}{a}\right) - \frac{Gm}{r^2} \approx \frac{GM}{a^2}\left(1 - \frac{r}{a}\right)$$

  The $GM/a^2$ terms cancel, which leaves $2GMr/a^3 - Gm/r^2 = -GMr/a^3$, or $\dfrac{3GMr}{a^3} = \dfrac{Gm}{r^2}$. Multiply both sides by $r^2 a^3/3GM$ and take the cube root:

  $$r^3 = \frac{m}{3M}a^3 \qquad\Longrightarrow\qquad r = a\left(\frac{m}{3M}\right)^{1/3}$$

  The 3 is the large body's tide, which contributes 2, plus the centrifugal term, which contributes 1.
```

## Stable and unstable points

Being an equilibrium isn't enough. Nobody can put a spacecraft exactly on the point, and something always nudges it, so we need to know whether a small displacement stays small. That's what [linearization](lesson:nonlinear-linearization) tells us. Near the point, a small displacement $\boldsymbol\delta$ of the state (position and velocity in the rotating frame) obeys

$$\dot{\boldsymbol\delta} = J\boldsymbol\delta$$

where $J$ is the [[jacobian|Jacobian]] at the point. Each [[eigenvalue]] $\lambda$ of $J$ belongs to a mode that goes as $e^{\lambda t}$. If any $\lambda$ has a positive real part, that mode grows and the point is unstable. If they're all purely imaginary, the modes just oscillate.

L1, L2 and L3 are always unstable. Each is a saddle of the effective potential, a maximum along the line of the primaries and a minimum across it. You might hope the Coriolis force could rescue a saddle the way it'll rescue L4 and L5 in a moment, but it can't: the linearization at each of these points has one pair of real eigenvalues, $\pm\lambda$, whatever the masses, and the positive one grows. For Sun–Earth L1 and L2 it multiplies a disturbance by $e$ about every 23 days. That's slow, which makes [[station-keeping]] easy: small burns every few weeks, a few meters per second a year in all, keep it under control.

L4 and L5 are stranger. They're the tops of two hills of $U$, and you'd expect a spacecraft parked on a hilltop to roll off. But as soon as it starts to move it has a velocity, and the Coriolis force turns that velocity sideways. Instead of running downhill the spacecraft gets swung around, and it can end up circling the top of the hill. Whether it does depends only on the mass ratio, written $\mu = m/(M+m)$, the small body's share of the total. Linearize at L4, measure time in units of $1/\omega$ so that $\lambda$ is a pure number, and you find that the eigenvalues have to satisfy

$$\lambda^4 + \lambda^2 + \tfrac{27}{4}\mu(1-\mu) = 0$$

I won't derive that. It's a page of algebra: the second derivatives of $U$ at the triangle point and the Coriolis terms go into a 4 × 4 Jacobian, and then the determinant is expanded. But reading it is easy. There are no odd powers of $\lambda$, so it's a quadratic in $\lambda^2$, and the quadratic formula gives

$$\lambda^2 = \tfrac12\left[-1 \pm \sqrt{1 - 27\mu(1-\mu)}\right]$$

For a disturbance to oscillate without growing, every $\lambda$ has to be purely imaginary, so both values of $\lambda^2$ have to be real and negative. Whenever the square root is real it's less than 1, so both values are negative. But it's real only if $27\mu(1-\mu) < 1$. Otherwise $\lambda^2$ is complex, its two square roots are plus and minus the same number, and one of them has a positive real part, so something grows. Setting $27\mu(1-\mu) = 1$ gives the quadratic $27\mu^2 - 27\mu + 1 = 0$, whose smaller root is $\mu = \tfrac12\bigl(1 - \sqrt{23/27}\bigr) = 0.0385$, and that's a mass ratio $M/m = (1-\mu)/\mu = 24.96$:

:::key[Stability of L4 and L5]
$$27\,\mu(1 - \mu) < 1 \quad\Longleftrightarrow\quad \mu < 0.0385 \quad\Longleftrightarrow\quad \frac{M}{m} > 24.96$$

The larger body has to outweigh the smaller by about 25 to 1 (Routh, 1875).
:::

| Pair | $M/m$ | L4 and L5 |
|---|:--:|:--:|
| Sun–Jupiter | 1,047 | stable |
| Sun–Earth | 333,000 | stable |
| Earth–Moon | 81 | stable |
| Pluto–Charon | about 8 | unstable |

That's the linear model's verdict, and the [linearization lesson](lesson:nonlinear-linearization) warned that when the eigenvalues are purely imaginary, the terms we threw away get the last word. Settling it properly takes far harder mathematics, but nature has run the experiment. More than ten thousand known Trojan asteroids cluster around Jupiter's L4 and L5 points, and NASA's Lucy spacecraft is on its way to some of them, due to pass the first in August 2027. The Earth has at least two small Trojans of its own.

```problem
id: l4-stability
level: 2
cases:
  - {pair: Pluto and Charon, M: 1.303e22, m: 1.586e21, verdict: "above 1, so L4 is unstable"}
  - {pair: Earth and the Moon, M: 5.972e24, m: 7.346e22, verdict: "below 1, so L4 is stable"}
  - {pair: Saturn and Titan, M: 5.683e26, m: 1.345e23, verdict: "below 1, so L4 is stable"}
  - {pair: a binary asteroid, M: 4.8e11, m: 3.2e10, verdict: "above 1, so L4 is unstable"}
derived:
  mu: m / (M + m)
  routh: 27 * mu * (1 - mu)
prompt: |
  For {{pair}}, with masses ${{M}}\,\text{kg}$ and ${{m}}\,\text{kg}$, compute the Routh quantity $27\mu(1-\mu)$, where $\mu = m/(M+m)$. Is the L4 point stable?
answer: routh
tolerance: 0.01
hint: L4 and L5 are linearly stable when $27\mu(1-\mu) < 1$.
solution: |
  First the small body's share of the total mass:

  $$\mu = \frac{m}{M + m} = \frac{ {{m}} }{ {{M}} + {{m}} } = {{mu:4}}$$

  Then the Routh quantity:

  $$27\mu(1-\mu) = 27 \times {{mu:4}} \times (1 - {{mu:4}}) = {{routh:4}}$$

  That's {{verdict}}.
```

```problem
id: efolding-drift
level: 2
params:
  tau: {range: [20, 26], step: 1}
  d0: {range: [1, 20], step: 1}
  d1: {range: [500, 5000], step: 500}
derived:
  ratio: d1 / d0
  days: tau * ln(ratio)
prompt: |
  Near Sun–Earth L2, a spacecraft's position error along the unstable direction grows by a factor of $e$ every ${{tau}}$ days. After a navigation update the spacecraft is ${{d0}}\,\text{km}$ off its reference orbit. If nobody corrects it, after how many days has the error reached ${{d1}}\,\text{km}$?
answer: days
unit: days
hint: |
  The error grows exponentially, $d(t) = d_0 e^{t/\tau}$, with e-folding time $\tau$.
solution: |
  The error grows as $d(t) = d_0 e^{t/\tau}$. Set that equal to the size we're asking about, divide by $d_0$, and take the logarithm of both sides:

  $$d_0 e^{t/\tau} = d_1 \quad\Longrightarrow\quad t = \tau\ln\frac{d_1}{d_0} = {{tau}} \times \ln({{ratio:4}}) = {{days:3}}\,\text{days}$$

  Left alone, a small error takes a few months to grow into a lost orbit, but it doubles every $\tau\ln 2$, about two weeks. That's why L2 missions plan a small correction burn every few weeks: caught while it's tiny, an error costs only centimeters per second to remove.
```

## Halo orbits and the missions that use them

No spacecraft actually stays *at* L1 or L2, and that includes JWST, though I put it there at the start. Spacecraft fly [[halo-orbit|halo orbits]] instead: periodic loops around the point in the rotating frame, which for the Sun and the Earth are more than a million kilometers across. They exist because the motion near L1 and L2 has oscillating modes besides its unstable one, and in those the Coriolis force turns a drift into a loop, as it did at L4. JWST takes about six months to go once around. SOHO has watched the Sun from a halo orbit around L1 since 1996, Gaia mapped the stars from around L2 until 2025, and Euclid observes from there now.

Why fly a loop that size, rather than sit as close to the point as the thrusters allow? The first reason is sunlight. Seen from L2, the Earth sits in front of the Sun and hides most of its disk, so a spacecraft on the point would be in permanent partial eclipse. That would starve its solar panels and upset a thermal design built for steady sunlight. A halo orbit wide enough to keep the Earth off the Sun's face gives JWST the full sunlight its sunshield and power system need.

The second is radio. From the Earth, L1 lies exactly in the direction of the Sun, so a ground antenna pointed at a spacecraft parked there would be staring into the Sun, a loud source of radio noise, and the faint signal would be drowned. On a halo orbit the spacecraft stays off to one side of the Sun.

The third is the cost of getting there. A ball rolled up a hill at exactly the right speed slows as it climbs and creeps to rest at the very top, with no brake needed. An unstable orbit has paths like that: a family of trajectories, called its stable manifold, that wind into it with no thrust at all. A spacecraft launched onto one of them coasts into the halo orbit without a large braking burn. And once it's there, staying costs only the few meters per second a year we met above.

:::aside[A halo orbit for the Moon]
NASA planned to fly its lunar Gateway station, on hold since March 2026, in an extreme member of the Earth–Moon L2 halo family, a near-rectilinear halo orbit. It takes about 6.5 days to go around, swinging from roughly 1,600 km over the Moon's north pole to about 70,000 km over its south pole. From there the Earth is always in view, eclipses are rare, and the orbit is cheap to reach both from the Earth and from the lunar surface. The small CAPSTONE spacecraft went there in 2022 to test it.
:::

The zero-velocity curves, the narrow passages they leave open at L1 and L2, and the manifolds that lead into and out of the orbits around those points are the basis of low-energy trajectory design. It finds routes that [[patched-conics|patched conics]] can't, because patched conics only ever let one body pull at a time. The [orbit sandbox](lesson:lab-orbit-sandbox) goes back to that two-body world and puts the maneuvers of this part in your hands.

```problem
id: l2-eclipse
level: 3
params:
  d: {range: [1.40, 1.60], step: 0.02}
derived:
  dkm: d * 1e6
  thE: 6371 / dkm
  thS: 696000 / (1.496e8 + dkm)
  frac: 100 * min(1, (thE / thS)^2)
prompt: |
  A spacecraft sits on the Sun–Earth line, ${{d}}$ million km beyond the Earth. Seen from there, what percentage of the area of the Sun's disk does the Earth cover? Use $R_\oplus = 6{,}371\,\text{km}$, $R_\odot = 696{,}000\,\text{km}$ and $1\,\text{AU} = 1.496\times10^8\,\text{km}$, and treat the two disks as concentric.
answer: frac
unit: "%"
hints:
  - For small angles, a sphere's angular radius is its radius divided by its distance.
  - The spacecraft is $1\,\text{AU} + d$ from the Sun. The fraction of the Sun's disk that's covered is the ratio of the two disks' areas, which is the square of the ratio of their angular radii.
solution: |
  The Earth is ${{dkm}}\,\text{km}$ from the spacecraft, so its angular radius is its radius over that distance, $6{,}371 / {{dkm}} = {{thE:4}}\,\text{rad}$.

  The Sun is farther away, $1\,\text{AU}$ plus the same distance, so its angular radius is $696{,}000 / (1.496\times10^8 + {{dkm}}) = {{thS:4}}\,\text{rad}$.

  The two disks are concentric, so the fraction of the Sun's disk that the Earth covers is the ratio of their areas, the square of the ratio of their angular radii:

  $$\text{fraction} = \left(\frac{ {{thE:4}} }{ {{thS:4}} }\right)^2 \times 100\,\% = {{frac:3}}\,\%$$

  A spacecraft held exactly at L2 would lose most of its sunlight. Halo orbits loop far enough from the Sun–Earth line to stay in full sunlight.
```

```problem
id: why-halo
type: self
level: 2
prompts:
  - |
    JWST could in principle hold position at the Sun–Earth L2 point with continual small corrections. Give three reasons, in a few sentences, why it flies a large halo orbit around L2 instead.
  - |
    A colleague asks why L2 missions "orbit an empty point in space" rather than staying on it. Answer in three or four sentences.
rubric:
  - L2 is an unstable equilibrium, so a spacecraft needs station-keeping there either way, but a halo orbit is a natural path around the point and takes only a few m/s a year to hold
  - At L2 itself the Earth would block most of the Sun (a partial eclipse), starving the power system and upsetting the thermal design
  - Halo orbits can be reached along stable manifolds with little or no insertion burn
  - (Bonus) The offset also helps communications, and the Earth, the Moon and the Sun all still stay on one side of the sunshield
solution: |
  L2 is a saddle point of the effective potential, so nothing can stay there unattended. The spacecraft's position has to be controlled whatever it does, and a natural periodic orbit around the point needs only tiny corrections every few weeks.

  A spacecraft right at L2 would also sit in the Earth's shadow, with the Earth covering most of the Sun's disk in a permanent partial eclipse. A telescope that runs on solar power and depends on a steady thermal environment can't live with that.

  And halo orbits can be reached along their stable manifolds, so after launch the spacecraft can coast onto one without a large braking burn.
```

:::recap
- In the frame rotating with two primaries, a small body feels the effective potential $U = -GM/r_1 - Gm/r_2 - \tfrac12\omega^2 r^2$ and the Coriolis force. The Coriolis force does no work, so $E = \tfrac12 v^2 + U$ (the Jacobi constant) is conserved, and regions with $U > E$ are forbidden.
- The five Lagrange points are where $\nabla U = 0$: L1, L2 and L3 on the line of the primaries, and L4 and L5 at the corners of the two equilateral triangles.
- The Hill estimate $r_H \approx a(m/3M)^{1/3}$ puts Sun–Earth L1 and L2 about 1.5 million km from the Earth.
- L1, L2 and L3 are always unstable (an e-folding time of about 23 days for Sun–Earth L1 and L2). L4 and L5 are stable only if $M/m > 24.96$.
- Missions fly halo orbits around L1 and L2 for steady sunlight, clear radio links, and cheap arrival and upkeep.
:::
