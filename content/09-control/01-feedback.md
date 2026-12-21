---
id: feedback
title: "Feedback: the Core Idea"
summary: How measuring the output, comparing it with the goal and acting on the difference makes a system tolerant of uncertainty, and how delay can make the same loop unstable.
minutes: 37
prereqs:
  - first-order-odes
exercises:
  - first-order-odes
objectives:
  - Tell open-loop control from closed-loop control
  - Draw a block diagram with reference, error, controller, plant and sensor
  - Show how proportional feedback changes a first-order system's speed, steady-state error and sensitivity
  - Explain how delay or too much gain makes negative feedback unstable
terms:
  - feedback-control
  - open-loop-control
  - closed-loop-control
  - block-diagram
  - plant
  - setpoint
  - disturbance
  - error-signal
notes: "Opening: balancing a broom (eyes as the sensor, hand as the actuator), a picture learners readily relate to.
  Worked: proportional control of a first-order plant (thermostat/cruise control) by solving the ODE
  directly (no Laplace yet). Widget: first-order plant with gain and delay sliders. Static block diagram
  figures/feedback-block-diagram.svg (reused in transfer-functions)."
---

You can stand a broom upright on your fingertip. It starts to fall, you see it lean, your hand slides under it, and it stays up. Now try the same thing with a pencil. It doesn't matter how steady your hand is; the pencil falls every time. That's a strange result when you think about it, because a pencil is just a shorter, lighter stick, and you'd expect a small thing to be easier to manage. We'll come back to it at the end of the lesson, when we have what we need to say exactly why the pencil wins.

Whoever balances the broom is running a control loop. Your eyes measure the tilt, your brain compares it with upright, and your hand moves to cancel the difference. A rocket standing on its exhaust is the same problem. The hand is a gimbaled engine, the eyes are gyroscopes, and the broom gets lighter every second, because it's burning its own propellant.

This part of the course builds that loop from the beginning. We'll carry it as far as keeping a small single-engine test rocket standing upright on its engine: a vehicle that takes off and lands vertically, and the example we'll use all through the control lessons. Here we start with what feedback gives us, and with the one thing that turns it against us.

## Open loop and closed loop

There are two ways to make a system do what we want.

The first is to work out the command in advance and apply it without looking at what happens. That's [[open-loop-control|open-loop control]]. A toaster runs for two minutes and pops, whether the bread is pale or black. A launch vehicle's pitch program might say "tilt 2° east at T+12 s" and do just that. It works fine as long as our model of the system is perfect and nothing unexpected pushes on it, and those are two big ifs.

The second is to look. [[closed-loop-control|Closed-loop control]], which is the same thing as [[feedback-control]], measures what actually happened, compares it with what we wanted, and acts on the difference.

On the test rocket the loop is made of four pieces of hardware, and it's worth following a signal around them once. A gyro measures how far the vehicle is tilted. The flight computer compares that tilt with upright and decides on a correction. An actuator swings the engine on its gimbal by the amount the computer asks for, and the tilted thrust turns the vehicle. Now the vehicle has a new tilt, which the gyro measures, and we're back where we started. Each piece takes in one signal and hands on another, so we can draw the whole loop as a chain of boxes joined by arrows, as on the right of the figure.

::figure[The pitch loop of the test rocket as hardware (left) and as a block diagram (right). The diagram keeps only what each piece does to the signal it receives, and the minus sign at the circle subtracts the measured tilt from the requested one.]{src="figures/feedback-hardware-loop.svg" alt="Left: a small rocket standing on its engine. A gyro near the top measures the tilt, a flight computer in the middle compares it with upright and decides a correction, and an actuator at the bottom pushes the gimbaled engine, whose thrust turns the vehicle. Right: the same loop as a block diagram, with the setpoint entering a summing junction, then boxes for the computer, the actuator and the vehicle in a row, a gust entering the vehicle from above, and the gyro on the return path feeding the measured tilt back to be subtracted."}

Strip the hardware away and every control diagram, whatever it's controlling, comes down to the same handful of pieces:

::figure[A feedback loop. Everything inside the loop is driven by the error, the gap between the requested and the measured output.]{src="figures/feedback-block-diagram.svg" alt="A block diagram in one row: the setpoint r enters a summing junction, the controller C turns the error e into a command u, a second junction adds the disturbance d coming in from above, and the plant G turns the result into the output y, which runs back along the bottom through a sensor to the first junction, where it is subtracted."}

- The [[plant]] is the system being controlled: the broom, a car, the rocket's pitch dynamics. We can't change it, only push on it.
- The [[setpoint]] $r$ is the value we want the output $y$ to take (upright; 100 km/h; 0° tilt).
- The [[error-signal]] $e = r - y$ is the mismatch. The minus sign at the summing junction (the circle) is the whole idea: the loop acts *against* the error.
- The controller turns $e$ into a command $u$ for the actuator (the hand, the throttle, the gimbal).
- A [[disturbance]] $d$ is anything that pushes on the plant without being asked to: a gust, a hill, propellant sloshing in a tank.

A drawing like this, with each box turning an input signal into an output signal, is called a [[block-diagram]]. Behind every box there's a differential equation, and the arrows say which signal feeds which.

Is looking really so much better than planning? For a stable system, like the toaster, planning gets you a long way. For an unstable one it gets you nowhere, and the broom shows why.

:::think
A broom on a fingertip is unstable: a small lean grows exponentially, roughly as $e^{at}$. Could you balance it open loop, with your eyes shut and a perfectly rehearsed plan of hand movements?

---

No, not even in principle. Whatever error there is in our knowledge of the starting lean, however small, gets multiplied by $e^{at}$. Say we want to stay within a few degrees for ten seconds, and take $a \approx 3.5\,\text{s}^{-1}$, which is about right for a broom (we'll work it out at the end of the lesson). Then $at = 35$, and we'd need to know the initial lean to about one part in $e^{35} \approx 10^{15}$. No plan made in advance can keep up with an error that grows by itself.

Feedback doesn't need to know the past. It measures the lean as it is *now* and corrects that. So for an unstable plant, whether a broom, a pencil or a rocket, planning can't do the job at all, and feedback is the only thing that works.
:::

## What proportional feedback buys

Let's take the simplest plant that has any dynamics at all, a first-order system:

$$\tau\,\dot y + y = K u + d$$

Picture a car. Here $y$ is the speed and $u$ is the throttle setting. $K$ is the speed that each percent of throttle eventually gives you, $\tau$ says how sluggish the car is, and $d$ is the change in speed that a hill or a headwind would make once things had settled (negative, since both slow the car down). (The block diagram in the last section adds $d$ to the command, as if it were extra throttle. Here it's counted in km/h, so it has already been through the gain $K$.) We met this equation, and its [[time-constant]] $\tau$, in [the lesson on first-order differential equations](lesson:first-order-odes). There we saw that $y$ creeps toward its final value with an exponential, closing about two thirds of whatever gap is left every $\tau$ seconds. Hold the throttle and the hill steady, and the final value is wherever $y$ stops changing: set $\dot y = 0$ and it's $y = Ku + d$.

Now the controller. The simplest one we could build pushes in proportion to the error,

$$u = K_p\,e = K_p\,(r - y)$$

and the constant $K_p$ is called the proportional gain. If the car is 5 km/h too slow, it opens the throttle five times as far as it would for 1 km/h.

What should we expect when we close the loop? The controller pulls $y$ back toward $r$, and it pulls harder the farther $y$ strays, which is how a spring behaves. So I'd guess the car settles faster than it would on its own. Let's see whether the algebra agrees, and what else it tells us.

:::think
Substitute the controller into the plant and collect the terms in $y$ on the left. Then divide through so that the coefficient of $y$ is 1, which puts the equation back in the standard first-order form. What's the new time constant? Where does $y$ settle for constant $r$ and $d$?

---

Putting $u = K_p(r - y)$ into the plant gives a term $-KK_p\,y$ on the right. Move it to the left, where it adds to the $y$ already there:

$$\tau\dot y + y = K K_p (r - y) + d \;\;\Longrightarrow\;\; \tau\dot y + (1 + K K_p)\,y = K K_p\, r + d$$

Now divide everything by $1 + KK_p$:

$$\frac{\tau}{1 + KK_p}\,\dot y + y = \frac{KK_p}{1 + KK_p}\,r + \frac{1}{1 + KK_p}\,d$$

So the closed loop is still a first-order system. Whatever multiplies $\dot y$ is its time constant, here $\tau/(1 + KK_p)$, smaller than $\tau$ as we guessed. And once $y$ stops changing, $\dot y = 0$ and $y$ equals the right-hand side, which is where it comes to rest.
:::

The product $KK_p$ turns up everywhere in that result, and it has a meaning of its own. Follow a signal once around the loop. The controller multiplies it by $K_p$, the plant multiplies it by $K$ once it has settled, and the sensor, which we're taking to be perfect, hands it back unchanged. So, apart from the minus sign at the junction, $KK_p$ is everything a signal meets in one trip around, and it's called the loop gain. We'll write it $L_0$, and the zero is there to remind us that it's the gain for signals that have settled. In that notation the factor $1 + L_0$ shows up again and again, and each time it's working in our favor:

:::key[Proportional feedback on a first-order plant]
$$\tau_{\text{cl}} = \frac{\tau}{1 + L_0}, \qquad y_\infty = \frac{L_0}{1 + L_0}\,r + \frac{1}{1 + L_0}\,d, \qquad L_0 = KK_p$$

The closed loop is $1 + L_0$ times faster than the plant, and disturbances are reduced by the factor $1 + L_0$.
:::

Does that behave as it should? Turn the controller off, $K_p = 0$, and we get the plant back: time constant $\tau$, and the disturbance felt in full. Turn the gain up, so that $L_0$ grows, and the coefficient of $r$ heads for 1 while that of $d$ heads for 0. The output follows what we asked for and ignores the push.

```problem
id: closed-loop-time-constant
level: 1
quick: true
params:
  tau: {range: [5, 60], step: 5}
  K: {choice: [0.5, 1, 1.5, 2, 3]}
  Kp: {range: [1, 10], step: 0.5}
derived:
  L0: K * Kp
  tcl: tau / (1 + L0)
  speedup: 1 + L0
prompts:
  - |
    A plant obeys $\tau\dot y + y = Ku$ with $\tau = {{tau}}\,\text{s}$ and $K = {{K}}$. We put it under proportional feedback $u = K_p(r - y)$ with $K_p = {{Kp}}$. What is the closed-loop time constant?
  - |
    A first-order plant has a time constant of ${{tau}}\,\text{s}$ and a steady-state gain of ${{K}}$. A proportional controller with gain ${{Kp}}$ closes the loop around it. What is the time constant of the closed loop?
answer: tcl
unit: s
hint: The loop gain is $L_0 = KK_p$, and closing the loop divides the time constant by $1 + L_0$.
solution: |
  First the loop gain, the plant's steady-state gain times the controller's, $L_0 = KK_p = {{K}} \times {{Kp}} = {{L0}}$. Closing the loop divides the plant's time constant by $1 + L_0$:

  $$\tau_{\text{cl}} = \frac{\tau}{1 + L_0} = \frac{ {{tau}} }{1 + {{L0}} } = {{tcl:3}}\,\text{s}$$

  So the closed loop is ${{speedup}}$ times faster than the plant on its own.
```

```problem
id: closed-loop-tau-symbolic
type: expression
level: 1
vars: {tau: [1, 60], K: [0.2, 5], Kp: [0.1, 20]}
prompt: |
  A plant $\tau\dot y + y = Ku$ is controlled by $u = K_p(r - y)$. Write the closed-loop time constant in terms of `tau`, `K` and `Kp`.
answer: tau / (1 + K * Kp)
answerTex: \frac{\tau}{1 + KK_p}
solution: |
  Substituting the controller and moving the $y$ term to the left gives $\tau\dot y + (1 + KK_p)\,y = KK_p\,r$. Dividing through by $1 + KK_p$ puts it in standard form, and whatever multiplies $\dot y$ is the time constant:

  $$\tau_{\text{cl}} = \frac{\tau}{1 + KK_p}$$
```

## Insensitive to the plant, at a price

There's a third benefit hiding in the steady state,

$$y_\infty = \frac{L_0}{1 + L_0}\,r + \frac{1}{1 + L_0}\,d$$

and for a rocket it may be the most important. Suppose we've got the plant gain $K$ wrong by some small fraction $\delta K/K$. Open loop, the output is $K$ times the command, so it's wrong by the same fraction. Closed loop, with no disturbance, the output is $r$ times

$$f = \frac{L_0}{1 + L_0}$$

and since $L_0 = KK_p$, an error of $\delta K/K$ in $K$ is the same fractional error in $L_0$: $\delta L_0/L_0 = \delta K/K$. How much does $f$ move? It's easiest to differentiate if we write it as $f = 1 - 1/(1+L_0)$, and then the derivative is $df/dL_0 = 1/(1+L_0)^2$, so $\delta f = \delta L_0/(1+L_0)^2$. We want the fractional change, so divide by $f$, which means multiplying by $(1+L_0)/L_0$:

$$\frac{\delta f}{f} = \frac{1}{(1+L_0)^2}\cdot\frac{1+L_0}{L_0}\,\delta L_0 = \frac{1}{1+L_0}\,\frac{\delta K}{K}$$

The same factor again. A loop gain of 9 turns a 10% error in the plant into about a 1% error in the output. So feedback makes the result insensitive to the plant itself, and that's exactly what a vehicle whose mass keeps changing needs. As the test rocket burns propellant its moment of inertia falls, and the same gimbal angle produces more and more angular acceleration. A loop with high gain hardly notices.

Now the cost, which is in the same formula. Set $d = 0$ and look at $y_\infty = r\,L_0/(1+L_0)$. That's always less than $r$, if only a little when $L_0$ is large. With proportional control alone the output never quite gets there; it stops short by

$$r - \frac{L_0}{1+L_0}\,r = \frac{r}{1+L_0}$$

and you can see why it has to. The controller only pushes when there's an error, so if the error ever reached zero the push would vanish and the output would sag back. Some error has to stay behind to keep the controller pushing. Getting rid of it is the job of integral action, in [PID control](lesson:pid-control). There's a second cost too. The very first command after a step in $r$, before $y$ has moved, is $K_p r$, and with a large gain that may ask more of the actuator than it can give.

:::example[Cruise control on a hill]
A car's speed obeys $\tau\dot y + y = Ku + d$ with $\tau = 30\,\text{s}$ and $K = 2\,\text{km/h}$ per percent throttle. At a fixed throttle, a long hill would make it settle $20\,\text{km/h}$ slower. A cruise controller uses $u = K_p e$ with $K_p = 4\,\%$ per km/h. How much speed does the hill now cost, and how quickly does the car respond?

---

Start with the loop gain, since everything goes through it: $L_0 = KK_p = 2 \times 4 = 8$. It's a pure number (km/h per percent times percent per km/h leaves no units), as it has to be if we're going to add it to 1. So $1 + L_0 = 9$, and we should expect both answers to differ from the open-loop ones by a factor of 9.

The disturbance term is divided by $1 + L_0$, so on the hill the car loses $20/9 \approx 2.2\,\text{km/h}$ instead of 20.

The closed-loop time constant is $\tau/(1 + L_0) = 30/9 \approx 3.3\,\text{s}$, nine times shorter than the car's own.

And here's the price, which shows up on the flat. Ask for $r = 100\,\text{km/h}$ and the car settles at $\tfrac{8}{9} \times 100 \approx 89\,\text{km/h}$. A real cruise control fixes that by adding the throttle it expects to need anyway, along with integral action. But the 2.2 km/h on the hill, instead of 20, is feedback on its own, with nothing added.
:::

```problem
id: gain-for-disturbance
level: 2
params:
  D: {range: [10, 30], step: 2}
  X: {choice: [1, 1.5, 2]}
  K: {choice: [1.5, 2, 2.5]}
derived:
  L0: D / X - 1
  Kp: L0 / K
prompt: |
  Open loop, a headwind makes a car settle ${{D}}\,\text{km/h}$ below the speed it's meant to hold. A proportional cruise controller is to keep the loss down to ${{X}}\,\text{km/h}$. The car gives $K = {{K}}\,\text{km/h}$ per percent of throttle. What gain $K_p$ (percent throttle per km/h of error) do we need?
answer: Kp
unit: "%/(km/h)"
hints:
  - Feedback divides the effect of a disturbance by $1 + L_0$. Which $L_0$ brings ${{D}}$ down to ${{X}}$?
  - Then $K_p = L_0 / K$.
solution: |
  With feedback the steady-state loss is $D/(1 + L_0)$, and we want that to be ${{X}}$. So

  $$1 + L_0 = \frac{ {{D}} }{ {{X}} } \qquad\Longrightarrow\qquad L_0 = {{L0}}$$

  The loop gain is $KK_p$, so dividing by the car's gain gives the controller's:

  $$K_p = \frac{L_0}{K} = \frac{ {{L0}} }{ {{K}} } = {{Kp:3}}\,\%\text{ per km/h}$$
```

```problem
id: plant-gain-insensitivity
level: 2
params:
  L0: {range: [4, 20], step: 1}
  p: {range: [10, 40], step: 5}
derived:
  y0: L0 / (1 + L0)
  L1: L0 * (1 - p / 100)
  y1: L1 / (1 + L1)
  drop: 100 * (1 - y1 / y0)
  approx: p / (1 + L0)
  den0: 1 + L0
  den1: 1 + L1
prompt: |
  A proportional loop around a first-order plant has loop gain $L_0 = {{L0}}$. Then the plant loses ${{p}}\%$ of its gain $K$ (an engine running weak, say), and the controller is left as it was. By what percentage does the steady-state output for a fixed setpoint fall? Give the exact figure, not the small-change estimate.
answer: drop
unit: "%"
hints:
  - The steady-state output is $\frac{L_0}{1+L_0}\,r$. Work it out before and after, using the new loop gain $L_0(1 - p/100)$.
solution: |
  Before the change, $y/r = {{L0}}/(1 + {{L0}}) = {{y0:4}}$.

  After it, the loop gain is ${{L0}} \times (1 - {{p}}/100) = {{L1}}$, so $y/r = {{L1}}/(1 + {{L1}}) = {{y1:4}}$.

  The fall, as a fraction of where it was:

  $$\text{fall} = 1 - \frac{ {{L1}} / {{den1}} }{ {{L0}} / {{den0}} } = {{drop:3}}\,\%$$

  Open loop the output would have fallen by the full ${{p}}\%$. The small-change rule, ${{p}}\%/(1 + L_0) \approx {{approx:2}}\%$, is about the right size but comes out low, because a change of ${{p}}\%$ isn't small.
```

## When feedback fails: delay

So far it all looks too good. Without delay, the first-order loop above is stable for any positive gain at all. It has a single exponential, which dies away at the rate $(1+L_0)/\tau$, one over the closed-loop time constant, and more gain only makes it die faster. So why don't we just use an enormous gain? Partly because actuators saturate and sensors are noisy, and a huge gain asks for the impossible and amplifies the noise. But the main reason is that every real loop has delay. The sensor takes time to measure, the computer takes time to compute, and the actuator takes time to move.

Imagine balancing the broom while watching it on a video call with half a second of lag. You see it lean left and push left, but by the time your push arrives it has fallen further, or swung back to the right, and your correction is the right one for a moment that's already gone. Now suppose the error is oscillating, and the correction arrives half a period late. Then it pushes *with* the error instead of against it, and negative feedback has turned into positive feedback.

You can watch this happen in the figure below. First raise the loop gain with no delay at all, and then add some delay and raise the gain again.

::widget{name="feedback-loop-delay"}

What you see is gain and delay working together. A higher gain makes the loop react faster, so its natural period of oscillation gets shorter, so any fixed delay becomes a bigger fraction of that period. That means each delay allows only a certain largest gain, and we can work out what it is.

:::think
The cleanest case is a plant that integrates its input, $\dot y = u$, controlled with gain $K$ through a delay $T_d$. Put the setpoint at zero, so that the error is just $-y$, and remember that the controller only has the $y$ it measured $T_d$ ago:

$$\dot y(t) = -K\,y(t - T_d)$$

This $K$ is the gain of the whole loop, not the car's $K$ from before. It turns a value of $y$ into a rate of change of $y$, so its units are $\text{s}^{-1}$. Try $y = e^{st}$, as for any linear differential equation. At the edge of stability the solution neither grows nor decays, so $s = j\omega$, purely imaginary. Find the $K$ at which that happens.

---

Substituting $y = e^{st}$ gives $s\,e^{st} = -K e^{s(t-T_d)}$. Divide both sides by $e^{st}$, which is never zero, and we're left with $s = -K e^{-sT_d}$. Now put in $s = j\omega$ and use [[eulers-formula|Euler's formula]], $e^{-j\theta} = \cos\theta - j\sin\theta$:

$$j\omega = -K(\cos\omega T_d - j\sin\omega T_d)$$

Both sides have to agree in their real parts and in their imaginary parts separately. The left side has no real part, so $0 = -K\cos\omega T_d$, which first happens at $\omega T_d = \pi/2$. The imaginary parts give $\omega = K\sin\omega T_d$, and with $\omega T_d = \pi/2$ the sine is 1, so $\omega = K$. Put the two together:

$$K_{\max} = \frac{\pi}{2T_d}, \qquad \text{oscillating with period } \frac{2\pi}{\omega} = 4T_d.$$
:::

The algebra gets there, but I'd rather you could see why. So let's do it again by following a signal around the loop. We're looking for the gain at which the loop just keeps an oscillation going, neither growing nor dying, so suppose a sinusoid at some frequency $\omega$ is already going around, and see what happens to it on one trip.

The controller multiplies it by $-K$, which turns it upside down. The delay holds it back by $T_d$, which is $\omega T_d$ radians of a cycle. Then the integrator adds it up, and the running total of a sinusoid lags it by a quarter-cycle and is $1/\omega$ times its size (the integral of $\cos\omega t$ is $\sin\omega t/\omega$). Now count the lags. If they add up to half a cycle,

$$\frac{\pi}{2} + \omega T_d = \pi$$

they undo the inversion, and the signal comes back in step with itself. That gives $\omega T_d = \pi/2$. If it also comes back the same size, $K/\omega = 1$, it will go around forever. Putting the two together,

$$K_{\max} = \frac{\pi}{2T_d}$$

So the integrator contributes a quarter-period of lag on its own (it lags a sine by 90°), the delay at this frequency contributes the other quarter, and half a period late the correction has changed sign. The form makes sense, too. A longer delay allows a smaller gain, in inverse proportion, and a loop with no delay at all could take any gain. To put a number on it, a delay of 50 ms allows $K$ up to $\pi/(2 \times 0.05\,\text{s})$, about $31\,\text{s}^{-1}$.

:::rule[Delay limits the speed of a loop]
A loop can't usefully be faster than its delay allows. For $\dot y = -Ky(t - T_d)$ the hard limit is $KT_d = \pi/2$, and the loop already rings badly well before it. Designers stay a factor of two or three below the limit. [Frequency-domain design](lesson:frequency-domain) turns this into a precise margin, and [digital control](lesson:digital-control) counts the milliseconds a flight computer adds.
:::

```problem
id: integrator-delay-limit
level: 2
params:
  Tms: {range: [20, 120], step: 10}
derived:
  Td: Tms / 1000
  Kmax: pi / (2 * Td)
  P: 4 * Tms
prompt: |
  A rocket's roll angle is held by a fast inner loop that delivers whatever roll rate it's asked for, so the roll angle obeys $\dot\phi(t) = -K\,\phi(t - T_d)$: the commanded rate is $K$ times the measured error, and the measurement reaches the controller ${{Tms}}\,\text{ms}$ late. What is the largest $K$ for which the loop is stable?
answer: Kmax
unit: 1/s
hints:
  - At the stability boundary the solution is $e^{j\omega t}$. The real and imaginary parts of $j\omega = -Ke^{-j\omega T_d}$ give $\omega T_d = \pi/2$ and $\omega = K$.
solution: |
  This is the integrator with a delay, so at the boundary $\omega T_d = \pi/2$ and $\omega = K$. That gives

  $$K_{\max} = \frac{\pi}{2T_d} = \frac{\pi}{2 \times {{Td}} } = {{Kmax:3}}\,\text{s}^{-1}$$

  At that gain the roll angle would oscillate with a period of $4T_d = {{P}}\,\text{ms}$. A sensible design would use a gain two or three times smaller.
```

```problem
id: why-not-infinite-gain
type: self
level: 2
prompts:
  - |
    Raising the gain of a proportional loop makes it faster, cuts the effect of disturbances and makes it less sensitive to the plant. In three or four sentences, explain why designers don't simply use a very large gain.
  - |
    A colleague proposes to make the broom-balancing loop "perfect" by reacting a hundred times harder to every measured lean. Explain what will go wrong.
rubric:
  - Every real loop has delay (sensing, computing, actuating), so corrections are based on old information
  - Higher gain makes the loop faster, so a fixed delay becomes a larger fraction of its oscillation period; past a limit the correction arrives in phase with the error and the loop goes unstable
  - Actuators saturate and sensor noise is amplified by the gain
solution: |
  Every real loop has some delay, so each correction responds to where the system *was*, not where it is. A faster loop (higher gain) oscillates with a shorter period, so a fixed delay becomes a bigger fraction of that period. Once the correction arrives about half a period late it pushes with the error instead of against it, and the oscillation grows. In the simplest case, $\dot y = -Ky(t-T_d)$, that happens at $KT_d = \pi/2$. Quite apart from that, a large gain asks the actuator for more than it can deliver, and it multiplies the sensor noise and passes it straight to the actuator.
```

## Why the pencil wins

Now we can settle the pencil. Treat the broom or the pencil as a uniform rod of length $L$ and mass $m$, pivoting on its bottom end and tilted by an angle $\theta$ from upright. (I'm ignoring the bristles. A broom balanced bristles up carries more of its weight near the top, and a top-heavy stick tips a little more slowly than a uniform one, so the real broom is, if anything, easier than our rod.) Its weight acts at the middle, half a length up, so gravity gives it a torque $mg\,(L/2)\sin\theta$ that tips it further over. Its moment of inertia about the end is $mL^2/3$ ([rotational dynamics](lesson:rotational-dynamics)). Torque divided by moment of inertia is angular acceleration:

$$\ddot\theta = \frac{mg\,(L/2)\sin\theta}{mL^2/3} = \frac{3g}{2L}\sin\theta \approx \frac{3g}{2L}\,\theta$$

where the last step is the small-angle approximation, $\sin\theta \approx \theta$. Look at the mass: it cancels. A heavy rod and a light one of the same length fall alike, and only the length is left to set the pace.

An equation that says the second derivative is a positive constant times the thing itself has a growing exponential for a solution. Try $\theta = e^{at}$. Differentiating twice brings down $a^2$, so the equation becomes $a^2 e^{at} = (3g/2L)\,e^{at}$, and it holds if $a^2 = 3g/2L$. Two exponents do that, one positive and one negative. The negative one gives a lean that dies away by itself and soon stops mattering, so the lean grows as $e^{at}$ with the positive one,

$$a = \sqrt{\frac{3g}{2L}}$$

and it doubles every $\ln 2 / a$, since that's when $e^{at}$ reaches 2. Put in the two lengths and compare them with how quickly a person can react:

| | Length | $a$ | Lean doubles in |
|---|:--:|:--:|:--:|
| Broom | 1.2 m | about $3.5\,\text{s}^{-1}$ | about 0.2 s |
| Pencil | 15 cm | about $9.9\,\text{s}^{-1}$ | about 0.07 s |

The delay of your eye and hand together is very roughly 0.1 to 0.2 s. The broom falls slowly enough for your hand to keep up. The pencil's lean has doubled before your first correction even arrives, and by the time the next one comes it has doubled again. So what the pencil beats is your reaction time, which is the delay in your loop, and steadiness has nothing to do with it. That's the rule from the last section, seen from the other side: the faster the plant runs away, the less delay a loop can afford. The figure draws the two to scale beside their doubling times.

::figure[A broom and a pencil to the same scale, with the time each takes to double an uncorrected lean. The pencil's lean doubles before the eye and hand have finished reacting; the broom's takes as long as the slowest reaction.]{src="figures/feedback-broom-pencil.svg" alt="A 1.2 meter broom and a 15 centimeter pencil drawn to the same scale, each balanced on a fingertip. On the right, bars drawn to a common time scale show how long an uncorrected lean takes to double: about 0.20 seconds for the broom and 0.07 seconds for the pencil. A shaded band marks the eye-to-hand delay of roughly 0.1 to 0.2 seconds. The pencil's bar ends before the band begins; the broom's bar reaches the end of it."}

```problem
id: rod-doubling-time
level: 2
params:
  L: {range: [0.15, 1.8], step: 0.05}
derived:
  a: sqrt(3 * 9.81 / (2 * L))
  t2: 1000 * ln(2) / a
  t2s: ln(2) / a
prompt: |
  A uniform rod ${{L}}\,\text{m}$ long is balanced on a fingertip. For small tilts it obeys $\ddot\theta = \dfrac{3g}{2L}\,\theta$. How long, in milliseconds, does an uncorrected lean take to double? (Take $g = 9.81\,\text{m/s}^2$.)
answer: t2
unit: ms
hints:
  - Try $\theta = e^{at}$. The growing solution has $a = \sqrt{3g/2L}$.
  - Anything growing as $e^{at}$ doubles in $\ln 2 / a$.
solution: |
  Substituting $\theta = e^{at}$ gives $a^2 = 3g/2L$, and the growing solution takes the positive root:

  $$a = \sqrt{\frac{3 \times 9.81}{2 \times {{L}} }} = {{a:4}}\,\text{s}^{-1}$$

  The lean doubles when $e^{at} = 2$, that is every

  $$\frac{\ln 2}{a} = \frac{0.6931}{ {{a:4}}\,\text{s}^{-1} } = {{t2s:3}}\,\text{s} = {{t2:3}}\,\text{ms}$$

  Compare that with a human eye-to-hand delay of roughly 100 to 200 ms: a rod whose lean doubles much faster than that can't be balanced by hand. Shorter rods are harder, because $a \propto 1/\sqrt{L}$.
```

:::recap
- Open-loop control applies a command worked out in advance; closed-loop (feedback) control acts on the error $e = r - y$ between setpoint and measurement. For an unstable plant only feedback can work.
- A block diagram shows the loop as boxes (controller, plant, sensor) joined by signals ($r$, $e$, $u$, $d$, $y$).
- Proportional feedback on $\tau\dot y + y = Ku + d$ gives the time constant $\tau/(1+L_0)$ and divides disturbances and errors in the plant gain by $1 + L_0$, where $L_0 = KK_p$ is the loop gain. It leaves a steady-state error $r/(1+L_0)$.
- Delay turns negative feedback into positive feedback when corrections arrive half a period late. For $\dot y = -Ky(t-T_d)$, with $K$ now the gain of the whole loop, the limit is $KT_d = \pi/2$.
- The faster the plant runs away (the pencil), the less delay a loop can afford.
:::
