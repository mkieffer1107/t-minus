---
id: estimation-filters
title: "Estimation I: Filtering Noisy Sensors"
summary: Combining what a model predicts with what a sensor measures, from the complementary filter to the one-dimensional
  Kalman filter, and working out how much to trust each.
minutes: 105
prereqs:
  - sensors
  - feedback
  - optimization
exercises:
  - probability-noise
  - sensors
  - optimization
  - first-order-odes
objectives:
  - Size a low-pass filter against a limit on noise and a limit on lag
  - Build a complementary filter that fuses gyro and accelerometer tilt, choose its time constant, and say when it will be fooled
  - Derive the variance-optimal blend of two noisy estimates, and use it to weigh a new reading against a prediction
  - Run a one-dimensional Kalman filter by hand, and tell from its log which $Q$ and $R$ it was given
practice:
  - altimeter-comes-back
  - two-limits-one-filter
  - how-long-to-trust-the-gyro
  - towed-to-the-pad
  - kalman-one-step
  - what-was-it-told
  - just-freeze-the-gain
terms:
  - state-estimation
  - complementary-filter
  - kalman-filter
  - kalman-gain
  - process-noise
  - measurement-noise
  - sensor-fusion
notes: "Optimal blend weights ∝ inverse variances, which IS the Kalman gain in 1-D. Predict (uncertainty
  grows) / update (uncertainty shrinks). Widget: 1-D tracker with Q and R sliders showing estimate,
  uncertainty band and gain over time."
---

Bolt an inertial measurement unit, an IMU, to a gimbal test stand and ask it one thing: how far is the stand tilted? It has two sensors that can answer, both of which we met in [the sensors lesson](lesson:sensors), and neither answer is much good.

The [[accelerometer]] feels gravity, so it knows which way is down, and the tilt follows from that. On average it's right. But every shudder of the engine and every jolt of the stand gets into the reading as well, and from one sample to the next it jumps around by a degree or two.

The [[gyroscope]] measures how fast the stand is rotating, and does it cleanly, so adding up its rate over time gives a tilt that's smooth and follows every movement. But a gyro held perfectly still doesn't read zero. It reads a small steady rate, its [[sensor-bias]], which gets added up with everything else, so the smooth tilt wanders off, a degree a minute or a degree a second depending on the gyro, and never comes back.

So one sensor is noisy but right in the long run, and the other is smooth but wanders. Working out a vehicle's state from sensors like these is called [[state-estimation|state estimation]], and just about every attitude estimate that has flown is some way of combining a pair like this. The real question is how much to trust each one, and that has an answer you can calculate.

## Filtering: trading noise for lag

Before combining anything, let's try the simplest fix for the noisy sensor, which is to average it. On a microcontroller the cheapest average doesn't keep a list of old samples at all. It keeps a single number, the output $y$, and nudges it toward each new sample $x$ as it comes in:

$$y_k = y_{k-1} + \alpha\,(x_k - y_{k-1}), \qquad 0 < \alpha \le 1$$

Each sample pulls the output a fraction $\alpha$ of the way toward itself. With $\alpha = 0.02$ it moves 2% of the way, and one wild sample hardly disturbs it. This is the first-order [[low-pass-filter]], written as a line of code.

For small $\alpha$ it behaves like the first-order system $\tau\dot y + y = x$ from [the lesson on first-order equations](lesson:first-order-odes), and we can find its [[time-constant]] by turning the update into a rate. Move $y_{k-1}$ to the left and divide by the sample period $T$:

$$\frac{y_k - y_{k-1}}{T} = \frac{\alpha}{T}\,(x_k - y_{k-1})$$

The left side is how fast the output changes, per second. The continuous filter, rearranged, says $\dot y = (x - y)/\tau$, which has the same shape, so the two agree when $1/\tau = \alpha/T$:

$$\tau \approx \frac{T}{\alpha}$$

(Only approximately, because the update moves in jumps, and when $\alpha$ is large one jump covers much of the gap.)

Now, how much noise does it take out? We need one rule from [probability and noise](lesson:probability-noise): when independent errors are added, their variances add, and multiplying a variable by a constant $c$ multiplies its [[variance]] by $c^2$. For independent $a$ and $b$,

$$\operatorname{var}(c_1 a + c_2 b) = c_1^2\operatorname{var}(a) + c_2^2\operatorname{var}(b)$$

:::think
Feed the filter pure noise: independent samples, each with variance $\sigma^2$. After a while the output's variance $\sigma_y^2$ stops changing from one step to the next. Write the update as $y_k = (1-\alpha)\,y_{k-1} + \alpha\,x_k$ and find how $\sigma_y^2$ compares with $\sigma^2$. Then say how small $\alpha$ has to be to cut the standard deviation by a factor of 10.

```formula
lhs: \frac{\sigma_y^2}{\sigma^2}
answer: alpha / (2 - alpha)
vars: [alpha]
symbols: {alpha: \alpha}
catch:
  - answer: alpha^2
    say: That's the noise the newest sample brings in. The old output still has some of its own.
  - answer: sqrt(alpha / (2 - alpha))
    say: That's the ratio of the standard deviations. The question is about the variances.
```

---

The old output $y_{k-1}$ was built from earlier samples only, so it's independent of the new sample $x_k$. Their variances add, each multiplied by the square of its coefficient, and in steady state what comes out has to be $\sigma_y^2$ again:

$$\sigma_y^2 = (1-\alpha)^2\sigma_y^2 + \alpha^2\sigma^2$$

Collect the $\sigma_y^2$ terms on the left: $\sigma_y^2\,[1 - (1-\alpha)^2] = \alpha^2\sigma^2$. The bracket multiplies out to $1 - 1 + 2\alpha - \alpha^2 = \alpha(2 - \alpha)$, and one factor of $\alpha$ cancels:

$$\sigma_y^2 = \frac{\alpha}{2-\alpha}\,\sigma^2$$

Cutting the standard deviation by 10 means cutting the variance by 100, so we need $\alpha/(2-\alpha) \approx 0.01$, which is $\alpha \approx 0.02$. (Check: $0.02/1.98 = 0.0101$.)
:::

With $\alpha = 1$ the filter copies its input, and the formula gives $1/(2-1) = 1$: the noise goes through untouched, as it should. For small $\alpha$ the variance is about $\alpha/2$ of the input's, and since averaging $N$ independent samples divides the variance by $N$, the filter is about as quiet as a plain average of $2/\alpha$ samples, a hundred of them at $\alpha = 0.02$.

So what's the catch? Lag. The output takes about $\tau = T/\alpha$ to catch up with anything, and with $\alpha = 0.02$ at 100 Hz that's $\tau = 0.01/0.02 = 0.5\,\text{s}$. And when the input keeps moving, the output never catches up at all. Say the stand tilts steadily at $10^\circ/\text{s}$. Once things settle, the output climbs at that same rate, so in $\dot y = (x - y)/\tau$ the left side is $10^\circ/\text{s}$, and the gap between truth and output is

$$x - y = \tau\,\dot y = 0.5\,\text{s} \times 10^\circ/\text{s} = 5^\circ$$

We've bought a tenfold cut in the noise with half a second of delay, and the reading is five degrees behind for as long as the stand moves. A feedback loop that sees the world half a second late is in trouble; in [digital control](lesson:digital-control) even a few milliseconds of delay cost us phase margin. With one sensor and a filter, all we can do is slide along this trade.

```problem
id: lowpass-noise
level: 1
quick: true
params:
  sigma: {range: [1, 4], step: 0.5}
  alpha: {choice: [0.01, 0.02, 0.05, 0.1, 0.2]}
  fs: {choice: [50, 100, 200]}
derived:
  sy: sigma * sqrt(alpha / (2 - alpha))
  tau: 1 / (alpha * fs)
prompts:
  - |
    An accelerometer's tilt reading has noise with a standard deviation of ${{sigma}}^\circ$, independent from one sample to the next. It's smoothed with $y_k = y_{k-1} + {{alpha}}\,(x_k - y_{k-1})$. What is the standard deviation of the noise on the output?
  - |
    A first-order filter with $\alpha = {{alpha}}$ smooths a signal whose samples carry noise of $\sigma = {{sigma}}^\circ$. What is the standard deviation of the noise left on the output?
answer: sy
unit: °
hint: The output variance is $\dfrac{\alpha}{2-\alpha}\sigma^2$. Take the square root to get back to a standard deviation.
solution: |
  In steady state the output's variance is $\alpha/(2-\alpha)$ times the input's, so its standard deviation is $\sigma$ times the square root of that:

  $$\sigma_y = \sigma\sqrt{\frac{\alpha}{2-\alpha}} = {{sigma}} \times \sqrt{\frac{ {{alpha}} }{ 2 - {{alpha}} }} = {{sy:3}}^\circ$$

  The price is lag. If the samples come at ${{fs}}\,\text{Hz}$, the filter's time constant is about $T/\alpha = {{tau}}\,\text{s}$, and it trails any steady motion by about that much time.
```

```problem
id: two-limits-one-filter
level: 3
params:
  s: {range: [1.5, 3], step: 0.5}
  sy: {range: [0.2, 0.4], step: 0.05}
  w: {range: [3, 10], step: 1}
  L: {range: [0.3, 0.8], step: 0.1}
derived:
  rr: (sy / s)^2
  al: 2 * rr / (1 + rr)
  tau: L / w
  fs: w / (L * al)
  T: 1 / fs
require: [al < 0.055, fs > 80, fs < 1500]
prompt: |
  A gimbal test stand can be tilted under power, and a panel shows the operator how far over it is, measured by nothing but an accelerometer and a first-order filter, $y_k = y_{k-1} + \alpha\,(x_k - y_{k-1})$. Each sample carries ${{s}}^\circ$ of noise (one standard deviation), independent from one sample to the next however fast you sample.

  Two things are asked of the display. At rest it must hold steady to ${{sy}}^\circ$ (one standard deviation), and while the stand swings at a steady ${{w}}^\circ/\text{s}$ it mustn't be more than ${{L}}^\circ$ behind.

  At what sample rate does it first become possible to have both? You choose $\alpha$. Within 5% is close enough.
answer: fs
unit: Hz
tolerance: 0.065
hints:
  - Which of the two demands depends on $\alpha$ alone, and which one on $\alpha$ and the sample rate?
  - The noise demand sets the largest $\alpha$ you can use. With that $\alpha$, how short does the time constant have to be?
solution: |
  Both demands are about the same $\alpha$, and they pull in opposite directions: a small one is quiet and a large one is quick. The noise cares only about $\alpha$, so it comes first. We need

  $$\frac{\alpha}{2 - \alpha} = \left(\frac{ {{sy}} }{ {{s}} }\right)^2 = {{rr}} \qquad\Longrightarrow\qquad \alpha = \frac{2 \times {{rr}} }{1 + {{rr}} } \approx {{al}}$$

  and nothing larger will do. Now the lag. A steady motion is followed $\tau$ seconds late, so ${{L}}^\circ$ at ${{w}}^\circ/\text{s}$ allows $\tau = {{L}}/{{w}} \approx {{tau:4}}\,\text{s}$. The time constant is $T/\alpha$, so

  $$T = \alpha\,\tau = {{al}} \times {{tau:4}} \approx {{T:3}}\,\text{s}, \qquad f_s = \frac{1}{T} \approx {{fs:3}}\,\text{Hz}$$

  Sampling faster gives the filter more readings to average in the same time, and that's the only way to improve both at once with one sensor. It works only as long as the noise really is independent from sample to sample, and vibration isn't, so on a real stand I'd want a gyro.
```

## The complementary filter

The way out is to stop asking either sensor to do the whole job. The gyro is good over short times and bad over long ones, and the accelerometer is the other way around. So let the gyro carry the motion, and use the accelerometer only to pull the result back whenever it starts to drift. Written as an update, that's the [[complementary-filter]]:

$$\hat\theta_k = \beta\,\big(\hat\theta_{k-1} + \omega_k T\big) + (1-\beta)\,\theta_{\text{acc},k}$$

The hat marks $\hat\theta$ as an estimate, and the right-hand side does two things in turn. The bracket is a prediction: the last estimate plus the rotation the gyro has measured since, its rate $\omega_k$ times the sample period $T$. Then the prediction is pulled a small fraction $1-\beta$ of the way toward the accelerometer's tilt, $\theta_{\text{acc},k}$. Typical values of $\beta$ are 0.98 to 0.995, so the pull is gentle.

The name makes sense in continuous time, so let's get there as we did for the low-pass filter. Subtract $\hat\theta_{k-1}$ from both sides and gather the terms:

$$\hat\theta_k - \hat\theta_{k-1} = \beta\,\omega_k T + (1-\beta)\,\big(\theta_{\text{acc},k} - \hat\theta_{k-1}\big)$$

Divide by $T$, and the left side becomes the rate of change of the estimate. On the right, $\beta$ is so close to 1 that the first term is just $\omega$, and the second has $(1-\beta)/T$ in front of it, which is one over a time. Call that time $\tau = T/(1-\beta)$:

$$\dot{\hat\theta} = \omega + \frac{\theta_{\text{acc}} - \hat\theta}{\tau}$$

So the estimate turns at whatever rate the gyro reports, and on top of that it's drawn slowly toward the accelerometer.

So what does each sensor contribute? The gyro on its own would give us the integral of its rate, and in Laplace's terms that's $\omega(s)/s$. The estimate is that angle times some factor, plus the accelerometer's angle times another.

:::think
Take the Laplace transform of the last equation, starting from rest, and solve it for $\hat\theta(s)$. Which factor multiplies $\omega(s)/s$, the gyro's own angle? Call it $H_g(s)$.

```formula
lhs: H_g(s)
answer: tau * s / (tau * s + 1)
vars: [tau, s]
symbols: {tau: \tau}
catch:
  - answer: tau / (tau * s + 1)
    say: That's what multiplies the rate. You want what multiplies the rate divided by s.
  - answer: 1 / (tau * s + 1)
    say: That's the accelerometer's factor. The gyro's is the other one.
```

---

Starting from rest, $\dot{\hat\theta}$ becomes $s\hat\theta$. Multiply through by $\tau$ and bring the $\hat\theta$ terms together:

$$\tau s\,\hat\theta = \tau\,\omega + \theta_{\text{acc}} - \hat\theta \quad\Longrightarrow\quad (\tau s + 1)\,\hat\theta = \tau\,\omega + \theta_{\text{acc}}$$

Then divide by $\tau s + 1$. The gyro's term is $\tau\omega/(\tau s + 1)$, and to see what happens to its angle we write $\tau\omega$ as $\tau s \cdot \omega/s$. So

$$H_g(s) = \frac{\tau s}{\tau s + 1}$$
:::

Put both parts side by side:

$$\hat\theta(s) = \frac{\tau s}{\tau s + 1}\cdot\frac{\omega(s)}{s} \;+\; \frac{1}{\tau s + 1}\cdot\theta_{\text{acc}}(s)$$

Look at the two fractions. The second is a low-pass filter, the same first-order lag as before, and it's applied to the accelerometer. The first is a high-pass filter, which lets fast changes through and blocks slow ones, and it's applied to the integrated gyro. And the two add up to exactly 1:

$$\frac{\tau s}{\tau s + 1} + \frac{1}{\tau s + 1} = \frac{\tau s + 1}{\tau s + 1} = 1$$

They complement each other, which is where the name comes from, and that sum is why the filter works. If both sensors were perfect, so that the integrated gyro and the accelerometer both gave the true angle $\theta$, the estimate would be $\theta$ times 1, with no lag at any frequency. With real sensors it keeps from each the part it's good at. The accelerometer's noise is fast, and the low-pass filter removes it; the gyro's drift is slow, and the high-pass filter removes that. This is [[sensor-fusion]] in its simplest form.

:::example[A test-stand IMU]
A complementary filter runs at 100 Hz with $\beta = 0.98$. The accelerometer's tilt has $2^\circ$ of sample noise and the gyro has a bias of $1^\circ/\text{s}$. Estimate the time constant, the accelerometer noise left in the estimate, and the error the bias causes.

---

The filter is two pieces we've already looked at, so take them one at a time: what it does to the accelerometer is a low-pass filter, and what it does to the gyro's bias is a balance between what comes in and what's corrected. With $T = 0.01\,\text{s}$ the time constant is $\tau \approx T/(1-\beta) = 0.01/0.02 = 0.5\,\text{s}$, the same half second as the low-pass filter.

The accelerometer enters only through the correction, with weight $1-\beta = 0.02$ each step. That's the low-pass filter with $\alpha = 0.02$, so its noise is cut the same way, to about $2^\circ \times \sqrt{0.02/1.98} \approx 0.2^\circ$.

For the bias, hold the stand still, so the true tilt is zero and the accelerometer reads zero on average. Each step the gyro adds $bT$ of rotation that isn't happening, and the correction takes away a fraction $1-\beta$ of the error $e$, so $e_k = \beta\,(e_{k-1} + bT)$. It settles where it stops changing, $e = \beta\,(e + bT)$, which is $(1-\beta)\,e = \beta\,bT$:

$$e = \frac{\beta\,bT}{1-\beta} \approx b\,\tau = 1^\circ/\text{s} \times 0.5\,\text{s} = 0.5^\circ$$

So we get the smoothing of the plain low-pass filter without its $5^\circ$ of lag during a $10^\circ/\text{s}$ tilt, because the gyro carries the fast motion. What we pay instead is half a degree of error from the bias.
:::

:::warning
An accelerometer measures gravity only while the vehicle isn't accelerating. Under thrust it mostly measures the thrust, and the "tilt" you'd work out from it means nothing. Tilt corrected by an accelerometer works on test stands, hovering drones and slow vertical-landing test vehicles. A rocket in powered ascent relies on integrating good gyros through the short burn, with corrections from GPS or star trackers.
:::

```problem
id: comp-bias-error
level: 2
params:
  b: {range: [0.2, 3], step: 0.1}
  beta: {choice: [0.95, 0.98, 0.99, 0.995]}
  fs: {choice: [50, 100, 200, 400]}
derived:
  T: 1 / fs
  tau: beta * T / (1 - beta)
  err: b * tau
prompt: |
  A complementary filter runs at ${{fs}}\,\text{Hz}$ with $\beta = {{beta}}$, and its gyro has a constant bias of ${{b}}^\circ/\text{s}$. With the sensor held still, what steady tilt error does the filter settle to?
answer: err
unit: °
tolerance: 0.06
hints:
  - In steady state the bias adds $\beta\,bT$ each step, and the correction takes away $(1-\beta)$ of the error. The two balance.
solution: |
  Once the error stops changing, what the bias adds in one step equals what the correction takes away, $(1-\beta)\,e = \beta\,bT$. Solve for $e$:

  $$e = \frac{\beta T}{1-\beta}\,b = \frac{ {{beta}} \times {{T}} }{ 1 - {{beta}} } \times {{b}} = {{tau}}\,\text{s} \times {{b}}^\circ/\text{s} = {{err:3}}^\circ$$

  The error is, very nearly, the bias times the filter's time constant, $T/(1-\beta)$. A longer time constant trusts the gyro for longer, so its bias has more time to do damage.
```

```problem
id: how-long-to-trust-the-gyro
level: 3
params:
  s: {choice: [1, 1.5, 2, 3]}
  fs: {choice: [100, 200]}
  b: {choice: [0.02, 0.03, 0.05, 0.1]}
  fr: {choice: [0.5, 0.6, 0.7]}
derived:
  T: 1 / fs
  cube: s^2 * T / (4 * b^2)
  tau: cbrt(cube)
  eb: b * tau
  en: s * sqrt(T / (2 * tau))
  E: sqrt(eb^2 + en^2)
  Er: sig(fr * E, 2)
  ratio: Er / E
  bn: b * ratio^3
  times: b / bn
prompt: |
  In a complementary filter a long time constant trusts the gyro and a short one trusts the accelerometer. You're to pick the best one for a test stand. The accelerometer's tilt has noise of standard deviation $\sigma$ on each sample, the samples come every $T$ seconds, and after calibration the gyro still has a bias whose typical size is $b$.
steps:
  - ask: |
      The accelerometer's noise goes through the filter as through a low-pass with $\alpha = T/\tau$. Write the standard deviation of what's left of it. $T$ is so much shorter than $\tau$ that you can drop it where the two are added or subtracted.
    lhs: \sigma_\theta
    answer: s * sqrt(T / (2 * tau))
    vars: {s: [1, 3], T: [0.005, 0.02], tau: [0.5, 5]}
    symbols: {s: \sigma, tau: \tau}
    catch:
      - {answer: s * sqrt(T / (2 * tau - T)), say: "That's right before the approximation. Now drop T beside 2τ, and the next step gets much easier."}
      - {answer: s^2 * T / (2 * tau), say: "That's the variance."}
      - {answer: s * sqrt(T / tau), say: "Look at the variance of a low-pass filter again. There's a 2 in it."}
    solution: |
      The low-pass filter leaves a variance of $\alpha\sigma^2/(2 - \alpha)$, and with $\alpha = T/\tau$ much smaller than 2 that's $\sigma^2 T/2\tau$. So

      $$\sigma_\theta = \sigma\sqrt{\frac{T}{2\tau}}$$
  - ask: |
      The bias leaves an error of $b\tau$, and the two errors are independent, so their squares add. Which time constant makes the total smallest?
    lhs: \tau
    answer: (s^2 * T / (4 * b^2))^(1/3)
    vars: {s: [1, 3], T: [0.005, 0.02], b: [0.02, 0.2]}
    symbols: {s: \sigma}
    catch:
      - {answer: (s^2 * T / (2 * b^2))^(1/3), say: "That makes the two errors equal, which isn't quite the same as making the sum of their squares smallest. Differentiate the sum."}
      - {answer: s^2 * T / (4 * b^2), say: "That's the cube of it."}
    hints:
      - Write the sum of the squares as a function of $\tau$ and set its slope to zero.
    solution: |
      The total is $E^2 = b^2\tau^2 + \sigma^2T/2\tau$. The first part grows with $\tau$ and the second falls, so there's a lowest point between them ([optimization](lesson:optimization)). Set the slope to zero:

      $$2b^2\tau - \frac{\sigma^2 T}{2\tau^2} = 0 \qquad\Longrightarrow\qquad \tau^3 = \frac{\sigma^2 T}{4b^2}, \qquad \tau = \left(\frac{\sigma^2 T}{4b^2}\right)^{1/3}$$
  - ask: |
      The stand's accelerometer has $\sigma = {{s}}^\circ$, the loop runs at ${{fs}}\,\text{Hz}$, and the bias left over is $b = {{b}}^\circ/\text{s}$. What total error do you get with the best time constant?
    answer: E
    unit: °
    tolerance: 0.03
    solution: |
      The best time constant is

      $$\tau = \left(\frac{ {{s}}^2 \times {{T}} }{4 \times {{b}}^2}\right)^{1/3} \approx {{tau}}\,\text{s}$$

      The bias then costs $b\tau = {{b}} \times {{tau}} \approx {{eb:3}}^\circ$ and the noise ${{s}} \times \sqrt{ {{T}}/(2 \times {{tau}})} \approx {{en:3}}^\circ$. Together that's $E = \sqrt{ {{eb:3}}^2 + {{en:3}}^2 } \approx {{E:3}}^\circ$.
  - ask: |
      The requirement is ${{Er}}^\circ$, and the only thing you can improve is the gyro's calibration. How small does the leftover bias have to be, if you choose the time constant again to suit it?
    answer: bn
    unit: °/s
    tolerance: 0.06
    hints:
      - How does the smallest total error depend on $b$, once $\tau$ has been chosen for it?
    solution: |
      At the best $\tau$ the noise part of $E^2$ is exactly twice the bias part, so $E = \sqrt3\,b\tau$. And $\tau$ goes as $b^{-2/3}$, so $E$ goes as $b \times b^{-2/3} = b^{1/3}$, a cube root. To bring the error down by a factor of ${{Er}}/{{E:3}} \approx {{ratio:3}}$, the bias has to come down by the cube of that:

      $$b = {{b}} \times {{ratio:3}}^3 \approx {{bn:3}}^\circ/\text{s}$$

      That's a calibration about {{times:2}} times better, for a modest gain in the angle. Before I promised that, I'd ask what a quieter accelerometer costs.
```

```problem
id: towed-to-the-pad
level: 3
params:
  ac: {range: [0.3, 0.7], step: 0.05}
  t: {range: [3, 8], step: 1}
  beta: {choice: [0.99, 0.995, 0.998]}
  fs: {choice: [50, 100]}
  lim: {choice: [1.5, 2, 2.5]}
derived:
  T: 1 / fs
  tau: T / (1 - beta)
  peak: atand(ac / 9.81)
  frac: 1 - exp(-t / tau)
  est: peak * frac
  margin: lim - est
require: [frac > 0.3, frac < 0.97, abs(margin) > 0.2]
prompt: |
  A small test vehicle is towed out to its pad, standing upright on a flat cart. Its flight computer is already awake, and it estimates tilt with a complementary filter at ${{fs}}\,\text{Hz}$ with $\beta = {{beta}}$. If the estimate ever says more than ${{lim}}^\circ$, an alarm stops the tow.

  The road is level and smooth, the vehicle doesn't lean at all, and its gyro has been calibrated and reads zero. The tractor pulls away gently, at a steady ${{ac}}\,\text{m/s}^2$ for ${{t}}\,\text{s}$, and then rolls along at constant speed.

  How far below the alarm does the largest tilt estimate stay, in degrees? Make it negative if the alarm goes off. Take $g = 9.81\,\text{m/s}^2$.
answer: margin
unit: °
abs: 0.08
hints:
  - What does an accelerometer on the cart read while the cart is speeding up, and which way does it think "down" is?
  - The estimate is drawn toward that wrong angle with the filter's time constant. How far does it get before the pull stops?
solution: |
  Nothing leans, but one of the two sensors will say that it does. An accelerometer feels specific force ([sensors](lesson:sensors)): $9.81\,\text{m/s}^2$ upward from the cart holding it up and ${{ac}}\,\text{m/s}^2$ forward from the cart pushing it along. From those it works out a tilt of

  $$\theta_{\text{acc}} = \arctan\frac{ {{ac}} }{9.81} \approx {{peak}}^\circ$$

  The gyro, correctly, says that nothing is turning. So the estimate starts at zero and is drawn toward ${{peak}}^\circ$ as a first-order lag, with time constant $\tau \approx T/(1-\beta) = {{T}}/(1 - {{beta}}) = {{tau}}\,\text{s}$. The pull lasts ${{t}}\,\text{s}$, and by the end of it the estimate has reached

  $$\hat\theta = {{peak}} \times \left(1 - e^{-{{t}}/{{tau}} }\right) \approx {{est:.2f}}^\circ$$

  After that the accelerometer tells the truth again and the estimate sinks back, so this is the largest it gets. The margin is ${{lim}} - {{est:.2f}} = {{margin:.2f}}^\circ$.

  If that's negative the alarm goes off with the vehicle bolt upright. A longer time constant would ride through the pull, and the price of it is more error from whatever bias the gyro has.
```

## The best possible blend

So far $\beta$ has been a number we picked because it's typical. Is there a best one? To find out, strip the problem to its smallest version. We have two independent, unbiased estimates of the same quantity: $x_1$, with variance $\sigma_1^2$, which will be our prediction, and $x_2$, with variance $\sigma_2^2$, which will be the measurement. We blend them by starting at $x_1$ and moving a fraction $K$ of the way toward $x_2$:

$$\hat x = x_1 + K\,(x_2 - x_1) = (1-K)\,x_1 + K\,x_2$$

That's the complementary filter's correction with $K$ in place of $1-\beta$. It's also the two-sensor average from [probability and noise](lesson:probability-noise), with the weight on the second estimate, and I'll do it again because everything that follows is built on it.

:::think
Write the variance of $\hat x$ as a function of $K$, then choose $K$ to make it as small as possible.

```formula
lhs: K
answer: s1^2 / (s1^2 + s2^2)
vars: [s1, s2]
symbols: {s1: \sigma_1, s2: \sigma_2}
catch:
  - answer: s2^2 / (s1^2 + s2^2)
    say: That's the weight on the first estimate. K is how far we move toward the second.
  - answer: s1 / (s1 + s2)
    say: The right one counts for more, but a weight comes out of the variance squared. Differentiate and see.
```

And how large is the variance then?

---

The two errors are independent and come in with weights $1-K$ and $K$, so their variances add with those weights squared:

$$\sigma^2(K) = (1-K)^2\sigma_1^2 + K^2\sigma_2^2$$

That's a parabola in $K$ that opens upward, so its lowest point is where the slope is zero. Differentiate and set the result to zero:

$$-2(1-K)\,\sigma_1^2 + 2K\,\sigma_2^2 = 0 \quad\Longrightarrow\quad K = \frac{\sigma_1^2}{\sigma_1^2 + \sigma_2^2}$$

For the variance at that point, notice that $1-K = \sigma_2^2/(\sigma_1^2 + \sigma_2^2)$, and put both weights back in. A common factor comes out of the top:

$$\sigma^2_{\min} = \frac{\sigma_2^4\,\sigma_1^2 + \sigma_1^4\,\sigma_2^2}{(\sigma_1^2 + \sigma_2^2)^2} = \frac{\sigma_1^2\sigma_2^2\,(\sigma_1^2 + \sigma_2^2)}{(\sigma_1^2 + \sigma_2^2)^2} = \frac{\sigma_1^2\sigma_2^2}{\sigma_1^2 + \sigma_2^2}$$

Turned upside down, it splits into two terms:

$$\frac{1}{\sigma^2_{\min}} = \frac{1}{\sigma_1^2} + \frac{1}{\sigma_2^2}$$
:::

So the less we trust the prediction, the further we move toward the measurement: each estimate ends up weighted by the inverse of its own variance. The upside-down form is the one I'd remember. One over the variance is called the precision, and you can think of it as how much information an estimate carries. Precisions simply add when two estimates are combined, so the blend is always better than either input, even when one of them is much worse.

::figure[Blending a prediction ($\sigma_1 = 2$) with a measurement ($\sigma_2 = 1.5$). The best blend moves the fraction $K = 0.64$ of the way toward the measurement, and its spread, $\sigma = 1.2$, is smaller than either.]{src="figures/estimation-filters-blend.svg" alt="Two bell curves, a wide one for the prediction at x one and a narrower one for the measurement at x two, and their blend: a taller, narrower bell between them, nearer the measurement, a fraction K of the way from x one to x two."}

Try the two extremes. If the measurement is useless, $\sigma_2 \to \infty$, then $K \to 0$ and we keep the prediction. If it's perfect, $\sigma_2 \to 0$, then $K \to 1$ and we take the measurement, with no uncertainty left.

For the complementary filter this answers half the question. The best $1-\beta$ is $\sigma_1^2/(\sigma_1^2 + \sigma_2^2)$, and $\sigma_2^2$, the accelerometer's variance, can be measured on the bench. But $\sigma_1^2$ is the variance of the prediction, which isn't a fixed property of any sensor. It depends on how good the estimate was a step ago and how much error the gyro has added since, so to use the best blend we'd have to keep track of it as we go.

```problem
id: blend-variance
type: expression
level: 1
vars: {s1: [0.5, 5], s2: [0.5, 5]}
prompt: |
  Two independent, unbiased estimates of the same quantity have standard deviations $\sigma_1$ and $\sigma_2$. Write the variance of their optimal (minimum-variance) blend.
lhs: \sigma^2
symbols: {s1: \sigma_1, s2: \sigma_2}
catch:
  - {answer: 1 / s1^2 + 1 / s2^2, say: "That's the precision, one over what's asked for."}
  - {answer: s1 * s2 / sqrt(s1^2 + s2^2), say: "That's the standard deviation. The question asks for the variance."}
  - {answer: (s1^2 + s2^2) / 4, say: "That's the plain average, with equal weights. The best blend trusts the better estimate more."}
answer: s1^2 * s2^2 / (s1^2 + s2^2)
answerTex: \frac{\sigma_1^2\sigma_2^2}{\sigma_1^2 + \sigma_2^2}
solution: |
  The best weight on the second estimate is $K = \sigma_1^2/(\sigma_1^2 + \sigma_2^2)$. Put it into the variance of the blend:

  $$\sigma^2 = (1-K)^2\sigma_1^2 + K^2\sigma_2^2 = \frac{\sigma_1^2\sigma_2^2}{\sigma_1^2 + \sigma_2^2}$$

  Turned upside down, that's $1/\sigma^2 = 1/\sigma_1^2 + 1/\sigma_2^2$: the precisions add.
```

## The one-dimensional Kalman filter

So let's keep track of it. Call the variance of the current estimate $P$. The [[kalman-filter]] is the complementary filter's predict-and-correct loop with $P$ carried along, updated every step and used to choose the blend.

The prediction moves the estimate forward with our model of how things change, which here means adding the rotation $u$ the gyro has measured over the step. The model isn't perfect. Over one step it makes a new error, independent of the one we already had, with variance $Q$, the [[process-noise]]. Independent errors add their variances, so the uncertainty grows from $P$ to $P + Q$. With a superscript minus to mark values from before the measurement,

$$\hat x^- = \hat x + u, \qquad P^- = P + Q$$

Then the update blends the prediction with a measurement $z$, whose [[measurement-noise]] has variance $R$. This is the blend from the last section, with the prediction as the first estimate, $\sigma_1^2 = P^-$, and the sensor as the second, $\sigma_2^2 = R$. The best weight is called the [[kalman-gain]]:

$$K = \frac{P^-}{P^- + R}, \qquad \hat x = \hat x^- + K\,(z - \hat x^-), \qquad P = (1-K)\,P^-$$

The first two are the $K$ and $\hat x$ of the blend under new names. The third is $\sigma^2_{\min}$, rewritten to use the $K$ we've just worked out, since $1 - K = R/(P^- + R)$:

$$\frac{P^-R}{P^- + R} = \left(1 - \frac{P^-}{P^- + R}\right)P^- = (1-K)\,P^-$$

A filter that has only just started, or whose model is poor, has $P^-$ much bigger than $R$, so $K$ is close to 1 and it follows the sensor. A filter that's already sure of itself has $P^-$ much smaller than $R$, so $K$ is close to 0 and one noisy reading hardly moves it. Each prediction makes the filter less certain, by adding $Q$, each measurement makes it more certain, by the factor $1-K$, and the two steps go around and around, as the drawing shows.

::figure[One cycle of the one-dimensional Kalman filter. The prediction moves the estimate and widens its band; the update lands between the prediction and the measurement, with a band narrower than either. Not to scale.]{src="figures/estimation-filters-cycle.svg" alt="Four frames: an estimate with an uncertainty band; the predicted estimate moved and its band widened; a measurement arriving with its own band; the updated estimate between the two with a narrower band. An arrow marks the cycle repeating."}

:::example[Three steps by hand]
We're estimating tilt at 10 Hz. We start at $\hat\theta = 0^\circ$ with $P = 4\,\text{deg}^2$, a generous variance because we aren't sure of the starting angle. The gyro reports $2^\circ/\text{s}$, so each prediction adds $u = 0.2^\circ$, and we take $Q = 0.1\,\text{deg}^2$ per step. The accelerometer has $R = 4\,\text{deg}^2$ ($2^\circ$ of noise), and its next three readings are $1.5^\circ$, $0.4^\circ$ and $1.9^\circ$. Run the filter for three steps.

---

Step 1 in full. The prediction moves the estimate to $0 + 0.2 = 0.2^\circ$, and the variance grows to $P^- = 4 + 0.1 = 4.1$. The gain is $K = 4.1/(4.1 + 4) = 4.1/8.1 = 0.506$: the prediction and the sensor are about equally uncertain, so we go about halfway. The reading is $1.5^\circ$, which is $1.3^\circ$ above the prediction, so

$$\hat\theta = 0.2 + 0.506 \times 1.3 = 0.858^\circ, \qquad P = (1 - 0.506) \times 4.1 = 2.025$$

In one step the variance has halved. Steps 2 and 3 go the same way:

| Step | $\hat\theta^-$ | $P^-$ | $K$ | $z - \hat\theta^-$ | $\hat\theta$ | $P$ |
|:--:|:--:|:--:|:--:|:--:|:--:|:--:|
| 1 | 0.200 | 4.100 | 0.506 | +1.300 | 0.858 | 2.025 |
| 2 | 1.058 | 2.125 | 0.347 | −0.658 | 0.830 | 1.388 |
| 3 | 1.030 | 1.488 | 0.271 | +0.870 | 1.266 | 1.084 |

Watch the gain column. Every measurement makes the filter surer of itself, so it gives the next one less weight. The second reading, $0.4^\circ$, was well below the prediction, and the estimate moved down only $0.23^\circ$ for it.
:::

```problem
id: altimeter-comes-back
level: 2
params:
  sr: {choice: [1.5, 2, 2.5, 3]}
  Q: {choice: [0.02, 0.04, 0.05, 0.08]}
  N: {range: [20, 60], step: 5}
  x: {range: [30, 80], step: 1}
  dz: {range: [2, 6], step: 0.5}
  sg: {choice: [-1, 1]}
derived:
  R: sr^2
  Pm: (Q + sqrt(Q^2 + 4 * Q * R)) / 2
  Pa: Pm - Q
  N1: N + 1
  Pn: Pa + N1 * Q
  K: Pn / (Pn + R)
  Ks: Pm / (Pm + R)
  z: x + sg * dz
  d: z - x
  move: K * d
prompt: |
  This one is half done, and you finish it.

  A hovering vehicle estimates its altitude with a one-dimensional Kalman filter. The model says that it stays where it is, with process noise $Q = {{Q}}\,\text{m}^2$ per tick, and each tick brings one reading from an altimeter whose noise has a standard deviation of ${{sr:.1f}}\,\text{m}$. Then the engine kicks up dust and ${{N}}$ readings in a row are lost. The next one gets through. It says ${{z}}\,\text{m}$, and the filter was predicting ${{x}}\,\text{m}$.

  **First,** the filter had settled long before the dust, and after each update its variance was $P = {{Pa}}\,\text{m}^2$.

  **Second,** while there was nothing to blend with, only the predictions ran, one for each lost reading and one more before the reading that got through. Each added $Q$:

  $$P^- = {{Pa}} + {{N1}} \times {{Q}} = {{Pn}}\,\text{m}^2$$

  **Third,** use that reading. By how many meters does the estimate move? Make it negative if it moves down.
answer: move
unit: m
tolerance: 0.03
hints:
  - You need the gain, which compares two variances. Have you been given both as variances?
solution: |
  The gain weighs the prediction's variance against the sensor's. The altimeter was given by its standard deviation, so $R = {{sr:.1f}}^2 = {{R}}\,\text{m}^2$, and

  $$K = \frac{P^-}{P^- + R} = \frac{ {{Pn}} }{ {{Pn}} + {{R}} } \approx {{K}}$$

  The reading is ${{z}} - {{x}} = {{d}}\,\text{m}$ away from the prediction, so the estimate moves by ${{K}} \times ({{d}}) \approx {{move:3}}\,\text{m}$.

  Before the dust, a reading like that would have moved it by a fraction of only ${{Ks:2}}$. Nobody told the filter that it had been blind. It worked that out from its own variance, and it trusts the altimeter more until it's sure of itself again.
```

```problem
id: kalman-one-step
level: 2
params:
  x0: {range: [-2, 2], step: 0.1}
  P0: {range: [0.5, 4], step: 0.25}
  Q: {range: [0.05, 0.5], step: 0.05}
  R: {range: [0.5, 4], step: 0.25}
  u: {range: [-0.5, 0.5], step: 0.1}
  dz: {range: [-2, 2], step: 0.1}
derived:
  xm: x0 + u
  Pm: P0 + Q
  K: Pm / (Pm + R)
  z: round(xm + dz, 2)
  x1: xm + K * (z - xm)
  P1: (1 - K) * Pm
require: abs(dz) > 0.3
prompt: |
  A one-dimensional Kalman filter has the estimate $\hat x = {{x0}}$ with variance $P = {{P0}}$. This step the model predicts a change $u = {{u}}$, with process noise $Q = {{Q}}$. Then a measurement $z = {{z}}$ arrives, with noise variance $R = {{R}}$. What is the updated estimate $\hat x$?
answer: x1
abs: 0.01
hints:
  - Predict first, $\hat x^- = \hat x + u$ and $P^- = P + Q$.
  - Then the gain is $K = P^-/(P^- + R)$, and $\hat x = \hat x^- + K(z - \hat x^-)$.
solution: |
  First the prediction. The estimate moves by $u$ and the variance grows by $Q$: $\hat x^- = {{x0}} + ({{u}}) = {{xm}}$, and $P^- = {{P0}} + {{Q}} = {{Pm}}$.

  Then the gain, from the predicted variance and the sensor's: $K = {{Pm}}/({{Pm}} + {{R}}) = {{K:4}}$.

  Then the update, which moves the prediction a fraction $K$ of the way toward the measurement:

  $$\hat x = {{xm}} + {{K:4}} \times \big({{z}} - ({{xm}})\big) \approx {{x1:.3f}}$$

  and the variance falls to $P = (1 - {{K:4}}) \times {{Pm}} \approx {{P1:.3f}}$.
```

## Where the gain settles

In that example the gain was still falling after three steps. Does it go all the way to zero? It can't, because every prediction puts $Q$ back into the variance. Eventually the shrinking at each update and the growth at each prediction balance, and $P^-$ comes out the same every time. In that steady state $P^- = P + Q$ with $P = P^-R/(P^- + R)$, so

$$P^- = \frac{P^-R}{P^- + R} + Q$$

:::think
Solve that for $P^-$, the variance the prediction settles to.

```formula
lhs: P^-
answer: (Q + sqrt(Q^2 + 4 * Q * R)) / 2
vars: [Q, R]
catch:
  - answer: (Q - sqrt(Q^2 + 4 * Q * R)) / 2
    say: That's a root of the equation, but look at its sign. Can a variance be that?
  - answer: sqrt(Q * R)
    say: That's close when Q is much smaller than R. There's a term with Q times the unknown that you've lost.
  - answer: Q + sqrt(Q^2 + 4 * Q * R)
    say: The quadratic formula divides by something at the end.
```

---

Multiply both sides by $P^- + R$ to clear the fraction:

$$(P^-)^2 + P^-R = P^-R + Q\,P^- + QR$$

The $P^-R$ on each side cancels, and what's left is a quadratic, $(P^-)^2 - Q\,P^- - QR = 0$. A variance can't be negative, so we take the positive root:

$$P^- = \tfrac12\left(Q + \sqrt{Q^2 + 4QR}\right)$$
:::

For the example, $Q = 0.1$ and $R = 4$, so $\sqrt{0.01 + 1.6} = 1.269$ and $P^- = \tfrac12(0.1 + 1.269) = 0.684$. The gain settles at

$$K = \frac{0.684}{0.684 + 4} = 0.146$$

and stays there. A constant gain is a constant blend factor, and the update $\hat x = \hat x^- + K\,(z - \hat x^-)$ is then exactly the complementary filter's correction with $1-\beta = 0.146$. So a complementary filter is a Kalman filter that has settled down. The Kalman filter tells us which $\beta$ to use, and while it's still learning, when $P$ is large, it adjusts the blend for us step by step.

Notice too that doubling both $Q$ and $R$ doubles $P^-$ and leaves $K$, a ratio, unchanged. The settled gain depends only on $Q/R$, how much the world wanders in one step compared with how noisy the sensor is.

The figure below runs the same filter on the altitude of a hovering vehicle, measured by a barometer. The prediction is that the vehicle stays where it was, with $Q$ allowing for its drift.

::widget{name="kalman-1d-tracker"}

```problem
id: steady-gain
level: 3
params:
  Q: {range: [0.01, 0.5], step: 0.01}
  R: {range: [0.5, 10], step: 0.5}
derived:
  Pm: (Q + sqrt(Q^2 + 4 * Q * R)) / 2
  K: Pm / (Pm + R)
  beta: 1 - K
prompt: |
  A one-dimensional Kalman filter runs with constant process noise $Q = {{Q}}$ and measurement noise $R = {{R}}$. What gain $K$ does it settle to? (This is $1 - \beta$ for the equivalent complementary filter.)
answer: K
tolerance: 0.02
hints:
  - In steady state $P^-$ comes out the same every step, so $P^- = P + Q$ with $P = P^- R/(P^- + R)$.
  - That gives the quadratic $(P^-)^2 - Q P^- - QR = 0$.
solution: |
  Substitute $P = P^-R/(P^- + R)$ into $P^- = P + Q$ and multiply both sides by $(P^- + R)$. The $P^-R$ terms cancel and leave a quadratic, and since a variance can't be negative we take its positive root:

  $$(P^-)^2 - Q\,P^- - QR = 0 \quad\Longrightarrow\quad P^- = \frac{Q + \sqrt{Q^2 + 4QR}}{2} \approx {{Pm}}$$

  Then the gain:

  $$K = \frac{P^-}{P^- + R} = \frac{ {{Pm}} }{ {{Pm}} + {{R}} } \approx {{K:3}}$$

  The equivalent complementary filter has $\beta = 1 - K \approx {{beta:3}}$. The gain depends only on the ratio $Q/R$, which compares how fast the world changes with how poor the sensor is.
```

```problem
id: what-was-it-told
level: 3
cases:
  - {f: 0.25, verdict: "So the filter thinks the altimeter is much better than it is, and the estimate jumps after every noisy reading. Give it the scatter that was measured and it will calm down."}
  - {f: 0.4, verdict: "So the filter thinks the altimeter is better than it is, and it lets too much of the noise through. Give it the scatter that was measured and it will calm down."}
  - {f: 2.5, verdict: "So the filter thinks the altimeter is worse than it is, and it's slow to believe a real change. Give it the scatter that was measured and it will wake up."}
  - {f: 4, verdict: "So the filter thinks the altimeter is much worse than it is, and it will lag a long way behind any real climb. Give it the scatter that was measured and it will wake up."}
params:
  s: {range: [0.6, 2], step: 0.2}
  Q: {choice: [0.01, 0.02, 0.04, 0.05]}
  p: {range: [10, 14], step: 0.1}
  dz: {range: [1.5, 3], step: 0.1}
  sg: {choice: [-1, 1]}
derived:
  st: f * s
  R: st^2
  Pm0: (Q + sqrt(Q^2 + 4 * Q * R)) / 2
  K0: Pm0 / (Pm0 + R)
  z: p + sg * dz
  u: round(p + K0 * sg * dz, 3)
  up: u - p
  zp: z - p
  K: up / zp
  Pm: Q / K
  Rt: Pm * (1 - K) / K
  told: sqrt(Rt)
require: [K0 > 0.04, K0 < 0.8, dz < 3.2 * s]
prompt: |
  A one-dimensional Kalman filter estimates altitude from an altimeter, with a model that says the vehicle stays where it is. Nobody likes how it behaves in flight, and you've been asked why. You have a recording made on the pad, long after the filter was switched on. The raw altimeter readings in it scatter with a standard deviation of ${{s:.1f}}\,\text{m}$. One tick of the filter reads

  | Predicted | Altimeter | Updated |
  |:--:|:--:|:--:|
  | ${{p:.3f}}\,\text{m}$ | ${{z:.3f}}\,\text{m}$ | ${{u:.3f}}\,\text{m}$ |

  The process noise in the code is $Q = {{Q}}\,\text{m}^2$ per tick, and everybody agrees that it's about right. The measurement noise was typed in by hand, and nobody remembers the value.

  What standard deviation does the filter believe the altimeter has?
answer: told
unit: m
tolerance: 0.03
hints:
  - How far did the estimate move, out of how far it could have moved?
  - The filter has settled. In one tick the prediction adds $Q$ to the variance, so what does the update take away?
solution: |
  The one thing the log shows directly is the gain. The altimeter was ${{zp:.3f}}\,\text{m}$ from the prediction and the estimate moved ${{up:.3f}}\,\text{m}$, so

  $$K = \frac{ {{up:.3f}} }{ {{zp:.3f}} } \approx {{K}}$$

  The filter was switched on long ago, so its variance goes around the same loop on every tick. The update takes away $K P^-$ and the prediction puts back $Q$, and the two have to be equal:

  $$P^- = \frac{Q}{K} = \frac{ {{Q}} }{ {{K}} } \approx {{Pm}}\,\text{m}^2$$

  Now turn $K = P^-/(P^- + R)$ around for the noise it was given:

  $$R = P^-\,\frac{1 - K}{K} = {{Pm}} \times \frac{1 - {{K}} }{ {{K}} } \approx {{Rt}}\,\text{m}^2$$

  That's a standard deviation of $\sqrt{ {{Rt}} } \approx {{told:3}}\,\text{m}$, and the readings really scatter by ${{s:.1f}}\,\text{m}$. {{verdict}}
```

```problem
id: just-freeze-the-gain
type: self
level: 3
prompt: |
  The filter of this lesson's example runs at $10\,\text{Hz}$ with $Q = 0.1\,\text{deg}^2$ and $R = 4\,\text{deg}^2$, and its gain settles at 0.146.

  A colleague writes: "It always ends up at 0.146, so let's put 0.146 in the code from the start and delete the variance arithmetic. It's the same filter."

  At switch-on the tilt is known only to about $10^\circ$ (one standard deviation), and now and then the accelerometer's data drop out for five seconds. Write the reply you'd send. Say where your colleague is right, what goes wrong with a number for it, and what you'd put in the code.
rubric:
  - Right once the filter has settled, since a settled Kalman filter with constant $Q$ and $R$ is a complementary filter with a fixed gain
  - "At switch-on the fixed gain leaves 85% of the error after each reading, so 10° takes about 15 readings (1.5 s) to fall to 1°, while the real filter starts with a gain of about 0.96"
  - After a dropout the variance has grown by about 50 × 0.1 = 5 deg², and the right gain is about 0.6, not 0.146
  - Makes a recommendation that deals with start-up and dropouts, such as keeping the variance arithmetic (a few operations a tick), or freezing the gain only with a proper start-up and a dropout rule
solution: |
  You're right about a filter that has settled. With $Q$ and $R$ constant the gain stops changing, and then it is a complementary filter with $1 - \beta = 0.146$.

  It's a different filter at the start. With $10^\circ$ of doubt, $P$ begins at $100\,\text{deg}^2$ and the first gain is $100.1/104.1 \approx 0.96$, so one reading brings the estimate to within about the sensor's own $2^\circ$. A gain fixed at 0.146 leaves 0.854 of the error behind each time. From $10^\circ$ down to $1^\circ$ is a factor of 10, and $0.854^{15}$ is about 0.09, so it takes 15 readings, a second and a half.

  The same thing happens after a dropout. Five seconds without data is 50 predictions, which add $5\,\text{deg}^2$ to a variance that had settled at about $0.6$. The gain ought to be about $5.7/(5.7 + 4) \approx 0.59$ for the next reading, four times what's in the code.

  I'd keep the variance. It's one addition, one division and a couple of multiplications a tick. If we really can't afford that, then I'd start from an average of the accelerometer over the first second, and do it again after any dropout, before the fixed gain takes over.
```

:::recap
- A low-pass filter trades noise for lag: the output variance is $\tfrac{\alpha}{2-\alpha}\sigma^2$ and the time constant about $T/\alpha$.
- A complementary filter integrates the gyro and corrects it slowly with the accelerometer. Its high-pass and low-pass parts sum to 1, so it adds no lag, and a gyro bias causes an error of bias × $\tau$.
- The minimum-variance blend of two estimates weights each by its inverse variance, and the precisions add.
- The one-dimensional Kalman filter predicts ($P^- = P + Q$) and then updates with $K = P^-/(P^- + R)$ and $P = (1-K)P^-$.
- In steady state it is a complementary filter whose blend is set by $Q/R$.
:::

```problem
id: tuning-q-r
type: self
level: 2
prompts:
  - |
    Describe what happens to the estimate when you tell a Kalman filter that its sensor is far better than it really is (set $R$ much too small). Then describe the opposite mistake. Which one is more dangerous in a control loop, and why?
  - |
    A Kalman filter's estimate is very smooth, but it lags behind real changes, and its error is often several times the $\sigma$ it claims for itself. Which noise setting is probably wrong, and in which direction? What would you change?
rubric:
  - $R$ too small (or $Q$ too large) gives a high gain, and the estimate chases measurement noise
  - $R$ too large or $Q$ too small gives a low gain, smooth but lagging; with $Q$ too small the filter's $P$ is also smaller than its real error (overconfident)
  - An overconfident filter can ignore real changes and diverge from the truth; lag in a feedback loop costs phase margin
  - The fix is to raise $Q$ (or lower $R$) until actual errors match the filter's claimed uncertainty
solution: |
  Tell the filter that $R$ is far smaller than it is and it believes every measurement. $K$ stays near 1, the estimate jumps about with the sensor noise, and we've gained nothing over the raw sensor. The opposite mistake, $R$ far too large, makes the gain collapse, and the estimate comes out smooth but slow to follow real changes. A $Q$ far too small does the same to the gain and adds something worse: $P$ now claims an accuracy the filter doesn't have. The filter is overconfident.

  The low-gain mistake is the more dangerous one. The lag it adds costs phase margin in any loop that uses the estimate, and when it comes from too small a $Q$, the overconfident filter discounts the very measurements that would show it's wrong, so it can drift away from the truth while reporting that all is well. A filter that's smooth and lagging, with errors several times the $\sigma$ it claims, is showing exactly these symptoms: its $Q$ is too small. Raise it until the real errors match the $\sigma$ the filter claims.
```
