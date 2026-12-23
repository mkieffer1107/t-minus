---
id: digital-control
title: "Digital Control: Sampling and Latency"
summary: What changes when a controller runs in discrete steps on a flight computer, and how fast the loop has to run.
minutes: 110
prereqs:
  - frequency-domain
  - microcontrollers
exercises:
  - frequency-domain
  - microcontrollers
  - pid-control
objectives:
  - Turn a continuous controller or filter into a difference equation with forward Euler, backward Euler and Tustin, and see what a change of sample rate does to it
  - Follow a PID written as flight code through a tick, with its anti-windup and its derivative on measurement
  - Find the poles of a sampled loop, and use the stability condition to limit a gain or a time step
  - Choose a loop rate from the closed-loop bandwidth and the phase budget, and account for every delay in the loop
practice:
  - trace-one-tick
  - wobble-that-moves
  - hard-coded-filter
  - rate-loop-by-samples
  - rate-from-phase-budget
  - late-by-how-many-ticks
  - twenty-hertz-is-plenty
terms:
  - discrete-time-system
  - zero-order-hold
  - z-transform
  - difference-equation
  - sample-period
  - tustin-transform
notes: "Stability: poles inside the unit circle (z = e^{sT}). Loop rate 10-20× bandwidth. ZOH ≈ half sample
  delay. Pseudo-code PID with anti-windup and derivative-on-measurement. Widget: same plant under continuous
  vs sampled control with sample-rate slider."
---

Every control loop we've designed so far has been a [[differential-equation|differential equation]]. The controller watched the rocket all the time and moved the gimbal all the time, smoothly, with no gaps. The flight computer of the test rocket (the small single-engine vehicle that takes off and lands vertically, our example vehicle for the control lessons) does nothing of the kind. A hundred times a second it reads the gyro, does a little arithmetic and writes one number to the gimbal actuator, and then that number sits there, frozen, until the next tick.

Most of the time you couldn't measure the difference. But take the test rocket's attitude loop, with gains that were comfortably stable on paper, and run it at 4 Hz instead of 100, and it falls over. Make the computer take one full tick to produce its answer as well, and it falls over at 12 Hz. Where do those two numbers come from, and how fast is fast enough? Both answers come out of the phase margin, once we've seen what sampling does to a signal.

## Sampling and the hold

A computer sees the world only at the instants $t_k = kT$, where $T$ is the [[sample-period]] and $f_s = 1/T$ is the sample rate, which for a controller is its [[control-loop-rate]]. Between samples it knows nothing at all. If the rocket twitched and recovered between two readings, as far as the computer is concerned it never happened. So a controller written for a computer isn't a differential equation anymore. It's a [[discrete-time-system]], a rule that takes the sequence of measurements $y_0, y_1, y_2, \dots$ and turns it into a sequence of commands $u_0, u_1, u_2, \dots$

That suits the computer, but the gimbal actuator lives in continuous time. It has to be told what to do at every instant, including all the instants between samples. The usual answer is the simplest one there is: whatever the latest command was, keep it until the next one arrives. That's called a [[zero-order-hold]], or ZOH (zero order because what it holds across each step is a constant, a polynomial of degree zero). So what comes out to the gimbal isn't a smooth curve. It's a staircase.

:::think
Draw a smooth sine wave. Now sample it every $T$ and hold each sample until the next, so that you have a staircase sitting on top of the sine. On average, how far behind the sine is the staircase?

---

Each step starts out right, because it was correct at the instant its sample was taken. Then the signal moves on and the step doesn't, so for the rest of the interval the staircase is showing the past. Just after a sample, the value it shows is brand new. Just before the next one, it's a whole $T$ old. Averaged over the step, it's $T/2$ old, and if you draw a smooth curve through the middle of each step you get the original sine shifted to the right by $T/2$.
:::

::figure[A signal sampled every $T$ and held. The staircase always shows a value from the start of its step, so on average it is half a step old; the dashed curve through the middles of the steps is the signal delayed by $T/2$.]{src="figures/digital-control-zoh-delay.svg" alt="A smooth sine wave sampled at equal intervals T and held as a staircase; a dashed curve through the middle of each step is the sine shifted later by T/2."}

The drawing shows one thing the argument skipped. The dashed curve is a little flatter than the signal as well as late, because smoothing out the staircase averages the signal over a step, and a signal that changes a lot during one step loses some of its height in the average.

To a good approximation, then, a hold behaves like a pure [[time-delay]] of $T/2$, and we already know what a delay costs. In [the frequency-domain lesson](lesson:frequency-domain) we found that a delay $T_d$ leaves the size of a sine wave alone and takes away phase. A sine of frequency $\omega$ has a period of $2\pi/\omega$ seconds, so arriving $T_d$ seconds late puts it behind by the fraction $T_d\,\omega/2\pi$ of a cycle. A whole cycle is $2\pi$ radians, so the lag is

$$2\pi \times \frac{T_d\,\omega}{2\pi} = \omega T_d \ \text{radians}$$

The hold isn't the only delay in the loop, though. The computer takes some time $T_c$ between reading the sensor and writing the actuator, and delays in series simply add. So at the [[crossover-frequency|crossover frequency]] $\omega_c$, which is where the [[phase-margin|phase margin]] is read, the loop loses

$$\Delta\phi \approx \omega_c\left(\frac{T}{2} + T_c\right) \ \text{radians}$$

How big is $T_c$? Less than a sample if the arithmetic is quick, but how much less depends on how busy the computer happens to be on that tick, and a delay that changes from one tick to the next is hard to account for. So a common and safe arrangement is to compute the command during one tick and apply it at the start of the next, every time. Then $T_c = T$ exactly, and the total delay is $1.5\,T$.

Sampling costs something on the measurement side too. Anything in the signal faster than half the sample rate, the [[nyquist-frequency]], shows up in the samples as a slow, false signal; it [[aliasing|aliases]], as we saw in [the microcontrollers lesson](lesson:microcontrollers). Once a false signal is in the samples nothing can take it out again, so it has to be stopped before the control loop takes its samples: by an analog low-pass filter in front of the converter, or by reading the sensor much faster and filtering it digitally first. Either way the filter adds a lag of its own, and that lag goes into the same budget. [The sensors lesson](lesson:sensors) covers those filters.

The figure below is the loop from the start of the lesson, the test rocket's pitch loop, run both ways.

::widget{name="sampled-pitch-loop"}

```problem
id: wobble-that-moves
level: 3
cases:
  - {fa: 100, fb: 110, wa: 8, wb: 18, f: 92, na: 1, nb: 1}
  - {fa: 100, fb: 110, wa: 14, wb: 34, f: 186, na: 2, nb: 2}
  - {fa: 100, fb: 110, wa: 12, wb: 8, f: 212, na: 2, nb: 2}
  - {fa: 100, fb: 110, wa: 7, wb: 23, f: 307, na: 3, nb: 3}
  - {fa: 100, fb: 110, wa: 9, wb: 39, f: 291, na: 3, nb: 3}
  - {fa: 125, fb: 150, wa: 9, wb: 16, f: 134, na: 1, nb: 1}
  - {fa: 125, fb: 150, wa: 7, wb: 57, f: 243, na: 2, nb: 2}
  - {fa: 125, fb: 150, wa: 10, wb: 40, f: 260, na: 2, nb: 2}
  - {fa: 200, fb: 220, wa: 9, wb: 29, f: 191, na: 1, nb: 1}
  - {fa: 200, fb: 220, wa: 13, wb: 7, f: 213, na: 1, nb: 1}
  - {fa: 200, fb: 250, wa: 6, wb: 44, f: 206, na: 1, nb: 1}
derived:
  p1: fa - wa
  p2: fa + wa
  p3: 2 * fa - wa
  p4: 2 * fa + wa
  p5: 3 * fa - wa
  p6: 3 * fa + wa
prompt: |
  In a hold-down firing, with the vehicle clamped to the stand, the gyro log shows a steady wobble at ${{wa}}\,\text{Hz}$, and the gimbal is swinging to fight it. Nothing on the vehicle or the stand is known to move at that frequency. The gyro is read once per tick, at ${{fa}}\,\text{Hz}$, with its built-in filter switched off.

  Somebody changes the loop to ${{fb}}\,\text{Hz}$ and fires again at the same throttle. Now the wobble is at ${{wb}}\,\text{Hz}$.

  The people who built the turbopump want to know what frequency to look for. They're sure that nothing above $400\,\text{Hz}$ gets through to the gyro's mounting. What do you tell them?
answer: f
unit: Hz
abs: 1
hints:
  - A real motion doesn't care how often you look at it. So what kind of motion changes its frequency when the sample rate changes?
  - Each log on its own allows several true frequencies. List them for the first log, and see which ones fit the second.
solution: |
  Nobody touched the vehicle between the two firings, only the sample rate, and the wobble moved. So it isn't a motion at either frequency. It's an alias of something faster, and a log at $f_s$ shows a vibration at its distance from the nearest multiple of $f_s$ ([microcontrollers](lesson:microcontrollers)).

  The first log says the vibration is ${{wa}}\,\text{Hz}$ away from some multiple of ${{fa}}\,\text{Hz}$: ${{p1}}$, ${{p2}}$, ${{p3}}$, ${{p4}}$, ${{p5}}$, ${{p6}}\,\text{Hz}$ and so on. The second says it's ${{wb}}\,\text{Hz}$ away from a multiple of ${{fb}}\,\text{Hz}$. Below $400\,\text{Hz}$ only one number does both, ${{f}}\,\text{Hz}$:

  $$\left|{{f}} - {{na}} \times {{fa}}\right| = {{wa}}, \qquad \left|{{f}} - {{nb}} \times {{fb}}\right| = {{wb}}$$

  One log could never have told us, because all its candidates give the same samples. And the filter in the gyro should go back on. The gimbal has been fighting a motion that isn't there.
```

```problem
id: zoh-phase-loss
level: 1
quick: true
params:
  wc: {range: [3, 20], step: 1}
  fs: {choice: [20, 25, 40, 50, 100, 200]}
derived:
  T: 1 / fs
  lag: wc * T / 2
  lagdeg: deg(lag)
prompts:
  - |
    A loop crosses over at $\omega_c = {{wc}}\,\text{rad/s}$ and is sampled at ${{fs}}\,\text{Hz}$ through a zero-order hold. Treating the hold as a delay of half a sample, how much phase margin does it cost? Give the answer in degrees.
  - |
    How many degrees of phase does a zero-order hold at ${{fs}}\,\text{Hz}$ take away at a crossover frequency of ${{wc}}\,\text{rad/s}$?
answer: lagdeg
unit: °
hint: The hold acts like a delay of $T/2$, and a delay $T_d$ costs $\omega T_d$ radians.
solution: |
  The sample period is $T = 1/{{fs}} = {{T}}\,\text{s}$, and the hold acts like a delay of half of that, $T/2 = {{T}}/2\,\text{s}$. A delay $T_d$ costs $\omega T_d$ radians, and we want it at the crossover:

  $$\Delta\phi = \omega_c \frac{T}{2} = {{wc}} \times \frac{ {{T}} }{2} = {{lag}}\,\text{rad} = {{lagdeg:3}}^\circ$$
```

## Difference equations and the z-transform

Now the controller itself. On the computer it has to be a [[difference-equation]], a recipe that works out the present output from the present and past inputs and the past outputs. What we have is a continuous design, a $C(s)$, which is a differential equation in disguise. So the job is to replace the derivatives with something a computer can do with samples.

The clearest place to see how is the simplest controller there is, an integrator, $\dot I = e$. Over one step, from $t_{k-1}$ to $t_k$, $I$ grows by the area under $e$. But we only know $e$ at the two ends of the step, $e_{k-1}$ and $e_k$, so we have to guess the area. Use the old value across the whole step and you have forward Euler. Use the new one and you have backward Euler. Average the two, which gives the area of a trapezoid, and you have the trapezoid rule:

| Rule | Update | Replaces $s$ with |
|---|---|---|
| Forward Euler | $I_k = I_{k-1} + T\,e_{k-1}$ | $\dfrac{z-1}{T}$ |
| Backward Euler | $I_k = I_{k-1} + T\,e_k$ | $\dfrac{z-1}{Tz}$ |
| Tustin (trapezoid) | $I_k = I_{k-1} + \tfrac{T}{2}(e_k + e_{k-1})$ | $\dfrac{2}{T}\,\dfrac{z-1}{z+1}$ |

The right-hand column is written with the [[z-transform]], the sampled-data counterpart of the Laplace transform. We need only one fact about it. Multiplying a signal by $z$ means "take the value one sample later", and multiplying by $z^{-1}$ means "take the value one sample earlier", a delay of one sample, much as multiplying by $s$ meant "take the derivative". So $(z-1)/T$ is (next value minus present value)$/T$, which is a slope, and it's no surprise to find it standing in for $s$.

Each entry of that column falls out of its update in a couple of lines. Let's do the trapezoid. In the update, the past values are the present ones a sample earlier, so we can write $I_{k-1}$ as $z^{-1}I$ and $e_{k-1}$ as $z^{-1}E$, and the update becomes

$$I\,(1 - z^{-1}) = \tfrac{T}{2}\,(1 + z^{-1})\,E$$

Divide through to get output over input, and multiply top and bottom by $z$ to clear the negative powers:

$$\frac{I}{E} = \frac{T}{2}\,\frac{1 + z^{-1}}{1 - z^{-1}} = \frac{T}{2}\,\frac{z+1}{z-1}$$

A continuous integrator has $I/E = 1/s$. So this rule is standing in for $1/s$, and wherever $s$ appears we should put the reciprocal, $\tfrac{2}{T}\tfrac{z-1}{z+1}$. The Euler rows come out the same way. Forward Euler gives $I(1 - z^{-1}) = Tz^{-1}E$, so $I/E = T/(z-1)$ and $s$ becomes $(z-1)/T$. Backward Euler gives $I(1 - z^{-1}) = TE$, so $I/E = Tz/(z-1)$ and $s$ becomes $(z-1)/(Tz)$. To discretize any controller, then, substitute one of these expressions for $s$ in $C(s)$, clear the fractions, and read off the difference equation.

The trapezoid version is the [[tustin-transform]], and it's the one people use, because it gets stability exactly right: every stable continuous controller comes out as a stable discrete one, and every unstable one as an unstable one. Forward Euler can turn a stable controller into an unstable one, and backward Euler, which never does that, can make an unstable one come out stable. To see why, I need a fact from a later section: a discrete system is stable when its poles lie inside the circle $|z| = 1$. Taking that on trust for now, solve the substitution for $z$. Starting from $s = \tfrac{2}{T}\tfrac{z-1}{z+1}$, multiply both sides by $\tfrac{T}{2}(z+1)$ to get $\tfrac{sT}{2}(z+1) = z - 1$, then gather the terms in $z$ on one side:

$$z = \frac{1 + sT/2}{1 - sT/2}$$

Multiply top and bottom by $2/T$ and the size of $z$ is $|s + 2/T|$ over $|s - 2/T|$: the distance from $s$ to the point $-2/T$, divided by its distance to the point $+2/T$. A stable pole has $\operatorname{Re}(s) < 0$, so it sits on the same side of the imaginary axis as $-2/T$ and is closer to it than to $+2/T$. The top is then smaller than the bottom, and $|z| < 1$. A point on the imaginary axis is exactly as far from one as from the other, so it lands on the circle $|z| = 1$. The whole stable half-plane goes inside the circle, and by the same argument the unstable half goes outside.

## A filter, all the way to code

Let's take one all the way from $C(s)$ to a line of code, and use a filter that nearly every flight computer has in it somewhere.

:::example[A filter for the flight computer]
A first-order low-pass filter $C(s) = \dfrac{1}{\tau s + 1}$, the kind used as a [[derivative-filter]], with $\tau = 20\,\text{ms}$ has to run at $f_s = 100\,\text{Hz}$. Find its Tustin difference equation.

---

The computer needs a recipe in samples and we have a formula in $s$, so the job is a substitution, and then reading each $z$ as a shift in time. The filter says $Y = E/(\tau s + 1)$, or with the fraction cleared, $Y(\tau s + 1) = E$. We put in $s = \dfrac{2}{T}\dfrac{z-1}{z+1}$, and to get rid of the new fraction we multiply both sides by $T(z+1)$:

$$Y\big(2\tau(z - 1) + T(z + 1)\big) = T(z + 1)\,E$$

Each $z$ means one sample later, so we read $zY$ as the newest output, $y_k$, and $Y$ on its own as the one before, $y_{k-1}$, and the same for $E$. Collecting the terms in $y_k$ and in $y_{k-1}$,

$$(2\tau + T)\,y_k + (T - 2\tau)\,y_{k-1} = T\,(e_k + e_{k-1})$$

and dividing by $2\tau + T$ leaves $y_k$ on its own:

$$y_k = \frac{2\tau - T}{2\tau + T}\,y_{k-1} + \frac{T}{2\tau + T}\,(e_k + e_{k-1})$$

That's something a computer can run: the new output is a fixed blend of the last output and the last two inputs. With $T = 0.01\,\text{s}$ and $\tau = 0.02\,\text{s}$ the first coefficient is $(0.04 - 0.01)/(0.04 + 0.01) = 0.6$ and the second is $0.01/0.05 = 0.2$, so $y_k = 0.6\,y_{k-1} + 0.2\,(e_k + e_{k-1})$.

Is it right? A low-pass filter ought to pass a constant unchanged. Feed it $e = 1$ for long enough that $y$ settles, and the settled value has to satisfy $y = 0.6y + 0.2 \times (1 + 1) = 0.6y + 0.4$, which gives $y = 1$. So the gain at zero frequency is 1, as it should be.
:::

Flight code often makes do with backward Euler for a filter like this one, because it needs one input less, and we'll meet it that way in a moment.

:::think
Discretize the same filter by backward Euler: put $s = \dfrac{z-1}{Tz}$ into $Y(\tau s + 1) = E$ and turn it into a recipe. It comes out in the form $y_k = a\,y_{k-1} + (1 - a)\,e_k$. What's $a$?

```formula
lhs: a
answer: tau / (tau + T)
vars: [tau, T]
symbols: {tau: \tau}
catch:
  - answer: T / (tau + T)
    say: That's the weight on the new input. The question is about the weight on the old output.
  - answer: (2 * tau - T) / (2 * tau + T)
    say: That's the Tustin coefficient from the example. The substitution is a different one this time.
  - answer: 1 - T / tau
    say: That's what forward Euler gives. Check that the z underneath made it into your algebra.
```

---

Multiply both sides by $Tz$ to clear the fraction:

$$Y\big(\tau(z - 1) + Tz\big) = Tz\,E$$

Read $zY$ as $y_k$, $Y$ as $y_{k-1}$ and $zE$ as $e_k$, and collect the terms:

$$(\tau + T)\,y_k - \tau\,y_{k-1} = T\,e_k$$

Divide by $\tau + T$, and

$$y_k = \frac{\tau}{\tau + T}\,y_{k-1} + \frac{T}{\tau + T}\,e_k, \qquad a = \frac{\tau}{\tau + T}$$

The two weights add up to 1, so a constant input still comes through unchanged. With $\tau = 20\,\text{ms}$ and $T = 10\,\text{ms}$, $a$ is 2/3.
:::

```problem
id: tustin-coefficients
level: 2
params:
  tau: {range: [10, 80], step: 5}
  fs: {choice: [50, 100, 200, 400]}
derived:
  T: 1000 / fs
  a: (2 * tau - T) / (2 * tau + T)
  b: T / (2 * tau + T)
require: tau >= 1.5 * T
prompt: |
  A first-order low-pass filter $1/(\tau s + 1)$ with $\tau = {{tau}}\,\text{ms}$ is discretized with the Tustin transform at ${{fs}}\,\text{Hz}$, which gives $y_k = a\,y_{k-1} + b\,(e_k + e_{k-1})$. What is $a$?
answer: a
tolerance: 0.01
hint: Use $a = (2\tau - T)/(2\tau + T)$, with $\tau$ and $T$ in the same unit.
solution: |
  First the sample period, in milliseconds to match $\tau$: $T = 1/{{fs}}\,\text{s} = {{T}}\,\text{ms}$. Then

  $$a = \frac{2\tau - T}{2\tau + T} = \frac{ 2 \times {{tau}} - {{T}} }{ 2 \times {{tau}} + {{T}} } = {{a:3}}$$

  The other coefficient is $b = T/(2\tau + T) = {{b:3}}$. As a check, $a + 2b = 1$, which is what lets a constant input through with a gain of 1.
```

```problem
id: hard-coded-filter
level: 2
params:
  a: {choice: [0.4, 0.5, 0.6, 0.7, 0.8]}
  f1: {choice: [50, 100, 200]}
  m: {choice: [2, 4, 5]}
derived:
  b: (1 - a) / 2
  T1: 1000 / f1
  f2: f1 * m
  T2: 1000 / f2
  tau: T1 * (1 + a) / (2 * (1 - a))
  tau2: T2 * (1 + a) / (2 * (1 - a))
  a2: (2 * tau - T2) / (2 * tau + T2)
  b2: (1 - a2) / 2
prompt: |
  The flight code smooths the gyro's rate $x$ into a quieter $y$ with one line, and there's no comment to say why. On every tick it does

  $$y \leftarrow {{a}}\,y + {{b}}\,(x + x_{\text{prev}})$$

  The person who wrote it has left, but they always used Tustin, and it's a first-order low-pass $1/(\tau s + 1)$ that was written for a loop at ${{f1}}\,\text{Hz}$.
steps:
  - ask: |
      Call the first coefficient $a$ and the sample period $T$. What time constant did they have in mind?
    lhs: \tau
    answer: T * (1 + a) / (2 * (1 - a))
    vars: {T: [0.002, 0.02], a: [0.3, 0.9]}
    catch:
      - {answer: T * a / (1 - a), say: "That's what you'd get if the filter had been discretized by backward Euler."}
      - {answer: T * (1 + a) / (1 - a), say: "A factor of 2 went missing. The Tustin coefficient has 2τ in it."}
    hints:
      - The Tustin substitution gave $a = (2\tau - T)/(2\tau + T)$. Solve that for $\tau$.
    solution: |
      Tustin gives $a = (2\tau - T)/(2\tau + T)$. Clear the fraction, $a(2\tau + T) = 2\tau - T$, and put the terms with $\tau$ on one side: $T(1 + a) = 2\tau(1 - a)$. So

      $$\tau = \frac{T}{2}\,\frac{1 + a}{1 - a}$$
  - ask: |
      To cut the delay in the loop, somebody raises the rate from ${{f1}}$ to ${{f2}}\,\text{Hz}$ and doesn't touch the line. What time constant does the filter have now?
    answer: tau2
    unit: ms
    hints:
      - Your formula has $T$ in it. The line of code doesn't.
    solution: |
      The coefficient is the same, but each step is now only ${{T2}}\,\text{ms}$ long:

      $$\tau = \frac{ {{T2}} }{2} \times \frac{1 + {{a}} }{1 - {{a}} } \approx {{tau2:3}}\,\text{ms}$$

      It used to be ${{tau:3}}\,\text{ms}$. The filter forgets by samples, and the samples now come faster, so it smooths over a shorter time and lets more of the gyro's noise through to the gimbal.
  - ask: |
      What should the first coefficient be at ${{f2}}\,\text{Hz}$, to give back the filter they had?
    answer: a2
    abs: 0.005
    hints:
      - Keep the old $\tau$ and use the new $T$.
    solution: |
      Keep $\tau = {{tau:4}}\,\text{ms}$ and use the new sample period:

      $$a = \frac{2\tau - T}{2\tau + T} = \frac{2 \times {{tau:4}} - {{T2}} }{2 \times {{tau:4}} + {{T2}} } \approx {{a2:3}}$$

      The other coefficient becomes $(1 - a)/2 \approx {{b2:3}}$. Better still, have the code work both of them out from $\tau$ and $T$, so that the next person to change the rate can't get it wrong.
```

## PID as flight code

Here's a PID loop the way flight software actually writes it, with the two fixes from [the PID lesson](lesson:pid-control) built in:

```text
every T seconds:
    y  = read_sensor()
    e  = r - y
    P  = Kp * e
    # filtered derivative of the measurement,
    # with a = tau / (tau + T)
    D  = a * D - Kd * (1 - a) * (y - y_prev) / T
    u_raw = P + I + D
    u  = clamp(u_raw, -u_max, u_max)
    # anti-windup: only integrate when it can help
    if u == u_raw or sign(e) != sign(u_raw):
        I = I + Ki * T * e
    write_actuator(u)
    y_prev = y
```

The first three lines read the sensor, form the error and make the proportional term. The derivative line is the interesting one, because it doesn't touch the error at all. It takes the slope of the measurement $y$ over the last step, $(y - y_\text{prev})/T$, with a minus sign, since while the setpoint $r$ holds still the error changes at exactly minus the rate of the measurement. So when somebody steps the setpoint, the D term never sees the jump and doesn't throw a spike at the actuator. The slope is smoothed, too: each new D is mostly the old D and a little of the new slope. That's the low-pass you've just discretized by backward Euler, with $a = \tau/(\tau + T)$.

Then the sum is clamped to what the actuator can deliver, and the `if` is [[anti-windup]]. The integrator may accumulate only if the output wasn't clipped, or if the error has the opposite sign to the clipped output, so that integrating pulls it back off the stop. Without that test the integral would keep growing all the while the gimbal sat pinned at its limit, and then hold it there long after it should have let go.

```problem
id: trace-one-tick
level: 1
cases:
  - {r: 6, y0: 0.5, Imin: 2, vy: 4, w: 0}
  - {r: 5, y0: 0.4, Imin: 3, vy: 3, w: 0}
  - {r: 2, y0: 3.1, Imin: 6.8, vy: -9, w: 1}
  - {r: 4, y0: 5.2, Imin: 7, vy: -10, w: 1}
params:
  Kp: {range: [1.6, 2.2], step: 0.2}
  Ki: {range: [4, 7], step: 1}
  dI: {range: [0, 0.8], step: 0.1}
  Kd: {range: [0.6, 0.8], step: 0.1}
  dD: {range: [-0.2, 0.2], step: 0.1}
derived:
  T: 0.02
  I: Imin + dI
  y: y0
  yp: round(y - vy * T, 2)
  e: r - y
  P: Kp * e
  Dp: round(-Kd * vy + dD, 1)
  a: 0.6
  slope: (y - yp) / T
  D: a * Dp - Kd * (1 - a) * slope
  uraw: P + I + D
  u: clamp(uraw, -8, 8)
  clip: if(abs(uraw) > 8, 1, 0)
  same: if(e * uraw > 0, 1, 0)
  add: Ki * T * e
  go: if(clip * same > 0, 0, 1)
  Inew: I + go * add
require: abs(abs(uraw) - 8) > 0.3
prompt: |
  This one is half done, and you finish it.

  Before a new build flies, you check one tick of its PID by hand against what the code printed. It's the code of this lesson, running at $50\,\text{Hz}$ with $K_p = {{Kp}}$, $K_i = {{Ki}}\,\text{s}^{-1}$, $K_d = {{Kd}}\,\text{s}$, a derivative filter with $a = {{a}}$, and a gimbal limit of $\pm 8^\circ$. The setpoint is $r = {{r}}^\circ$. The tick begins with $I = {{I:.1f}}^\circ$, $D = {{Dp:.1f}}^\circ$ and $y_\text{prev} = {{yp:.2f}}^\circ$, and the sensor reads $y = {{y:.2f}}^\circ$.

  **First,** the error is $e = {{r}} - {{y:.2f}} = {{e:.2f}}^\circ$, so $P = {{Kp}} \times ({{e:.2f}}) = {{P:.3f}}^\circ$.

  **Second,** the slope of the measurement is $({{y:.2f}} - {{yp:.2f}})/0.02 = {{slope:.1f}}^\circ/\text{s}$, so the new derivative term is

  $$D = {{a}} \times ({{Dp:.1f}}) - {{Kd}} \times 0.4 \times ({{slope:.1f}}) = {{D:.3f}}^\circ$$

  **Third,** work out what goes to the gimbal and what happens to the integral. What value of $I$ will the next tick begin with?
answer: Inew
unit: °
abs: 0.02
hints:
  - Add up the three terms before you do anything else. Does the sum fit inside the limit?
  - "The last test in the code is `if u == u_raw or sign(e) != sign(u_raw)`. If neither half is true, $I$ is left alone."
solution: |
  Add the three terms: $u_\text{raw} = {{P:.3f}} + {{I:.1f}} + ({{D:.3f}}) = {{uraw:.3f}}^\circ$. The gimbal is sent ${{u:.2f}}^\circ$.

  Now the integral. The code adds $K_i T e = {{Ki}} \times 0.02 \times ({{e:.2f}}) = {{add:.3f}}^\circ$ if the command wasn't clipped, or if the error and the clipped command have opposite signs, because then integrating brings the command back off the stop. In every other case it leaves $I$ alone.

  Here the next tick begins with $I = {{Inew:.3f}}^\circ$. If yours is off by exactly ${{add:.3f}}^\circ$, look at that test again. It's the line of a PID that people most often get backward, and in a gentle test, where nothing is ever clipped, nobody would notice.
```

```problem
id: pid-one-step
level: 2
params:
  Kp: {range: [1, 4], step: 0.5}
  Ki: {range: [0.5, 2], step: 0.5}
  Kd: {range: [0.1, 0.5], step: 0.05}
  fs: {choice: [50, 100]}
  r: {range: [2, 5], step: 0.5}
  yprev: {range: [0, 1.5], step: 0.1}
  dy: {range: [0.01, 0.05], step: 0.01}
  Iprev: {range: [0, 0.5], step: 0.05}
derived:
  T: 1 / fs
  y: yprev + dy
  e: r - y
  I: Iprev + Ki * T * e
  D: -Kd * dy / T
  u: Kp * e + I + D
require: abs(u) >= 0.3
prompt: |
  A PID loop runs at ${{fs}}\,\text{Hz}$ with $K_p = {{Kp}}$, $K_i = {{Ki}}\,\text{s}^{-1}$ and $K_d = {{Kd}}\,\text{s}$. It computes
  $$u_k = K_p e_k + I_k - K_d\,\frac{y_k - y_{k-1}}{T}, \qquad I_k = I_{k-1} + K_i T e_k$$
  The setpoint is $r = {{r}}$, the last measurement was $y_{k-1} = {{yprev}}$, the new one is $y_k = {{y}}$, and $I_{k-1} = {{Iprev}}$. What is $u_k$?
answer: u
hints:
  - Find $e_k$ first, then update $I$, then work out the derivative term.
solution: |
  The sample period is $T = 1/{{fs}} = {{T}}\,\text{s}$, and the error is $e_k = {{r}} - {{y}} = {{e}}$.

  The integral picks up one more step of error: $I_k = {{Iprev}} + {{Ki}} \times {{T}} \times {{e}} = {{I}}$.

  The derivative term uses the measurement, not the error: $-{{Kd}} \times ({{y}} - {{yprev}})/{{T}} = {{D}}$.

  Adding the three terms,

  $$u_k = {{Kp}} \times {{e}} + {{I}} + ({{D}}) = {{u}}$$

  The derivative term is negative because the measurement is rising, and it pushes against that rise. It's the damping, worked out from two samples.
```

```problem
id: pid-code-review
type: self
level: 2
prompts:
  - |
    A teammate's flight code computes the derivative term as `Kd * (e - e_prev) / T` and always runs `I = I + Ki*T*e`. Name the two problems you'd expect in flight, and the fix for each.
  - |
    Why does well-written flight software take the derivative of the measurement rather than of the error, and why does it stop integrating while the actuator is saturated?
rubric:
  - Differentiating the error turns a step in the setpoint into a huge one-sample spike (derivative kick); differentiating the measurement avoids it
  - Integrating while saturated winds up a large integral that causes overshoot when the actuator comes off its limit
  - Anti-windup fixes it by stopping or clamping integration while saturated in the direction of the error (or by back-calculation)
  - (Bonus) the derivative should also be low-pass filtered, because differencing noisy samples amplifies noise by about 1/T
solution: |
  Take the derivative first. If the code differences the error, then the moment the setpoint $r$ steps, $(e_k - e_{k-1})/T$ is huge for one sample, and that "derivative kick" slams the actuator. But $r$ is usually constant between commands, so $-\dot y$ carries the same damping information without the kick. So we take the derivative of the measurement instead, and low-pass filter it too, because differencing divides the noise by $T$.

  Then the integrator. If it always runs, $I$ keeps growing for as long as the actuator is pinned at its stop. When the error finally reverses, the oversized integral holds the actuator saturated the wrong way and causes a big overshoot. The fix is anti-windup: freeze or clamp the integrator while the output is saturated and the error would push it further into saturation.
```

## Stability in discrete time

A discrete system moves forward by multiplication. Take the simplest one there is, $x_{k+1} = \lambda x_k$. Every step multiplies by $\lambda$ again, so after $k$ steps $x_k = \lambda^k x_0$, and that dies away only if $|\lambda| < 1$. If $|\lambda| > 1$ it grows without limit, and if $\lambda$ is negative it flips sign on every step besides. For a state vector, $\mathbf{x}_{k+1} = \Phi\,\mathbf{x}_k$, the same condition applies to every eigenvalue of $\Phi$.

So where does a continuous pole end up when we sample it? A pole at $s$ means a mode $e^{st}$ in the response. The computer looks at that mode only at the instants $t = kT$.

:::think
From one sample to the next, what does the mode get multiplied by? That number is the discrete pole.

```formula
lhs: z
answer: exp(s * T)
vars: [s, T]
catch:
  - answer: 1 + s * T
    say: That's the start of the series for the right answer, and it's what forward Euler would use. The mode itself is an exponential.
  - answer: exp(s)
    say: That's the factor for one second. How long is a sample?
  - answer: exp(-s * T)
    say: Try a growing mode, with a positive s. Its samples should grow too.
```

---

At $t = kT$ the mode has the value $e^{skT}$, which is $(e^{sT})^k$. That's exactly the sequence $\lambda^k$ with $\lambda = e^{sT}$: from one sample to the next it gets multiplied by the same number. So the discrete pole is

$$z = e^{sT}$$
:::

Write $s = \sigma + j\omega$. The $j\omega$ part only turns $z$ around the origin, because $|e^{j\omega T}| = 1$, so the size of $z$ is $e^{\sigma T}$, where $\sigma$ is the real part of $s$. A decaying mode, $\sigma < 0$, gives $|z| < 1$. A mode on the imaginary axis gives $|z| = 1$. And $s = 0$ goes to $z = 1$. The figure draws the map.

::figure[Sampling every $T = 0.05\,\text{s}$ maps each continuous pole to $z = e^{sT}$. The stable left half-plane goes inside the unit circle, the imaginary axis onto the circle, and a vertical line of constant real part onto a circle of radius $e^{\sigma T}$.]{src="figures/digital-control-s-to-z.svg" alt="Left: the s-plane with its stable left half shaded and a pole pair at minus 4.2 plus or minus 4.3 j. Right: the z-plane with the inside of the unit circle shaded; the poles map to 0.79 plus or minus 0.17 j, on a dashed circle of radius 0.81."}

:::key[Discrete-time stability]
A sampled system is stable when all its poles lie inside the unit circle, $|z| < 1$. A continuous pole $s$ sampled every $T$ becomes $z = e^{sT}$, so $|z| = e^{\sigma T}$ with $\sigma = \operatorname{Re}(s)$, and the left half-plane maps to the inside of the circle.
:::

Take the loop in the interactive figure above, whose continuous poles are at $s = -4.2 \pm 4.3j$. At 20 Hz, $T = 0.05\,\text{s}$, and the poles map to $|z| = e^{-4.2 \times 0.05} = 0.81$. The interactive figure's readout of the largest $|z|$ comes from the exact sampled loop, hold and all, and at 20 Hz it says 0.79, so mapping the continuous poles gets close. It isn't the whole story, though, because the controller only ever reaches the rocket through the staircase. As $T$ grows the lag of the hold counts for more and more, the true poles part company with $e^{sT}$, and at about 4.1 Hz they cross the circle. That's the 4 Hz from the start of the lesson.

:::think
Simulate the stable plant $\dot x = -c\,x$, with $c > 0$, by forward Euler, $x_{k+1} = x_k + T\dot x_k$. Where is the discrete pole, and how large can $T$ get before the simulation blows up?

```formula
lhs: T_{\max}
answer: 2 / c
vars: [c]
catch:
  - answer: 1 / c
    say: With that step the pole is at zero, and x lands on zero in one go. That's still stable. How much further can the pole move before it leaves the circle?
```

---

Put the plant into the update. Since $\dot x_k = -c\,x_k$, we get $x_{k+1} = x_k - cT x_k = (1 - cT)\,x_k$, so the pole is $z = 1 - cT$. Stability needs $|1 - cT| < 1$. With $cT$ positive, $1 - cT$ is always below 1, so the only condition that bites is $1 - cT > -1$, which is $T < 2/c$. A perfectly stable system goes unstable in simulation if the step is too coarse. That's the [[numerical-stability]] limit we met in [the numerical integration lesson](lesson:numerical-integration).

The map shows why. Forward Euler sets $z = 1 + sT$, and the points with $|1 + sT| < 1$ form a disk of radius $1/T$ centered on $s = -1/T$, not the whole left half-plane. A stable pole outside that disk, like $-c$ with $c > 2/T$, is sent outside the unit circle. Tustin, as we saw, takes the whole left half-plane inside, so it can't do this to a stable controller.
:::

```problem
id: s-to-z
level: 1
params:
  sr: {range: [1, 10], step: 0.5}
  fs: {choice: [10, 20, 50, 100]}
derived:
  T: 1 / fs
  mag: exp(-sr * T)
prompt: |
  A continuous closed-loop pole at $s = -{{sr}} + 5j\,\text{s}^{-1}$ is sampled at ${{fs}}\,\text{Hz}$. What is the magnitude $|z|$ of the corresponding discrete pole?
answer: mag
tolerance: 0.005
hint: $z = e^{sT}$, and $|e^{(\sigma + j\omega)T}| = e^{\sigma T}$.
solution: |
  The sample period is $T = {{T}}\,\text{s}$. The imaginary part of $s$ only turns $z$ around the origin, so only the real part sets the size:

  $$|z| = e^{-{{sr}} \times {{T}}} = {{mag:4}}$$

  That's inside the unit circle, as a stable pole's image has to be. Sample faster and every pole moves toward $z = 1$.
```

```problem
id: euler-step-limit
level: 2
params:
  tau: {range: [2, 50], step: 1}
derived:
  Tmax: 2 * tau
prompt: |
  A simulator integrates a first-order lag $\dot x = -x/\tau$ with $\tau = {{tau}}\,\text{ms}$ using forward Euler. Above what step size, in milliseconds, does the simulation blow up?
answer: Tmax
unit: ms
hint: Forward Euler gives $x_{k+1} = (1 - T/\tau)\,x_k$.
solution: |
  Each step multiplies $x$ by $1 - T/\tau$, so that's the discrete pole, $z = 1 - T/\tau$. It can never reach $+1$, so it leaves the unit circle through $-1$, and it stays inside while $-1 < 1 - T/\tau$, which is while

  $$T < 2\tau = 2 \times {{tau}} = {{Tmax}}\,\text{ms}$$

  Even below that, between $T = \tau$ and $2\tau$, the pole is negative and the simulated value flips sign on every step: bounded, but wrong. That's why one fast actuator in a model forces small steps on the whole simulation.
```

```problem
id: rate-loop-by-samples
level: 3
params:
  b: {range: [2, 8], step: 0.5}
  fs: {choice: [10, 20, 25, 50]}
derived:
  T: 1 / fs
  K1: 2 / (b * T)
  K2: 1 / (b * T)
prompt: |
  A small stage holds its roll rate with a pair of small swiveling engines. The plant is as simple as they come, $\dot\omega = b\,u$, and the controller is $u = -K\omega$. In continuous time no gain is too high for this loop, because its pole just sits at $s = -bK$. On a computer that can't be the whole story.
steps:
  - ask: |
      The computer measures $\omega_k$, sends $u = -K\omega_k$ at once, and the hold keeps that command until the next tick, a time $T$ later. By what factor is the rate multiplied from one tick to the next?
    lhs: z
    answer: 1 - b * K * T
    vars: {b: [2, 8], K: [0.5, 6], T: [0.02, 0.1]}
    catch:
      - {answer: exp(-b * K * T), say: "That's the loop with no computer in it. Here the command is frozen between ticks, so how does the rate change in between?"}
      - {answer: 1 + b * K * T, say: "Check the sign. The feedback should bring the rate down."}
    hints:
      - The command is constant during the step, so the angular acceleration is too.
    solution: |
      During the step the angular acceleration is constant, $-bK\omega_k$, so the rate changes along a straight line for a time $T$:

      $$\omega_{k+1} = \omega_k - bKT\,\omega_k = (1 - bKT)\,\omega_k$$

      That's exact, for any $T$. The map $z = e^{sT}$ would have put the pole at $e^{-bKT}$, and the two agree only while $bKT$ is small.
  - ask: |
      The stage has $b = {{b}}\,\text{s}^{-1}$ and the loop runs at ${{fs}}\,\text{Hz}$. Above what gain does the rate grow from tick to tick?
    answer: K1
    hints:
      - The factor can be negative. What has to be true of its size?
    solution: |
      The rate dies away as long as $|1 - bKT| < 1$. A positive gain can only push the factor down from 1, so it leaves through $-1$, when $bKT = 2$:

      $$K = \frac{2}{bT} = \frac{2 \times {{fs}} }{ {{b}} } \approx {{K1:3}}$$

      There each correction is exactly twice as big as it should be, and the rate flips over at the same size on every tick.
  - ask: |
      In the real code the command is worked out during one tick and applied at the start of the next. So the change in the rate now depends on the sample before, $\omega_{k+1} = \omega_k - bKT\,\omega_{k-1}$. What's the highest gain now?
    answer: K2
    hints:
      - Try $\omega_k = z^k$. How many poles does that give you?
      - When the two roots of a quadratic are a complex pair, their product is the square of their size.
    solution: |
      Try $\omega_k = z^k$ and divide by $z^{k-1}$. There's a sample more to remember, so there are two poles:

      $$z^2 - z + bKT = 0$$

      For $bKT > \tfrac14$ they're a complex pair. The product of the roots is the last coefficient, and for a complex pair that's $|z|^2$, so $|z| = \sqrt{bKT}$, and the pair crosses the circle when $bKT = 1$. (Below $\tfrac14$ both roots are real and lie between 0 and 1, so there's no trouble there.)

      $$K = \frac{1}{bT} = \frac{ {{fs}} }{ {{b}} } \approx {{K2:3}}$$

      One tick of delay has halved the gain we can use. The phase margin tells nearly the same story: crossover at $bK$, a delay of $1.5\,T$, and $90^\circ$ to spend give $bKT = \pi/3 \approx 1.05$.
```

## Choosing a loop rate

So how fast should the loop run? Two rules set the floor.

The first is the bandwidth rule: sample at least 10 to 20 times the closed-loop bandwidth, in hertz, so that the staircase looks smooth to the plant. The second is the phase rule: the delay $T/2 + T_c$ shouldn't use up more than a small part of the phase margin at crossover, say 5 to 15°.

Let's try both on the test rocket. The loop in the interactive figure is its pitch loop as we'll design it in [the TVC lesson](lesson:tvc-control), and it crosses over at about $9\,\text{rad/s}$. In hertz that's $9/2\pi$, or $1.4\,\text{Hz}$, so the bandwidth rule asks for about 15 to 30 Hz. Now the phase rule, at 100 Hz with a full sample of computation delay. The sample period is 10 ms, the delay is $1.5\,T = 15\,\text{ms}$, and the loop loses $9 \times 0.015 = 0.135\,\text{rad}$, about $8^\circ$. That's inside the budget, and it's the reason the [TVC loop designer](lesson:tvc-control) starts with 15 ms of delay.

The phase rule also settles the puzzle from the start. Before any sampling this loop has a phase margin of about 62°, all of it from the lead of its PD controller (the TVC lesson works it out). In [the frequency-domain lesson](lesson:frequency-domain) we turned a phase margin into the most delay a loop can take, its delay margin:

$$T_{d,\max} = \frac{\text{PM (rad)}}{\omega_c}$$

:::think
Suppose the hold is the only delay. At what sample rate has it eaten the whole phase margin? Write the margin as PM, in radians.

```formula
lhs: f_s
answer: wc / (2 * PM)
vars: [wc, PM]
symbols: {wc: \omega_c, PM: "\\text{PM}"}
catch:
  - answer: 2 * PM / wc
    say: That's the sample period. The rate is one over it.
  - answer: wc / PM
    say: That would be right if the hold were late by a whole sample.
```

---

The hold is late by half a sample, and the loop can take a delay of $\text{PM}/\omega_c$ before it goes, so at the edge

$$\frac{T}{2} = \frac{\text{PM}}{\omega_c} \qquad\Longrightarrow\qquad f_s = \frac{1}{T} = \frac{\omega_c}{2\,\text{PM}}$$
:::

In radians 62° is 1.08, so for our loop that's $9/(2 \times 1.08) \approx 4.2\,\text{Hz}$. With a full sample of computing on top, the delay is $1.5\,T$, three times as much, and the edge moves up to three times the rate, about 12.5 Hz. The exact calculation behind the interactive figure puts the edges a little lower, at about 4.1 and 12.4 Hz. So the loop falls over at 4 Hz and at 12 Hz because that's where sampling has eaten the whole phase margin, and making the computer a sample late triples the rate you need, because it triples the delay.

:::rule[Loop rates in practice]
Microcontrollers are cheap and fast, so attitude loops on small vehicles run at 100 to 1,000 Hz, far above the minimum, and the sensors are read faster still and filtered down. What limits the rate is usually the actuator, the sensor's own filtering and the data bus, not the arithmetic. Measure the end-to-end latency, from the sensor taking its sample to the actuator moving, on the real hardware. It's almost always longer than the code suggests.
:::

```problem
id: rate-from-phase-budget
level: 3
params:
  wc: {range: [4, 25], step: 1}
  phi: {range: [5, 15], step: 1}
derived:
  phirad: rad(phi)
  T: phirad / (1.5 * wc)
  fs: 1 / T
  fc: wc / (2 * pi)
prompts:
  - |
    A loop crosses over at ${{wc}}\,\text{rad/s}$. The flight software computes each command during one sample and applies it at the start of the next, and the hold adds a further half sample. If sampling may cost at most ${{phi}}^\circ$ of phase margin, what is the minimum loop rate?
  - |
    You can give up ${{phi}}^\circ$ of phase at the crossover frequency $\omega_c = {{wc}}\,\text{rad/s}$ to sampling. Each command is applied one sample after its measurement, through a zero-order hold. Find the lowest acceptable sample rate.
answer: fs
unit: Hz
hints:
  - The total effective delay is one sample of computation plus half a sample of hold, $1.5\,T$.
  - Set $\omega_c \times 1.5\,T$ equal to the budget in radians.
solution: |
  The budget in radians is ${{phi}}^\circ = {{phirad:4}}\,\text{rad}$. The effective delay is a sample of computing plus half a sample of hold, $1.5\,T$, and at crossover it costs $\omega_c$ times that, so

  $$\omega_c \times 1.5\,T = {{phirad:4}} \quad\Longrightarrow\quad T = \frac{ {{phirad:4}} }{1.5 \times {{wc}}} \approx {{T:3}}\,\text{s}$$

  $$f_s = \frac{1}{T} = \frac{1.5 \times {{wc}}}{ {{phirad:4}} } \approx {{fs:3}}\,\text{Hz}$$

  The crossover is at only ${{wc}}/(2\pi) = {{fc:2}}\,\text{Hz}$, and 10 to 20 times that is less than this rate, so here it's the phase rule, not the bandwidth rule, that decides.
```

```problem
id: late-by-how-many-ticks
level: 3
params:
  pm0: {range: [58, 70], step: 1}
  wc: {range: [9, 14], step: 1}
  fs: {choice: [50, 100]}
  tf: {range: [3, 8], step: 1}
  n: {choice: [0, 1, 2, 3]}
  eps: {choice: [-0.4, -0.2, 0, 0.3]}
derived:
  Tms: 1000 / fs
  known: Tms / 2 + tf + 1
  knowndeg: deg(wc * known / 1000)
  pmm: round(pm0 - deg(wc * (known + n * Tms) / 1000) + eps, 1)
  expect: pm0 - knowndeg
  lost: pm0 - pmm
  tot: 1000 * rad(lost) / wc
  extra: tot - known
  ticks: extra / Tms
require: pmm > 12
prompt: |
  An attitude loop was designed with a phase margin of ${{pm0}}^\circ$ at a crossover of ${{wc}}\,\text{rad/s}$. That counts the actuator, but nothing the avionics add. The flight computer runs at ${{fs}}\,\text{Hz}$. The gyro's filter delays its signal by ${{tf}}\,\text{ms}$, and the software people say that each command goes out $1\,\text{ms}$ after the gyro is read, in the same tick.

  Then the loop is measured on the real vehicle, by feeding in sine waves. The crossover is where it should be, and the phase margin is ${{pmm:.1f}}^\circ$.

  By how many whole ticks are the commands later than the software people say? Answer 0 if they're right.
answer: n
unit: ticks
abs: 0.3
hints:
  - How much delay does the missing phase margin amount to, in milliseconds?
  - Take away every delay you know about. The hold is one of them.
solution: |
  The crossover hasn't moved, so what's missing is phase, and phase that goes missing at a fixed crossover is delay. The loop has lost ${{pm0}} - {{pmm:.1f}} = {{lost:.1f}}^\circ$, and $\omega_c T_d$ radians of lag ([frequency-domain design](lesson:frequency-domain)) means

  $$T_d = \frac{ {{lost:.1f}} \times \pi/180 }{ {{wc}} } \approx {{tot:.1f}}\,\text{ms}$$

  Now the delays we know about. The filter takes ${{tf}}\,\text{ms}$ and the computing $1\,\text{ms}$. The hold, which nobody mentioned, takes half a tick, ${{Tms}}/2\,\text{ms}$. That's ${{known}}\,\text{ms}$, and it leaves ${{extra:.1f}}\,\text{ms}$ to explain. A tick is ${{Tms}}\,\text{ms}$, so the commands are ${{n}}$ whole ticks late, to within the accuracy of the measurement.

  When it isn't zero, look for places where a value waits for the next tick to be picked up: a sensor task that runs after the control task, or a bus message queued for the next frame. Each one costs a tick, and none of them shows in the control code.
```

```problem
id: twenty-hertz-is-plenty
type: self
level: 3
prompt: |
  The loop of this lesson crosses over at $9\,\text{rad/s}$ with $62^\circ$ of phase margin before sampling, and each command is worked out during one tick and applied at the next.

  A colleague wants to free some processor time for logging, and writes: "The bandwidth is only $1.4\,\text{Hz}$, and the rule is 10 to 20 times the bandwidth. So let's run the loop at $20\,\text{Hz}$ instead of 100. It'll be fine."

  Write the reply you'd send. Say what $20\,\text{Hz}$ would do to this loop, with a number, and name the lowest rate you'd accept and the reason for it.
rubric:
  - "At 20 Hz the delay is 1.5 × 50 ms = 75 ms, which costs about 39° at 9 rad/s and leaves a margin of about 23°"
  - It would still be stable, but far under the usual 45°, so it would ring, and the actuator's lag still has to come off
  - Names a lowest rate that follows from a stated phase budget, for example about 50 Hz for 15° (or about 45 Hz to stay at 45° with nothing else in the loop)
  - (Bonus) Suggests another way to free the time, such as logging in a slower task or applying the command within the tick
solution: |
  The bandwidth rule is satisfied, since 20 is about 14 times 1.4, and it still isn't enough, because the rule knows nothing about our tick of computing. At $20\,\text{Hz}$ the sample period is $50\,\text{ms}$ and the commands are late by $1.5 \times 50 = 75\,\text{ms}$. At $9\,\text{rad/s}$ that's $9 \times 0.075 = 0.675\,\text{rad}$, or $39^\circ$, and it leaves $23^\circ$ of the $62^\circ$. The loop wouldn't fall over, but it would ring after every gust, and we haven't taken off anything for the actuator yet.

  I'd give sampling at most $15^\circ$, which is $0.262\,\text{rad}$. Then $1.5\,T = 0.262/9 = 0.029\,\text{s}$, so $T$ is about $19\,\text{ms}$, and I wouldn't go below about $50\,\text{Hz}$.

  If the trouble is logging, I'd leave the attitude loop at $100\,\text{Hz}$, where it loses $8^\circ$, and move the logging to a task of its own that runs in whatever time is left over.
```

:::recap
- A zero-order hold turns commands into a staircase that lags by half a sample. Adding the computation time gives the total delay, often $1.5\,T$.
- Sampling costs a phase of $\omega_c(T/2 + T_c)$ at crossover, which has to be budgeted like any other delay.
- Controllers are discretized by substituting for $s$: forward or backward Euler, or Tustin, $s \to \frac{2}{T}\frac{z-1}{z+1}$, which preserves stability.
- A discrete system is stable when every pole has $|z| < 1$; the map $z = e^{sT}$ takes the left half-plane inside the unit circle.
- Sample at 10 to 20 times the closed-loop bandwidth and check the phase budget. Attitude loops on small vehicles run at hundreds of hertz.
:::
