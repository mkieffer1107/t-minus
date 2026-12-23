---
id: probability-noise
title: Probability, Noise and Least Squares
summary: How to put a number on scatter, the Gaussian and its one-, two- and three-sigma bands, why independent errors add as squares, and how to draw the best line through noisy points.
minutes: 90
prereqs:
  - linear-algebra
  - thermo-gases
  - approximations
exercises:
  - thermo-gases
  - approximations
objectives:
  - Compute mean, variance and standard deviation
  - Use the Gaussian distribution and the one-, two- and three-sigma rules
  - Combine independent errors (root-sum-square) and propagate uncertainty through a formula
  - Fit a line by least squares, read its residuals, and say how well the slope is known
practice:
  - finish-the-scatter
  - one-bad-point
  - which-instrument
  - false-shutdown
  - three-firings
  - check-the-data-sheet
  - is-it-leaking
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

```problem
id: false-shutdown
level: 3
cases:
  - {k: 2, inside: 95.4, p: 0.0228}
  - {k: 3, inside: 99.7, p: 0.00135}
params:
  T0: {range: [900, 1000], step: 10}
  sn: {range: [5, 12], step: 1}
  rate: {choice: [50, 100, 200]}
  burn: {range: [120, 180], step: 10}
  odds: {choice: [100, 1000, 10000]}
derived:
  red: T0 + k * sn
  pc: 100 * p
  M: rate * burn
  hits: M * p
  need: odds * M
  raw: ln(need) / (-ln(p))
  two: ceil(ln(need) / (-ln(2 * p)))
  n: ceil(raw)
  wait: n / rate
  low: n - 1
  expl: M * p^(n - 1)
  expn: M * p^n
require: [raw - floor(raw) > 0.15, raw - floor(raw) < 0.85, two > n]
prompt: |
  The gas driving an engine's turbine normally reads ${{T0}}\,\text{K}$, on a sensor whose noise is Gaussian with $\sigma = {{sn}}\,\text{K}$. Its turbine blades aren't made to run for long much above ${{red}}\,\text{K}$, so that's where the shutdown limit has been set. The sensor is read ${{rate}}$ times a second, and the noise is independent from one reading to the next. A burn lasts ${{burn}}\,\text{s}$.

  The limit can't be moved, but the computer can be told to wait until several readings in a row are over it before it stops the engine. Nobody wants to lose a flight to noise. The program will accept one healthy engine shut down by mistake in ${{odds}}$ burns.

  How many readings in a row should it wait for? Give the smallest number that will do.
answer: n
abs: 0.1
hints:
  - Start with a single reading. How often is a healthy engine's reading over the limit, counting one side only?
  - If one reading is over the limit with probability $p$, how likely is it that $n$ particular readings in a row all are? And how many places in the burn could such a run begin?
solution: |
  Everything hangs on how often one healthy reading goes over the limit, so get that first. The limit is ${{red}} - {{T0}} = {{k}} \times {{sn}}\,\text{K}$ above normal, which is ${{k}}\sigma$. The table says ${{inside}}\%$ of readings fall inside $\pm{{k}}\sigma$. Only the high side matters, and that's half of what's outside: $p \approx {{pc:3}}\%$.

  A burn has ${{rate}} \times {{burn}} = {{M}}$ readings, so with no waiting we'd have about ${{hits:3}}$ false alarms in every burn. Independent readings multiply, so $n$ particular ones in a row are all over the limit with probability $p^n$. There are about ${{M}}$ places for such a run to begin, so we expect ${{M}}\,p^n$ false shutdowns in a burn, and that has to be less than one in ${{odds}}$:

  $${{M}}\,p^n < \frac{1}{ {{odds}} } \qquad\Longrightarrow\qquad n > \frac{\ln({{M}} \times {{odds}})}{-\ln p} \approx {{raw:3}}$$

  So wait for ${{n}}$. With ${{low}}$ we'd expect ${{expl:2}}$ false shutdowns in a burn, and with ${{n}}$ only ${{expn:2}}$.

  The price is that a real overheating goes on for ${{n}}/{{rate}} = {{wait:3}}\,\text{s}$ before anything is done about it. And I'd check the word "independent" against recorded data. Noise that comes in slow waves puts several readings over the limit together, and then this number is far too small.
```

## Combining errors

A star tracker's reading is off a little because of noise in its detector, and off a little more because the tracker isn't mounted quite straight. Say each error has a standard deviation of 10 arcseconds. What do the two come to together?

The first guess is 20, and it's too big. Independent errors sometimes push the same way and sometimes partly cancel. To find out what does add, write the two deviations from their means as $\delta x$ and $\delta y$, and square their sum, since a variance is an average of squares:

$$(\delta x + \delta y)^2 = \delta x^2 + \delta y^2 + 2\,\delta x\,\delta y$$

Now average over many trials. The first two terms average to the two variances. If the errors are independent, the average of the product $\delta x\,\delta y$ is the product of the two averages, and the average deviation from a mean is zero. So the cross term drops out, and for independent errors it's the **variances** that add:

$$\begin{aligned} \sigma_{x+y}^2 &= \sigma_x^2 + \sigma_y^2 \\ \Rightarrow\quad \sigma_{\text{total}} &= \sqrt{\sigma_1^2 + \sigma_2^2 + \dots} \end{aligned}$$

This is the [[root-sum-square]], RSS for short, and people also say the errors add "in quadrature". For our star tracker it gives $\sqrt{100 + 100} \approx 14$ arcseconds.

Error budgets are built this way. Take a pointing budget with contributions of 10, 20 and 15 arcseconds from three independent sources. The RSS is $\sqrt{100+400+225} = 27$ arcseconds, where adding the worst cases would have given 45. Look under the root, though: the 20 contributes 400 of the 725. The largest term dominates an RSS, so shrinking the 10 arcsecond contribution would buy almost nothing.

The same rule tells us what averaging is worth. Take $N$ independent readings, each with standard deviation $\sigma$, add them up and divide by $N$.

:::think
What's the standard deviation of that average? Do the sum first, and then ask what dividing by $N$ does to it.

```formula
lhs: \sigma_{\bar x}
answer: sigma / sqrt(N)
vars: [sigma, N]
symbols: {sigma: \sigma}
catch:
  - answer: sigma / N
    say: That would be right if the sum scattered no more than a single reading does. How much does the sum scatter?
  - answer: sigma * sqrt(N)
    say: That's the scatter of the sum. The average is the sum divided by N.
  - answer: sigma^2 / N
    say: That's its variance, and you're one step away.
```

---

The variances add, so the sum of the $N$ readings has variance $N\sigma^2$. The mean is that sum divided by $N$, and dividing a quantity by $N$ divides its variance by $N^2$ (variance is a squared thing). So the mean has variance $N\sigma^2/N^2 = \sigma^2/N$, and its standard deviation is

$$\sigma_{\bar x} = \frac{\sigma}{\sqrt N}$$
:::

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
require: nraw < 999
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

```problem
id: finish-the-scatter
level: 1
params:
  W: {range: [4000, 6000], step: 100}
  off: {range: [4, 12], step: 1}
  d1: {int: [-6, 6]}
  d2: {int: [-6, 6]}
  d3: {int: [-6, 6]}
  d4: {int: [-6, 6]}
derived:
  d5: -(d1 + d2 + d3 + d4)
  m: W + off
  r1: m + d1
  r2: m + d2
  r3: m + d3
  r4: m + d4
  r5: m + d5
  SS: d1^2 + d2^2 + d3^2 + d4^2 + d5^2
  sr: sqrt(SS / 4)
  sm: sr / sqrt(5)
  z: off / sm
require: [abs(d5) <= 8, SS >= 40]
prompt: |
  This one is half done, and you finish it.

  Before an engine test, the load cell that will measure the thrust is checked. A weight of exactly ${{W}}\,\text{N}$ is hung on it five times, and it reads ${{r1}}$, ${{r2}}$, ${{r3}}$, ${{r4}}$ and ${{r5}}\,\text{N}$. The average is a little high. Is that just scatter, or does the cell really read high?

  **First,** the average of the five readings is ${{m}}\,\text{N}$, which is ${{off}}\,\text{N}$ too much.

  **Second,** each reading's distance from that average, squared, and all five added up, comes to ${{SS}}\,\text{N}^2$.

  **Third,** get from there to the standard deviation of one reading, and then to the standard deviation of the average of five. How many of the latter is the average away from the true weight?
answer: z
tolerance: 0.03
hints:
  - The average was worked out from the same five readings, so divide the sum of squares by 4 and not by 5.
  - An average of $N$ readings scatters by $\sigma/\sqrt N$.
solution: |
  One reading scatters by

  $$\sigma \approx \sqrt{\frac{ {{SS}} }{5 - 1}} \approx {{sr}}\,\text{N}$$

  and the average of five by less than that:

  $$\sigma_{\bar x} = \frac{\sigma}{\sqrt 5} \approx {{sm}}\,\text{N}$$

  The average is ${{off}}\,\text{N}$ from the truth, which is ${{off}}/{{sm}} \approx {{z:3}}$ of its own standard deviations. Within about 2 there's nothing to explain. Beyond 3 or so, chance is a poor explanation, and I'd correct the cell for the offset. With only five readings our value of $\sigma$ is itself rough, so for anything in between, hang the weight a few more times.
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

and now we're back to a sum of errors, each multiplied by a constant weight, its partial derivative.

:::think
Say there are just two inputs, $x$ and $y$, with independent errors of standard deviation $\sigma_x$ and $\sigma_y$. Write $f_x$ and $f_y$ for the two slopes, $\partial f/\partial x$ and $\partial f/\partial y$. What's the variance of $f$?

```formula
lhs: \sigma_f^2
answer: fx^2 * sx^2 + fy^2 * sy^2
vars: [fx, sx, fy, sy]
symbols: {fx: f_x, fy: f_y, sx: \sigma_x, sy: \sigma_y}
catch:
  - answer: (fx * sx + fy * sy)^2
    say: That has the two errors always pushing the same way. What did independence do to the cross term?
  - answer: fx * sx^2 + fy * sy^2
    say: If a slope of 3 makes an error three times as big, how much bigger does it make the square of the error?
  - answer: sqrt(fx^2 * sx^2 + fy^2 * sy^2)
    say: That's the standard deviation. The left side is its square.
```

---

The error in $f$ is $\delta f \approx f_x\,\delta x + f_y\,\delta y$. Square it and average. The cross term, $2f_xf_y\,\delta x\,\delta y$, averages to zero because the errors are independent. What's left is two variances, and each slope has been squared along with its error:

$$\sigma_f^2 = f_x^2\,\sigma_x^2 + f_y^2\,\sigma_y^2$$
:::

With more inputs there's one such term for each:

$$\sigma_f^2 = \sum_i \left(\frac{\partial f}{\partial x_i}\right)^2\sigma_i^2$$

:::example[How well is a stage's $\Delta v$ known?]
The [rocket equation](lesson:rocket-equation) gives a stage's velocity change from its exhaust velocity and its masses at ignition and burnout, $\Delta v = v_e\ln(m_0/m_f)$. Take these values, with the two mass errors independent. Guess which mass matters more, then find $\sigma_{\Delta v}$.

| Quantity | Value | Known to ($1\sigma$) |
|:--|:--:|:--:|
| $v_e$ | $3{,}413\,\text{m/s}$ | exact |
| $m_0$ | $126{,}500\,\text{kg}$ | $\sigma_{m_0} = 500\,\text{kg}$ |
| $m_f$ | $19{,}000\,\text{kg}$ | $\sigma_{m_f} = 100\,\text{kg}$ |

---

The masses go into $\Delta v$ through a formula, so this is the rule we've just found, with one term for each uncertain input. We need the two partial derivatives, and they're easier to take if the logarithm of the ratio is split into a difference, $\Delta v = v_e(\ln m_0 - \ln m_f)$. The derivative of $\ln m$ is $1/m$, so $\partial\Delta v/\partial m_0 = v_e/m_0$ and $\partial\Delta v/\partial m_f = -v_e/m_f$. The minus sign goes away when we square, and $v_e$ comes out of the root:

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

```problem
id: which-instrument
level: 2
params:
  F: {range: [600, 900], step: 20}
  ve: {range: [2700, 3100], step: 50}
  rF: {range: [0.25, 0.4], step: 0.05}
  rm: {range: [0.7, 1], step: 0.1}
derived:
  md: round(1000 * F / ve)
  v: 1000 * F / md
  rt: sqrt(rF^2 + rm^2)
  sv: v * rt / 100
  need: sqrt(0.25 - rF^2)
prompt: |
  A test stand finds an engine's exhaust velocity by measuring the thrust $F$ with a load cell and the propellant flow $\dot m$ with a flow meter, and dividing, $v_e = F/\dot m$. The errors of the two instruments are independent.
steps:
  - ask: |
      The makers of instruments quote errors as fractions. Write $r_F = \sigma_F/F$ for the load cell and $r_m = \sigma_{\dot m}/\dot m$ for the flow meter. Find the fractional error of $v_e$.
    lhs: \frac{\sigma_{v_e}}{v_e}
    answer: sqrt(rF^2 + rm^2)
    vars: {rF: [0.001, 0.01], rm: [0.001, 0.01]}
    symbols: {rF: r_F, rm: r_m}
    catch:
      - {answer: rF + rm, say: "That's the worst case, with both errors pushing the same way every time. These two are independent."}
      - {answer: sqrt(rF^2 - rm^2), say: "The minus sign from differentiating one over the flow doesn't survive. What happens to it on the way to a variance?"}
      - {answer: rF^2 + rm^2, say: "That's the square of what's asked for."}
    hints:
      - The two slopes are $\partial v_e/\partial F = 1/\dot m$ and $\partial v_e/\partial\dot m = -F/\dot m^2$.
      - Divide the variance through by $v_e^2 = F^2/\dot m^2$.
    solution: |
      The slopes are $1/\dot m$ and $-F/\dot m^2$. Square each, multiply by its variance, and add:

      $$\sigma_{v_e}^2 = \frac{\sigma_F^2}{\dot m^2} + \frac{F^2\sigma_{\dot m}^2}{\dot m^4}$$

      Now divide by $v_e^2 = F^2/\dot m^2$, and nearly everything cancels:

      $$\left(\frac{\sigma_{v_e}}{v_e}\right)^2 = \frac{\sigma_F^2}{F^2} + \frac{\sigma_{\dot m}^2}{\dot m^2} = r_F^2 + r_m^2$$

      So for a quotient the fractional errors add as squares, and the same goes for a product.
  - ask: |
      The stand reads $F = {{F}}\,\text{kN}$ and $\dot m = {{md}}\,\text{kg/s}$. Its load cell is good to ${{rF}}\%$ and its flow meter to ${{rm}}\%$, both $1\sigma$. How many meters per second is the $1\sigma$ error of the exhaust velocity?
    answer: sv
    unit: m/s
    tolerance: 0.015
    solution: |
      The exhaust velocity is ${{F}} \times 1{,}000/{{md}} \approx {{v}}\,\text{m/s}$, and its fractional error is

      $$\sqrt{ {{rF}}^2 + {{rm}}^2 } \approx {{rt:3}}\,\%$$

      which is ${{sv:3}}\,\text{m/s}$.
  - ask: |
      The customer wants the exhaust velocity to within $0.5\%$ ($1\sigma$), and there's money for one new instrument. Decide which one to replace, and give the largest error, in percent, that the new one may have.
    answer: need
    unit: "%"
    tolerance: 0.03
    hints:
      - Suppose the load cell were perfect. Would that be enough?
    solution: |
      Even a perfect load cell would leave us with the flow meter's ${{rm}}\%$, which is already over the limit. So it has to be the flow meter. With the load cell staying at ${{rF}}\%$,

      $${{rF}}^2 + r_m^2 = 0.5^2 \qquad\Longrightarrow\qquad r_m = \sqrt{0.5^2 - {{rF}}^2} \approx {{need:3}}\,\%$$
```

```problem
id: three-firings
type: self
level: 2
prompt: |
  An engine has been fired three times on the same stand, and its exhaust velocity came out as $3{,}041$, $3{,}046$ and $3{,}036\,\text{m/s}$. A colleague puts "$3{,}041 \pm 3\,\text{m/s}$" in the report, from a scatter of $5\,\text{m/s}$ divided by $\sqrt3$.

  All three firings used the same load cell, whose calibration is good to $0.2\%$, and the same flow meter, whose calibration is good to $0.5\%$ (both $1\sigma$, and both stay the same from one firing to the next).

  Write the reply you'd send. Say what you'd print after the $\pm$, what ten more firings would do to it, and what you'd do instead if the customer needs a smaller number.
rubric:
  - The $\pm$ should be about 17 m/s, from calibration errors of 0.5% and 0.2% combined as a root-sum-square with the 3 m/s
  - The three firings share their calibration errors, so the scatter between them can't show those errors and averaging can't reduce them
  - Ten more firings would shrink only the 3 m/s and leave the total practically where it is
  - The remedy is a better calibration, of the flow meter first
solution: |
  Your $3\,\text{m/s}$ says how well the three firings agree with each other. It doesn't say how close they are to the truth, because all three went through the same two instruments. If the flow meter reads 0.5% low, it reads 0.5% low every time, and all three answers are too high together.

  The calibration errors combine to $\sqrt{0.2^2 + 0.5^2} \approx 0.54\%$, which is about $16\,\text{m/s}$ on $3{,}041$. Add the $3\,\text{m/s}$ of scatter in quadrature and it hardly shows: $\sqrt{16.4^2 + 2.9^2} \approx 17$. So I'd print $3{,}041 \pm 17\,\text{m/s}$.

  Ten more firings would bring the $2.9$ down to about $1.4$, and the total would still be about 16. They'd cost a lot of propellant for nothing. To do better we have to calibrate the flow meter again, or put a second one of a different kind in the line, since that 0.5% is nearly all of the error.
```

```problem
id: check-the-data-sheet
level: 3
params:
  c: {choice: [0.1, 0.12, 0.15, 0.2]}
  q: {range: [0.7, 1.5], step: 0.05}
  w: {range: [0.4, 0.8], step: 0.1}
derived:
  sn: c * q
  SA: round(sqrt(w^2 + sn^2), 2)
  SB: SA
  dd: sig(sn * sqrt(2), 3)
  one: dd / sqrt(2)
  over: 100 * (one / c - 1)
require: abs(over) > 6
prompt: |
  The data sheet of a pressure transducer promises noise of no more than ${{c}}\,\text{kPa}$ ($1\sigma$), and you've been asked to check that before forty of them are bought. The only pressure you have to try them on is a tank's, and it never holds still, because the tank warms and cools with the day.

  So you screw two of the transducers into the same fitting and record both for an hour. Then you work out some standard deviations:

  | | Standard deviation |
  |:--|:--:|
  | Record A | ${{SA:.2f}}\,\text{kPa}$ |
  | Record B | ${{SB:.2f}}\,\text{kPa}$ |
  | A minus B, reading by reading | ${{dd}}\,\text{kPa}$ |

  By how many percent does the noise of one transducer exceed the promise? Make it negative if the transducer is better than promised.
answer: over
unit: "%"
abs: 1.5
hints:
  - What is in both records, and what is in only one of them?
  - The difference contains two noises, and they're independent.
solution: |
  Each record on its own scatters by far more than the promise, but that isn't the transducer's doing. It's mostly the tank. The real pressure is the same in both records at every moment, so it drops out when we subtract, and the difference contains only the two noises.

  Those are independent, so their variances add, for a difference just as for a sum. With the same $\sigma$ for both,

  $$\sigma_{A-B}^2 = 2\sigma^2 \qquad\Longrightarrow\qquad \sigma = \frac{ {{dd}} }{\sqrt 2} \approx {{one:3}}\,\text{kPa}$$

  Against the promised ${{c}}\,\text{kPa}$ that's a difference of ${{over:.1f}}\%$. If it's negative the transducer is as good as its data sheet says. If it's positive I'd send these numbers to the maker before buying forty.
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

Now let's solve them for our three times. I'll call the readings $y_1$, $y_2$ and $y_3$ for a moment, so that we can see what each of them does. Multiplying out with the three rows,

$$A^TA = \begin{bmatrix}3 & 3\\ 3 & 5\end{bmatrix}, \qquad A^T\mathbf{y} = \begin{bmatrix}y_1 + y_2 + y_3\\ y_2 + 2y_3\end{bmatrix}$$

:::think
Solve $A^TA\,\hat{\mathbf{p}} = A^T\mathbf{y}$ for the slope $b$, and simplify it as far as it goes.

```formula
lhs: b
answer: (y3 - y1) / 2
vars: [y1, y2, y3]
symbols: {y1: y_1, y2: y_2, y3: y_3}
catch:
  - answer: (y1 - y3) / 2
    say: With this one, a range that grows would give a negative speed.
  - answer: 3 * y3 - 3 * y1
    say: You're nearly there. The inverse of a matrix has its determinant underneath.
  - answer: y3 - y1
    say: That's how much the readings grow over the whole two seconds. The slope is per second.
```

---

The determinant is $3\cdot5 - 3\cdot3 = 6$, and the second row of the inverse is $(-3,\ 3)/6$. So

$$b = \frac{3\,(y_2 + 2y_3) - 3\,(y_1 + y_2 + y_3)}{6} = \frac{3y_3 - 3y_1}{6} = \frac{y_3 - y_1}{2}$$

The middle reading has dropped out. That's odd at first sight, but think of the line as a plank that can tilt about its middle. Push it up at the middle and the whole plank rises without tilting. Only the outer readings can turn it.
:::

For the radar that's $b = (5.2 - 1.1)/2 = 2.05$, and the first row of the same inverse, $(5,\ -3)/6$, gives $a = (5\cdot9.2 - 3\cdot13.3)/6 = 1.02$, where $9.2$ and $13.3$ are the two sums in $A^T\mathbf{y}$. So the fitted speed is $2.05\,\text{km/s}$, between the 1.8 and the 2.3 we started with. The residuals are $(+0.08, -0.17, +0.08)$, and before rounding they sum to zero. That's the first of our two conditions, and it holds whenever the model has a constant term.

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

```problem
id: one-bad-point
level: 2
cases:
  - {i0: 1, i1: 0, i2: 0, i3: 0, i4: 0, Lb: 0}
  - {i0: 0, i1: 1, i2: 0, i3: 0, i4: 0, Lb: 2}
  - {i0: 0, i1: 0, i2: 0, i3: 0, i4: 1, Lb: 8}
params:
  a0: {range: [0.1, 0.6], step: 0.05}
  b0: {range: [2.1, 2.9], step: 0.02}
  D: {choice: [-1, -0.9, -0.8, -0.7, 0.7, 0.8, 0.9, 1]}
  e0: {choice: [-0.02, -0.01, 0, 0.01, 0.02]}
  e1: {choice: [-0.02, -0.01, 0, 0.01, 0.02]}
  e2: {choice: [-0.02, -0.01, 0, 0.01, 0.02]}
  e3: {choice: [-0.02, -0.01, 0, 0.01, 0.02]}
  e4: {choice: [-0.02, -0.01, 0, 0.01, 0.02]}
derived:
  y0: round(a0 + e0 + i0 * D, 2)
  y1: round(a0 + 2 * b0 + e1 + i1 * D, 2)
  y2: round(a0 + 4 * b0 + e2, 2)
  y3: round(a0 + 6 * b0 + e3 + i3 * D, 2)
  y4: round(a0 + 8 * b0 + e4 + i4 * D, 2)
  bA: (-4 * y0 - 2 * y1 + 2 * y3 + 4 * y4) / 40
  aA: (y0 + y1 + y2 + y3 + y4) / 5 - 4 * bA
  r0: y0 - aA
  r1: y1 - aA - 2 * bA
  r2: y2 - aA - 4 * bA
  r3: y3 - aA - 6 * bA
  r4: y4 - aA - 8 * bA
  tb: (20 - Lb) / 4
  tb2: tb^2
  yb: (y0 + y1 + y2 + y3 + y4 - i0 * y0 - i1 * y1 - i3 * y3 - i4 * y4) / 4
  Stt: 120 - Lb^2 - 4 * tb2
  Sty: 2 * y1 + 4 * y2 + 6 * y3 + 8 * y4 - 2 * i1 * y1 - 6 * i3 * y3 - 8 * i4 * y4 - 4 * tb * yb
  b: Sty / Stt
  a: yb - b * tb
  ybad: i0 * y0 + i1 * y1 + i3 * y3 + i4 * y4
  miss: ybad - a - b * Lb
prompt: |
  A load cell has been calibrated by hanging known loads on it and writing down its output, with a voltmeter that's good to about $0.02\,\text{mV}$:

  | Load | Output |
  |:--:|:--:|
  | $0\,\text{kN}$ | ${{y0:.2f}}\,\text{mV}$ |
  | $2\,\text{kN}$ | ${{y1:.2f}}\,\text{mV}$ |
  | $4\,\text{kN}$ | ${{y2:.2f}}\,\text{mV}$ |
  | $6\,\text{kN}$ | ${{y3:.2f}}\,\text{mV}$ |
  | $8\,\text{kN}$ | ${{y4:.2f}}\,\text{mV}$ |

  The loads have gone back to the store, so nothing can be repeated today. What sensitivity, in millivolts per kilonewton, would you write on the calibration sheet?
answer: b
unit: mV/kN
tolerance: 0.006
hints:
  - Before you trust a fitted line, see how far each point misses it, and compare that with what the voltmeter could do.
  - One of the readings can't be explained by $0.02\,\text{mV}$ of noise. Look at the steps from one load to the next.
solution: |
  Fit a line to all five and the slope comes to ${{bA:4}}\,\text{mV/kN}$. But look at the residuals before writing that down. In order of load they're ${{r0:.2f}}$, ${{r1:.2f}}$, ${{r2:.2f}}$, ${{r3:.2f}}$ and ${{r4:.2f}}\,\text{mV}$. The voltmeter is good to $0.02$, so some of these are more than ten times too big, and something other than noise has gotten in.

  The steps between readings show where. All the other points agree on one slope, and the reading at ${{Lb}}\,\text{kN}$ is the one that doesn't fit. (The residuals told us that something was wrong, but they aren't a sure guide to which point it is. A bad reading drags the line toward itself, and that can make a good neighbor look just as bad.) Leave it out and fit the four that are left. Their mean load is ${{tb}}\,\text{kN}$, and the normal equations, solved for the slope, come to

  $$b = \frac{\sum (L_i - \bar L)\,y_i}{\sum (L_i - \bar L)^2} = \frac{ {{Sty}} }{ {{Stt}} } \approx {{b:4}}\,\text{mV/kN}$$

  Now the four miss the line by a few hundredths at most, as they should, and the bad reading misses it by ${{miss:.2f}}\,\text{mV}$. I'd write on the sheet that it was left out, and hang that load again as soon as I could get it back.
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

:::think
Find the $w$ that makes this smallest.

```formula
lhs: w
answer: s2^2 / (s1^2 + s2^2)
vars: [s1, s2]
symbols: {s1: \sigma_1, s2: \sigma_2}
catch:
  - answer: s1^2 / (s1^2 + s2^2)
    say: That gives the most weight to the sensor that scatters more. Remember that w goes with the first one.
  - answer: s2 / (s1 + s2)
    say: You have the right sensor counting for more, but the sigmas are squared in the variance. Differentiate it and see.
```

---

At the smallest value the derivative with respect to $w$ is zero:

$$2w\sigma_1^2 - 2(1-w)\,\sigma_2^2 = 0 \qquad\Longrightarrow\qquad w = \frac{\sigma_2^2}{\sigma_1^2 + \sigma_2^2}$$

Each sensor is weighted in proportion to the *other's* variance, which is to say by the inverse of its own, so the noisier one counts for less.
:::

Put that $w$ back in and the variance comes to $\sigma_1^2\sigma_2^2/(\sigma_1^2 + \sigma_2^2)$, which is tidier upside down:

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

```problem
id: is-it-leaking
level: 3
params:
  P0: {range: [180, 220], step: 5}
  T1: {range: [291, 295], step: 1}
  da: {range: [2, 5], step: 1}
  dbb: {range: [1, 3], step: 1}
  L: {range: [0, 0.25], step: 0.05}
  sg: {choice: [0.2, 0.3]}
  e1: {choice: [-0.2, -0.1, 0, 0.1, 0.2]}
  e2: {choice: [-0.2, -0.1, 0, 0.1, 0.2]}
  e3: {choice: [-0.2, -0.1, 0, 0.1, 0.2]}
derived:
  T2: T1 - da
  T3: T2 - dbb
  p1: round(P0 * T1 / 293 + e1, 1)
  p2: round((P0 - 6 * L) * T2 / 293 + e2, 1)
  p3: round((P0 - 12 * L) * T3 / 293 + e3, 1)
  c1: p1 * 293 / T1
  c2: p2 * 293 / T2
  c3: p3 * 293 / T3
  raw: (p1 - p3) / 12
  leak: (c1 - c3) / 12
  sb: sg / sqrt(72)
  worst: leak + 3 * sb
  margin: 0.2 - worst
require: abs(margin) > 0.025
prompt: |
  A helium bottle has been filled for a launch and shut off. To see whether it leaks, somebody has read its gauge and its temperature through the night:

  | Time | Pressure | Temperature |
  |:--:|:--:|:--:|
  | $0\,\text{h}$ | ${{p1:.1f}}\,\text{bar}$ | ${{T1}}\,\text{K}$ |
  | $6\,\text{h}$ | ${{p2:.1f}}\,\text{bar}$ | ${{T2}}\,\text{K}$ |
  | $12\,\text{h}$ | ${{p3:.1f}}\,\text{bar}$ | ${{T3}}\,\text{K}$ |

  The gauge has independent noise of $\sigma = {{sg}}\,\text{bar}$, and the thermometer is as good as exact. The bottle may lose at most $0.2\,\text{bar}$ an hour, referred to $293\,\text{K}$. The rule for signing it off is that the leak found from all the readings, plus three standard deviations of the error in it, must be under that limit.

  By how much does it pass? Answer in bar per hour, and make it negative if it fails. Treat helium as an ideal gas.
answer: margin
unit: bar/h
abs: 0.01
hints:
  - A closed bottle that isn't leaking at all will still show a falling pressure as the night cools. What stays constant instead?
  - Once the three pressures are referred to the same temperature, the leak is a slope, and the lesson has a formula for how well a slope is known.
solution: |
  The gauge has dropped by ${{raw:3}}\,\text{bar}$ an hour, but the night has been getting cooler, and gas in a closed bottle loses pressure when it cools. So the first job is to take the temperature out. At a fixed volume and amount, $p/T$ is constant ([the ideal gas law](lesson:thermo-gases)), so multiply each reading by $293/T$ to see what it would have been at $293\,\text{K}$: ${{c1:.2f}}$, ${{c2:.2f}}$ and ${{c3:.2f}}\,\text{bar}$.

  Whatever still falls is the leak. Fit a line. For three evenly spaced times the slope is the last reading less the first, over the whole span, so the leak is

  $$\frac{ {{c1:.2f}} - {{c3:.2f}} }{12} \approx {{leak:.3f}}\,\text{bar/h}$$

  How well do we know it? The times are $-6$, $0$ and $+6$ hours from their mean, and the squares of those add to 72:

  $$\sigma_b = \frac{\sigma}{\sqrt{\sum(t_i - \bar t)^2}} = \frac{ {{sg}} }{\sqrt{72}} \approx {{sb:.4f}}\,\text{bar/h}$$

  So the most we have to allow for is ${{leak:.3f}} + 3 \times {{sb:.4f}} \approx {{worst:.3f}}\,\text{bar/h}$, and the margin is $0.2 - {{worst:.3f}} \approx {{margin:.3f}}\,\text{bar/h}$.

  A bottle can fail this rule without leaking too much, simply because we don't know its leak well enough. The cure for that is time. The error of a slope falls in proportion to the span, so leaving the bottle for a day instead of half a day would halve it.
```

:::recap
- A noisy reading is described by its mean $\mu$ and standard deviation $\sigma$. For Gaussian noise, 68%, 95% and 99.7% of readings lie within $1\sigma$, $2\sigma$ and $3\sigma$.
- Independent errors combine as the root-sum-square, because their variances add. The largest term dominates.
- Averaging $N$ independent readings gives $\sigma/\sqrt N$. Averaging can't remove bias or correlated errors.
- Uncertainty is propagated by linearizing: $\sigma_f^2 = \sum(\partial f/\partial x_i)^2\sigma_i^2$. Covariance accounts for errors that move together.
- Least squares minimizes $\|\mathbf{y} - A\mathbf{p}\|^2$ by solving $A^TA\hat{\mathbf{p}} = A^T\mathbf{y}$, and it underlies GPS fixes and Kalman filtering.
:::
