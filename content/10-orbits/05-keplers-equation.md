---
id: keplers-equation
title: "Time in Orbit: Kepler's Equation"
summary: Where a spacecraft is at a given time. The mean, eccentric and true anomalies, the equation that links them, and Newton's method for solving it.
minutes: 110
prereqs:
  - vis-viva
  - approximations
exercises:
  - conic-orbits
  - vis-viva
  - approximations
objectives:
  - Relate the mean, eccentric and true anomalies, and say what each one measures
  - Solve Kepler's equation numerically with Newton's method
  - Compute the time of flight between two points on an elliptical orbit
  - Explain, and put a number on, why a spacecraft spends most of its time near apoapsis
practice:
  - time-to-the-next-photo
  - swing-east-and-west
  - in-reach-overhead
  - outside-the-belts
  - minutes-to-the-burn
  - how-many-in-the-ring
  - quarter-past-perigee
terms:
  - keplers-equation
  - mean-anomaly
  - eccentric-anomaly
  - mean-motion
  - newtons-method
  - time-of-flight
notes: "M = E − e sin E derived geometrically from the auxiliary circle and equal areas. Newton iteration shown
  step by step (two iterations by hand in the worked example, start E₀ = M + e sin M). Molniya dwell time as the
  hook, with fraction beyond the minor axis = 1/2 + e/π. Widget: kepler-anomalies (built for this lesson)."
---

Look for a geostationary satellite from the far north of Russia and you'll find it low on the southern horizon, where a hill or a building easily gets in the way, and from the high Arctic you can't see it at all. So in the 1960s Soviet engineers put their Molniya ("lightning") communications satellites somewhere else: on a long, inclined ellipse with a 12-hour period, perigee about 500 km up over the southern hemisphere, and apogee near 40,000 km, high over Russia.

That only works because of the way such a satellite spends its time. It swings through perigee quickly and then hangs around apogee, drifting slowly across the northern sky. Of each orbit of 11 hours 58 minutes it spends more than 11 hours north of the equator, and 8.8 hours in the half of the ellipse farther from the Earth. Three satellites, spaced out in time, are enough for continuous coverage.

Where does a number like 8.8 hours come from? Nothing we have so far can give it to us. The [orbit equation](lesson:conic-orbits), $r = p/(1 + e\cos\nu)$, tells us how far out the spacecraft is at each angle $\nu$, but it says nothing about *when* the spacecraft gets to that angle. We have $r(\nu)$, and what we want is $\nu(t)$. Chasing it down leads to an equation that looks almost too simple, has no solution you can write down, and gives in to a few lines of arithmetic.

## Area measures time

One thing we already know does tie time to position, and that's [Kepler's second law](lesson:two-body-problem). The line from the planet to the spacecraft sweeps out area at a steady rate,

$$\frac{dA}{dt} = \frac{h}{2}$$

because the angular momentum $h$ never changes. So equal areas take equal times. If the spacecraft has swept out a tenth of the ellipse's area since periapsis, then a tenth of the period has gone by. So to know the time, all we need is the area of the slice between periapsis, the spacecraft and the planet at the focus.

The trouble is that this slice is awkward. It's cut from the focus, off to one side of the center, and if you try to add it up in polar coordinates you're integrating $\tfrac12 r^2\,d\nu$ with $r = p/(1 + e\cos\nu)$, which is a mess. Kepler got around it with a drawing.

Draw the auxiliary circle: the circle of radius $a$ about the ellipse's center, which touches the ellipse at periapsis and at apoapsis. We saw in [vis-viva](lesson:vis-viva) that the ellipse is this circle squashed vertically by the factor $b/a$, so that every point of the circle slides straight toward the major axis until its height is $b/a$ of what it was. Now run that backward from the spacecraft. Draw a line from it perpendicular to the major axis, outward until it meets the circle, and call the point where it lands $Q$. The angle at the *center*, from periapsis around to $Q$, is the [[eccentric-anomaly]] $E$.

::figure[Kepler's construction. The point $Q$ on the auxiliary circle lies straight above the spacecraft; $E$ is measured at the center, $\nu$ at the focus. The shaded area swept from periapsis is the matching region of the circle, squashed by $b/a$.]{src="figures/keplers-equation-construction.svg" alt="The eccentric-anomaly construction. An ellipse of eccentricity 0.6 sits inside its auxiliary circle of radius a, which shares its center. The planet is at the focus, a distance a e from the center. From the spacecraft a vertical line is drawn up to the circle, meeting it at the point Q. The eccentric anomaly E is the angle at the center from periapsis to Q; the true anomaly nu is the angle at the focus from periapsis to the spacecraft. The area swept from periapsis to the spacecraft is shaded. It is the corresponding region of the circle, a sector from the center minus the triangle formed by the center, the focus and Q, squashed vertically by b over a. The spacecraft's height above the axis is b sin E, and Q's is a sin E."}

An angle measured from the center, to a point that isn't even on the orbit, looks like a step backward. But in terms of $E$ the spacecraft's position is easy to write down, and its distance from the planet comes out simpler than anything we've had.

Start with $Q$. It sits on a circle of radius $a$ at the angle $E$, so measured from the center it's at $(a\cos E,\ a\sin E)$. The spacecraft is on the same vertical line, between it and the axis, and its height is $Q$'s height squashed by $b/a$, which is $b\sin E$. We want everything measured from the planet, though, and the focus is $ae$ from the center, toward periapsis, as we found in [conic orbits](lesson:conic-orbits). So move the origin there by taking $ae$ off the horizontal coordinate:

$$x = a(\cos E - e), \qquad y = b\sin E$$

The distance from the planet is Pythagoras, $r^2 = x^2 + y^2$, and both sides of that triangle are now in front of us.

:::think
Find $r$ in terms of $a$, $e$ and $E$ alone. To get rid of $b$, use the relation between the two semi-axes from the same lesson, $b^2 = a^2(1-e^2)$. Then multiply everything out before you take the root, and see what cancels.

```formula
lhs: r
answer: a * (1 - e * cos(E))
vars: [a, e, E]
catch:
  - answer: a * (1 + e * cos(E))
    say: Try it at periapsis, where E is zero and the spacecraft is as close as it gets.
  - answer: a * (1 - e^2) / (1 + e * cos(E))
    say: That's the orbit equation, and the angle in it is the true anomaly at the planet. This E is measured at the center.
```

---

In the $y^2$ term, put in $b^2 = a^2(1-e^2)$, so that everything is in terms of $a$:

$$r^2 = a^2(\cos E - e)^2 + a^2(1-e^2)\sin^2 E$$

Multiply out the brackets inside: $\cos^2 E - 2e\cos E + e^2 + \sin^2 E - e^2\sin^2 E$. Two things tidy up. The $\cos^2 E + \sin^2 E$ is 1, and $e^2 - e^2\sin^2 E = e^2(1 - \sin^2 E) = e^2\cos^2 E$. That leaves

$$r^2 = a^2\left(1 - 2e\cos E + e^2\cos^2 E\right)$$

and the bracket is an exact square, $(1 - e\cos E)^2$. Take the root:

$$r = a\,(1 - e\cos E)$$

Check the two ends. At periapsis $E = 0$, the cosine is 1 and $r = a(1-e)$. At apoapsis $E = \pi$, the cosine is $-1$ and $r = a(1+e)$. Both are right.
:::

Compare that with the orbit equation, where $\cos\nu$ sits in a denominator: in terms of $E$ the distance is just a constant minus a cosine. That's the first hint that $E$ is the natural angle for an ellipse.

We still need to get back to the angle we actually care about, the [[true-anomaly]] $\nu$ at the planet. Its cosine is $x/r$, and we have both:

$$\cos\nu = \frac{x}{r} = \frac{\cos E - e}{1 - e\cos E}$$

The trouble with a cosine is that it can't tell the two halves of the orbit apart. $\cos\nu$ has the same value at $\nu$ and at $360° - \nu$, on the way out and on the way back, so the inverse cosine would leave you sorting out the quadrant by hand every time. The usual way around this is to go to half-angles, with the identity

$$\tan^2\frac{\theta}{2} = \frac{1 - \cos\theta}{1 + \cos\theta}$$

Put our $\cos\nu$ into it and multiply the top and bottom by $1 - e\cos E$ to clear the fractions inside. The top is then $1 + e - \cos E - e\cos E$, which factors as $(1+e)(1 - \cos E)$, and the bottom factors the same way. What's left over, $(1 - \cos E)/(1 + \cos E)$, is the same identity again, this time for $E$:

$$\tan^2\frac{\nu}{2} = \frac{(1 - e\cos E) - (\cos E - e)}{(1 - e\cos E) + (\cos E - e)} = \frac{(1+e)(1-\cos E)}{(1-e)(1+\cos E)} = \frac{1+e}{1-e}\,\tan^2\frac{E}{2}$$

Now the square root, and the question of its sign. Both $\nu$ and $E$ run from 0 to 360°, so their halves run from 0 to 180°. On the way out from periapsis both halves are under 90°, and on the way back both are over, so the two tangents always have the same sign and we can take the positive root with no further checks:

$$\tan\frac{\nu}{2} = \sqrt{\frac{1+e}{1-e}}\,\tan\frac{E}{2}$$

The factor in front is bigger than 1, so on the way out from periapsis $\nu$ runs ahead of $E$. They come together again at apoapsis, where both reach 180° and both tangents go off to infinity at once.

## From area to time

With the circle drawn, the area that Kepler's second law asks for comes without any integral at all.

:::think
Find the area swept out from periapsis to the spacecraft. Don't attack the ellipse directly. First find the matching region of the *circle*, the one bounded by the focus and the arc from periapsis to $Q$, by thinking of it as a sector minus a triangle. Then squash it.

```formula
lhs: A
answer: a * b * (E - e * sin(E)) / 2
vars: [a, b, e, E]
catch:
  - answer: a^2 * (E - e * sin(E)) / 2
    say: That's the region of the circle. One step to go.
  - answer: a * b * E / 2
    say: That's the slice seen from the center. The planet isn't at the center.
  - answer: a * b * (E + e * sin(E)) / 2
    say: The focus lies between the center and periapsis. Does the triangle belong to the slice, or does it have to come off?
```

---

Start in the circle. Seen from the center, the region from periapsis around to $Q$ is a sector of angle $E$, and a sector of a circle of radius $a$ has area $\tfrac12 a^2 E$, with $E$ in radians. But we want the region seen from the focus, not from the center, and that's smaller by a triangle, the one with corners at the center, the focus and $Q$. Its base runs along the axis from the center to the focus, a length $ae$, and its height is the height of $Q$, $a\sin E$. So

$$A_\text{circle} = \tfrac12 a^2 E - \tfrac12\,ae\cdot a\sin E = \tfrac12 a^2 (E - e\sin E)$$

Now squash. The squeeze shrinks every vertical length by $b/a$ and leaves the horizontal ones alone, so it shrinks every area by $b/a$ as well. The focus and periapsis lie on the axis and don't move, and $Q$ lands on the spacecraft, so our piece of circle becomes exactly the swept piece of ellipse:

$$A_\text{ellipse} = \tfrac12 ab\,(E - e\sin E)$$
:::

The whole ellipse has area $\pi ab$. By the law of equal areas, the fraction of the area swept is the fraction of the period gone by, $t/T$:

$$\frac{\tfrac12 ab\,(E - e\sin E)}{\pi ab} = \frac{t}{T} \qquad\Longrightarrow\qquad \frac{E - e\sin E}{2\pi} = \frac{t}{T}$$

The $ab$ has canceled, so the size of the ellipse is gone and its shape survives only in $e$. The $E$ came from the sector and the $e\sin E$ from the triangle, so the triangle is the whole difference between the eccentric anomaly and a clock that ticks steadily from 0 to $2\pi$ once an orbit. On a circle the focus is at the center, the triangle has no base, and $E$ is that clock.

The clock deserves a name. Multiply both sides by $2\pi$ and we have $E - e\sin E = (2\pi/T)\,t$. The rate $2\pi/T$ is the spacecraft's average angular speed, in radians per second, and it's called the [[mean-motion]], $n$. [[keplers-third-law|Kepler's third law]], $T = 2\pi\sqrt{a^3/\mu}$ from [vis-viva](lesson:vis-viva), turns it into something we can work out from the orbit:

$$n = \frac{2\pi}{T} = \sqrt{\frac{\mu}{a^3}}$$

Multiply $n$ by the time since periapsis and you get the [[mean-anomaly]], $M = n(t - t_p)$, where $t_p$ is the moment the spacecraft passed periapsis (until now we've counted $t$ from there). $M$ is the angle a make-believe satellite would have covered by now if it went around a circular orbit with the same period. It grows steadily with time, and that's all it is: the time since periapsis, written as an angle. It doesn't point at anything on the real orbit.

:::key[Kepler's equation]
$$M = E - e\sin E, \qquad M = n(t - t_p), \quad n = \sqrt{\mu/a^3}$$

The time gives $M$, [[keplers-equation|Kepler's equation]] connects $M$ to $E$, and $E$ gives $\nu$ and $r$. All the angles are in **radians**.
:::

The figure shows all three anomalies on one orbit. Press play: the shaded area grows steadily, and so does $M$, while $\nu$ races through periapsis and creeps around apoapsis. Raise $e$ and the difference gets much bigger.

::widget{name="kepler-anomalies"}

```problem
id: mean-anomaly-after
level: 1
quick: true
cases:
  - {body: the Earth, mu: 398600, R: 6371}
  - {body: Mars, mu: 42830, R: 3390}
  - {body: the Moon, mu: 4903, R: 1737}
params:
  ka: {range: [1.3, 4], step: 0.1}
  ft: {range: [0.05, 0.45], step: 0.05}
derived:
  a: round(ka * R, -2)
  n: sqrt(mu / a^3)
  T: 2 * pi / n
  tmin: round(ft * T / 60, 0)
  M: n * tmin * 60
  Mdeg: deg(M)
prompts:
  - |
    A spacecraft orbits {{body}} ($\mu = {{mu}}\,\text{km}^3/\text{s}^2$) with a semi-major axis of ${{a}}\,\text{km}$. It passed periapsis ${{tmin}}$ minutes ago. What is its mean anomaly now, in degrees?
  - |
    For an orbit around {{body}} with $a = {{a}}\,\text{km}$ ($\mu = {{mu}}\,\text{km}^3/\text{s}^2$), find the mean anomaly ${{tmin}}\,\text{min}$ after periapsis, in degrees.
answer: Mdeg
unit: °
hints:
  - Start from the mean motion, $n = \sqrt{\mu/a^3}$, which comes out in rad/s with $\mu$ in km³/s² and $a$ in km.
solution: |
  The mean anomaly is the mean motion times the time since periapsis, so first the mean motion:

  $$n = \sqrt{\frac{ {{mu}} }{ {{a}}^3 }} = {{n:e4}}\,\text{rad/s}$$

  It's in radians per second, so the time has to go in as seconds, which means multiplying the minutes by 60:

  $$M = n\,t = {{n:e4}} \times {{tmin}} \times 60 \approx {{M:4}}\,\text{rad} \approx {{Mdeg:3}}°$$

  That's the fraction of the period gone by, times 360°. It *isn't* where the spacecraft is. To find that we'd have to solve Kepler's equation.
```

## Solving the equation with Newton's method

Going from position to time is easy: $\nu$ gives $E$ by the half-angle formula, $E$ gives $M$ by Kepler's equation, and dividing by $n$ gives the time. But the question a navigator actually asks runs the other way: where will the spacecraft be at ten past two? Now we know $M$ and want $E$, and we're stuck, because $E$ appears in $M = E - e\sin E$ twice, once on its own and once inside a sine, and no amount of algebra will pull it out. It's a transcendental equation, and its solution can't be written in terms of elementary functions. Kepler solved it by trial: guess $E$, see how far $E - e\sin E$ misses $M$, adjust the guess and try again.

We can do the guessing much more cleverly. The modern way is [[newtons-method|Newton's method]], and the idea behind it is one you already have from [approximations](lesson:approximations): close to any point $x_0$, a smooth function looks like its tangent line there,

$$f(x) \approx f(x_0) + f'(x_0)\,(x - x_0)$$

Write our problem as $f(E) = 0$, and suppose our current guess is $E_k$. We can't solve $f(E) = 0$, but we can certainly solve it for the tangent line at $E_k$, which is just a straight line, and where that line crosses zero is a better guess:

$$f(E_k) + f'(E_k)\,(E - E_k) = 0 \quad\Longrightarrow\quad E_{k+1} = E_k - \frac{f(E_k)}{f'(E_k)}$$

Then we stand on the curve at the new guess, draw the tangent there, and do it again.

For Kepler's equation, $f(E) = E - e\sin E - M$, which is zero exactly when $E$ is the answer.

:::think
You have a guess $E_k$, and you know $e$ and $M$. Write down the next guess.

```formula
lhs: E_{k+1}
answer: E - (E - e * sin(E) - M) / (1 - e * cos(E))
vars: [E, e, M]
symbols: {E: E_k}
catch:
  - answer: E - (E - e * sin(E) - M) / (1 + e * cos(E))
    say: Look at the slope again. What's the derivative of the term with the sine?
  - answer: E + (E - e * sin(E) - M) / (1 - e * cos(E))
    say: This one walks away from the answer. If f is positive where you stand and the slope is positive too, which way is zero?
  - answer: M + e * sin(E)
    say: That does improve a guess, and it's roughly what Kepler did, but it closes in slowly. Use the tangent line.
```

---

The only thing missing is the slope. Differentiate $f$ with respect to $E$, with $M$ a constant, and it's $f'(E) = 1 - e\cos E$. Put $f$ and $f'$ into the step:

$$E_{k+1} = E_k - \frac{E_k - e\sin E_k - M}{1 - e\cos E_k}$$
:::

The slope $1 - e\cos E$ is never zero for $e < 1$, since $e\cos E$ is never bigger than $e$, so we never find ourselves dividing by zero. Where should we start? Write the equation as $E = M + e\sin E$. A sine is never bigger than 1, so $E$ and $M$ never differ by more than $e$, and $M$ itself is a fair guess for $E$. Better still, put that guess into the right-hand side: $E_0 = M + e\sin M$ is already close for moderate eccentricities. So the whole method is this.

:::key[Newton's iteration for Kepler's equation]
$$E_{k+1} = E_k - \frac{E_k - e\sin E_k - M}{1 - e\cos E_k}, \qquad E_0 = M + e\sin M$$
:::

It closes in very fast. Near the answer the tangent line misses the curve only by the second-order term of the Taylor series, the one that goes as the square of the step. So the error after each step is roughly proportional to the square of the error before it, and the number of correct digits roughly doubles every time. On any ordinary orbit, with $e$ up to about 0.75, no more than four steps from that start bring $E$ within $10^{-10}$ of the answer (the figure in the previous section counts them as it plays), and one more reaches the limit of the computer's arithmetic. Push that figure's $e$ up to 0.9 and in places it needs five or six. For very eccentric orbits ($e \gtrsim 0.9$) it's safer to start from $E_0 = \pi$.

## A transfer orbit, two hours later

:::example[Where is the transfer satellite after two hours?]
A satellite on the geostationary transfer orbit from [conic orbits](lesson:conic-orbits), with $a = 24{,}393\,\text{km}$ and $e = 0.7286$, passed perigee two hours ago. Where is it now?

---

Before calculating anything, a guess. We worked out in [vis-viva](lesson:vis-viva) that this orbit's period is about ten and a half hours, so two hours is a little under a fifth of it. But the satellite moves fastest near perigee, so in angle it should be a good deal more than a fifth of the way around.

We're given a time and asked for a place, so we have to go through the angles in the order $M$, $E$, $\nu$, and it's the middle step that needs Newton. First the mean anomaly, which is just the clock. The mean motion is $n = \sqrt{398{,}600/24{,}393^3} = 1.6572\times10^{-4}\,\text{rad/s}$, and two hours is $t = 7{,}200\,\text{s}$, so $M = nt = 1.1932\,\text{rad}$ (68.4°).

Next the starting guess, $E_0 = M + e\sin M = 1.1932 + 0.7286 \times 0.9295 = 1.8704$.

For the first Newton step we need the sine and cosine at $E_0$, which are $\sin E_0 = 0.9554$ and $\cos E_0 = -0.2952$. Then the residual, how far $E_0 - e\sin E_0$ misses $M$, and the slope are

$$f = 1.8704 - 0.7286 \times 0.9554 - 1.1932 = -0.0189$$

$$f' = 1 + 0.7286 \times 0.2952 = 1.2151$$

The residual is negative, so $E_0$ is a little too small, and the step pushes it up:

$$E_1 = 1.8704 + \frac{0.0189}{1.2151} = 1.8860$$

The second step goes the same way, except that the residual is now so small that four decimals won't show it, and you need all the digits your calculator is holding. With those, $\sin E_1 = 0.9507$ and $\cos E_1 = -0.3100$ give $f = 8.4\times10^{-5}$ and $f' = 1.2259$, and

$$E_2 = 1.8860 - 0.00007 = 1.8859\,\text{rad} = 108.05°$$

The residual was about $10^{-2}$ at $E_0$ and $10^{-4}$ at $E_1$, and at $E_2$, before rounding, it's down to about $10^{-9}$. Four decimal places are plenty here, so I'll stop.

Now cash $E$ in for the position. The distance is $r = a(1 - e\cos E) = 24{,}393 \times (1 + 0.7286 \times 0.3099) = 29{,}900\,\text{km}$, an altitude of about 23,500 km. The true anomaly comes from the half-angle formula, with $E/2 = 54.027°$:

$$\tan\frac{\nu}{2} = \sqrt{\frac{1.7286}{0.2714}}\,\tan 54.027° = 2.5237 \times 1.3777 = 3.477 \quad\Longrightarrow\quad \nu = 147.9°$$

So after 19% of its period the satellite is 41% of the way around in angle, and about two-thirds of the way up to apogee, which is the lopsided result we expected.
:::

:::warning[Radians]
The expression $E - e\sin E$ only makes sense with $E$ in radians. $e\sin E$ is a pure number, so $E$ has to be one too. A calculator left in degree mode will give you a wrong answer with nothing to tell you it's wrong. Convert to degrees only at the very end.
:::

```problem
id: newton-one-step
level: 1
params:
  e: {range: [0.1, 0.7], step: 0.05}
  Mdeg: {range: [20, 160], step: 5}
derived:
  M: rad(Mdeg)
  E0: M
  f: E0 - e * sin(E0) - M
  fp: 1 - e * cos(E0)
  E1: E0 - f / fp
prompt: |
  Solve Kepler's equation by Newton's method for an orbit with $e = {{e}}$ at mean anomaly $M = {{Mdeg}}°$, starting from the crude guess $E_0 = M$. What is $E_1$, in radians, after one step?
answer: E1
unit: rad
tolerance: 0.005
hints:
  - Work in radians, so $M = {{M:5}}\,\text{rad}$.
  - With $E_0 = M$, the $E_0$ and the $M$ in the residual cancel, leaving $f(E_0) = -e\sin M$.
solution: |
  Everything goes in radians, so $M = {{Mdeg}}° = {{M:5}}\,\text{rad}$, and that's also our $E_0$. The residual is how far $E_0 - e\sin E_0$ misses $M$, and since $E_0 = M$ the first and last terms cancel:

  $$f(E_0) = E_0 - e\sin E_0 - M = -{{e}}\sin({{M:5}}) \approx {{f:4}}$$

  The slope of $f$ at the same point is

  $$f'(E_0) = 1 - e\cos E_0 = 1 - {{e}}\cos({{M:5}}) \approx {{fp:4}}$$

  and the Newton step follows the tangent down to where it crosses zero:

  $$E_1 = E_0 - \frac{f}{f'} = {{M:5}} - \frac{ {{f:4}} }{ {{fp:4}} } \approx {{E1:4}}\,\text{rad}$$

  The better starting value, $E_0 = M + e\sin M$, would have been closer to begin with, and from there each Newton step roughly doubles the number of correct digits.
```

```problem
id: in-reach-overhead
level: 3
params:
  zp: {range: [300, 800], step: 50}
  za: {range: [26000, 39000], step: 500}
  t: {range: [50, 190], step: 5}
  L: {range: [14000, 32000], step: 500}
  inc: {range: [20, 60], step: 5}
derived:
  mu: 398600
  rp: 6371 + zp
  ra: 6371 + za
  a: (rp + ra) / 2
  e: (ra - rp) / (ra + rp)
  n: sqrt(mu / a^3)
  M: n * t * 60
  E0: M + e * sin(M)
  E1: E0 - (E0 - e * sin(E0) - M) / (1 - e * cos(E0))
  E2: E1 - (E1 - e * sin(E1) - M) / (1 - e * cos(E1))
  E3: E2 - (E2 - e * sin(E2) - M) / (1 - e * cos(E2))
  E: E3 - (E3 - e * sin(E3) - M) / (1 - e * cos(E3))
  r: a * (1 - e * cos(E))
  z: r - 6371
  m: L - z
require: [abs(m) > 600, M < 2.9, abs(E - e * sin(E) - M) < 1e-8]
prompt: |
  A new satellite is on an orbit inclined at ${{inc}}°$ that runs from ${{zp}}\,\text{km}$ above the Earth to ${{za}}\,\text{km}$. It passed perigee at noon, and ${{t}}$ minutes later it will be straight over your station, which is when you're meant to pick up its first signal.

  The transmitter it's using is a small one, meant for ranges up to ${{L}}\,\text{km}$. How many kilometers of range will you have in hand at that moment? If the satellite will be too far away, make the answer negative. Take $\mu = 398{,}600\,\text{km}^3/\text{s}^2$ and $R = 6{,}371\,\text{km}$.
answer: m
unit: km
abs: 150
hints:
  - Straight overhead, the range is the altitude. So where is the satellite ${{t}}$ minutes after perigee?
  - You have a time and want a distance. The mean anomaly comes from the time, and the distance comes from $E$.
solution: |
  The satellite is overhead, so its range is its altitude, and what we have to find is how far out it is at a given time. That's Kepler's equation, solved in the direction that needs Newton. First the orbit. Its radii are ${{rp}}$ and ${{ra}}\,\text{km}$, so

  $$a = {{a}}\,\text{km}, \qquad e = \frac{ {{ra}} - {{rp}} }{ {{ra}} + {{rp}} } \approx {{e:.4f}}$$

  The mean motion is $\sqrt{\mu/a^3} = {{n:e4}}\,\text{rad/s}$, and ${{t}}$ minutes of it make $M = {{M:.4f}}\,\text{rad}$. Start Newton from $E_0 = M + e\sin M = {{E0:.4f}}$, and the steps give ${{E1:.4f}}$, ${{E2:.4f}}$, ${{E3:.4f}}$. We only want the distance, so there's no need to go on to $\nu$:

  $$r = a\,(1 - e\cos E) = {{r:int}}\,\text{km}$$

  Take off the Earth's radius and the satellite is ${{z:int}}\,\text{km}$ up. Against a reach of ${{L}}\,\text{km}$ that leaves ${{m:int}}\,\text{km}$ in hand (negative means you'd hear nothing). The inclination decides who gets to see the satellite, and has no say in how far away it is.
```

```problem
id: position-at-time
level: 3
cases:
  - {body: the Earth, mu: 398600, R: 6371}
  - {body: Mars, mu: 42830, R: 3390}
params:
  ka: {range: [1.5, 4], step: 0.1}
  e: {range: [0.2, 0.7], step: 0.05}
  ft: {range: [0.08, 0.42], step: 0.02}
derived:
  a: round(ka * R, -2)
  n: sqrt(mu / a^3)
  T: 2 * pi / n
  tmin: round(ft * T / 60, 0)
  M: n * tmin * 60
  E0: M + e * sin(M)
  E1: E0 - (E0 - e * sin(E0) - M) / (1 - e * cos(E0))
  E2: E1 - (E1 - e * sin(E1) - M) / (1 - e * cos(E1))
  E3: E2 - (E2 - e * sin(E2) - M) / (1 - e * cos(E2))
  E4: E3 - (E3 - e * sin(E3) - M) / (1 - e * cos(E3))
  E5: E4 - (E4 - e * sin(E4) - M) / (1 - e * cos(E4))
  E: E5 - (E5 - e * sin(E5) - M) / (1 - e * cos(E5))
  k: sqrt((1 + e) / (1 - e))
  nu: 2 * atand(k * tan(E / 2))
  rp: a * (1 - e)
require: [abs(E - e * sin(E) - M) < 1e-9, rp > R + 150]
prompt: |
  An orbiter around {{body}} ($\mu = {{mu}}\,\text{km}^3/\text{s}^2$) has $a = {{a}}\,\text{km}$ and $e = {{e}}$. What is its true anomaly ${{tmin}}$ minutes after periapsis, in degrees?
answer: nu
unit: °
abs: 0.5
hints:
  - The mean motion and the time give you $M$, in radians.
  - Solve $M = E - e\sin E$ by Newton's method from $E_0 = M + e\sin M$. Two or three steps are enough.
  - Then $\tan(\nu/2) = \sqrt{(1+e)/(1-e)}\,\tan(E/2)$.
solution: |
  First turn the time into an angle. The mean motion is $n = \sqrt{ {{mu}}/{{a}}^3 } = {{n:e4}}\,\text{rad/s}$, and multiplying it by the time in seconds gives $M = n t = {{M:5}}\,\text{rad}$.

  Next solve Kepler's equation for $E$. Starting from $E_0 = M + e\sin M = {{E0:5}}$, Newton's method gives

  $$E_1 = {{E1:5}}, \quad E_2 = {{E2:5}}, \quad E_3 = {{E3:5}}\ \text{rad}$$

  Last, turn $E$ into the true anomaly with the half-angle formula:

  $$\tan\frac{\nu}{2} = \sqrt{\frac{1+{{e}}}{1-{{e}}}}\,\tan\frac{ {{E:5}} }{2} \quad\Longrightarrow\quad \nu = {{nu:.1f}}°$$

  Only a fraction ${{ft:2}}$ of the period has gone by, but the spacecraft is more than that fraction of the way around in angle, because it got the fast stretch near periapsis out of the way first.
```

## Time of flight, and the dwell near apoapsis

Mission planners mostly go in the easy direction, because the question they ask most often is how long it takes to get from one point of an orbit to another. For the [[time-of-flight]] from $\nu_1$ to $\nu_2$, turn each true anomaly into $E$ with the half-angle formula turned around, $\tan(E/2) = \sqrt{(1-e)/(1+e)}\,\tan(\nu/2)$, and each $E$ into $M$ with Kepler's equation. $M$ grows at the steady rate $n$, so the time between the two points is just the difference divided by $n$:

$$t_{12} = \frac{M_2 - M_1}{n}$$

If the path goes through periapsis on the way, $M$ starts again from zero there, so $M_2$ comes out smaller than $M_1$ and you have to add a whole period.

Try it on the transfer orbit from the example. The first 90° of true anomaly after perigee take 26 minutes. The next 90°, from there up to apogee, take 4 hours 50 minutes, more than eleven times as long for the same angle.

:::think
Why such a big difference? Use the conservation of $h$ to compare how fast the angle $\nu$ turns at periapsis and at apoapsis.

---

From the [two-body problem](lesson:two-body-problem), $h = r^2\dot\nu$ (it was written with $\theta$ there, but $\nu$ differs from $\theta$ only by a constant), and $h$ doesn't change. So $\dot\nu = h/r^2$, and the ratio of the turning rates at the two ends is

$$\frac{\dot\nu_p}{\dot\nu_a} = \frac{h/r_p^2}{h/r_a^2} = \left(\frac{r_a}{r_p}\right)^2$$

The angle turns as the inverse *square* of the distance. On the transfer orbit $r_a/r_p = 6.4$, so the satellite turns 41 times faster at perigee than at apogee. For a Molniya orbit $r_a/r_p = 6.7$, and the ratio is 45.
:::

Why a square and not just $1/r$? One factor of $r$ is the speed: angular momentum fixes $r v_\perp$, so far out the sideways part of the velocity is smaller, $v_\perp = h/r$. The other is geometry. That smaller speed is carrying the spacecraft around a bigger circle, where one degree of angle is a longer stretch of path, so the angle turns more slowly again by a second factor of $r$. The drawing marks the transfer orbit at sixteen equal steps of time, and the dots are strung far apart past perigee and crowd together around apogee.

::figure[A geostationary transfer orbit to scale, with the satellite's position marked every sixteenth of its 10.5-hour period. Eleven of the sixteen positions fall in the far half of the ellipse.]{src="figures/keplers-equation-equal-times.svg" alt="A geostationary transfer orbit drawn to scale around the Earth, with sixteen dots marking the satellite's position at equal intervals of time, about 39 minutes apart. Near perigee, close to the Earth, the dots are spread far apart; near apogee, on the far side, they crowd together. The minor axis divides the orbit into a near half and a far half, and eleven of the sixteen dots fall in the far half."}

The cleanest way to put a number on the dwell is to cut the ellipse in two along its *minor* axis, through the center, and ask how long the spacecraft spends in the far half.

:::think
What fraction of each period does the spacecraft spend in the far half? You know where the ends of the minor axis are on the auxiliary circle, so start there.

```formula
answer: 1/2 + e / pi
vars: [e]
catch:
  - answer: 1/2 - e / pi
    say: That's the near half, the one with the planet in it.
  - answer: 1/2
    say: That's the share of E. It's M that keeps time.
  - answer: 1/2 + 2 * e / pi
    say: Close. How much of M belongs to a whole orbit?
```

---

The ends of the minor axis are straight below the top of the auxiliary circle and straight above its bottom, at $E = 90°$ and $E = 270°$, or $\pi/2$ and $3\pi/2$ in radians. Put those into Kepler's equation. At $\pi/2$ the sine is 1, so $M = \pi/2 - e$, and at $3\pi/2$ the sine is $-1$, so $M = 3\pi/2 + e$. The far half therefore takes up $\pi + 2e$ of the $2\pi$ in a whole orbit, and the fraction of the period spent there is

$$\frac{\pi + 2e}{2\pi} = \frac12 + \frac{e}{\pi}$$

On a circle, $e = 0$, that's exactly a half, as it has to be.
:::

Eccentricity adds $e/\pi$ on top of the half, and that's where the Molniya's long hours over Russia come from.

:::rule[Dwell near apoapsis]
A spacecraft spends a fraction $\tfrac12 + e/\pi$ of every orbit in the half of the ellipse beyond the minor axis. For a Molniya orbit ($e = 0.74$) this is 74%, or 8.8 h of every 12. Highly elliptical orbits for coverage of high latitudes are designed around this. For the same reason a [rendezvous](lesson:rendezvous) or an [interplanetary transfer](lesson:interplanetary) is timed with Kepler's equation, not by angles.
:::

One loose end: everything here has been for ellipses. On a hyperbolic trajectory the same area argument goes through, with a hyperbola standing in for the circle and hyperbolic functions for the trigonometric ones. I won't derive it here. The result is $M_h = e\sinh F - F$, where $F$ plays the part of $E$ and $M_h$ is the clock, now $\sqrt{\mu/|a|^3}\,(t - t_p)$. It's Kepler's equation in a mirror with the signs swapped, and Newton's method solves it in just the same way.

```problem
id: time-to-anomaly
level: 2
cases:
  - {body: the Earth, mu: 398600, R: 6371}
  - {body: Mars, mu: 42830, R: 3390}
  - {body: the Moon, mu: 4903, R: 1737}
params:
  ka: {range: [1.4, 4], step: 0.1}
  e: {range: [0.1, 0.7], step: 0.05}
  nu: {range: [40, 170], step: 5}
derived:
  a: round(ka * R, -2)
  rp: a * (1 - e)
  n: sqrt(mu / a^3)
  k: sqrt((1 - e) / (1 + e))
  E: 2 * atan(k * tand(nu / 2))
  M: E - e * sin(E)
  half: nu / 2
  t: M / n
  tmin: t / 60
  T: 2 * pi / n
  pct: 100 * t / T
require: rp > R + 100
prompts:
  - |
    A spacecraft orbits {{body}} ($\mu = {{mu}}\,\text{km}^3/\text{s}^2$) on an orbit with $a = {{a}}\,\text{km}$ and $e = {{e}}$. How many minutes after periapsis does it reach a true anomaly of ${{nu}}°$?
  - |
    How long, in minutes, does a spacecraft take to travel from periapsis to $\nu = {{nu}}°$ on an orbit around {{body}} with $a = {{a}}\,\text{km}$ and $e = {{e}}$? ($\mu = {{mu}}\,\text{km}^3/\text{s}^2$.)
answer: tmin
unit: min
hints:
  - Go $\nu \to E \to M \to t$. Each step is a formula, and nothing needs iterating.
  - $\tan(E/2) = \sqrt{(1-e)/(1+e)}\,\tan(\nu/2)$. Keep $E$ in radians.
solution: |
  This direction needs no iteration, just three formulas one after another. First the eccentric anomaly, from the half-angle formula turned around:

  $$\tan\frac{E}{2} = \sqrt{\frac{1-e}{1+e}}\,\tan\frac{\nu}{2} = {{k:5}} \times \tan {{half}}° \quad\Longrightarrow\quad E = {{E:5}}\,\text{rad}$$

  Then Kepler's equation gives the mean anomaly directly: $M = E - e\sin E = {{E:5}} - {{e}}\sin({{E:5}}) \approx {{M:.4f}}\,\text{rad}$.

  The mean anomaly grows at the steady rate $n = \sqrt{ {{mu}}/{{a}}^3 } = {{n:e4}}\,\text{rad/s}$, so the time it took to get there is

  $$t = \frac{M}{n} = {{t:.0f}}\,\text{s} = {{tmin:3}}\,\text{min}$$

  That's ${{pct:3}}\%$ of the period, spent covering ${{nu}}°$ of the 360°.
```

```problem
id: time-to-the-next-photo
level: 2
params:
  a: {range: [6000, 11000], step: 200}
  e: {range: [0.3, 0.6], step: 0.05}
  nu1: {range: [200, 250], step: 5}
  nu2: {range: [30, 80], step: 5}
derived:
  mu: 42830
  rp: a * (1 - e)
  n: sqrt(mu / a^3)
  k: sqrt((1 - e) / (1 + e))
  h1: nu1 / 2
  h2: nu2 / 2
  t1: k * tand(h1)
  t2: k * tand(h2)
  E1: 2 * (pi + atan(t1))
  M1: E1 - e * sin(E1)
  E2: 2 * atan(t2)
  M2: E2 - e * sin(E2)
  dM: M2 + 2 * pi - M1
  tm: dM / n / 60
require: rp > 3650
prompt: |
  This one is half done, and you finish it.

  A spacecraft is orbiting Mars ($\mu = 42{,}830\,\text{km}^3/\text{s}^2$) with $a = {{a}}\,\text{km}$ and $e = {{e}}$. It has just reported that it's at a true anomaly of ${{nu1}}°$. Its camera has to be running the next time it reaches ${{nu2}}°$. How many minutes do the people on the ground have to get the commands up to it?

  **First,** the clock. The mean motion is $n = \sqrt{ {{mu}}/{{a}}^3 } = {{n:e4}}\,\text{rad/s}$.

  **Second,** where on that clock the spacecraft is now. The half-angle formula gives

  $$\tan\frac{E_1}{2} = \sqrt{\frac{1 - {{e}}}{1 + {{e}}}}\,\tan {{h1}}° \approx {{t1}}$$

  The true anomaly is past 180°, so $E_1$ is too, and $E_1/2$ is the angle between 90° and 180° with that tangent. So $E_1 = {{E1:5}}\,\text{rad}$, and Kepler's equation makes that $M_1 = E_1 - {{e}}\sin E_1 \approx {{M1:5}}\,\text{rad}$.

  **Third,** do the same for the place where the camera has to run, and think about what the spacecraft passes on the way there.
answer: tm
unit: min
hints:
  - At ${{nu2}}°$ the spacecraft is on its way out from periapsis, and $E_2$ comes straight out of the arctangent.
  - $M$ goes back to zero at periapsis. How much of it is left to run on this lap, and how much on the next?
solution: |
  At the camera's spot $\tan(E_2/2) = \sqrt{(1-e)/(1+e)}\,\tan {{h2}}° \approx {{t2}}$, so $E_2 = {{E2:5}}\,\text{rad}$ and $M_2 = E_2 - {{e}}\sin E_2 \approx {{M2:5}}\,\text{rad}$.

  That's less than $M_1$, because periapsis lies in between and $M$ starts again there. The spacecraft has to finish this lap, which takes $2\pi - M_1$ of the clock, and then run up $M_2$ of the next:

  $$2\pi - {{M1:5}} + {{M2:5}} \approx {{dM:4}}\,\text{rad}$$

  Divide by the rate of the clock and turn the seconds into minutes:

  $$t = \frac{ {{dM:4}} }{ {{n:e4}} \times 60 } \approx {{tm:3}}\,\text{min}$$
```

```problem
id: transfer-time-between
level: 2
params:
  e: {range: [0.3, 0.75], step: 0.05}
  zp: {range: [200, 800], step: 50}
  nu1: {range: [20, 80], step: 5}
  dnu: {range: [40, 100], step: 5}
derived:
  mu: 398600
  rp: 6371 + zp
  a: rp / (1 - e)
  n: sqrt(mu / a^3)
  k: sqrt((1 - e) / (1 + e))
  nu2: nu1 + dnu
  E1: 2 * atan(k * tand(nu1 / 2))
  E2: 2 * atan(k * tand(nu2 / 2))
  M1: E1 - e * sin(E1)
  M2: E2 - e * sin(E2)
  tof: (M2 - M1) / n / 60
  tofs: tof * 60
require: nu2 < 178
prompt: |
  A satellite's orbit has a perigee radius of ${{rp}}\,\text{km}$ and an eccentricity of ${{e}}$. How many minutes does it take to travel from true anomaly ${{nu1}}°$ to ${{nu2}}°$? ($\mu = 398{,}600\,\text{km}^3/\text{s}^2$.)
answer: tof
unit: min
hints:
  - Find $a = r_p/(1-e)$, and from it the mean motion.
  - Turn both true anomalies into mean anomalies. The time is their difference divided by $n$.
solution: |
  First the size of the orbit and how fast its clock runs: $a = r_p/(1-e) = {{a:.0f}}\,\text{km}$, so $n = \sqrt{\mu/a^3} = {{n:e4}}\,\text{rad/s}$.

  Now take each end of the trip through $\nu \to E \to M$, using $\tan(E/2) = {{k:5}}\tan(\nu/2)$:

  | | $\nu$ | $E$ (rad) | $M = E - e\sin E$ (rad) |
  |:--:|:--:|:--:|:--:|
  | start | ${{nu1}}°$ | ${{E1:5}}$ | ${{M1:.4f}}$ |
  | end | ${{nu2}}°$ | ${{E2:5}}$ | ${{M2:.4f}}$ |

  $M$ grows steadily at the rate $n$, so the time between the two points is the difference in $M$ divided by $n$:

  $$t = \frac{M_2 - M_1}{n} = \frac{ {{M2:.4f}} - {{M1:.4f}} }{ {{n:e4}} } \approx {{tofs:.0f}}\,\text{s} = {{tof:3}}\,\text{min}$$
```

```problem
id: dwell-fraction
type: expression
level: 3
vars: {e: [0.05, 0.95]}
prompt: |
  Cut an elliptical orbit of eccentricity $e$ along its minor axis, through the center of the ellipse. Using Kepler's equation, write the fraction of each period that the spacecraft spends in the half **farther** from the central body.
answer: 1/2 + e/pi
answerTex: \tfrac12 + e/\pi
symbols: {e: e}
catch:
  - {answer: 1/2 - e/pi, say: "That's the half with the planet in it."}
hints:
  - The minor axis meets the ellipse where $E = 90°$ and $E = 270°$.
  - Work out $M = E - e\sin E$ at both points, and divide the difference by $2\pi$.
solution: |
  The ends of the minor axis are straight below the top of the auxiliary circle and straight above its bottom, at $E = \pi/2$ and $E = 3\pi/2$. There $\sin E$ is $+1$ and $-1$, so Kepler's equation gives

  $$M_1 = \frac{\pi}{2} - e, \qquad M_2 = \frac{3\pi}{2} + e$$

  The far half takes up $\Delta M = \pi + 2e$ of the $2\pi$ in a period, so the fraction is

  $$\frac{\pi + 2e}{2\pi} = \frac12 + \frac{e}{\pi}$$

  At $e = 0$ that's one half, as it must be, and at $e = 0.74$ (a Molniya orbit) it's 74%.
```

```problem
id: why-linger
type: self
level: 2
prompt: |
  A friend notices that a satellite on a highly eccentric orbit takes ten times as long to cover the 90° of true anomaly before apoapsis as the 90° after periapsis. Explain why in a few sentences, using the conservation laws rather than Kepler's equation.
rubric:
  - The angular momentum $h = r^2\dot\nu$ is constant, so the angular rate falls as $1/r^2$
  - Near apoapsis $r$ is several times larger than near periapsis, so the angle advances many times more slowly ($(r_a/r_p)^2$ at the extremes)
  - Energy conservation gives the same conclusion for the speed, since far out the spacecraft has exchanged kinetic energy for potential energy, so it is slow as well as distant
solution: |
  Gravity pulls straight toward the planet, so it exerts no torque about it, and the angular momentum $h = r^2\dot\nu$ stays the same all the way around. That means the true anomaly advances at the rate $\dot\nu = h/r^2$, and far from the planet, where $r$ is large, the angle turns slowly. Between the two ends of the orbit the turning rates differ by $(r_a/r_p)^2$, which is 20 to 50 for typical orbits of high eccentricity.

  Energy tells the same story about the speed. Climbing out of the gravity well trades kinetic energy for potential energy, so near apoapsis the spacecraft is both far away and slow. Each degree of angle out there is a long arc covered at low speed, and that's the long dwell that Molniya and Tundra orbits use to cover high latitudes.
```

```problem
id: swing-east-and-west
level: 3
cases:
  - {sg: 1, verdict: "That's too much, so the orbit has to be made rounder"}
  - {sg: -1, verdict: "That's inside the limit, so the orbit can stay as it is"}
params:
  D: {range: [16, 76], step: 2}
  w: {choice: [0.08, 0.09, 0.1]}
  d: {range: [0.03, 0.06], step: 0.01}
derived:
  a: 42164
  e: D / (2 * a)
  sw: deg(2 * e)
  room: w - d
  Dmax: a * rad(room)
  cut: max(0, D - Dmax)
  over: sg * (D - Dmax)
require: [over > 4, room > 0.015]
prompt: |
  A geostationary satellite goes around once while the Earth turns once, so it ought to stand still in the sky. But its orbit is never a perfect circle. The Earth turns steadily, just as the satellite's mean anomaly $M$ does, while the satellite itself goes around with its true anomaly $\nu$. So seen from the ground it swings east and west by $\nu - M$, once a day, and the operator has to keep that swing small. The eccentricity is only a few parts in ten thousand, so first order in $e$ is plenty.
steps:
  - ask: |
      Start with how far $\nu$ is ahead of $E$. In $\cos\nu = (\cos E - e)/(1 - e\cos E)$, write $\nu = E + \delta$ with $\delta$ small, keep only the terms of first order in $e$ and $\delta$, and find $\delta$.
    lhs: \delta
    answer: e * sin(E)
    vars: {e: [0.0001, 0.001], E: [0.3, 2.8]}
    catch:
      - {answer: -e * sin(E), say: "Check the sign. On the way out from perigee the true anomaly runs ahead."}
      - {answer: e * sin(E)^2, say: "That's how much the cosine has changed. What does the angle do to the cosine?"}
    hints:
      - On the left, $\cos(E + \delta) \approx \cos E - \delta\sin E$.
      - On the right, $1/(1 - e\cos E) \approx 1 + e\cos E$. Multiply out and drop $e^2$.
    solution: |
      The left side is $\cos E - \delta\sin E$. On the right, $(\cos E - e)(1 + e\cos E) \approx \cos E - e + e\cos^2 E = \cos E - e\sin^2 E$. Compare the two:

      $$\delta\sin E = e\sin^2 E \qquad\Longrightarrow\qquad \delta = e\sin E$$
  - ask: |
      $E$ itself runs ahead of $M$, and Kepler's equation says by how much. So what is the **largest** angle, in radians, by which $\nu$ gets ahead of $M$ during a day?
    lhs: (\nu - M)_{\max}
    answer: 2 * e
    vars: {e: [0.0001, 0.001]}
    catch:
      - {answer: e, say: "That's one of the two leads. There's E ahead of M as well as the true anomaly ahead of E."}
      - {answer: 4 * e, say: "That's the whole swing from one end to the other. How far is it to either side?"}
    solution: |
      Kepler's equation is $E - M = e\sin E$, the same amount again. So $\nu - M \approx 2e\sin E$, which is largest when the sine is 1:

      $$(\nu - M)_{\max} \approx 2e$$

      Six hours after perigee the satellite is farthest to the east, and six hours before it, farthest to the west.
  - ask: |
      Tracking finds that the satellite is ${{D}}\,\text{km}$ farther from the Earth at apogee than at perigee. The orbit's semi-major axis is $42{,}164\,\text{km}$. How many **degrees** does it swing to either side?
    answer: sw
    unit: °
    hints:
      - The two ends of the orbit are at $a(1+e)$ and $a(1-e)$, so they differ by $2ae$.
    solution: |
      The two ends differ by $r_a - r_p = 2ae$, so $2e = {{D}}/42{,}164$. That's already the swing in radians:

      $$\frac{ {{D}} }{42{,}164} \times \frac{180°}{\pi} \approx {{sw:3}}°$$
  - ask: |
      The satellite may not stray more than ${{w}}°$ to either side of its assigned place, or it gets in its neighbor's way. The center of its swing isn't steady either, and can be off by up to ${{d}}°$ at the wrong moment. By how many kilometers must the difference between apogee and perigee be cut? Answer 0 if it can stay as it is.
    answer: cut
    unit: km
    abs: 1
    hints:
      - The two errors can point the same way, so take the drift off the limit first.
    solution: |
      On a bad day the drift and the swing add, so the swing may only have ${{w}} - {{d}} = {{room:.2f}}°$. Turn the last answer around to find the difference between the ends that goes with it:

      $$42{,}164 \times {{room:.2f}}° \times \frac{\pi}{180°} \approx {{Dmax:3}}\,\text{km}$$

      The satellite has ${{D}}\,\text{km}$. {{verdict}}, and the cut needed is ${{cut:.1f}}\,\text{km}$. An orbit 84,000 km across has to be round to within a few tens of kilometers.
```

```problem
id: outside-the-belts
level: 3
params:
  rp: {range: [14000, 24000], step: 1000}
  ra: {range: [120000, 160000], step: 5000}
  rb: {range: [50000, 66000], step: 2000}
  P: {choice: [70, 72, 75]}
derived:
  mu: 398600
  a: (rp + ra) / 2
  e: (ra - rp) / (ra + rp)
  T: 2 * pi * sqrt(a^3 / mu) / 3600
  c: (1 - rb / a) / e
  E: acos(c)
  M: E - e * sin(E)
  f: 1 - M / pi
  on: f * T
  Mb: pi * (1 - P / 100)
  F0: Mb + e * sin(Mb)
  F1: F0 - (F0 - e * sin(F0) - Mb) / (1 - e * cos(F0))
  F2: F1 - (F1 - e * sin(F1) - Mb) / (1 - e * cos(F1))
  F3: F2 - (F2 - e * sin(F2) - Mb) / (1 - e * cos(F2))
  F4: F3 - (F3 - e * sin(F3) - Mb) / (1 - e * cos(F3))
  F: F4 - (F4 - e * sin(F4) - Mb) / (1 - e * cos(F4))
  rmax: a * (1 - e * cos(F))
  pc: 100 * f
require: [f > P / 100 + 0.03, abs(F - e * sin(F) - Mb) < 1e-8]
prompt: |
  An X-ray telescope is put on a long ellipse around the Earth so that it spends most of its time outside the radiation belts. The charged particles in the belts ruin its images, so its detectors are switched off whenever it's inside a certain distance from the Earth's center.
steps:
  - ask: |
      The telescope crosses the edge of the belts on its way out when its eccentric anomaly is $E_b$. What fraction of each period are the detectors on?
    answer: 1 - (E - e * sin(E)) / pi
    vars: {E: [0.5, 2], e: [0.6, 0.85]}
    symbols: {E: E_b}
    catch:
      - {answer: (E - e * sin(E)) / pi, say: "That's the time spent inside the belts."}
      - {answer: 1 - (E - e * sin(E)) / (2 * pi), say: "It has to come back in through the belts as well as go out through them."}
      - {answer: 1 - E / pi, say: "E doesn't grow steadily with time. Which angle does?"}
    hints:
      - The orbit is the same on both sides of its long axis, so the time from perigee out to the edge is half the time spent inside.
    solution: |
      From perigee out to the edge the mean anomaly goes from 0 to $E_b - e\sin E_b$, and the way back in takes just as long. So the belts take up $2(E_b - e\sin E_b)$ of the $2\pi$ in a period, and the rest is for observing:

      $$1 - \frac{E_b - e\sin E_b}{\pi}$$
  - ask: |
      The orbit runs from ${{rp}}\,\text{km}$ to ${{ra}}\,\text{km}$, and the detectors are off inside ${{rb}}\,\text{km}$, all measured from the Earth's center. How many hours in a row can the telescope observe on each orbit? ($\mu = 398{,}600\,\text{km}^3/\text{s}^2$)
    answer: on
    unit: h
    hints:
      - You need $E_b$. At the edge of the belts you know the distance, and $r = a(1 - e\cos E)$.
    solution: |
      The orbit has $a = {{a}}\,\text{km}$ and $e = {{e:.4f}}$, so its period is $2\pi\sqrt{a^3/\mu} = {{T:4}}\,\text{h}$. At the edge of the belts, $r = a(1 - e\cos E)$ gives

      $$\cos E_b = \frac{1 - {{rb}}/{{a}}}{ {{e:.4f}} } \approx {{c:.4f}} \quad\Longrightarrow\quad E_b = {{E:.4f}}\,\text{rad}$$

      Kepler's equation makes that $M_b = E_b - e\sin E_b = {{M:.4f}}\,\text{rad}$, so the fraction is $1 - M_b/\pi = {{f:.4f}}$, and

      $$ {{f:.4f}} \times {{T:4}} \approx {{on:3}}\,\text{h}$$
  - ask: |
      The astronomers have been promised that the detectors will be on at least ${{P}}\%$ of the time. After a big solar storm the belts swell. How far from the Earth's center can their edge move before the promise is broken?
    answer: rmax
    unit: km
    tolerance: 0.015
    hints:
      - Run your formula backward. The promise fixes the mean anomaly at the edge.
      - Getting from that mean anomaly to $E_b$ takes Newton's method.
    solution: |
      Now the fraction is given and the edge is wanted, so everything runs backward. The detectors must be on for ${{P}}\%$ of the time, so the mean anomaly at the edge is

      $$M_b = \pi\left(1 - \frac{ {{P}} }{100}\right) = {{Mb:.4f}}\,\text{rad}$$

      Going from $M$ to $E$ needs Newton's method. From $E_0 = M_b + e\sin M_b = {{F0:.4f}}$ it settles at $E_b = {{F:.4f}}\,\text{rad}$, and that's a distance of

      $$r = a\,(1 - e\cos E_b) \approx {{rmax:3}}\,\text{km}$$

      Today the detectors are on ${{pc:3}}\%$ of the time, with the edge at ${{rb}}\,\text{km}$.
```

```problem
id: minutes-to-the-burn
level: 3
params:
  zp: {range: [200, 600], step: 50}
  za: {range: [33000, 45000], step: 500}
  Et: {range: [1.1, 2.2], step: 0.05}
  F: {choice: [400, 420, 450, 490]}
derived:
  mu: 398600
  rp: 6371 + zp
  at: (rp + 6371 + za) / 2
  et: 1 - rp / at
  r: round(at * (1 - et * cos(Et)))
  v: round(sqrt(mu * (2 / r - 1 / at)), 4)
  a: 1 / (2 / r - v^2 / mu)
  e: 1 - rp / a
  c: (1 - r / a) / e
  E: acos(c)
  M: E - e * sin(E)
  n: sqrt(mu / a^3)
  left: pi - M
  t: left / n / 60
prompt: |
  An upper stage has let go of a satellite on a long climb that was meant to top out near geostationary height, and contact was lost right afterward, so nobody knows how high it will really go. Now a tracking station has found it. It's ${{r}}\,\text{km}$ from the Earth's center, moving at ${{v}}\,\text{km/s}$, and still going up. The stage reported its perigee altitude before it went quiet, ${{zp}}\,\text{km}$, and that's all it reported.

  The satellite's own engine, of ${{F}}\,\text{N}$, has to be lit at apogee. How many minutes are there to get ready? Take $\mu = 398{,}600\,\text{km}^3/\text{s}^2$ and $R = 6{,}371\,\text{km}$.
answer: t
unit: min
tolerance: 0.02
hints:
  - You don't know the orbit yet. What does a speed at a known distance tell you about it?
  - The [vis-viva equation](lesson:vis-viva) gives $a$, and the perigee then gives $e$.
  - With $a$ and $e$ known, the distance fixes $E$, and $E$ fixes the clock.
solution: |
  We want the time left to apogee, so we need the clock, and for that the shape and size of the orbit, which nobody has told us. But a speed at a known distance gives the size. Turn [vis-viva](lesson:vis-viva), $v^2 = \mu(2/r - 1/a)$, around:

  $$\frac1a = \frac{2}{ {{r}} } - \frac{ {{v}}^2}{398{,}600} \qquad\Longrightarrow\qquad a = {{a:int}}\,\text{km}$$

  The perigee is at $r_p = 6{,}371 + {{zp}} = {{rp}}\,\text{km}$, and $r_p = a(1 - e)$, so $e = {{e:.4f}}$.

  Now find the satellite on that orbit. From $r = a(1 - e\cos E)$,

  $$\cos E = \frac{1 - r/a}{e} = {{c:.4f}} \quad\Longrightarrow\quad E = {{E:.4f}}\,\text{rad}$$

  taking the root below $\pi$ because it's still climbing. Kepler's equation gives $M = E - e\sin E = {{M:.4f}}$. Apogee is at $M = \pi$, so there's ${{left:.4f}}\,\text{rad}$ of the clock to run, at $n = \sqrt{\mu/a^3} = {{n:e4}}\,\text{rad/s}$:

  $$t = \frac{ {{left:.4f}} }{ {{n:e4}} \times 60 } \approx {{t:3}}\,\text{min}$$

  The thrust wasn't needed. It says how long the burn will take, and nothing about when the satellite gets to apogee.
```

```problem
id: how-many-in-the-ring
level: 3
cases:
  - {T: 11.97, e0: 0.68, N0: 2, tight: 0}
  - {T: 23.93, e0: 0.27, N0: 4, tight: 1}
  - {T: 11.97, e0: 0.68, N0: 3, tight: 0}
  - {T: 11.97, e0: 0.68, N0: 3, tight: 1}
  - {T: 11.97, e0: 0.68, N0: 4, tight: 1}
  - {T: 23.93, e0: 0.27, N0: 3, tight: 1}
params:
  de: {range: [0, 0.06], step: 0.01}
  mins: {range: [30, 60], step: 5}
  u: {range: [0.35, 0.65], step: 0.05}
derived:
  e: e0 + de
  ho: mins / 60
  lo: T / N0 + ho
  hi: T / (N0 - 1)
  want: if(tight > 0, hi + u * ho, lo + u * (hi - lo))
  M0: pi * (1 - want / T)
  E0: M0 + e * sin(M0)
  E1: E0 - (E0 - e * sin(E0) - M0) / (1 - e * cos(E0))
  E2: E1 - (E1 - e * sin(E1) - M0) / (1 - e * cos(E1))
  E3: E2 - (E2 - e * sin(E2) - M0) / (1 - e * cos(E2))
  k: sqrt((1 - e) / (1 + e))
  nu: round(2 * atand(tan(E3 / 2) / k))
  nuo: 360 - nu
  hnu: nu / 2
  E: 2 * atan(k * tand(hnu))
  M: E - e * sin(E)
  f: 1 - M / pi
  vis: f * T
  use: vis - ho
  x: T / use
  N: ceil(x)
  frac: x - floor(x)
require: [N == N0, frac > 0.05, frac < 0.96, nu < 170]
prompt: |
  A radio service for the far north will use several satellites on identical long ellipses, one behind the other, equally spaced in time. Each orbit has a period of ${{T}}\,\text{h}$ and an eccentricity of ${{e}}$, with the apogee over the north.

  The ground antennas can work with a satellite while its true anomaly is between ${{nu}}°$ and ${{nuo}}°$. Before one satellite is lost, the next one has to have been in view for ${{mins}}$ minutes, so that every antenna has time to swing over and lock on. What's the smallest number of satellites that keeps the service going around the clock?
answer: N
abs: 0.1
hints:
  - How long is one satellite in view on each orbit? The true anomaly doesn't keep time.
  - With $N$ satellites, a new one comes into view every $T/N$ hours.
solution: |
  What matters is how long each satellite can be used, and we're given angles. So turn the angle where it comes into view into a time:

  $$\tan\frac{E}{2} = \sqrt{\frac{1 - {{e}}}{1 + {{e}}}}\,\tan {{hnu}}° \quad\Longrightarrow\quad E = {{E:.4f}}\,\text{rad}, \qquad M = E - e\sin E = {{M:.4f}}\,\text{rad}$$

  The view is the same on both sides of apogee, so it lasts for $1 - M/\pi = {{f:.4f}}$ of the period, which is ${{vis:4}}\,\text{h}$.

  With $N$ satellites, one comes into view every $T/N$ hours. Each has to last until the next one arrives and then ${{mins}}$ minutes more, so $T/N$ can't be more than ${{vis:4}}\,\text{h}$ less ${{mins}}$ minutes, or ${{use:4}}\,\text{h}$:

  $$N \ge \frac{ {{T}} }{ {{use:4}} } \approx {{x:3}}$$

  So it takes ${{N}}$. The angles alone would have misled you, because they say how much of a turn the satellite is in view for and nothing about how slowly it makes that part of the turn.
```

```problem
id: quarter-past-perigee
type: self
level: 2
prompt: |
  A Molniya satellite, with $e = 0.74$ and a period of 12 hours, passed perigee at noon. A colleague who is setting up the ground antenna writes: "By three o'clock it will have done a quarter of its orbit, so it will be at a true anomaly of 90°, and that's where I'll point. It gets to apogee at six, and the far half of the orbit takes the six hours from three to nine."

  Write back. Say what's right, what's wrong and what your colleague has mixed up, and give the numbers they need: where the satellite is at three, when it really was at 90°, and how long the far half lasts.
rubric:
  - A quarter of the period is a mean anomaly of 90°, which is a time written as an angle and doesn't point at the satellite; apogee at six is right, by symmetry
  - At three o'clock the true anomaly is about 157° (from $E \approx 125°$, by Newton's method)
  - The satellite passed 90° of true anomaly at about 12:27
  - The far half, beyond the minor axis, takes $\tfrac12 + e/\pi$ of the period, about 8.8 hours, from about 1:35 to 10:25
solution: |
  You're right about apogee, since both halves of the orbit take the same time. But a quarter of the period gives you the *mean* anomaly, $M = 90°$. That's the time since perigee written as an angle, and the satellite isn't there. It has come through perigee fast and is well ahead.

  To find where it is, solve $M = E - e\sin E$ with $M = 1.5708$ and $e = 0.74$. Newton's method settles at $E = 2.178\,\text{rad}$, about 125°, and then

  $$\tan\frac{\nu}{2} = \sqrt{\frac{1.74}{0.26}}\,\tan\frac{2.178}{2} \quad\Longrightarrow\quad \nu \approx 157°$$

  So at three o'clock point to 157°. It went through 90° long before. There $\tan(E/2) = \sqrt{0.26/1.74}$, so $E = 0.738$ and $M = 0.240\,\text{rad}$, which is 27 minutes after noon.

  The far half begins at the end of the minor axis, where $E = 90°$ and $M = \pi/2 - 0.74 = 0.831\,\text{rad}$, or 1 hour 35 minutes after perigee. It ends as long before the next perigee, at about 10:25. That's 8.8 hours, or $\tfrac12 + 0.74/\pi = 74\%$ of the period, and that long stay is why the orbit is used.
```

:::recap
- By the law of equal areas, elapsed time is proportional to swept area. With the auxiliary circle that area is $\tfrac12 ab(E - e\sin E)$, which gives Kepler's equation $M = E - e\sin E$.
- $M = n(t - t_p)$, with $n = \sqrt{\mu/a^3}$, is elapsed time written as an angle. $E$ is the angle at the center to the point on the circle straight above or below the spacecraft. $\tan(\nu/2) = \sqrt{(1+e)/(1-e)}\,\tan(E/2)$ and $r = a(1 - e\cos E)$.
- Position to time is a direct calculation. Time to position needs Newton's method, $E_{k+1} = E_k - (E_k - e\sin E_k - M)/(1 - e\cos E_k)$, starting from $E_0 = M + e\sin M$. The number of correct digits roughly doubles at every step. All angles are in radians.
- The time of flight between two points is $(M_2 - M_1)/n$.
- A spacecraft spends most of its time far out: $\dot\nu \propto 1/r^2$, and the far half of the ellipse takes $\tfrac12 + e/\pi$ of the period.
:::
