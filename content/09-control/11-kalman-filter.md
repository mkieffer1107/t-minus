---
id: kalman-filter
title: "Estimation II: the Kalman Filter"
summary: The Kalman filter's predict-and-update cycle in matrix form, worked through on the altitude and velocity of a small rocket, where a barometer that measures only altitude ends up correcting the velocity too.
minutes: 100
prereqs:
  - estimation-filters
  - state-space
  - atmosphere
exercises:
  - estimation-filters
  - state-space
  - linear-algebra
  - atmosphere
objectives:
  - Run a Kalman filter's predict and update steps by hand, and say what each term does
  - Propagate a covariance matrix through linear dynamics, and use it to say how far off a prediction may be
  - Work out how much a measurement of one state tells the filter about another
  - Judge from the innovations whether a filter is over- or underconfident, and choose what to change
  - Linearize a nonlinear sensor for an extended Kalman filter
practice:
  - finish-the-velocity-update
  - after-the-lockout
  - better-barometer
  - trust-the-filter
  - give-the-bias-a-state
  - reading-in-pascals
  - overconfident-filter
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
Start with no correlation at all, $P = \begin{bmatrix} p_h & 0 \\ 0 & p_v \end{bmatrix}$, leave $Q$ out, and multiply out $FPF^\mathsf{T}$. Off the diagonal there's something that wasn't there before. What is it? And why should coasting for a time $T$ make one?

```formula
lhs: P^-_{hv}
answer: T * pv
vars: [T, ph, pv]
symbols: {ph: p_h, pv: p_v}
catch:
  - answer: T^2 * pv
    say: That's what the altitude variance gains, in the top-left corner. Look at the top right.
  - answer: ph + T * pv
    say: Check where the zeros are in P. The altitude variance doesn't reach this corner.
```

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

```problem
id: after-the-lockout
level: 2
params:
  sh: {range: [0.5, 1.5], step: 0.1}
  sv: {range: [0.5, 1.5], step: 0.1}
  rho: {range: [0.3, 0.8], step: 0.1}
  t: {range: [1.5, 4], step: 0.5}
  sb: {range: [0.6, 1.8], step: 0.1}
derived:
  phv: round(rho * sh * sv, 2)
  pred: sh^2 + 2 * t * phv + t^2 * sv^2
  spred: sqrt(pred)
  S: pred + sb^2
  gate: 3 * sqrt(S)
  narrow: 3 * sqrt(sh^2 + sb^2)
require: sb^2 > 0.08 * pred
prompt: |
  Close to the speed of sound, shock waves sweep over the small hole through which a rocket's barometer breathes, and its readings are nonsense for a while. So the flight computer stops listening to it and carries on with the accelerometer alone.

  At the moment it stops listening, the standard deviations of its errors are ${{sh}}\,\text{m}$ in altitude and ${{sv}}\,\text{m/s}$ in velocity, and the covariance between them is ${{phv}}\,\text{m}^2/\text{s}$. It listens again ${{t}}\,\text{s}$ later. The barometer's own noise has a standard deviation of ${{sb}}\,\text{m}$.

  As a safeguard, the software throws away any reading that misses its prediction by more than three times the standard deviation it expects for such a miss. By how many meters may the first reading miss and still be accepted? Take the accelerometer as perfect over these few seconds.
answer: gate
unit: m
hints:
  - Two independent things make the reading differ from the prediction. What are they, and what happens to their variances?
  - The whole gap can be one prediction step, with $T = {{t}}\,\text{s}$ in $F$.
solution: |
  The safeguard needs the standard deviation of the miss, and the miss is the innovation, whose variance is $S = P^-_{hh} + R$. So we need the altitude variance at the end of the gap.

  With a perfect accelerometer there's no $Q$, and the gap can be taken as one long step of $T = {{t}}\,\text{s}$. The top-left entry of $FPF^\mathsf{T}$ is

  $$P^-_{hh} = P_{hh} + 2T\,P_{hv} + T^2P_{vv} = {{sh}}^2 + 2 \times {{t}} \times {{phv}} + {{t}}^2 \times {{sv}}^2 \approx {{pred}}\,\text{m}^2$$

  The barometer adds its own variance, and then we take three standard deviations:

  $$S = {{pred}} + {{sb}}^2 \approx {{S}}\,\text{m}^2, \qquad 3\sqrt{S} \approx {{gate:3}}\,\text{m}$$

  The velocity error is what makes it grow during the gap. If the covariance hadn't been carried forward, the software would have allowed only $3\sqrt{ {{sh}}^2 + {{sb}}^2 } \approx {{narrow:3}}\,\text{m}$, and it could have thrown away good readings one after another, all the way to the ground.
```

## The barometer corrects the velocity

For our barometer, $H = [1\ 0]$. Multiplying $P^-$ on the right by $H^\mathsf{T}$ keeps its first column, and multiplying on the left by $H$ too keeps only the top-left entry:

$$P^-H^\mathsf{T} = \begin{bmatrix} P^-_{hh} \\ P^-_{vh} \end{bmatrix}, \qquad HP^-H^\mathsf{T} = P^-_{hh}$$

So $S$ is a single number here, and its inverse is just $1/S$.

:::think
Put these into $K = P^-H^\mathsf{T}S^{-1}$. The gain has two entries. Find the lower one, $K_v$, which says how many meters per second to add to the velocity for each meter of surprise in the altitude.

```formula
lhs: K_v
answer: Pvh / (Phh + R)
vars: [Pvh, Phh, R]
symbols: {Pvh: "P^-_{vh}", Phh: "P^-_{hh}"}
catch:
  - answer: Phh / (Phh + R)
    say: That's the upper entry, the one that corrects the altitude.
  - answer: Pvh / Phh
    say: You'd be right if the barometer were perfect. What else goes into S?
  - answer: Pvh / (Pvh + R)
    say: The top is right. For the bottom, look again at which entry H keeps when it stands on both sides.
```

---

$S = HP^-H^\mathsf{T} + R = P^-_{hh} + R$, and dividing the column $P^-H^\mathsf{T}$ by it gives both entries at once:

$$K = \frac{1}{P^-_{hh} + R}\begin{bmatrix} P^-_{hh} \\ P^-_{vh} \end{bmatrix}, \qquad K_v = \frac{P^-_{vh}}{P^-_{hh} + R}$$
:::

The top entry is the one-dimensional [[kalman-gain]] we already know. The bottom one is new, and it's the answer to the puzzle at the start: the velocity is corrected by $K_v\,y$, in proportion to how strongly the velocity errors are tied to the altitude errors. If the barometer reads higher than predicted, the filter infers that its altitude is probably too low and, since the two errors go together, that the rocket is probably climbing faster than it thought. The tie was made in the prediction step, where coasting turned velocity error into altitude error. Without it, with $P^-_{vh} = 0$, the barometer would leave the velocity alone.

The limits read as in one dimension. A perfect barometer ($R \to 0$) gives $K_h \to 1$, so the altitude is set to the reading, and $K_v \to P^-_{vh}/P^-_{hh}$, the regression slope of velocity error on altitude error. A useless one ($R \to \infty$) gives $K \to 0$. In the third frame of the drawing above, the narrow strip of altitudes the barometer allows cuts across the tilted ellipse, and because the ellipse leans, what's left is shorter in velocity too.

:::example[One cycle on the flight computer]
The filter runs at $T = 0.1\,\text{s}$. The current estimate is $\hat h = 100\,\text{m}$, $\hat v = 20\,\text{m/s}$, with $P = \begin{bmatrix} 2 & 1 \\ 1 & 1 \end{bmatrix}$. The accelerometer reads a net $a = 2\,\text{m/s}^2$, with $\sigma_a = 1\,\text{m/s}^2$. The barometer, with $R = 1\,\text{m}^2$, then reads $z = 103.0\,\text{m}$. Run one cycle of prediction and update.

---

A guess first. At 20 m/s the rocket should be near 102 m a tenth of a second from now, and the barometer says 103. Its variance is smaller than our altitude variance, so the altitude should move up by more than half of that meter, and with the errors linked, the velocity should rise a little too.

The reading was taken a tenth of a second after the estimate, so the two can't be compared yet. That's why the prediction comes first, for the estimate and for its covariance, and only then the gain.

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

```problem
id: finish-the-velocity-update
level: 1
params:
  phh: {range: [1, 5], step: 0.5}
  phv: {range: [0.4, 1.6], step: 0.1}
  pvv: {range: [0.5, 2.5], step: 0.1}
  R: {range: [0.1, 0.6], step: 0.05}
  vm: {range: [30, 120], step: 1}
  y: {range: [-2.5, 2.5], step: 0.1}
derived:
  z: round(vm + y, 1)
  S: pvv + R
  Kh: phv / S
  dh: Kh * y
require: [phh * pvv > 1.2 * phv^2, abs(y) > 0.6, abs(phv - pvv) > 0.05]
prompt: |
  This one is half done, and you finish it.

  Our rocket has been given a satellite-navigation receiver as well, and what it reports is the vertical velocity. So this time the sensor sees the velocity and knows nothing about the altitude, $H = [0\ \ 1]$. Its noise variance is $R = {{R}}\,(\text{m/s})^2$. Just before it reports, the filter has $\hat v^- = {{vm}}\,\text{m/s}$ and

  $$P^- = \begin{bmatrix} P^-_{hh} & P^-_{hv} \\ P^-_{vh} & P^-_{vv} \end{bmatrix} = \begin{bmatrix} {{phh}} & {{phv}} \\ {{phv}} & {{pvv}} \end{bmatrix}$$

  The receiver reads ${{z}}\,\text{m/s}$.

  **First,** the surprise is $y = {{z}} - {{vm}} = {{y}}\,\text{m/s}$.

  **Second,** this $H$ picks the bottom-right entry of $P^-$, so the variance of the surprise is $S = {{pvv}} + {{R}} = {{S}}\,(\text{m/s})^2$.

  **Third,** find the gain, and from it how far this reading moves the *altitude* estimate. Give the sign.
answer: dh
unit: m
hints:
  - The gain is $P^-H^\mathsf{T}/S$. Which column of $P^-$ does $H^\mathsf{T} = \begin{bmatrix} 0 \\ 1 \end{bmatrix}$ keep?
  - The altitude's gain is the top entry of that column, divided by $S$.
solution: |
  Multiplying $P^-$ on the right by $H^\mathsf{T}$ keeps its second column, so

  $$K = \frac{1}{ {{S}} }\begin{bmatrix} {{phv}} \\ {{pvv}} \end{bmatrix}, \qquad K_h = \frac{ {{phv}} }{ {{S}} } = {{Kh}}\,\text{s}$$

  The units are meters of altitude per meter per second of surprise, which is seconds. Times the surprise, that's

  $$\Delta\hat h = {{Kh}} \times ({{y}}) \approx {{dh:3}}\,\text{m}$$

  It's the barometer's trick the other way around. The altitude variance, ${{phh}}\,\text{m}^2$, wasn't needed for this.
```

```problem
id: better-barometer
level: 3
params:
  phh: {range: [1.5, 4], step: 0.1}
  pvv: {range: [0.8, 2.5], step: 0.1}
  rho: {range: [0.5, 0.85], step: 0.05}
  R: {range: [0.5, 4], step: 0.25}
derived:
  phv: round(rho * sqrt(phh * pvv), 2)
  S: phh + R
  cut: phv^2 / S
  after: pvv - cut
  sv: sqrt(after)
  tm: 3 * sv / 9.81
  bestvar: pvv - phv^2 / phh
  best: sqrt(bestvar)
  tbest: 3 * best / 9.81
prompt: |
  The flight computer fires the parachute charge when its estimate of the vertical velocity falls through zero, so what matters near the top is how far off that velocity may be. Let's find out what one barometer reading does for it, and how much a better barometer could help.
steps:
  - ask: |
      Just before the reading the covariance is $P^-$, and the barometer's noise variance is $R$. Use $P = (I - KH)P^-$ to write the variance of the velocity just after it.
    lhs: P_{vv}
    answer: Pvv - Phv^2 / (Phh + R)
    vars: {Pvv: [2, 4], Phv: [0.5, 1.2], Phh: [1.5, 4], R: [0.5, 4]}
    symbols: {Pvv: "P^-_{vv}", Phv: "P^-_{hv}", Phh: "P^-_{hh}"}
    catch:
      - {answer: Pvv * (1 - Phv / (Phh + R)), say: "That's the rule from one dimension, with the velocity's gain in it. Write out I − KH: its bottom row has two entries."}
      - {answer: Pvv * R / (Phh + R), say: "That's how the altitude variance shrinks. The barometer doesn't see the velocity directly."}
      - {answer: Pvv + Phv^2 / (Phh + R), say: "This says a reading makes the velocity less certain. Check the sign in I − KH."}
    hints:
      - The bottom row of $I - KH$ is $[-K_v\ \ 1]$. Multiply it into the second column of $P^-$.
      - $K_v = P^-_{hv}/(P^-_{hh} + R)$.
    solution: |
      With $H = [1\ \ 0]$, the bottom row of $I - KH$ is $[-K_v\ \ 1]$. Multiply it into the second column of $P^-$, which holds $P^-_{hv}$ and $P^-_{vv}$, and put in $K_v = P^-_{hv}/(P^-_{hh} + R)$:

      $$P_{vv} = P^-_{vv} - K_v\,P^-_{hv} = P^-_{vv} - \frac{(P^-_{hv})^2}{P^-_{hh} + R}$$

      With no covariance the reading would leave the velocity as uncertain as it was.
  - ask: |
      Near the top of a flight, $P^-_{hh} = {{phh}}\,\text{m}^2$, $P^-_{hv} = {{phv}}\,\text{m}^2/\text{s}$ and $P^-_{vv} = {{pvv}}\,(\text{m/s})^2$, and the barometer has $R = {{R}}\,\text{m}^2$. What is the standard deviation of the velocity just after a reading?
    answer: sv
    unit: m/s
    solution: |
      $$P_{vv} = {{pvv}} - \frac{ {{phv}}^2 }{ {{phh}} + {{R}} } \approx {{after}}\,(\text{m/s})^2$$

      and the standard deviation is its square root, $\sigma_v \approx {{sv:3}}\,\text{m/s}$.
  - ask: |
      Suppose the estimate stays as good as that until the charge fires, and is wrong by three standard deviations. How many seconds early or late does the charge fire? Take $g = 9.81\,\text{m/s}^2$ and leave out the air.
    answer: tm
    unit: s
    hints:
      - How fast does the velocity change as the rocket goes over the top?
    solution: |
      Going over the top the rocket is in free fall, so its velocity changes by $9.81\,\text{m/s}$ every second. An error of $3 \times {{sv}}\,\text{m/s}$ is then worth

      $$\frac{3 \times {{sv}} }{9.81} \approx {{tm:3}}\,\text{s}$$
  - ask: |
      A supplier says a much quieter barometer would all but remove that error. Take the best case, a barometer with no noise at all, and the same $P^-$ before the reading. How large is the three-standard-deviation error in the timing now?
    answer: tbest
    unit: s
    hints:
      - Which symbol in your formula describes the barometer? Set it to its best possible value.
    solution: |
      Put $R = 0$ in the formula:

      $$P_{vv} = {{pvv}} - \frac{ {{phv}}^2 }{ {{phh}} } \approx {{bestvar}}\,(\text{m/s})^2, \qquad \sigma_v \approx {{best}}\,\text{m/s}, \qquad \frac{3 \times {{best}} }{9.81} \approx {{tbest:3}}\,\text{s}$$

      So from ${{tm:3}}\,\text{s}$ it comes down to ${{tbest:3}}\,\text{s}$ and no further, whatever we pay. A perfect altitude tells us about the velocity only as far as the two errors go together. For the rest we'd need more readings, a better accelerometer, or a sensor that sees the velocity.
```

## Tuning, and the extended Kalman filter

Once the model is written down, the equations follow, and nobody chooses them. What the engineer chooses is $Q$ and $R$, and that choice, [[filter-tuning]], is where the real work lies. (These are not [LQR](lesson:lqr)'s weights, though the letters are the same on purpose: there they priced error and effort, here they say how much to distrust the model and the sensor.) $R$ can usually be measured: log the barometer on the bench while nothing moves and take the variance. $Q$ is harder, because it has to cover everything the model leaves out. That's the accelerometer's noise, but also vibration, a bias that wanders, and the rocket's tilt, since the accelerometer measures along the body and our model treats that direction as straight up.

So $Q$ is chosen and then checked, and the filter can do the checking itself, through its innovations.

:::think
At every step the filter writes two numbers to the log: the surprise $y$, and the variance $S$ it expected that surprise to have. You have a whole flight of them. Nobody knows the true altitude. How could you still tell whether the filter's idea of its own accuracy is right?

---

If the tuning is right, the innovations should look like honest noise: zero on average, uncorrelated from step to step, and the size the filter expects. That size is $S$, the filter's own prediction of the variance of $y$, so if the filter is right, $y^2$ averages $S$ and the normalized value $y^2/S$ averages about 1. So take the average of $y^2/S$ over the flight, and look through the $y$'s for long runs of one sign.
:::

What you find tells you which way the tuning is wrong.

:::rule[Reading the innovations]
- If $y^2/S$ averages well above 1, the filter is overconfident: $P$ is too small, usually because $Q$ is too small. It will discount the measurements, and it can drift away from the truth while reporting a small error.
- If $y^2/S$ averages well below 1, the filter is underconfident: $Q$ or $R$ is too large. With $Q$ too large the estimate is noisier than it needs to be, and with $R$ too large it's more sluggish than it needs to be.
- If the innovations keep one sign for many steps, there's a bias the model doesn't contain. Add it as a state.
:::

Now the cheat from earlier. Real sensors are rarely linear. A barometer measures pressure, which in the [[standard-atmosphere|standard atmosphere]] falls roughly exponentially with altitude, and GPS measures ranges, which are square roots of sums of squares. The [[extended-kalman-filter]] (EKF) handles this by linearizing at the current estimate. It keeps the nonlinear functions for the state and the predicted reading, $\hat{\mathbf{x}}^- = f(\hat{\mathbf{x}}, \mathbf{u})$ and $\hat z = c(\hat{\mathbf{x}}^-)$, but in the covariance and gain equations it uses their [[jacobian|Jacobians]], $F = \partial f/\partial\mathbf{x}$ and $H = \partial c/\partial\mathbf{x}$, evaluated at the estimate. That's [linearizing a nonlinear system](lesson:nonlinear-linearization) about an operating point, except that the operating point is wherever the filter thinks the rocket is, so it's done again at every update.

For the barometer, $c$ is the pressure at the altitude $h$, which in our model doesn't depend on the velocity, so the Jacobian is the row $H = [\partial p/\partial h\ \ 0]$. Its one nonzero entry is the slope of pressure against altitude.

:::think
Find that slope from the density $\rho$ of the air around the rocket. Think of a slab of still air, one square meter across and $dh$ thick, and ask what holds it up.

```formula
lhs: \frac{\partial p}{\partial h}
answer: -rho * g
vars: [rho, g]
symbols: {rho: \rho}
catch:
  - answer: rho * g
    say: That's the right size. Does the pressure go up or down as the rocket climbs?
```

---

The slab weighs $\rho g\,dh$, and the only thing holding it up is that the pressure under it is a little higher than the pressure on top. Over a climb of $dh$ the pressure therefore changes by $dp = -\rho g\,dh$:

$$\frac{\partial p}{\partial h} = -\rho g$$

This is [[hydrostatic-pressure|hydrostatic balance]], the same step that started [the atmosphere lesson](lesson:atmosphere).
:::

At sea level the slope is about $-1.225 \times 9.81 \approx -12\,\text{Pa/m}$, and it's about half that at 6 km, where the air is about half as dense.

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

```problem
id: trust-the-filter
level: 2
params:
  real: {range: [0.35, 1.5], step: 0.05}
  sr: {range: [0.4, 1], step: 0.05}
  lim: {range: [0.6, 1.2], step: 0.1}
  frac: {range: [0.35, 0.6], step: 0.05}
derived:
  claim: round(frac * lim, 2)
  rms: round(hypot(real, sr), 2)
  got: sqrt(rms^2 - sr^2)
  margin: lim - got
  expect: hypot(claim, sr)
require: [abs(margin) > 0.12, got > 1.25 * claim]
prompt: |
  A test vehicle that lands on its engine estimates its altitude with a Kalman filter fed by an accelerometer and a radar altimeter. The landing logic is only safe if the altitude the filter *predicts*, just before each altimeter reading, is good to ${{lim}}\,\text{m}$ (one standard deviation).

  The filter reports that it is: it gives the standard deviation of its predicted altitude as ${{claim}}\,\text{m}$. You also have two records.

  - From the last flight, the differences between each altimeter reading and the altitude predicted for it, 5,000 of them. They average zero, and their root mean square is ${{rms}}\,\text{m}$.
  - From the bench, the altimeter looking at a fixed target. Its readings scatter with a standard deviation of ${{sr}}\,\text{m}$, and you have reason to think that it's no worse in flight.

  Is the landing logic safe? Answer with the allowed standard deviation minus the one the filter really achieved, in meters, negative if it isn't good enough.
answer: margin
unit: m
abs: 0.03
hints:
  - The filter's own figure is a claim. Which of the numbers were measured?
  - The differences contain two independent errors, and their variances add.
solution: |
  The filter's ${{claim}}\,\text{m}$ is only what follows from its own $Q$ and $R$, so leave it aside and use what was measured. The logged differences are innovations, and each holds two independent errors, that of the prediction and that of the altimeter. The variances add, so the prediction's share is what's left when the altimeter's is taken away:

  $$\sigma^2 = {{rms}}^2 - {{sr}}^2 \quad\Longrightarrow\quad \sigma = \sqrt{ {{rms}}^2 - {{sr}}^2 } \approx {{got:3}}\,\text{m}$$

  Against the allowed ${{lim}}\,\text{m}$ that leaves ${{lim}} - {{got:3}} \approx {{margin:.2f}}\,\text{m}$.

  Either way the filter is overconfident. By its own account the differences should have had a root mean square of $\sqrt{ {{claim}}^2 + {{sr}}^2 } \approx {{expect:3}}\,\text{m}$, and they had ${{rms}}\,\text{m}$. The altimeter is as good as the bench says, so the thing to raise is $Q$.
```

```problem
id: give-the-bias-a-state
level: 3
params:
  sb: {range: [0.05, 0.3], step: 0.01}
  T: {range: [4, 10], step: 0.5}
  sz: {range: [0.5, 2], step: 0.1}
derived:
  g1: T^2 / 2
  pb: sb^2
  phh: g1^2 * pb
  phb: -g1 * pb
  S: phh + sz^2
  Kb: phb / S
  pbn: pb - phb^2 / S
  sbn: sqrt(pbn)
  fold: sb / sbn
require: [fold > 1.3, fold < 3.3]
prompt: |
  The innovations of an altitude filter keep the same sign for seconds at a time, and you suspect the accelerometer. It reads the true acceleration *plus* a bias $b$. So you give the filter a third state, $\mathbf x = [h,\ v,\ b]^\mathsf{T}$, treat the bias as constant from one step to the next, and let the prediction take the estimated bias off the reading $a$ before using it.
steps:
  - ask: |
      The matrix $F$ now has three rows and three columns. Write the altitude line, $h_{k+1} = \dots$, for a step of length $T$ with the corrected acceleration in it, and read off the entry in the altitude row and the bias column.
    lhs: F_{hb}
    answer: -T^2 / 2
    vars: {T: [0.05, 5]}
    catch:
      - {answer: T^2 / 2, say: "Check the sign. The prediction takes the bias off the reading."}
      - {answer: -T, say: "That's the entry in the velocity row. What does the bias do to the altitude?"}
    hints:
      - The corrected acceleration is $a - b$. Put it where $a$ stood in the altitude line of the lesson.
    solution: |
      The corrected acceleration is $a - b$, so

      $$h_{k+1} = h_k + T\,v_k + \tfrac12T^2(a_k - b_k), \qquad v_{k+1} = v_k + T\,(a_k - b_k), \qquad b_{k+1} = b_k$$

      In the first line $b$ is multiplied by $-\tfrac12T^2$, and that's the entry. The whole matrix is

      $$F = \begin{bmatrix} 1 & T & -\tfrac12T^2 \\ 0 & 1 & -T \\ 0 & 0 & 1 \end{bmatrix}$$
  - ask: |
      Say the three errors start out with no correlation between them, with variances $p_h$, $p_v$ and $p_b$. After one prediction, leaving $Q$ out, what is the covariance between the altitude error and the bias error?
    lhs: P^-_{hb}
    answer: -T^2 * pb / 2
    vars: {T: [0.05, 5], ph: [0.5, 4], pv: [0.5, 4], pb: [0.01, 1]}
    symbols: {ph: p_h, pv: p_v, pb: p_b}
    catch:
      - {answer: T^2 * pb / 2, say: "The size is right. If the bias is larger than you think, which way is the altitude you predicted wrong?"}
      - {answer: T^4 * pb / 4, say: "That's what the bias adds to the altitude variance. You want the covariance, so only one of the two errors gets the factor."}
      - {answer: -T * pb, say: "That's the covariance of the velocity and the bias."}
    hints:
      - It's the altitude row of $F$, times $P$, times the bias row of $F$ turned on its side.
      - Or in words, the new altitude error is $e_h + T e_v - \tfrac12T^2 e_b$, and the bias error is still $e_b$. Average their product.
    solution: |
      The new altitude error is $e_h + T\,e_v - \tfrac12T^2\,e_b$, and the bias error is still $e_b$. Multiply the two and average. The first two terms have nothing to do with $e_b$, so they average to zero, and

      $$P^-_{hb} = -\tfrac12T^2\,\mathrm{E}[e_b^2] = -\tfrac12T^2\,p_b$$

      It isn't zero, so from now on a barometer reading will correct the bias too.
  - ask: |
      How well can the barometer find the bias? Suppose the rocket leaves the pad with altitude and velocity known exactly and only the bias uncertain, with a standard deviation of ${{sb}}\,\text{m/s}^2$. Take the first ${{T}}\,\text{s}$ of flight as one long step, with no other error in the accelerometer. Then comes a single barometer reading, with ${{sz}}\,\text{m}$ of noise. What is the standard deviation of the bias after it?
    answer: sbn
    unit: m/s²
    tolerance: 0.03
    hints:
      - Before the reading, the altitude is uncertain only because the bias is. What is $P^-_{hh}$?
      - The reading corrects the bias the way it corrected the velocity in the lesson, with $P^-_{hb}$ in place of $P^-_{hv}$.
    solution: |
      The whole altitude error comes from the bias, $-\tfrac12T^2e_b$, with $\tfrac12T^2 = {{g1}}\,\text{s}^2$. The bias variance starts at $p_b = {{sb}}^2 = {{pb}}$, so

      $$P^-_{hh} = {{g1}}^2 \times {{pb}} \approx {{phh}}\,\text{m}^2, \qquad P^-_{hb} = -{{g1}} \times {{pb}} \approx {{phb}}$$

      The barometer's surprise has variance $S = {{phh}} + {{sz}}^2 \approx {{S}}\,\text{m}^2$. The bias variance shrinks by the square of its covariance with the altitude, divided by $S$, just as the velocity's does:

      $$p_b - \frac{(P^-_{hb})^2}{S} \approx {{pbn:3}} \quad\Longrightarrow\quad \sigma_b \approx {{sbn:3}}\,\text{m/s}^2$$

      That's ${{fold:2}}$ times better than before. The time comes in as $T^2$, so a bias is hard to see at first, and after a few more seconds it gives itself away.
```

```problem
id: reading-in-pascals
level: 3
params:
  h: {range: [1000, 7000], step: 250}
  sh: {range: [1.5, 5], step: 0.5}
  sp: {range: [8, 40], step: 1}
  d: {range: [-9, 9], step: 0.5}
derived:
  Tk: round(288.15 - 0.0065 * h, 1)
  ph: round(101325 * (1 - 0.0065 * h / 288.15)^5.256)
  z: round(ph - ph / (287 * Tk) * 9.81 * d)
  y: z - ph
  rho: ph / (287 * Tk)
  H: -rho * 9.81
  Hp: rho * 9.81
  seen: Hp * sh
  S: Hp^2 * sh^2 + sp^2
  K: H * sh^2 / S
  dh: K * y
  naive: y / H
  ground: -12.02 * sh^2 / (12.02^2 * sh^2 + sp^2) * y
require: [abs(d) > 2, abs(dh) > 0.5, abs(ground / dh - 1) > 0.05]
prompt: |
  A sounding rocket's flight computer runs an extended Kalman filter, and feeds it the barometer's reading as it comes, in pascals. At this moment the filter predicts an altitude of ${{h}}\,\text{m}$, with a standard deviation of ${{sh}}\,\text{m}$. Its model of the atmosphere says that the air up there is at ${{ph}}\,\text{Pa}$ and ${{Tk}}\,\text{K}$.

  The barometer reads ${{z}}\,\text{Pa}$, with ${{sp}}\,\text{Pa}$ of noise (one standard deviation). By how many meters does this reading move the altitude estimate? Give the sign, positive for up. Take $g = 9.81\,\text{m/s}^2$ and $287\,\text{J/(kg·K)}$ for the gas constant of air.
answer: dh
unit: m
tolerance: 0.03
hints:
  - The surprise is in pascals and the state is in meters. What connects a small change in one to a small change in the other, here, at this altitude?
  - You need the density of the air outside. [The atmosphere lesson](lesson:atmosphere) got it from pressure and temperature with the gas law.
  - $K = P^-H^\mathsf{T}S^{-1}$ with $S = HP^-H^\mathsf{T} + R$. Everything in $S$ has to be in $\text{Pa}^2$.
solution: |
  The sensor speaks in pascals and the estimate is in meters, so the first thing we need is the slope between them, $H = \partial p/\partial h = -\rho g$. The density isn't given, but the pressure and the temperature are, and [the gas law](lesson:atmosphere) gives

  $$\rho = \frac{p}{R_{\text{air}}T} = \frac{ {{ph}} }{287 \times {{Tk}} } \approx {{rho}}\,\text{kg/m}^3, \qquad H = -{{rho}} \times 9.81 \approx {{H}}\,\text{Pa/m}$$

  Now it's an ordinary update. The altitude's uncertainty, seen through the sensor, is ${{Hp}} \times {{sh}} \approx {{seen}}\,\text{Pa}$, and the sensor adds its own, so

  $$S = {{seen}}^2 + {{sp}}^2 \approx {{S}}\,\text{Pa}^2, \qquad K = \frac{P^-H}{S} = \frac{ {{sh}}^2 \times ({{H}}) }{ {{S}} } \approx {{K}}\,\text{m/Pa}$$

  The surprise is ${{z}} - {{ph}} = {{y}}\,\text{Pa}$, and the correction is

  $$\Delta\hat h = {{K}} \times ({{y}}) \approx {{dh:3}}\,\text{m}$$

  The gain is negative because a higher pressure means a lower altitude. Turned straight into altitude, the surprise would have been ${{naive:3}}\,\text{m}$. The filter goes only part of the way, because the reading is noisy too.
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
