---
id: numerical-integration
title: Numerical Integration and How Simulators Work
summary: How the Euler, Runge–Kutta and symplectic methods turn a differential equation into a trajectory one small step at a time, why the way the step is taken matters so much, and how to choose among them.
minutes: 100
prereqs:
  - state-space
  - gravitation
exercises:
  - second-order-odes
  - gravitation
objectives:
  - Write forward Euler and explain where its error comes from
  - Explain what "fourth order" means, use a method's order to judge how far off a run is, and say why RK4 is the usual choice in engineering
  - Choose a time step from the fastest dynamics in the system, and test it by halving
  - Explain energy drift, and why long orbit simulations use symplectic or adaptive methods
practice:
  - half-a-step-behind
  - how-far-off
  - flipping-gimbal
  - bending-mode-in-euler
  - which-modes-stay
  - month-in-orbit
  - choose-an-integrator
terms:
  - euler-method
  - runge-kutta
  - time-step
  - truncation-error
  - symplectic-integrator
  - numerical-stability
  - order-of-accuracy
  - stiff-system
notes: "Widget: integrate an orbit with Euler vs RK4 vs leapfrog at adjustable dt, plotting trajectory and
  energy error (Euler spirals out): integrator-orbit-drift. Show pseudo-code, not a specific language. This
  underlies every lab in the course. The ISS numbers in the hook (10 s step: Euler ~900 km high after one orbit,
  RK4 < 2 cm) and the convergence table were computed directly; the time-step symbol is Δt throughout (h is
  altitude/angular momentum elsewhere). Added terms order-of-accuracy and stiff-system."
---

Hardly any real flight can be solved on paper. A rocket climbing through thinning air, getting lighter every second while its thrust changes, has no neat closed-form answer, and neither do three bodies pulling on one another, or a lander running its control loop. For all of these the only way to get the trajectory is to compute it. We start from where things are now, work out how fast they're changing, move forward a little, and then do it again, many thousands of times.

You'd think that with small enough steps it hardly matters how each step is taken. It matters enormously. Simulate the space station in its 400 km orbit with the most obvious method and a 10-second step, and by the end of a single orbit the station is more than 900 km too high. Change the rule for taking the step, only a little, keep the same 10 seconds, and it's out by less than two centimeters. Every simulator and every lab in this course depends on that difference, so I want to show you where it comes from.

## Forward Euler

In [state space](lesson:state-space) we put every system into one form,

$$\dot{\mathbf{x}} = f(t, \mathbf{x})$$

a function that takes the time and the state and hands back how fast each part of the state is changing. We know the state now. We'd like it a short [[time-step]] $\Delta t$ later.

The simplest thing you could do comes straight out of the definition of a derivative. Over a short enough interval the rate of change doesn't change much, so let's pretend it doesn't change at all: take the rate we have now, multiply it by the length of the step, and add that to the state.

$$\mathbf{x}(t + \Delta t) \approx \mathbf{x}(t) + \Delta t\, f\big(t, \mathbf{x}(t)\big)$$

That's the [[euler-method]], and as pseudo-code the whole simulator is five lines:

```text
x = initial state,  t = 0
repeat until t reaches the end:
    rate = f(t, x)         # how fast is each state changing right now?
    x = x + dt * rate      # assume that rate holds for the whole step
    t = t + dt
```

Look at what isn't in the loop. Nothing in it knows what $f$ is. A falling ball, a pendulum and a rocket with six degrees of freedom all go through the same five lines, and the only thing that changes from one to the next is the function that returns the rates. That's the payoff for all the work of getting a system into state-space form.

So how good is it? The honest way to find out is to try it on a problem whose answer we already know, and the decay from [the first-order lesson](lesson:first-order-odes) is the natural choice:

$$\dot x = -\frac{x}{\tau}, \qquad x(t) = x_0e^{-t/\tau}$$

:::think
Write $x_n$ for the value after $n$ steps, and take one Euler step on $\dot x = -x/\tau$. What's the value after the next one? (While you're there, ask yourself what the exact solution does over the same step.)

```formula
lhs: x_{n+1}
answer: x * (1 - dt / tau)
vars: [x, dt, tau]
symbols: {x: x_n, dt: \Delta t, tau: \tau}
catch:
  - answer: -x * dt / tau
    say: That's how much the value changes in the step. What is the value itself afterward?
  - answer: x * (1 + dt / tau)
    say: This one grows. Which way does the rate point when x is positive?
  - answer: x * exp(-dt / tau)
    say: That's what the exact solution does. Euler only knows the rate at the start of the step, and holds it.
```

---

The rate at step $n$ is $-x_n/\tau$, and Euler adds $\Delta t$ times that rate to the value:

$$x_{n+1} = x_n + \Delta t\left(-\frac{x_n}{\tau}\right) = \left(1 - \frac{\Delta t}{\tau}\right)x_n$$

So every Euler step multiplies the state by the same number. The exact solution does that too: over any step of length $\Delta t$ it multiplies by $e^{-\Delta t/\tau}$, whatever the time. Expand that factor as a [[taylor-series]],

$$e^{-\Delta t/\tau} = 1 - \frac{\Delta t}{\tau} + \frac{1}{2}\left(\frac{\Delta t}{\tau}\right)^2 - \dots$$

and you can see exactly what Euler has done. It kept the first two terms and threw away the rest. With $\Delta t = 0.1\tau$ it multiplies by $0.9$ where the true factor is $0.9048$. That's an error of about half a percent on every step, and it's always in the same direction: Euler's decay runs a little fast.
:::

A whole run is a chain of these steps, and every one of them multiplies by the same factor. I'd keep that factor, $1 - \Delta t/\tau$, in view for the rest of the lesson, because everything we'll have to say about accuracy, and about the stranger business of stability, is sitting in it.

```problem
id: euler-two-steps
level: 1
quick: true
params:
  k: {choice: [0.2, 0.4, 0.5]}
  v0: {range: [10, 40], step: 5}
  dt: {choice: [0.5, 1]}
derived:
  g: 9.81
  r0: g - k * v0
  v1: v0 + dt * r0
  r1: g - k * v1
  v2: v1 + dt * r1
  vt: g / k
prompts:
  - |
    A capsule is falling under a small drogue parachute. Its downward speed obeys $\dot v = g - kv$ with $g = 9.81\,\text{m/s}^2$ and $k = {{k}}\,\text{s}^{-1}$, and at $t = 0$ it's ${{v0}}\,\text{m/s}$. Take **two** forward-Euler steps of $\Delta t = {{dt}}\,\text{s}$. What speed does the simulation report?
  - |
    Use forward Euler with $\Delta t = {{dt}}\,\text{s}$ on $\dot v = 9.81 - {{k}}\,v$ (SI units), starting from $v(0) = {{v0}}\,\text{m/s}$. What is $v$ after two steps?
answer: v2
unit: m/s
hints:
  - |
    On each step, work out the rate $9.81 - {{k}}\,v$ at the speed you have now, then add $\Delta t$ times that rate.
  - The second step has to use the rate at the *new* speed, not the old one.
solution: |
  **Step 1.** At the start the rate is $9.81 - {{k}} \times {{v0}} = {{r0}}\,\text{m/s}^2$. Hold it for one step:

  $$v_1 = {{v0}} + {{dt}} \times ({{r0}}) = {{v1}}\,\text{m/s}$$

  **Step 2.** Now the speed has changed, so the rate has too. Work it out again at the new speed, $9.81 - {{k}} \times {{v1}} = {{r1:.2f}}\,\text{m/s}^2$, and hold that for the second step:

  $$v_2 = {{v1}} + {{dt}} \times ({{r1:.2f}}) = {{v2:3}}\,\text{m/s}$$

  The speed is heading for the terminal value, $9.81/{{k}} = {{vt:3}}\,\text{m/s}$, where the rate would be zero.
```

```problem
id: euler-n-steps
type: expression
level: 2
vars: {x0: [1, 5], dt: [0.01, 0.5], tau: [1, 5], n: [1, 20]}
symbols: {x0: x_0, dt: \Delta t, tau: \tau}
lhs: x_n
prompt: |
  Forward Euler with step $\Delta t$ is applied to $\dot x = -x/\tau$, starting from $x_0$. Write the value after $n$ steps.
answer: x0*(1 - dt/tau)^n
catch:
  - answer: x0 * (1 - n * dt / tau)
    say: That's one giant step, with every rate taken at the start. Each step should use the value the last one left.
  - answer: x0 * exp(-n * dt / tau)
    say: That's the exact solution at the same time. What does Euler multiply by on each step?
answerTex: x_0\left(1 - \frac{\Delta t}{\tau}\right)^{n}
hints:
  - Work out what one step does to $x_n$. Every step does the same thing.
solution: |
  One step gives $x_{n+1} = x_n + \Delta t\,(-x_n/\tau) = (1 - \Delta t/\tau)\,x_n$. That's the same factor every time, so after $n$ steps it has been applied $n$ times:

  $$x_n = x_0\left(1 - \frac{\Delta t}{\tau}\right)^{n}$$

  The exact answer at the same time, $t = n\Delta t$, is $x_0e^{-n\Delta t/\tau}$. The two agree as $\Delta t \to 0$ with $n\Delta t$ held fixed, and that limit is one of the definitions of $e$.
```

## Error and order

Half a percent per step, always the same way. Where does that come from in general, for any system and not only the decay? Expand the true solution about the start of the step, the way we just expanded the exponential:

$$x(t + \Delta t) = x(t) + \Delta t\,\dot x(t) + \tfrac{1}{2}\Delta t^2\,\ddot x(t) + \dots$$

Euler gets the first two terms exactly: the value now, plus the slope now times the step. Everything from $\tfrac12\Delta t^2\ddot x$ onward it never sees. That leftover is the [[truncation-error]], and since its biggest piece is the $\Delta t^2$ term, the error of one Euler step is proportional to $\Delta t^2$.

That makes Euler sound better than it is, because a simulation doesn't take one step, it takes a great many, and the errors pile up. Call the error of one step $C\,\Delta t^2$, where $C$ is about half the size of $\ddot x$, and suppose the errors simply add. (They don't quite, because the equation goes on acting on an error made early, but that changes the size of the total and not how it depends on the step.)

:::think
How big has the error become once the simulation has covered a stretch of time $T$?

```formula
lhs: \text{total error}
answer: C * T * dt
vars: [C, T, dt]
symbols: {dt: \Delta t}
catch:
  - answer: C * dt^2
    say: That's one step's worth. How many steps does it take to cover the time T?
  - answer: C * T * dt^2
    say: You've multiplied by the time covered. Multiply by the number of steps.
  - answer: C * T^2
    say: That's the error of a single step as long as the whole run. Here the steps are short and there are many.
```

---

Covering a time $T$ takes $T/\Delta t$ steps, and each one is wrong by $C\,\Delta t^2$:

$$\text{total error} \;\approx\; \underbrace{\frac{T}{\Delta t}}_{\text{steps}} \times \underbrace{C\,\Delta t^2}_{\text{error per step}} \;=\; C\,T\,\Delta t$$

One power of $\Delta t$ goes into the number of steps, and we're left with one.
:::

So halving the step halves the error, and it doubles the work. That's a poor trade, and it's what people mean when they call Euler a first-order method.

:::key[Order of accuracy]
A method has [[order-of-accuracy|order]] $p$ if its error at a fixed time is proportional to $\Delta t^p$. Halving the step divides the error by $2^p$.
:::

:::think
A typical fourth-order method costs four evaluations of $f$ per step, against Euler's one. If we halve its step, what happens to its error, and to the work? How much extra work would Euler need for the same improvement?

---

The error falls by $2^4 = 16$, and the work doubles.

Euler's error is proportional to $\Delta t$, so to make it 16 times smaller you need a step 16 times smaller, which is 16 times the work. Ask for another factor of 16 in accuracy and Euler is at 256 times its original work, while the fourth-order method is at 4 times. The more accuracy you ask for, the wider that gap gets, and there's no limit to it.
:::

Here it is measured. We integrate $\dot x = -x$ from $x = 1$ at $t = 0$ to $t = 1$, where the exact answer is $e^{-1} = 0.367879\ldots$, and look at how far off each method ends up. The right-hand column belongs to the fourth-order method we'll build later in the lesson, so take it on trust for now.

| $\Delta t$ | Euler error | RK4 error |
|:--:|:--:|:--:|
| 0.2 | $4.0\times10^{-2}$ | $5.8\times10^{-6}$ |
| 0.1 | $1.9\times10^{-2}$ | $3.3\times10^{-7}$ |
| 0.05 | $9.4\times10^{-3}$ | $2.0\times10^{-8}$ |

Read down each column. Every time the step is halved, Euler's error halves, near enough, and RK4's falls by a factor of about sixteen, just as the orders say it should. Notice also where the two columns start. Even at the coarsest step RK4 is about seven thousand times closer.

:::rule[The halving test]
In a real problem you don't know the exact answer, so you can't make a table like this one. What you can do is run the simulation twice, the second time with half the step, and compare the two. If they agree to the accuracy you need, the step was small enough. If they don't, halve it again and compare again. Do this once for every new simulation, before you trust anything it tells you.
:::

```problem
id: step-for-accuracy
level: 2
cases:
  - {method: forward Euler, p: 1}
  - {method: a second-order Runge–Kutta method, p: 2}
  - {method: RK4, p: 4}
params:
  dt1: {choice: [0.1, 0.2, 0.5]}
  e1: {choice: [2, 4, 8]}
  f: {choice: [16, 100, 256, 10000]}
derived:
  e2: e1 / f
  shrink: f ^ (1 / p)
  dt2: dt1 / shrink
prompt: |
  A simulation using {{method}} (order ${{p}}$) with a step of ${{dt1}}\,\text{s}$ gets the final altitude wrong by ${{e1}}\,\text{m}$. The error has to be made ${{f}}$ times smaller. What step size is needed?
answer: dt2
unit: s
hints:
  - For a method of order $p$, the error is proportional to $\Delta t^p$.
  - The step has to shrink by the factor $({{f}})^{1/p}$.
solution: |
  For a method of order $p$ the error goes as $\Delta t^p$, so the ratio of the new error to the old one is the ratio of the steps raised to the power $p$, and we want that to be $1/{{f}}$:

  $$\frac{\text{new error}}{\text{old error}} = \left(\frac{\Delta t_\text{new}}{\Delta t_\text{old}}\right)^{p} = \frac{1}{ {{f}} }$$

  Take the $p$-th root. With $p = {{p}}$ the step has to shrink by a factor ${{f}}^{1/{{p}}} = {{shrink}}$:

  $$\Delta t_\text{new} = \frac{ {{dt1}} }{ {{f}}^{1/{{p}}} } = {{dt2}}\,\text{s}$$

  So the improvement costs {{method}} ${{shrink}}$ times as many steps.
```

```problem
id: half-a-step-behind
level: 1
params:
  dt: {choice: [0.05, 0.1, 0.2, 0.25, 0.5]}
  T: {range: [10, 30], step: 5}
derived:
  per: 9.81 * dt^2 / 2
  N: T / dt
  miss: per * N
  v: 9.81 * T
  half: dt / 2
prompt: |
  This one is half done, and you finish it.

  A capsule is let go from rest, high above a test range, and a simulation follows it down with forward Euler and a step of ${{dt}}\,\text{s}$. Leave the air out of it, so the speed grows at a steady $g = 9.81\,\text{m/s}^2$. After ${{T}}\,\text{s}$, how many meters is the simulated capsule behind the real one?

  **First,** the speed. Its rate of change really is constant, so holding the rate for a whole step costs nothing, and Euler has the speed exactly right at the end of every step.

  **Second,** the position. A capsule that begins a step at speed $v$ really falls $v\,\Delta t + \tfrac12 g\,\Delta t^2$ in it. Euler holds the speed it had at the start, so it moves the capsule $v\,\Delta t$.

  **Third,** say how much is missing from each step, and add it up over the fall.
answer: miss
unit: m
hints:
  - The missing piece doesn't depend on $v$, so it's the same in every step.
  - How many steps are there in the fall?
solution: |
  Each step is short by $\tfrac12 g\,\Delta t^2$, whatever the speed is, and there are ${{T}}/{{dt}} = {{N}}$ steps:

  $$\tfrac12 \times 9.81 \times {{dt}}^2 \times {{N}} \approx {{miss:3}}\,\text{m}$$

  In symbols that's $\tfrac12 g\,\Delta t^2 \times T/\Delta t = gT \times \tfrac12\Delta t$, the final speed times half a step. So the simulated capsule is about where the real one was half a step ago. Halve the step and it's half as far behind, which is what first order means.
```

```problem
id: how-far-off
level: 2
cases:
  - {method: a second-order Runge–Kutta method, p: 2, K: 3, note: "The second run was already three times closer to the truth than the gap between the runs suggests."}
  - {method: a third-order Runge–Kutta method, p: 3, K: 7, note: "The second run was already seven times closer to the truth than the gap between the runs suggests."}
  - {method: RK4, p: 4, K: 15, note: "The second run was already fifteen times closer to the truth than the gap between the runs suggests, so halving again just because the runs differ would be wasted work."}
params:
  dt: {choice: [0.2, 0.4, 0.5, 1]}
  hb: {range: [61000, 88000], step: 7}
  D: {range: [12, 60], step: 4}
  X: {choice: [2, 4, 5, 10]}
derived:
  ha: hb + D
  dtb: dt / 2
  E: D / K
  ratio: X / E
  need: dtb * ratio^(1 / p)
prompt: |
  An ascent simulation is run twice. With a step of ${{dt}}\,\text{s}$ it puts the first stage's burnout at ${{ha}}\,\text{m}$, and with a step of ${{dtb}}\,\text{s}$ at ${{hb}}\,\text{m}$. It steps with {{method}} (order ${{p}}$), and both steps are small enough for the error to behave as the order says.

  The guidance team needs the altitude good to ${{X}}\,\text{m}$. What's the longest step you'd let them use?
answer: need
unit: s
tolerance: 0.03
hints:
  - You don't know the true altitude, so call the second run's error $E$. How big was the first run's error, in terms of $E$?
  - The gap between the two runs is the difference of their errors, and that you do know.
solution: |
  Nobody has told us the true altitude, but the two runs know something about it. Say the second run is off by $E$. The first had twice the step, so with order ${{p}}$ it's off by $2^{ {{p}} }E$, in the same direction. The gap between them is the difference,

  $$2^{ {{p}} }E - E = {{K}}\,E = {{ha}} - {{hb}} = {{D}}\,\text{m} \qquad\Longrightarrow\qquad E \approx {{E:4}}\,\text{m}$$

  {{note}}

  Now we know how far off a step of ${{dtb}}\,\text{s}$ leaves us, and the error goes as $\Delta t^{ {{p}} }$, so an error of ${{X}}\,\text{m}$ belongs to a step of

  $$\Delta t = {{dtb}} \times \left(\frac{ {{X}} }{ {{E:4}} }\right)^{1/{{p}}} \approx {{need:3}}\,\text{s}$$

  I'd take a step a little shorter than that and run it once more, to see that the answer really has settled.
```

```problem
id: euler-versus-rk4-cost
level: 3
params:
  eps: {choice: [0.000001, 0.0000001, 0.00000001, 0.000000001]}
derived:
  c1: 0.19
  c4: 0.0033
  dte: eps / c1
  ne: 1 / dte
  dtr: (eps / c4) ^ 0.25
  nr: 1 / dtr
  evr: 4 * nr
  ratio: ne / evr
prompt: |
  For the test problem in the lesson's error table ($\dot x = -x$, integrated to $t = 1$), the errors are well described by

  $$\text{Euler: } 0.19\,\Delta t \qquad\qquad \text{RK4: } 0.0033\,\Delta t^4$$

  Euler evaluates $f$ once per step and RK4 four times. To reach an error of ${{eps:e0}}$, how many times more evaluations of $f$ does Euler need than RK4? (Treat the number of steps as a continuous quantity.)
answer: ratio
tolerance: 0.05
hints:
  - Solve each error formula for the step that gives the target error. The number of steps is $1/\Delta t$.
  - Count evaluations, not steps. RK4 pays four per step.
solution: |
  **Euler.** Set $0.19\,\Delta t = {{eps:e0}}$ and solve: $\Delta t = {{dte:e2}}$. Covering one unit of time then takes ${{ne:3}}$ steps, and the same number of evaluations.

  **RK4.** Set $0.0033\,\Delta t^4 = {{eps:e0}}$ and take the fourth root: $\Delta t = ({{eps:e0}}/0.0033)^{1/4} = {{dtr:3}}$. That's $1/{{dtr:3}} = {{nr:3}}$ steps, and at four evaluations each, $4/{{dtr:3}} = {{evr:3}}$ evaluations.

  $$\frac{\text{Euler evaluations}}{\text{RK4 evaluations}} = \frac{ {{ne:3}} }{ {{evr:3}} } \approx {{ratio:3}}$$

  Each extra decimal digit of accuracy costs Euler a factor of ten in work, and RK4 a factor of $10^{1/4} \approx 1.8$. That's what "fourth order" means in practice.
```

## Stability and the largest usable step

Let's go back to Euler on the decay, $x_{n+1} = (1 - \Delta t/\tau)\,x_n$, and get greedy. Bigger steps mean less work, so how big can we make them?

:::think
The real $x$ dies away whatever we do. What's the longest step for which the simulated one doesn't grow?

```formula
lhs: \Delta t_{\max}
answer: 2 * tau
vars: [tau]
symbols: {tau: \tau}
catch:
  - answer: tau
    say: At that step the factor is zero, and the value lands on zero and stays there. That's wrong, but it isn't growing. Try a longer step still.
```

---

The simulated value grows when the factor $1 - \Delta t/\tau$ is bigger than 1 in size. It can't get above $+1$, because $\Delta t$ is positive. But as the step gets longer the factor falls through zero and goes negative, and it reaches $-1$ when

$$1 - \frac{\Delta t}{\tau} = -1 \qquad\Longrightarrow\qquad \Delta t = 2\tau$$

Any longer than that and each step leaves the value bigger than it found it, with its sign flipped.
:::

Here's what happens on the way there and beyond.

| $\Delta t/\tau$ | Factor per step | What the simulation does |
|:--:|:--:|---|
| 0.1 | 0.9 | decays, slightly too fast |
| 1 | 0 | jumps to zero in one step |
| 1.5 | −0.5 | decays, but changes sign every step |
| 2 | −1 | changes sign forever, never decaying |
| 2.5 | −1.5 | **grows**, changing sign every step |

The true solution decays smoothly in every one of these rows. Euler does something different in each. With a step of one time constant it drops to zero in a single step and stays there, which is wrong but harmless. Past that the factor is negative, so the simulated value flips sign on every step, which no cooling part has ever done. And once $\Delta t$ passes $2\tau$ the factor is bigger than 1 in size, and the simulation grows without bound while the real thing dies away. That's [[numerical-stability|numerical instability]]. The answer is now wrong in kind as well as in size, and the whole of the error is made by the method, with nothing in the physics to cause it.

A limit of $\Delta t < 2\tau$ would be easy to live with if a system had only one time constant. Real ones have many, and the fastest of them sets the limit, even when the slow behavior is all you care about. A rocket's trajectory unfolds over tens of seconds. But a typical engine-gimbal actuator has a bandwidth of about 10 Hz, and a first-order lag with bandwidth $f$ has the time constant

$$\tau = \frac{1}{2\pi f} = \frac{1}{2\pi \times 10\,\text{Hz}} \approx 0.016\,\text{s} = 16\,\text{ms}$$

Now take an Euler step of 50 ms, which would be fine for following the trajectory. It's more than twice 16 ms, so the actuator model diverges, although the rocket itself is doing nothing fast. One small, quick part of the model has decided the step for all of it. A model like this, with time scales far apart, is called a [[stiff-system|stiff]] system.

```problem
id: flipping-gimbal
level: 2
params:
  th0: {choice: [2, 3, 4, 5]}
  r: {range: [0.4, 1.9], step: 0.1}
  dt: {choice: [20, 25, 40, 50]}
derived:
  a1: -r * th0
  a2: r^2 * th0
  a3: -r^3 * th0
  t2: 2 * dt
  t3: 3 * dt
  den: 1 + r
  tau: dt / den
require: abs(r - 1) > 0.15
prompt: |
  A flight simulation steps everything with forward Euler, and the engine's gimbal actuator is in it as a first-order lag. To test the model, somebody starts the gimbal at ${{th0}}^\circ$, commands it to zero, and prints the angle at every step.

  | Time (ms) | Gimbal angle (degrees) |
  |:--:|:--:|
  | 0 | ${{th0:.3f}}$ |
  | {{dt}} | ${{a1:.3f}}$ |
  | {{t2}} | ${{a2:.3f}}$ |
  | {{t3}} | ${{a3:.3f}}$ |

  A real actuator swings back to zero and stops there. The engine gives $845\,\text{kN}$ and the ascent being simulated lasts about $500\,\text{s}$. A colleague thinks there's a wrong sign in the actuator model.

  What's the longest step, in milliseconds, for which the printed angle would come to rest without ever changing sign?
answer: tau
unit: ms
tolerance: 0.03
hints:
  - What does each step multiply the angle by?
  - That number tells you how the step compares with the actuator's time constant, which nobody has given you.
solution: |
  Every line of the printout is the one before it times ${{a1:.3f}}/{{th0}} = -{{r}}$. For Euler on a first-order lag that factor is $1 - \Delta t/\tau$, so the printout tells us the time constant in the model:

  $$1 - \frac{ {{dt}} }{\tau} = -{{r}} \qquad\Longrightarrow\qquad \tau = \frac{ {{dt}} }{1 + {{r}}} \approx {{tau:3}}\,\text{ms}$$

  The angle changes sign when the factor is negative, which is when the step is longer than $\tau$. So ${{tau:3}}\,\text{ms}$ is the longest step that never does.

  The model's signs are fine. With a wrong one the factor would be $1 + \Delta t/\tau$, and the angle would run away in one direction without ever flipping. An angle that flips on every step is the mark of a step that's too long. To follow the actuator properly, and not merely without flipping, I'd go to something like a tenth of $\tau$, and I'd use RK4.
```

## Oscillations, and choosing a step

Oscillations come off worse than decays. In [state-space](lesson:state-space) terms each mode of a linear system obeys

$$\dot z = \lambda z$$

with $\lambda$ an eigenvalue of the system matrix. That's our decay again with $-1/\tau$ replaced by $\lambda$, so one Euler step multiplies the mode by $1 + \lambda\Delta t$. For an undamped oscillator at angular frequency $\omega$ the eigenvalues are imaginary, $\lambda = \pm j\omega$, and the factor becomes a complex number.

:::think
One Euler step multiplies an undamped oscillation by $1 + j\omega\Delta t$. What's the magnitude of that complex number? Once you have it, say what it does to the simulated amplitude, and whether a smaller step would cure it.

```formula
lhs: "|1 + j\\omega\\Delta t|"
answer: sqrt(1 + (w * dt)^2)
vars: [w, dt]
symbols: {w: \omega, dt: \Delta t}
catch:
  - answer: 1 + w * dt
    say: The two parts are at right angles in the complex plane, so their sizes don't simply add.
  - answer: 1 + (w * dt)^2
    say: That's the square of the magnitude.
```

---

The real part is 1 and the imaginary part is $\omega\Delta t$, so

$$|1 + j\omega\Delta t| = \sqrt{1 + \omega^2\Delta t^2} \;>\; 1$$

It's bigger than 1 however small the step is. So the amplitude grows on every step, and Euler is unstable for every undamped oscillation there is. No step is small enough to cure it; a smaller step only makes it slower.

And it isn't a small effect. Take $\omega\Delta t = 0.1$, which is about 63 steps per cycle and sounds generous. Each step multiplies the amplitude by $\sqrt{1.01}$, so one cycle multiplies it by $(1.01)^{63/2} \approx 1.37$: the swing grows 37% per cycle.

An orbit is an undamped oscillation too. That's what happened to the space station at the start of the lesson: every Euler step put in a little energy that the real orbit doesn't have, and the station spiraled upward.
:::

If the complex numbers make that feel like a trick, there's a picture that gives the same answer. Plot the oscillator in its phase plane, with position across and velocity divided by $\omega$ up. The true motion is then a circle traced at a steady rate, and the arrow $f$ gives at any point is tangent to that circle, with length $\omega r$ on a circle of radius $r$. An Euler step follows that tangent for a time $\Delta t$, so it travels a distance $\omega r\,\Delta t$ in a straight line. But the circle is curving away underneath it, so the step ends outside. How far outside? The tangent is at right angles to the radius, so the radius, the step and the new radius make a right triangle, and by Pythagoras the new radius is $r\sqrt{1 + \omega^2\Delta t^2}$, the same factor as before. Each step lands on a slightly bigger circle than the one it started on, and the figure shows the outward spiral you get.

::figure[Forward Euler on an undamped oscillator in the phase plane, with a deliberately coarse step of a twelfth of a cycle. Each step runs along the tangent to the circle the state is on, and the tangent always leads outward, so the simulated state spirals away from the true circle.]{src="figures/numerical-integration-euler-circle.svg" alt="A circle centered on the origin of the phase plane, the true orbit of the state. Starting on the circle, a chain of straight segments, each tangent to the circle through its starting point, spirals outward. The first step is drawn as a right triangle with legs r and omega r delta t and hypotenuse r times the square root of one plus omega squared delta t squared."}

:::rule[Choosing a time step]
1. Find the fastest process in the model: the shortest time constant $\tau_\text{min}$, or the highest frequency of oscillation.
2. For RK4, start with $\Delta t \approx \tau_\text{min}/10$, or about 20 steps per period of the fastest oscillation.
3. Apply the halving test.

RK4 doesn't go unstable until $\Delta t \approx 2.8\,\tau_\text{min}$, but its accuracy is gone well before that. If the fast dynamics don't affect the question you're asking, it's better to take them out of the model than to pay for them with a small step.
:::

```problem
id: stiff-step-count
level: 2
params:
  fbw: {choice: [5, 10, 20, 40]}
  T: {choice: [30, 60, 120]}
derived:
  tau: 1 / (2 * pi * fbw)
  taums: 1000 * tau
  dtmax: 2 * tau
  dtmaxms: 1000 * dtmax
  dt: tau / 10
  dtms: 1000 * dt
  steps: T / dt
prompt: |
  A flight simulation includes an actuator modeled as a first-order lag with a bandwidth of ${{fbw}}\,\text{Hz}$, so its time constant is $\tau = 1/(2\pi f)$. Everything else in the model is much slower. With the rule of thumb $\Delta t = \tau/10$, how many steps does a ${{T}}\,\text{s}$ flight take?
answer: steps
tolerance: 0.03
hints:
  - Find the time constant in seconds first, then the step, then divide the flight time by the step.
solution: |
  Start with the actuator's time constant:

  $$\tau = \frac{1}{2\pi \times {{fbw}}} = {{tau}}\,\text{s} = {{taums}}\,\text{ms}$$

  The rule of thumb makes the step a tenth of that, $\Delta t = \tau/10 = {{dtms}}\,\text{ms}$. The number of steps is the flight time divided by the step, with both in seconds:

  $$\frac{ {{T}} }{ {{dt}} } \approx {{steps:4}}\ \text{steps}$$

  For comparison, forward Euler would go unstable above $\Delta t = 2\tau = {{dtmaxms:3}}\,\text{ms}$. Either way it's the fastest part of the model that sets the cost of the whole simulation.
```

```problem
id: which-modes-stay
level: 3
cases:
  - {f1: 0.5, f2: 2, f3: 3.8, f4: 7, f5: 13, f6: 24}
  - {f1: 0.7, f2: 2.6, f3: 5, f4: 9.5, f5: 17, f6: 31}
  - {f1: 0.4, f2: 1.7, f3: 3.2, f4: 6, f5: 11, f6: 20}
params:
  c: {choice: [0.3, 0.4, 0.6, 0.8, 1, 1.5, 2]}
derived:
  work: 4 * c
  dt: 8 * c
  lim: 1000 / (20 * dt)
  best: if(lim > f6, f6, if(lim > f5, f5, if(lim > f4, f4, if(lim > f3, f3, if(lim > f2, f2, f1)))))
require:
  - abs(ln(lim / f6)) > 0.1
  - abs(ln(lim / f5)) > 0.1
  - abs(ln(lim / f4)) > 0.1
  - abs(ln(lim / f3)) > 0.1
  - abs(ln(lim / f2)) > 0.1
prompt: |
  A simulator on a test bench feeds made-up sensor readings to a real flight computer, so it has to keep up with the clock on the wall. It steps with RK4. On its processor, working out all the rates once takes ${{c}}\,\text{ms}$, and no more than half of the processor's time may go into that.

  These oscillations have been requested for the vehicle model, all of them lightly damped:

  | Motion | Frequency (Hz) |
  |:--|:--:|
  | Propellant slosh | {{f1}} |
  | First bending mode | {{f2}} |
  | Second bending mode | {{f3}} |
  | Third bending mode | {{f4}} |
  | Fourth bending mode | {{f5}} |
  | Engine on its mounts | {{f6}} |

  Going by the lesson's rule of thumb for the step, how far down the table can they go? Answer with the frequency, in Hz, of the fastest motion you'd keep.
answer: best
unit: Hz
abs: 0.05
hints:
  - How long does the processor need for one step, and how much flight time must that step cover if it's to keep up?
  - RK4 works out the rates four times in every step.
solution: |
  Two things push on the step from opposite sides. The clock wants it long, so that the processor can keep up, and the fastest motion wants it short.

  Start with the clock. One RK4 step works out the rates four times, which takes $4 \times {{c}} = {{work}}\,\text{ms}$. That may be at most half of the time the step covers, so the step can't be shorter than $2 \times {{work}} = {{dt}}\,\text{ms}$.

  Now the motion. The rule of thumb wants about 20 steps in each cycle, so the shortest cycle we can follow lasts $20 \times {{dt}}\,\text{ms}$, and the highest frequency is

  $$\frac{1{,}000}{20 \times {{dt}}} \approx {{lim:3}}\,\text{Hz}$$

  The fastest motion in the table below that is the one at ${{best}}\,\text{Hz}$. Anything faster has to come out of the model, or it would set the step for everything else. That's usually a fair thing to do, since a stiff part that moves much faster than what you're studying can be treated as rigid. If the question is about that fast part, buy a faster processor.
```

```problem
id: bending-mode-in-euler
level: 3
params:
  f: {range: [2, 8], step: 0.5}
  zeta: {choice: [0.005, 0.01, 0.015, 0.02]}
  dtr: {choice: [0.5, 1, 2, 3]}
  T: {choice: [5, 10, 20]}
derived:
  w: 2 * pi * f
  lim: 1000 * 2 * zeta / w
  wdt: w * dtr / 1000
  small: wdt^2 - 2 * zeta * wdt
  q: 1 + small
  N: 1000 * T / dtr
  halfN: N / 2
  growth: q^halfN
require: [dtr > 1.5 * lim, growth > 2, growth < 200]
prompt: |
  A launch vehicle in flight bends a little, like a beam, and its first bending mode is in the simulation as

  $$\ddot x + 2\zeta\omega\,\dot x + \omega^2 x = 0$$

  with a small damping ratio $\zeta$. We know that Euler makes an undamped oscillation grow whatever the step. A real structure has some damping, so perhaps a short enough step would do.
steps:
  - ask: |
      Each Euler step multiplies the mode by $1 + \lambda\Delta t$, where $\lambda$ is either of its two eigenvalues. Find the square of the magnitude of that factor, and tidy it.
    lhs: "|1 + \\lambda\\Delta t|^2"
    answer: 1 - 2 * zeta * w * dt + (w * dt)^2
    vars: {zeta: [0.05, 0.9], w: [0.5, 3], dt: [0.1, 1]}
    symbols: {zeta: \zeta, w: \omega, dt: \Delta t}
    catch:
      - {answer: 1 + (w * dt)^2, say: "That's the undamped oscillation. The damping gives the eigenvalue a real part as well."}
      - {answer: (1 - zeta * w * dt)^2 + (w * dt)^2, say: "Very close. With damping, the mode turns a little slower than ω, and once you use the right frequency the sum gets simpler."}
      - {answer: (1 - zeta * w * dt)^2, say: "That's the real part's share. The imaginary part counts too."}
    hints:
      - The eigenvalues are the roots of $s^2 + 2\zeta\omega s + \omega^2 = 0$, which you found in [second-order ODEs](lesson:second-order-odes).
      - They are $-\zeta\omega \pm j\omega\sqrt{1 - \zeta^2}$. Square the real part and the imaginary part of $1 + \lambda\Delta t$ and add.
    solution: |
      The eigenvalues are the characteristic roots, $\lambda = -\zeta\omega \pm j\omega\sqrt{1 - \zeta^2}$. So the factor has the real part $1 - \zeta\omega\Delta t$ and the imaginary part $\pm\omega\Delta t\sqrt{1 - \zeta^2}$. Add the squares:

      $$|1 + \lambda\Delta t|^2 = 1 - 2\zeta\omega\Delta t + \zeta^2\omega^2\Delta t^2 + \omega^2\Delta t^2\,(1 - \zeta^2) = 1 - 2\zeta\omega\Delta t + \omega^2\Delta t^2$$

      The two $\zeta^2$ terms cancel. What's left is a contest: the damping takes a little off, and Euler puts a little on.
  - ask: |
      What's the longest step for which the simulated mode doesn't grow?
    lhs: \Delta t_{\max}
    answer: 2 * zeta / w
    vars: [zeta, w]
    symbols: {zeta: \zeta, w: \omega}
    catch:
      - {answer: 2 / (zeta * w), say: "That's the limit for a plain decay at the rate ζω. This mode also turns. Use the factor you've just found."}
      - {answer: zeta / w, say: "Check the factor of two. When do the two small terms cancel?"}
      - {answer: 2 * zeta * w, say: "Check the units. It has to come out as a time."}
    hints:
      - The mode holds its size when the factor's magnitude is exactly 1.
    solution: |
      The mode doesn't grow as long as $|1 + \lambda\Delta t|^2 \le 1$, which means $\omega^2\Delta t^2 \le 2\zeta\omega\Delta t$. Divide by $\omega^2\Delta t$:

      $$\Delta t \le \frac{2\zeta}{\omega}$$

      With no damping that's zero, which is the result in the lesson. For a structure, where $\zeta$ is around one percent, it isn't much better.
  - ask: |
      The mode is at ${{f}}\,\text{Hz}$ and has $\zeta = {{zeta}}$. How long is that step, in milliseconds?
    answer: lim
    unit: ms
    hints:
      - The formula wants $\omega$ in radians per second.
    solution: |
      In radians per second the mode is at $\omega = 2\pi \times {{f}} = {{w}}\,\text{rad/s}$, so

      $$\Delta t = \frac{2 \times {{zeta}} }{ {{w}} }\,\text{s} \approx {{lim:3}}\,\text{ms}$$

      At that step the simulated mode only just stops growing, and it still doesn't decay the way the real one does.
  - ask: |
      The team runs at ${{dtr}}\,\text{ms}$, which suits everything else in the model. Somebody knocks the simulated vehicle, and it starts to vibrate. By what factor has the vibration grown ${{T}}\,\text{s}$ later?
    answer: growth
    tolerance: 0.05
    hints:
      - Your first result is the square of what one step does to the amplitude. How many steps are there?
      - The factor is very close to 1 and gets raised to a large power, so keep six or seven decimals.
    solution: |
      Put the numbers into the first result, with $\omega\Delta t = {{w:5}} \times {{dtr}}/1{,}000 \approx {{wdt:5}}$:

      $$|1 + \lambda\Delta t|^2 = 1 - 2 \times {{zeta}} \times {{wdt:5}} + {{wdt:5}}^2 \approx {{q:8}}$$

      There are ${{T}} \times 1{,}000/{{dtr}} = {{N}}$ steps, and each multiplies the amplitude by the square root of that number, so

      $${{q:8}}^{ {{halfN}} } \approx {{growth:3}}$$

      Anybody reading the plot would say that something is driving the bending mode, and go looking for it in the control system. The real structure would have settled down. That's a good reason to run the halving test before believing an instability.
```

```problem
id: euler-oscillator-growth
level: 2
params:
  f: {choice: [0.5, 1, 2, 5]}
  nper: {choice: [20, 50, 100, 200]}
derived:
  wdt: 2 * pi / nper
  factor: sqrt(1 + wdt^2)
  growth: factor ^ nper
  half: nper / 2
  pct: 100 * (growth - 1)
prompt: |
  A frictionless pendulum swinging at ${{f}}\,\text{Hz}$ is simulated with forward Euler using ${{nper}}$ steps per period. Each step multiplies the amplitude by $|1 + j\omega\Delta t|$. By what factor has the simulated amplitude grown after **one full period**?
answer: growth
hints:
  - With ${{nper}}$ steps per period, $\omega\Delta t = 2\pi/{{nper}}$. The frequency itself cancels.
  - One period is ${{nper}}$ steps, so raise the per-step factor to that power.
solution: |
  One period lasts $2\pi/\omega$, and it's split into ${{nper}}$ steps, so each step is $\Delta t = 2\pi/({{nper}}\,\omega)$ and

  $$\omega\Delta t = \frac{2\pi}{ {{nper}} } = {{wdt:5}}$$

  whatever the frequency is. Each step multiplies the amplitude by

  $$|1 + j\omega\Delta t| = \sqrt{1 + {{wdt:5}}^2} = {{factor:5}}$$

  and a period is ${{nper}}$ steps, so over one period

  $$\begin{aligned} \Big(\sqrt{1 + {{wdt:5}}^2}\Big)^{ {{nper}} } &= \big(1 + {{wdt:5}}^2\big)^{ {{half}} } \\ &= {{growth}} \end{aligned}$$

  The simulated pendulum has gained ${{pct:3}}\%$ in amplitude in one swing, with nothing physical to cause it. A real frictionless pendulum would have gained nothing at all.
```

## RK4: four slopes per step

What's wrong with Euler, at bottom, is that it looks at the slope once, at the start of the step, and by the end of the step that slope is out of date. On a curving solution it's out of date in a consistent way, so Euler always overshoots to the outside of the bend, as the left half of the figure below shows. The obvious fix is to look at the slope more than once: sample it at several points inside the step and combine what we find.

The classical fourth-order [[runge-kutta]], which everyone calls RK4, takes four samples, each one built on the one before:

1. $k_1$, the slope at the start.
2. $k_2$, the slope at the midpoint, which we reach by following $k_1$ for half a step.
3. $k_3$, the slope at the midpoint again, but this time reached by following $k_2$. It's a second, better estimate of the same thing.
4. $k_4$, the slope at the end, reached by following $k_3$ for a whole step.

None of those moves is the real step. They're only scouting. The real step is taken once, at the end, along a weighted average of the four slopes in which the two midpoint ones count double:

```text
k1 = f(t,        x)
k2 = f(t + dt/2, x + dt/2 * k1)
k3 = f(t + dt/2, x + dt/2 * k2)
k4 = f(t + dt,   x + dt   * k3)
x  = x + dt/6 * (k1 + 2*k2 + 2*k3 + k4)
t  = t + dt
```

::figure[One step from the same point on a curved solution. Euler follows the starting slope and ends outside the bend. RK4 samples the slope four times (at the start, twice at the midpoint and at the end) and steps along their weighted average, which lands almost on the curve.]{src="figures/numerical-integration-euler-rk4-step.svg" alt="Two panels showing the same curved solution of a decay, starting at the same point. Left: a single straight Euler step along the starting tangent, ending well below the curve, with the gap marked as the error. Right: four short slope marks labeled k1 at the start, k2 and k3 at the midpoint and k4 at the end, and one step along their weighted average that ends almost exactly on the curve."}

Where do the weights $1, 2, 2, 1$ come from? They look arbitrary, and the simplest case shows they aren't. Suppose the rate depends on time alone, $\dot x = f(t)$, with no $x$ in it. Then taking a step is just integrating $f$ across it. Following a slope doesn't change where the next sample is taken, so $k_2$ and $k_3$ are both simply $f$ at the midpoint, and the RK4 rule becomes

$$x_{n+1} = x_n + \frac{\Delta t}{6}\Big[f(t) + 4f\big(t + \tfrac12\Delta t\big) + f(t + \Delta t)\Big]$$

You've seen that before. It's Simpson's rule from calculus. Simpson's rule weights the midpoint four times as heavily as either end because those are the weights that make it exact for every polynomial up to a cubic, and that's why its error on one step goes as $\Delta t^5$.

So why does RK4 split the midpoint's weight of 4 into two samples of 2? Because once the rate depends on $x$ as well, we need the state at the midpoint to evaluate the slope there, and we don't know it. RK4 estimates it twice, the second time using what it learned from the first, and gives each estimate half the weight.

In general the claim is this: the weights are chosen so that the Taylor series of one RK4 step agrees with the Taylor series of the true solution up to and including the $\Delta t^4$ term. I don't know a short way to see that for an arbitrary $f$, but we can check it on the decay equation, which is done below. One step is then wrong by a term in $\Delta t^5$, and over the $T/\Delta t$ steps of a run the error adds up to order $\Delta t^4$, by the same counting we did for Euler.

:::derivation[One RK4 step on $\dot x = \lambda x$]
Write $z = \lambda\Delta t$ to save writing. Each slope is $\lambda$ times the state at which it's sampled, and each state is the starting value plus the previous slope times part of a step:

$$
\begin{aligned}
k_1 &= \lambda x \\
k_2 &= \lambda\big(x + \tfrac12\Delta t\,k_1\big) = \lambda x\big(1 + \tfrac12 z\big) \\
k_3 &= \lambda\big(x + \tfrac12\Delta t\,k_2\big) = \lambda x\big(1 + \tfrac12 z + \tfrac14 z^2\big) \\
k_4 &= \lambda\big(x + \Delta t\,k_3\big) = \lambda x\big(1 + z + \tfrac12 z^2 + \tfrac14 z^3\big)
\end{aligned}
$$

Each line feeds the one below, and each picks up one more power of $z$. Now add them with weights $1, 2, 2, 1$. Collecting powers of $z$ gives $k_1 + 2k_2 + 2k_3 + k_4 = \lambda x\,(6 + 3z + z^2 + \tfrac14 z^3)$. Multiply by $\Delta t/6$, remember that $\lambda\Delta t = z$, and add the result to $x_n$:

$$x_{n+1} = \Big(1 + z + \frac{z^2}{2} + \frac{z^3}{6} + \frac{z^4}{24}\Big)\,x_n$$

That bracket is the Taylor series of the exact factor $e^{z}$, stopped after the $z^4$ term. Euler's factor, $1 + z$, stopped after the $z$ term. With $z = -0.5$ the bracket gives $0.60677$, which you'll meet again in the example in the next section.

The same factor settles two claims made elsewhere in the lesson. For a decaying mode, $z$ is real and negative, and the factor's magnitude stays below 1 until $z \approx -2.79$; that's the stability limit $\Delta t \approx 2.8\,\tau$ quoted in the rule for choosing a step. For an undamped oscillation, $z = j\omega\Delta t$, and the magnitude works out to about $1 - (\omega\Delta t)^6/144$. That's slightly *less* than 1 on every step, so RK4 loses a little amplitude each step and never gains any. It's the slow energy loss, always of one sign, that the last section of this lesson is about. Since a cycle takes $2\pi/(\omega\Delta t)$ steps, the loss per cycle goes as $(\omega\Delta t)^5$.
:::

## One step, two methods

The decay is a good place to put the two methods side by side on a single step, and a deliberately coarse one, half a time constant.

:::example[One step, two methods]
Take one step of $\Delta t = 0.5$ on $\dot x = -x$ from $x = 1$, with Euler and with RK4. The exact answer is $e^{-0.5} = 0.60653$.

---

**Euler.** The slope at the start is $-1$, and Euler holds it for the whole step, so $x = 1 + 0.5 \times (-1) = 0.5$. The error is $0.107$.

**RK4.** Here $f(t, x) = -x$, so each slope is just minus the value of $x$ wherever it's sampled. Half a step is $0.25$, so the midpoint states are $1 + 0.25\,k_1$ and $1 + 0.25\,k_2$, and the end state is $1 + 0.5\,k_3$:

$$
\begin{aligned}
k_1 &= -1 \\
k_2 &= -(1 + 0.25\,k_1) = -0.75 \\
k_3 &= -(1 + 0.25\,k_2) = -0.8125 \\
k_4 &= -(1 + 0.5\,k_3) = -0.59375
\end{aligned}
$$

Look at how the slopes move: steep at the start, shallower at the midpoint, shallower still at the end, just as the real curve flattens out. Their weighted average is

$$\frac{k_1 + 2k_2 + 2k_3 + k_4}{6} = \frac{-1 - 1.5 - 1.625 - 0.59375}{6} = -0.78646$$

and stepping along it gives $x = 1 + 0.5 \times (-0.78646) = 0.60677$. The error is $0.00024$.

**Comparison.** RK4 did four times the work, and its error is about 440 times smaller, on a step as coarse as half a time constant.
:::

That ratio is why RK4 is the default in engineering simulation, and there are a few more reasons it's so convenient. It needs nothing but the function $f$, so it works on any system you've written in state-space form. It keeps no memory of earlier steps, so it doesn't mind sudden events like staging or engine cutoff, which trip up methods that extrapolate from their last few steps. And for smooth dynamics a modest step already gives more accuracy than the physical model itself deserves: there's no point computing a trajectory to a millimeter from a model whose own inputs are only known roughly.

None of these numbers needs to be taken on faith. In [the lab that follows](lesson:lab-code-integrators) you write Euler and RK4 yourself, in Python, and reproduce them: the error table, this single step, the measured orders, and the Euler orbit that ends more than 900 km high.

```problem
id: rk4-one-step
level: 2
params:
  a: {choice: [2, 4]}
  dt: {choice: [0.25, 0.5]}
  x0: {range: [1, 10], step: 1}
derived:
  k1: -a * x0
  k2: -a * (x0 + dt / 2 * k1)
  k3: -a * (x0 + dt / 2 * k2)
  k4: -a * (x0 + dt * k3)
  sum: k1 + 2 * k2 + 2 * k3 + k4
  avg: (k1 + 2 * k2 + 2 * k3 + k4) / 6
  x1: x0 + dt * avg
  exact: x0 * exp(-a * dt)
  eul: x0 + dt * k1
require: a * dt <= 1
prompt: |
  Take **one** RK4 step of $\Delta t = {{dt}}\,\text{s}$ on $\dot x = -{{a}}\,x$, starting from $x = {{x0}}$. What value of $x$ does it give? (The step is deliberately coarse, so the result won't equal the exact solution.)
answer: x1
tolerance: 0.005
hints:
  - Here $f(t, x) = -{{a}}x$. Work out $k_1$ to $k_4$ in order; each one uses the one before.
  - $k_2 = f(x + \tfrac12\Delta t\,k_1)$, $k_3 = f(x + \tfrac12\Delta t\,k_2)$, $k_4 = f(x + \Delta t\,k_3)$.
solution: |
  Here $f(t, x) = -{{a}}x$, so each slope is $-{{a}}$ times the state where it's sampled. Work down the four in order, each built on the last:

  $$
  \begin{aligned}
  k_1 &= -{{a}} \times {{x0}} = {{k1}} \\
  k_2 &= -{{a}}\,\big({{x0}} + \tfrac12({{dt}})\,k_1\big) = {{k2}} \\
  k_3 &= -{{a}}\,\big({{x0}} + \tfrac12({{dt}})\,k_2\big) = {{k3}} \\
  k_4 &= -{{a}}\,\big({{x0}} + ({{dt}})\,k_3\big) = {{k4}}
  \end{aligned}
  $$

  Then take the one real step, along the weighted average:

  $$\begin{aligned} x_1 &= {{x0}} + {{dt}} \times \frac{k_1 + 2k_2 + 2k_3 + k_4}{6} \\[8pt] &= {{x0}} + {{dt}} \times \frac{ {{sum}} }{6} = {{x1}} \end{aligned}$$

  The exact value is ${{x0}}\,e^{-{{a}} \times {{dt}}} = {{exact:4}}$, and a single Euler step would have given ${{eul}}$. Even on a step this coarse, RK4 comes close.
```

## Energy drift and symplectic steps

An orbit simulation may run for thousands of orbits, and over that many steps a new question takes over. It's no longer only how big each step's error is. It's whether the errors from one step to the next cancel or pile up.

A real orbit keeps its energy. Euler, as we've seen, adds energy on every step. RK4's energy error on each step is tiny, but it always has the same sign, so it piles up too, only slowly. Simulate the 400 km orbit with a 60-second step and RK4 loses 1.7 m of altitude per orbit. That sounds harmless until you run a hundred orbits and find the station 170 m lower, for no physical reason at all.

There's a family of methods built to avoid this. The simplest is **leapfrog**, also called kick-drift-kick, and it's written for mechanics, where the state is a position and a velocity and the acceleration depends on the position:

```text
v = v + dt/2 * a(x)      # half kick: update velocity using the old position
x = x + dt   * v         # drift: move with the new velocity
v = v + dt/2 * a(x)      # half kick again, using the new position
```

Leapfrog is only second order, so step for step it's less accurate than RK4. But it's a [[symplectic-integrator]]: it preserves the geometric structure of frictionless mechanics, and one consequence is that its energy error swings up and down inside a fixed band instead of drifting away. Its error shows up in the timing instead. The simulated body runs a little ahead of the real one, or a little behind, but on an orbit of the right size.

::widget{name="integrator-orbit-drift"}

:::think
Set the figure to 12 steps per orbit. RK4 visibly spirals inward while leapfrog stays on a closed ring, even though RK4 is fourth order and leapfrog only second. How can the lower-order method be the better one here?

---

The order tells you how fast the error shrinks as $\Delta t \to 0$. It says nothing about what kind of error is left over.

The error RK4 leaves behind includes a small, steady loss of energy, and a steady loss accumulates: each orbit starts a little lower than the one before. Leapfrog's energy errors cancel over each orbit, so they don't build up, and what error it does have goes into where the body is along its orbit.

That doesn't make RK4 the worse method in general. For a few orbits at a fine step it's clearly better, as the energy plot at 200 steps per orbit shows. But with a coarse step, or a very long run, the method that respects the conservation law wins.
:::

One more idea completes the toolkit. Raise the eccentricity in the figure and all three methods suffer, because the body now moves several times faster at its closest approach, and a step that was fine far out is much too coarse there. **Adaptive** methods handle this by estimating their own error on every step, usually by comparing two Runge–Kutta formulas of different order, and shrinking or stretching $\Delta t$ to hold that error at a tolerance you choose. The default solvers in MATLAB (`ode45`) and SciPy (`solve_ivp`) work this way.

:::rule[What is used where]
- **Vehicle dynamics and control loops:** fixed-step RK4. The cost is predictable, and the step can be matched to the clock of the control computer.
- **Precise orbit prediction over days:** high-order adaptive methods.
- **Very long runs of frictionless dynamics** (planetary systems, many-body problems): symplectic methods.
- **Rarely worth it:** forward Euler. With a very small step it can be accurate enough, but RK4 almost always gives more accuracy for less work.
:::

```problem
id: month-in-orbit
level: 3
cases:
  - {h: 400, a: 55.2, b: 1.72, c: 0.226}
  - {h: 550, a: 47.8, b: 1.49, c: 0.196}
  - {h: 800, a: 38.0, b: 1.18, c: 0.156}
params:
  days: {choice: [20, 30, 45, 60, 90]}
  L: {choice: [5, 10, 20, 50]}
derived:
  r: 6371 + h
  P: 2 * pi * sqrt((r * 1000)^3 / 3.986e14)
  Pmin: P / 60
  N: days * 1440 / Pmin
  each: L / N
  ratio: b / a
  fold: a / b
  shrink: each / b
  dt: 60 * shrink^0.2
prompt: |
  A team wants to know how quickly the thin air at ${{h}}\,\text{km}$ brings a satellite down. Before they switch the drag on, they run their simulation without it, for a circular orbit, where the altitude shouldn't change at all. It steps with RK4, and they try three steps.

  | Step (s) | Altitude lost per orbit (m) |
  |:--:|:--:|
  | 120 | {{a}} |
  | 60 | {{b}} |
  | 40 | {{c}} |

  The real run will cover ${{days}}$ days, and they don't want the integrator to be responsible for more than ${{L}}\,\text{m}$ of whatever altitude is lost. What's the longest step you'd let them use?
answer: dt
unit: s
tolerance: 0.04
hints:
  - How many times does the satellite go around in that many days? You know its altitude, and [gravitation](lesson:gravitation) gives you the period.
  - Don't assume how the loss depends on the step. The table shows you.
solution: |
  The limit is on the whole run and the table is per orbit, so first count the orbits. At $r = 6{,}371 + {{h}} = {{r}}\,\text{km}$ the [circular orbit](lesson:gravitation) takes

  $$2\pi\sqrt{\frac{r^3}{\mu}} \approx {{Pmin:3}}\,\text{minutes}$$

  and ${{days}}$ days hold about ${{N:3}}$ of those. So each orbit may lose ${{L}}/{{N:3}} \approx {{each:3}}\,\text{m}$.

  Next, how does the loss depend on the step? Doubling it from 60 to 120 s multiplies the loss by ${{a}}/{{b}} \approx {{fold:3}}$, which is $2^5$. So this loss goes as the fifth power of the step. (RK4's error over a fixed time goes as the fourth. The energy it loses is one power better.) From the 60 s row,

  $$\Delta t = 60 \times \left(\frac{ {{each:3}} }{ {{b}} }\right)^{1/5} \approx {{dt:3}}\,\text{s}$$

  The fifth power is kind to us: a loss a hundred times smaller only costs a step 2.5 times shorter. If they were going to run for years I'd stop shaving the step and change to a method that doesn't drift.
```

You'll use all of this directly in [the orbit sandbox](lesson:lab-orbit-sandbox), where you can switch the integrator from RK4 to Euler and watch the orbit grow, and again when [propagating attitude](lesson:angular-velocity-kinematics).

:::recap
- Any system written as $\dot{\mathbf{x}} = f(t, \mathbf{x})$ can be advanced step by step. Euler assumes the slope stays constant over the step: $\mathbf{x} \leftarrow \mathbf{x} + \Delta t\,f$.
- A method of order $p$ has an error proportional to $\Delta t^p$. Euler is of order 1; RK4 is of order 4, for four evaluations of $f$ per step.
- Too large a step can make a simulation unstable, not only inaccurate. Euler needs $\Delta t < 2\tau$ for the fastest decaying mode and is unstable for every undamped oscillation.
- Choose the step from the fastest dynamics ($\tau_\text{min}/10$, or 20 steps per period), then check it by halving and confirming the answer doesn't change.
- Over long runs, what matters is whether errors accumulate. Symplectic methods such as leapfrog keep the energy error bounded, and adaptive methods take small steps where they're needed.
:::

```problem
id: choose-an-integrator
type: self
level: 2
prompts:
  - |
    You have three simulations to build. For each one, say which kind of integrator you'd choose and why, in a sentence or two:

    1. a 10-minute powered ascent with thrust, drag and a 50 Hz control loop;
    2. the stability of a constellation's orbits over ten million orbits, with gravity only;
    3. a single highly eccentric transfer orbit that has to be predicted to within a few meters.
  - |
    A colleague simulates a satellite with fixed-step RK4 and reports that its orbit decays by a few hundred meters over several months, "so there must be more drag than we thought". The model contains no drag at all. Explain what's happening, how you'd confirm it, and what you'd change.
rubric:
  - |
    The three simulations: fixed-step RK4 suits the short, driven ascent with its control loop; the step is tied to the fastest dynamics and checked by halving
  - |
    The three simulations: the ten million frictionless orbits call for a symplectic method (for example leapfrog), because its energy error stays bounded while RK4's accumulates
  - |
    The three simulations: the eccentric orbit predicted to a few meters calls for an adaptive (error-controlled) method, which takes small steps near closest approach
  - |
    The colleague's satellite: a decay that appears in a drag-free model is RK4's energy drift, small but always of one sign; halving the step makes the "decay" shrink sharply, and a smaller step or a symplectic or adaptive method cures it
solution: |
  **If you were asked about the three simulations.** (1) Fixed-step RK4. The run is short and the dynamics are driven and dissipative, with thrust and drag, so there's no conserved quantity for a symplectic method to protect, and a fixed step can be matched to the 50 Hz control loop. Choose the step from the fastest dynamics and confirm it by halving. (2) A symplectic method such as leapfrog. Over ten million orbits any steady energy error would build up into a spurious decay or growth, while a symplectic method keeps the energy error bounded. (3) An adaptive, error-controlled method. The body moves much faster near closest approach, so the step has to shrink there and can stretch out elsewhere.

  **If you were asked about the colleague's satellite.** There's no drag in the model, so a steady loss of altitude can only be coming from the integrator. RK4's energy error is small but always of one sign, so it accumulates from one orbit to the next. To confirm it, rerun with half the step. A real physical effect wouldn't change, but an RK4 artifact shrinks sharply (the energy loss per orbit falls roughly as the fifth power of the step). The fix is a smaller step, or a symplectic or higher-order adaptive method.
```
