---
id: probability-noise
title: Probability, Noise and Least Squares
summary: How to put a number on scatter, the Gaussian and its one-, two- and three-sigma bands, why independent errors add as squares, and how to draw the best line through noisy points.
minutes: 40
prereqs:
  - linear-algebra
objectives:
  - Compute mean, variance and standard deviation
  - Use the Gaussian distribution and the one-, two- and three-sigma rules
  - Combine independent errors (root-sum-square) and propagate uncertainty through a formula
  - Fit a line by least squares and read its residuals
terms:
  - random-variable
  - gaussian-distribution
  - variance
  - standard-deviation
  - root-sum-square
  - least-squares
  - covariance
notes: "Hooks: averaging N noisy samples improves by sqrt(N); landing dispersion ellipses; tolerance
  stack-ups. Widget: noisy sensor samples with averaging window showing sigma/sqrt(N). Normal equations via
  the linear-algebra lesson."
---

When a Falcon 9 first stage comes back for a landing at sea, it comes down on an uncrewed barge whose deck is about 50 m wide, after a flight of hundreds of kilometers through winds nobody could measure in advance. Nobody claims it lands exactly on the target. What the engineers can say is that it lands within some distance of the target nearly every time, and they can put a number on "nearly".

Nothing real comes without scatter. Hold a gyroscope perfectly still and it still reports a small rate that wanders about. So we need a way to describe scatter with a number or two, to combine the scatter from several sources, and to get the best estimate out of scattered data.

## Mean, variance and the Gaussian

Read that motionless gyro a thousand times and you get a thousand slightly different numbers. No single reading can be predicted, but the pile of them has a definite shape: they cluster around some value and thin out on both sides. A quantity like that, different every time you look and yet following a fixed pattern, is called a [[random-variable]], and I'll write it $x$.

Two numbers sum up the pattern. The first is where the pile is centered, the **mean** $\mu$, the average of a great many readings. The second should say how wide the pile is. The natural thing to try is the average of $x - \mu$, but that's exactly zero, because the readings above the mean cancel the ones below. Squaring first gets rid of the signs, and that gives the [[variance]], the mean squared distance from the mean:

$$\sigma^2 = \mathbb{E}\big[(x-\mu)^2\big]$$

The $\mathbb{E}$ means "the average over many readings". The variance has the units of $x$ squared, so we take its square root $\sigma$, the [[standard-deviation]], which is back in the units of $x$ and is the number that gets quoted: a gyro with $\sigma = 0.02\,^\circ/\text{s}$, for instance. (When all you have is $N$ samples, you estimate $\sigma^2$ as $\sum(x_i - \bar x)^2/(N-1)$. The $N-1$ in place of $N$ corrects for having used the same data to find $\bar x$.)

Now for the shape of the pile. Add up a lot of small independent errors and the sum comes out bell-shaped, pretty much whatever each error looks like on its own. That's the central limit theorem, and it's why the bell curve, the [[gaussian-distribution]], is the standard model of noise:

$$p(x) = \frac{1}{\sigma\sqrt{2\pi}}\exp\!\left[-\frac{(x-\mu)^2}{2\sigma^2}\right]$$

I'm not going to prove the central limit theorem, but we can read the formula. Look at how $x$ gets in. It appears only as $(x - \mu)/\sigma$, which is the distance from the mean counted in standard deviations. So every Gaussian is the same curve, slid along to $\mu$ and stretched by $\sigma$. That distance is squared, which makes the curve symmetric about the mean. The exponential makes it fall away fast: at $2\sigma$ out it's down to $e^{-2} \approx 0.14$ of its peak. And the factor in front is there to make the total area 1, as a probability has to be, because $\int e^{-u^2/2}\,du = \sqrt{2\pi}$.

What you'll use most is the chance that a reading lands within $k\sigma$ of the mean, which is the area under the curve over that band:

| Within | Probability |
|:--:|:--:|
| $\pm 1\sigma$ | 68.3% |
| $\pm 2\sigma$ | 95.4% |
| $\pm 3\sigma$ | 99.7% |

::figure[The Gaussian distribution of a reading with mean $\mu$ and standard deviation $\sigma$. The shaded band within one standard deviation of the mean holds 68% of the area, so 68% of the readings land there. The band out to two standard deviations holds 95%.]{src="figures/probability-noise-gaussian.svg" alt="A bell curve centered on mu, shaded between mu minus sigma and mu plus sigma and labeled 68.3 percent; brackets below span plus or minus 2 sigma (95.4 percent) and 3 sigma (99.7 percent)."}

:::think
A pressure sensor reads $100\,\text{kPa}$ with $\sigma = 2\,\text{kPa}$. A flight rule says "abort if the reading exceeds 106 kPa". The sensor is perfectly healthy. How often does a single reading cross that line anyway?

---

A reading of 106 is $+3\sigma$. The table says 0.3% of readings fall outside $\pm3\sigma$ (0.27%, to one more digit), but that counts both sides and the rule only cares about the high one, so halve it: 0.135%, or 1 reading in 740.

That sounds rare until you count the readings. If the sensor reports 100 times a second, a healthy sensor trips the rule about once every 7 seconds. So a threshold needs more margin than $3\sigma$, or logic that waits for several readings in a row before it acts. And real noise often has heavier tails than a Gaussian, so the $3\sigma$ figure is a property of the model and no guarantee about the sensor.
:::

```problem
id: gaussian-rules
level: 1
quick: true
params:
  mu: {range: [20, 100], step: 5}
  sigma: {range: [1, 6], step: 0.5}
cases:
  - {k: 1, pct: 68}
  - {k: 2, pct: 95}
  - {k: 3, pct: 99.7}
derived:
  hi: mu + k * sigma
  lo: mu - k * sigma
prompt: |
  A sensor's readings are Gaussian with mean ${{mu}}$ and standard deviation ${{sigma}}$. About ${{pct}}\%$ of the readings fall in an interval centered on the mean. What is the upper end of that interval?
answer: hi
tolerance: 0.01
solution: |
  From the table, ${{pct}}\%$ is the band out to $\pm{{k}}\sigma$. So the upper end sits ${{k}}\sigma$ above the mean, at $\mu + {{k}}\sigma = {{mu}} + {{k}}\times{{sigma}} = {{hi}}$ (and the lower end is at {{lo}}).
```

## Combining errors

A star tracker's reading is off a little because of noise in its detector, and off a little more because the tracker isn't mounted quite straight. Say each error has a standard deviation of 10 arcseconds. What do the two come to together?

The first guess is 20, and it's too big. Independent errors sometimes push the same way and sometimes partly cancel. To find out what does add, write the two deviations from their means as $\delta x$ and $\delta y$, and square their sum, since a variance is an average of squares:

$$(\delta x + \delta y)^2 = \delta x^2 + \delta y^2 + 2\,\delta x\,\delta y$$

Now average over many trials. The first two terms average to the two variances. If the errors are independent, the average of the product $\delta x\,\delta y$ is the product of the two averages, and the average deviation from a mean is zero. So the cross term drops out, and for independent errors it's the **variances** that add:

$$\begin{aligned} \sigma_{x+y}^2 &= \sigma_x^2 + \sigma_y^2 \\ \Rightarrow\quad \sigma_{\text{total}} &= \sqrt{\sigma_1^2 + \sigma_2^2 + \dots} \end{aligned}$$

This is the [[root-sum-square]], RSS for short, and people also say the errors add "in quadrature". For our star tracker it gives $\sqrt{100 + 100} \approx 14$ arcseconds.

Error budgets are built this way. Take a pointing budget with contributions of 10, 20 and 15 arcseconds from three independent sources. The RSS is $\sqrt{100+400+225} = 27$ arcseconds, where adding the worst cases would have given 45. Look under the root, though: the 20 contributes 400 of the 725. The largest term dominates an RSS, so shrinking the 10 arcsecond contribution would buy almost nothing.

Averaging follows from the same rule. Take $N$ independent readings, each with variance $\sigma^2$. Their sum has variance $N\sigma^2$, since variances add. The mean is the sum divided by $N$, and dividing a quantity by $N$ divides its variance by $N^2$ (variance is a squared thing). So the mean has variance $N\sigma^2/N^2 = \sigma^2/N$, and its standard deviation is

$$\sigma_{\bar x} = \frac{\sigma}{\sqrt N}$$

Average 100 readings and the result is 10 times steadier than one reading.

::widget{name="noise-averaging"}

Slide $N$ up and watch the running average settle toward the true value, with the band $\sigma/\sqrt N$ closing in around it. Press "New noise" a few times at a fixed $N$: the average lands in a different place each time, and how far it lands from the truth is what the band predicts.

The square root is a hard bargain, though. Ten times as many samples cut the scatter by a factor of only $\sqrt{10} = 3.2$, so each extra decimal digit of precision costs a hundred times more data or time. And the rule has a limit that's easy to forget: it needs the errors to be *independent*. A bias, which is the same error every time, sails straight through the average untouched.

```problem
id: rss-budget
level: 1
params:
  s1: {range: [5, 30], step: 5}
  s2: {range: [5, 30], step: 5}
  s3: {range: [5, 30], step: 5}
derived:
  rss: sqrt(s1^2 + s2^2 + s3^2)
  worst: s1 + s2 + s3
prompts:
  - |
    A pointing budget has three independent sources of error, of ${{s1}}$, ${{s2}}$ and ${{s3}}$ arcseconds ($1\sigma$ each). What is the combined $1\sigma$ error, in arcseconds?
  - |
    Three independent things contribute to a camera's pointing error, with $1\sigma$ values of ${{s1}}$, ${{s2}}$ and ${{s3}}$ arcsec. What is their root-sum-square total, in arcsec?
answer: rss
unit: arcsec
solution: |
  The sources are independent, so it's their variances that add. Square each one, add, and take the root:

  $$\sigma = \sqrt{ {{s1}}^2 + {{s2}}^2 + {{s3}}^2 } = {{rss:4}}\,\text{arcsec}$$

  Adding the three straight would give {{worst}}, which is too pessimistic for independent sources.
```

```problem
id: samples-needed
level: 2
params:
  s: {range: [2, 10], step: 0.5}
  t: {range: [0.2, 1], step: 0.1}
derived:
  nraw: (s / t)^2
  N: ceil(nraw)
prompt: |
  Each reading from a sensor carries independent noise of $\sigma = {{s}}$ (in the sensor's own units). How many readings do you have to average to get the standard deviation of the average down to ${{t}}$?
answer: N
abs: 1
hint: The average of $N$ independent readings has standard deviation $\sigma/\sqrt N$.
solution: |
  The average has standard deviation $\sigma/\sqrt N$, and we need that to be no more than ${{t}}$. Solve $\sigma/\sqrt N \le {{t}}$ for $N$ by multiplying across and squaring: $N \ge (\sigma/{{t}})^2 = ({{s}}/{{t}})^2 = {{nraw:.2f}}$. You can't take a fraction of a reading, so $N$ is the smallest whole number at least that big: $N = {{N}}$.
```

```problem
id: averaging-bias
type: self
level: 2
prompt: |
  A star tracker's noise is independent from frame to frame, with $\sigma = 10$ arcsec. An engineer proposes to average 10,000 frames and reach 0.1 arcsec. Give two reasons why the pointing error might still be much larger than that, and say what averaging can't correct.
rubric:
  - Averaging only reduces independent noise, by $\sqrt N$
  - Bias, misalignment and thermal drift are the same in every frame, so they survive the average
  - Noise that is correlated from frame to frame (slow drift) averages down far less than $1/\sqrt N$
solution: |
  Averaging $N$ frames brings independent noise down to $\sigma/\sqrt N = 10/100 = 0.1$ arcsec, but that's the only part of the error it touches. A fixed bias, a mounting misalignment for instance, is the same in every frame, so the average has all of it. Slow drift (thermal drift, say) is correlated from one frame to the next, so the frames aren't independent and in effect fewer of them count. The total error is then the RSS of whatever is left. A bias has to be calibrated out, and more samples won't do it.
```

## Errors that move together, and errors passed through a formula

Go back to the cross term we threw away. When two errors tend to move together, the product $\delta x\,\delta y$ is positive more often than negative, and it no longer averages to zero. Its average has a name, the [[covariance]],

$$\mathrm{cov}(x,y) = \mathbb{E}[(x-\mu_x)(y-\mu_y)]$$

and keeping it in the squared sum gives the variance of a sum, and by the same algebra with a minus sign, of a difference:

$$\begin{aligned} \sigma_{x+y}^2 &= \sigma_x^2 + \sigma_y^2 + 2\,\mathrm{cov}(x,y) \\ \sigma_{x-y}^2 &= \sigma_x^2 + \sigma_y^2 - 2\,\mathrm{cov}(x,y) \end{aligned}$$

Look at the second one: errors that rise and fall together partly cancel when you subtract. The covariance is often quoted as a correlation coefficient $\rho = \mathrm{cov}(x,y)/(\sigma_x\sigma_y)$, a pure number that runs from $-1$ through 0 for independent errors to $+1$ for errors that move in step.

With several variables there's a variance for each and a covariance for each pair, and they're kept together in a symmetric **covariance matrix**. Its eigenvectors, as in the [eigenvalue lesson](lesson:eigenvalues), point along the principal axes of the scatter, and the square roots of its eigenvalues are the $1\sigma$ semi-axes. The landing dispersion ellipse drawn around the barge is exactly this, a contour of the two-dimensional Gaussian scatter of touchdown points.

So far the errors were simply added. More often you put measured quantities through a formula and want to know how uncertain the result $f$ is. For small errors we can [linearize](lesson:approximations): a small error $\delta x_i$ in each input shifts the result by about the slope times the error,

$$\delta f \approx \sum_i \frac{\partial f}{\partial x_i}\,\delta x_i$$

and now we're back to a sum of errors, each multiplied by a constant weight, its partial derivative. A weight multiplies the standard deviation, so it squares in the variance, and for independent inputs the variances add as before:

$$\sigma_f^2 = \sum_i \left(\frac{\partial f}{\partial x_i}\right)^2\sigma_i^2$$

:::example[How well is a stage's $\Delta v$ known?]
The [rocket equation](lesson:rocket-equation) gives a stage's velocity change from its exhaust velocity and its masses at ignition and burnout, $\Delta v = v_e\ln(m_0/m_f)$. Take these values, with the two mass errors independent. Guess which mass matters more, then find $\sigma_{\Delta v}$.

| Quantity | Value | Known to ($1\sigma$) |
|:--|:--:|:--:|
| $v_e$ | $3{,}413\,\text{m/s}$ | exact |
| $m_0$ | $126{,}500\,\text{kg}$ | $\sigma_{m_0} = 500\,\text{kg}$ |
| $m_f$ | $19{,}000\,\text{kg}$ | $\sigma_{m_f} = 100\,\text{kg}$ |

---

We need the two partial derivatives, and they're easier to take if the logarithm of the ratio is split into a difference, $\Delta v = v_e(\ln m_0 - \ln m_f)$. The derivative of $\ln m$ is $1/m$, so $\partial\Delta v/\partial m_0 = v_e/m_0$ and $\partial\Delta v/\partial m_f = -v_e/m_f$. The minus sign goes away when we square, and $v_e$ comes out of the root:

$$\begin{aligned} \sigma_{\Delta v} &= v_e\sqrt{\left(\frac{\sigma_{m_0}}{m_0}\right)^2 + \left(\frac{\sigma_{m_f}}{m_f}\right)^2} \\ &= 3{,}413\sqrt{(0.00395)^2 + (0.00526)^2} \\ &= 3{,}413\times0.00658 = 22\,\text{m/s} \end{aligned}$$

So it's the burnout mass that dominates, even though its error is the smaller one in kilograms. What enters under the root is each mass's *relative* error, and 100 kg out of 19,000 is a bigger fraction than 500 out of 126,500. Weighing the dry stage more carefully would help more than metering the propellant more carefully.
:::

```problem
id: propagate-q
level: 2
params:
  rho: {range: [0.2, 0.6], step: 0.05}
  v: {range: [200, 500], step: 50}
  sv: {range: [2, 10], step: 1}
derived:
  sqp: rho * v * sv
  sq: sqp / 1000
  q: 0.5 * rho * v^2 / 1000
prompt: |
  Dynamic pressure is $q = \tfrac12\rho v^2$. The air density is $\rho = {{rho}}\,\text{kg/m}^3$ (take it as known exactly), and the airspeed is measured as ${{v}}\,\text{m/s}$ with a $1\sigma$ error of ${{sv}}\,\text{m/s}$. What is the $1\sigma$ uncertainty in $q$, in kPa?
answer: sq
unit: kPa
hints:
  - Only $v$ is uncertain, so there's one term, and its weight is $\partial q/\partial v = \rho v$.
solution: |
  Only the speed is uncertain, so the sum has a single term:

  $\sigma_q = \left|\frac{\partial q}{\partial v}\right|\sigma_v = \rho v\,\sigma_v = {{rho}}\times{{v}}\times{{sv}} = {{sqp}}\,\text{Pa}$.

  That's $\sigma_q = {{sq:3}}\,\text{kPa}$, out of $q = {{q:3}}\,\text{kPa}$. As a fraction of $q$ it's $2\sigma_v/v$, twice the relative error of the speed, and the 2 is there because $q$ goes as $v^2$.
```

```problem
id: differential-error
level: 3
params:
  sigma: {range: [1, 5], step: 0.5}
  rho: {choice: [0.5, 0.8, 0.9, 0.95]}
derived:
  sd: sigma * sqrt(2 * (1 - rho))
prompt: |
  Two GPS receivers each have a position error with $\sigma = {{sigma}}\,\text{m}$. The two errors are correlated, with coefficient $\rho = {{rho}}$, because both signals come through the same atmosphere and are delayed alike. What is the standard deviation of the *difference* of their errors, in meters?
answer: sd
unit: m
hints:
  - The covariance is $\rho\sigma_x\sigma_y$, so $\sigma_{x-y}^2 = \sigma_x^2 + \sigma_y^2 - 2\rho\sigma_x\sigma_y$.
solution: |
  Start from the variance of a difference, $\sigma_{x-y}^2 = \sigma_x^2 + \sigma_y^2 - 2\rho\sigma_x\sigma_y$, and put in the same $\sigma$ for both receivers:

  $$\sigma_{x-y}^2 = 2\sigma^2 - 2\rho\sigma^2 = 2\sigma^2(1-\rho)$$

  Take the root:

  $$\sigma_{x-y} = {{sigma}}\sqrt{2(1-{{rho}})} = {{sd:3}}\,\text{m}$$

  With no correlation it would have been $\sqrt2\sigma$. The part of the error the two receivers share cancels when you subtract, and that's how differential GPS works.
```

## Least squares

Suppose a radar has tracked a vehicle and given three range readings, $1.1$, $2.9$ and $5.2\,\text{km}$ at $t = 0, 1, 2\,\text{s}$. If the speed is steady the points ought to lie on a straight line, and they don't quite: the range grew by 1.8 km in the first second and 2.3 km in the next. No line goes through all three. Which line is the best one, and what speed does it give?

Write the line as $y = a + bt$. Asking it to pass through each point gives three equations in the two unknowns $a$ and $b$, and in matrix form they read $A\mathbf{p} = \mathbf{y}$, with $\mathbf{p} = (a, b)^T$ and each row of $A$ equal to $(1, t_i)$:

$$\begin{bmatrix}1 & 0\\ 1 & 1\\ 1 & 2\end{bmatrix}\begin{bmatrix}a\\ b\end{bmatrix} = \begin{bmatrix}1.1\\ 2.9\\ 5.2\end{bmatrix}$$

There are more equations than unknowns, so there's no exact solution. Whatever $a$ and $b$ we pick, each point misses the line by some amount $y_i - a - bt_i$, its residual. So we choose the $\mathbf{p}$ that makes the sum of the squared residuals as small as possible (I'll come back to why squares):

$$\min_{\mathbf{p}}\ \|\mathbf{y} - A\mathbf{p}\|^2 = \sum_i (y_i - a - bt_i)^2$$

At a minimum the derivative with respect to each unknown is zero. Differentiating with respect to $a$ brings down a factor of $-2$ from each term, and with respect to $b$ a factor of $-2t_i$. Drop the $-2$ and we have two conditions:

$$\sum_i (y_i - a - bt_i) = 0, \quad \sum_i t_i\,(y_i - a - bt_i) = 0$$

The bracket is the residual of point $i$. The first sum multiplies each residual by 1 and adds, and the second multiplies each by $t_i$. But the ones and the times are the two columns of $A$, so the two sums are the dot products of the residual vector $\mathbf{y} - A\mathbf{p}$ with the columns of $A$, and the columns of $A$ are the rows of $A^T$. Together they say $A^T(\mathbf{y} - A\mathbf{p}) = 0$. Multiply out and move one term across, and we have the **normal equations**,

$$A^TA\,\hat{\mathbf{p}} = A^T\mathbf{y}$$

The hat marks $\hat{\mathbf{p}}$ as an estimate. This is the [[least-squares]] solution. $A^TA$ is square, here $2\times2$, so the impossible system has turned into an ordinary one we can solve with the methods of [linear algebra](lesson:linear-algebra). There's a picture in it, too. $A^T(\mathbf{y} - A\hat{\mathbf{p}}) = 0$ says the residual is perpendicular to every column of $A$, so $A\hat{\mathbf{p}}$ is the projection of $\mathbf{y}$ onto those columns: the nearest point to the data that the model can reach. "Normal" here means perpendicular. (Numerical software doesn't invert $A^TA$. It solves these equations through a factorization that's more stable.)

Now the numbers. Multiplying out with our three rows,

$$A^TA = \begin{bmatrix}3 & 3\\ 3 & 5\end{bmatrix}, \qquad A^T\mathbf{y} = \begin{bmatrix}9.2\\ 13.3\end{bmatrix}$$

The determinant is $3\cdot5 - 3\cdot3 = 6$, and the formula for a $2\times2$ inverse gives $a = (5\cdot9.2 - 3\cdot13.3)/6 = 1.02$ and $b = (3\cdot 13.3 - 3\cdot 9.2)/6 = 2.05$. So the fitted speed is $2.05\,\text{km/s}$, between the 1.8 and the 2.3 we started with. The residuals are $(+0.08, -0.17, +0.08)$, and before rounding they sum to zero. That's the first of our two conditions, and it holds whenever the model has a constant term.

::figure[The three range readings and the least-squares line through them, drawn to scale on the left. On the right are the residuals, magnified ten times. The line is placed so that the sum of the squared residuals is as small as it can be, and the residuals add to zero.]{src="figures/probability-noise-least-squares.svg" alt="Left: points at 1.1, 2.9 and 5.2 kilometers at 0, 1 and 2 seconds with the fitted line of slope 2.05 kilometers per second. Right: the residuals magnified ten times, plus 0.08, minus 0.17 and plus 0.08."}

```problem
id: three-point-fit
level: 2
params:
  y1: {range: [1, 2], step: 0.1}
  y2: {range: [2.5, 4], step: 0.1}
  y3: {range: [4.5, 6], step: 0.1}
derived:
  b: (y3 - y1) / 2
  ybar: (y1 + y2 + y3) / 3
  a: ybar - b
  pred: a + 3 * b
prompt: |
  An altimeter reads ${{y1}}$, ${{y2}}$ and ${{y3}}\,\text{km}$ at $t = 0, 1, 2\,\text{s}$. Fit a straight line $y = a + bt$ to the three readings by least squares, and use it to predict the altitude at $t = 3\,\text{s}$, in km.
answer: pred
unit: km
hints:
  - For three points one second apart the least-squares slope comes down to $b = (y_3 - y_1)/2$.
  - The fitted line always goes through the mean point, which here is $(\bar t, \bar y) = (1, \bar y)$.
solution: |
  The times are those of the radar example, so $A^TA = \begin{bmatrix}3&3\\3&5\end{bmatrix}$ again, and the normal equations come down to $b = (y_3 - y_1)/2 = {{b}}\,\text{km/s}$. The line goes through $(1, \bar y)$ with $\bar y = {{ybar:4}}$, so the intercept is $a = \bar y - b = {{a:4}}$.

  The prediction is $a + 3b = {{pred:4}}\,\text{km}$.
```

## Why squares, and how good the answer is

Why squares, and not the sum of the absolute misses, say? If the noise is Gaussian, there's a real reason. The probability of getting a particular residual $r_i$ is proportional to $\exp(-r_i^2/2\sigma^2)$, and for independent readings the probability of the whole set is the product, which is $\exp\big(-\sum r_i^2/2\sigma^2\big)$. That's largest exactly when $\sum r_i^2$ is smallest. So for Gaussian noise the least-squares line is also the *most probable* one.

How well do we know the slope? Solve the normal equations $A^TA\,\hat{\mathbf{p}} = A^T\mathbf{y}$ for $b$ in general and it comes out as a weighted sum of the readings,

$$b = \frac{\sum (t_i - \bar t)\,y_i}{\sum (t_i - \bar t)^2}$$

Check it on the radar data. The mean time is 1, so the weights $t_i - \bar t$ are $-1, 0, +1$, and $b = (5.2 - 1.1)/2 = 2.05$, as before. If each reading has independent noise $\sigma$, the RSS rule says to add the variances with the squared weights, which gives $\sigma^2\sum(t_i-\bar t)^2$ on top over the square of the same sum underneath, and one factor cancels:

$$\sigma_b = \frac{\sigma}{\sqrt{\sum(t_i-\bar t)^2}}$$

The sum under the root grows when you take more points and when you spread them over a longer span, and either way the slope gets better known.

Least squares turns up in some form in every navigation system in this course. A GPS fix is a nonlinear least-squares solution for position and clock error from the ranges to at least four satellites, linearized as in the [previous lesson](lesson:nonlinear-linearization) and iterated. The [Kalman filter](lesson:kalman-filter) is least squares done recursively, one measurement at a time.

The smallest case of all is two sensors measuring the same quantity, $x_1$ with variance $\sigma_1^2$ and $x_2$ with $\sigma_2^2$, independent of each other. A plain average would be wrong if one sensor is much better than the other, so take a weighted average $w x_1 + (1 - w)\,x_2$ and choose $w$ to make it as steady as possible. Weights square in the variance, so the variance of the average is

$$w^2\sigma_1^2 + (1 - w)^2\sigma_2^2$$

Set its derivative with respect to $w$ to zero: $2w\sigma_1^2 - 2(1-w)\sigma_2^2 = 0$, which gives $w = \sigma_2^2/(\sigma_1^2 + \sigma_2^2)$. Each sensor is weighted in proportion to the *other's* variance, which is to say by the inverse of its own, so the noisier one counts for less. Put that $w$ back in and the variance comes to $\sigma_1^2\sigma_2^2/(\sigma_1^2 + \sigma_2^2)$, which is tidier upside down:

$$\frac{1}{\sigma^2} = \frac{1}{\sigma_1^2} + \frac{1}{\sigma_2^2}$$

Each term on the right is positive, so $1/\sigma^2$ is bigger than either, and the combined estimate is always more precise than the better sensor alone.

```problem
id: fuse-sensors
level: 2
params:
  s1: {range: [3, 10], step: 1}
  s2: {range: [2, 8], step: 1}
derived:
  sf: 1 / sqrt(1 / s1^2 + 1 / s2^2)
prompt: |
  A GPS receiver gives a position with $\sigma = {{s1}}\,\text{m}$, and an independent inertial estimate of the same position has $\sigma = {{s2}}\,\text{m}$. Combine the two with inverse-variance weighting. What is the standard deviation of the combined estimate, in meters?
answer: sf
unit: m
solution: |
  With the best weights, the inverse variances add:

  $$\frac{1}{\sigma^2} = \frac{1}{ {{s1}}^2 } + \frac{1}{ {{s2}}^2 }\quad\Rightarrow\quad \sigma = {{sf:4}}\,\text{m}$$
  That's smaller than either input.
```

:::recap
- A noisy reading is described by its mean $\mu$ and standard deviation $\sigma$. For Gaussian noise, 68%, 95% and 99.7% of readings lie within $1\sigma$, $2\sigma$ and $3\sigma$.
- Independent errors combine as the root-sum-square, because their variances add. The largest term dominates.
- Averaging $N$ independent readings gives $\sigma/\sqrt N$. Averaging can't remove bias or correlated errors.
- Uncertainty is propagated by linearizing: $\sigma_f^2 = \sum(\partial f/\partial x_i)^2\sigma_i^2$. Covariance accounts for errors that move together.
- Least squares minimizes $\|\mathbf{y} - A\mathbf{p}\|^2$ by solving $A^TA\hat{\mathbf{p}} = A^T\mathbf{y}$, and it underlies GPS fixes and Kalman filtering.
:::
