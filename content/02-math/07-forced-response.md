---
id: forced-response
title: Forced Response, Steps and Resonance
summary: What a second-order system does when something pushes on it, worked out for a force switched on suddenly and for a force that oscillates, as far as the resonant peak.
minutes: 100
prereqs:
  - second-order-odes
  - circular-motion
exercises:
  - second-order-odes
  - first-order-odes
  - circular-motion
objectives:
  - Find particular solutions for constant, steadily growing and sinusoidal forcing
  - Predict overshoot, rise time and settling time from $\zeta$ and $\omega_n$
  - Compute the steady-state amplitude and phase as functions of the forcing frequency
  - Explain resonance and what damping does to it
  - Judge whether a sudden load or a short burst of shaking is too much for a structure
practice:
  - finish-the-step-test
  - spec-to-omega
  - sudden-start
  - chase-the-pitch-program
  - two-wheel-speeds
  - short-burst
  - quiet-at-both-ends
terms:
  - particular-solution
  - step-response
  - overshoot
  - settling-time
  - frequency-response
  - rise-time
  - transient-response
notes: "These specs (overshoot, settling time) return in control design. Widget: frequency response
  magnitude/phase with zeta slider, plus step response. Rocket example: structural mode excited by engine thrust
  oscillation (pogo)."
---

Several Saturn V flights suffered from pogo, a violent shaking along the length of the vehicle, at about five cycles per second during the first-stage burn and faster during the second. On Apollo 13 it got bad enough that the center engine of the second stage shut itself down early. Nothing had broken, and the engines were doing what they'd been told to do. Their thrust carried a small oscillation, and the vehicle, which stretches and squeezes along its length like a very long spring, happened to have a natural frequency close to the frequency of that oscillation.

In the [last lesson](lesson:second-order-odes) the system was left alone: we gave it a start and watched it ring down. A rocket is never left alone. Its engines push on it the whole time, and the push isn't perfectly steady. So the equation of motion, $m\ddot x + c\dot x + kx$, no longer equals zero. It equals the force, and two kinds of force cover most of what matters. One is a constant force switched on suddenly, which is called a *step*. The other is a steady oscillating force, a *sinusoid*. The step is where overshoot comes from, and the sinusoid is how a small force, repeated at the wrong frequency, can shake a rocket apart.

## The step response

Take the standard system from the last lesson and switch on a constant force at $t = 0$. I'd like the answer to come out as a fraction of where the force finally leaves the system, so I'll write the right-hand side as $\omega_n^2$ times a number $u$:

$$\ddot x + 2\zeta\omega_n\dot x + \omega_n^2\,x = \omega_n^2\,u, \qquad u = 1\ \text{for } t \ge 0$$

Why $\omega_n^2u$? For a mass on a spring the equation starts life as $m\ddot x + c\dot x + kx = F$, and dividing by $m$ turns the force side into $F/m$. Since $\omega_n^2 = k/m$, that's the same as $\omega_n^2\,(F/k)$. So $u = F/k$, which is the static deflection, how far the spring would stretch if you put the same force on slowly. Setting $u = 1$ just means we measure $x$ in units of that deflection.

How do you solve an equation with something on the right? The homogeneous solution from the last lesson,

$$x_h = e^{-\sigma t}\left(A\cos\omega_dt + B\sin\omega_dt\right)$$

makes the left side exactly zero, so on its own it can never produce the $\omega_n^2$ on the right. We need, first, some function that does. It doesn't matter which one. Any single solution of the forced equation will do, and it's called a [[particular-solution|particular solution]]. For a constant force the obvious thing to try is a constant, $x_p$. All its derivatives vanish, so the equation shrinks to $\omega_n^2x_p = \omega_n^2$, and $x_p = 1$. That's the new rest position the force pushes the system to, the [[steady-state|steady state]], and you could have guessed it.

But $x_p = 1$ can't be the whole answer, because it sits at 1 from the start, and we want a mass that starts at rest at 0. This is where the homogeneous solution comes back in. The equation is linear, so if we add $x_h$ to $x_p$, the left side gives $0$ from the one plus $\omega_n^2$ from the other, which is still right. Adding it costs nothing, and it brings two free constants, exactly what two starting conditions need. So in the underdamped case

$$x = 1 + e^{-\sigma t}\left(A\cos\omega_dt + B\sin\omega_dt\right)$$

What's left is to settle $A$ and $B$, and the last lesson did that once and for all, for a solution that starts at $x_0$ with velocity $v_0$: $A = x_0$ and $B = (v_0 + \sigma x_0)/\omega_d$. But mind which solution that was. It was the one with nothing pushing.

:::think
The mass is at rest at $x = 0$ when the force comes on. Find the two constants and write down the whole response.

```formula
lhs: x(t)
answer: 1 - exp(-sigma * t) * (cos(wd * t) + sigma / wd * sin(wd * t))
vars: [sigma, wd, t]
symbols: {wd: \omega_d}
catch:
  - answer: 1 - exp(-sigma * t) * cos(wd * t)
    say: Right place, wrong speed. Differentiate this at t = 0 and see whether the mass is at rest.
  - answer: "1"
    say: With the total start put in for both constants there's nothing left but the 1, and that isn't zero at t = 0. Which part of the solution has to make up the difference?
  - answer: 1 - exp(-sigma * t) * (cos(wd * t) - sigma / wd * sin(wd * t))
    say: Check the sign of B. The starting value of the transient is negative, and it goes into B as well as A.
```

---

Fit the start, $x(0) = 0$ and $\dot x(0) = 0$. The constant 1 has no velocity, so the transient part has to start from rest too, and it has to start at $x(0) - 1 = -1$ so that the total starts at zero. So in the last lesson's formulas put $x_0 = -1$ and $v_0 = 0$, and $A = -1$ and $B = -\sigma/\omega_d$. Take the minus sign out in front of the bracket and you have

$$x(t) = 1 - e^{-\sigma t}\left(\cos\omega_dt + \frac{\sigma}{\omega_d}\sin\omega_dt\right)$$
:::

:::key[The step response, underdamped]
$$x(t) = 1 - e^{-\sigma t}\left(\cos\omega_dt + \frac{\sigma}{\omega_d}\sin\omega_dt\right),\qquad \sigma = \zeta\omega_n,\ \ \omega_d = \omega_n\sqrt{1 - \zeta^2}$$

The response rises toward the static value, overshoots it, and then oscillates about it with a shrinking amplitude. The decaying part is the [[transient-response]], what's left after it has gone is the steady state, and the whole curve is the [[step-response]].
:::

:::think
A weight $mg$ is hung on a spring by letting go of it suddenly. Under that weight the spring's static stretch would be $x_s = mg/k$. With no damping at all, how far does the weight fall before it first turns back?

---

With $\zeta = 0$ there's no decay: $\sigma = 0$, $\omega_d = \omega_n$, and the bracket is just $\cos\omega_nt$. So the step response is $x_s(1 - \cos\omega_nt)$. The cosine swings down to $-1$, which makes the largest value $2x_s$. The weight falls to **twice** the static stretch, comes back up to where it started, and goes on oscillating about $x_s$ forever.

Damping takes some of the excess off. But it's worth taking in what this says: a load that's applied suddenly can stress a structure up to twice as much as the same load put on gradually. That's why loads are ramped up slowly in tests, and why factors of 2 show up when structures are designed for dynamic loads.
:::

## Overshoot and settling time

Someone designing a control loop doesn't usually want the whole curve. They want a few numbers off it that can go in a specification: how far past the target it goes, how soon it gets there, and how long it takes to calm down. Four numbers do this, and they depend on nothing but $\zeta$ and $\omega_n$.

Start with how far past it goes, the [[overshoot]]. The peak is where the curve stops rising, where $\dot x = 0$, so we need the derivative of the step response. Use the product rule on $-e^{-\sigma t}$ times the bracket. Differentiating the envelope brings down a $-\sigma$, which meets the minus sign in front, so the first piece is $+\sigma e^{-\sigma t}\left(\cos\omega_dt + \tfrac{\sigma}{\omega_d}\sin\omega_dt\right)$. Differentiating the bracket gives the second piece, $-e^{-\sigma t}\left(-\omega_d\sin\omega_dt + \sigma\cos\omega_dt\right)$. Now add them and look at the cosines: $\sigma\cos\omega_dt$ from the first piece and $-\sigma\cos\omega_dt$ from the second. They cancel. The sines collect:

$$\dot x = e^{-\sigma t}\left(\frac{\sigma^2}{\omega_d} + \omega_d\right)\sin\omega_dt = e^{-\sigma t}\,\frac{\sigma^2 + \omega_d^2}{\omega_d}\,\sin\omega_dt$$

Put in $\sigma^2 + \omega_d^2 = \omega_n^2$ from the root triangle of the last lesson, and $\omega_d = \omega_n\sqrt{1 - \zeta^2}$ underneath, and this tidies up to

$$\dot x = \frac{\omega_n}{\sqrt{1 - \zeta^2}}\,e^{-\sigma t}\sin\omega_dt$$

That's zero at $t = 0$, as it should be, since we started from rest.

:::think
Find the first moment after that at which the curve stops rising, and put it into the step response. By what fraction of the final value does the peak go past it? Write the answer with $\zeta$ and nothing else.

```formula
lhs: M_p
answer: exp(-pi * zeta / sqrt(1 - zeta^2))
vars: [zeta]
catch:
  - answer: 1 + exp(-pi * zeta / sqrt(1 - zeta^2))
    say: That's the height of the peak. The overshoot is only the part above the final value.
  - answer: exp(-(2 * pi) * zeta / sqrt(1 - zeta^2))
    say: You've gone a whole cycle, and there the curve is at the bottom of its first dip. When is the sine first zero again?
  - answer: exp(-pi * zeta)
    say: Close, for light damping. The peak comes at a time set by the damped frequency, and that isn't the natural one.
```

---

It's next zero when $\omega_dt = \pi$, so the peak time is $t_p = \pi/\omega_d$. At that moment $\cos\omega_dt = -1$ and $\sin\omega_dt = 0$, so the bracket is $-1$ and $x(t_p) = 1 + e^{-\sigma\pi/\omega_d}$. Everything above 1 is overshoot. Write out its exponent, $\sigma\pi/\omega_d = \zeta\omega_n\pi/(\omega_n\sqrt{1 - \zeta^2})$, and the $\omega_n$ cancels. The fractional overshoot is

$$M_p = \exp\!\left(-\frac{\pi\zeta}{\sqrt{1 - \zeta^2}}\right)$$
:::

Look at what dropped out. The overshoot depends on $\zeta$ **alone**, and $\omega_n$ has nothing to do with it. A fast system and a slow one with the same $\zeta$ overshoot by the same fraction; the fast one just does it sooner. That's handy for a designer, because it means $\zeta$ can be chosen for the overshoot and then $\omega_n$ chosen, separately, for the speed.

Next, how long the response takes to calm down, the [[settling-time]]. The oscillation lives inside the envelope $e^{-\zeta\omega_nt}$, and it's the envelope that tells us when the wiggles have gotten small. The usual tolerance is a band of $\pm2\%$ around the final value, so we want $e^{-\zeta\omega_nt} \approx 0.02$. Take logarithms: $\zeta\omega_nt \approx \ln 50 = 3.9$, so

$$t_s \approx \frac{4}{\zeta\omega_n}$$

The envelope's time constant is $1/(\zeta\omega_n)$, so this is four time constants, the same $4\tau$ rule as for a [first-order system](lesson:first-order-odes), where $e^{-4} = 1.8\%$ of the gap is left.

The last is how quickly the response gets going, the [[rise-time]], defined as the time it takes to go from 10% to 90% of the final value. I don't know a simple closed form for it, and nobody uses one. It's of order $1/\omega_n$, and it gets longer as $\zeta$ goes up, since more damping holds back the first rise.

The settling time came from the envelope rather than the curve itself, so it's worth comparing these estimates against the exact response. The table does that, with time measured in units of $1/\omega_n$ (divide by $\omega_n$ to get seconds).

| $\zeta$ | Overshoot | 10–90% rise time | 2% settling time | $4/\zeta$ |
|:--:|:--:|:--:|:--:|:--:|
| 0.1 | 72.9% | 1.1 | 38.4 | 40 |
| 0.2 | 52.7% | 1.2 | 19.6 | 20 |
| 0.3 | 37.2% | 1.3 | 11.2 | 13.3 |
| 0.5 | 16.3% | 1.6 | 8.1 | 8 |
| 0.7 | 4.6% | 2.1 | 6.0 | 5.7 |
| 1.0 | 0% | 3.4 | 5.8 | 4 |

A few things in it are worth a look. The overshoot falls away fast once $\zeta$ passes 0.5, and at 0.7 it's 4.6%, the "about 5%" the last lesson promised. The estimate $4/(\zeta\omega_n)$, in the last column, is within about 20% up to $\zeta = 0.7$ but optimistic at $\zeta = 1$, where it says 4 and the truth is 5.8. There's no oscillation left for the envelope to describe at critical damping, and the $te^{-\omega_nt}$ that comes with the double root takes longer to die away. And the shortest 2% settling time isn't at $\zeta = 1$ at all. It's near $\zeta = 0.8$, where the response overshoots a little but the overshoot stays inside the band, so the response counts as settled the first time it gets close. For a band of $\pm5\%$ the best is about 0.7, which is one reason for the usual design target of $\zeta \approx 0.7$. The others are that the overshoot there is only about 5%, and that $1/\sqrt2$ is the damping at which the resonance peak has just disappeared.

```problem
id: finish-the-step-test
level: 1
params:
  os: {range: [10, 40], step: 2}
  tp: {range: [60, 240], step: 10}
derived:
  L: ln(100 / os)
  sg: 1000 * L / tp
  t: 1000 * ln(100) / sg
  t2: 4000 / sg
  ts: t / 1000
prompt: |
  This one is half done, and you finish it.

  A gimbal actuator is told to jump to a new angle, and its motion is recorded. It goes ${{os}}\%$ of the step past the new angle, and it's at its farthest ${{tp}}\,\text{ms}$ after the command. How long after the command is it until the swing about the new angle has shrunk to 1% of the step? Use the envelope $e^{-\sigma t}$.

  **First,** the peak comes at $t_p = \pi/\omega_d$, and the overshoot is $e^{-\sigma\pi/\omega_d}$. So the overshoot is just the envelope at the time of the peak, $e^{-\sigma t_p}$.

  **Second,** take the logarithm: $\sigma t_p = \ln(100/{{os}}) = {{L:4}}$.

  **Third,** find $\sigma$, and then the time the envelope needs.
answer: t
unit: ms
tolerance: 0.03
hints:
  - The $4/(\zeta\omega_n)$ of the lesson is for 2%. What takes the place of the 4 here?
solution: |
  The second line gives $\sigma = {{L:4}}/{{tp}}$ per millisecond, which is ${{sg:4}}\,\text{s}^{-1}$. The envelope is down to 1% when $e^{-\sigma t} = 0.01$, so

  $$t = \frac{\ln 100}{\sigma} = \frac{4.605}{ {{sg:4}} } \approx {{ts:3}}\,\text{s}$$

  or about ${{t:3}}\,\text{ms}$. For a 2% band it would be about ${{t2:3}}\,\text{ms}$. We never needed $\zeta$ or $\omega_n$ separately. Two readings off the record, one height and one time, were enough.
```

```problem
id: sudden-start
level: 2
params:
  m: {range: [30, 60], step: 5}
  a: {range: [10, 16], step: 1}
  z: {range: [0.02, 0.08], step: 0.01}
  f: {range: [15, 40], step: 5}
  q: {choice: [1.4, 1.55, 1.65, 2.1, 2.2, 2.3]}
derived:
  st: m * a
  R: round(q * st, -1)
  Mp: exp(-pi * z / sqrt(1 - z ^ 2))
  fac: 1 + Mp
  pk: st * fac
  room: R - pk
require: abs(room) > 25
prompt: |
  An upper stage coasts, weightless, and then lights its engine. The thrust comes up in a few milliseconds and pushes the stage forward at a steady ${{a}}\,\text{m/s}^2$.

  A battery of ${{m}}\,\text{kg}$ is held by a strut that gives a little, like a spring. With the battery on it the strut rings at ${{f}}\,\text{Hz}$, with a damping ratio of ${{z}}$. The strut has been pulled in a testing machine, slowly, and it broke at ${{R}}\,\text{N}$.

  How much strength is left at the worst moment, in newtons? Make it negative if the strut breaks.
answer: room
unit: N
abs: 14
hints:
  - Once everything has settled, what force does the strut need to carry to push the battery along with the stage?
  - The force came on all at once, compared with one cycle of the strut. What does the battery do before it settles?
solution: |
  In the long run the strut has to push the battery along at ${{a}}\,\text{m/s}^2$, which takes $F = ma = {{m}} \times {{a}} = {{st}}\,\text{N}$. That's all a slow test would show you, and the strut can take it easily.

  But the thrust comes up in a few milliseconds, and one cycle of the strut at ${{f}}\,\text{Hz}$ takes much longer than that. So to the battery it's a step, and a step response goes past its final value by

  $$M_p = e^{-\pi\zeta/\sqrt{1 - \zeta^2}} \approx {{Mp:3}}$$

  At the first peak the strut is stretched $1 + {{Mp:3}}$ times as far as it will be in the end, and it carries that much more force:

  $$ {{st}} \times {{fac:4}} \approx {{pk:4}}\,\text{N}, \qquad {{R}} - {{pk:4}} \approx {{room:3}}\,\text{N}$$

  A negative number means the strut breaks at ignition, with a load on it that the drawing calls safe. Damping this light gives you almost the full factor of 2, so that's the factor I'd design with. The frequency mattered only for deciding that the start was sudden.
```

```problem
id: overshoot-from-zeta
level: 1
quick: true
params:
  zeta: {range: [0.1, 0.8], step: 0.05}
derived:
  ex: pi * zeta / sqrt(1 - zeta ^ 2)
  os: 100 * exp(-ex)
prompts:
  - |
    A second-order system has $\zeta = {{zeta}}$. What is the percentage overshoot of its step response?
  - |
    A pitch loop is designed with a damping ratio of ${{zeta}}$. By what percentage does its response to a step command overshoot?
answer: os
unit: "%"
hints:
  - The overshoot is $M_p = \exp\!\left(-\pi\zeta/\sqrt{1 - \zeta^2}\right)$, and it needs nothing but $\zeta$.
solution: |
  The overshoot formula needs only the damping ratio:

  $$M_p = \exp\!\left(-\frac{\pi\times{{zeta}}}{\sqrt{1 - {{zeta}}^2}}\right) = e^{ -{{ex:4}} }$$

  which is ${{os:3}}\%$. Notice that you weren't given $\omega_n$, and didn't need it: the overshoot depends only on $\zeta$.
```

```problem
id: zeta-from-overshoot
level: 2
params:
  os: {range: [5, 40], step: 5}
derived:
  mp: os / 100
  L: ln(mp)
  Lm: -L
  zeta: -L / sqrt(pi ^ 2 + L ^ 2)
prompt: |
  A step test shows a peak overshoot of ${{os}}\%$. What is the damping ratio of the system?
answer: zeta
tolerance: 0.03
hints:
  - Take the natural logarithm of $M_p = \exp(-\pi\zeta/\sqrt{1-\zeta^2})$, then square both sides and solve for $\zeta^2$.
solution: |
  Write the overshoot as a fraction and take its logarithm, which has to equal the exponent: $\ln M_p = \ln({{mp}}) = {{L:4}} = -\dfrac{\pi\zeta}{\sqrt{1 - \zeta^2}}$. To get $\zeta$ out from under the square root, square both sides and multiply through by $1 - \zeta^2$, which gives $(\ln M_p)^2(1 - \zeta^2) = \pi^2\zeta^2$. Collect the $\zeta^2$ terms on one side and take the root:

  $$\zeta = \frac{-\ln M_p}{\sqrt{\pi^2 + (\ln M_p)^2}} = \frac{ {{Lm:4}} }{\sqrt{\pi^2 + {{Lm:4}}^2}} = {{zeta:3}}$$
```

## A pitch loop to a specification

Here's how those numbers get used. The overshoot depends only on $\zeta$ and the settling time on $\zeta\omega_n$, so a specification of the two pins down both $\zeta$ and $\omega_n$, and a calculation in the other direction tells you what a given design will do.

:::example[A pitch loop]
The pitch controller of a small rocket makes the vehicle behave as $\ddot\theta + 2\zeta\omega_n\dot\theta + \omega_n^2\theta = \omega_n^2\theta_c$, with $\omega_n = 2\,\text{rad/s}$ and $\zeta = 0.7$. A pitch step of $10^\circ$ is commanded. What are the overshoot, the peak time and the settling time?

---

The overshoot needs only $\zeta$, and from the table we expect about 5%:

$$M_p = \exp\!\left(-\dfrac{\pi\times0.7}{\sqrt{1 - 0.49}}\right) = \exp(-3.08) = 0.046$$

or 4.6%, so the vehicle swings to $10^\circ \times 1.046 = 10.46^\circ$ before it comes back.

The peak time needs the damped frequency, $\omega_d = 2\sqrt{0.51} = 1.43\,\text{rad/s}$. Then $t_p = \pi/1.43 = 2.2\,\text{s}$.

The settling time is $t_s \approx 4/(0.7\times2) = 2.9\,\text{s}$. The table's exact 2% value at $\zeta = 0.7$ is $6.0/\omega_n = 3.0\,\text{s}$, so the estimate is close.

Suppose we want the response twice as fast with the same overshoot. The overshoot depends only on $\zeta$, so we keep $\zeta$ and double $\omega_n$, and $t_s$ drops to about $1.5\,\text{s}$. It isn't free, though. The command enters the equation multiplied by $\omega_n^2$, so doubling $\omega_n$ asks for four times the angular acceleration at the start, and the actuator has to work that much harder. A gimbal can swing the nozzle only so far, too (a typical limit is $\pm8^\circ$).
:::

```problem
id: spec-to-omega
level: 3
params:
  os: {choice: [5, 10, 15, 20]}
  ts: {range: [1, 6], step: 0.5}
derived:
  L: ln(os / 100)
  zeta: -L / sqrt(pi ^ 2 + L ^ 2)
  wn: 4 / (zeta * ts)
prompt: |
  A pitch loop must have a step overshoot of ${{os}}\%$ and a 2% settling time of ${{ts}}\,\text{s}$. Treating it as a standard second-order system, what natural frequency $\omega_n$ (in rad/s) does it need?
answer: wn
unit: rad/s
tolerance: 0.04
hints:
  - The overshoot alone fixes $\zeta$, through $\zeta = -\ln M_p/\sqrt{\pi^2 + \ln^2M_p}$.
  - Then use $t_s \approx 4/(\zeta\omega_n)$ to find $\omega_n$.
solution: |
  The two specifications come apart neatly, because the overshoot depends only on $\zeta$. So the overshoot gives the damping ratio first: $\ln({{os}}/100) = {{L:4}}$, so $\zeta = {{zeta:4}}$.

  With $\zeta$ known, the settling time gives the natural frequency. Since $t_s \approx 4/(\zeta\omega_n)$,

  $$\omega_n = \frac{4}{\zeta\,t_s} = \frac{4}{ {{zeta:4}}\times{{ts}} } = {{wn:3}}\,\text{rad/s}$$

  In the root plane, the overshoot fixes the *angle* of the roots and the settling time fixes how far to the left they have to sit.
```

```problem
id: chase-the-pitch-program
level: 3
params:
  q: {range: [0.5, 1.2], step: 0.1}
  w: {range: [1, 2], step: 0.1}
  lim: {range: [0.6, 1.2], step: 0.1}
  fb: {range: [0.9, 1.8], step: 0.1}
derived:
  lag: 1.4 * q / w
  lo: 1.4 * q / lim
  hi: 2 * pi * fb / 5
  room: hi - lo
require: abs(room) > 0.12
prompt: |
  On the way up a rocket has to tip over slowly and steadily, so the commanded pitch angle isn't a step. It's a ramp, $\theta_c = \dot\theta_c\,t$, with $\dot\theta_c$ a constant rate. The pitch loop makes the vehicle behave as

  $$\ddot\theta + 2\zeta\omega_n\dot\theta + \omega_n^2\,\theta = \omega_n^2\,\theta_c$$
steps:
  - ask: |
      Once the transient has died away, how far does the vehicle trail behind the command? Call the rate $q$.
    lhs: \theta_c - \theta
    answer: 2 * zeta * q / wn
    vars: {zeta: [0.4, 1], q: [0.3, 2], wn: [0.5, 3]}
    symbols: {wn: \omega_n}
    catch:
      - {answer: 2 * zeta / wn, say: "That's how late the vehicle is, in seconds. How many degrees is it behind?"}
      - {answer: -2 * zeta * q / wn, say: "Check the sign. The vehicle is behind, so the command is the larger of the two."}
      - {answer: q / wn, say: "Look at the damping term again. It's multiplied by the rate, and it has a factor of its own in front."}
      - {answer: q / (zeta * wn), say: "That's the rate times the time constant of the envelope, which tells you how the transient dies. Put a trial solution into the equation instead."}
    hints:
      - You need a particular solution for a ramp. Try a ramp that trails by a constant, $\theta = qt - b$.
      - Its first derivative is $q$ and its second is zero.
    solution: |
      The command is a ramp, so try a ramp that's behind by a fixed amount, $\theta = qt - b$. Then $\dot\theta = q$ and $\ddot\theta = 0$, and the equation becomes

      $$2\zeta\omega_n\,q + \omega_n^2\,(qt - b) = \omega_n^2\,qt \qquad\Longrightarrow\qquad b = \frac{2\zeta q}{\omega_n}$$

      The first-order sensor that followed a ramp was behind by the rate times $\tau$. Here $2\zeta/\omega_n$ plays the part of $\tau$.
  - ask: |
      The command turns at ${{q}}^\circ$ a second, and the loop has $\zeta = 0.7$ and $\omega_n = {{w:.1f}}\,\text{rad/s}$. How many degrees behind is the vehicle?
    answer: lag
    unit: °
    solution: |
      $$b = \frac{2 \times 0.7 \times {{q}} }{ {{w:.1f}} } \approx {{lag:3}}^\circ$$
  - ask: |
      Every degree of lag is a degree that the rocket meets the air at an angle, and the structures group allows ${{lim}}^\circ$ of it at that same rate. The rocket's body also bends, at ${{fb:.1f}}\,\text{Hz}$, and to keep the controller from shaking it you must hold $\omega_n$ to one fifth of the bending frequency at most. Keep $\zeta = 0.7$.

      How much room is there between the lowest $\omega_n$ that satisfies the first group and the highest that satisfies the second? Make it negative if there's no such $\omega_n$.
    answer: room
    unit: rad/s
    abs: 0.05
    hints:
      - The first limit asks for a fast loop and the second for a slow one. Find each.
      - The bending frequency is in hertz.
    solution: |
      The lag gets smaller as the loop gets faster, so the first limit sets a floor:

      $$\omega_n \ge \frac{2\zeta q}{ {{lim}}^\circ} = \frac{1.4 \times {{q}} }{ {{lim}} } \approx {{lo:3}}\,\text{rad/s}$$

      The bending sets a ceiling. In radians per second it's

      $$\omega_n \le \frac{2\pi \times {{fb:.1f}} }{5} \approx {{hi:3}}\,\text{rad/s}$$

      The room is about ${{room:.2f}}\,\text{rad/s}$. If that's negative you can't fix it with $\omega_n$. You could tip over more slowly, stiffen the body, or do what's usually done, which is to let the controller see the ramp coming. The rate is known in advance, after all, so the command can simply be sent early by $2\zeta/\omega_n$.
```

## Sinusoidal forcing: the frequency response

Now the other kind of force, a steady push and pull: $m\ddot x + c\dot x + kx = F_0\cos\Omega t$. In standard form, with $U = F_0/k$ the static deflection under the peak force,

$$\ddot x + 2\zeta\omega_n\dot x + \omega_n^2x = \omega_n^2\,U\cos\Omega t$$

You've seen this problem before. In the [oscillations lesson](lesson:oscillations) we drew the forces as arrows rotating together, found that they close a right triangle, and got the amplitude from Pythagoras:

$$\frac{X}{F_0/k} = \frac{1}{\sqrt{(1 - r^2)^2 + (2\zeta r)^2}}, \qquad r = \frac{\Omega}{\omega_n}$$

Here I'd like to get there again by algebra, with complex numbers. It gives us the phase at the same time as the amplitude, and it's the way it's done from here on in the book, where the systems get too complicated to draw.

Once the transient has died away (it's the homogeneous solution again, decaying at $\sigma$), the system moves at the *driving* frequency $\Omega$, not at its own $\omega_n$. So we assume the answer is a sinusoid at $\Omega$, with an amplitude and a phase we don't know yet, and let [phasors](lesson:complex-numbers) do the algebra. Write $x = \operatorname{Re}\{Xe^{j\Omega t}\}$, where the complex number $X$ holds both the amplitude and the phase. Differentiating $e^{j\Omega t}$ brings down a factor of $j\Omega$, so each $d/dt$ becomes multiplication by $j\Omega$: $\dot x$ becomes $j\Omega X$, and $\ddot x$ becomes $(j\Omega)^2X$. The differential equation turns into an ordinary algebraic one:

$$\left[(j\Omega)^2 + 2\zeta\omega_n(j\Omega) + \omega_n^2\right]X = \omega_n^2\,U$$

Divide through by $\omega_n^2$. The first term becomes $(j\Omega/\omega_n)^2 = -r^2$, the middle one $2j\zeta\Omega/\omega_n = 2j\zeta r$, and the last one 1, and solving for $X/U$,

$$\frac{X}{U} = \frac{1}{1 - r^2 + 2j\zeta r}$$

This complex ratio is the [[frequency-response]]. Its magnitude is the **amplitude ratio**, or **gain**, how many times bigger the oscillation is than the static deflection, and its angle is the **phase**. Both come straight from the denominator $1 - r^2 + 2j\zeta r$. The magnitude of a reciprocal is the reciprocal of the magnitude, and the magnitude of the denominator is $\sqrt{(1 - r^2)^2 + (2\zeta r)^2}$ by Pythagoras, so the amplitude ratio is exactly what the triangle gave us. The angle of a reciprocal is minus the angle, so the response lags the force by the angle of the denominator. That's the new part:

:::key[Steady-state response to a sinusoid]
$$\left|\frac XU\right| = \frac{1}{\sqrt{(1 - r^2)^2 + (2\zeta r)^2}}, \qquad \text{phase lag } \phi = \operatorname{atan2}\!\left(2\zeta r,\ 1 - r^2\right)$$

The output follows the force at the same frequency, with this amplitude, lagging it by $\phi$, which lies between $0^\circ$ and $180^\circ$.
:::

The $\operatorname{atan2}$ is there because the real part $1 - r^2$ goes negative above the natural frequency, and an ordinary arctangent of $2\zeta r/(1 - r^2)$ would then put the angle in the wrong quadrant.

:::think
Put $r = 1$, a force at exactly the natural frequency, into $X/U = 1/(1 - r^2 + 2j\zeta r)$. What are the amplitude ratio and the phase?

---

At $r = 1$ the real part $1 - r^2$ vanishes, leaving $X/U = \dfrac{1}{2j\zeta} = \dfrac{-j}{2\zeta}$. The magnitude is $\dfrac{1}{2\zeta}$ and the phase is $-90^\circ$: whatever $\zeta$ is, the displacement lags the force by a quarter of a cycle.

Now think about what that means for the velocity. Velocity is a quarter cycle ahead of displacement, so a displacement lagging by $90^\circ$ puts the *velocity* exactly in phase with the force. The force is always pushing the way the mass is already going, so it adds energy at the greatest possible rate. Only the damper takes energy out, and the amplitude grows until the two rates balance. That's [[resonance]].
:::

You can see the same thing in the forces, and the figure draws them: it's the triangle of the oscillations lesson, drawn with the three forces kept separate. Multiply the phasor equation by $m$ and use $m\omega_n^2 = k$, $2\zeta\omega_nm = c$ and $kU = F_0$. It then says that the applied force $F_0$ is the sum of three force phasors: the spring's $kX$, in line with the displacement; the damper's $j\Omega cX$, a quarter turn ahead of it; and the inertial term $-m\Omega^2X$, pointing the opposite way. Placed head to tail, they have to reach $F_0$. Below resonance the spring term is the bigger of the two in-line terms, and the force sits only a little ahead of the displacement. At $\Omega = \omega_n$ we have $m\Omega^2 = k$, so the spring and inertial terms cancel exactly, and the damper alone has to balance the applied force:

$$c\,\omega_nX = F_0 \quad\Rightarrow\quad X = \frac{F_0}{c\,\omega_n} = \frac{F_0}{2\zeta m\omega_n^2} = \frac{F_0/k}{2\zeta} = \frac{U}{2\zeta}$$

where the middle steps put in $c = 2\zeta m\omega_n$ and then $k = m\omega_n^2$. That's the gain we just found.

::figure[The force balance of a driven mass, drawn with phasors for $\zeta = 0.2$. Below resonance (left) the spring force $kX$ outweighs the inertial term and the applied force $F_0$ leads the displacement by only $21^\circ$. At resonance (right) the spring and inertial terms cancel, so the damper force alone balances $F_0$, which leads the displacement by $90^\circ$.]{src="figures/forced-response-force-phasors.svg" alt="Two phasor diagrams side by side. In each, the displacement phasor X points to the right. The spring force k X points the same way, the inertial term minus m Omega squared X points back to the left, and the damper force j Omega c X points straight up; placed head to tail they add to the applied force F0. On the left, at 0.6 of the natural frequency, F0 points slightly above the horizontal. On the right, at the natural frequency, the spring and inertial arrows are equal and opposite, and F0 points straight up, equal to the damper force."}

```problem
id: steady-amplitude
level: 2
params:
  m: {choice: [5, 10, 20, 40]}
  wn: {int: [10, 40]}
  zt: {choice: [0.05, 0.1, 0.2, 0.3]}
  rr: {choice: [0.6, 0.8, 0.9, 1.1, 1.25, 1.5]}
  F0: {range: [20, 200], step: 20}
derived:
  k: m * wn ^ 2
  cc: 2 * zt * m * wn
  Om: rr * wn
  g: 1 / sqrt((1 - rr ^ 2) ^ 2 + (2 * zt * rr) ^ 2)
  xs: 1000 * F0 / k
  X: xs * g
prompt: |
  A ${{m}}\,\text{kg}$ instrument sits on a mount with stiffness $k = {{k}}\,\text{N/m}$ and damping $c = {{cc}}\,\text{N·s/m}$. A rotating imbalance applies a force $F_0\cos\Omega t$, with $F_0 = {{F0}}\,\text{N}$ and $\Omega = {{Om}}\,\text{rad/s}$. What is the amplitude of the steady-state motion, in millimeters?
answer: X
unit: mm
hints:
  - Compute $\omega_n = \sqrt{k/m}$, $\zeta = c/(2\sqrt{km})$, $r = \Omega/\omega_n$ and the static deflection $F_0/k$.
solution: |
  First turn the hardware into the three numbers the gain needs: $\omega_n = \sqrt{k/m} = {{wn}}\,\text{rad/s}$, $\zeta = c/(2\sqrt{km}) = {{zt}}$ and $r = \Omega/\omega_n = {{rr}}$.

  Next, how far the mount would give under $F_0$ applied slowly, the static deflection: $F_0/k = {{xs:4}}\,\text{mm}$. At this frequency ratio the gain is

  $$\left|\frac XU\right| = \frac{1}{\sqrt{(1 - {{rr}}^2)^2 + (2\cdot{{zt}}\cdot{{rr}})^2}} = {{g:4}}$$

  and the amplitude is the static deflection times the gain:

  $$X = {{g:4}} \times {{xs:4}}\,\text{mm} \approx {{X:3}}\,\text{mm}$$
```

```problem
id: gain-expression
type: expression
level: 2
vars: {r: [0.2, 2], zeta: [0.05, 1]}
prompt: |
  Write the steady-state amplitude ratio $|X/U|$ of a second-order system driven at frequency ratio $r = \Omega/\omega_n$, with damping ratio $\zeta$.
lhs: \left|\frac{X}{U}\right|
catch:
  - {answer: 1 / (1 - r ^ 2 + 2 * zeta * r), say: "The damping term stands at right angles to the other two, so it doesn't simply add."}
  - {answer: 1 / ((1 - r ^ 2) ^ 2 + (2 * zeta * r) ^ 2), say: "That's the square of the ratio."}
answer: 1 / sqrt((1 - r ^ 2) ^ 2 + (2 * zeta * r) ^ 2)
answerTex: \frac{1}{\sqrt{(1 - r^2)^2 + (2\zeta r)^2}}
solution: |
  With phasors each $d/dt$ becomes $j\Omega$, so the equation becomes $[(j\Omega)^2 + 2\zeta\omega_n j\Omega + \omega_n^2]X = \omega_n^2U$. Dividing by $\omega_n^2$ gives $X/U = 1/(1 - r^2 + 2j\zeta r)$, and its magnitude is one over the magnitude of the denominator, $1/\sqrt{(1 - r^2)^2 + (2\zeta r)^2}$.

  Check it on the cases you know: $r = 0$ gives 1 (the static case), $r = 1$ gives $1/(2\zeta)$ (resonance), and $r \gg 1$ gives about $1/r^2$.
```

```problem
id: two-wheel-speeds
level: 3
params:
  fn: {choice: [30, 36, 40]}
  r1: {choice: [0.6, 0.65, 0.7, 0.85, 0.9]}
  r2: {choice: [1.5, 1.75, 2, 2.5]}
  z: {choice: [0.02, 0.03, 0.04]}
  X1: {range: [4, 8], step: 0.5}
derived:
  n1: 60 * fn * r1
  n2: 60 * fn * r2
  sp: (r2 / r1) ^ 2
  g1: 1 / sqrt((1 - r1 ^ 2) ^ 2 + (2 * z * r1) ^ 2)
  g2: 1 / sqrt((1 - r2 ^ 2) ^ 2 + (2 * z * r2) ^ 2)
  X2: X1 * sp * g2 / g1
  gain: X1 - X2
require: abs(gain) > 1
prompt: |
  A satellite turns itself with a spinning wheel. The wheel is very slightly out of balance, so while it turns it shakes the shelf it's mounted on, and the camera beside it. The shelf rings at ${{fn}}\,\text{Hz}$ when it's tapped, with a damping ratio of ${{z}}$.

  With the wheel at ${{n1:int}}$ revolutions a minute, the camera has been measured to move back and forth with an amplitude of ${{X1:.1f}}$ micrometers. Somebody suggests running the wheel at ${{n2:int}}$ revolutions a minute instead, well above the frequency of the shelf, where the shelf "can't keep up".

  How many micrometers of amplitude would that save? Make it negative if the shaking gets worse.
answer: gain
unit: µm
abs: 0.5
hints:
  - Two things change with the speed of the wheel. One is how the shelf responds. What's the other?
  - A weight going around at a radius $R$ needs a force $m\Omega^2R$ to hold it there. [Circular motion](lesson:circular-motion) has the argument.
solution: |
  The shelf's response to a given force depends on the frequency ratio, and that part is the gain formula. In revolutions a second the speeds are ${{fn}} \times {{r1}}$ and ${{fn}} \times {{r2}}$, so $r$ goes from ${{r1}}$ to ${{r2}}$, and the gain from

  $$\frac{1}{\sqrt{(1 - {{r1}}^2)^2 + (2 \times {{z}} \times {{r1}})^2}} \approx {{g1:3}} \qquad\text{to}\qquad \frac{1}{\sqrt{(1 - {{r2}}^2)^2 + (2 \times {{z}} \times {{r2}})^2}} \approx {{g2:3}}$$

  But the force doesn't stay the same. The unbalanced bit of the wheel goes around in a circle, and holding it there takes a force that goes as the square of the speed. So the push is larger by $({{r2}}/{{r1}})^2 \approx {{sp:3}}$. Together,

  $$X_2 \approx {{X1:.1f}} \times {{sp:3}} \times \frac{ {{g2:3}} }{ {{g1:3}} } \approx {{X2:3}}\,\text{µm}$$

  and the change saves ${{gain:.1f}}\,\text{µm}$. Far above the resonance the gain falls as $1/r^2$ and the force rises as $r^2$, so the shaking levels off and never gets small. Going faster is worth it only if you were close to the resonance to begin with. Better still, balance the wheel.
```

## Three regimes and the resonant peak

The response falls into three regimes, depending on how fast we push compared with $\omega_n$.

Push slowly, $r \ll 1$, and the gain is close to 1 and the phase close to 0. The system follows the force quasi-statically, the way a spring does when you lean on it gently: at every moment it's simply deflected by however much force there is at that moment.

Push near the natural frequency, $r \approx 1$, and the gain is about $1/(2\zeta)$, with the phase at $90^\circ$. For a lightly damped system that gain is large.

Push fast, $r \gg 1$, and the $r^4$ inside the square root wins, so the gain falls off as about $1/r^2$, and the phase heads for $180^\circ$. The mass can't keep up with the rapid oscillation, so it hardly moves. This is how a soft mount isolates whatever it carries: any forcing above about $\sqrt2$ times the mount's natural frequency is reduced. You can see where the $\sqrt2$ comes from. At $r = \sqrt2$ the term $(1 - r^2)^2$ alone is already 1, so the square root is at least 1 and the gain can't exceed 1 there or beyond, whatever the damping.

Where exactly is the peak? It isn't quite at $r = 1$. The gain is largest where the quantity under the square root,

$$D = (1 - r^2)^2 + 4\zeta^2r^2$$

is smallest, and that's an ordinary minimum to find.

:::think
At what frequency ratio does the gain peak, when the damping is light enough for there to be a peak?

```formula
lhs: r_{\text{pk}}
answer: sqrt(1 - 2 * zeta^2)
vars: [zeta]
catch:
  - answer: 1 - 2 * zeta^2
    say: That's the square of the ratio. One more step.
  - answer: sqrt(1 - zeta^2)
    say: That's where it rings when it's left alone. The peak is lower still. Check the derivative of the damping term.
  - answer: "1"
    say: At r = 1 the first term is zero, but the second one is still falling as r gets smaller. So the smallest D is a little lower down.
```

---

$D$ depends on $r$ only through $r^2$, so let's write $q = r^2$ and make it a function of $q$: $D = (1 - q)^2 + 4\zeta^2q$. Its derivative with respect to $q$ is $-2(1 - q) + 4\zeta^2$, which vanishes at $q = 1 - 2\zeta^2$. So $r_\text{pk} = \sqrt{1 - 2\zeta^2}$, a little below the natural frequency.
:::

That's a real frequency only if $1 - 2\zeta^2$ is positive, which needs $\zeta < 1/\sqrt2$. How high is the peak? Put $q = 1 - 2\zeta^2$ back into $D$: the first term is $(2\zeta^2)^2 = 4\zeta^4$, the second is $4\zeta^2(1 - 2\zeta^2)$, and together they make $D_\text{min} = 4\zeta^2 - 4\zeta^4 = 4\zeta^2(1 - \zeta^2)$. The gain is one over the square root of that. So for $\zeta < 1/\sqrt2 = 0.707$ the gain has a peak slightly *below* $\omega_n$, at $r_\text{pk} = \sqrt{1 - 2\zeta^2}$, of height

$$M_r = \frac{1}{2\zeta\sqrt{1 - \zeta^2}} \approx \frac{1}{2\zeta}$$

For $\zeta \ge 0.707$ there's no peak at all, and the gain just falls steadily with frequency. For light damping the $\sqrt{1 - \zeta^2}$ is nearly 1, and the peak height is the number $Q = 1/(2\zeta)$, the amplification at resonance, which the oscillations lesson called the quality factor. It's the same "quality factor" used in circuits and optics.

::widget{name="frequency-and-step-response"}

A single slider, $\zeta$, shapes both plots. The step response and the peak of the magnitude plot are two views of the same pair of roots: the longer one rings, the taller the other's peak. They don't vanish together, though. The peak is gone by $\zeta = 0.71$, while a little overshoot hangs on until $\zeta = 1$. Sweep the forcing frequency as well and watch the readouts of gain and phase.

## Resonance and the role of damping

The height of the resonant peak is $1/(2\zeta)$, so everything turns on how small $\zeta$ is, and in real structures it's *very* small: of order $0.5$–$2\%$ for welded or bolted metal structures. Measured values vary a lot, so take that as an order of magnitude. It puts $Q$ between roughly 25 and 100. A force of any size, arriving at the right frequency, gets multiplied by that much.

:::example[A mode driven by a thrust oscillation]
This is an illustrative model, not a particular vehicle. A structure's first axial mode, with an effective stiffness $k = 4\times10^7\,\text{N/m}$, has a natural frequency $f_n = 20\,\text{Hz}$ and $\zeta = 0.01$. An oscillation in engine thrust of $\pm2\,\text{kN}$ at $20\,\text{Hz}$ drives it. What happens?

---

Start with what the force would do if it were applied slowly. The static deflection is $U = F_0/k = 2{,}000/(4\times10^7) = 5\times10^{-5}\,\text{m} = 0.05\,\text{mm}$, which nobody would notice.

But the drive is right on the natural frequency, so $r = 1$ and the gain is $1/(2\zeta) = 50$. The amplitude is fifty times the static deflection, $X = 50\times0.05 = 2.5\,\text{mm}$.

That still sounds small, until you ask what it does to anything bolted to the structure. For a sinusoid, $\ddot x = -\Omega^2x$ ([the phasor lesson](lesson:complex-numbers)), and here $\Omega = 2\pi\times20 = 126\,\text{rad/s}$. So the acceleration amplitude is $\Omega^2X = 15{,}800\times2.5\times10^{-3} = 39.5\,\text{m/s}^2 \approx 4\,g$. A payload riding on this structure gets a $4\,g$ vibration from a force that's a fraction of a percent of a large engine's thrust.

What if the frequencies were 10% apart? At $r = 0.9$ the gain is $1/\sqrt{0.19^2 + 0.018^2} = 5.2$, ten times lower, and the amplitude is $0.26\,\text{mm}$. The peak is narrow: missing the natural frequency by 10% throws away 90% of the amplification.

And how long does it take to build up? The envelope's time constant is $1/(\zeta\omega_n) = 1/(0.01\times126) = 0.8\,\text{s}$, about 16 cycles. So a disturbance lasting only a cycle or two can't excite the full resonance. Getting to the full amplitude takes several multiples of $1/(\zeta\omega_n)$ of steady forcing, and until then the transient is still mixed in with the steady response.
:::

Both of the engineering remedies come straight out of the gain, $1/\sqrt{(1 - r^2)^2 + (2\zeta r)^2}$. Keep $r$ away from 1, so that the $(1 - r^2)^2$ term is big, or make $\zeta$ bigger, so that the peak is lower.

:::rule[Detune or damp]
**Detune.** Keep the forcing frequencies (engine firing rates, turbopump speeds, thrust oscillations) well away from the frequencies of the structural modes, by 20% or more, since the peak is narrow. **Damp.** Where a match can't be avoided, add damping, since $Q$ is $1/(2\zeta)$. Detuning has its own cost, because moving a frequency means changing a stiffness or a mass.
:::

:::note[Pogo is a feedback loop]
A forced-response analysis treats the oscillating force as given. In pogo it isn't given. The motion of the structure changes the pressure in the propellant feed lines, which changes the engine's thrust, which pushes on the structure again. That's a feedback loop, and a loop can become unstable rather than merely resonate. The usual remedy is to move the feed system's own frequency away from the structure's, for example with a gas-filled accumulator that acts as a soft spring in the line. The forced-response analysis gives you the amplification; the [vibrations lesson](lesson:vibrations-modes) treats modes and pogo in full.
:::

The figure draws that loop. Each arrow is a physical link, and the accumulator works by weakening the second one, the pressure oscillation that the line passes on to the pump.

::figure[The pogo loop. The vehicle's axial vibration shakes the propellant column in the feed line, which changes the pressure at the pump inlet, which modulates the thrust, which drives the vibration. A gas-filled accumulator in the line softens the second link and detunes the loop.]{src="figures/forced-response-pogo-loop.svg" alt="A closed loop of three blocks. Structure, its axial mode, sends acceleration to the propellant feed line; the feed line sends a pressure oscillation at the pump inlet to the engine; the engine sends a thrust oscillation back to the structure. An accumulator is attached to the feed line block."}

```problem
id: short-burst
level: 3
params:
  f: {range: [12, 22], step: 1}
  k: {range: [30, 60], step: 5}
  F0: {range: [2, 5], step: 0.5}
  z: {choice: [0.008, 0.01, 0.012, 0.015]}
  T: {range: [0.4, 1.4], step: 0.2}
  L: {range: [2, 4], step: 0.5}
derived:
  w: 2 * pi * f
  U: F0 / k
  Q: 1 / (2 * z)
  Xs: U * Q
  as: w ^ 2 * Xs / 1000 / 9.81
  sg: z * w
  fr: 1 - exp(-sg * T)
  a: as * fr
  room: L - a
require: [abs(room) > 0.25, a < 7]
prompt: |
  In a ground test an engine's thrust wavered for ${{T:.1f}}\,\text{s}$ before the controller put it right. While it lasted, the thrust swung by $\pm{{F0}}\,\text{kN}$ at ${{f}}\,\text{Hz}$.

  On the rocket this engine is meant for, that would be bad luck. The body of the rocket has a mode at exactly ${{f}}\,\text{Hz}$, with an effective stiffness of ${{k}} \times 10^6\,\text{N/m}$ and a damping ratio of ${{z}}$. The satellite on top is allowed ${{L}}\,g_0$ of vibration.

  If the same thing happened in flight, starting from a quiet rocket, how much of the satellite's allowance would be left over, in $g_0$? Make it negative if the limit is broken. Take $g_0 = 9.81\,\text{m/s}^2$.
answer: room
unit: g₀
abs: 0.15
hints:
  - What amplitude would it reach if the wavering went on forever? And how long would that take?
  - The transient starts out equal and opposite to the steady motion, and it dies as $e^{-\zeta\omega_nt}$. So the swing builds up as $1 - e^{-\zeta\omega_nt}$.
solution: |
  Start with the worst case, a wavering that never stops. It's right on the mode, so the amplitude would be the static deflection times $1/(2\zeta)$:

  $$X = \frac{ {{F0}} \times 10^3}{ {{k}} \times 10^6} \times \frac{1}{2 \times {{z}} } \approx {{Xs:3}} \times 10^{-3}\,\text{m}$$

  and with $\omega = 2\pi \times {{f}} \approx {{w:4}}\,\text{rad/s}$ the acceleration is $\omega^2X/g_0 \approx {{as:3}}\,g_0$.

  But the rocket starts out quiet. That means the transient begins equal and opposite to the steady motion and cancels it, and what we see is the steady motion coming out from under it as it dies. The swing builds up as $1 - e^{-t/\tau}$ with $\tau = 1/(\zeta\omega_n)$, like anything that follows a [first-order equation](lesson:first-order-odes). Here $\zeta\omega_n = {{z}} \times {{w:4}} \approx {{sg:3}}\,\text{s}^{-1}$, so after ${{T:.1f}}\,\text{s}$ it has made

  $$1 - e^{-{{sg:3}} \times {{T:.1f}} } \approx {{fr:3}}$$

  of its full size, which is ${{a:3}}\,g_0$. Against ${{L}}\,g_0$ that leaves ${{room:.2f}}\,g_0$.

  The formula for the peak on its own would have said ${{as:3}}\,g_0$. If you're relying on the burst being short, though, somebody has to guarantee that it stays short.
```

```problem
id: peak-gain-to-zeta
level: 2
params:
  Mr: {range: [3, 30], step: 1}
derived:
  zeta: sqrt((1 - sqrt(1 - 1 / Mr ^ 2)) / 2)
  approx: 1 / (2 * Mr)
prompt: |
  A frequency sweep of a mounted instrument shows a resonant peak $|X/U|_{\max} = {{Mr}}$, relative to the low-frequency value. What is the damping ratio?
answer: zeta
tolerance: 0.03
hints:
  - For light damping the peak is about $1/(2\zeta)$. For an exact answer, solve $M_r = 1/(2\zeta\sqrt{1 - \zeta^2})$.
solution: |
  For light damping the peak is about $1/(2\zeta)$, so $\zeta \approx 1/(2M_r) = 1/(2\times{{Mr}}) = {{approx:4}}$.

  For the exact value, square the peak height: $M_r^2 = \dfrac{1}{4\zeta^2(1 - \zeta^2)}$. That's a quadratic in $\zeta^2$, and the root we want, the small one, is

  $$\zeta^2 = \tfrac12\left(1 - \sqrt{1 - 1/M_r^2}\right) \quad\Rightarrow\quad \zeta = {{zeta:4}}$$

  For a large $M_r$ the two agree to within a few percent.
```

```problem
id: quiet-at-both-ends
type: self
level: 3
prompt: |
  An instrument bracket will fly close to a pump that shakes it at $20\,\text{Hz}$. The test lab's shaker couldn't run at $20\,\text{Hz}$ that day, so they tried it on either side with the same size of force each time. They measured the amplitude, and whether the bracket moved with the force or against it.

  | Frequency | Amplitude | Direction |
  |:--:|:--:|:--:|
  | nearly 0 | 0.30 mm | with the force |
  | 10 Hz | 0.40 mm | with the force |
  | 30 Hz | 0.24 mm | against the force |

  A colleague writes: "It's quiet below and it's quiet above, so it'll be quiet at 20 Hz. The bracket passes."

  Write your reply. Say what these three readings tell you about the bracket, with a number, how bad $20\,\text{Hz}$ could be, and which measurement you'd ask for next.
rubric:
  - The bracket moves with the force at 10 Hz and against it at 30 Hz, so a resonance lies between them
  - Uses a gain from the table (0.40/0.30 or 0.24/0.30) to place the natural frequency at 20 Hz, right where the pump runs
  - Says that the amplitude there is the static deflection divided by $2\zeta$, perhaps 25 to 100 times for a metal bracket, so roughly 8 to 30 mm if nothing gives first
  - Says that these readings can't give the damping, and asks for it, by tapping the bracket and recording how it rings, or by a slow sweep through 20 Hz
solution: |
  The two quiet readings are the evidence against the bracket. At 10 Hz it moves with the force and at 30 Hz against it. The lag goes from near $0^\circ$ to near $180^\circ$ as you pass the natural frequency, so there's a resonance somewhere in between.

  The amplitudes say where. Away from the peak the damping hardly matters and the gain is $1/|1 - r^2|$. At 10 Hz it's $0.40/0.30 = 1.33$, so $1 - r^2 = 0.75$ and $r = 0.5$, which puts the natural frequency at $20\,\text{Hz}$. The other side agrees: $0.24/0.30 = 0.8$, so $r^2 - 1 = 1.25$, $r = 1.5$, and $30/1.5$ is $20$ again. That's exactly where the pump runs.

  How bad is it there? The amplitude is $0.30\,\text{mm}/(2\zeta)$, and none of these readings contains $\zeta$, because it only shows near the peak. A bolted metal bracket has something like 0.5 to 2 percent, so the gain is 25 to 100 and the amplitude 8 to $30\,\text{mm}$. It would crack long before that.

  I'd ask for a tap test, which takes a minute. The ringing gives the natural frequency directly, and the way it dies away gives $\zeta$. Then I'd stiffen the bracket, or soften it, to get it well away from $20\,\text{Hz}$, and test that one at $20\,\text{Hz}$ itself.
```

```problem
id: pogo-detune
type: self
level: 3
prompts:
  - |
    A launch vehicle's first axial mode is at 5 Hz with $\zeta \approx 0.01$, and an oscillation in engine thrust has been measured near 5.2 Hz. One colleague proposes doubling the structural damping; another proposes stiffening the structure so that the mode moves to 6.5 Hz. Compare the two proposals using the frequency response, and say what could still go wrong.
  - |
    Why can a force that's very small compared with an engine's thrust still damage a structure? Answer in terms of the resonance gain and the width of the peak, and say what you would do about it as a designer.
rubric:
  - A force at the frequency of a lightly damped mode is multiplied by about $1/(2\zeta)$, which is 50 at $\zeta = 0.01$, so a small force can move the structure as much as a large steady one
  - The peak is only a few percent of the frequency wide, so the gain has to be worked out at the actual frequency ratio (for a 5 Hz mode driven at 5.2 Hz, about 12 rather than 50), and just off the peak extra damping changes it little
  - Keeping the mode and the forcing frequency apart cuts the gain sharply (moving that mode to 6.5 Hz gives a gain of about 2.8); damping is the remedy where they can't be kept apart
  - Moving a mode can bring it onto another forcing frequency, and in pogo the force depends on the motion, so a loop analysis is needed as well
solution: |
  What matters about an oscillating force is its frequency as well as its size. A steady force a hundredth of the thrust deflects the structure by a hundredth of what the thrust does. The same force oscillating at the frequency of a mode with $\zeta = 0.01$ is multiplied by the resonance gain, $1/(2\zeta) = 50$, and so it moves the structure half as far as the full thrust would, over and over, for as long as it lasts. The peak is narrow, only a few percent of the frequency wide, so the danger is there only when the two frequencies nearly coincide, and the gain has to be worked out at the actual frequency ratio, not taken from the peak.

  Take a launch vehicle whose first axial mode is at 5 Hz with $\zeta \approx 0.01$, driven by a thrust oscillation near 5.2 Hz, and two proposed fixes: doubling the damping, or stiffening the structure to move the mode to 6.5 Hz. The drive is at $r = 5.2/5 = 1.04$, not exactly on the peak, so work out the gain there: $1/\sqrt{(1 - 1.04^2)^2 + (2\times0.01\times1.04)^2} \approx 12$. The peak itself would be $1/(2\zeta) = 50$. Doubling the damping to $\zeta = 0.02$ gives about $11$, only 8% better, because off the peak the gain is set by the frequency mismatch $1 - r^2$ rather than by the damping. Stiffening the structure to 6.5 Hz gives $r = 0.8$ and a gain of $1/\sqrt{(1 - 0.64)^2 + 0.016^2} \approx 2.8$, four times lower. So detuning is the better remedy here, but it adds mass, and it has to be checked against the other modes and the other forcing frequencies. And in pogo the driving force also depends on the motion of the structure, so a loop analysis is needed as well as the forced-response estimate.

  A designer, then, keeps the forcing frequencies and the modes apart, by stiffening the structure or by retuning the source, and adds damping for the cases where they can't be kept apart, since damping matters most when the peak can't be avoided.
```

:::recap
- A forced solution is the sum of a particular solution, set by the forcing, and the homogeneous solution, the transient that meets the initial conditions. The transient decays and the particular solution remains.
- For the step response, the overshoot is $M_p = \exp(-\pi\zeta/\sqrt{1-\zeta^2})$ and depends only on $\zeta$; the peak time is $\pi/\omega_d$, the settling time about $4/(\zeta\omega_n)$, and the rise time of order $1/\omega_n$. A load applied suddenly can produce up to twice the static deflection.
- Sinusoidal forcing at $\Omega$ produces a steady response at $\Omega$ with gain $1/\sqrt{(1 - r^2)^2 + (2\zeta r)^2}$ and phase lag $\operatorname{atan2}(2\zeta r, 1 - r^2)$, where $r = \Omega/\omega_n$.
- At resonance the gain is about $1/(2\zeta)$ and the lag $90^\circ$. The peak exists only for $\zeta < 0.707$, and it's narrow.
- The remedies are to detune the forcing from the structural modes and to add damping. Pogo is a feedback loop and needs more than a forced-response analysis.
:::
