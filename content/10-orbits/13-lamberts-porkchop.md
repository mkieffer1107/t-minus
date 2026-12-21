---
id: lamberts-porkchop
title: Lambert's Problem and Porkchop Plots
summary: Finding the orbit that joins a given departure point to a given arrival point in a given time, and using it to map the cost of every pair of launch and arrival dates.
tier: deep
minutes: 37
prereqs:
  - interplanetary
  - numerical-integration
exercises:
  - interplanetary
  - keplers-equation
objectives:
  - State Lambert's problem and explain why trajectory design rests on it
  - Use the chord, the minimum-energy ellipse and the parabolic limit to bound a transfer
  - Outline a numerical solution
  - Read a porkchop plot of C3 against departure and arrival dates, and choose a launch period from it
  - Distinguish Type I and Type II transfers
terms:
  - lamberts-problem
  - porkchop-plot
  - type-i-transfer
  - launch-period
notes: "Widget: porkchop-plot (built in orbits-3): Earth→Mars computed live on a 64×64 grid with the Lambert
  solver in _orbitsb-lambert.ts (tested against Curtis example 5.2 and the Hohmann limit). Circular coplanar
  by default, real JPL mean elements on a toggle. Math at outline level, universal-variable algorithm in a
  :::derivation."
---

NASA's Perseverance rover left the Earth on 30 July 2020 and landed on Mars on 18 February 2021. That's 203 days. A Hohmann transfer, the half-ellipse we worked out in [the last lesson](lesson:interplanetary), takes 259, so whatever Perseverance flew, it wasn't that. In fact no mission flies the textbook Hohmann transfer. The planets' orbits aren't circles and don't lie in one plane, and the launch date is set by a rocket that may well leave a week late.

So what does a mission designer actually use? What they want is a function you can hand two dates, a departure date and an arrival date, and get back the orbit that joins the Earth on the first day to Mars on the second, along with what it costs. Evaluate that function on every pair of dates, color in the answers, and you get one of the most recognizable pictures in spaceflight, the porkchop plot. Most of this lesson is about the function inside it.

## Lambert's problem

Here's the question in its bare form. On the departure date the Earth is at a known position $\mathbf r_1$, and on the arrival date Mars is at a known position $\mathbf r_2$. The time between the two dates, $\Delta t$, is our choice. [[lamberts-problem]] asks which orbit around the Sun passes through $\mathbf r_1$ and then through $\mathbf r_2$ exactly $\Delta t$ later.

Notice that this is a different kind of question from every one we've asked so far in this part. Up to now we've always been handed the position and the velocity at one moment and asked where the spacecraft will be later. That's an *initial-value* problem, and you just run the motion forward. Lambert's problem is a *boundary-value* problem: we're given two positions, at two times, and the thing we don't know is the velocity at the start that gets us from one to the other. Once we have that velocity, $\mathbf v_1$, we're back on familiar ground. Subtract the Earth's own velocity to get the excess velocity the spacecraft must leave with,

$$\mathbf v_\infty = \mathbf v_1 - \mathbf v_\text{Earth}$$

and the [departure burn](lesson:interplanetary) follows exactly as it did for the Hohmann transfer.

:::think
Put the Sun at a focus and mark two points, $\mathbf r_1$ and $\mathbf r_2$. How many conics with the Sun at a focus pass through both of them: one, a few, or infinitely many? And if it's more than one, what extra piece of information would pick one out?

---

Infinitely many. Two points and a focus leave one thing free, so you can draw a nearly circular arc through both points, or a long thin ellipse, or a parabola, or a hyperbola. A fast trip needs a flat, energetic orbit that heads more or less straight across, and a slow one uses a more curved orbit that swings out wide of the straight line. The time of flight is the extra condition that picks out one member of the family.
:::

You can count to check that. A conic with the Sun at a focus, in a given plane, needs three numbers to pin it down: its size, its eccentricity and the direction its periapsis points. Making it pass through two given points is two conditions, which leaves one number free, and that's the one-parameter family drawn in the figure (five members of it, anyway). The time of flight is the third condition, and it settles the last number.

::figure[Five of the infinitely many conics, all with the Sun at a focus, that pass through the same two points. Flatter orbits make the trip faster; the minimum-energy ellipse is the one whose empty focus lies on the chord.]{src="figures/lamberts-porkchop-family.svg" alt="The geometry of Lambert's problem. The Sun sits at the focus of every candidate orbit. The departure point is at distance r1 and the arrival point at distance r2, separated by the transfer angle delta-theta, and the straight chord between them has length c. Many conics pass through both points: a slow, strongly curved ellipse; the minimum-energy ellipse, whose second, empty focus lies on the chord; a faster, flatter ellipse; the parabola; and a hyperbola. The time of flight decides which one the spacecraft flies."}

Now, you'd expect the time of flight to depend on everything about the orbit: its size, its shape, how it's turned. In 1761 Johann Lambert found that it doesn't. It depends only on the semi-major axis $a$, on the sum of the two radii $r_1 + r_2$, and on the chord $c = |\mathbf r_2 - \mathbf r_1|$, the straight-line distance between the two points. The eccentricity and the orientation don't enter at all. I can't give you a quick reason for it, and the proof is beyond this course, but look at how odd the result is. The Sun and the two points make a triangle with three sides, $r_1$, $r_2$ and $c$, and the time cares about only two combinations of them. So two quantities are all we need to describe the geometry. The chord comes from the law of cosines, and the second quantity is half the perimeter of the triangle:

$$\begin{aligned} c &= \sqrt{r_1^2 + r_2^2 - 2r_1 r_2\cos\Delta\theta} \\ s &= \frac{r_1 + r_2 + c}{2} \end{aligned}$$

Here $\Delta\theta$ is the transfer angle, how far around the Sun the spacecraft goes between the two points, and $s$ is called the semi-perimeter.

## Two landmarks in the family

We can't yet say which orbit goes with which time. But two members of the family are special, and once we know where they sit we can bracket the answer before doing any hard work.

The first is **the minimum-energy ellipse**. It has semi-major axis $a_m = s/2$, its empty focus lies on the chord, and no elliptic transfer between the two points has lower energy. Why should that be? It falls straight out of the definition of an ellipse, as the curve on which the distances to the two foci add up to $2a$. The Sun is one focus. Call the distances from our two points to the other, empty focus $d_1$ and $d_2$. Then for the first point the two distances add to $2a$, and the same for the second:

$$r_1 + d_1 = 2a, \qquad r_2 + d_2 = 2a$$

Add these two and you get

$$4a = r_1 + r_2 + d_1 + d_2$$

Now, $r_1$ and $r_2$ are fixed, so to make $a$ small we want $d_1 + d_2$ small. That's the length of a path that goes from the first point to the empty focus and on to the second point, and by the triangle inequality it can't be shorter than the straight line between the two points, the chord $c$. It equals $c$ only when the empty focus sits right on the chord. So the smallest $a$ we can have, and with it the lowest energy (the [[specific-orbital-energy|orbital energy]] per kilogram is $-\mu/2a$, which goes down as $a$ goes down), is

$$a_m = \frac{r_1 + r_2 + c}{4} = \frac{s}{2}$$

The second landmark is **the parabola**, the boundary between the elliptic transfers and the hyperbolic ones. Euler found its time of flight:

$$t_p = \frac{(r_1 + r_2 + c)^{3/2} \mp (r_1 + r_2 - c)^{3/2}}{6\sqrt{\mu}}$$

with the minus sign when $\Delta\theta < 180°$. Ask for a time shorter than $t_p$ and the only orbit that does it is a hyperbola around the Sun. Euler got this by integrating [[keplers-second-law|Kepler's second law]] along the parabola, which we won't do here, but two checks are within reach. The units first: a length to the power $\tfrac32$ divided by $\sqrt\mu$ is a time, just as in [[keplers-third-law|Kepler's third law]], $T = 2\pi\sqrt{a^3/\mu}$. And if the two points coincide, $c = 0$, the two terms in the numerator are equal, they cancel, and the time is zero, which is what it has to be.

Now try $\Delta\theta = 180°$, the two points on opposite sides of the Sun. The cosine is $-1$, so the chord is $c = \sqrt{r_1^2 + r_2^2 + 2r_1r_2} = r_1 + r_2$, and

$$a_m = \frac{r_1 + r_2 + (r_1 + r_2)}{4} = \frac{r_1 + r_2}{2}$$

That's the semi-major axis of the Hohmann ellipse. So the minimum-energy transfer for a half-turn *is* the Hohmann transfer, and the Hohmann transfer we've been using is just the special case of Lambert's problem in which the spacecraft goes halfway around.

```problem
id: minimum-energy-a
level: 1
quick: true
params:
  r2: {range: [1.3, 1.6], step: 0.05}
  dth: {range: [100, 170], step: 5}
derived:
  r1: 1
  c: sqrt(r1^2 + r2^2 - 2 * r1 * r2 * cosd(dth))
  s: (r1 + r2 + c) / 2
  am: s / 2
prompts:
  - |
    A transfer starts at $r_1 = 1\,\text{AU}$ and ends at $r_2 = {{r2}}\,\text{AU}$, sweeping ${{dth}}°$ around the Sun. What is the semi-major axis of the minimum-energy transfer ellipse, in AU?
  - |
    Two points lie ${{dth}}°$ apart around the Sun, at distances of $1\,\text{AU}$ and ${{r2}}\,\text{AU}$. Find the semi-major axis, in AU, of the lowest-energy ellipse that joins them.
answer: am
unit: AU
hints:
  - Get the chord, the straight-line distance between the two points, from the law of cosines.
  - $a_m = s/2$, where $s$ is half the perimeter of the triangle made by the Sun, the start and the end.
solution: |
  First the chord, from the law of cosines with $r_1 = 1$:

  $c = \sqrt{1 + {{r2}}^2 - 2 \times {{r2}}\cos {{dth}}°} = {{c:4}}\,\text{AU}$.

  Then half the perimeter of the triangle: $s = (1 + {{r2}} + {{c:4}})/2 = {{s:4}}\,\text{AU}$. The minimum-energy ellipse has half of that as its semi-major axis,

  $$a_m = \frac{s}{2} = {{am:4}}\,\text{AU}$$
```

```problem
id: minimum-energy-expression
type: expression
level: 2
vars: {r1: [0.5, 2], r2: [0.5, 6], c: [0.1, 4]}
prompt: |
  Write the semi-major axis of the minimum-energy transfer ellipse in terms of the two radii `r1`, `r2` and the chord `c`.
answer: (r1 + r2 + c) / 4
answerTex: a_m = \frac{r_1 + r_2 + c}{4}
solution: |
  The semi-perimeter of the triangle is $s = (r_1 + r_2 + c)/2$, and $a_m = s/2$, so

  $$a_m = \frac{r_1 + r_2 + c}{4}$$

  Here's why. For any ellipse through both points, $r_1 + d_1 = 2a$ and $r_2 + d_2 = 2a$, where $d_1$ and $d_2$ are the distances to the empty focus. Add them and $4a = r_1 + r_2 + d_1 + d_2$. By the triangle inequality $d_1 + d_2 \ge c$, so $4a \ge r_1 + r_2 + c$, with equality when the empty focus lies on the chord.
```

```problem
id: parabolic-limit
level: 3
params:
  r2: {range: [1.3, 1.6], step: 0.05}
  dth: {range: [90, 170], step: 10}
derived:
  r1: 1
  c: sqrt(r1^2 + r2^2 - 2 * r1 * r2 * cosd(dth))
  AUkm: 1.496e8
  tp: ((r1 + r2 + c)^1.5 - (r1 + r2 - c)^1.5) * AUkm^1.5 / (6 * sqrt(1.327e11)) / 86400
prompt: |
  A transfer from $r_1 = 1\,\text{AU}$ to $r_2 = {{r2}}\,\text{AU}$ sweeps ${{dth}}°$ around the Sun. Below what time of flight, in days, must the transfer orbit be hyperbolic? Use $\mu_\odot = 1.327\times10^{11}\,\text{km}^3/\text{s}^2$ and $1\,\text{AU} = 1.496\times10^8\,\text{km}$.
answer: tp
unit: days
hints:
  - The boundary between elliptic and hyperbolic transfers is the parabola, and Euler's equation gives its time of flight.
  - Work in AU and convert at the end, using $(\text{AU})^{3/2}/\sqrt{\mu_\odot}$ in seconds.
solution: |
  The chord is $c = \sqrt{1 + {{r2}}^2 - 2 \times {{r2}}\cos {{dth}}°} = {{c:4}}\,\text{AU}$. The transfer angle is less than 180°, so Euler's equation takes the minus sign:

  $$t_p = \frac{(r_1 + r_2 + c)^{3/2} - (r_1 + r_2 - c)^{3/2}}{6\sqrt{\mu_\odot}}$$

  It's easiest to work with the lengths in AU and fix the units afterward. That means multiplying by $(1.496\times10^8)^{3/2}/\sqrt{1.327\times10^{11}}$, the number of seconds per AU$^{3/2}$, and then dividing by 86,400 to get days:

  $$t_p = {{tp:3}}\,\text{days}$$

  Any faster and the spacecraft would be on a hyperbola around the Sun, an orbit that escapes the Sun altogether, and the launch energy for that is far out of reach. That's why porkchop plots fade out at short times of flight.
```

## Solving it numerically

Lambert's problem has no closed-form solution. You can't write down the orbit as a formula in $\mathbf r_1$, $\mathbf r_2$ and $\Delta t$. We've met this situation before, with [[keplers-equation|Kepler's equation]], $M = E - e\sin E$, which gives the time from the position easily but can't be turned around to give the position from the time, and we [solved it by iteration](lesson:keplers-equation). Lambert's problem is handled the same way, and every modern solver, whatever its details, does four things.

First, it picks one unknown to label the members of the family. We know there's exactly one free number, so we need a variable for it. The classical choices were the semi-major axis $a$ or the semi-latus rectum $p$. The choice that works best today is the universal variable $z$, which equals $(\Delta E)^2$ for an ellipse (the square of how far the eccentric anomaly advances between the two points), zero for the parabola, and a negative number for a hyperbola. The point of it is that one formula then covers every conic, and the solver never has to decide in advance which kind it's looking for.

Second, it writes the time of flight as a function of that unknown, $t(z)$. For a transfer of less than one revolution this function rises steadily, with no wiggles, from the fast hyperbolic end to the slowest ellipse. That's exactly what makes the next step safe.

Third, it solves $t(z) = \Delta t$ for $z$. You can use [[newtons-method|Newton's method]], which is fast, or bisection, which is slower but can't run away from the answer: since $t(z)$ only ever goes up, you keep halving an interval that you know contains the solution. When you're about to solve thousands of problems, some of them awkward, that guarantee is worth a lot.

Fourth, with the orbit found, it gets the velocities $\mathbf v_1$ and $\mathbf v_2$ straight from the two positions, using what are called Lagrange's $f$ and $g$ coefficients. The idea behind those is simple enough. The motion stays in one plane, so the later position $\mathbf r_2$ can always be written as a mix of the starting position and the starting velocity, $\mathbf r_2 = f\,\mathbf r_1 + g\,\mathbf v_1$, with two numbers $f$ and $g$ that depend on the orbit. Know $f$ and $g$ and you can solve that for $\mathbf v_1$.

The porkchop figure later in this lesson does exactly this, by bisection on $z$, about four thousand times over, every time you change the window.

:::derivation[The universal-variable algorithm]
Here is the recipe the solver follows, as given by Curtis. It's built from two functions of $z$, the Stumpff functions,

$$\begin{aligned} C(z) &= \frac{1 - \cos\sqrt z}{z} \\ S(z) &= \frac{\sqrt z - \sin\sqrt z}{z^{3/2}} \end{aligned}$$

which handle the ellipse when $z > 0$. For $z \le 0$ they're continued with cosh and sinh in place of cos and sin, and that's how one formula reaches the parabola and the hyperbolas. Next, two quantities. $A$ depends only on the geometry of the two points, and $y$ depends on $z$ as well:

$$\begin{aligned} A &= \sin\Delta\theta\,\sqrt{\frac{r_1 r_2}{1 - \cos\Delta\theta}} \\ y(z) &= r_1 + r_2 + A\,\frac{z S(z) - 1}{\sqrt{C(z)}} \end{aligned}$$

With those, the time of flight for a given $z$ is

$$\sqrt{\mu}\,t(z) = \left(\frac{y}{C}\right)^{3/2} S + A\sqrt{y}$$

We adjust $z$ until $t(z) = \Delta t$. Then the Lagrange coefficients come straight from $y$,

$$\begin{aligned} f &= 1 - \frac{y}{r_1} \\ g &= A\sqrt{\frac{y}{\mu}} \\ \dot g &= 1 - \frac{y}{r_2} \end{aligned}$$

and the velocities follow. The first is $\mathbf r_2 = f\,\mathbf r_1 + g\,\mathbf v_1$ solved for $\mathbf v_1$, and the second comes from the same kind of expansion for the velocity at the far end:

$$\mathbf v_1 = \frac{\mathbf r_2 - f\,\mathbf r_1}{g}, \qquad \mathbf v_2 = \frac{\dot g\,\mathbf r_2 - \mathbf r_1}{g}$$

Look at what goes wrong at exactly $\Delta\theta = 180°$. The sine is zero, so $A$ vanishes, $g = 0$, and we'd be dividing by zero. That isn't a flaw in the recipe. When the Sun and the two points lie on one line, they don't define a plane, so the plane of the transfer is undefined. This is the numerical side of a ridge we'll meet in the porkchop plot below. Curtis's *Orbital Mechanics for Engineering Students* (algorithm 5.2) gives the full derivation, and Izzo's algorithm of 2015 is the current standard where speed matters.
:::

## Faster than Hohmann

Perseverance got to Mars in 203 days, and the Hohmann transfer takes 259. What does it cost to arrive two months sooner?

:::example[Checking one cell: Earth to Mars in 200 days]
Let's leave on the Hohmann date, when Mars leads the Earth by 44.3°, but arrive in 200 days instead of 259. We'll treat the orbits as circular and coplanar, with $r_1 = 1$ AU, $r_2 = 1.524$ AU and $\mu_\odot = 1.327\times10^{11}\,\text{km}^3/\text{s}^2$. Before running the solver, let's bracket the answer by hand with the two landmarks.

---

Where do we meet Mars? It moves $0.524°$ per day (360° in its 687-day year), so in 200 days it covers about 104.8°, and the meeting point is $44.3° + 0.524 \times 200 = 149.1°$ around the Sun from where the Earth was at departure. So $\Delta\theta = 149.1°$, less than 180°, which (as we'll see in the next section) makes this a Type I transfer.

Now the geometry. The chord is

$$c = \sqrt{1 + 1.524^2 - 2(1.524)\cos 149.1°} = 2.4368\,\text{AU}$$

so the semi-perimeter is $s = (1 + 1.524 + 2.4368)/2 = 2.4804\,\text{AU}$, and the minimum-energy ellipse has $a_m = s/2 = 1.2402\,\text{AU}$.

How long does that minimum-energy ellipse take? Lambert's theorem gives its time of flight in terms of an angle $\beta$, found from $\sin\tfrac{\beta}{2} = \sqrt{(s-c)/s}$. Here that's $\sqrt{0.0436/2.4804} \approx 0.1326$, which gives $\beta = 0.266$ rad, and then

$$t_m = \sqrt{\frac{a_m^3}{\mu_\odot}}\,\big[\pi - (\beta - \sin\beta)\big] = 252\,\text{days}$$

The parabola's time comes from Euler's formula, with the minus sign because $\Delta\theta$ is under 180°,

$$t_p = \frac{(r_1 + r_2 + c)^{3/2} - (r_1 + r_2 - c)^{3/2}}{6\sqrt{\mu_\odot}}$$

and with our numbers it comes to $t_p = 107$ days. Our 200 days sits between the two. It's quicker than the minimum-energy ellipse, so the transfer has to be an ellipse with more energy than the minimum, $a > a_m$, and it's slower than the parabola, so it's still an ellipse.

Now the solver. Iterating on $z$ gives $a = 1.292$ AU, a bit above $a_m$ as we expected, and $e = 0.226$. The excess speeds at the two ends, compared with the Hohmann transfer:

| | This transfer | Hohmann |
|---|:--:|:--:|
| $C_3$ at the Earth (km²/s²) | 10.2 | 8.67 |
| $v_\infty$ at Mars (km/s) | 3.94 | 2.65 |

So saving 59 days costs about 18% more launch energy, and the spacecraft comes in to Mars about 50% faster, which the entry system then has to absorb. Whether that's worth it is a judgment for the mission, and a porkchop plot lets you see trades of this kind at a glance.
:::

```problem
id: transfer-angle
level: 2
params:
  phi: {range: [20, 60], step: 2}
  tof: {range: [150, 400], step: 10}
derived:
  nM: 360 / 687.0
  mv: nM * tof
  dth: phi + mv
prompt: |
  On the day a probe leaves the Earth, Mars is ${{phi}}°$ ahead of the Earth around the Sun. The probe arrives at Mars ${{tof}}$ days later. Treating both orbits as circular and coplanar (the period of Mars is 687.0 days), what is the transfer angle, in degrees? And is it a Type I or a Type II transfer?
answer: dth
unit: °
abs: 1
hint: The probe meets Mars where Mars is on the arrival day, so add how far Mars moves during the flight to its lead at the start.
solution: |
  Mars goes around once in 687.0 days, so it moves $360°/687.0 = {{nM:4}}°$ per day. During the ${{tof}}$-day flight that's ${{nM:4}} \times {{tof}} = {{mv:4}}°$. Add its head start and the meeting point lies

  $$\Delta\theta = {{phi}}° + {{mv:4}}° = {{dth:4}}°$$

  around the Sun from where the Earth was at departure. If that's under 180° the transfer is Type I, and if it's between 180° and 360° it's Type II.
```

## Reading a porkchop plot

Take that calculation and repeat it for every departure date along the horizontal axis and every arrival date up the vertical axis. In each cell, write the [[characteristic-energy]] the launch vehicle has to supply, $C_3 = v_\infty^2$, and draw contours through the numbers. The result is a [[porkchop-plot]]. Each cell is one Lambert problem: the departure date says where the Earth is, the arrival date says where Mars is, the difference between them is the time of flight, and the solution's departure velocity, minus the Earth's, gives the $v_\infty$ whose square goes in the cell.

::figure[A porkchop plot is built one cell at a time. Each cell is a pair of dates, and so a pair of positions and a time of flight; solving Lambert's problem for them gives the C3 for that cell.]{src="figures/lamberts-porkchop-cell.svg" alt="How a porkchop plot is made. On the left is a grid whose horizontal axis is the departure date and whose vertical axis is the arrival date; one cell is highlighted, and a diagonal line through it marks every cell with the same time of flight. On the right is what that one cell means: the Earth's position on the departure date and the position of Mars on the arrival date, joined around the Sun by the one orbit that connects them in the time between, the solution of Lambert's problem. The difference between the spacecraft's velocity at departure and the Earth's velocity gives C3, the number written into the cell. Repeating this for every cell fills the plot."}

::widget{name="porkchop-plot"}

There are three things to look for in it.

The dotted diagonals first. Go one day to the right and one day up, and the arrival date minus the departure date stays the same, so each of them is a line of constant time of flight. Short flights are down and to the right, where arrival comes soon after departure.

Then the basin of low C3. In the circular, coplanar model it has a single lowest point, and that point is the Hohmann transfer. And because a circular orbit looks the same in every direction, all that matters in that model is the angle between the two planets. That angle comes around again every [[synodic-period|synodic period]], 26 months, and the window comes back identical each time.

Then the 180° line. Below it the spacecraft goes less than halfway around the Sun, sweeping under 180°, which is called a [[type-i-transfer|Type I]] transfer. Above it, the sweep is between 180° and 360°, a Type II.

:::think
Now switch on the real planetary orbits. A ridge of very high C3 appears exactly along the 180° line and splits the basin into two "pork chops". Why should a transfer angle of 180° be so expensive, when the orbit of Mars is inclined by only 1.85°?

---

The plane of the transfer orbit has to contain the Sun, the Earth at departure and Mars at arrival. When those three points are nearly on one line, the plane they define is almost undetermined. If Mars is then even a little above or below the ecliptic, the plane has to tilt steeply to reach it, swinging as if hinged on the line from the Sun to the Earth. The spacecraft then has to leave the Earth with a big component of velocity out of the ecliptic, and that shows up as a very large C3. Away from 180° the triangle has a decent shape, the plane only needs to tilt a few degrees, and it costs little. So real missions fly transfers that are clearly Type I or clearly Type II, and never a pure Hohmann transfer.
:::

With the plot in hand, the engineers choose a [[launch-period]]. That's a run of consecutive departure days on which C3 stays below what the launch vehicle can deliver with this payload on top, and on which the arrival conditions are still acceptable. For Mars a typical launch period lasts three to four weeks. Within it, each day has its own short launch window, a matter of the Earth's rotation bringing the launch site to the right place, as in [launch windows](lesson:launch-windows).

Perseverance's 203-day trip was a Type I transfer that swept roughly 140° around the Sun. You can fly a transfer to Mars yourself, choosing the departure day and $v_\infty$, in [the orbit sandbox](lesson:lab-orbit-sandbox), and the capstone, [Mission to Mars](lesson:mars-mission), uses these numbers.

```problem
id: pick-a-launch-period
type: self
level: 3
prompt: |
  The launch vehicle for your Mars orbiter can deliver it to $C_3 = 11\,\text{km}^2/\text{s}^2$, and the orbiter's capture engine can handle an arrival $v_\infty$ of at most $3.2\,\text{km/s}$. Using the porkchop figure with the real planetary orbits switched on (click cells to read the arrival $v_\infty$), describe how you would choose the launch period for the 2026 window (the one the figure opens on), and what determines the edges of that period. Not every window has dates that meet both limits, and this one does.
rubric:
  - Identify the region where C3 ≤ 11 km²/s² (its edge lies between the 10 and 12 contours) and where the arrival v∞ ≤ 3.2 km/s
  - The launch period is the range of departure dates for which some arrival date satisfies both constraints
  - Avoid the ridge near 180° and use the Type I lobe, the Type II lobe, or both if each offers dates
  - (Bonus) Prefer a fixed arrival date or a narrow range of arrival dates so that operations can plan, and keep a margin in C3 for launch dispersions
solution: |
  I'd start by finding where C3 = 11 runs on the plot. The figure draws contours at 10 and 12, so it lies between those two, and clicking a cell there shows its C3. Everything inside that line is a cell the rocket can reach. Then, inside that region, click around to read the arrival $v_\infty$ and throw out every cell above 3.2 km/s, because the orbiter couldn't stop there. Now go along the departure dates one at a time and ask: is there some arrival date, on this column, that passes both tests? The launch period is the run of consecutive departure dates for which the answer is yes. Its edges come where the closed C3 contour pinches down to nothing, or where every cell with acceptable C3 arrives too fast.

  The two lobes on either side of the 180° ridge are usually treated separately, and a project often picks the lobe that gives the longer period or the gentler arrival. In practice some C3 is also held back as margin for launch dispersions, since the rocket won't put the spacecraft exactly where it was aimed, and the arrival date is often fixed, so that whichever day the launch happens, the spacecraft reaches Mars on the same day.
```

```problem
id: c3-to-burn
level: 1
params:
  C3: {range: [8, 16], step: 0.5}
derived:
  vinf: sqrt(C3)
  r: 6378 + 400
  vp: sqrt(C3 + 2 * 398600 / r)
  dv: vp - sqrt(398600 / r)
prompt: |
  You choose a cell on the Earth–Mars porkchop plot with $C_3 = {{C3}}\,\text{km}^2/\text{s}^2$. What departure $v_\infty$ does that correspond to, and what trans-Mars injection burn does it need from a 400 km circular parking orbit? Give the burn in km/s ($R = 6{,}378\,\text{km}$, $\mu = 398{,}600\,\text{km}^3/\text{s}^2$).
answer: dv
unit: km/s
hint: $C_3 = v_\infty^2$. Then use the departure-burn formula from the interplanetary lesson, $\Delta v = \sqrt{v_\infty^2 + 2\mu/r} - \sqrt{\mu/r}$.
solution: |
  The excess speed is the square root of C3, $v_\infty = \sqrt{ {{C3}} } = {{vinf:3}}\,\text{km/s}$. The burn happens in the parking orbit, at $r = 6{,}378 + 400 = 6{,}778\,\text{km}$. There the spacecraft needs the speed that leaves it with $v_\infty$ once it's climbed out of the Earth's gravity, and it already has the circular speed $\sqrt{\mu/r} = 7.669\,\text{km/s}$:

  $$\Delta v = \sqrt{C_3 + \frac{2\mu}{r}} - \sqrt{\frac{\mu}{r}} = {{vp:5}} - 7.669 \approx {{dv:3}}\,\text{km/s}$$

  Compare the Hohmann value, 3.57 km/s at $C_3 = 8.67$. The escape speed and $v_\infty$ add in quadrature, like the sides of a right triangle, so even doubling C3 costs only a few hundred m/s more at departure.
```

:::recap
- Lambert's problem asks for the orbit through $\mathbf r_1$ and $\mathbf r_2$ in a time $\Delta t$. It is a boundary-value problem with one free parameter, which the time of flight fixes.
- Its landmarks are the minimum-energy ellipse, $a_m = s/2$ with $s = (r_1 + r_2 + c)/2$, and Euler's parabolic time $t_p$, the limit of the elliptic transfers. At $\Delta\theta = 180°$ the minimum-energy transfer is the Hohmann transfer.
- Numerically, we iterate on one variable (the universal variable $z$) until $t(z) = \Delta t$; the $f$ and $g$ coefficients then give the velocities.
- A porkchop plot contours C3, or arrival $v_\infty$, over departure and arrival dates; its diagonals are lines of constant time of flight.
- A Type I transfer sweeps less than 180° and a Type II transfer more. With the real, inclined orbits a ridge along 180° separates them, and a launch period is the run of dates on which the cost is within the launch vehicle's capability.
:::
