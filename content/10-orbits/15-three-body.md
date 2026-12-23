---
id: three-body
title: The Three-Body Problem and Lagrange Points
summary: What changes when a third body joins the two-body problem; the five places where a spacecraft can ride along with two orbiting bodies, which of them are stable, and the halo orbits flown around them.
minutes: 100
prereqs:
  - interplanetary
  - nonlinear-linearization
exercises:
  - circular-motion
  - nonlinear-linearization
objectives:
  - Set up the circular restricted three-body problem in a rotating frame, and say what stays constant in it
  - Use the effective potential and the Jacobi constant to find the regions a spacecraft can never reach
  - Locate the five Lagrange points and explain their stability, including the mass-ratio condition for L4 and L5
  - Estimate the distance to L1 and L2 with the Hill-sphere approximation
  - Explain what halo orbits are and why missions such as JWST fly them
practice:
  - never-get-away
  - beacon-at-l4
  - sunward-of-l1
  - room-to-orbit
  - silent-relay
  - l2-eclipse
  - park-it-on-the-point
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

```problem
id: never-get-away
level: 2
params:
  d: {range: [5000, 20000], step: 500}
derived:
  r1: 384400 + d
  x: 379729 + d
  g1: round(-398600 / r1, 4)
  g2: round(-4903 / d, 4)
  g3: -0.5 * 7.1038e-12 * x^2
  U: g1 + g2 + g3
  UL: -1.6734
  dU: UL - U
  v: sqrt(2 * dU)
  esc: sqrt(2 * 4903 / d)
prompt: |
  This one is half done, and you finish it.

  A small lunar satellite is about to be switched off, ${{d}}\,\text{km}$ beyond the center of the Moon on the line from the Earth. Nobody will steer it after that, and it must never wander off toward the Earth or out into space. How fast may it be moving in the frame that turns with the Earth and the Moon, if we want to be certain that it can't?

  **First,** look for the way out that opens at the lowest energy. That's L1, which is $326{,}380\,\text{km}$ from the Earth, $58{,}020\,\text{km}$ from the Moon and $321{,}710\,\text{km}$ from the center of mass:

  $$U_{L1} = -\frac{398{,}600}{326{,}380} - \frac{4{,}903}{58{,}020} - \tfrac12\omega^2(321{,}710)^2 \approx -1.6734\,\text{km}^2/\text{s}^2$$

  with $\omega^2 = 7.104\times10^{-12}\,\text{s}^{-2}$.

  **Second,** find $U$ where the satellite is. The two gravity terms there are ${{g1:.4f}}$ and ${{g2:.4f}}\,\text{km}^2/\text{s}^2$. The last term is yours. (The Moon's center is $384{,}400\,\text{km}$ from the Earth's, and the center of mass is $4{,}671\,\text{km}$ from the Earth's center.)

  **Third,** use what stays constant.
answer: v
unit: km/s
tolerance: 0.01
hints:
  - The centrifugal term is measured from the axis the whole frame turns about, and that goes through the center of mass.
  - The satellite can only be where $U \le E$. What does $E$ have to stay under, if L1 is to be closed to it?
solution: |
  The frame turns about the center of mass, so that's where the last term is measured from. The satellite is $384{,}400 - 4{,}671 + {{d}} = {{x}}\,\text{km}$ from it, and

  $$-\tfrac12\omega^2 x^2 = -\tfrac12 \times 7.104\times10^{-12} \times {{x}}^2 \approx {{g3:.4f}}\,\text{km}^2/\text{s}^2$$

  Add the three and $U \approx {{U:.4f}}\,\text{km}^2/\text{s}^2$.

  What stays constant is $E = \tfrac12v^2 + U$. As long as $E$ is below $U_{L1}$, the passage at L1 is forbidden to the satellite, and so is every other way out, because they all lie higher. So the limit is $\tfrac12v^2 + U = U_{L1}$, and

  $$v = \sqrt{2(U_{L1} - U)} = \sqrt{2(-1.6734 - ({{U:.4f}}))} \approx {{v:.3f}}\,\text{km/s}$$

  The escape speed from the Moon by itself, at that distance, would be ${{esc:.3f}}\,\text{km/s}$. With the Earth's pull and the rotation in the account, the satellite can get loose below that.
```

## The distance to L1 and L2

L1 and L2 are where spacecraft actually go, and when one primary is much lighter than the other, $m \ll M$, as the Earth is next to the Sun, we can find them with pencil and paper. The right half of the figure is the sum of pulls we just found at L4. The left half is the balance at L1.

::figure[Left: at L1 the two pulls oppose each other, and their difference is just the inward pull needed to go around at the primaries' rate. Right: at L4, equally far from both bodies, the two pulls add up to a pull aimed at the center of mass (+), as circular motion requires. Mass ratio 9 : 1, not to scale.]{src="figures/three-body-balance.svg" alt="Two force balances in the rotating frame. Left, at L1 between a large body M and a small body m: M pulls toward itself, m pulls the other way, and the difference between the two pulls is exactly the inward pull needed to go around with the bodies at their angular rate. Right, at L4, a point the same distance a from both bodies: the two pulls, in proportion to the two masses, add up to a single pull that points at the center of mass, the center of the circular motion, which is why L4 sits at the corner of an equilateral triangle."}

Call L1's distance from the small body $r$. A spacecraft at L1 has to go around at the primaries' rate, on a circle of radius about $a - r$ around the large body. (Strictly the circle is around the center of mass, but with $m \ll M$ that's nearly at the large body's center.) That takes an inward pull of $\omega^2(a - r)$ per kilogram, and what supplies it is the large body's pull minus the small body's pull the other way. With $m \ll M$ we can also take $\omega^2 \approx GM/a^3$. So

$$\frac{GM}{(a - r)^2} - \frac{Gm}{r^2} = \omega^2 (a - r)$$

We expect L1 to be close to the small body, since only there is its pull strong enough to count against the large one's. So $r \ll a$, and we can expand in $r/a$.

:::think
Do that. Put $\omega^2 = GM/a^3$ into the right-hand side, use $(1 - r/a)^{-2} \approx 1 + 2r/a$ on the left, and keep only the first power of $r/a$ in what comes from the large body. How far is L1 from the small body?

```formula
lhs: r
answer: a * (m / (3 * M))^(1/3)
vars: [a, m, M]
catch:
  - answer: a * (m / (2 * M))^(1/3)
    say: That has the large body's stronger pull in it. But L1 also goes around a smaller circle than the small body does, so it needs less pull. Look at the right-hand side again.
  - answer: a * (m / M)^(1/3)
    say: Nearly. Collect all the terms in r/a, from both sides of the equation, and count them.
  - answer: a * sqrt(m / M)
    say: That's where the two pulls are equal. A spacecraft there would feel no net pull, and it needs some to go around.
```

---

On the left, take $a^2$ out of the denominator and use $(1 - r/a)^{-2} \approx 1 + 2r/a$. On the right, put in $\omega^2 = GM/a^3$ and take out the same $GM/a^2$:

$$\frac{GM}{a^2}\left(1 + \frac{2r}{a}\right) - \frac{Gm}{r^2} \approx \frac{GM}{a^2}\left(1 - \frac{r}{a}\right)$$

The big $GM/a^2$ terms cancel. They had to, because at $r = 0$ this is just the balance that keeps the small body in its own orbit. What's left is $2GMr/a^3 - Gm/r^2 = -GMr/a^3$, or

$$\frac{Gm}{r^2} = \frac{3GMr}{a^3}$$

Multiply both sides by $r^2 a^3/3GM$ to get $r^3 = (m/3M)\,a^3$, and take the cube root:

$$r \approx a\left(\frac{m}{3M}\right)^{1/3}$$
:::

Where does the 3 come from? In the line $Gm/r^2 = 3GMr/a^3$, the small body's pull, on the left, has to balance two effects. Twice $GMr/a^3$ is the large body's tide: L1 is nearer the large body than the small body is, so it's pulled harder. Once more is centrifugal: L1 goes around a smaller circle at the same rate, so it needs less inward pull, by $\omega^2 r$. The distance itself is the radius of the [[hill-sphere]], the region inside which the small body's gravity beats the large body's tide, and it's usually written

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
id: sunward-of-l1
level: 3
params:
  W: {range: [85, 125], step: 5}
  vw: {range: [450, 550], step: 10}
  S: {range: [1200, 2400], step: 100}
  sg: {range: [12, 34], step: 1}
derived:
  r: 60 * W * vw
  rM: r / 1e6
  ra: r / 1.496e8
  t1: 3 * ra
  t2: 3.003e-6 / ra^2
  beta: t1 - t2
  load: 1.53 / beta
  tot: load * S / 1000
  sail: sg * S / 1000
  left: tot - sail
  sz: abs(left)
require: [r > 2.4e6, r < 3.8e6, sz > 4]
prompt: |
  A burst of particles from the Sun can knock out power grids, and a spacecraft at L1 is the last to see it coming. From there the warning is less than an hour. The forecasters want more, so the spacecraft has to sit nearer the Sun than L1 and still keep pace with the Earth. A large mirror, a solar sail, might hold it there.

  Sunlight pushes a sail that faces the Sun directly outward, and the push falls off as one over the distance squared, exactly as the Sun's gravity does. So a craft with a sail behaves as if the Sun's pull on it were smaller by a fixed fraction $\beta$.
steps:
  - ask: |
      The spacecraft is to stay on the line to the Sun, a distance $r$ from the Earth, going around once a year. Find the $\beta$ it needs. Both $\beta$ and $r/a$ are small, so keep each to the first power and drop their product. $M$ is the Sun's mass, $m$ the Earth's and $a$ the distance between them.
    lhs: \beta
    answer: 3 * r / a - (m / M) * (a / r)^2
    vars: {r: [2, 3], a: [140, 160], m: [1, 2], M: [300000, 350000]}
    catch:
      - {answer: 3 * r / a, say: "That's the Sun and the rotation. The Earth is pulling too, and it helps."}
      - {answer: 3 * r / a + (m / M) * (a / r)^2, say: "Try it at the ordinary L1. You shouldn't need a sail there."}
      - {answer: 2 * r / a - (m / M) * (a / r)^2, say: "The spacecraft also goes around a smaller circle than the Earth does, so it needs less pull. Is that in there?"}
    hints:
      - Write the balance at L1 again, with $GM(1 - \beta)$ in place of $GM$ where the Sun's pull stands. The turning rate is still the Earth's.
      - Expand it as you did for L1 and divide everything by $GM/a^2$.
    solution: |
      It's the balance at L1 with the Sun's pull cut down. The rate is still the Earth's, $\omega^2 = GM/a^3$, so the right-hand side doesn't change:

      $$\frac{GM(1 - \beta)}{(a - r)^2} - \frac{Gm}{r^2} = \omega^2(a - r)$$

      Expand, and divide by $GM/a^2$:

      $$(1 - \beta)\left(1 + \frac{2r}{a}\right) - \frac{m}{M}\left(\frac{a}{r}\right)^2 = 1 - \frac{r}{a}$$

      The ones cancel. Drop the product $\beta r/a$ and what's left gives

      $$\beta = \frac{3r}{a} - \frac{m}{M}\left(\frac{a}{r}\right)^2$$

      With no sail, $\beta = 0$, and this is the equation for L1 again.
  - ask: |
      The wind of particles they worry about comes at ${{vw}}\,\text{km/s}$, and they want ${{W}}$ minutes of warning. What $\beta$ does that take? For the Earth, $a = 1.496\times10^8\,\text{km}$ and $m/M = 3.003\times10^{-6}$.
    answer: beta
    tolerance: 0.03
    hints:
      - How far does the wind travel in the warning time?
    solution: |
      The warning is the time the wind takes to get from the spacecraft to the Earth, and that fixes the distance: $r = {{W}} \times 60\,\text{s} \times {{vw}}\,\text{km/s} \approx {{rM:.2f}}$ million km, against 1.5 million for L1. Then $r/a \approx {{ra:.5f}}$, and

      $$\beta = 3 \times {{ra:.5f}} - \frac{3.003\times10^{-6}}{ {{ra:.5f}}^2} \approx {{t1:.5f}} - {{t2:.5f}} \approx {{beta:.4f}}$$
  - ask: |
      Sunlight pushes a perfect mirror as hard as the Sun pulls it, $\beta = 1$, when the whole craft comes to $1.53$ grams for every square meter of sail. The builders offer a sail of ${{S}}\,\text{m}^2$, and with its booms it weighs ${{sg}}$ grams per square meter. How many kilograms does that leave for the spacecraft? Make it negative if the sail couldn't even hold itself there.
    answer: left
    unit: kg
    abs: 2
    hints:
      - $\beta$ goes down as the mass goes up. How many grams per square meter can the whole craft have at your $\beta$?
    solution: |
      The push depends on the area and the pull on the mass, so $\beta$ is 1.53 divided by the craft's grams per square meter. At $\beta = {{beta:.4f}}$ the whole craft may come to $1.53/{{beta:.4f}} \approx {{load:.1f}}\,\text{g/m}^2$. Over ${{S}}\,\text{m}^2$ that's ${{tot:.1f}}\,\text{kg}$, and the sail takes ${{sail:.1f}}\,\text{kg}$ of it. So ${{left:.1f}}\,\text{kg}$ is left for everything else.

      A real sail isn't a perfect mirror, so I'd take off another tenth or so of the push before promising anything. If the number is negative or small, a lighter sail does more good than a bigger one, because the grams per square meter are what counts.
```

```problem
id: room-to-orbit
level: 3
params:
  D: {range: [120, 520], step: 20}
  rho: {range: [1200, 2600], step: 100}
  au: {range: [0.9, 2.2], step: 0.1}
  lim: {range: [3, 24], step: 1}
derived:
  mass: rho * pi * (D * 1)^3 / 6
  akm: au * 1.496e8
  rat: mass / (3 * 1.989e30)
  rL: akm * cbrt(rat)
  out: rL / 2
  w: out - lim
  sz: abs(w)
require: [sz > 0.7, w < 16, w > -10]
prompt: |
  A spacecraft is on its way to an asteroid that nobody has visited. From the ground it looks like a ball about ${{D}}\,\text{m}$ across, and similar ones have a density of about ${{rho}}\,\text{kg/m}^3$. It goes around the Sun on a circle of ${{au:.1f}}\,\text{AU}$.

  The spacecraft is to orbit it, going around in the same sense as the asteroid goes around the Sun. Simulations by many people agree that such orbits hold together only out to about half the distance of the asteroid's L1. On the inner side, the operators won't go closer than ${{lim}}\,\text{km}$ from the center until they've mapped its lumps.

  How wide is the band of orbit radii they can use? Answer in km, negative if there isn't one. (The Sun's mass is $1.989\times10^{30}\,\text{kg}$, and $1\,\text{AU} = 1.496\times10^8\,\text{km}$. Leave out the push of sunlight.)
answer: w
unit: km
abs: 0.35
hints:
  - Where's the asteroid's L1? What do you need to know about the asteroid to work it out, and can you get it from what you've been told?
solution: |
  The outer edge hangs on L1, and L1 hangs on the asteroid's mass, which nobody has measured. But we have its size and a density:

  $$m = \rho\,\frac{\pi D^3}{6} = {{rho}} \times \frac{\pi \times {{D}}^3}{6} \approx {{mass:3}}\,\text{kg}$$

  L1 is then at

  $$r = a\left(\frac{m}{3M}\right)^{1/3} = {{au:.1f}} \times 1.496\times10^8 \times \left(\frac{ {{mass:3}} }{3 \times 1.989\times10^{30} }\right)^{1/3} \approx {{rL:.1f}}\,\text{km}$$

  Orbits hold out to half of that, ${{out:.1f}}\,\text{km}$, and the operators won't go inside ${{lim}}\,\text{km}$, so the band is ${{w:.1f}}\,\text{km}$ wide (none at all, if that's negative).

  The mass comes in only as a cube root, so a density that's wrong by 30% moves the edge by about 10%, and that's comforting when all you have is a guess. What I'd look at next is the push of sunlight, which matters a good deal around anything this small.
```

```problem
id: hill-expression
type: expression
level: 2
vars: {a: [1, 100], m: [0.001, 1], M: [100, 10000]}
lhs: r
catch:
  - {answer: a * cbrt(m / (2 * M)), say: "That's the tide alone. L1 also goes around a smaller circle, and that counts too."}
  - {answer: a * cbrt(m / M), say: "Count the terms in r/a on both sides of the balance."}
prompt: |
  A small body of mass $m$ orbits a large mass $M$ at distance $a$, with $m \ll M$. Along the line joining them, balance the small body's gravity against the tidal and centrifugal acceleration, to first order in $r/a$, and write the distance $r$ from the small body to L1.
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

I won't derive that. It's a page of algebra: the second derivatives of $U$ at the triangle point and the Coriolis terms go into a 4 × 4 Jacobian, and then the determinant is expanded. But reading it is something you can do.

:::think
The figure in the last section calls L4 unstable once $\mu$ passes 0.0385. Find where that number comes from. Solve the equation for $\lambda^2$. What does $\lambda^2$ have to be like, if a disturbance is to oscillate without growing? And up to what $\mu$ is it like that?

---

There are no odd powers of $\lambda$, so it's a quadratic in $\lambda^2$, and the quadratic formula gives

$$\lambda^2 = \tfrac12\left[-1 \pm \sqrt{1 - 27\mu(1-\mu)}\right]$$

For a disturbance to oscillate without growing, every $\lambda$ has to be purely imaginary, so both values of $\lambda^2$ have to be real and negative. Whenever the square root is real it's less than 1, so both values are negative. But it's real only if $27\mu(1-\mu) < 1$. Otherwise $\lambda^2$ is complex, its two square roots are plus and minus the same number, and one of them has a positive real part, so something grows. Setting $27\mu(1-\mu) = 1$ gives the quadratic $27\mu^2 - 27\mu + 1 = 0$, whose smaller root is $\mu = \tfrac12\bigl(1 - \sqrt{23/27}\bigr) = 0.0385$, and that's a mass ratio $M/m = (1-\mu)/\mu = 24.96$.
:::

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

```problem
id: beacon-at-l4
level: 2
params:
  D1: {range: [600, 1200], step: 20}
  D2: {range: [160, 480], step: 10}
derived:
  k: cbrt(24.96)
  lim: D1 / k
  ans: lim - D2
  mr: (D1 / D2)^3
  sz: abs(ans)
require: [sz > 15, sz < 130]
prompt: |
  Two asteroids circle each other, close enough to fit in one photograph. The large one is ${{D1}}\,\text{m}$ across and the small one ${{D2}}\,\text{m}$, both roughly round and, as far as anybody can tell, made of the same rock. A mission would like to leave a radio beacon behind, 60° ahead of the small one on its circle. The beacon has no thrusters.

  Is that a sensible place to leave it? Answer with how much larger the small asteroid could be, in meters across, before the beacon started to wander off. Make it negative if the small one is too big already.
answer: ans
unit: m
abs: 6
hints:
  - That place has a name. What decides whether something left there stays?
  - The same rock means the same density, so what's the ratio of the masses in terms of the diameters?
solution: |
  Sixty degrees ahead on the same circle is L4, and it holds on to things only if the large body has at least 24.96 times the mass of the small one. Nobody has weighed either of them. But they're made of the same rock, so mass goes as the diameter cubed, and here

  $$\frac{M}{m} = \left(\frac{ {{D1}} }{ {{D2}} }\right)^3 \approx {{mr:.1f}}$$

  The limit in diameters is the cube root of 24.96, or 2.922. So the small asteroid could be up to ${{D1}}/2.922 \approx {{lim:.0f}}\,\text{m}$ across, which is ${{ans:.0f}}\,\text{m}$ from what it is.

  If that's positive but not by much, I'd want the two of them weighed before relying on it, because a difference in density counts directly in the mass ratio.
```

```problem
id: silent-relay
level: 3
cases:
  - {planet: Mars, T: 687.0, pt: L1}
  - {planet: Venus, T: 224.7, pt: L2}
params:
  d0: {range: [5, 60], step: 5}
  B: {range: [4, 20], step: 1}
derived:
  tau: 23 * T / 365.26
  ts: tau * 86400
  Bk: B / 1000
  dmax: B * ts / 1000
  ratio: dmax / d0
  days: tau * ln(ratio)
prompt: |
  A radio relay sits near the Sun–{{planet}} {{pt}} point. Its radio fails just after a correction burn that left it ${{d0}}\,\text{km}$ off its path along the unstable direction, and it won't make another until the ground can talk to it again. When contact comes back, the first job is a burn that cancels the speed at which it's drifting away by then. There's ${{B}}\,\text{m/s}$ of propellant set aside for that.

  How many days can it stay silent and still be stopped?

  At the L1 and L2 of any planet, the growth rate is the same multiple of the planet's own rate around the Sun. For the Earth, with its year of $365.26$ days, a disturbance grows by a factor of $e$ in 23 days. {{planet}} takes ${{T}}$ days to go around.
answer: days
unit: days
tolerance: 0.03
hints:
  - The propellant is a speed and the error is a distance. If a distance grows as $e^{t/\tau}$, how fast is it changing?
  - "First find $\\tau$ for {{planet}}. Is it longer or shorter than the Earth's 23 days?"
solution: |
  First the clock. The growth rate goes with the planet's own rate, so the time to grow by $e$ goes with its year:

  $$\tau = 23 \times \frac{ {{T}} }{365.26} \approx {{tau:.1f}}\,\text{days}$$

  Now the propellant, which is a speed, has to be turned into a distance. The error is $d = d_0e^{t/\tau}$, and its rate of change is $d/\tau$. So the relay can be stopped as long as $d/\tau$ is under ${{B}}\,\text{m/s}$, which allows

  $$d = {{Bk}}\,\text{km/s} \times {{tau:.1f}} \times 86{,}400\,\text{s} \approx {{dmax:3}}\,\text{km}$$

  Then it's a matter of how long ${{d0}}\,\text{km}$ takes to grow into that:

  $$t = \tau\ln\frac{d}{d_0} = {{tau:.1f}} \times \ln({{ratio:4}}) \approx {{days:3}}\,\text{days}$$

  Look at what sits inside the logarithm. Twice the propellant would buy only $\tau\ln 2$, or about two thirds of $\tau$ more.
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

```problem
id: park-it-on-the-point
type: self
level: 3
prompt: |
  You're planning a solar observatory near the Sun–Earth L1. A colleague writes: "Put it exactly on L1. The forces balance there, so it won't need thrusters, and we can point one fixed dish at it. The halo orbit is a complication we can do without."

  Write the reply you'd send. Say what would become of the observatory if a push left it 10 km off the point and nobody did anything, with a number. Say what's wrong with the radio link, with a number too: the ground station has to point at least 5° away from the Sun to hear a faint signal. Then say what you'd fly instead.
rubric:
  - The balance at L1 is unstable, and an error grows by e about every 23 days, so 10 km becomes 10,000 km in about 160 days (or an equivalent number)
  - Thrusters are needed wherever it flies near L1, but only a few m/s a year
  - On the point the observatory is right in front of the Sun as seen from the Earth; to be 5° off it has to be about 130,000 km from the line
  - Recommends a halo orbit that keeps clear of that zone all the way around, with small corrections every few weeks
solution: |
  The forces do balance at L1, but the balance is like a pencil on its point. Along the unstable direction an error grows by a factor of $e$ about every 23 days. Leave the observatory 10 km off and in $23 \times \ln 1{,}000 \approx 160$ days it's 10,000 km off, and less than two months after that, 100,000. So it needs thrusters, on the point or anywhere near it. They don't have to do much, a few meters per second a year, as long as the corrections come every few weeks.

  The dish is the bigger trouble. Seen from the Earth, a spacecraft on L1 is exactly in front of the Sun, and the Sun is a loud source of radio noise. To be 5° away from it, at a distance of 1.49 million km, the observatory has to be

  $$1.49\times10^6 \times \tan 5° \approx 130{,}000\,\text{km}$$

  off the line, and it can't stay in one place out there, because nothing balances there.

  What does work is a halo orbit, a natural loop around L1, chosen so that it never comes inside those 130,000 km. SOHO has flown one since 1996, and it has to keep 4.5° away from the Sun for the same reason. A halo orbit needs the same few meters per second a year, and the ground station has to steer its dish by some degrees over the months, which is what dishes are made for.
```

:::recap
- In the frame rotating with two primaries, a small body feels the effective potential $U = -GM/r_1 - Gm/r_2 - \tfrac12\omega^2 r^2$ and the Coriolis force. The Coriolis force does no work, so $E = \tfrac12 v^2 + U$ (the Jacobi constant) is conserved, and regions with $U > E$ are forbidden.
- The five Lagrange points are where $\nabla U = 0$: L1, L2 and L3 on the line of the primaries, and L4 and L5 at the corners of the two equilateral triangles.
- The Hill estimate $r_H \approx a(m/3M)^{1/3}$ puts Sun–Earth L1 and L2 about 1.5 million km from the Earth.
- L1, L2 and L3 are always unstable (an e-folding time of about 23 days for Sun–Earth L1 and L2). L4 and L5 are stable only if $M/m > 24.96$.
- Missions fly halo orbits around L1 and L2 for steady sunlight, clear radio links, and cheap arrival and upkeep.
:::
