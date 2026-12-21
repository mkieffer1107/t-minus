---
id: kalman-filter
title: "Estimation II: the Kalman Filter"
summary: The Kalman filter's predict-and-update cycle in matrix form, worked through on the altitude and velocity of a small rocket, where a barometer that measures only altitude ends up correcting the velocity too.
minutes: 40
prereqs:
  - estimation-filters
  - state-space
exercises:
  - estimation-filters
  - state-space
  - linear-algebra
objectives:
  - Write the Kalman predict and update equations and say what each term means
  - Propagate a covariance matrix through linear dynamics
  - Tune process and measurement noise and recognize over- and underconfidence
  - Explain how the extended Kalman filter handles nonlinear models
terms:
  - covariance-matrix
  - innovation
  - extended-kalman-filter
  - state-transition-matrix
  - measurement-model
  - filter-tuning
notes: "Constant-acceleration model fusing accelerometer (prediction) with barometer/GPS (update) for altitude
  and velocity: the model-rocket flight computer problem. Widget: 2-state Kalman filter tracking
  altitude/velocity from noisy measurements with a covariance ellipse. (No widget built: figure budget; the
  1-D tracker in estimation-filters carries the intuition and the worked example carries the matrices.)"
---

The flight computer of a model rocket has to fire the parachute charge at apogee, the moment the rocket stops climbing and its vertical velocity passes through zero. So the number it needs is the velocity. It has two sensors that could tell it, and neither can do the job alone.

The barometer measures altitude directly, but its readings jitter by a meter or so, and differencing a noisy altitude to get a velocity makes the noise far worse. Read it twenty times a second, and two readings that are each off by a meter differ by about $\sqrt2$ meters by chance alone. Divide by the 0.05 s between them and that's about 28 m/s of noise on the velocity.

The accelerometer has the opposite problem. Its reading is smooth and quick, but to get altitude from it we have to integrate twice, and any small error gets integrated along with it. A bias, a constant offset $b$ of only $0.05\,\text{m/s}^2$, becomes a velocity error $bt$ and an altitude error $\tfrac12 b t^2$, which is $2.5\,\text{m}$ after 10 seconds and 90 m after a minute. Unlike the barometer's jitter, it doesn't average away, and it keeps on growing.

In 1960 Rudolf Kálmán published a recipe for combining sensors like these optimally, and within a decade a version of it was riding to the Moon in Apollo's onboard computer. We built the one-dimensional filter in [the last lesson](lesson:estimation-filters). Here it grows into matrices, because we want the altitude and the velocity at once, and with the matrices comes something that looks at first as if it shouldn't work: the barometer, which measures only altitude, ends up correcting the velocity as well.

## The model: state, dynamics, measurement

The filter's state is the altitude and the vertical velocity, $\mathbf{x} = [h,\ v]^\mathsf{T}$: the velocity because the parachute needs it, the altitude because that's what the barometer can check.

To carry the state forward, the computer works in steps of length $T$, and over one step it takes the acceleration $a$ from the accelerometer and holds it constant. (An accelerometer measures [[specific-force|specific force]], the push of everything but gravity, so on the pad it reads $g$ upward with nothing moving. The computer subtracts $g$, and what's left is $a$.) Then it's first-year kinematics:

$$h_{k+1} = h_k + T\,v_k + \tfrac12 T^2 a_k, \qquad v_{k+1} = v_k + T\,a_k$$

Both lines are linear in $h$ and $v$, so they stack into one matrix equation, $\mathbf{x}_{k+1} = F\mathbf{x}_k + G\,a_k$, with

$$F = \begin{bmatrix} 1 & T \\ 0 & 1 \end{bmatrix}, \qquad G = \begin{bmatrix} \tfrac12 T^2 \\ T \end{bmatrix}$$

Multiply out the top row and you're back at the first line. $F$ is the [[state-transition-matrix]], which carries the state forward one step when nothing pushes on it: the altitude gains $T$ times the velocity, and the velocity stays put. $G$ is how the acceleration gets in.

Notice that the accelerometer isn't being treated as a measurement to blend in. It's the input that drives the prediction. That's a modeling choice, and it splits the work the way the [[complementary-filter|complementary filter]] of the last lesson did: over short times we trust the smooth accelerometer, and over long times the barometer corrects its drift. The drawing shows the loop the flight computer runs once per step.

::figure[The altitude filter on the flight computer. The accelerometer drives the prediction, the barometer drives the update, and the corrected estimate both leaves the filter and becomes the starting point of the next step.]{src="figures/kalman-filter-loop.svg" alt="Block diagram: the accelerometer feeds a predict block, whose output feeds an update block that also receives the barometer reading; the corrected estimate goes to the apogee logic and loops back to the predict block for the next step."}

The barometer supplies the measurement. Its [[measurement-model]], the statement of how its reading relates to the state, is simply the altitude plus noise:

$$z_k = H\mathbf{x}_k + n_k, \qquad H = \begin{bmatrix} 1 & 0 \end{bmatrix}$$

where the noise $n_k$ has variance $R$. The row $[1\ 0]$ keeps the altitude and drops the velocity: the barometer sees altitude and nothing else. (I'm cheating by letting it report altitude. It really measures pressure, which isn't linear in altitude, and we'll fix that at the end.)

```problem
id: accel-drift
level: 1
quick: true
params:
  b: {range: [0.01, 0.2], step: 0.01}
  t: {range: [5, 60], step: 5}
derived:
  dh: 0.5 * b * t^2
  dv: b * t
prompts:
  - |
    An accelerometer has an uncorrected bias of ${{b}}\,\text{m/s}^2$. If its reading is integrated twice to give altitude, how large is the altitude error after ${{t}}\,\text{s}$?
  - |
    A flight computer integrates accelerometer data twice, with nothing to correct it. The sensor's bias is ${{b}}\,\text{m/s}^2$. Find the altitude error at $t = {{t}}\,\text{s}$.
answer: dh
unit: m
hint: A constant error in the acceleration integrates once into a velocity error $bt$, and again into an altitude error $\tfrac12 bt^2$.
solution: |
  A constant error $b$ in the acceleration integrates once into a velocity error $bt$, and a second time into an altitude error $\tfrac12 bt^2$:

  $$\Delta h = \tfrac12 b t^2 = 0.5 \times {{b}} \times {{t}}^2 = {{dh}}\,\text{m}$$

  By then the velocity is off too, by $bt = {{dv}}\,\text{m/s}$, so the moment it seems to pass through zero, when the parachute charge fires, is wrong as well. An error that grows as $t^2$ is why an inertial sensor needs something absolute, here the barometer, to hold it to the truth.
```

## Predict: how uncertainty moves

In one dimension the filter's uncertainty was one number, the variance $P$. Now there are two errors, one in altitude and one in velocity, and besides a variance for each there's something new: the two errors can be linked.

Picture the errors the estimate might have as a cloud of points in a plane, altitude error across and velocity error up. The cloud's width shows the altitude variance, its height the velocity variance, and it can lean. In symbols, with the error $\mathbf{e} = \mathbf{x} - \hat{\mathbf{x}}$ (the truth minus our estimate), the [[covariance-matrix]] is the average of $\mathbf{e}\mathbf{e}^\mathsf{T}$, entry by entry:

$$P = \mathrm{E}[\mathbf{e}\mathbf{e}^\mathsf{T}] = \begin{bmatrix} \sigma_h^2 & \sigma_{hv} \\ \sigma_{hv} & \sigma_v^2 \end{bmatrix}$$

The diagonal holds the variances we met in one dimension. Off it sits the [[covariance]] $\sigma_{hv}$, the average product of the two errors, which measures the lean: $\sigma_{hv} > 0$ means that when the altitude estimate is too high, the velocity estimate tends to be too high as well.

The prediction step moves the estimate and its covariance forward:

$$\hat{\mathbf{x}}^- = F\hat{\mathbf{x}} + G\,a, \qquad P^- = F P F^\mathsf{T} + Q$$

The first is just the model run on our best guess. The second comes from the definition of $P$. Over one step the truth and the estimate both move by $F$, so the old error becomes $F\mathbf{e}$. And the true acceleration differed from the accelerometer's reading by some noise $n_a$, which the truth felt and our prediction didn't, so that adds $G\,n_a$:

$$\mathbf{e}^- = F\mathbf{e} + G\,n_a$$

Now average $\mathbf{e}^-(\mathbf{e}^-)^\mathsf{T}$. The cross terms vanish, because this step's accelerometer noise has nothing to do with the error we already had. $F$ is a fixed matrix, so it comes outside the average, and $n_a$ has variance $\sigma_a^2$:

$$\mathrm{E}[F\mathbf{e}\,\mathbf{e}^\mathsf{T}F^\mathsf{T}] = F\,\mathrm{E}[\mathbf{e}\mathbf{e}^\mathsf{T}]\,F^\mathsf{T} = FPF^\mathsf{T}, \qquad Q = \mathrm{E}[G\,n_a\,n_a\,G^\mathsf{T}] = GG^\mathsf{T}\sigma_a^2$$

So the [[process-noise]] $Q$ is the accelerometer's noise, entering through $G$. In one dimension $F$ was 1, and all this collapses to $P^- = P + Q$, the prediction step of the last lesson. Keep the rule in the middle: an error multiplied by a matrix $M$ has covariance $MPM^\mathsf{T}$. We'll use it again for the measurement.

:::think
Start with no correlation at all, $P = \begin{bmatrix} p_h & 0 \\ 0 & p_v \end{bmatrix}$, and multiply out $FPF^\mathsf{T}$. What do you find off the diagonal, and why does it make physical sense?

---

First $FP$, then $F^\mathsf{T}$ on the right, which has its $T$ in the bottom-left corner:

$$FP = \begin{bmatrix} p_h & T\,p_v \\ 0 & p_v \end{bmatrix}, \qquad FPF^\mathsf{T} = \begin{bmatrix} p_h & T\,p_v \\ 0 & p_v \end{bmatrix}\begin{bmatrix} 1 & 0 \\ T & 1 \end{bmatrix} = \begin{bmatrix} p_h + T^2 p_v & T\,p_v \\ T\,p_v & p_v \end{bmatrix}$$

Two things have happened. The altitude variance has grown by $T^2 p_v$, which is the velocity's uncertainty leaking into the altitude: a velocity error $\delta v$, coasting for a time $T$, becomes an altitude error $T\,\delta v$, whose variance is $T^2 p_v$. And a covariance $T\,p_v$ has appeared, because each velocity error has made an altitude error of the same sign, so the two errors are now linked. That link is what will let an altitude measurement say something about velocity.
:::

The drawing shows this as a shape. The prediction shears the circle of errors into a tilted ellipse: a point with a positive velocity error slides right by $T$ times that error, toward a positive altitude error, and one with a negative velocity error slides left. The third frame belongs to a later section.

::figure[The uncertainty of altitude and velocity through one cycle, drawn as one-sigma ellipses. Prediction shears the circle into a tilted ellipse. The barometer then pins the altitude to a narrow strip, and because the ellipse was tilted, the velocity uncertainty shrinks as well.]{src="figures/kalman-filter-ellipses.svg" alt="Three frames in the plane of altitude error and velocity error: a circle; the circle sheared into a tilted ellipse, wider in altitude; and the tilted ellipse cut by a narrow vertical barometer strip, leaving a smaller ellipse that is narrow in altitude and shorter in velocity too."}

```problem
id: propagate-covariance
level: 2
params:
  ph: {range: [0.5, 4], step: 0.25}
  phv: {range: [0, 1], step: 0.1}
  pv: {range: [0.5, 4], step: 0.25}
  T: {choice: [0.05, 0.1, 0.2]}
derived:
  mhh: ph + 2 * T * phv + T^2 * pv
  mhv: phv + T * pv
require: ph * pv > phv^2
prompt: |
  An altitude and velocity filter has covariance $P = \begin{bmatrix} {{ph}} & {{phv}} \\ {{phv}} & {{pv}} \end{bmatrix}$ (units m², m²/s, m²/s²). It predicts forward by $T = {{T}}\,\text{s}$ with $F = \begin{bmatrix} 1 & T \\ 0 & 1 \end{bmatrix}$. Ignoring process noise, what is the predicted altitude variance $P^-_{hh}$, in m²?
answer: mhh
unit: m²
hints:
  - Multiply out $FPF^\mathsf{T}$, this time keeping the covariance $P_{hv}$, and read off the top-left entry.
solution: |
  This is the multiplication from the lesson, this time keeping the covariance $P_{hv}$. First $FP$, whose top row is $P$'s top row plus $T$ times its bottom row:

  $$FP = \begin{bmatrix} P_{hh} + T\,P_{hv} & P_{hv} + T\,P_{vv} \\ P_{hv} & P_{vv} \end{bmatrix}$$

  Multiplying by $F^\mathsf{T}$ on the right adds $T$ times the second column to the first, so the top-left entry picks up $T$ times $P_{hv} + T\,P_{vv}$:

  $$P^-_{hh} = P_{hh} + 2T\,P_{hv} + T^2 P_{vv} = {{ph}} + 2 \times {{T}} \times {{phv}} + {{T}}^2 \times {{pv}} = {{mhh}}\,\text{m}^2$$

  The covariance becomes $P^-_{hv} = P_{hv} + T P_{vv} = {{mhv}}\,\text{m}^2/\text{s}$, and $P^-_{vv}$ doesn't change. The velocity's uncertainty has leaked into the altitude, and the two errors are more strongly linked than they were.
```

## Update: how much of the surprise to believe

When a barometer reading $z$ arrives, the question is the one the blend of [the last lesson](lesson:estimation-filters) answered: how much of the surprise should we believe? In one dimension the answer was

$$K = \frac{P^-}{P^- + R}, \qquad \hat x = \hat x^- + K\,(z - \hat x^-), \qquad P = (1-K)\,P^-$$

and the matrix version keeps that shape. The surprise is the [[innovation]], the reading minus what we expected it to read, $y = z - H\hat{\mathbf{x}}^-$. With $z = H\mathbf{x} + n$, and the prediction's error $\mathbf{e} = \mathbf{x} - \hat{\mathbf{x}}^-$,

$$y = H\mathbf{x} + n - H\hat{\mathbf{x}}^- = H\mathbf{e} + n$$

so the surprise has two independent sources. The prediction's error, seen through the sensor as $H\mathbf{e}$, has variance $HP^-H^\mathsf{T}$ by the rule we just met, and the sensor adds its own noise, of variance $R$. Independent variances add, so the innovation's variance is

$$S = HP^-H^\mathsf{T} + R$$

which in one dimension, with $H = 1$, is $P^- + R$, the old denominator.

The gain answers a question for each state: given the surprise $y$, how far off is that state probably? Look at the one-dimensional gain that way. There $y = e + n$, its covariance with the error is $\mathrm{E}[e\,y] = \mathrm{E}[e^2] + \mathrm{E}[e\,n] = P^-$ (the sensor noise has nothing to do with $e$), and its variance is $P^- + R$. So

$$K = \frac{\mathrm{cov}(e, y)}{\mathrm{var}(y)} = \frac{P^-}{P^- + R}$$

You've met that ratio before: it's the slope of a [[least-squares]] straight-line fit. If we flew the same flight many times and plotted the prediction's error against the surprise, $K$ would be the slope of the cloud, the best straight-line guess of the error from the surprise. With matrices the covariance is

$$\mathrm{E}[\mathbf{e}\,y^\mathsf{T}] = \mathrm{E}[\mathbf{e}\,(H\mathbf{e} + n)^\mathsf{T}] = \mathrm{E}[\mathbf{e}\mathbf{e}^\mathsf{T}]\,H^\mathsf{T} + \mathrm{E}[\mathbf{e}\,n^\mathsf{T}] = P^-H^\mathsf{T}$$

and dividing by $S$ means multiplying by its inverse, so $K = P^-H^\mathsf{T}S^{-1}$. The new covariance, $P = (I - KH)P^-$, is the matrix form of $(1 - K)P^-$. The box below derives it and shows that no other $K$ does better. All together:

$$y = z - H\hat{\mathbf{x}}^-, \qquad S = HP^-H^\mathsf{T} + R$$

$$K = P^-H^\mathsf{T}S^{-1}, \qquad \hat{\mathbf{x}} = \hat{\mathbf{x}}^- + K\,y, \qquad P = (I - KH)\,P^-$$

:::derivation[Why the regression slope is the best gain]
We want the $K$ that leaves the corrected error, $\mathbf{x} - (\hat{\mathbf{x}}^- + Ky) = \mathbf{e} - Ky$, as small as possible in the mean-square sense: the smallest sum of variances, $\mathrm{E}\big[(\mathbf{e} - Ky)^\mathsf{T}(\mathbf{e} - Ky)\big]$, which is the trace of its covariance. Multiply the covariance out:

$$\mathrm{E}\big[(\mathbf{e} - Ky)(\mathbf{e} - Ky)^\mathsf{T}\big] = P^- - K\,\mathrm{E}[y\mathbf{e}^\mathsf{T}] - \mathrm{E}[\mathbf{e}y^\mathsf{T}]\,K^\mathsf{T} + KSK^\mathsf{T}$$

with $\mathrm{E}[y\mathbf{e}^\mathsf{T}] = HP^-$, the transpose of the $P^-H^\mathsf{T}$ above. The two middle terms are transposes of each other and have the same trace, so we minimize $\mathrm{tr}\,P^- - 2\,\mathrm{tr}(KHP^-) + \mathrm{tr}(KSK^\mathsf{T})$. The derivative of $\mathrm{tr}(KA)$ with respect to $K$ is $A^\mathsf{T}$, and that of $\mathrm{tr}(KSK^\mathsf{T})$ is $2KS$ for a symmetric $S$ (they're $d(ax)/dx = a$ and $d(sx^2)/dx = 2sx$, written for matrices). Setting the derivative to zero,

$$-2P^-H^\mathsf{T} + 2KS = 0 \qquad\Longrightarrow\qquad K = P^-H^\mathsf{T}S^{-1}$$

Put this $K$ back. Since $KS = P^-H^\mathsf{T}$, the last term $KSK^\mathsf{T}$ equals $P^-H^\mathsf{T}K^\mathsf{T}$ and cancels the third, leaving

$$P = P^- - KHP^- = (I - KH)\,P^-$$

With one state and $H = 1$ this is exactly the blend of the previous lesson. And when the noise is Gaussian, no rule at all, linear or not, does better. I'll only state that one; it's a further result of estimation theory, beyond this lesson.
:::

## The barometer corrects the velocity

For our barometer, $H = [1\ 0]$. Multiplying $P^-$ on the right by $H^\mathsf{T}$ keeps its first column, and multiplying on the left by $H$ too keeps only the top-left entry:

$$P^-H^\mathsf{T} = \begin{bmatrix} P^-_{hh} \\ P^-_{vh} \end{bmatrix}, \qquad HP^-H^\mathsf{T} = P^-_{hh}$$

So $S = P^-_{hh} + R$ is a single number, its inverse is $1/S$, and

$$K = \frac{1}{P^-_{hh} + R}\begin{bmatrix} P^-_{hh} \\ P^-_{vh} \end{bmatrix}$$

The top entry is the one-dimensional [[kalman-gain]] we already know. The bottom one is new, and it's the answer to the puzzle at the start: the velocity is corrected by $K_v\,y$, in proportion to how strongly the velocity errors are tied to the altitude errors. If the barometer reads higher than predicted, the filter infers that its altitude is probably too low and, since the two errors go together, that the rocket is probably climbing faster than it thought. The tie was made in the prediction step, where coasting turned velocity error into altitude error. Without it, with $P^-_{vh} = 0$, the barometer would leave the velocity alone.

The limits read as in one dimension. A perfect barometer ($R \to 0$) gives $K_h \to 1$, so the altitude is set to the reading, and $K_v \to P^-_{vh}/P^-_{hh}$, the regression slope of velocity error on altitude error. A useless one ($R \to \infty$) gives $K \to 0$. In the third frame of the drawing above, the narrow strip of altitudes the barometer allows cuts across the tilted ellipse, and because the ellipse leans, what's left is shorter in velocity too.

:::example[One cycle on the flight computer]
The filter runs at $T = 0.1\,\text{s}$. The current estimate is $\hat h = 100\,\text{m}$, $\hat v = 20\,\text{m/s}$, with $P = \begin{bmatrix} 2 & 1 \\ 1 & 1 \end{bmatrix}$. The accelerometer reads a net $a = 2\,\text{m/s}^2$, with $\sigma_a = 1\,\text{m/s}^2$. The barometer, with $R = 1\,\text{m}^2$, then reads $z = 103.0\,\text{m}$. Run one cycle of prediction and update.

---

A guess first. At 20 m/s the rocket should be near 102 m a tenth of a second from now, and the barometer says 103. Its variance is smaller than our altitude variance, so the altitude should move up by more than half of that meter, and with the errors linked, the velocity should rise a little too.

First we predict the state: $\hat h^- = 100 + 20(0.1) + \tfrac12(2)(0.1)^2 = 102.01\,\text{m}$ and $\hat v^- = 20 + 2(0.1) = 20.2\,\text{m/s}$.

Next we predict the covariance. Multiplying out $FPF^\mathsf{T}$ as before, but keeping $P_{hv}$ this time, the corner is $P_{hh} + 2T\,P_{hv} + T^2P_{vv} = 2 + 0.2 + 0.01$, the off-diagonal is $P_{hv} + T\,P_{vv} = 1 + 0.1$, and the bottom-right stays 1. With $G = [0.005,\ 0.1]^\mathsf{T}$, $Q = \sigma_a^2 GG^\mathsf{T}$ gives $Q_{hh} = 0.000025$, $Q_{hv} = 0.0005$ and $Q_{vv} = 0.01$. Then

$$P^- = \begin{bmatrix} 2 + 0.2 + 0.01 & 1 + 0.1 \\ 1.1 & 1 \end{bmatrix} + Q = \begin{bmatrix} 2.210 & 1.1005 \\ 1.1005 & 1.010 \end{bmatrix}$$

Nearly all of the growth in the altitude variance is the velocity error coasting into it. Over a step this short, the accelerometer noise adds very little.

The gain follows from $S = 2.210 + 1 = 3.210$: $K_h = 2.210/3.210 = 0.688$ and $K_v = 1.1005/3.210 = 0.343\,\text{s}^{-1}$ (meters of surprise in, meters per second of correction out).

The innovation is $y = 103.0 - 102.01 = 0.99\,\text{m}$, so the update gives

$$\hat h = 102.01 + 0.688 \times 0.99 = 102.69\,\text{m}, \qquad \hat v = 20.2 + 0.343 \times 0.99 = 20.54\,\text{m/s}$$

Finally $P = (I - KH)P^-$, where

$$I - KH = \begin{bmatrix} 1 - K_h & 0 \\ -K_v & 1 \end{bmatrix}$$

Its top row scales the top row of $P^-$ by $1 - K_h$, which is $R/S = 1/3.210 = 0.3115$: $P_{hh} = 0.3115 \times 2.210 = 0.688$ and $P_{hv} = 0.3115 \times 1.1005 = 0.343$. (They equal the gains because each entry is $R$ times the matching gain, and $R = 1$.) The bottom-right is $P^-_{vv} - K_v P^-_{hv}$, so $P_{vv} = 1.010 - 0.343 \times 1.1005 = 0.633$.

Both guesses held. The altitude took 0.68 m of the 0.99 m surprise, and the velocity, which the barometer never measured, moved by 0.34 m/s while its variance fell from 1.01 to 0.63. Velocity is [[observability|observable]] through the model.
:::

```problem
id: velocity-correction
level: 2
params:
  mhh: {range: [0.5, 4], step: 0.1}
  mhv: {range: [0.2, 1.5], step: 0.1}
  R: {range: [0.5, 4], step: 0.25}
  y: {range: [-3, 3], step: 0.1}
derived:
  S: mhh + R
  Kv: mhv / S
  dv: Kv * y
require: abs(y) > 0.4
prompt: |
  After prediction, an altitude and velocity filter has $P^-_{hh} = {{mhh}}\,\text{m}^2$ and $P^-_{hv} = {{mhv}}\,\text{m}^2/\text{s}$. The barometer ($R = {{R}}\,\text{m}^2$) reads ${{y}}\,\text{m}$ away from the predicted altitude (positive means higher). By how much does the filter change its velocity estimate, in m/s? Give the sign.
answer: dv
unit: m/s
hints:
  - The innovation's variance is $S = P^-_{hh} + R$, and the velocity gain is $K_v = P^-_{vh}/S$. (The matrix is symmetric, so $P^-_{vh} = P^-_{hv}$.)
solution: |
  The velocity is corrected by its own gain times the surprise, and the gain needs the innovation's variance first:

  $$S = {{mhh}} + {{R}} = {{S}}\,\text{m}^2, \qquad K_v = \frac{ {{mhv}} }{ {{S}} } = {{Kv}}\,\text{s}^{-1}$$

  Then the correction is

  $$\Delta\hat v = K_v\,y = {{Kv}} \times ({{y}}) \approx {{dv:3}}\,\text{m/s}$$

  It has the same sign as the surprise, because the altitude and velocity errors are positively correlated: a reading above the prediction suggests we've been underestimating both.
```

```problem
id: gain-altitude
level: 1
params:
  mhh: {range: [0.2, 6], step: 0.1}
  R: {range: [0.25, 6], step: 0.25}
derived:
  Kh: mhh / (mhh + R)
prompt: |
  The predicted altitude variance is $P^-_{hh} = {{mhh}}\,\text{m}^2$ and the barometer's noise variance is $R = {{R}}\,\text{m}^2$. What fraction of the barometer's innovation does the filter add to its altitude estimate?
answer: Kh
tolerance: 0.01
hint: With $H = [1\ 0]$ the altitude gain is just the one-dimensional gain, $P^-_{hh}/(P^-_{hh} + R)$.
solution: |
  With $H = [1\ 0]$ the altitude entry of the gain is the one-dimensional gain:

  $$K_h = \frac{P^-_{hh}}{P^-_{hh} + R} = \frac{ {{mhh}} }{ {{mhh}} + {{R}} } = {{Kh:3}}$$

  That's the fraction of the surprise the filter believes. The less sure the prediction is compared with the sensor, the bigger the fraction.
```

## Tuning, and the extended Kalman filter

Once the model is written down, the equations follow, and nobody chooses them. What the engineer chooses is $Q$ and $R$, and that choice, [[filter-tuning]], is where the real work lies. (These are not [LQR](lesson:lqr)'s weights, though the letters are the same on purpose: there they priced error and effort, here they say how much to distrust the model and the sensor.) $R$ can usually be measured: log the barometer on the bench while nothing moves and take the variance. $Q$ is harder, because it has to cover everything the model leaves out. That's the accelerometer's noise, but also vibration, a bias that wanders, and the rocket's tilt, since the accelerometer measures along the body and our model treats that direction as straight up.

So $Q$ is chosen and then checked, and the filter can do the checking itself, through its innovations. If the tuning is right, they should look like honest noise: zero on average, uncorrelated from step to step, and the size the filter expects. That size is $S$, the filter's own prediction of the variance of $y$, so if the filter is right, $y^2$ averages $S$ and the normalized value $y^2/S$ averages about 1.

:::rule[Reading the innovations]
- If $y^2/S$ averages well above 1, the filter is overconfident: $P$ is too small, usually because $Q$ is too small. It will discount the measurements, and it can drift away from the truth while reporting a small error.
- If $y^2/S$ averages well below 1, the filter is underconfident: $Q$ or $R$ is too large. With $Q$ too large the estimate is noisier than it needs to be, and with $R$ too large it's more sluggish than it needs to be.
- If the innovations keep one sign for many steps, there's a bias the model doesn't contain. Add it as a state.
:::

Now the cheat from earlier. Real sensors are rarely linear. A barometer measures pressure, which in the [[standard-atmosphere|standard atmosphere]] falls roughly exponentially with altitude, and GPS measures ranges, which are square roots of sums of squares. The [[extended-kalman-filter]] (EKF) handles this by linearizing at the current estimate. It keeps the nonlinear functions for the state and the predicted reading, $\hat{\mathbf{x}}^- = f(\hat{\mathbf{x}}, \mathbf{u})$ and $\hat z = c(\hat{\mathbf{x}}^-)$, but in the covariance and gain equations it uses their [[jacobian|Jacobians]], $F = \partial f/\partial\mathbf{x}$ and $H = \partial c/\partial\mathbf{x}$, evaluated at the estimate. That's [linearizing a nonlinear system](lesson:nonlinear-linearization) about an operating point, except that the operating point is wherever the filter thinks the rocket is, so it's done again at every update.

For the barometer, $c$ is the pressure at the altitude $h$, which in our model doesn't depend on the velocity, so the Jacobian is the row $H = [\partial p/\partial h\ \ 0]$. Its one nonzero entry, the slope of pressure against altitude, comes from [[hydrostatic-pressure|hydrostatic balance]]: each thin slab of air is held up by the pressure below it being a little higher than the pressure above, so

$$\frac{\partial p}{\partial h} = -\rho g$$

That's about $-1.225 \times 9.81 \approx -12\,\text{Pa/m}$ at sea level, and about half that at 6 km, where the air is about half as dense.

A linearization is only good near the point where it was taken. So the EKF works well when its estimate is close to the truth, and if it's started far off, or allowed to become overconfident, it works out its slopes in the wrong place, makes corrections of the wrong size, and can wander away from the truth instead of back toward it. It's said to diverge, and that's why flight filters are initialized carefully and tested hard.

```problem
id: baro-jacobian
level: 2
params:
  h: {range: [0, 8000], step: 500}
derived:
  rho: 1.225 * (1 - 0.0065 * h / 288.15)^4.256
  H: -rho * 9.80665
  cm: 100 / abs(H)
prompt: |
  An EKF for altitude and velocity uses barometric pressure $p$ directly as its measurement. In the standard atmosphere the air density at ${{h}}\,\text{m}$ is $\rho = 1.225\,(1 - 0.0065\,h/288.15)^{4.256}\,\text{kg/m}^3$. What is the altitude entry of the measurement Jacobian, $\partial p/\partial h$, at that height, in Pa/m?
answer: H
unit: Pa/m
hints:
  - Hydrostatic balance gives $dp/dh = -\rho g$.
solution: |
  First the density at this altitude, from the formula:

  $$\rho = 1.225 \times \left(1 - \frac{0.0065 \times {{h}}}{288.15}\right)^{4.256} = {{rho:4}}\,\text{kg/m}^3$$

  Hydrostatic balance gives the slope of pressure against altitude, and that slope is the Jacobian's altitude entry (its velocity entry is zero, since the pressure doesn't depend on the velocity):

  $$\frac{\partial p}{\partial h} = -\rho g = -{{rho:4}} \times 9.807 = {{H:3}}\,\text{Pa/m}$$

  Turned around, 1 Pa of sensor noise is worth about ${{cm:3}}\,\text{cm}$ of altitude here. The higher the vehicle flies, the thinner the air and the smaller $|\partial p/\partial h|$, so the same pressure noise makes more altitude noise. The EKF takes care of this by itself, through $H$.
```

:::recap
- Predict: $\hat{\mathbf{x}}^- = F\hat{\mathbf{x}} + G\,a$ and $P^- = FPF^\mathsf{T} + Q$. The uncertainty grows, and the dynamics link the errors of different states.
- Update: the innovation is $y = z - H\hat{\mathbf{x}}^-$, with $S = HP^-H^\mathsf{T} + R$, $K = P^-H^\mathsf{T}S^{-1}$, $\hat{\mathbf{x}} = \hat{\mathbf{x}}^- + Ky$ and $P = (I - KH)P^-$.
- Through the covariance, a measurement of altitude also corrects the velocity. The accelerometer predicts and the barometer anchors.
- Tune $R$ from sensor data, and $Q$ until the innovations are consistent, with $y^2/S$ averaging about 1. Too small a $Q$ makes the filter overconfident.
- The EKF linearizes nonlinear dynamics and measurements about the current estimate at every step.
:::

```problem
id: overconfident-filter
type: self
level: 3
prompts:
  - |
    A model rocket's altitude filter flies well in testing, but on a windy launch the innovations $y$ are positive for two seconds in a row and $y^2/S$ averages about 9. What is happening, and what would you change in the filter?
  - |
    A Kalman filter's velocity estimate stays smooth while the barometer residuals ($y$) grow steadily for several seconds, with $y^2/S$ far above 1. Diagnose the problem and propose two fixes.
rubric:
  - $y^2/S \gg 1$ means the innovations are larger than the filter expects, so it is overconfident ($P$ too small)
  - Runs of one-signed innovations point to something unmodeled (a bias, a disturbance, a wrong model)
  - One fix is to increase $Q$ so the filter admits it can be wrong (and/or check $R$)
  - Another fix is to add the missing effect as a state (e.g. an accelerometer bias) or improve the model
solution: |
  The innovations are far larger than the filter's own $\sqrt S$ says they should be ($y^2/S \approx 9$ would make them about three times as large), and they keep the same sign or keep growing, so two things are wrong. The filter is overconfident, and something systematic is missing from its model. On a windy launch, say, that might be the accelerometer being shaken by gusts and vibration, or a pressure error from the air flowing past the barometer's port. And because $P$ is small, the gain is small, so the filter keeps discounting the very barometer that's trying to tell it so.

  The first fix is to raise $Q$ (and perhaps $R$) until $y^2/S$ comes back to about 1. The better fix is to add the systematic effect to the state, an accelerometer bias for instance, which the barometer can then estimate through the same correlations that let it correct the velocity. Either way, check the result on logged flight data, not only on the bench.
```
