---
id: conic-orbits
title: Orbits Are Conic Sections
summary: Solve the orbit equation once and out come circles, ellipses, parabolas and hyperbolas, all as cases of one formula.
minutes: 38
prereqs:
  - two-body-problem
  - second-order-odes
exercises:
  - two-body-problem
  - second-order-odes
objectives:
  - Derive the orbit equation r = p / (1 + e cos ν) with the substitution u = 1/r
  - Classify an orbit by its eccentricity and by its energy
  - Relate periapsis, apoapsis, semi-major axis, semi-latus rectum and eccentricity
  - Work out an orbit's geometry from any two of its parameters, or from the state at one point
terms:
  - orbit-equation
  - eccentricity
  - semi-major-axis
  - periapsis
  - apoapsis
  - true-anomaly
  - conic-section
  - keplers-first-law
  - semi-latus-rectum
  - line-of-apsides
notes: "Substitution u = 1/r turns it into the harmonic oscillator u'' + u = μ/h² (callback to second-order
  ODEs, given room). Widget: conic-explorer (built for this lesson; reused with mode=speed in vis-viva)."
---

A geostationary satellite goes around on a circle. A Molniya satellite swings out on a long ellipse, from about 500 km above the southern hemisphere to 40,000 km above Russia, and back. Comets fall in from the Oort cloud on paths so stretched out that they're nearly parabolas. And in 2017 a small body called ʻOumuamua came past the Sun on a hyperbola and left the solar system for good.

Those are four different curves, and one formula, the [[orbit-equation|orbit equation]], covers every one of them. We'll get it by solving the two-body equation of motion. That equation is nonlinear and doesn't look promising at all, but there's a change of variable that turns it into a harmonic oscillator, which you've solved more times than you can count. The change of variable is the clever part, so I want to go through it slowly.

## Solving for the shape

Here's what we have from [the two-body problem](lesson:two-body-problem). The equation of motion is $\ddot{\mathbf{r}} = -\mu\mathbf{r}/r^3$. The orbit stays in one fixed plane. And the specific angular momentum, $h = r^2\dot\theta$, doesn't change as the body moves. Since everything happens in a plane, let's use polar coordinates $(r, \theta)$ in it.

Gravity pulls straight toward the planet, so all we need is the radial part of Newton's second law. In polar coordinates the radial acceleration isn't just $\ddot r$. It's $\ddot r - r\dot\theta^2$, and the second piece is the [[centripetal-acceleration|centripetal]] part, the acceleration you need just to keep going around at a fixed radius. Set that equal to gravity:

$$\ddot r - r\dot\theta^2 = -\frac{\mu}{r^2}$$

There's a $\dot\theta$ in it that we'd like to get rid of, and the angular momentum does that for us: $h = r^2\dot\theta$ gives $\dot\theta = h/r^2$, and so $r\dot\theta^2 = h^2/r^3$:

$$\ddot r - \frac{h^2}{r^3} = -\frac{\mu}{r^2}$$

Now we're stuck, at least if we go at it head on. This is a nonlinear equation for $r(t)$, and solving it for $r$ as a function of time is hard. But think about what we're after. We want the *shape* of the orbit, and the shape doesn't care about time. It's $r$ as a function of the angle, $r(\theta)$. So I'm going to make two changes at once. The independent variable becomes $\theta$ instead of $t$. And the dependent variable becomes $u = 1/r$ instead of $r$. The first change is natural. The second looks like it's pulled out of a hat, and you'll see in a moment why it works.

:::think
Write $u' = du/d\theta$. Using the chain rule and $\dot\theta = h/r^2 = h u^2$, show that $\dot r = -h\,u'$. Then differentiate once more to find $\ddot r$ in terms of $u''$.

---

Since $r = 1/u$, differentiating with respect to time gives $-1/u^2$ times $du/dt$, and $du/dt$ is $du/d\theta$ times $\dot\theta$:

$$\dot r = \frac{d}{dt}\left(\frac1u\right) = -\frac{1}{u^2}\frac{du}{d\theta}\,\dot\theta = -\frac{1}{u^2}\,u'\,h u^2 = -h\,u'$$

Look at what happened to the $u^2$. Differentiating $1/u$ put a $1/u^2$ in front, and $\dot\theta = hu^2$ brought in a $u^2$, and they canceled exactly. That cancellation is the whole reason for choosing $u = 1/r$. Differentiating again, with $h$ constant, brings in one more $\dot\theta$:

$$\ddot r = -h\,\frac{du'}{d\theta}\,\dot\theta = -h\,u''\,h u^2 = -h^2u^2\,u''$$
:::

Any other choice of variable would leave stray powers of $r$ scattered through the equation. With $u = 1/r$, as we're about to see, every term ends up carrying the same factor $u^2$, and that factor simply divides out.

So let's put $\ddot r = -h^2u^2u''$ and $r = 1/u$ into the radial equation. The $h^2/r^3$ term becomes $h^2u^3$ and the $\mu/r^2$ term becomes $\mu u^2$:

$$-h^2u^2\,u'' - h^2u^3 = -\mu u^2$$

and dividing through by $-h^2u^2$ leaves something very tidy.

:::key[The orbit equation, as an oscillator]
$$\frac{d^2u}{d\theta^2} + u = \frac{\mu}{h^2}$$

The reciprocal of the radius obeys the equation of a [[simple-harmonic-motion|harmonic oscillator]], with angle in place of time, a natural frequency of exactly 1, and a constant forcing term $\mu/h^2$.
:::

We met this equation in [second-order ODEs](lesson:second-order-odes) and [forced response](lesson:forced-response). It's $x'' + \omega_n^2 x = \text{constant}$ with $\omega_n = 1$ and no damping. The general solution is a constant particular solution, which you get by setting $u'' = 0$, plus the [[homogeneous-solution]], a cosine with any amplitude and any phase:

$$u(\theta) = \frac{\mu}{h^2} + C\cos(\theta - \theta_0)$$

Two bits of housekeeping. First, the phase $\theta_0$ just says where we started measuring angles, so let's measure them from the point of closest approach and write $\nu = \theta - \theta_0$. Second, give the dimensionless ratio $C h^2/\mu$ a name, $e$. It compares how far $u$ swings with its average value $\mu/h^2$. We can take it to be positive, because a negative $C$ only moves the closest approach half a turn around. Then $u = (\mu/h^2)(1 + e\cos\nu)$, and turning it upside down to get back to $r = 1/u$ gives the result.

:::key[The orbit equation]
$$r = \frac{p}{1 + e\cos\nu}, \qquad p = \frac{h^2}{\mu}$$

Here $p$ is the [[semi-latus-rectum]], $e$ the [[eccentricity]], and $\nu$ the [[true-anomaly]], which is the angle at the planet's center from periapsis to the spacecraft.
:::

Let's see what it says. The radius is smallest where the cosine is biggest, at $\nu = 0$, and that's periapsis, because we chose to measure from there. A quarter of the way around, at $\nu = 90°$, the cosine is zero and $r = p$, so $p$ is the half-width of the orbit measured straight across through the focus. If $e = 0$ the radius never changes and the orbit is a circle of radius $p$. And $p = h^2/\mu$ ought to be a length. Check it: $(\text{km}^2/\text{s})^2 / (\text{km}^3/\text{s}^2) = \text{km}$. Good.

Now I want to stop on that frequency of exactly 1, because it's doing something important. It means that $u$ comes back to the same value when $\nu$ goes up by exactly $2\pi$. One full turn of angle, one full cycle of the radius. So the orbit closes on itself and retraces the same path forever. We owe that to the inverse-square law. Its $\mu/r^2$ became $\mu u^2$, carrying the same $u^2$ as the other terms, so after the division it left nothing but a constant. Change the force law even slightly and some $u$ is left over on the right-hand side, which moves the frequency away from 1, and then the closest approach creeps around a little on each revolution and the path traces out a rosette.

And this really happens. Mercury's orbit precesses by 43 arcseconds per century more than the pull of the other planets can account for. The extra is the small correction that general relativity makes to the $1/r^2$ law, and explaining it was one of that theory's first successes.

```problem
id: oscillator-not-quite-one
type: self
level: 3
prompt: |
  Suppose the Earth's oblateness changed the orbit equation to $u'' + \omega^2 u = \mu/h^2$, with $\omega$ slightly less than 1. Write the solution, and describe in a few sentences what the orbit looks like over many revolutions.
rubric:
  - The solution is $u = \mu/(\omega^2h^2) + C\cos(\omega\theta - \phi)$
  - The radius now repeats every $2\pi/\omega$ of angle, slightly more than one full turn, so the orbit does not close
  - Periapsis therefore advances by about $2\pi(1/\omega - 1)$ per revolution, in the direction of motion, giving an ellipse whose axis slowly rotates
solution: |
  The constant particular solution now has to balance $\omega^2 u$ against $\mu/h^2$, so it's $\mu/(\omega^2h^2)$, and the homogeneous part oscillates in angle at frequency $\omega$:

  $$u = \frac{\mu}{\omega^2h^2} + C\cos(\omega\theta - \phi)$$

  The radius is smallest when $\cos(\omega\theta - \phi) = 1$, and that comes around every $2\pi/\omega$ radians of travel. With $\omega < 1$ that's a bit more than a full turn, so each periapsis lands slightly further around than the last one, by $2\pi(1/\omega - 1)$ per revolution. Any single revolution looks like an ellipse, but the long axis of the ellipse turns steadily in the direction of motion. The Earth's real oblateness does this to orbits inclined at less than 63.4° (and to retrograde ones beyond 116.6°), and between 63.4° and 116.6° it turns the axis the other way ([perturbations](lesson:perturbations)). Mission designers put that to use: the Molniya orbit is inclined at 63.4°, the inclination at which the rotation stops.
```

## The eccentricity decides the shape

If you've met conic sections in polar form, you'll recognize the orbit equation. It's a [[conic-section]] with the planet sitting at one focus, and which conic it is depends on nothing but $e$:

| $e$ | Curve | Behavior | Example |
|:--:|:--:|:--|:--|
| $0$ | circle | constant $r = p$ | geostationary satellites |
| $0 < e < 1$ | ellipse | bounded, between $r_p$ and $r_a$ | Molniya ($e \approx 0.74$), Moon ($0.055$) |
| $1$ | parabola | escapes with no speed to spare | long-period comets (nearly) |
| $> 1$ | hyperbola | escapes, keeps some speed far away | ʻOumuamua ($e \approx 1.2$), planetary flybys |

You can see why from the denominator, $1 + e\cos\nu$. It's smallest on the far side, at $\nu = 180°$, where it's $1 - e$. If $e < 1$ that's still positive, so $r$ stays finite all the way around and the orbit is closed. If $e \ge 1$ the denominator reaches zero, at the angles where $\cos\nu = -1/e$, and there $r$ runs off to infinity. On a hyperbola those are the directions of the asymptotes. The drawing shows four orbits that share a periapsis. As $e$ grows the curve opens wider and wider behind the planet, until at $e = 1$ it no longer closes, and past that its arms straighten out toward the asymptotes.

::figure[Four orbits with the same focus and the same periapsis. Only the eccentricity differs: the circle and the ellipse close, the parabola just fails to, and the hyperbola's arms approach straight asymptotes, parallel to the directions where $\cos\nu = -1/e$.]{src="figures/conic-orbits-family.svg" alt="Four orbits that share the same focus and the same periapsis, differing only in eccentricity: a circle for e equals 0, an ellipse for e equals 0.5, a parabola for e equals 1 and a hyperbola for e equals 1.6. The larger the eccentricity, the wider the curve opens behind the planet. The hyperbola's arms approach two straight asymptotes, which make the angle nu with the periapsis direction where cos nu equals minus 1 over e."}

The bound case is a law with a famous name. Kepler found it in Tycho Brahe's observations of Mars, and we've just derived it from Newton.

:::key[Kepler's first law]
Bound orbits are ellipses with the central body at one focus. [[keplers-first-law|Kepler's first law]] is the case $e < 1$ of the orbit equation.
:::

In the figure you can drag $e$ from 0 to 2 with the periapsis held in place, and watch the circle stretch into ellipses, open into a parabola at exactly 1, and then flatten into hyperbolas.

::widget{name="conic-explorer"}

So far $e$ has been all about shape, but the table already hints that it's about energy too: the closed orbits are the ones that can't get away, and the open ones are the ones that escape. The figure's energy readout says the same thing, changing sign just as $e$ passes 1. Let's make that exact. The [[specific-orbital-energy|specific orbital energy]] from [the last lesson](lesson:two-body-problem),

$$\varepsilon = \frac{v^2}{2} - \frac{\mu}{r}$$

is the same at every point of the orbit, so we can work it out wherever it's easiest. Periapsis is easiest, because there the velocity is purely sideways.

:::think
At periapsis $r_p = p/(1+e)$ and the velocity is horizontal, so $v_p = h/r_p$. Using $h^2 = \mu p$, find $\varepsilon$ in terms of $\mu$, $p$ and $e$. When is it negative?

---

With the velocity horizontal, all of it counts in the angular momentum, so $v_p = h/r_p$ and the kinetic energy per kilogram is $h^2/2r_p^2$. Put in $h^2 = \mu p$ and $r_p = p/(1+e)$, and notice that both terms have a factor $\mu(1+e)/(2p)$ in them, so pull it out:

$$\varepsilon = \frac{h^2}{2r_p^2} - \frac{\mu}{r_p} = \frac{\mu p\,(1+e)^2}{2p^2} - \frac{\mu(1+e)}{p} = \frac{\mu(1+e)}{2p}\big[(1+e) - 2\big]$$

The bracket is $e - 1 = -(1 - e)$, and $(1+e)(1-e) = 1 - e^2$, so

$$\varepsilon = -\frac{\mu}{2p}\,(1 - e^2)$$

The energy is negative exactly when $e < 1$, zero for the parabola and positive for hyperbolas. The bound orbits are the closed ones.
:::

So the shape and the energy tell the same story, which is what we were hoping for. The parabola sits exactly on the boundary, with $\varepsilon = 0$, which is why it escapes with no speed to spare. And the hyperbolas carry energy left over, so they're still moving when they get far away.

We can turn this around, too. Replace $p$ by $h^2/\mu$, and the energy equation reads

$$\varepsilon = -\frac{\mu^2}{2h^2}(1 - e^2) \quad\Longrightarrow\quad 1 - e^2 = -\frac{2\varepsilon h^2}{\mu^2} \quad\Longrightarrow\quad e = \sqrt{1 + \frac{2\varepsilon h^2}{\mu^2}}$$

That's more useful than it looks. Both $\varepsilon$ and $h$ can be worked out from the position and velocity at any single moment, so one snapshot of a spacecraft fixes the shape of its whole orbit.

```problem
id: eccentricity-from-invariants
type: expression
level: 2
vars: {eps: [-30, -2], h: [40000, 70000], mu: [398000, 399000]}
prompt: |
  Using $\varepsilon = -\dfrac{\mu}{2p}(1 - e^2)$ and $p = h^2/\mu$, write the eccentricity in terms of the specific energy `eps`, the specific angular momentum `h` and `mu`.
answer: sqrt(1 + 2 * eps * h^2 / mu^2)
answerTex: \sqrt{1 + 2\varepsilon h^2/\mu^2}
solution: |
  Put $p = h^2/\mu$ into the energy, solve for $1 - e^2$, and take the square root:

  $$\varepsilon = -\frac{\mu^2}{2h^2}(1 - e^2) \quad\Longrightarrow\quad 1 - e^2 = -\frac{2\varepsilon h^2}{\mu^2} \quad\Longrightarrow\quad e = \sqrt{1 + \frac{2\varepsilon h^2}{\mu^2}}$$

  Check it against what we know: a negative $\varepsilon$ makes the thing under the root less than 1, so $e < 1$ and we have an ellipse, and $\varepsilon = 0$ gives exactly 1.
```

## The working geometry of an ellipse

Engineers hardly ever quote $p$ and $e$. They quote how close the orbit comes and how far it goes. The nearest point is the [[periapsis]] ($\nu = 0$), the farthest is the [[apoapsis]] ($\nu = 180°$), and the line through both of them, along the long axis, is the [[line-of-apsides]]. The names change with the body you're orbiting: perigee and apogee around the Earth, perilune and apolune around the Moon, perihelion and aphelion around the Sun.

So let's connect the two descriptions. Put $\nu = 0$ and then $\nu = 180°$ into the orbit equation, $r = p/(1 + e\cos\nu)$. The cosine is $+1$ and then $-1$:

$$r_p = \frac{p}{1+e}, \qquad r_a = \frac{p}{1-e}$$

The long axis of the ellipse runs from periapsis through the focus to apoapsis, so its length is $r_p + r_a$, and half of it is the [[semi-major-axis]]. Adding the two fractions over the common denominator $(1+e)(1-e) = 1 - e^2$ gives

$$a = \frac{r_p + r_a}{2} = \frac{p}{2}\left(\frac{1}{1+e} + \frac{1}{1-e}\right) = \frac{p}{1-e^2}$$

So $p = a(1 - e^2)$. Put that back into $r_p$ and $r_a$, and one factor of $1 \pm e$ cancels in each, leaving $r_p = a(1-e)$ and $r_a = a(1+e)$. Subtract them and you get $2ae$; add them and you get $2a$. So the eccentricity is just their difference over their sum, which is how you'd usually work it out from a quoted orbit.

Two more lengths finish the picture, and both come from asking where the center of the ellipse is. The center is halfway between periapsis and apoapsis, so it sits $a - r_p = a - a(1-e) = ae$ from the focus. Now go to the ends of the short axis, directly above and below the center. At either of them the spacecraft is $ae$ behind the focus, measured along the axis, so $r\cos\nu = -ae$. Write the orbit equation as $r + e\,r\cos\nu = p$ (just multiply out the denominator), put in $r\cos\nu = -ae$, and

$$r = p + ae^2 = a(1 - e^2) + ae^2 = a$$

The end of the minor axis is exactly $a$ from the focus, which I wouldn't have guessed. That distance is the hypotenuse of a right triangle whose other two sides are $ae$ along the axis and the semi-minor axis $b$ going up, so Pythagoras gives $b^2 = a^2 - a^2e^2$. The drawing puts all of these lengths on one ellipse.

::figure[The named lengths of an orbit, on an ellipse with $e = 0.6$. The right triangle formed by $b$, $ae$ and the dashed line of length $a$ gives $b = a\sqrt{1-e^2}$.]{src="figures/conic-orbits-ellipse.svg" alt="An ellipse of eccentricity 0.6 with the planet at one focus. Marked on it: the periapsis and apoapsis at the two ends of the long axis, the line of apsides through them, the center, and the empty second focus. The semi-major axis a runs from the center to either end; the semi-minor axis b runs from the center to the top. The focus lies a distance a e from the center. The line from the focus to the top of the minor axis also has length a. The semi-latus rectum p rises from the focus perpendicular to the axis. A spacecraft is shown at distance r from the focus, at true anomaly nu measured from periapsis. Below, the periapsis and apoapsis radii are dimensioned from the focus."}

:::key[Ellipse relations]
$$r_p = a(1-e), \quad r_a = a(1+e), \quad e = \frac{r_a - r_p}{r_a + r_p}, \quad p = a(1-e^2), \quad b = a\sqrt{1-e^2}$$

The center of the ellipse lies a distance $ae$ from the focus. Any two of $r_p, r_a, a, e, p$ determine the other three.
:::

For a hyperbola the formulas for $r_p$ and $p$ still work if you let $a$ be negative, so that $r_p = a(1-e)$ comes out positive (with $e > 1$, the $1 - e$ is negative too).

## Putting numbers on an orbit

Every distance in the orbit equation, $r = p/(1 + e\cos\nu)$, and in the ellipse relations is measured from the planet's **center**, because that's where the focus sits. That's easy to lose track of, because the numbers people actually quote for an orbit are usually heights above the surface.

:::warning[Radius, not altitude]
An orbit described as "250 × 35,786 km" is quoted in altitudes $z$: its periapsis is 250 km and its apoapsis 35,786 km above the surface. Add the planet's radius to both before you use any of these formulas. In this part of the course altitude is written $z$, because $h$ is already taken by the angular momentum.
:::

:::example[A geostationary transfer orbit]
A launch vehicle leaves a satellite on a geostationary transfer orbit (GTO), with perigee at 250 km altitude and apogee at the geostationary radius, $42{,}164\,\text{km}$. Find $a$, $e$, $p$, and the radius when the satellite is $120°$ past perigee.

---

First the radii, because the formulas want distances from the center. The perigee is given as an altitude, so add the Earth's radius: $r_p = 6{,}371 + 250 = 6{,}621\,\text{km}$. The apogee, $r_a = 42{,}164\,\text{km}$, is already a radius.

Now the shape. The semi-major axis is the average of the two, and the eccentricity is their difference over their sum:

$$a = \frac{6{,}621 + 42{,}164}{2} = 24{,}393\,\text{km}, \qquad e = \frac{42{,}164 - 6{,}621}{42{,}164 + 6{,}621} = 0.7286$$

That's a very stretched ellipse, as you'd expect from an orbit that goes from just above the atmosphere to more than six Earth radii out. The semi-latus rectum follows from $a$ and $e$:

$$p = a(1-e^2) = 24{,}393 \times (1 - 0.72856^2) = 11{,}445\,\text{km}$$

Finally the radius at $\nu = 120°$, straight from the orbit equation. The cosine of 120° is $-0.5$:

$$r = \frac{11{,}445}{1 + 0.7286\cos 120°} = \frac{11{,}445}{1 - 0.3643} \approx 18{,}003\,\text{km}$$

Does that make sense? At $\nu = 90°$ the radius is exactly $p$. We're further around than that, so $r$ should be more than 11,445 km and still well short of apogee, and it is. Notice, though, that a third of the way around in angle the satellite is still less than a third of the way out in radius. And in [Kepler's equation](lesson:keplers-equation) we'll find that it's much less than a third of the way through the orbit in time, because it whips around the near end quickly.
:::

```problem
id: ellipse-from-altitudes
level: 1
quick: true
cases:
  - {body: the Earth, R: 6371, z1lo: 200, z1hi: 1000, z2lo: 2000, z2hi: 40000, st: 100}
  - {body: Mars, R: 3390, z1lo: 150, z1hi: 600, z2lo: 1000, z2hi: 30000, st: 50}
  - {body: the Moon, R: 1737, z1lo: 15, z1hi: 100, z2lo: 200, z2hi: 8000, st: 5}
params:
  u1: {range: [0, 1], step: 0.05}
  u2: {range: [0, 1], step: 0.05}
derived:
  zp: round(z1lo + u1 * (z1hi - z1lo), -1)
  za: round(z2lo + u2 * (z2hi - z2lo), -1)
  rp: R + zp
  ra: R + za
  a: (rp + ra) / 2
  e: (ra - rp) / (ra + rp)
prompts:
  - |
    A spacecraft orbits {{body}} (radius ${{R}}\,\text{km}$) with periapsis altitude ${{zp}}\,\text{km}$ and apoapsis altitude ${{za}}\,\text{km}$. What is the orbit's eccentricity?
  - |
    An orbit around {{body}} (radius ${{R}}\,\text{km}$) is quoted as ${{zp}} \times {{za}}\,\text{km}$, the periapsis and apoapsis altitudes. Find its eccentricity.
answer: e
tolerance: 0.01
hints:
  - Turn both altitudes into radii first.
solution: |
  First turn the altitudes into distances from the center: $r_p = {{R}} + {{zp}} = {{rp}}\,\text{km}$ and $r_a = {{R}} + {{za}} = {{ra}}\,\text{km}$. Then the eccentricity is the difference over the sum,

  $$e = \frac{r_a - r_p}{r_a + r_p} = \frac{ {{ra}} - {{rp}} }{ {{ra}} + {{rp}} } = {{e:3}}$$

  and the semi-major axis is $a = (r_p + r_a)/2 = {{a}}\,\text{km}$. If you'd used the altitudes instead of the radii you'd have found $({{za}} - {{zp}})/({{za}} + {{zp}})$, which is much bigger, and wrong.
```

```problem
id: radius-at-anomaly
level: 2
cases:
  - {body: the Earth, R: 6371}
  - {body: Mars, R: 3390}
params:
  zp: {range: [200, 800], step: 50}
  k: {range: [1.5, 6], step: 0.25}
  nu: {range: [30, 160], step: 5}
derived:
  rp: R + zp
  ra: round(k * rp, -2)
  e: (ra - rp) / (ra + rp)
  onepe: 1 + e
  p: rp * onepe
  r: p / (1 + e * cosd(nu))
  z: r - R
prompt: |
  An orbit around {{body}} (radius ${{R}}\,\text{km}$) has periapsis radius ${{rp}}\,\text{km}$ and apoapsis radius ${{ra}}\,\text{km}$. What is the spacecraft's **altitude** when its true anomaly is ${{nu}}°$?
answer: z
unit: km
hints:
  - Find $e$ from the two radii, and then $p = r_p(1+e)$.
  - The orbit equation gives a radius; subtract the planet's radius at the end.
solution: |
  Get the shape from the two radii first: the eccentricity is their difference over their sum, and $p$ follows from $r_p = p/(1+e)$:

  $$e = \frac{ {{ra}} - {{rp}} }{ {{ra}} + {{rp}} } = {{e:5}}, \quad p = r_p(1+e) = {{rp}} \times (1 + {{e:5}}) \approx {{p:.1f}}\,\text{km}$$

  Then the orbit equation gives the radius at that angle:

  $$r = \frac{p}{1 + e\cos\nu} = \frac{ {{p:.1f}} }{1 + {{e:5}}\cos {{nu}}°} \approx {{r:.0f}}\,\text{km}$$

  That's measured from the center, and the question asked for altitude, so take off the planet's radius: $z = {{r:.0f}} - {{R}} = {{z:.0f}}\,\text{km}$.
```

```problem
id: anomaly-at-radius
level: 2
params:
  zp: {range: [200, 600], step: 50}
  zaa: {range: [5000, 36000], step: 1000}
  fr: {range: [0.2, 0.8], step: 0.05}
derived:
  R: 6371
  rp: R + zp
  ra: R + zaa
  e: (ra - rp) / (ra + rp)
  p: rp * (1 + e)
  r: round(rp + fr * (ra - rp), -2)
  c: (p / r - 1) / e
  nu: acosd(c)
  nu2: 360 - nu
prompt: |
  A satellite's orbit has perigee altitude ${{zp}}\,\text{km}$ and apogee altitude ${{zaa}}\,\text{km}$ ($R = 6{,}371\,\text{km}$). It has just passed perigee and is climbing. At what true anomaly, in degrees, does it reach a radius of ${{r}}\,\text{km}$?
answer: nu
unit: °
abs: 0.5
hints:
  - Solve the orbit equation for $\cos\nu$.
solution: |
  Adding the Earth's radius gives $r_p = {{rp}}\,\text{km}$ and $r_a = {{ra}}\,\text{km}$, so $e = {{e:5}}$ and $p = r_p(1+e) = {{p:.1f}}\,\text{km}$.

  This time we know the radius and want the angle, so turn the orbit equation $r = p/(1 + e\cos\nu)$ around. Multiply both sides by the denominator and divide by $r$ to get $1 + e\cos\nu = p/r$, then solve for the cosine:

  $$\cos\nu = \frac{1}{e}\left(\frac{p}{r} - 1\right) = \frac{1}{ {{e:5}} }\left(\frac{ {{p:.1f}} }{ {{r}} } - 1\right) \approx {{c:.4f}}$$

  $$\nu = {{nu:.1f}}°$$

  The cosine doesn't know which way the satellite is going: it passes this radius twice per orbit. A climbing satellite is in the first half of its orbit, so we take the positive angle. On the way back down it passes the same radius at $\nu = -{{nu:.1f}}°$, that is, ${{nu2:.1f}}°$.
```

```problem
id: burnout-perigee
level: 3
params:
  zb: {range: [150, 400], step: 10}
  vb: {range: [7.75, 8.6], step: 0.05}
  gb: {range: [0.5, 4], step: 0.5}
derived:
  mu: 398600
  R: 6371
  r: R + zb
  h: r * vb * cosd(gb)
  eps: vb^2 / 2 - mu / r
  e: sqrt(1 + 2 * eps * h^2 / mu^2)
  p: h^2 / mu
  rp: p / (1 + e)
  zpp: rp - R
require: eps < -5
prompt: |
  An upper stage shuts down ${{zb}}\,\text{km}$ above the Earth, moving at ${{vb}}\,\text{km/s}$ with a flight-path angle of ${{gb}}°$ above the horizontal. What is the **perigee altitude** of the resulting orbit, in km? Use $\mu = 398{,}600\,\text{km}^3/\text{s}^2$ and $R = 6{,}371\,\text{km}$. (A negative answer means that the orbit intersects the Earth.)
answer: zpp
unit: km
abs: 15
hints:
  - Find $h$ and $\varepsilon$ at burnout; they hold for the whole orbit.
  - Then $e = \sqrt{1 + 2\varepsilon h^2/\mu^2}$, $p = h^2/\mu$ and $r_p = p/(1+e)$. Don't round $h$ or $\varepsilon$ on the way, because the two terms under the root nearly cancel.
solution: |
  This is the one-snapshot idea: work out $h$ and $\varepsilon$ at burnout, and they hold for the whole orbit. At burnout $r = {{r}}\,\text{km}$, and only the horizontal part of the velocity counts toward the angular momentum:

  $$h = r v\cos\gamma = {{r}} \times {{vb}} \times \cos {{gb}}° = {{h:5}}\,\text{km}^2/\text{s}$$

  $$\varepsilon = \frac{ {{vb}}^2 }{2} - \frac{398{,}600}{ {{r}} } = {{eps:5}}\,\text{km}^2/\text{s}^2$$

  Those two fix the shape. The $2\varepsilon h^2/\mu^2$ under the root comes out close to $-1$ and nearly cancels the 1, so a rounding that did no harm in $h$ or $\varepsilon$ can do a lot in $e$. Put in the full values from your calculator, not the ones printed above:

  $$e = \sqrt{1 + \frac{2\varepsilon h^2}{\mu^2}} = {{e:.4f}}, \qquad p = \frac{h^2}{\mu} = {{p:.0f}}\,\text{km}$$

  and the orbit equation at $\nu = 0$ gives the perigee radius, from which we take off the Earth's radius:

  $$r_p = \frac{p}{1+e} = {{rp:.0f}}\,\text{km} \quad\Longrightarrow\quad z_p = {{zpp:.0f}}\,\text{km}$$

  Why is the perigee lower than where the engine stopped? The velocity at burnout isn't quite horizontal. The stage is still climbing, and a spacecraft that's climbing is already past its perigee, so the perigee lies behind it and lower down. That's why guidance aims for $\gamma = 0$ at cutoff: with at least the circular speed, the burnout point is then the perigee.
```

:::recap
- With $u = 1/r$ and $\theta$ as the independent variable, the radial equation of the two-body problem becomes $u'' + u = \mu/h^2$, an undamped oscillator of frequency exactly 1. That frequency is the reason orbits close.
- Its solution is the orbit equation $r = p/(1 + e\cos\nu)$, with $p = h^2/\mu$ and $\nu$ the true anomaly measured from periapsis.
- The eccentricity $e$ selects the conic: circle (0), ellipse (<1), parabola (1), hyperbola (>1). Equivalently, $\varepsilon = -\mu(1-e^2)/2p$ is negative, zero or positive.
- $r_p = a(1-e)$, $r_a = a(1+e)$, $a = (r_p + r_a)/2$ and $p = a(1-e^2)$. Any two of these numbers fix the shape of the orbit within its plane.
- Convert altitudes to radii before using any of these relations.
:::
