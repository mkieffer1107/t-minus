---
id: lamberts-porkchop
title: Lambert's Problem and Porkchop Plots
summary: Finding the orbit that joins a given departure point to a given arrival point in a given time, and using it to map the cost of every pair of launch and arrival dates.
tier: deep
minutes: 105
prereqs:
  - interplanetary
  - numerical-integration
exercises:
  - interplanetary
  - oberth-plane-changes
  - rocket-equation
objectives:
  - State Lambert's problem and say what its solution gives a mission designer
  - Use the chord, the minimum-energy ellipse and the parabolic limit to bound a transfer
  - Outline a numerical solution, and turn what it returns into a launch energy
  - Read a porkchop plot of C3 against departure and arrival dates, and choose a launch period from it
  - Tell a Type I transfer from a Type II, and work out how near to 180° either one can go
practice:
  - finish-the-velocity
  - still-in-orbit
  - can-this-be-right
  - how-close-to-180
  - days-we-can-launch
  - long-way-or-short-way
  - no-solver-today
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

::figure[Five of the infinitely many conics, all with the Sun at a focus, that pass through the same two points. Flatter orbits make the trip faster. The minimum-energy ellipse gets a section of its own below.]{src="figures/lamberts-porkchop-family.svg" alt="The geometry of Lambert's problem. The Sun sits at the focus of every candidate orbit. The departure point is at distance r1 and the arrival point at distance r2, separated by the transfer angle delta-theta, and the straight chord between them has length c. Many conics pass through both points: a slow, strongly curved ellipse; the minimum-energy ellipse, with its second, empty focus marked; a faster, flatter ellipse; the parabola; and a hyperbola. The time of flight decides which one the spacecraft flies."}

Now, you'd expect the time of flight to depend on everything about the orbit: its size, its shape, how it's turned. In 1761 Johann Lambert found that it doesn't. It depends only on the semi-major axis $a$, on the sum of the two radii $r_1 + r_2$, and on the chord $c = |\mathbf r_2 - \mathbf r_1|$, the straight-line distance between the two points. The eccentricity and the orientation don't enter at all. I can't give you a quick reason for it, and the proof is beyond this course, but look at how odd the result is. The Sun and the two points make a triangle with three sides, $r_1$, $r_2$ and $c$, and the time cares about only two combinations of them. So two quantities are all we need to describe the geometry. The chord comes from the law of cosines, and the second quantity is half the perimeter of the triangle:

$$\begin{aligned} c &= \sqrt{r_1^2 + r_2^2 - 2r_1 r_2\cos\Delta\theta} \\ s &= \frac{r_1 + r_2 + c}{2} \end{aligned}$$

Here $\Delta\theta$ is the transfer angle, how far around the Sun the spacecraft goes between the two points, and $s$ is called the semi-perimeter.

## Two landmarks in the family

We can't yet say which orbit goes with which time. But two members of the family are special, and once we know where they sit we can bracket the answer before doing any hard work.

The first is **the minimum-energy ellipse**. The [[specific-orbital-energy|orbital energy]] per kilogram is $-\mu/2a$, which goes down as $a$ goes down, so the cheapest ellipse through our two points is the one with the smallest semi-major axis. How small can it be? That falls straight out of the definition of an ellipse, as the curve on which the distances to the two foci add up to $2a$. The Sun is one focus. Call the distances from our two points to the other, empty focus $d_1$ and $d_2$. Then for the first point the two distances add to $2a$, and the same for the second:

$$r_1 + d_1 = 2a, \qquad r_2 + d_2 = 2a$$

:::think
The two radii $r_1$ and $r_2$ are fixed, and so is the chord $c$. The empty focus can sit wherever we like, as long as both equations hold. Add the two equations, ask how small $d_1 + d_2$ can possibly get, and find the smallest semi-major axis $a_m$.

```formula
lhs: a_m
answer: (r1 + r2 + c) / 4
vars: [r1, r2, c]
symbols: {r1: r_1, r2: r_2}
catch:
  - answer: (r1 + r2 + c) / 2
    say: Close. Each of the two equations has a 2a in it, so what does the sum have?
  - answer: (r1 + r2) / 4
    say: That needs the empty focus to be at both points at once. What's the shortest way from the first point to the second?
  - answer: r1 + r2 + c
    say: That's what the two equations add up to. How many a's is it?
```

---

Add the two and you get

$$4a = r_1 + r_2 + d_1 + d_2$$

Since $r_1$ and $r_2$ are fixed, to make $a$ small we want $d_1 + d_2$ small. That's the length of a path that goes from the first point to the empty focus and on to the second point, and by the triangle inequality it can't be shorter than the straight line between the two points, the chord $c$. It equals $c$ only when the empty focus sits right on the chord. So the smallest $a$ we can have is

$$a_m = \frac{r_1 + r_2 + c}{4}$$
:::

In terms of the semi-perimeter that's $a_m = s/2$, and no elliptic transfer between the two points has less energy.

The second landmark is **the parabola**, the boundary between the elliptic transfers and the hyperbolic ones. Euler found its time of flight:

$$t_p = \frac{(r_1 + r_2 + c)^{3/2} \mp (r_1 + r_2 - c)^{3/2}}{6\sqrt{\mu}}$$

with the minus sign when $\Delta\theta < 180°$. Ask for a time shorter than $t_p$ and the only orbit that does it is a hyperbola around the Sun. Euler got this by integrating [[keplers-second-law|Kepler's second law]] along the parabola, which we won't do here, but two checks are within reach. The units first: a length to the power $\tfrac32$ divided by $\sqrt\mu$ is a time, just as in [[keplers-third-law|Kepler's third law]], $T = 2\pi\sqrt{a^3/\mu}$. And if the two points coincide, $c = 0$, the two terms in the numerator are equal, they cancel, and the time is zero, which is what it has to be.

The minimum-energy ellipse deserves a check on a known case too, and the two points on opposite sides of the Sun, $\Delta\theta = 180°$, make a good one.

:::think
Work out the chord for $\Delta\theta = 180°$, and from it $a_m$, in terms of the two radii alone. Where have you met that ellipse before?

```formula
lhs: a_m
answer: (r1 + r2) / 2
vars: [r1, r2]
symbols: {r1: r_1, r2: r_2}
catch:
  - answer: (r1 + r2 + sqrt(r1^2 + r2^2)) / 4
    say: That's the chord for a right angle, where the cosine is zero. What's the cosine of 180°?
  - answer: (r1 + r2) / 4
    say: The chord is missing. How far apart are two points on opposite sides of the Sun?
```

---

The cosine is $-1$, so the chord is $c = \sqrt{r_1^2 + r_2^2 + 2r_1r_2} = r_1 + r_2$, which you can also see without any algebra, since the straight line between the points runs through the Sun. Then

$$a_m = \frac{r_1 + r_2 + (r_1 + r_2)}{4} = \frac{r_1 + r_2}{2}$$

That's the semi-major axis of the Hohmann ellipse.
:::

So the minimum-energy transfer for a half-turn *is* the Hohmann transfer, and the Hohmann transfer we've been using is just the special case of Lambert's problem in which the spacecraft goes halfway around.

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
  Write the semi-major axis of the minimum-energy transfer ellipse in terms of the two radii $r_1$, $r_2$ and the chord $c$.
lhs: a_m
symbols: {r1: r_1, r2: r_2}
catch:
  - {answer: (r1 + r2 + c) / 2, say: "That's the semi-perimeter. The ellipse's semi-major axis is half of it."}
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

```problem
id: still-in-orbit
level: 3
params:
  phi: {range: [40, 80], step: 2}
  tof: {range: [74, 122], step: 2}
derived:
  mv: 360 / 687 * tof
  dth: phi + mv
  c: sqrt(1 + 1.524^2 - 2 * 1.524 * cosd(dth))
  sum: 2.524 + c
  dif: 2.524 - c
  tu: sqrt(1.496e8^3 / 1.327e11) / 86400
  tp: (sum^1.5 - dif^1.5) / 6 * tu
  margin: tof - tp
  gap: abs(margin)
  verdict: if(margin > 0, 1, 0)
  aslo: abs(margin)
require: [gap > 5, dth < 165, dth > 85]
prompt: |
  A study of fast crewed trips to Mars, for a ship with a very powerful engine, has one safety rule. If the engine doesn't light again at Mars, the ship must still be in orbit around the Sun, so that somebody can go after it. It mustn't be leaving the solar system.

  The plan is to go when Mars is ${{phi}}°$ ahead of the Earth and to be there ${{tof}}$ days later. By how many days does the plan keep the rule? Make the answer negative if it breaks it, and then it says how many days longer the trip would have to be if it swept the same angle.

  Take both planets' orbits as circles in one plane, at $1$ and $1.524\,\text{AU}$. Mars takes 687 days to go around. Leave out the pull of Mars. $\mu_\odot = 1.327\times10^{11}\,\text{km}^3/\text{s}^2$ and $1\,\text{AU} = 1.496\times10^8\,\text{km}$.
answer: margin
unit: days
abs: 1.5
hints:
  - What kind of orbit separates the ones that stay with the Sun from the ones that leave it?
  - That orbit's time of flight needs the chord, and the chord needs the angle swept. Mars doesn't stand still during the trip.
solution: |
  An ellipse stays with the Sun and a hyperbola leaves it, and the parabola is the border. So the plan keeps the rule if the trip takes longer than the parabola between the same two points.

  To find those points we need the angle. Mars moves $360°/687$ a day, so in ${{tof}}$ days it covers ${{mv:.1f}}°$, and the ship sweeps $\Delta\theta = {{phi}}° + {{mv:.1f}}° = {{dth:.1f}}°$. The chord is

  $$c = \sqrt{1 + 1.524^2 - 2 \times 1.524\cos {{dth:.1f}}°} \approx {{c:.3f}}\,\text{AU}$$

  Euler's formula wants $r_1 + r_2 + c = {{sum:.3f}}$ and $r_1 + r_2 - c = {{dif:.3f}}\,\text{AU}$. Working in AU, the factor $(1\,\text{AU})^{3/2}/\sqrt{\mu_\odot}$ is ${{tu:.2f}}$ days, and the sweep is under 180°, so the sign is minus:

  $$t_p = \frac{ {{sum:.3f}}^{3/2} - {{dif:.3f}}^{3/2} }{6} \times {{tu:.2f}} \approx {{tp:.1f}}\,\text{days}$$

  The plan takes ${{tof}}$ days, which is ${{margin:.1f}}$ days from the border (positive is on the safe side). When it's negative the ship is on a hyperbola around the Sun, and a missed burn at Mars sends the crew out of the solar system.
```

```problem
id: can-this-be-right
level: 3
cases:
  - {ok: 1}
  - {ok: 0}
params:
  L1: {range: [200, 350], step: 1}
  th: {range: [116, 162], step: 1}
  r1: {range: [0.985, 1.015], step: 0.005}
  r2: {range: [1.4, 1.66], step: 0.01}
  z: {range: [4.25, 6], step: 0.25}
  d: {range: [0.04, 0.12], step: 0.01}
derived:
  L2: L1 + th - 360
  Cz: (1 - cos(sqrt(z))) / z
  Sz: (sqrt(z) - sin(sqrt(z))) / z^1.5
  A: sind(th) * sqrt(r1 * r2 / (1 - cosd(th)))
  y: r1 + r2 + A * (z * Sz - 1) / sqrt(Cz)
  days: ((y / Cz)^1.5 * Sz + A * sqrt(y)) * sqrt(1.496e8^3 / 1.327e11) / 86400
  c: sqrt(r1^2 + r2^2 - 2 * r1 * r2 * cosd(th))
  am: (r1 + r2 + c) / 4
  arep: round(if(ok == 1, y / Cz / z, am - d), 3)
  gap: arep - am
require: [L2 > 3, abs(gap) > 0.03, gap < 0.25]
prompt: |
  A new Lambert solver is being tried out, and somebody is worried about this line of its output, for a transfer that goes less than once around the Sun. The longitudes are the planets' directions as seen from the Sun, in the sense in which everything goes around it.

  | | Distance from the Sun | Longitude |
  |:--|:--:|:--:|
  | Earth, on departure | ${{r1:.3f}}\,\text{AU}$ | ${{L1}}°$ |
  | Mars, on arrival | ${{r2:.2f}}\,\text{AU}$ | ${{L2}}°$ |

  Time of flight ${{days:int}}$ days. The orbit it found is an ellipse with semi-major axis ${{arep:.3f}}\,\text{AU}$.

  You can't run another solver from where you are, but you can check whether such an orbit exists. How far is the printed semi-major axis above the smallest one it could possibly be, in AU? Make it negative if the line is impossible.
answer: gap
unit: AU
abs: 0.008
hints:
  - The spacecraft goes the way the longitudes increase, and they start again from zero at 360°.
  - The ellipse has to pass through both points. Which one is the smallest that does?
solution: |
  The angle swept comes first. From ${{L1}}°$ the spacecraft goes on through 360° to ${{L2}}°$, so $\Delta\theta = 360° - {{L1}}° + {{L2}}° = {{th}}°$. The chord between the two points is

  $$\begin{aligned} c &= \sqrt{ {{r1:.3f}}^2 + {{r2:.2f}}^2 - 2({{r1:.3f}})({{r2:.2f}})\cos {{th}}° } \\ &\approx {{c:.3f}}\,\text{AU} \end{aligned}$$

  No ellipse through both points can be smaller than the minimum-energy one, whatever the time of flight, and that has

  $$a_m = \frac{r_1 + r_2 + c}{4} = \frac{ {{r1:.3f}} + {{r2:.2f}} + {{c:.3f}} }{4} \approx {{am:.3f}}\,\text{AU}$$

  The printed value differs from that by ${{arep:.3f}} - {{am:.3f}} \approx {{gap:.3f}}\,\text{AU}$. If it's negative, no such orbit exists and there's a bug to find. If it's positive the line has passed one test, which isn't the same as being right. The next check I'd make is to run the orbit forward for ${{days:int}}$ days and see whether it gets to Mars.
```

## Solving it numerically

Lambert's problem has no closed-form solution. You can't write down the orbit as a formula in $\mathbf r_1$, $\mathbf r_2$ and $\Delta t$. We've met this situation before, with [[keplers-equation|Kepler's equation]], $M = E - e\sin E$, which gives the time from the position easily but can't be turned around to give the position from the time, and we [solved it by iteration](lesson:keplers-equation). Lambert's problem is handled the same way, and every modern solver, whatever its details, does four things.

First, it picks one unknown to label the members of the family. We know there's exactly one free number, so we need a variable for it. The classical choices were the semi-major axis $a$ or the semi-latus rectum $p$. The choice that works best today is the universal variable $z$, which equals $(\Delta E)^2$ for an ellipse (the square of how far the eccentric anomaly advances between the two points), zero for the parabola, and a negative number for a hyperbola. The point of it is that one formula then covers every conic, and the solver never has to decide in advance which kind it's looking for.

Second, it writes the time of flight as a function of that unknown, $t(z)$. For a transfer of less than one revolution this function rises steadily, with no wiggles, from the fast hyperbolic end to the slowest ellipse. That's exactly what makes the next step safe.

Third, it solves $t(z) = \Delta t$ for $z$. You can use [[newtons-method|Newton's method]], which is fast, or bisection, which is slower but can't run away from the answer: since $t(z)$ only ever goes up, you keep halving an interval that you know contains the solution. When you're about to solve thousands of problems, some of them awkward, that guarantee is worth a lot.

:::think
Say we want a 200-day trip, between two points whose positions we know. The solver starts by trying $z = 0$, and the time of flight comes out at 107 days. What do you know about the orbit already, after that one trial? Next it tries $z = 10$ and gets 306 days. What should it try third?

---

$z = 0$ is the parabola. Our trip is slower than that, and $t(z)$ only goes up, so the $z$ we want is positive and the orbit is an ellipse. One evaluation has settled what kind of conic it is.

At $z = 10$ the trip takes too long, so the answer lies between 0 and 10, and bisection tries the middle, $z = 5$. That gives 177 days, which is too short, so the next trial is 7.5. Each trial halves the interval, and after ten of them it's a thousand times narrower. (The $z$ it's closing in on is about 6.1. These numbers belong to a trip to Mars that we'll work through below.)
:::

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

```problem
id: finish-the-velocity
level: 2
params:
  th: {range: [132, 158], step: 2}
  z: {range: [5, 7.5], step: 0.25}
derived:
  au: 1.496e8
  r2: 1.524
  Cz: (1 - cos(sqrt(z))) / z
  Sz: (sqrt(z) - sin(sqrt(z))) / z^1.5
  A: sind(th) * sqrt(r2 / (1 - cosd(th)))
  y: 1 + r2 + A * (z * Sz - 1) / sqrt(Cz)
  f: round(1 - y, 4)
  gs: sig(A * sqrt(y) * sqrt(au^3 / 1.327e11), 5)
  gm: gs / 1e6
  days: ((y / Cz)^1.5 * Sz + A * sqrt(y)) * sqrt(au^3 / 1.327e11) / 86400
  x2: round(r2 * 149.6 * cosd(th), 2)
  y2: round(r2 * 149.6 * sind(th), 2)
  vx: round((x2 - f * 149.6) / gm, 2)
  vy: y2 / gm
  wy: vy - 29.78
  C3: vx^2 + wy^2
require: [C3 > 8, C3 < 22, abs(wy) > 1.5, vx^2 > 0.08 * C3]
prompt: |
  This one is half done, and you finish it.

  A Lambert solver has just converged on a ${{days:int}}$-day trip to Mars. Put the Sun at the origin and the $x$ axis through the Earth on the departure day. In millions of kilometers the Earth is then at $\mathbf r_1 = (149.6,\ 0)$, and Mars on the arrival day is at $\mathbf r_2 = ({{x2:.2f}},\ {{y2:.2f}})$. On the departure day the Earth is moving at $29.78\,\text{km/s}$ along $+y$. The solver's last line reads

  $$f = {{f:.4f}}, \qquad g = {{gm}}\times10^6\,\text{s}$$

  **First,** $\mathbf r_2 = f\,\mathbf r_1 + g\,\mathbf v_1$ holds along each axis separately. Along $x$ it gives

  $$v_{1x} = \frac{ {{x2:.2f}} - ({{f:.4f}})(149.6) }{ {{gm}} } \approx {{vx:.2f}}\,\text{km/s}$$

  (millions of kilometers over millions of seconds are kilometers per second).

  **Second,** do the same along $y$.

  **Third,** find the launch energy $C_3$ this trip asks for. Keep two decimals in the speeds.
answer: C3
unit: km²/s²
tolerance: 0.04
hints:
  - The Earth is on the $x$ axis, so $f\,\mathbf r_1$ has no $y$ component.
  - "$\\mathbf v_1$ is measured from the Sun. The rocket only has to supply what's left after the Earth's own velocity is taken off."
solution: |
  Along $y$ the Earth's position is zero, so only the second term is left, and

  $$v_{1y} = \frac{ {{y2:.2f}} }{ {{gm}} } \approx {{vy:.2f}}\,\text{km/s}$$

  That's the spacecraft's velocity seen from the Sun. The Earth already gives it $29.78\,\text{km/s}$ along $y$, so the excess velocity is

  $$\mathbf v_\infty = \mathbf v_1 - \mathbf v_\text{Earth} \approx ({{vx:.2f}},\ {{wy:.2f}})\,\text{km/s}$$

  and $C_3$ is its square, the two components squared and added:

  $$C_3 = v_\infty^2 \approx {{C3:3}}\,\text{km}^2/\text{s}^2$$

  That's the number that goes into one cell of the porkchop plot, later in this lesson. The Hohmann trip needs 8.67.
```

```problem
id: no-solver-today
type: self
level: 2
prompt: |
  You have a program that takes a spacecraft's position and velocity on a given day and integrates its motion around the Sun for as many days as you like. You don't have a Lambert solver. You're asked for the velocity a spacecraft must leave the Earth with, on a given day, to be where Mars is exactly 210 days later.

  Describe how you'd get it with the program you have. Say what you'd start from, what you'd compare, what you'd change and how you'd decide by how much. How many runs of the program would one round of corrections take? And for what sort of trip would you expect the method to get into trouble?
rubric:
  - The unknowns are the components of the departure velocity, and what they're judged by is how far the end point misses Mars after 210 days
  - Starts from a sensible guess, such as the Hohmann departure velocity or the Earth's velocity plus about 3 km/s
  - Corrects systematically, by nudging each component in turn to see how the miss responds and then solving for the change (Newton's method), and repeats, about four runs a round in three dimensions
  - Names a real trouble spot, such as a sweep near 180°, a poor first guess, or a trip long enough to go around more than once
solution: |
  The departure position is known, since it's the Earth's. What I don't know is the three components of $\mathbf v_1$, and what I have to judge them by is three numbers too: how far the end point misses Mars in $x$, $y$ and $z$. Three unknowns, three conditions.

  I'd start from the Earth's own velocity plus about 3 km/s along its motion, which is the Hohmann departure and ought to be in the neighborhood. Run the program for 210 days and note the miss. Then nudge $v_x$ by, say, 10 m/s, run it again and see how the miss changed, and do the same for $v_y$ and $v_z$. That's four runs, and they tell me how the miss answers to each component. If it answers in proportion, three linear equations give the correction that brings the miss to zero. It won't be quite in proportion, so I'd run the round again from the new velocity, and stop when the miss is as small as I care about. That's [[newtons-method|Newton's method]], in three dimensions instead of one, and it's called shooting.

  It'll make trouble when the first guess is far off, because then the proportional correction can throw the next try somewhere silly. It'll also make trouble near a 180° sweep. There the $z$ part of the velocity has almost no effect on where the spacecraft ends up, since it tilts the plane about a line that runs nearly through the end point, so the equations ask for enormous corrections.

  A real Lambert solver gets the same answer for a two-body orbit without integrating anything. But the shooting method still works when other planets pull on the spacecraft, and Lambert's solution is the usual first guess for it.
```

## Faster than Hohmann

Perseverance got to Mars in 203 days, and the Hohmann transfer takes 259. What does it cost to arrive two months sooner?

:::example[Checking one cell: Earth to Mars in 200 days]
Let's leave on the Hohmann date, when Mars leads the Earth by 44.3°, but arrive in 200 days instead of 259. We'll treat the orbits as circular and coplanar, with $r_1 = 1$ AU, $r_2 = 1.524$ AU and $\mu_\odot = 1.327\times10^{11}\,\text{km}^3/\text{s}^2$. Before running the solver, let's bracket the answer by hand with the two landmarks.

---

Both landmarks are built from $r_1$, $r_2$ and the chord, and the only thing missing for the chord is the angle between the two points. So the first question is where Mars will be on the day we arrive.

It moves $0.524°$ per day (360° in its 687-day year), so in 200 days it covers about 104.8°, and the meeting point is $44.3° + 0.524 \times 200 = 149.1°$ around the Sun from where the Earth was at departure. So $\Delta\theta = 149.1°$, less than 180°, which (as we'll see in the next section) makes this a Type I transfer.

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

## The ridge at 180°

Now switch on the real planetary orbits in the figure. A ridge of very high C3 appears exactly along the 180° line and splits the basin into two "pork chops". That's a strange thing to find, because the orbit of Mars is inclined by only 1.85°, and you'd expect so small an angle to make a small difference.

The plane of the transfer orbit has to contain the Sun, the Earth at departure and Mars at arrival. The Earth is in the ecliptic. On the arrival day Mars is a little out of it, at an angle $b$ above the ecliptic as seen from the Sun. So the transfer plane is the ecliptic tilted by some angle $i$, hinged on the line from the Sun to the Earth.

:::think
How large is that tilt? Take a unit vector from the Sun toward Mars. It lies in the tilted plane, at an angle $\Delta\theta$ from the hinge. How high above the ecliptic is its tip? Say it in two ways, and find $\sin i$.

```formula
lhs: \sin i
answer: sin(b) / sin(th)
vars: [b, th]
symbols: {th: \Delta\theta}
catch:
  - answer: sin(b)
    say: That's the tilt when Mars is a quarter turn from the hinge. Closer to the hinge line, the same tilt lifts it less.
  - answer: sin(b) * sin(th)
    say: Try a sweep near 180°. Mars is then almost on the hinge. Does the plane need more tilt to reach it, or less?
  - answer: tan(b) / tan(th)
    say: The sweep is measured in the tilted plane. How far is the tip of the unit vector from the hinge line, measured in that plane?
```

---

Since Mars is at an angle $b$ above the ecliptic, the tip of the unit vector is $\sin b$ above it. Now go by way of the tilted plane. In that plane the tip is $\sin\Delta\theta$ away from the hinge line, and a plane tilted by $i$ lifts a point at that distance by $\sin\Delta\theta\,\sin i$. It's the same height, so

$$\sin i = \frac{\sin b}{\sin\Delta\theta}$$

As $\Delta\theta$ gets close to 180° the bottom goes to zero, and the smallest $b$ asks for a steep tilt. When the three points are nearly on one line, the plane they define is almost undetermined, and if Mars is then even a little above or below the ecliptic, the plane has to swing a long way around its hinge to reach it. The spacecraft then has to leave the Earth with a big component of velocity out of the ecliptic, and that shows up as a very large C3. Away from 180° the triangle has a decent shape, the plane only needs to tilt a few degrees, and it costs little. So real missions fly transfers that are clearly Type I or clearly Type II, and never a pure Hohmann transfer.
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
id: how-close-to-180
level: 3
params:
  vt: {range: [32.6, 33.4], step: 0.1}
  bd: {range: [0.8, 1.8], step: 0.1}
  th: {range: [168, 176], step: 1}
  X: {range: [1.5, 3], step: 0.25}
derived:
  sb: sind(bd)
  si: sb / sind(th)
  inc: asind(si)
  prod: 2 * vt * 29.78
  extra: prod * (1 - cosd(inc))
  cl: 1 - X / prod
  il: acosd(cl)
  sl: sb / sind(il)
  short: asind(sl)
  thmax: 180 - short
require: [si < 0.55, sl < 0.8]
prompt: |
  A 180° sweep is hopeless. A real trip has to stay some distance from it, and the project would like to know how far. The cost comes from the tilt of the transfer plane, so start with what a tilt does to the launch energy.
steps:
  - ask: |
      At departure the spacecraft's velocity around the Sun has a part $v_r$ directly away from the Sun and a part $v_t$ at right angles to that, in the plane of the transfer. The Earth moves at $v_E$, at right angles to the line from the Sun, in its own plane. The two planes are tilted against each other by $i$. How much more $C_3$ does the trip need than it would if there were no tilt?
    lhs: \Delta C_3
    answer: 2 * vt * vE * (1 - cos(i))
    vars: {vt: [31, 35], vE: [29, 31], i: [0.05, 0.8]}
    symbols: {vt: v_t, vE: v_E}
    catch:
      - {answer: vt^2 + vE^2 - 2 * vt * vE * cos(i), say: "That's everything the sideways parts put into C3. With no tilt there'd already have been some of it."}
      - {answer: (vt * sin(i))^2, say: "That's the part of the velocity out of the Earth's plane. The tilt also shortens the part along the Earth's motion."}
    hints:
      - "$C_3$ is the square of the difference between two velocities. The part $v_r$ is at right angles to both $v_t$ and $v_E$."
      - The other two make a triangle with the angle $i$ between them. Write its third side, squared, with the tilt and without it.
    solution: |
      $C_3$ is $|\mathbf v_1 - \mathbf v_E|^2$. The part $v_r$ points along the line from the Sun, at right angles to the other two, so it adds $v_r^2$ whether there's a tilt or not. The sideways parts are two vectors of lengths $v_t$ and $v_E$ with the angle $i$ between them, and the law of cosines gives their difference, as it did for a [plane change](lesson:oberth-plane-changes):

      $$C_3 = v_r^2 + v_t^2 + v_E^2 - 2v_tv_E\cos i$$

      Without the tilt the cosine is 1. Subtract that case and only the last term is left:

      $$\Delta C_3 = 2v_tv_E(1 - \cos i)$$
  - ask: |
      A trip leaves with $v_t = {{vt}}\,\text{km/s}$, and the Earth is moving at $29.78\,\text{km/s}$. The trip sweeps ${{th}}°$, and on the arrival day Mars is ${{bd}}°$ above the ecliptic, seen from the Sun. How much launch energy does the tilt cost?
    answer: extra
    unit: km²/s²
    tolerance: 0.04
    hints:
      - You need the tilt first, and you've worked out how it follows from the sweep and from how high Mars is.
    solution: |
      The tilt follows from $\sin i = \sin b/\sin\Delta\theta$, with $b$ the height of Mars:

      $$\sin i = \frac{\sin {{bd}}°}{\sin {{th}}°} \approx {{si:.4f}} \quad\Rightarrow\quad i \approx {{inc:.2f}}°$$

      Mars is only ${{bd}}°$ out of the plane, and the spacecraft has to tilt its orbit by ${{inc:.1f}}°$ to get to it. That costs

      $$\Delta C_3 = 2 \times {{vt}} \times 29.78 \times (1 - \cos {{inc:.2f}}°) \approx {{extra:3}}\,\text{km}^2/\text{s}^2$$

      and the whole Hohmann trip needs only 8.67.
  - ask: |
      The launch vehicle has ${{X}}\,\text{km}^2/\text{s}^2$ to spare for the tilt. Keep $v_t$ and the height of Mars as they are. How many degrees short of 180° does a Type I transfer have to stay?
    answer: short
    unit: °
    tolerance: 0.04
    hints:
      - "Go backward through what you've just done: from the energy to the tilt, and from the tilt to the sweep."
      - The sine of the sweep is the same as the sine of the angle by which it falls short of 180°.
    solution: |
      Run it backward. The energy to spare fixes the largest tilt,

      $$\cos i = 1 - \frac{ {{X}} }{2 \times {{vt}} \times 29.78} \approx {{cl:.5f}} \quad\Rightarrow\quad i \approx {{il:.2f}}°$$

      and the tilt fixes how near the hinge line Mars may be:

      $$\sin\Delta\theta = \frac{\sin b}{\sin i} = \frac{\sin {{bd}}°}{\sin {{il:.2f}}°} \approx {{sl:.3f}}$$

      The sine of an angle and the sine of how far it falls short of 180° are the same, so the sweep has to stop ${{short:.1f}}°$ short, at about ${{thmax:int}}°$. That's a lot of room to give up for ${{bd}}°$ of height.
```

```problem
id: days-we-can-launch
level: 3
cases:
  - {arr: 22 October 2033, L1: 10.6, L2: 11.8, L3: 13.4, U1: 3.465, U2: 3.54, c1: 11.2, c2: 9.7, c3: 9.0, c4: 8.8, c5: 8.9, c6: 9.3, c7: 10.1, c8: 11.2, c9: 12.5, c10: 14.3, c11: 16.4, v1: 3.60, v2: 3.49, v3: 3.44, v4: 3.41, v5: 3.40, v6: 3.40, v7: 3.42, v8: 3.45, v9: 3.48, v10: 3.53, v11: 3.58}
  - {arr: 28 October 2033, L1: 11.5, L2: 12.9, L3: 12.9, U1: 3.435, U2: 3.48, c1: 13.2, c2: 10.8, c3: 9.5, c4: 9.0, c5: 8.9, c6: 9.3, c7: 9.9, c8: 10.8, c9: 12.1, c10: 13.7, c11: 15.7, v1: 3.67, v2: 3.50, v3: 3.41, v4: 3.36, v5: 3.34, v6: 3.34, v7: 3.35, v8: 3.38, v9: 3.41, v10: 3.46, v11: 3.51}
params:
  pc: {choice: [1, 2, 3]}
  pv: {choice: [1, 2]}
derived:
  r: 6778
  vc: sqrt(398600 / r)
  esc: 2 * 398600 / r
  escM: 2 * 42830 / 3790
  tmi: round(1000 * (sqrt(if(pc == 1, L1, if(pc == 2, L2, L3)) + esc) - vc))
  cap: round(1000 * (sqrt(if(pv == 1, U1, U2)^2 + escM) - 4.52))
  vp: vc + tmi / 1000
  Cmax: vp^2 - esc
  vq: 4.52 + cap / 1000
  vmax: sqrt(vq^2 - escM)
  n1: if(c1 < Cmax && v1 < vmax, 1, 0)
  n2: if(c2 < Cmax && v2 < vmax, 1, 0)
  n3: if(c3 < Cmax && v3 < vmax, 1, 0)
  n4: if(c4 < Cmax && v4 < vmax, 1, 0)
  n5: if(c5 < Cmax && v5 < vmax, 1, 0)
  n6: if(c6 < Cmax && v6 < vmax, 1, 0)
  n7: if(c7 < Cmax && v7 < vmax, 1, 0)
  n8: if(c8 < Cmax && v8 < vmax, 1, 0)
  n9: if(c9 < Cmax && v9 < vmax, 1, 0)
  n10: if(c10 < Cmax && v10 < vmax, 1, 0)
  n11: if(c11 < Cmax && v11 < vmax, 1, 0)
  n: n1 + n2 + n3 + n4 + n5 + n6 + n7 + n8 + n9 + n10 + n11
require: Cmax < 13.2 || vmax > 3.5
prompt: |
  An orbiter is to reach Mars on {{arr}}, whichever day it leaves. Here is that row of the porkchop plot, every fourth day.

  | Departure, 2033 | $C_3$ (km²/s²) | $v_\infty$ at Mars (km/s) |
  |:--|:--:|:--:|
  | 30 March | ${{c1:.1f}}$ | ${{v1:.2f}}$ |
  | 3 April | ${{c2:.1f}}$ | ${{v2:.2f}}$ |
  | 7 April | ${{c3:.1f}}$ | ${{v3:.2f}}$ |
  | 11 April | ${{c4:.1f}}$ | ${{v4:.2f}}$ |
  | 15 April | ${{c5:.1f}}$ | ${{v5:.2f}}$ |
  | 19 April | ${{c6:.1f}}$ | ${{v6:.2f}}$ |
  | 23 April | ${{c7:.1f}}$ | ${{v7:.2f}}$ |
  | 27 April | ${{c8:.1f}}$ | ${{v8:.2f}}$ |
  | 1 May | ${{c9:.1f}}$ | ${{v9:.2f}}$ |
  | 5 May | ${{c10:.1f}}$ | ${{v10:.2f}}$ |
  | 9 May | ${{c11:.1f}}$ | ${{v11:.2f}}$ |

  The upper stage, with the orbiter on top, can give ${{tmi}}\,\text{m/s}$ once it's in a circular parking orbit $400\,\text{km}$ up. The orbiter has set aside ${{cap}}\,\text{m/s}$ for one braking burn $400\,\text{km}$ above Mars, which has to leave it on a long ellipse where its speed at that point is $4.52\,\text{km/s}$.

  On how many of these eleven days could you launch?

  (Earth: $R = 6{,}378\,\text{km}$, $\mu = 398{,}600\,\text{km}^3/\text{s}^2$. Mars: $R = 3{,}390\,\text{km}$, $\mu = 42{,}830\,\text{km}^3/\text{s}^2$.)
answer: n
abs: 0.4
hints:
  - The table speaks of $C_3$ and $v_\infty$, and the two vehicles speak of meters per second. Turn each burn into the largest value in its column that it can handle.
  - "Both burns happen at the bottom of a hyperbola, where $v^2 = v_\\infty^2 + 2\\mu/r$. [Patched conics](lesson:interplanetary) has the argument."
solution: |
  The table is in $C_3$ and $v_\infty$ and the vehicles are rated in meters per second, so first turn each rating into a limit on its column. Both burns are made at the bottom of a hyperbola, where $v^2 = v_\infty^2 + 2\mu/r$.

  The upper stage starts from the circular speed, $7.669\,\text{km/s}$, and can reach $7.669 + {{tmi}}/1{,}000 = {{vp:.3f}}\,\text{km/s}$. At that radius $2\mu/r = {{esc:.2f}}$, so

  $$C_{3,\max} = {{vp:.3f}}^2 - {{esc:.2f}} \approx {{Cmax:.1f}}\,\text{km}^2/\text{s}^2$$

  The orbiter may come through its low point at no more than $4.52 + {{cap}}/1{,}000 = {{vq:.3f}}\,\text{km/s}$. There $2\mu/r = {{escM:.2f}}$, so

  $$v_{\infty,\max} = \sqrt{ {{vq:.3f}}^2 - {{escM:.2f}} } \approx {{vmax:.2f}}\,\text{km/s}$$

  Now go down the table and keep the days that pass both. That leaves ${{n}}$ of them, and they're next to each other, so they make one launch period. On the day before it opens the orbiter would come in to Mars too fast, and on the day after it closes the trip asks for more $C_3$ than the upper stage has.
```

```problem
id: long-way-or-short-way
level: 3
cases:
  - {flip: 0}
  - {flip: 1}
params:
  s1: {range: [138, 158], step: 1}
  s2: {range: [204, 226], step: 1}
  C1: {range: [8.6, 13], step: 0.2}
  C2: {range: [9.4, 15.4], step: 0.2}
  w1: {range: [3.0, 3.9], step: 0.05}
  w2: {range: [2.6, 3.4], step: 0.05}
  m10: {range: [2800, 3800], step: 100}
  sl: {range: [55, 75], step: 5}
  ve: {range: [3100, 3200], step: 20}
derived:
  sa: if(flip == 1, s2, s1)
  sb: if(flip == 1, s1, s2)
  Ca: if(flip == 1, C2, C1)
  Cb: if(flip == 1, C1, C2)
  wa: if(flip == 1, w2, w1)
  wb: if(flip == 1, w1, w2)
  escM: 2 * 42830 / 3790
  M1: m10 - sl * (C1 - 10)
  M2: m10 - sl * (C2 - 10)
  d1: 1000 * (sqrt(w1^2 + escM) - 4.6)
  d2: 1000 * (sqrt(w2^2 + escM) - 4.6)
  k1: M1 * exp(-d1 / ve)
  k2: M2 * exp(-d2 / ve)
  gain: k2 - k1
  size: abs(gain)
require: [size > 40, C2 > C1 + 0.3, w1 > w2 + 0.08]
prompt: |
  Two trips to Mars are on the table for the same orbiter, and the project can't agree on whether to fly the Type I or the Type II.

  | | Trip A | Trip B |
  |:--|:--:|:--:|
  | Angle swept around the Sun | ${{sa}}°$ | ${{sb}}°$ |
  | $C_3$ (km²/s²) | ${{Ca:.1f}}$ | ${{Cb:.1f}}$ |
  | $v_\infty$ at Mars (km/s) | ${{wa:.2f}}$ | ${{wb:.2f}}$ |

  The rocket can send ${{m10}}\,\text{kg}$ to $C_3 = 10\,\text{km}^2/\text{s}^2$, and ${{sl}}\,\text{kg}$ less for every $\text{km}^2/\text{s}^2$ above that (or more, for every one below). Whatever it can send, the orbiter will use, and part of it is propellant. The orbiter brakes once, $400\,\text{km}$ above Mars, into an ellipse where its speed at that point is $4.6\,\text{km/s}$. Its exhaust velocity is ${{ve}}\,\text{m/s}$.

  How many more kilograms would be in orbit around Mars, after the burn, if they flew the Type II? Make it negative if the Type I puts more there. (Mars: $R = 3{,}390\,\text{km}$, $\mu = 42{,}830\,\text{km}^3/\text{s}^2$.)
answer: gain
unit: kg
abs: 15
hints:
  - Follow the mass. How much leaves the Earth on each trip, and what fraction of it is still there after the braking burn?
  - The burn is the speed at the bottom of the arrival hyperbola less $4.6\,\text{km/s}$, and the [rocket equation](lesson:rocket-equation) turns it into a mass.
solution: |
  One trip asks more of the rocket and the other more of the orbiter, and $C_3$ and $v_\infty$ can't be added up. Kilograms in orbit can, so follow the mass all the way. The Type II is the one that sweeps more than 180°, here ${{s2}}°$.

  At the start the rocket sends ${{M2:int}}\,\text{kg}$ on the Type II and ${{M1:int}}\,\text{kg}$ on the Type I.

  At Mars the orbiter comes through its low point at $\sqrt{v_\infty^2 + 2\mu/r}$, with $2\mu/r = {{escM:.2f}}\,\text{km}^2/\text{s}^2$ at $r = 3{,}790\,\text{km}$, and has to come down to $4.6\,\text{km/s}$. That's a burn of ${{d2:int}}\,\text{m/s}$ on the Type II and ${{d1:int}}\,\text{m/s}$ on the Type I. What's left after it is $m_0\,e^{-\Delta v/v_e}$:

  $$\begin{aligned} \text{Type II:}\quad & {{M2:int}} \times e^{-{{d2:int}}/{{ve}} } \approx {{k2:int}}\,\text{kg} \\ \text{Type I:}\quad & {{M1:int}} \times e^{-{{d1:int}}/{{ve}} } \approx {{k1:int}}\,\text{kg} \end{aligned}$$

  So the Type II changes the mass in orbit by about ${{gain:int}}\,\text{kg}$. It takes a few months longer to get there, and for an orbiter that seldom matters, so I'd go with the kilograms.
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
