---
id: lab-gps-solver
title: "Lab: Solve a GPS Fix"
summary: Turning a handful of noisy pseudoranges into a position, one Gauss–Newton step at a time, and seeing why
  satellite geometry decides the accuracy.
kind: lab
minutes: 120
prereqs:
  - gnss
  - optimization
exercises:
  - gnss
  - probability-noise
  - approximations
objectives:
  - Find a receiver's clock error from one range more than its position needs
  - Run Gauss–Newton iterations from the center of the Earth to a position fix, and say how many are enough
  - Read the geometry matrix, write its rows from the satellites' places in the sky, and explain its column of ones
  - Relate satellite geometry to dilution of precision, and predict position scatter as σ times a DOP
  - Test a measured scatter against the predicted one
  - Work out what happens to the fix if the receiver clock is not solved for
practice:
  - finish-the-flat-sky
  - rocket-sled
  - one-iteration
  - clear-the-trees
  - bunched-satellites
  - supplier-claims
  - a-clock-held-wrong
terms:
  - gauss-newton
  - geometry-matrix
  - automatic-differentiation
  - monte-carlo-method
notes: SIM LAB. Widgets gps-flatland (2-D, clock-bias slider, auto flatland-fix) and gps-solver (views iterate /
  geometry / montecarlo; jax-js jacfwd + linalg + vmap with an analytic TypeScript fallback; auto gps-converged,
  gps-low-dop, gps-high-dop, gps-clock). Units in the simulator are km with the clock bias as c·b in km. Hidden
  truth c·b = 64.2 km (≈ 214 µs).
---

Light covers 30 centimeters in one nanosecond. A GPS receiver works out how far away each satellite is by timing its signal, so a clock that's wrong by a nanosecond puts 30 cm of error into the distance, and one that's wrong by a microsecond puts in 300 m.

The satellites carry atomic clocks. A phone doesn't. Its quartz oscillator is good to roughly one part in a million, so it drifts by about a microsecond every second, and when you first switch it on it knows the time only to within milliseconds, which is hundreds of kilometers of range. And yet the dot on the map lands on the right side of the street.

The way out, from [How GPS Works](lesson:gnss), is to stop trusting the receiver's clock and make its error a fourth unknown, solved for along with the position. In this lab you'll do that yourself, first by hand in a world flat enough to draw, then with a real solver in three dimensions.

## Flatland

Put the receiver on a plane, at an unknown position $\mathbf{x}$, with a few transmitters around it at known positions $\mathbf{t}_i$. Each transmitter sends out a signal stamped with the exact time it left. The receiver notes when the signal arrives, by its *own* clock, subtracts the sending time and multiplies by $c$. With a perfect clock that would be the distance. But the clock is off by some amount $b$, so every distance it works out is off by the same $c\,b$:

$$\rho_i = \lVert \mathbf{t}_i - \mathbf{x}\rVert + c\,b$$

That's why it's called a [[pseudorange]] and not a range. It's the true distance plus a term that's the same for every transmitter, because there's only one clock, so every pseudorange is too long (or too short) by the same $c\,b$.

That suggests a way to find $b$: guess it. Subtract the guess from every pseudorange and draw a circle of the remaining radius around each transmitter. The right guess leaves the true distances, and the circles all pass through the receiver. A wrong guess leaves every circle too big, or too small, by the same amount, and they don't meet.

:::think
In the plane, how many unknowns does the receiver have? So how many transmitters does it need? And why should three circles meeting at a point reveal the clock error as well as the position?

---

Three: $x$, $y$ and $b$. Two circles in a plane meet somewhere (if their radii are large enough) whatever we guessed for the clock, so two transmitters tell us nothing about $b$. A *third* circle passing through the same point is a coincidence that happens only for the right $b$: three equations for three unknowns. In three dimensions the same count gives four unknowns and four satellites.
:::

::::step[Find the clock error]{auto="flatland-fix"}
:::sim[In the simulator]
Slide the guessed clock error $c\,b$ until the three circles pass through one point. The cross marks the best meeting point, and the plot below it shows how badly the circles miss for every guess; the bottom of its V is the answer. When the miss is under 1 km with no noise added, the cross turns green and the step ticks itself.

::widget{name="gps-flatland"}
:::

Then make it harder. Turn the range noise up to 2 km, switch to four transmitters, and find the guess that makes the miss smallest. Do the circles ever meet exactly now? Reveal the true position and compare.

::measure{id="flat-miss" label="Smallest RMS miss with four transmitters and σ = 2 km" unit="km"}
::::

With three transmitters there's always a guess that makes the circles meet exactly, noise or not, since there are as many measurements as unknowns. But with noise it's the wrong point, and the neat meeting gives no hint of it. With four, the noisy circles never quite meet, and the best you can do is the point, and the clock error, that misses them all by the least. That's least squares, and every receiver does it.

```problem
id: rocket-sled
level: 2
params:
  L: {choice: [6000, 9000, 12000, 15000]}
  frac: {range: [0.12, 0.88], step: 0.01}
  jit: {int: [0, 49]}
  cb: {range: [-1500, 1500], step: 7}
derived:
  x: round(L * frac) + jit
  r1: x + cb
  r2: L - x + cb
  sum: r1 + r2
  excess: sum - L
  half: excess / 2
  us: half / 299.792458
require: [abs(cb) > 150, r1 > 100, r2 > 100]
prompt: |
  A rocket sled runs along a straight track ${{L}}\,\text{m}$ long. A radio beacon stands at each end, and the two beacons keep perfect time together. The sled's receiver has a clock of its own, which nobody has set. As the sled goes by the cameras, the receiver works out a distance of ${{r1}}\,\text{m}$ to the south beacon and ${{r2}}\,\text{m}$ to the north one.

  By how many microseconds is the sled's clock ahead of the beacons' time? Make the answer negative if it's behind.
answer: us
unit: µs
tolerance: 0.02
hints:
  - The sled is on the track, between the two beacons. What should the two distances add up to?
solution: |
  Wherever the sled is, its true distances to the two ends must add up to the length of the track. These add up to ${{r1}} + {{r2}} = {{sum}}\,\text{m}$, which is off by ${{excess}}\,\text{m}$.

  The clock puts the same error into both, so each is off by half of that, $c\,b = {{half}}\,\text{m}$. A clock that's ahead reads the arrival too late and makes the ranges too long, so a positive $c\,b$ means ahead, and

  $$ b = \frac{ {{half}}\,\text{m} }{299.8\,\text{m}/\mu\text{s} } \approx {{us:3}}\,\mu\text{s} $$

  Take the same ${{half}}\,\text{m}$ off the first reading and the sled is ${{x}}\,\text{m}$ from the south end. On a line there are two unknowns, the place and the clock, so two beacons do what three did in the plane and four satellites do in space.
```

## Four unknowns and Gauss–Newton

Now the real thing. In three dimensions there are four unknowns, and I'll stack them into one vector, $\mathbf{p} = (x, y, z, c\,b)$. For any guess we can predict each satellite's pseudorange:

$$\hat\rho_i(\mathbf{p}) = \lVert \mathbf{s}_i - \mathbf{x}\rVert + c\,b$$

Here $\mathbf{s}_i$ is the satellite's position, which it broadcasts, and the hat marks a prediction, to keep it apart from the measured $\rho_i$.

If this model were linear in the unknowns, one least-squares solve would finish the job. It isn't, because a distance is the square root of a sum of squares. So we guess, pretend the model is linear near the guess, solve for a correction, and repeat from the better guess.

Here's the linear part. Nudge the unknowns by a small $\Delta\mathbf{p}$. Each prediction changes by its slope with respect to each unknown times that unknown's nudge, summed over the four. Put the slopes in a matrix $H$, one row per satellite and one column per unknown, and

$$\hat{\boldsymbol\rho}(\mathbf{p} + \Delta\mathbf{p}) \approx \hat{\boldsymbol\rho}(\mathbf{p}) + H\,\Delta\mathbf{p}, \qquad H_{ij} = \frac{\partial\hat\rho_i}{\partial p_j}$$

$H$ is the [[jacobian]] of the model. The nudge has to explain the residuals, the misfits $\mathbf{r} = \boldsymbol\rho - \hat{\boldsymbol\rho}(\mathbf{p})$ between what we measured and what we predicted, so we want $H\,\Delta\mathbf{p}$ as close to $\mathbf{r}$ as it can get.

With more satellites than unknowns it can't match every residual, and we've been here before: it's the line through three points in [the lesson on probability, noise and least squares](lesson:probability-noise), with $H$ in place of that lesson's $A$ and $\Delta\mathbf{p}$ in place of the line's coefficients. The same [[least-squares]] problem, then. We choose $\Delta\mathbf{p}$ to minimize

$$\lVert\mathbf{r} - H\,\Delta\mathbf{p}\rVert^2 = \sum_i \Big(r_i - \sum_j H_{ij}\,\Delta p_j\Big)^2$$

At the minimum, the derivative with respect to each component $\Delta p_k$ is zero. Differentiating, each squared bracket gives twice itself times $-H_{ik}$, so after dropping the $-2$ the condition says that column $k$ of $H$, dotted with the misfit vector, is zero. The columns of $H$ are the rows of $H^\mathsf{T}$, so the four conditions together are

$$H^\mathsf{T}(\mathbf{r} - H\,\Delta\mathbf{p}) = 0$$

which is that lesson's $A^\mathsf{T}(\mathbf{y} - A\mathbf{p}) = 0$ in new letters: the normal equations. Multiply out and move one term across:

:::key[One Gauss–Newton step]
$$H^\mathsf{T} H\,\Delta\mathbf{p} = H^\mathsf{T}\mathbf{r}, \qquad \mathbf{p} \leftarrow \mathbf{p} + \Delta\mathbf{p}$$
:::

Then repeat from the new guess, with a new $H$, since the slopes are a little different there. That loop is the [[gauss-newton]]. It's the calculation sketched in [How GPS Works](lesson:gnss), where the matrix was called $G$.

In the simulator nobody wrote $H$ out by hand. The jax-js library computes it by [[automatic-differentiation]] (`jacfwd`): it runs the pseudorange model once per unknown, carrying the derivative along through every subtraction, square and square root by the chain rule. Then `linalg.solve` solves the normal equations. If jax-js can't load in your browser, a note says so and a hand-written Jacobian takes over; the numbers are identical.

The simulator works in kilometers, and it carries the clock bias as the distance $c\,b$, also in kilometers, so that all four unknowns share a unit. To turn it back into time, divide by $c$: $c\,b = 64\,\text{km}$ is $64\,\text{km} / 299{,}792\,\text{km/s} \approx 213\,\mu\text{s}$.

::::step[Why a fourth satellite]
Count again, in three dimensions. A satellite and its range put the receiver somewhere on a sphere. Three spheres meet in two points at most, one of them usually far out in space, so three satellites would do if the receiver's clock were perfect. It isn't, and its error changes every sphere's radius by the same amount: a fourth unknown, which needs a fourth satellite. Each satellite beyond four adds redundancy, which least squares turns into accuracy.
::::

::::step[Step the solver to a fix]{auto="gps-converged"}
:::sim[In the simulator]
The solver starts from the worst sensible guess, the center of the Earth with zero clock error. Press **Step**, one update at a time, and watch three things: the residual bars, which show how far each measured pseudorange is from the predicted one; the proposed update $\Delta\mathbf{x}$; and the plot of position error, on a logarithmic scale. Keep stepping until the solver reports *converged*, and the step ticks itself.

::widget{name="gps-solver" view="iterate"}
:::

Write down the position error after each step. It should fall from 6,400 km to about 1,300 km, then to a few tens of kilometers, then to tens of meters, and then stop at a few meters. That's the floor set by the noise, and no more stepping gets under it.
::::

Why so clumsy at first and so quick at the end? On the scale of the Earth the model is strongly curved, so the straight-line picture each step relies on is poor, and the early steps are big and rough. Once the guess is close, the linearization is excellent, and the steps get better very fast. You can see it in the errors you wrote down. The first step cut the error by a factor of about five, the next by about 30 and the one after by about 800, each factor roughly the square of the one before, until the noise floor stopped it. This is the quadratic convergence of [[newtons-method]], in which the number of correct digits roughly doubles each step, and it's why a receiver needs only a handful of iterations from a cold start, and only one per update once it's tracking, starting from its last fix.

```problem
id: clock-range-error
level: 1
quick: true
params:
  dt: {log: [2, 900], sig: 2}
derived:
  cl: 299792458
  err: cl * dt * 1e-9
prompts:
  - |
    A receiver's clock is off by ${{dt}}\,\text{ns}$. How big a range error does that put into every pseudorange, in meters?
  - |
    A receiver mistimes signal arrivals by ${{dt}}\,\text{ns}$. How many meters too long are its pseudoranges?
answer: err
unit: m
hint: Multiply the time error by the speed of light, $c \approx 3\times10^8\,\text{m/s}$.
solution: |
  The receiver turns a travel time into a distance by multiplying by $c$, so a timing error $\delta t$ turns into a range error $c\,\delta t$:

  $$c\,\delta t = 2.998\times10^{8} \times {{dt}}\times10^{-9} = {{err:3}}\,\text{m}$$

  That's about 30 cm for every nanosecond. And it's the same error in every satellite's pseudorange, which is what lets the receiver solve for it.
```

```problem
id: newton-step-1d
level: 2
params:
  h: {range: [19000, 23000], step: 500}
  xt: {range: [3000, 9000], step: 500}
  x0: {range: [4000, 8000], step: 1000}
require: abs(x0 - xt) >= 1000
derived:
  rho: round(sqrt(xt^2 + h^2))
  f0: sqrt(x0^2 + h^2)
  d: x0 / f0
  r0: rho - f0
  x1: x0 + r0 / d
prompt: |
  Here's a one-dimensional toy GPS. A receiver lies somewhere on a straight line, at position $x$ (km). A satellite hangs ${{h}}\,\text{km}$ above the point $x = 0$, so the range is $f(x) = \sqrt{x^2 + h^2}$. The receiver measures a range of ${{rho}}\,\text{km}$ (with no clock error). Starting from the guess $x_0 = {{x0}}\,\text{km}$, take *one* Newton step. What is $x_1$, in km?
answer: x1
unit: km
hints:
  - The derivative is $f'(x) = x / \sqrt{x^2 + h^2}$.
  - $x_1 = x_0 + \big(\rho - f(x_0)\big) / f'(x_0)$.
solution: |
  First predict the range from the guess: $f(x_0) = \sqrt{ {{x0}}^2 + {{h}}^2 } = {{f0:6}}\,\text{km}$. The residual, measured minus predicted, is $\rho - f(x_0) \approx {{r0:.1f}}\,\text{km}$.

  The slope of the range at the guess is $f'(x_0) = {{x0}} / {{f0:6}} \approx {{d:5}}$. A Newton step moves by the residual divided by the slope:

  $$x_1 = x_0 + \frac{\rho - f(x_0)}{f'(x_0)} = {{x0}} + \frac{ {{r0:.1f}} }{ {{d:5}} } \approx {{x1:4}}\,\text{km}$$

  The true position was ${{xt}}\,\text{km}$. Notice how small the slope is. The satellite is nearly overhead, so sliding along the line barely changes the range, and a small residual calls for a big step to explain it. That's poor geometry, in one dimension.
```

```problem
id: one-iteration
level: 3
params:
  v: {choice: [250, 900, 2500, 7600]}
  r: {range: [20500, 25000], step: 500}
  dt: {choice: [1, 2, 5, 10]}
  X: {choice: [0.2, 0.5, 1, 2]}
derived:
  e: v * dt
  miss: e^2 / (2 * r * 1000)
  emax: sqrt(2 * r * 1000 * X)
  T: emax / v
require: [miss > 0.002, T > 0.4, T < 60]
prompt: |
  A receiver that's already tracking starts each new solution from its last fix, so its first guess is wrong by about as far as the vehicle has moved since then. How much does it cost to stop after one iteration?

  Take the worst case for one satellite, at a distance $r$. The guess is off by a distance $e$ straight across the line of sight. The row of $H$ says that such a move doesn't change the range at all.
steps:
  - ask: |
      The range does change a little. By how much, when $e$ is far smaller than $r$? Give the first term that isn't zero.
    lhs: \delta\rho
    answer: e^2 / (2 * r)
    vars: {e: [500, 2000], r: [20000, 25000]}
    symbols: {e: e}
    catch:
      - {answer: sqrt(r^2 + e^2) - r, say: "That's exact. Now use the fact that e is far smaller than r, and expand the root."}
      - {answer: e^2 / r, say: "Look again at the first-order term of a square root."}
      - {answer: e^2 / (2 * r^2), say: "That's the change as a fraction of r. Check the units."}
    hints:
      - Pythagoras gives the new range. Take $r$ out of the root and use the binomial approximation.
    solution: |
      The line of sight and the move are at right angles, so the new range is $\sqrt{r^2 + e^2}$. Take $r$ outside and use $\sqrt{1 + u} \approx 1 + u/2$, from [the approximations lesson](lesson:approximations):

      $$\sqrt{r^2 + e^2} = r\sqrt{1 + \frac{e^2}{r^2}} \approx r + \frac{e^2}{2r}$$

      The extra $e^2/2r$ is what the straight-line picture leaves out. The square in it is why the steps get better so fast.
  - ask: |
      A vehicle moving at ${{v}}\,\text{m/s}$ gets a fix every ${{dt}}\,\text{s}$, and the satellite is ${{r}}\,\text{km}$ away. By how many meters is the predicted range wrong after one iteration, at worst?
    answer: miss
    unit: m
    tolerance: 0.03
    hints:
      - How far does the vehicle go between two fixes?
    solution: |
      Between fixes it moves ${{v}}\times{{dt}} = {{e}}\,\text{m}$. With $r$ in meters too,

      $$\delta\rho = \frac{e^2}{2r} = \frac{ {{e}}^2 }{2\times{{r}}\times10^3} \approx {{miss:3}}\,\text{m}$$
  - ask: |
      You're willing to let this error reach ${{X}}\,\text{m}$, so that it's lost in the noise of the pseudoranges. What's the longest time, in seconds, you can leave between fixes and still get away with one iteration each?
    answer: T
    unit: s
    tolerance: 0.03
    solution: |
      Turn the formula around for the largest move, $e = \sqrt{2r\,\delta\rho} = \sqrt{2\times{{r}}\times10^3\times{{X}}} \approx {{emax:4}}\,\text{m}$, and divide by the speed:

      $$\frac{ {{emax:4}} }{ {{v}} } \approx {{T:3}}\,\text{s}$$

      The time goes only as the square root of the error you allow. In practice a receiver also knows its velocity and moves its last fix along before it starts, so the guess is much better than this and one iteration goes further.
```

## Reading the geometry matrix

The matrix the solver builds at every step is $H$, the [[geometry-matrix]]. Its rows have a simple form, and it's worth finding that form in the numbers before we see why it has to be so.

::::step[Read the geometry matrix]
In the solver from the last section, look at the matrix after the fix has converged. The frame has $x$ east, $y$ north and $z$ up at the receiver.

1. Find the satellite highest in the sky. Its row should have a third entry, the one in the U (up) column, close to $-1$.
2. For any row, square the first three entries and add them. The sum should be 1.
3. The last column is all ones. That column belongs to the clock.
4. Restart and look at the matrix at iteration 0, from the center of the Earth. The rows are different, but they're still unit vectors (with a minus sign), now the directions from the center instead of from the receiver.
::::

Here's why. Move the receiver a little, by $\Delta\mathbf{x}$. To first order, its distance to a satellite 20,000 km away changes only by the part of the move along the line of sight, $\hat{\mathbf{u}}_i\cdot\Delta\mathbf{x}$, with $\hat{\mathbf{u}}_i$ the unit vector toward satellite $i$, and a move toward the satellite shortens the range. So row $i$ is

$$H_i = \begin{bmatrix} -\hat{\mathbf{u}}_i^\mathsf{T} & 1 \end{bmatrix}$$

as in [How GPS Works](lesson:gnss). That's why the first three entries square and add to 1, and why the satellite overhead has $-1$ under "up".

A satellite's place in the sky is usually given as two angles: its elevation $\varepsilon$ above the horizon, and its azimuth $a$, measured around the horizon from north toward east. Those two are enough to write down the whole row.

:::think
What's the entry under E, the east column?

```formula
lhs: H_{iE}
answer: -cos(eps) * sin(a)
vars: {eps: [0.2, 1.3], a: [0.2, 1.3]}
symbols: {eps: \varepsilon}
catch:
  - answer: cos(eps) * sin(a)
    say: Take a satellite due east, low on the horizon. If you step east, does its range grow or shrink?
  - answer: -cos(eps) * cos(a)
    say: That's the north entry. The azimuth is counted from north, so a satellite due east has a = 90°.
  - answer: -sin(a)
    say: That's right on the horizon. What does this entry become when the satellite is straight overhead?
```

---

The unit vector toward the satellite has a level part of length $\cos\varepsilon$ and a part $\sin\varepsilon$ straight up. The level part points along the azimuth, so $\sin a$ of it is east and $\cos a$ of it is north. Every entry gets the minus sign, because a step toward the satellite shortens the range:

$$H_i = \begin{bmatrix} -\cos\varepsilon\sin a & -\cos\varepsilon\cos a & -\sin\varepsilon & 1 \end{bmatrix}$$

Square the first two and add them and you get $\cos^2\varepsilon$, and the third brings the sum up to 1, as you found in the simulator.
:::

That leaves the last column, the one for the clock.

:::think
Why is every entry in the clock column exactly 1? And what would happen to $H^\mathsf{T}H$ if two satellites lay in exactly the same direction?

---

Add 1 km to the clock bias and every pseudorange gets exactly 1 km longer, wherever its satellite is, so $\partial\rho_i/\partial(c\,b) = 1$ in every row.

Two satellites in the same direction give two identical rows, and the second tells us nothing new about *direction*, only the same thing again. With just four satellites that's fatal: $H$ has rank 3, $H^\mathsf{T}H$ is singular, and there's no fix. Rows that are only nearly identical make $H^\mathsf{T}H$ nearly singular, and that's the next section.
:::

```problem
id: pseudorange-partial
type: expression
level: 2
vars: {sx: [12000, 20000], sy: [-9000, 9000], sz: [15000, 25000], x: [-50, 50], y: [-50, 50], z: [6300, 6400], cb: [-100, 100]}
symbols: {sx: s_x, sy: s_y, sz: s_z, cb: 'c\,b'}
lhs: \frac{\partial\rho}{\partial x}
catch:
  - {answer: (sx - x) / sqrt((sx - x)^2 + (sy - y)^2 + (sz - z)^2), say: "Check the sign. If x grows toward the satellite, does the range get longer?"}
prompt: |
  The pseudorange model is $\rho = \sqrt{(s_x - x)^2 + (s_y - y)^2 + (s_z - z)^2} + c\,b$. Find $\partial\rho/\partial x$. (Not every symbol has to appear in it.)
answer: -(sx - x) / sqrt((sx - x)^2 + (sy - y)^2 + (sz - z)^2)
answerTex: -\frac{s_x - x}{\lVert \mathbf{s} - \mathbf{x}\rVert}
solution: |
  The clock term doesn't depend on $x$, so only the square root matters. Differentiate it with the chain rule: the square root gives one over twice itself, the square gives $2(s_x - x)$, and the inside, $s_x - x$, gives $-1$:

  $$\frac{\partial\rho}{\partial x} = \frac{1}{2\lVert\mathbf{s}-\mathbf{x}\rVert}\cdot 2(s_x - x)\cdot(-1) = -\frac{s_x - x}{\lVert \mathbf{s} - \mathbf{x}\rVert}$$

  That's minus the $x$ component of the unit vector from the receiver toward the satellite, which makes sense: move toward a satellite and its range gets shorter. Put it together with $\partial\rho/\partial(c\,b) = 1$ and you have one row of the geometry matrix.
```

## Dilution of precision

Now put independent noise, of standard deviation $\sigma$, on every pseudorange. How far off is the fix?

Near the answer, the solver's correction $\Delta\mathbf{p} = (H^\mathsf{T}H)^{-1}H^\mathsf{T}\mathbf{r}$ is a fixed matrix, $W = (H^\mathsf{T}H)^{-1}H^\mathsf{T}$, times the residuals, and the noise rides in on the residuals. So each component of the fix is a weighted sum of noisy pseudoranges, weighted by one row of $W$.

Independent errors add in variance with the squared weights (the [root-sum-square rule](lesson:probability-noise), $\sigma_f^2 = \sum_i w_i^2\sigma^2$), so each component's variance is $\sigma^2$ times the sum of the squares of its row of $W$, which is a diagonal entry of $WW^\mathsf{T}$. The off-diagonal entries are the covariances, and the whole [[covariance]] matrix is $\sigma^2 WW^\mathsf{T}$. Since $H^\mathsf{T}H$ and its inverse are symmetric, $W^\mathsf{T} = H(H^\mathsf{T}H)^{-1}$, and the middle of the product cancels:

$$WW^\mathsf{T} = (H^\mathsf{T}H)^{-1}\,H^\mathsf{T}H\,(H^\mathsf{T}H)^{-1} = (H^\mathsf{T}H)^{-1}$$

So, as in [How GPS Works](lesson:gnss),

$$\operatorname{cov}(\Delta\mathbf{p}) = \sigma^2\,(H^\mathsf{T}H)^{-1} = \sigma^2 Q$$

The quality of the ranging, $\sigma$, and the geometry, $Q$, have come apart, and $Q$ depends on nothing but the directions to the satellites.

The [[dilution-of-precision]] figures are square roots of sums of diagonal elements of $Q$, in the order east, north, up and clock:

$$\text{HDOP} = \sqrt{Q_{EE} + Q_{NN}}, \quad \text{VDOP} = \sqrt{Q_{UU}}, \quad \text{PDOP} = \sqrt{Q_{EE} + Q_{NN} + Q_{UU}}, \quad \text{GDOP} = \sqrt{\operatorname{tr} Q}$$

Each is a multiplier: the horizontal error is $\approx \sigma \cdot \text{HDOP}$, and the 3-D error is $\approx \sigma \cdot \text{PDOP}$.

:::example[The textbook best four-satellite sky]
Put one satellite straight overhead and three on the horizon, 120° apart. What are the HDOP, VDOP and GDOP? Guess first which comes out worse, horizontal or vertical.

---

All the DOPs come out of $Q = (H^\mathsf{T}H)^{-1}$, and $H$ comes from the directions, so we start by writing down its rows, $(-\hat{\mathbf{u}}^\mathsf{T}, 1)$. The overhead satellite gives $(0, 0, -1, 1)$, and a satellite on the horizon at azimuth $a$ (measured from north toward east) gives $(-\sin a, -\cos a, 0, 1)$.

Entry $(j, k)$ of $H^\mathsf{T}H$ adds up, over the satellites, entry $j$ times entry $k$ of each row. For three azimuths 120° apart, $\sum \sin^2 a = \sum\cos^2 a = \tfrac32$, while $\sum\sin a$, $\sum\cos a$ and $\sum\sin a\cos a$ all vanish, and the overhead satellite has nothing under east or north. So $H^\mathsf{T}H$ splits into a horizontal block $\tfrac32 I$ and an (up, clock) block, in which "up" gets 1 from the overhead satellite, the clock gets 1 from each of the four, and the cross term is $-1$, from the overhead satellite alone:

$$\begin{bmatrix} 1 & -1 \\ -1 & 4 \end{bmatrix}, \qquad \text{inverse} = \frac{1}{3}\begin{bmatrix} 4 & 1 \\ 1 & 1 \end{bmatrix}.$$

(The determinant is 3: swap the diagonal entries, flip the signs of the off-diagonal ones, and divide.) The horizontal block inverts to $\tfrac23 I$, so $Q_{EE} = Q_{NN} = \tfrac23$, and the other block gives $Q_{UU} = \tfrac43$ and $Q_{tt} = \tfrac13$:

$$\text{HDOP} = \sqrt{4/3} \approx 1.15, \quad \text{VDOP} \approx 1.15, \quad \text{GDOP} = \sqrt{3} \approx 1.73.$$

Horizontal and vertical come out the same here. Now notice the off-diagonal $-1$ that couples *up* and *clock*. The overhead satellite's row has $-1$ under "up" and $+1$ under "clock", so to that satellite, moving down and advancing the clock look alike: both lengthen its pseudorange by the same amount. Only low satellites, whose rows have almost nothing under "up", can tell the two apart.
:::

::::step[Make a good sky]{auto="gps-low-dop"}
:::sim[In the simulator]
Drag satellites on the sky plot, or change how many there are, until GDOP is below 2. More satellites help, but even all eight in this sky leave GDOP above 2: where they are matters more than how many. If you're stuck, spread them around the horizon and keep one high. The step ticks itself.

::widget{name="gps-solver" view="geometry"}
:::
::::

::::step[Make a bad sky]{auto="gps-high-dop"}
In the same simulator, bunch the satellites into one patch of sky until GDOP climbs above 10 (with four satellites selected first, that's three drags at most; **Default sky** puts them back). Watch which DOP grows fastest, and which rows of the matrix start to look alike.
::::

Which DOP went first depends on the patch you chose. One bad sky is common enough to be worth doing by hand, though, and it's the one you see from the bottom of a street or from a clearing in the woods, where everything low is cut off. Take the sky of the worked example and lift the three low satellites off the horizon to an elevation $\varepsilon$, still 120° apart, with the fourth one overhead as before.

The sums over the three azimuths vanish as they did there, so east and north still separate from the rest. What changes is the (up, clock) block. Write $s = \sin\varepsilon$. The four rows have $-1, -s, -s, -s$ under "up" and a 1 each under "clock", so the block is

$$\begin{bmatrix} 1 + 3s^2 & -(1 + 3s) \\ -(1 + 3s) & 4 \end{bmatrix}$$

:::think
Find the VDOP of this sky.

```formula
lhs: \text{VDOP}
answer: 2 / (sqrt(3) * (1 - s))
vars: {s: [0.1, 0.9]}
catch:
  - answer: 4 / (3 * (1 - s)^2)
    say: That's the variance, Q_UU. The VDOP is its square root.
  - answer: sqrt((1 + 3 * s^2) / 3) / (1 - s)
    say: That's the clock's entry. The inverse of a 2 by 2 matrix swaps the two on the diagonal.
```

---

The determinant is $4(1 + 3s^2) - (1 + 3s)^2 = 3 - 6s + 3s^2$, and that's a perfect square, $3(1 - s)^2$. In the inverse the two diagonal entries change places, so the 4 ends up under "up":

$$Q_{UU} = \frac{4}{3(1 - s)^2} \qquad\Longrightarrow\qquad \text{VDOP} = \frac{2}{\sqrt3\,(1 - s)}$$

With the satellites on the horizon $s = 0$ and it gives the 1.15 we had. Lift them to 30° and it has doubled, to 2.3. At 60° it's 8.6. The horizontal block only picks up a factor $\cos^2\varepsilon$, so HDOP is $1.15/\cos\varepsilon$, which is still no more than 2.3 at 60°. The height goes long before the map position does.
:::

:::rule[Reading DOP]
Values below about 2 are excellent, 2 to 5 good, 5 to 10 moderate, 10 to 20 fair, and above 20 the fix is barely worth using. With a full constellation and an open sky, HDOP is around 1 and VDOP around 1.5. VDOP is almost always the worse of the two, because every satellite the receiver can see is above it. Streets between tall buildings, and canyons, block the low satellites first, and those are the ones that keep DOP small.
:::

```problem
id: dop-position-error
level: 2
quick: true
params:
  sg: {range: [1, 6], step: 0.5}
  hd: {range: [0.8, 2.5], step: 0.1}
  vd: {range: [1.2, 4], step: 0.1}
derived:
  pd: sqrt(hd^2 + vd^2)
  err: sg * pd
prompt: |
  Each pseudorange has a 1-σ error of ${{sg}}\,\text{m}$. The receiver reports HDOP $= {{hd}}$ and VDOP $= {{vd}}$. What is the 1-σ 3-D position error, in meters?
answer: err
unit: m
hint: The 3-D figure is PDOP. HDOP² and VDOP² are sums of different diagonal entries of the same matrix, so $\text{PDOP}^2 = \text{HDOP}^2 + \text{VDOP}^2$.
solution: |
  First combine the two DOPs. HDOP² and VDOP² add up to the sum of the three position entries on the diagonal of $Q$, which is PDOP²:

  $$\text{PDOP} = \sqrt{ {{hd}}^2 + {{vd}}^2 } = {{pd}}$$

  Then multiply by the ranging error: the 3-D error is $\sigma \cdot \text{PDOP} = {{sg}} \times {{pd}} \approx {{err:3}}\,\text{m}$.
```

```problem
id: error-budget-hdop
level: 3
params:
  s1: {range: [0.5, 2], step: 0.1}
  s2: {range: [1, 5], step: 0.5}
  s3: {range: [0.3, 1.5], step: 0.1}
  hd: {range: [0.8, 2.0], step: 0.1}
derived:
  uere: sqrt(s1^2 + s2^2 + s3^2)
  hor: uere * hd
prompt: |
  A single-frequency receiver has this pseudorange error budget (1 σ, independent): satellite clock and orbit ${{s1}}\,\text{m}$, ionosphere ${{s2}}\,\text{m}$, multipath and receiver noise ${{s3}}\,\text{m}$. With HDOP $= {{hd}}$, what is the 1-σ horizontal position error, in meters?
answer: hor
unit: m
hints:
  - Independent errors add in quadrature (root-sum-square).
  - Then multiply by HDOP.
solution: |
  First the ranging error. Independent errors combine by [root-sum-square](lesson:probability-noise):

  $$\sigma = \sqrt{ {{s1}}^2 + {{s2}}^2 + {{s3}}^2 } = {{uere}}\,\text{m}$$

  Then the geometry multiplies it: $\sigma_H = \sigma \cdot \text{HDOP} = {{uere}} \times {{hd}} \approx {{hor:3}}\,\text{m}$.

  The largest term dominates a sum of squares, and that's usually the ionosphere, so removing the ionospheric error (a dual-frequency receiver can measure it) helps far more than improving the smallest term.
```

```problem
id: finish-the-flat-sky
level: 2
params:
  A: {choice: [50, 55, 60, 65, 70, 75, 80, 85, 95, 100]}
  sg: {range: [1, 5], step: 0.5}
derived:
  c: cosd(A)
  sA: sind(A)
  Qxx: 1 / (2 * sA^2)
  m11: 1 + 2 * c^2
  off: 1 + 2 * c
  moff: -off
  mc: -c
  det: 3 * m11 - off^2
  Qyy: 3 / det
  Qs: Qxx + Qyy
  P: sqrt(Qs)
  err: sg * P
prompt: |
  This one is half done, and you finish it.

  Back to Flatland, with the clock unknown. Three transmitters stand far away around the receiver, one due north and the others ${{A}}°$ to either side of north. Each pseudorange has an independent error of ${{sg}}\,\text{m}$ (1σ). You'd like to know how far the fixes will scatter before you switch anything on.

  **First,** write the rows, with $x$ to the east, $y$ to the north and the clock last. The unit vectors toward the transmitters are $(0, 1)$ and $(\pm\sin {{A}}°, \cos {{A}}°)$, so the rows are

  $$(0,\ -1,\ 1), \qquad (-{{sA:4}},\ {{mc:4}},\ 1), \qquad ({{sA:4}},\ {{mc:4}},\ 1)$$

  **Second,** form $H^\mathsf{T}H$. The two side transmitters mirror each other, so $x$ separates from the rest, and it gives

  $$Q_{xx} = \frac{1}{2\times{{sA:4}}^2} \approx {{Qxx:4}}$$

  What's left is the block for $y$ and the clock:

  $$\begin{bmatrix} {{m11:5}} & {{moff:5}} \\ {{moff:5}} & 3 \end{bmatrix}$$

  **Third,** get $Q_{yy}$ out of that block. What 1σ position error, $x$ and $y$ together, do you predict?
answer: err
unit: m
tolerance: 0.03
hints:
  - The inverse of a $2\times2$ matrix swaps the diagonal entries and divides by the determinant. Which entry ends up in the place that belongs to $y$?
  - The two variances add, and each is $\sigma^2$ times its entry of $Q$.
solution: |
  The determinant of the block is $3\times{{m11:5}} - ({{moff:5}})^2 \approx {{det:3}}$. In the inverse the two diagonal entries change places, so the clock's 3 lands in the place that belongs to $y$:

  $$Q_{yy} = \frac{3}{ {{det:4}} } \approx {{Qyy:3}}$$

  The position error is $\sigma$ times the root of the two position entries added together:

  $$ {{sg}}\times\sqrt{ {{Qxx:3}} + {{Qyy:3}} } \approx {{sg}}\times{{P:3}} \approx {{err:3}}\,\text{m}$$

  If you left the clock out and inverted ${{m11:5}}$ on its own you'd predict too little. Finding the clock from the same three ranges costs accuracy, and it costs most when all the transmitters are on one side of you.
```

```problem
id: clear-the-trees
level: 3
params:
  H: {range: [16, 34], step: 2}
  sg: {range: [2, 4], step: 0.5}
  X: {range: [8, 16], step: 1}
  R: {range: [10, 45], step: 5}
derived:
  vd: X / sg
  s: 1 - 2 / (sqrt(3) * vd)
  el: asind(s)
  need: H / tand(el)
  more: max(0, need - R)
  now: atand(H / R)
  sn: sind(now)
  vnow: 2 / (sqrt(3) * (1 - sn))
  enow: sg * vnow
require: [s > 0.3, s < 0.8, abs(need - R) > 3, need < 80]
prompt: |
  The test rocket will land in a round clearing in a forest, on a pad in the middle. The trees are ${{H}}\,\text{m}$ tall and the clearing reaches ${{R}}\,\text{m}$ from the pad to the nearest trunks. Just before touchdown the GPS antenna is close to the ground, and the landing program uses the height from GPS to check its radar altimeter. For that the GPS height has to be good to ${{X}}\,\text{m}$ (1σ). Each pseudorange has an independent error of ${{sg}}\,\text{m}$ (1σ).

  Plan for a poor hour, with one satellite straight overhead and only three others, spread evenly around the sky. However far you clear, take those three to be just above the treetops.

  How many more meters of forest have to go, all the way around? Answer 0 if the clearing is big enough.
answer: more
unit: m
abs: 1.5
hints:
  - What's the largest VDOP the landing program can live with?
  - You worked out the VDOP of this sky in the section on dilution of precision. How low must the three satellites be?
  - The treetops, the pad and the foot of the trees make a right triangle.
solution: |
  The error in height is $\sigma\cdot\text{VDOP}$, so the VDOP can be ${{X}}/{{sg}} = {{vd}}$ at most. The sky is the one we worked out, a satellite overhead and three at an elevation $\varepsilon$, with $\text{VDOP} = 2/\big(\sqrt3\,(1 - \sin\varepsilon)\big)$. Turn that around for the highest the three may stand:

  $$\sin\varepsilon = 1 - \frac{2}{\sqrt3\times{{vd}}} \approx {{s:4}} \qquad\Longrightarrow\qquad \varepsilon = {{el:.1f}}°$$

  The antenna sees the treetops at that angle from a distance $H/\tan\varepsilon = {{H}}/\tan {{el:.1f}}° \approx {{need:.1f}}\,\text{m}$. The clearing reaches ${{R}}\,\text{m}$, which leaves ${{more:.1f}}\,\text{m}$ to cut. (Zero means it's big enough already.)

  As it stands now the treetops are at ${{now:.0f}}°$, and the height would be good to about ${{enow:.0f}}\,\text{m}$. If somebody objects to felling trees, there's the other factor to work on. A second receiver at a surveyed point beside the pad can send corrections that make $\sigma$ smaller, and then a worse sky will do.
```

```problem
id: bunched-satellites
type: self
level: 2
prompts:
  - |
    Explain, in terms of the geometry matrix, why a fix from satellites bunched in one small patch of sky is much less accurate than one from satellites spread across it, even though every pseudorange is just as precise.
  - |
    A receiver in a deep street canyon sees six satellites, all within 25° of the zenith. Why is its fix poor, and which direction is worst?
rubric:
  - Each row of H is (minus) the unit vector to a satellite plus a 1; bunched satellites give nearly identical rows
  - Nearly identical rows make HᵀH nearly singular, so (HᵀH)⁻¹ and the DOPs are large
  - Errors along combinations the rows cannot distinguish are amplified; for satellites near the zenith the up column is almost minus the clock column, so height (VDOP) suffers most
solution: |
  Each row of $H$ is minus the unit vector toward a satellite, followed by a 1. If the satellites sit close together, the rows are nearly the same, so the measurements can barely tell a move in one direction from a move in another, or from a change in the clock bias. $H^\mathsf{T}H$ is then close to singular, and its inverse, the matrix $Q$ the DOPs come from, has large entries. The same meter of pseudorange noise becomes many meters of position error.

  When the satellites are all near the zenith, the "up" entries of the rows are all close to $-1$, almost exactly minus the clock column of ones. Moving the receiver down and advancing its clock then change every pseudorange in nearly the same way, so height and clock bias can't be separated, and VDOP (with the time DOP) gets very large. For six satellites within 25° of the zenith but spread in azimuth, VDOP is typically above 10 while HDOP is around 3 to 5. The low satellites around the horizon are what separate the two.
```

## Monte-Carlo, and ignoring the clock

The covariance $\sigma^2 Q$ is a prediction from a linearized model, so it's fair to ask whether the real solver behaves that way. The direct check is a [[monte-carlo-method]]: draw fresh noise on every pseudorange, solve, and repeat a few hundred times, then look at how the fixes scatter. The simulator computes all 300 fixes at once with the jax-js function `vmap`, which turns a function that solves one fix into one that solves a whole batch.

:::think
With the default sky the HDOP is about 1.5. With $\sigma = 3\,\text{m}$ on each pseudorange, how big should the horizontal scatter be, and how closely should 300 fixes reproduce it?

---

About $3 \times 1.5 = 4.5\,\text{m}$ RMS. But 300 fixes won't give exactly that, because an RMS measured from a finite sample is itself a little noisy: from $N$ samples its relative uncertainty is roughly $1/\sqrt{2N}$, about 4% for 300. Allow a couple of those either way, and anything from about 4.1 to 4.9 m counts as agreement.
:::

::::step[Check the prediction by Monte-Carlo]
:::sim[In the simulator]
Compare the measured horizontal RMS with $\sigma \cdot \text{HDOP}$, and the solid ellipse (measured from the dots) with the dashed one (predicted). Rerun a few times to see how much the measured figure wanders by chance. Then drag G3 across the sky until it sits beside G1, and watch the cloud of fixes stretch to about twice its length, in the direction the geometry can't see. (The scale in the corner of the plot grows to keep the cloud in view.)

::widget{name="gps-solver" view="montecarlo"}
:::

::measure{id="mc-ratio" label="Measured horizontal RMS ÷ σ·HDOP (default sky, σ = 3 m)" unit=""}
::::

:::think
Suppose we solve for position only and leave the clock out of the model. The true clock bias is $c\,b \approx 64\,\text{km}$, so every pseudorange is 64 km too long. Where will the fix land: off to the side, above, or below?

---

Mostly below. Every pseudorange is too long, so the fix has to move farther from *all* the satellites at once. A sideways move can't do that: it takes the receiver farther from some satellites and closer to others. But the satellites are all above the receiver, so moving down takes it away from every one of them. And it has to move by more than 64 km, because each satellite registers only the part of the move along its own line of sight.
:::

::::step[Ignore the clock and see the damage]{auto="gps-clock"}
:::sim[In the simulator]
Switch off **Solve for clock bias** and press **Solve**. Read the position error, the "up error" on the map, and the residuals, which no longer go to zero, because no position can account for an offset that's the same in every pseudorange. Once the clock-free solver has converged on its wrong answer, the step ticks itself.

::widget{name="gps-solver" view="iterate"}
:::

Then switch the clock back on and solve again. The same pseudoranges now give a fix within a few meters.
::::

```problem
id: supplier-claims
level: 2
params:
  sc: {range: [1.5, 4], step: 0.5}
  V: {range: [1.4, 2.4], step: 0.1}
  N: {range: [40, 120], step: 10}
  k: {range: [0.9, 1.6], step: 0.02}
derived:
  pred: sc * V
  meas: round(pred * k, 1)
  fr: 1 / sqrt(2 * N)
  pc: 100 * fr
  sp: pred * fr
  z: (meas - pred) / sp
  real: meas / V
require: abs(z) > 1.2
prompt: |
  A supplier says its receiver measures pseudoranges with an error of ${{sc}}\,\text{m}$ (1σ). You bolt one down at a surveyed point under an open sky and write down ${{N}}$ fixes, far enough apart that the error of one has nothing to do with the next. The VDOP is ${{V}}$ all the while. The heights miss the surveyed one by ${{meas:.1f}}\,\text{m}$ RMS.

  Is that bad luck or a bad receiver? Suppose the claim is true, and work out how much the RMS of ${{N}}$ fixes would wander by chance from one test to the next (1σ). By how many of those is your result too large? Make the answer negative if it's smaller than the claim predicts.
answer: z
abs: 0.35
hints:
  - What scatter in height does the claim predict?
  - An RMS taken from $N$ samples has a relative uncertainty of about $1/\sqrt{2N}$.
solution: |
  The claim predicts a scatter in height of $\sigma\cdot\text{VDOP} = {{sc}}\times{{V}} = {{pred:4}}\,\text{m}$, and we measured ${{meas:.1f}}\,\text{m}$.

  An RMS from ${{N}}$ samples is good to about $1/\sqrt{2\times{{N}}} = {{pc:3}}\%$, which here is ${{sp:3}}\,\text{m}$. So the result is off by

  $$\frac{ {{meas:.1f}} - {{pred:4}} }{ {{sp:3}} } \approx {{z:.1f}}$$

  of those. Under about two I'd believe the supplier. Beyond three, chance has stopped being a good explanation, and the pseudoranges look more like ${{meas:.1f}}/{{V}} \approx {{real:3}}\,\text{m}$. I'd check the site for something that reflects the signals before I wrote to them, because reflections would look just the same.
```

```problem
id: a-clock-held-wrong
level: 3
params:
  el: {choice: [10, 12, 15, 25, 30, 40, 50]}
  ppb: {range: [5, 40], step: 5}
  t: {choice: [60, 90, 120, 180]}
  A: {range: [20, 60], step: 5}
derived:
  s: sind(el)
  num: 1 + 3 * s
  den: 1 + 3 * s^2
  g: num / den
  dtus: ppb * 1e-3 * t
  Lm: dtus * 299.792458
  drop: Lm * g
  ro: 1 - g
  rl: 1 - g * s
  big: max(abs(ro), abs(rl))
  La: A / big
  D: La * g
  which: if(abs(ro) > abs(rl), 1, 0)
prompt: |
  A change in the software has gone wrong. The receiver works out its clock error once, at the start, and then holds that value and solves for position alone. Its crystal goes on drifting, so after a while every pseudorange is too long by a length $L$ that the model knows nothing about.

  The sky has one satellite straight overhead and three at an elevation $\varepsilon$, evenly spread in azimuth. Write $s = \sin\varepsilon$. The sideways parts cancel, so the fix only moves up or down. The receiver doesn't really move.
steps:
  - ask: |
      Least squares picks the drop $D$ that leaves the smallest sum of squared misfits. If the fix goes down by $D$, how much longer does each predicted range get? Find $D$.
    lhs: D
    answer: L * (1 + 3 * s) / (1 + 3 * s^2)
    vars: {L: [10, 100], s: [0.2, 0.9]}
    symbols: {L: L}
    catch:
      - {answer: 4 * L / (1 + 3 * s), say: "You've made the misfits add up to zero. Least squares weights each one by how strongly it responds to the drop."}
      - {answer: L, say: "That suits the satellite overhead. The three low ones feel only part of the drop."}
      - {answer: 4 * L / (1 + 3 * s^2), say: "Look at the top line again. When you differentiate a square, the coefficient of D comes down in front of every term."}
    hints:
      - The satellite overhead sees all of the drop, and each of the others sees $D\sin\varepsilon$.
      - Minimize $(L - D)^2 + 3(L - sD)^2$.
    solution: |
      A drop $D$ makes the range to the satellite overhead longer by $D$, and to each of the three others by the part along its line of sight, $sD$. All four measured pseudoranges are too long by $L$, so the misfits are $L - D$ once and $L - sD$ three times. Minimize

      $$(L - D)^2 + 3(L - sD)^2$$

      Differentiate with respect to $D$, set it to zero and divide by $-2$: $(L - D) + 3s(L - sD) = 0$. Collect $D$:

      $$D = L\,\frac{1 + 3s}{1 + 3s^2}$$

      For any $s$ between 0 and 1 the top is bigger than the bottom, so the fix drops by more than $L$.
  - ask: |
      The three satellites are at ${{el}}°$. The crystal runs fast by ${{ppb}}$ parts in $10^9$, and the clock was last solved for ${{t}}\,\text{s}$ ago. How many meters too low is the height?
    answer: drop
    unit: m
    hints:
      - First, how far ahead is the clock by now? Then turn that into a length.
    solution: |
      In ${{t}}\,\text{s}$ the clock has gained ${{t}}\times10^{6}\,\mu\text{s}\times{{ppb}}\times10^{-9} = {{dtus:4}}\,\mu\text{s}$, and at 299.8 m for each microsecond that's $L \approx {{Lm:4}}\,\text{m}$. With $s = \sin {{el}}° = {{s:4}}$,

      $$D = {{Lm:4}}\times\frac{1 + 3\times{{s:4}}}{1 + 3\times{{s:4}}^2} \approx {{Lm:4}}\times{{g:4}} \approx {{drop:3}}\,\text{m}$$
  - ask: |
      The receiver has an alarm. It goes off as soon as any one of the four misfits, measured less predicted, is larger than ${{A}}\,\text{m}$ in either direction. With the same sky, how many meters too low is the height already when the alarm goes?
    answer: D
    unit: m
    tolerance: 0.03
    hints:
      - The misfits left after the fit are $L - D$ and $L - sD$. Which is larger, sign aside?
      - Both grow in proportion to $L$, and so does $D$.
    solution: |
      After the fit the satellite overhead has a misfit of $L - D = {{ro:4}}\,L$, and each of the low ones has $L - sD = {{rl:4}}\,L$. The larger of the two, sign aside, is ${{big:4}}\,L$, and it reaches ${{A}}\,\text{m}$ when $L = {{A}}/{{big:4}} \approx {{La:4}}\,\text{m}$. By then the drop is

      $$D = {{g:4}}\times{{La:4}} \approx {{D:3}}\,\text{m}$$

      So the height can be wrong by two to six times what the alarm is set to, depending on the sky, because moving the fix hides most of the error. That's also how you'd find this fault from a flight record: misfits of opposite sign for high and low satellites, growing steadily, with the fix sinking under a vehicle that isn't.
```

That column of ones is why GPS works with inexpensive receivers at all, and it answers the puzzle we started with. A phone doesn't need a good clock, because it solves for its clock's error like any other unknown. The satellites carry the atomic clocks, and each receiver, as a by-product of its fix, turns itself into a clock of nearly atomic quality; phone networks and power grids use that time.

The same column explains the classic weakness of GPS, which is height. Through the high satellites, clock and height trade off against each other, which is why VDOP is nearly always worse than HDOP, and part of the reason aircraft that land using GPS rely on augmentation systems that broadcast corrections and integrity warnings.

The procedure you just ran (linearize, form $H$, solve, update) also runs inside the [Kalman filter](lesson:kalman-filter), which weights each measurement by its noise and adds a model of how the receiver moves between fixes.

:::recap
- A pseudorange is a range plus $c\,b$, the same for every satellite. The clock error is a fourth unknown, so a fix needs four satellites, and more give least-squares redundancy.
- Gauss–Newton linearizes with the Jacobian $H$, solves $H^\mathsf{T}H\,\Delta\mathbf{p} = H^\mathsf{T}\mathbf{r}$, and repeats. From the center of the Earth it converges in about five steps, the last few roughly squaring the error.
- Each row of the geometry matrix is minus the unit vector to a satellite, followed by a 1 for the clock.
- The covariance of the fix is $\sigma^2(H^\mathsf{T}H)^{-1}$, so the position error is $\approx \sigma \cdot \text{DOP}$. Satellites spread across the sky give a small DOP; bunched ones make $H^\mathsf{T}H$ nearly singular.
- Leaving the clock out puts the fix about 90 km away, mostly downward, and leaves residuals that no position can explain.
:::
