---
id: lab-pid-tuning
title: "Lab: Tune a PID"
summary: Hover the test rocket in one dimension and balance a broom on a moving hand, first tuning the gains by feel and then working them out on paper.
kind: lab
minutes: 130
prereqs:
  - pid-control
exercises:
  - pid-control
  - stability-poles
objectives:
  - Tune P, I and D gains by experiment until a step response meets a specification
  - See windup, saturation and noise amplification happen, and fix each one
  - Compute gains by pole placement and compare them with the ones found by hand
  - Stabilize a plant that falls over on its own
practice:
  - finish-the-broom-gains
  - what-does-it-weigh
  - how-slow-is-your-hand
  - how-many-steps
  - pay-it-back
  - wrong-number-in-the-box
  - run-it-faster
terms: []
notes: "SIM LAB. Widget pid-lab (src/widgets/labs/pid-lab.tsx, helpers _pid-sim.ts; rig=hover|broom). Hover = test rocket at
  a fixed 2,000 kg as z̈ = F/m − g, thrust 12–30 kN, 50 Hz PID with D on the measurement, optional gravity
  feed-forward, conditional-integration anti-windup, 0.25 s engine lag, 0.3 m altimeter noise, D filter (τ 0.25 s).
  Broom = point mass on L = 1.2 m, base acceleration a = K_p θ + K_i ∫θ + K_d θ̇ limited to ±20 m/s², optional 50 ms
  hand lag; defaults K_p 20, K_d 4. Achievements hover-spec (≥5 m step, OS ≤ 10 %, Ts ≤ 8 s), hover-no-windup
  (AW on, K_i ≥ 0.1, 20 m step saturating ≥ 1 s, OS ≤ 25 %), pendulum-balanced (10 s after a poke, last 5 s within
  5°), pole-placement (ω_n 1.2, ζ 0.75 → K_p 1.44, K_d 1.8 within 4 %, OS ≤ 5 %, Ts ≤ 6 s). Tests in
  tests/control-labs.test.ts."
---

Stand a broom upright on your palm and keep it there. You won't be thinking about it, but your hand is running a controller. It watches how far the broom leans and how fast it's falling, and it moves to get back underneath. A hand that answered only the lean would lose the broom. One that answers the rate as well can keep it up indefinitely.

That's a PD controller, and a rocket balancing on its engine is the same problem with a great deal more fire. In [PID control](lesson:pid-control) we met the three terms on paper. Here you get your hands on them, on two rigs. One is the test rocket of the control lessons, the small single-engine vehicle that takes off and lands vertically, with a single job, holding its altitude. The other is the broom on a moving hand. On the rocket you'll also break the loop in the two ways real loops most often get broken, by asking the engine for more than it has and by feeding the controller a noisy sensor.

## Hovering on a PID

The first rig is the test rocket cut down to one dimension, so all it can do is go up and down. The thrust $F$ pushes up, the weight pulls down, and Newton's second law divided through by the mass gives the acceleration of its altitude $z$:

$$\ddot z = \frac{F}{m} - g$$

I've held the mass fixed at $m = 2{,}000\,\text{kg}$. A real rocket gets lighter as it burns, and quickly: hovering, the test rocket's engine burns about 8 kg every second, so a real minute of hovering would cost it more than a fifth of its mass. I'm ignoring that on purpose. A fixed mass keeps the arithmetic clean, and it means the loop you are tuning doesn't change underneath you while you tune it.

The engine gives $30\,\text{kN}$ at full throttle and can throttle down to 40% of that, $12\,\text{kN}$, but no lower. So the most it can accelerate the rocket upward is $30{,}000/2{,}000 - 9.81 = 15 - 9.81 = 5.2\,\text{m/s}^2$, and because it can't go below 40%, the most it can let the rocket accelerate downward is $9.81 - 12{,}000/2{,}000 = 9.81 - 6 = 3.8\,\text{m/s}^2$. Both limits will matter later in the lab.

The controller runs 50 times a second. Each time, it reads the altimeter, compares the reading with the setpoint, and decides what acceleration it wants:

$$a = K_p\,e + K_i\!\int e\,dt - K_d\,\dot z_\text{meas}, \qquad e = z_\text{set} - z_\text{meas}$$

Then it turns that into a thrust command, $F = m\,(a + g)$.

Why the $+g$? The controller already knows roughly what hovering costs, a thrust equal to the weight, so we hand it that and let the PID supply only the difference. This is called gravity feed-forward, because the $g$ goes straight forward to the engine without waiting for an error to ask for it.

The D term is the kind the last lesson settled on. It acts on the measured climb rate $\dot z_\text{meas}$ instead of on the rate of change of the error. While the setpoint stays put these are the same thing, since $e = z_\text{set} - z_\text{meas}$ gives $\dot e = -\dot z_\text{meas}$. But at the instant you step the setpoint the error jumps, its derivative is enormous for one sample, and a D term on the error would slam the throttle for that moment. That spike is the [[derivative-action|derivative]] kick. The measured altitude doesn't jump when you move the setpoint, so a D term on the measurement never kicks.

Now, what kind of system have we built? With feed-forward on and $K_i = 0$, $F/m - g$ is just $a$, so with a perfect altimeter $\ddot z = K_p e - K_d \dot z$. Hold the setpoint fixed, so that $\dot z = -\dot e$ and $\ddot z = -\ddot e$, and write it in terms of the error:

$$\ddot e + K_d\,\dot e + K_p\,e = 0$$

That's a mass on a spring and a damper, with $K_p$ as the stiffness and $K_d$ as the damping (both per unit mass), and its characteristic polynomial is $s^2 + K_d s + K_p$. The pitch loop of the [PID lesson](lesson:pid-control) had $s^2 + \mu_c K_d s + \mu_c K_p$, where $\mu_c$ turned a gimbal angle into an angular acceleration. Our controller's output is already an acceleration, so this is the same loop with $\mu_c = 1$.

::::step[Feel P]
Start with a spring and no damper. Set $K_p = 0.5\,\text{s}^{-2}$ and $K_d = K_i = 0$, choose the **2 m** step size, press **Run**, and then press **Step setpoint**, which asks for 2 m more altitude. Watch it for half a minute. Then raise $K_p$ to 2, and after that switch on **Engine lag** and watch again. Keep to the small step here: on a bigger one the stiffer spring would ask the engine for more than it can give.

:::sim[Hover rig]
The rocket on the left climbs toward the dashed setpoint, goes straight past it, comes back, and keeps on swinging. The throttle trace underneath shows what the controller is asking of the engine.

::widget{name="pid-lab" rig="hover"}
:::
::::

:::think
Before you raise $K_p$ from 0.5 to 2, predict the period of the oscillation in each case. And what will the engine lag do to it?

---

With $K_d = 0$ the polynomial is $s^2 + K_p$, so the poles sit at $s = \pm j\sqrt{K_p}$, right on the imaginary axis: an undamped spring, ringing at $\omega = \sqrt{K_p}$. For $K_p = 0.5$ that's $\omega = \sqrt{0.5} = 0.71\,\text{rad/s}$, a period of $2\pi/\omega \approx 8.9\,\text{s}$. Quadrupling $K_p$ to 2 doubles $\omega$ and halves the period, to $4.4\,\text{s}$, which is what the figure shows on the 2 m step. (If the swing grows past about 1.9 m, the throttle touches its 40% floor at the top of each swing, and the period stretches toward 4.6 s.) The stiffer loop is faster, and no better damped at all.

The lag makes things worse. The thrust now trails the command by about a quarter of a second, so as the rocket rises through the setpoint the engine is still delivering extra thrust the controller asked for on the way up, and it goes on pushing the rocket the way it's already moving. Each swing picks up energy like this, and the oscillation grows: at $K_p = 2$ it more than doubles every cycle, until the rocket hits the ground. P alone on a double integrator was only marginal to begin with, and the [stability lesson](lesson:stability-poles) showed that any lag at all tips it into instability. The figure has a little lag even with the switch off, because the controller acts only 50 times a second and holds each command until the next. That's why, if you watched closely, the swing at $K_p = 2$ was already growing by a few percent each cycle before you switched the lag on.
:::

::::step[Add D and meet the specification]{auto="hover-spec"}
Now give the spring a damper. Switch **Engine lag** off again (and leave it off from here on), press **Reset**, and choose the **5 m** step size. Raise $K_d$, and $K_p$ with it if you like, until a step of at least 5 m settles to within 2% of the step's size in under 8 s, with less than 10% [[overshoot]]. Keep feed-forward on and $K_i = 0$. The figure ticks this step by itself when it sees a clean step meet both numbers. A gust or a change of gain partway through spoils it.

:::sim[Hint]
Aim for a [[damping-ratio]] near 0.7. Matching $s^2 + K_d s + K_p$ with the standard $s^2 + 2\zeta\omega_n s + \omega_n^2$ gives $\zeta = K_d/(2\sqrt{K_p})$, so $\zeta = 0.7$ means $K_d \approx 1.4\sqrt{K_p}$. Then raise $K_p$ for speed, bringing $K_d$ along.
:::
::::

::::step[Add I and switch feed-forward off]
Now take the feed-forward away, so the controller no longer knows what hovering costs. Turn **Gravity feed-forward** off and press **Reset**. With $K_i = 0$ the rocket settles below its setpoint and hovers there. Read the [[steady-state-error]] off the figure, then raise $K_i$ to about 0.2 and watch the error drain away. Finally, step the setpoint again and compare the overshoot with that of the PD response you tuned.
::::

:::think
With feed-forward off, $K_p = 2\,\text{s}^{-2}$ and no integral, where does the rocket settle if the setpoint is 10 m?

---

Wherever it settles, it isn't accelerating, so the thrust has to carry the weight exactly. With feed-forward off the thrust is just $F = ma$, so the controller must be asking for $a = g$. With P only, the one way it can ask for anything is to have an error, $a = K_p e$, so the rocket sags until the error is $e = g/K_p = 9.81/2 = 4.9\,\text{m}$, and it hovers at about 5.1 m. Doubling $K_p$ halves the sag, but no gain removes it, because without an error there'd be no thrust.

The [[integral-action|integral]] gets around this because it doesn't need a present error to keep pushing. It grows for as long as any error remains, so the only place it can come to rest is where the error is zero, and there it's supplying the whole of $g$ by itself. In effect the controller has learned the feed-forward. It pays with an extra pole and a zero, which bring some additional overshoot, as you saw when you stepped the setpoint.
:::

::::step[Break it with saturation]
Now ask for more than the engine has. With feed-forward still off, set $K_p = 1$, $K_d = 1.6$, $K_i = 0.3$, and make sure **Anti-windup** is off. Choose the **20 m** step size, step the setpoint back down to 10 m if it isn't there already, and once the rocket has settled, step it up. The proportional term alone asks for $1 \times 20 = 20\,\text{m/s}^2$ more than hovering needs, about four times the $5.2\,\text{m/s}^2$ the engine has to spare, so the throttle goes to 100% and stays pinned there for about two seconds. Watch the altitude go far past the setpoint, even though the throttle drops to its 40% floor as the rocket gets there and stays on it all the way up to the peak.
::::

::::step[Fix it with anti-windup]{auto="hover-no-windup"}
Switch **Anti-windup** on, step the setpoint back down to 10 m, and repeat the 20 m step with $K_i$ at 0.1 or more. The figure's anti-windup is the simplest kind, called conditional integration: while the throttle is pinned and the error would push it further into the limit, the integrator stops adding. The step ticks itself when a 20 m step that keeps the throttle pinned for at least a second overshoots by no more than 25%.
::::

So where did that overshoot come from? It wasn't a tuning error, since switching on anti-windup with the gains left alone took most of it away. For the first two seconds or so of the climb the error stayed large, and the integrator added all of it up, although the engine was already at full throttle and couldn't give a newton more. By the time the rocket reached the setpoint, the integral term held far more than the $g$ that hovering needs. That stored excess is called [[integral-windup|windup]], and the only way to drain an integrator is to feed it error of the opposite sign. For the rocket, that means sitting above the setpoint for a while, and that's the overshoot you watched.

Anti-windup doesn't take all of it away. A PID overshoots more than PD does even when nothing saturates, because of that extra pole and zero, and anti-windup works only while the throttle is pinned.

```problem
id: p-only-sag
level: 1
params:
  kp: {range: [1, 6], step: 0.5}
  zs: {range: [15, 40], step: 5}
derived:
  sag: 9.80665 / kp
  z: zs - sag
prompt: |
  The hover rig is running with no integral term, $a = K_p e - K_d\dot z$ with $K_p = {{kp}}\,\text{s}^{-2}$ and enough $K_d$ to damp it, and gravity feed-forward is switched off, so the thrust is just $F = m a$. The setpoint is ${{zs}}\,\text{m}$. At what altitude does the rocket settle?
answer: z
unit: m
hint: Once it has settled the rocket isn't accelerating, so the thrust must exactly carry the weight. What acceleration does the controller have to be asking for?
solution: |
  Once the rocket has settled it isn't accelerating, so the thrust equals the weight, $F = mg$. The thrust is $F = ma$, so the controller has to be asking for $a = g$. At rest the D term is zero, so with no integral it can do that only by holding an error $e$ with $K_p e = g$:

  $$e = \frac{g}{K_p} = \frac{9.807}{ {{kp}} } = {{sag:3}}\,\text{m}$$

  So the rocket settles ${{sag:3}}\,\text{m}$ below the setpoint, at $z = {{zs}} - {{sag:3}} = {{z:3}}\,\text{m}$. A bigger $K_p$ shrinks the sag but can't remove it. Only integral action, or feed-forward, does that.
```

```problem
id: explain-windup
type: self
level: 2
prompts:
  - |
    In the hover rig, a 20 m setpoint step with feed-forward off, $K_i = 0.3$ and no anti-windup overshoots by more than 50%, while the same step with anti-windup overshoots by about 20%. In three or four sentences, explain where the extra overshoot comes from and how conditional integration prevents it.
  - |
    A colleague says "the overshoot after a big step means $K_i$ is too high, so halve it." Using what the hover rig showed with the throttle pinned at 100%, explain why that's the wrong diagnosis and what the right fix is.
rubric:
  - While the throttle is saturated the error stays large and the integrator keeps accumulating, though the extra command has no effect
  - That stored integral must be unwound by error of the opposite sign, i.e. by overshooting
  - Anti-windup (conditional integration or back-calculation) stops or bleeds the integrator while the actuator is pinned
  - (Bonus) Some overshoot remains because a PID's integral and zero add overshoot even in the linear range
solution: |
  During the climb the engine sits at full throttle for about two seconds while the error is still large. The integrator goes on adding that error up, although nothing it adds can be delivered, so by the time the rocket reaches the setpoint the integral term is far bigger than the value hovering needs. The only way to drain it is with error of the opposite sign, so the rocket has to go past the setpoint and stay above it until the integral has unwound.

  Conditional integration freezes the integrator whenever the actuator is pinned and the error would drive it further into the limit, so while the engine is pinned the integral stays at the hover value. Halving $K_i$ instead would only slow the accumulation down, and weaken the loop's rejection of disturbances into the bargain. It does nothing about the cause, which is the integrator running on while the engine can't respond.
```

::::step[Noise and the derivative]
Up to now the altimeter has been perfect. Turn on **Altimeter noise**, which adds a random error of 0.3 m (standard deviation) to every reading, 50 readings a second, and watch the throttle trace. Then turn on the **Derivative filter** and watch it again. Finally, switch the filter off and halve $K_d$ instead. Which remedy quiets the throttle, and which costs more damping?
::::

Why does a 0.3 m jitter in the altimeter make the throttle swing from limit to limit? It's the D term that does it. It gets its climb rate by taking two altimeter readings one control period $T$ apart, subtracting them and dividing by $T$. Each of the two is off by a random error of its own, with standard deviation $\sigma$, and the two errors have nothing to do with each other.

:::think
So how large an acceleration does the D term ask for because of the noise alone? Give its standard deviation.

```formula
lhs: \sigma_a
answer: sqrt(2) * Kd * sigma / T
vars: [Kd, sigma, T]
symbols: {Kd: K_d, sigma: \sigma}
catch:
  - answer: Kd * sigma / T
    say: That's the error of one reading. The climb rate comes from the difference of two, and both of them are off.
  - answer: 2 * Kd * sigma / T
    say: That would be right if the two errors always pulled in opposite directions. They're independent, so part of the time they cancel.
  - answer: sqrt(2) * sigma / T
    say: That's the error in the climb rate. What does the D term do with it?
```

---

Independent errors add in squares, as we found in [probability and noise](lesson:probability-noise), so the difference of the two readings is off by $\sqrt{\sigma^2 + \sigma^2} = \sqrt2\,\sigma$. Dividing by $T$ turns that into an error in the climb rate, and the D term multiplies it by $K_d$:

$$\sigma_a = \frac{\sqrt2\,K_d\,\sigma}{T}$$

Now the rig's numbers. With $\sigma = 0.3\,\text{m}$ the difference is off by about $0.42\,\text{m}$, and divided by the 0.02 s between readings that looks like a climb rate of $21\,\text{m/s}$, all of it invented. Multiply by your $K_d = 1.6$ and the controller is demanding about $34\,\text{m/s}^2$ in random directions, fifty times a second, from an engine with only a few meters per second squared to give either way.
:::

A [[derivative-filter]] averages the noise out before the D term sees it. This one is a first-order low-pass filter with a time constant of 0.25 s, and it costs a little phase lag, since a smoothed rate is always slightly out of date. That lag costs much less damping than halving $K_d$, which would halve $\zeta = K_d/(2\sqrt{K_p})$ outright. And halving $K_d$ hardly quiets the throttle at all, because half of that invented demand is still several times what the engine can give either way. Real flight software does better still, estimating the velocity with a filter that also uses an accelerometer, which we'll meet in [estimation](lesson:estimation-filters).

:::think
With the noise on and no filter, the rocket also drifts several meters *up*, instead of just shaking about its setpoint. The noise is as often negative as positive, so where does a steady push come from?

---

It comes from the throttle limits. Hovering takes $mg \approx 19{,}600\,\text{N}$, which is 65% of the engine's 30 kN, and that's 25 points above the 40% floor but 35 points below the 100% ceiling. So a command that's mostly zero-mean noise around 65% gets clipped more at the floor than at the ceiling. The *average* thrust comes out above what hovering needs, and the rocket climbs until the P term (or the integral) asks for enough less to cancel the bias. A saturating actuator turns noise into a steady push, which is one more reason to keep noise out of the loop.
:::

```problem
id: what-does-it-weigh
level: 2
params:
  kp: {range: [1.2, 3], step: 0.1}
  kd: {range: [1.6, 2.6], step: 0.2}
  b0: {range: [120, 520], step: 10}
  zs: {range: [20, 60], step: 5}
derived:
  h: round(9.80665 * b0 / (2000 * kp), 2)
  z: zs + h
  frac: kp * h / 9.80665
  burned: 2000 * frac
prompt: |
  The test rocket has been hovering outdoors for a while. Its flight computer runs the control law of this lab, with $K_p = {{kp}}\,\text{s}^{-2}$, $K_d = {{kd}}\,\text{s}^{-1}$, no integral term, and gravity feed-forward on. Every thrust command is worked out for a mass of $2{,}000\,\text{kg}$, which was right at the start and was never updated.

  The setpoint is ${{zs}}\,\text{m}$. A surveyor on the ground, with an instrument you can trust, finds the rocket sitting perfectly still at ${{z:.2f}}\,\text{m}$, and the rocket's own altimeter agrees. How much propellant has it burned?
answer: burned
unit: kg
tolerance: 0.03
hints:
  - The rocket is standing still, so the thrust equals its real weight. What thrust is the computer asking for?
  - The computer commands $F = m_c\,(K_p e + g)$ with $m_c = 2{,}000\,\text{kg}$, and the error $e$ is negative here.
solution: |
  Nothing's moving, so whatever thrust the computer is asking for must be the rocket's real weight. That's the thing to write down, because the two sides use different masses. The D term is zero, and the rocket sits ${{h:.2f}}\,\text{m}$ above its setpoint, so $e = -{{h:.2f}}\,\text{m}$:

  $$m\,g = m_c\,(K_p e + g) \quad\Longrightarrow\quad m = m_c\left(1 + \frac{K_p e}{g}\right)$$

  The propellant burned is the difference between the two masses:

  $$m_c - m = -m_c\,\frac{K_p e}{g} = 2{,}000 \times \frac{ {{kp}} \times {{h:.2f}} }{9.807} \approx {{burned:3}}\,\text{kg}$$

  So the feed-forward is pushing for a rocket that's heavier than the real one, and the rocket has to rise until the error takes the surplus off. The size of that error weighs the rocket for you. An integral term would have brought it back to ${{zs}}\,\text{m}$, and hidden the evidence.
```

```problem
id: pay-it-back
level: 2
params:
  more: {range: [0, 8], step: 1}
  h: {range: [3, 8], step: 0.5}
  ki: {range: [0.2, 0.4], step: 0.05}
  dz: {choice: [18, 20, 22]}
derived:
  A: ceil(2.75 * dz - 15.5) + more
  t: A / h
  rise: ki * A
prompt: |
  The hover rig runs as a full PID, with gravity feed-forward and anti-windup both off and $K_i = {{ki}}\,\text{s}^{-3}$. The rocket is hovering, settled at its setpoint, when the setpoint is raised by ${{dz}}\,\text{m}$. The log shows that up to the moment the rocket first reaches the new altitude, the error has added up to ${{A}}\,\text{m·s}$ (meters of error, times seconds).

  A cable is strung ${{h}}\,\text{m}$ above the new altitude, so the rocket must never rise higher than that. Suppose it's flown so that it doesn't, by whatever choice of $K_p$ and $K_d$ you like from here on. What's the least time it has to spend above the new altitude before it can settle there?
answer: t
unit: s
hints:
  - What does the integral term have to be equal to when the rocket is hovering? Compare the hover before the step with the hover after it.
  - If the integral term ends up where it began, what must the error have added up to over the whole maneuver?
solution: |
  With no feed-forward, the integral term carries the weight in any steady hover. It's equal to $g$ before the step, and once the rocket has settled at the new altitude it has to be equal to $g$ again. So over the whole maneuver the error must add up to nothing.

  On the way up it added up to ${{A}}\,\text{m·s}$, which put $K_i \times {{A}} = {{rise:3}}\,\text{m/s}^2$ too much into the integral term. The only way to take that out is error of the other sign, ${{A}}\,\text{m·s}$ of it, and error of the other sign means being above the setpoint. At ${{h}}\,\text{m}$ above, the most the cable allows, that takes

  $$\frac{ {{A}} }{ {{h}} } \approx {{t:3}}\,\text{s}$$

  A real flight would take longer, since the rocket can't jump to ${{h}}\,\text{m}$ and stay there. Neither $K_i$ nor the other two gains came into it. If ${{t:2}}\,\text{s}$ above the setpoint is too long, retuning won't cure it. You have to stop the integral filling up on the way, with anti-windup, or give the controller its feed-forward back.
```

```problem
id: run-it-faster
type: self
level: 2
prompt: |
  On the hover rig with the noisy altimeter ($0.3\,\text{m}$, 50 readings a second, $K_d = 1.6\,\text{s}^{-1}$, no derivative filter), the throttle swings from limit to limit. A colleague writes: "Fifty readings a second is too coarse, that's why it's so rough. Run the loop at 200 a second and the throttle will smooth out."

  Write the reply you'd send. Say what the change would do to the throttle, with a number, and what you'd do instead.
rubric:
  - It gets worse, by a factor of 4, because the same error in the difference of two readings is divided by a quarter of the time
  - Gives a size, such as from about 34 to about 136 m/s², against the 4 or 5 m/s² the engine can give either way
  - Proposes filtering the derivative, or getting the climb rate from a better source such as an accelerometer, and doesn't rely on just cutting $K_d$
  - (Bonus) Faster readings do help once there's a filter, because it then has more of them to average
solution: |
  It would get four times worse. The D term finds the climb rate by subtracting two readings and dividing by the time between them. Each reading is still off by $0.3\,\text{m}$, so the difference is off by just as much as before, and at 200 readings a second we'd be dividing it by $0.005\,\text{s}$ instead of $0.02\,\text{s}$. The false demand is $\sqrt2\,K_d\sigma/T$, so it goes from about $34\,\text{m/s}^2$ to about $136\,\text{m/s}^2$. The engine can give 5 upward and 4 downward, so it's already swamped at 50.

  I'd filter the derivative first. A time constant of a quarter of a second averages over a dozen readings and costs us a little phase lag, which this loop can afford. Halving $K_d$ instead would still leave a demand of $17\,\text{m/s}^2$ and would take away half the damping. The better cure is to stop differentiating the altimeter, and estimate the climb rate with the help of an accelerometer. Once we have a filter of some kind, by all means read the altimeter faster, because then the extra readings get averaged.
```

## Balancing the broom

The second rig is the broom, and it's a harder problem, because left to itself it falls over. We'll model it as a point mass $m$ on a light stick of length $L = 1.2\,\text{m}$, standing on a hand that can slide sideways with acceleration $a$, and call the lean from vertical $\theta$.

The hand is accelerating, so let's sit in its frame, where the pivot stays put and the price is a fictitious force $-ma$ on the mass. Now take torques about the pivot. The weight $mg$ has a horizontal lever arm $L\sin\theta$ and tips the broom further over. The fictitious force has a vertical lever arm $L\cos\theta$, and when the hand accelerates toward the lean it pushes the broom back up. The moment of inertia of a point mass at distance $L$ is $mL^2$, so

$$mL^2\,\ddot\theta = mgL\sin\theta - maL\cos\theta$$

Divide through by $mL^2$. The mass cancels, which is why we never needed to know it:

$$\ddot\theta = \frac{g\sin\theta - a\cos\theta}{L} \;\approx\; \frac{g\,\theta - a}{L}$$

The second form is for small leans, where $\sin\theta \approx \theta$ and $\cos\theta \approx 1$, and it's the one we'll work with.

First, what does the broom do if the hand stays still? Then $\ddot\theta = (g/L)\,\theta$, and trying $\theta = e^{st}$ gives $s^2 = g/L$, so the poles are at $s = \pm\sqrt{g/L} = \pm\sqrt{9.81/1.2} = \pm 2.86\,\text{s}^{-1}$. The positive one is the trouble. Any small lean grows as $e^{2.86 t}$, and so it doubles every $\ln 2 / 2.86 = 0.24\,\text{s}$. That [[time-to-double]] is why balancing a broom feels so hurried: whatever lean you're correcting has doubled a quarter of a second later. (In [the feedback lesson](lesson:feedback) we treated the broom as a uniform rod and got $3.5\,\text{s}^{-1}$. Putting all the mass at the top makes it tip a little more slowly, as that lesson said a top-heavy broom would.)

Now let the hand fight back, with

$$a = K_p\,\theta + K_i\!\int\theta\,dt + K_d\,\dot\theta$$

where every sign is positive, because a lean to the right has to send the hand to the right, underneath it. Leave the integral out for a moment, put this into the small-lean equation and multiply through by $L$:

$$L\ddot\theta + K_d\dot\theta + (K_p - g)\,\theta = 0$$

So the characteristic polynomial is $L s^2 + K_d s + (K_p - g)$, and its constant term, the stiffness of the spring, is $K_p$ minus $g$. Gravity acts as a spring pushing the wrong way, and the proportional term has to overcome it before there's any restoring force at all. So we need $K_p > g$, which with $K_p$ in m/s² per radian means $K_p > 9.81$, and then $K_d > 0$ for the damper. A quadratic with all its coefficients positive has both roots in the left half-plane, so that's all it takes.

Put the integral back in, and differentiate the whole equation once to clear the integral sign. Every term moves up a power of $s$, and $K_i$ becomes the constant term:

$$L\,s^3 + K_d\,s^2 + (K_p - g)\,s + K_i = 0$$

For a cubic $a_3s^3 + a_2s^2 + a_1s + a_0$, the [[routh-hurwitz-criterion]] from the [stability lesson](lesson:stability-poles) asks for positive coefficients and, on top of that, $a_2a_1 > a_3a_0$. Here that's $K_d(K_p - g) > L\,K_i$, a ceiling on $K_i$ that sits lower the less damping you have.

:::think
The figure starts with $K_p = 20$ and $K_d = 4$. Before you add any integral gain, predict how large $K_i$ can get before the linear model says the broom goes unstable.

---

Solve the condition $K_d(K_p - g) > L K_i$ for $K_i$, with $L = 1.2\,\text{m}$:

$$K_i < \frac{K_d\,(K_p - g)}{L} = \frac{4 \times (20 - 9.81)}{1.2} = 34\ \text{m/s}^3\ \text{per rad}$$

So the linear model puts the edge at about 34, beyond which the broom swings with growing amplitude. It leaves out the hand's lag, though, and lag eats into the margin, so expect the broom in the figure to go sooner, somewhere in the twenties.
:::

::::step[Balance the broom]{auto="pendulum-balanced"}
The figure starts with $K_p = 20$ and $K_d = 4$, which hold the broom comfortably. Press **Run** and poke the broom, by clicking beside it or with the buttons, and watch the hand catch it.

Then set $K_d = 0$ and poke again. With **Hand lag** on, as it is when the figure starts, P alone can't hold the broom: it swings wider each time and falls. Try $K_p$ below 9.8 as well, where the hand's spring is weaker than gravity's.

Next, restore $K_d$ and find the smallest value that still recovers cleanly from a poke. Last, add $K_i$ in steps of 5. What does it buy you, and at what point does it tip the broom over?

The step ticks itself when the broom is still upright 10 s after a poke and has stayed within ±5° for the last 5 of those seconds.

:::sim[Broom rig]
::widget{name="pid-lab" rig="broom"}
:::
::::

Two things there may have surprised you. The first is that after a poke the hand keeps sliding along at a steady speed. Nothing in this controller cares where the hand is, only that the broom is upright, and a broom carried along at constant speed is as upright as one standing still.

How fast does the hand end up going? We can find out without solving for the motion. Leave the integral gain at zero, and say the poke sets the broom turning at a rate $\omega_0$ while it's still upright and the hand is still at rest. Two equations hold from then on, one for the broom and one for the hand:

$$L\ddot\theta = g\,\theta - a, \qquad a = K_p\,\theta + K_d\,\dot\theta$$

:::think
Integrate both of them over the whole recovery, from the moment of the poke until the broom is upright and no longer turning. The integral of $\theta$ turns up in both. You don't know it, so get rid of it, and find the speed $v$ the hand is left with.

```formula
lhs: v
answer: L * w0 * Kp / (Kp - g)
vars: [L, w0, Kp, g]
symbols: {w0: \omega_0, Kp: K_p}
catch:
  - answer: L * w0
    say: That's what the poke itself put in. While the broom leans, gravity adds something as well.
  - answer: L * w0 * Kp / (Kp + g)
    say: Check the sign of the gravity term. Does gravity help the hand or work against it?
  - answer: L * w0 * g / (Kp - g)
    say: That's only the part that gravity adds. The poke gave the broom something too.
```

---

Call the integral of the lean $J = \int\theta\,dt$. The hand starts at rest, so the integral of its acceleration $a$ is just its final speed $v$.

In the broom's equation the left side integrates to $L$ times the change in the turning rate, which goes from $\omega_0$ to zero. In the hand's equation the integral of $\dot\theta$ is the total change in the lean, from upright to upright, which is nothing. So

$$-L\omega_0 = g\,J - v, \qquad v = K_p\,J$$

The second gives $J = v/K_p$. Put that into the first and collect the $v$'s, $v\,(1 - g/K_p) = L\omega_0$, and

$$v = L\,\omega_0\,\frac{K_p}{K_p - g}$$

The figure's poke is $0.8\,\text{rad/s}$, so with $L = 1.2\,\text{m}$ and $K_p = 20$ the hand ends up doing $1.2 \times 0.8 \times 20/10.19 \approx 1.9\,\text{m/s}$. The damping $K_d$ isn't in the formula at all. A stiffer hand ends up slower, but never slower than $L\omega_0$, because that's the speed at which the poke knocked the top of the broom sideways, and in the end the hand has to keep up with it.
:::

Holding the position as well needs a second, slower loop wrapped around the first, which is what the [thrust-vector-control lab](lesson:lab-tvc-hopper) builds.

The second is that the integral doesn't help. On the hover rig it earned its place by canceling a steady disturbance, the weight. The broom has no steady disturbance for it to cancel, so all it adds is phase lag, which is the last thing an unstable plant needs.

:::intuition[The rocket is the broom]
Put the broom's pivot at the engine, and in place of the hand's sideways acceleration, let the engine swing its thrust to one side on its gimbal. A rocket whose aerodynamic center of pressure sits ahead of its center of mass tips over just as the broom does, with the air taking the part that gravity played. Its lean grows at a rate set by $\mu_\alpha$, the angular acceleration the air produces per radian of angle of attack, in place of $g/L$. The [thrust vector control](lesson:tvc-control) lesson writes this out.
:::

```problem
id: broom-time-to-double
level: 2
params:
  L: {range: [0.4, 2.0], step: 0.1}
derived:
  p: sqrt(9.80665 / L)
  t2: ln(2) / p
prompts:
  - |
    A broom is modeled as a point mass on a light stick of length ${{L}}\,\text{m}$, balanced on a hand that's held still. How long does a small lean take to double?
  - |
    An inverted pendulum, a point mass on a light rod ${{L}}\,\text{m}$ long, is released with a tiny tilt and no control. Find its time to double, in seconds.
answer: t2
unit: s
hints:
  - With nothing moving the base, the small-lean equation is $\ddot\theta = (g/L)\,\theta$. Find its positive pole.
  - Something that grows as $e^{pt}$ doubles when $e^{pt} = 2$, that is, after $\ln 2/p$.
solution: |
  Nothing moves the base, so its acceleration is $a = 0$ and the small-lean equation is $\ddot\theta = (g/L)\theta$. Trying $\theta = e^{st}$ gives $s^2 = g/L$, so the poles are $s = \pm\sqrt{g/L}$, and the one that matters is the positive one:

  $$p = \sqrt{\frac{9.807}{ {{L}} }} \approx {{p:4}}\,\text{s}^{-1}$$

  The lean grows as $e^{pt}$ and doubles when $e^{pt} = 2$, so it doubles every $t_2 = \ln 2 / p = 0.6931 / {{p:4}} \approx {{t2:3}}\,\text{s}$. Longer brooms are easier to balance, because each doubling takes longer: $t_2$ goes as $\sqrt L$.
```

```problem
id: broom-integral-limit
level: 2
params:
  kp: {range: [14, 40], step: 1}
  kd: {range: [2, 8], step: 0.5}
  L: {range: [0.8, 1.6], step: 0.1}
derived:
  kimax: kd * (kp - 9.80665) / L
prompt: |
  The broom's hand applies $a = K_p\theta + K_i\!\int\!\theta + K_d\dot\theta$ with $K_p = {{kp}}\,\text{m/s}^2$ per rad and $K_d = {{kd}}$ (m/s² per rad/s), on a stick of length $L = {{L}}\,\text{m}$. Above what integral gain $K_i$ does the linear closed loop become unstable?
answer: kimax
unit: m/s³
hint: The characteristic polynomial is $L s^3 + K_d s^2 + (K_p - g) s + K_i$. A cubic $a_3 s^3 + a_2 s^2 + a_1 s + a_0$ with positive coefficients is stable if $a_2 a_1 > a_3 a_0$.
solution: |
  Line the polynomial $L s^3 + K_d s^2 + (K_p - g)s + K_i$ up with the cubic: $a_3 = L$, $a_2 = K_d$, $a_1 = K_p - g$ and $a_0 = K_i$. All four are positive as long as $K_p > g$, so the condition left from Routh–Hurwitz is $a_2a_1 > a_3a_0$, which is $K_d(K_p - g) > L K_i$. Solve it for $K_i$:

  $$K_{i,\max} = \frac{K_d\,(K_p - g)}{L} = \frac{ {{kd}} \times ({{kp}} - 9.807)}{ {{L}} } \approx {{kimax:3}}\,\text{m/s}^3\ \text{per rad}$$

  Push $K_i$ past this and the integral's phase lag wins: the broom swings back and forth with growing amplitude until it falls.
```

```problem
id: how-slow-is-your-hand
level: 3
cases:
  - {ok: 1, verdict: "That's above the $9.81\\,\\text{m/s}^2$ per radian that gravity uses up, so there's stiffness left over and the stick can be held."}
  - {ok: 0, verdict: "But the hand has to beat gravity first, and that takes more than $9.81\\,\\text{m/s}^2$ per radian. No gain satisfies both, so the answer is 0. This cart is too slow for the job, whatever the length of the stick, and I'd look for a quicker motor before touching the gains again."}
params:
  kp: {range: [16, 30], step: 1}
  t0: {range: [0.04, 0.12], step: 0.005}
  hi: {range: [16, 36], step: 1}
  lo: {range: [4.5, 8], step: 0.5}
derived:
  kd: round(t0 * kp, 2)
  tau: kd / kp
  tms: 1000 * tau
  lim: round(2 * tau * if(ok == 1, hi, lo), 2)
  raw: lim / (2 * tau)
  top: ok * raw
prompt: |
  In the figure, what the hand does trails what the controller asks for, with a time constant $\tau$. Put that in, leave the integral out, and for small leans the hand and the broom obey

  $$\tau\,\dot a + a = K_p\,\theta + K_d\,\dot\theta, \qquad L\ddot\theta = g\,\theta - a$$

  The lab had you hunt for the smallest $K_d$ that still holds the broom. That number says something about the hand, and we'll use it.
steps:
  - ask: |
      Assume $K_p > g$. Below what value of $K_d$ does the broom swing wider each time? Give it in terms of whichever of $K_p$, $\tau$, $L$ and $g$ it depends on.
    lhs: K_{d,\min}
    answer: tau * Kp
    vars: {Kp: [12, 40], tau: [0.02, 0.2], L: [0.5, 2], g: [9, 10]}
    symbols: {Kp: K_p, tau: \tau}
    catch:
      - {answer: tau * (Kp - g), say: "Close. When you multiply the broom's equation through by the lag, gravity's term gets multiplied as well, and it leaves a piece in the coefficient of s."}
      - {answer: tau * g, say: "That only makes the coefficient of s positive. A cubic asks for more than positive coefficients."}
    hints:
      - Try $e^{st}$ in both equations and eliminate $a$. The lag turns the quadratic into a cubic.
      - The condition for a cubic, $a_2a_1 > a_3a_0$, is in [the stability lesson](lesson:stability-poles).
    solution: |
      With $e^{st}$ in both equations each dot becomes a factor of $s$. The broom's gives $a = (g - Ls^2)\,\theta$, and putting that into the hand's,

      $$(\tau s + 1)(g - Ls^2) = K_p + K_d s$$

      Multiply out and bring everything to one side:

      $$L\tau\,s^3 + L\,s^2 + (K_d - g\tau)\,s + (K_p - g) = 0$$

      [Routh–Hurwitz](lesson:stability-poles) for a cubic asks for $a_2a_1 > a_3a_0$, which is $L\,(K_d - g\tau) > L\tau\,(K_p - g)$. The $L$ divides out, the $g\tau$ is on both sides, and what's left is

      $$K_d > \tau K_p$$

      Neither the length of the broom nor gravity is in it. For the figure's hand, with $\tau = 0.05\,\text{s}$ and $K_p = 20$, it says 1.0. The figure itself needs about 1.1, because its controller acts only 50 times a second, and that's a little extra lag.
  - ask: |
      You've built a rig of your own, a motor-driven cart with a stick hinged on top, and nobody knows how quickly the cart follows its commands. With $K_p = {{kp}}\,\text{m/s}^2$ per radian you turn $K_d$ down slowly. At $K_d = {{kd:.2f}}\,\text{m/s}$ per radian, a small knock leaves the stick swinging steadily, neither growing nor dying away. What's the cart's time constant, in milliseconds?
    answer: tms
    unit: ms
    solution: |
      Swinging steadily is the edge itself, so this is $K_{d,\min}$, and $\tau = K_{d,\min}/K_p$:

      $$\tau = \frac{ {{kd:.2f}} }{ {{kp}} } = {{tau:4}}\,\text{s} \approx {{tms:3}}\,\text{ms}$$

      You've timed the cart without putting a stopwatch on it. (Any delay in the electronics is counted in, which is what you want.)
  - ask: |
      The rate signal is noisy, and above $K_d = {{lim:.2f}}\,\text{m/s}$ per radian the motor chatters. You also want $K_d$ to be at least twice the smallest value that holds the stick. What's the largest $K_p$ you can use? If no $K_p$ will keep the stick up under those conditions, answer 0.
    answer: top
    unit: m/s²
    tolerance: 0.03
    hints:
      - The smallest $K_d$ that holds goes up with $K_p$, so a ceiling on $K_d$ is a ceiling on $K_p$.
      - What is the least $K_p$ that gives the stick any stiffness at all?
    solution: |
      Twice the smallest value is $2\tau K_p$, and that mustn't exceed the ${{lim:.2f}}$ the motor will stand:

      $$K_p \le \frac{ {{lim:.2f}} }{2 \times {{tau:4}} } \approx {{raw:3}}\,\text{m/s}^2\ \text{per radian}$$

      {{verdict}}
```

## Gains by design

Tuning by hand got you there, but it doesn't scale. You can feel your way around two gains on one loop, but not around a vehicle full of loops that interact. Nor does it explain itself: you found good gains without learning why they were good. [[pole-placement|Pole placement]] deals with both. We decide where the closed-loop poles should be and work backward to the gains.

For the hover loop that's almost too easy. With feed-forward on and $K_i = 0$ the closed loop is $s^2 + K_d s + K_p$, and a second-order system with [[natural-frequency]] $\omega_n$ and damping ratio $\zeta$ has the polynomial $s^2 + 2\zeta\omega_n s + \omega_n^2$. Two coefficients and two gains, so we match them:

$$s^2 + K_d\,s + K_p = s^2 + 2\zeta\omega_n s + \omega_n^2 \quad\Longrightarrow\quad K_p = \omega_n^2,\qquad K_d = 2\zeta\omega_n$$

The [stability lesson](lesson:stability-poles) then tells us what a step will look like before we fly it. The overshoot depends on $\zeta$ alone, and the 2% [[settling-time]] on $\zeta\omega_n$, because the oscillation's envelope $e^{-\zeta\omega_n t}$ falls to 2% when $\zeta\omega_n t = \ln 50 \approx 3.9$:

$$M_p = e^{-\pi\zeta/\sqrt{1-\zeta^2}}, \qquad t_s \approx \frac{4}{\zeta\omega_n}$$

::::step[Place the poles]{auto="pole-placement"}
The target is $\omega_n = 1.2\,\text{rad/s}$ and $\zeta = 0.75$. Before you touch the figure, work out $K_p$ and $K_d$ on paper and predict the overshoot and the settling time. Then set the gains (the arrow keys move a focused slider in small steps), check that feed-forward is on, **Engine lag** is off and $K_i = 0$, and step 5 m. The step ticks itself when your gains are within 4% of the formula's and the response overshoots by no more than 5% and settles within 6 s.

:::sim[Hover rig, again]
::widget{name="pid-lab" rig="hover"}
:::
::::

:::example[Checking the design before flying it]
For $\omega_n = 1.2$ and $\zeta = 0.75$, what response do we expect, and what limits the prediction?

---

We chose a frequency and a damping ratio, but the figure takes gains and shows an overshoot and a settling time. So there are two translations to make, one into the gains and one into the response, and we have a pair of formulas for each. The gains first: $K_p = 1.2^2 = 1.44\,\text{s}^{-2}$, and $K_d = 2 \times 0.75 \times 1.2 = 1.80\,\text{s}^{-1}$.

For the overshoot we need $\zeta/\sqrt{1-\zeta^2}$. With $\zeta = 0.75$, $1 - \zeta^2 = 0.4375$, whose square root is $0.6614$, so the ratio is $0.75/0.6614 = 1.134$ and $M_p = e^{-\pi \times 1.134} \approx e^{-3.56} \approx 2.8\%$. The settling time is $4/(\zeta\omega_n) = 4/0.9 = 4.4\,\text{s}$. Both sit comfortably inside the 5% and 6 s of the specification.

What have we left out? The linear model doesn't know the throttle has limits. At the instant of a 5 m step the controller asks for $K_p \times 5 = 7.2\,\text{m/s}^2$, and the engine can give only $5.2\,\text{m/s}^2$. So the thrust clips, but only for a fraction of a second, and the response hardly notices: the simulator gives about 2.6% and 4.7 s. (The extra 0.3 s isn't the engine's doing. $4/(\zeta\omega_n)$ is a rule of thumb, and here it comes out a little short.) A 20 m step asks for about $29\,\text{m/s}^2$ and keeps the throttle pinned for about three seconds, and then the prediction fails: the overshoot is about 5% and the settling takes 6 s.
:::

Now look back at the gains you found by hand in step 2. If they were close to these, what you were doing by feel was pole placement. What the formulas $K_p = \omega_n^2$ and $K_d = 2\zeta\omega_n$ add is a place to start, and a way to see what you trade when you leave it. Raise $K_p$ alone and the loop gets faster, since $\omega_n = \sqrt{K_p}$, but less damped, since $\zeta = K_d/(2\sqrt{K_p})$. Raise $K_d$ alone and only the damping changes.

Suppose what you want is a shorter settling time, though. Which gain do you reach for?

:::think
$K_p$ looks like the one, since it sets $\omega_n$. Before you turn it up, put the two gains into $t_s \approx 4/(\zeta\omega_n)$ and see what the settling time depends on.

```formula
lhs: t_s
answer: 8 / Kd
vars: [Kp, Kd]
symbols: {Kp: K_p, Kd: K_d}
catch:
  - answer: 4 / Kd
    say: Nearly. Look at the factor in front of the product of the damping ratio and the natural frequency in the formula for the derivative gain.
  - answer: 4 / sqrt(Kp)
    say: That's 4 over the natural frequency alone. The damping ratio is in there too, and it depends on both gains.
```

---

The product $\zeta\omega_n$ is already in one of the gains. $K_d = 2\zeta\omega_n$, so $\zeta\omega_n = K_d/2$ and

$$t_s \approx \frac{4}{K_d/2} = \frac{8}{K_d}$$

$K_p$ has dropped out. Turn it up and the rocket swings faster, inside an envelope that shrinks no sooner than before. For the gains we placed, $8/1.80 = 4.4\,\text{s}$, the same as we had. (All of this is for a loop that rings, with $\zeta$ below 1. Go on raising $K_d$ past that and the two poles part company along the real axis, and the slower of them makes the rocket creep.)
:::

```problem
id: pd-gains-for-spec
level: 1
quick: true
params:
  wn: {range: [0.6, 3], step: 0.1}
  zeta: {range: [0.5, 0.9], step: 0.05}
derived:
  kp: wn^2
  kd: 2 * zeta * wn
prompts:
  - |
    The hover loop with gravity feed-forward is $\ddot z = K_p e - K_d \dot z$. The design calls for $\omega_n = {{wn}}\,\text{rad/s}$ and $\zeta = {{zeta}}$. What derivative gain $K_d$ is needed, in $\text{s}^{-1}$? (Its partner is $K_p = {{kp:3}}\,\text{s}^{-2}$.)
  - |
    Choose $K_d$ for PD control of $1/s^2$ so that the closed loop has natural frequency ${{wn}}\,\text{rad/s}$ and damping ratio ${{zeta}}$.
answer: kd
unit: 1/s
hint: Match $s^2 + K_d s + K_p$ with $s^2 + 2\zeta\omega_n s + \omega_n^2$.
solution: |
  The closed loop is $s^2 + K_d s + K_p$, and we want it to be $s^2 + 2\zeta\omega_n s + \omega_n^2$, so match the coefficients one power of $s$ at a time. The constant terms give $K_p$ and the terms in $s$ give $K_d$:

  $$K_p = \omega_n^2 = {{wn}}^2 = {{kp:3}}\,\text{s}^{-2}, \qquad K_d = 2\zeta\omega_n = 2 \times {{zeta}} \times {{wn}} = {{kd:3}}\,\text{s}^{-1}$$
```

```problem
id: broom-pole-placement
type: expression
level: 3
vars: {wn: [1, 6], L: [0.5, 2], g: [9, 10]}
symbols: {wn: \omega_n}
lhs: K_p
catch:
  - {answer: L * wn^2, say: "That's the stiffness you want. Gravity takes some of the gain away before any stiffness is left."}
  - {answer: g + wn^2, say: "The standard form starts with a plain s squared. What does yours start with?"}
prompt: |
  For the broom under PD control, the closed loop is $L s^2 + K_d s + (K_p - g) = 0$. Find the proportional gain $K_p$ that places the closed-loop natural frequency at $\omega_n$, in terms of $\omega_n$, $L$ and $g$.
answer: g + L * wn^2
answerTex: K_p = g + L\,\omega_n^2
solution: |
  To compare with the standard form, the $s^2$ term needs a coefficient of 1, so divide through by $L$: $s^2 + (K_d/L)\,s + (K_p - g)/L = 0$. Now match the constant term with $\omega_n^2$:

  $$\frac{K_p - g}{L} = \omega_n^2 \quad\Longrightarrow\quad K_p = g + L\,\omega_n^2$$

  Read it from the left. The first $g$ of gain only cancels gravity's tipping, and it's what sits above that which gives the broom any stiffness. (Matching the $s$ terms the same way gives $K_d = 2\zeta\omega_n L$.)
```

:::recap
- PD on a double integrator gives $s^2 + K_d s + K_p$: $K_p$ sets the speed ($\omega_n^2$) and $K_d$ the damping ($2\zeta\omega_n$). P alone oscillates, and lag makes the oscillation grow.
- Without feed-forward, P alone sags by $g/K_p$. The integral removes the error by learning the hover thrust, at the cost of some extra overshoot.
- An actuator limit together with an integrator gives windup and a large overshoot. Anti-windup stops integrating while the actuator is pinned.
- D on a noisy measurement amplifies the noise. Filter it, or estimate the velocity better.
- An unstable plant such as the broom needs $K_p$ large enough to overcome the instability ($K_p > g$) and D for damping. I adds lag and can destabilize it.
:::

```problem
id: finish-the-broom-gains
level: 1
params:
  L: {choice: [0.5, 0.6, 0.7, 0.8, 1.2, 1.3, 1.4, 1.5, 1.6]}
  zeta: {range: [0.6, 0.8], step: 0.05}
  ts: {range: [1.2, 2.4], step: 0.2}
derived:
  wn: 4 / (zeta * ts)
  need: L * wn^2
  kp: 9.80665 + need
  kd: 2 * zeta * wn * L
prompt: |
  This one is half done, and you finish it.

  A cart on a rail takes the hand's place. A light stick ${{L}}\,\text{m}$ long is hinged on it, with a small heavy mass at the top, and the cart accelerates at $a = K_p\theta + K_d\dot\theta$. After a knock we want the stick back within 2% of upright in ${{ts}}\,\text{s}$, with a damping ratio of ${{zeta}}$.

  **First,** the settling time and the damping ratio fix the natural frequency:

  $$\omega_n = \frac{4}{\zeta\,t_s} = \frac{4}{ {{zeta}} \times {{ts}} } \approx {{wn}}\,\text{rad/s}$$

  **Second,** the closed loop we found for the broom, divided through by $L$ so that it starts with a plain $s^2$, is

  $$s^2 + \frac{K_d}{L}\,s + \frac{K_p - g}{L} = 0$$

  **Third,** set it beside $s^2 + 2\zeta\omega_n s + \omega_n^2$ and find $K_p$.
answer: kp
unit: m/s²
hints:
  - $K_p$ is only in the constant term, and so is $\omega_n^2$.
  - $K_p$ has two jobs here. It cancels gravity, and then it supplies the stiffness.
solution: |
  $K_p$ is only in the constant term, so match that with $\omega_n^2$, and solve:

  $$\frac{K_p - g}{L} = \omega_n^2 \quad\Longrightarrow\quad K_p = g + L\,\omega_n^2 = 9.807 + {{L}} \times {{wn}}^2 \approx {{kp}}\,\text{m/s}^2\ \text{per radian}$$

  Of that, 9.8 only cancels gravity, and the other ${{need:3}}$ is the spring. The terms in $s$ give the second gain the same way, $K_d = 2\zeta\omega_n L \approx {{kd:3}}\,\text{m/s}$ per radian.
```

```problem
id: how-many-steps
level: 3
params:
  m: {range: [1700, 2000], step: 50}
  H: {range: [15, 40], step: 5}
  ts: {range: [4, 7], step: 0.5}
  zeta: {range: [0.7, 0.8], step: 0.05}
derived:
  thr: 30000 / m
  amax: thr - 9.80665
  wn: 4 / (zeta * ts)
  kp: wn^2
  dz: amax / kp
  raw: H / dz
  n: ceil(raw)
  each: H / n
require: [raw > 1.1, raw - floor(raw) > 0.1, raw - floor(raw) < 0.9]
prompt: |
  The test rocket is going to photograph a launch tower. It has to climb ${{H}}\,\text{m}$ in equal steps and hold still at each stop. A step counts as finished once the rocket is within 2% of the step's size, and that may take no longer than ${{ts}}\,\text{s}$. The controller is the lab's PD with gravity feed-forward, tuned for $\zeta = {{zeta}}$. The rocket's mass is ${{m}}\,\text{kg}$ (the flight computer knows it), and the engine gives at most $30\,\text{kN}$ and at least $12\,\text{kN}$.

  The photographer would like as few stops as possible. You don't want the throttle to run into its upper limit on any step, because then your predictions no longer hold. How many steps? (The usual rule of thumb for the settling time is close enough.)
answer: n
abs: 0.05
hints:
  - When during a step does the controller ask for the most thrust, and what is it asking for then?
  - The time allowed sets the slowest loop you can use, and so the smallest $K_p$. How large a step can that $K_p$ take?
solution: |
  Bigger steps mean fewer of them, and what limits a step is the thrust. The controller asks for the most at the very start, when the error is the whole step $\Delta z$ and the rocket isn't moving yet: $K_p\,\Delta z$ of upward acceleration. The engine has

  $$\frac{30{,}000}{ {{m}} } - 9.807 \approx {{amax:3}}\,\text{m/s}^2$$

  to spare. So we want $K_p$ as small as we can have it, and that's where the clock comes in. Settling within ${{ts}}\,\text{s}$ needs $4/(\zeta\omega_n) \le {{ts}}\,\text{s}$, so the slowest loop that will do has

  $$\omega_n = \frac{4}{ {{zeta}} \times {{ts}} } \approx {{wn:4}}\,\text{rad/s}, \qquad K_p = \omega_n^2 \approx {{kp:4}}\,\text{s}^{-2}$$

  and the largest step it can take without touching the limit is ${{amax:3}}/{{kp:4}} \approx {{dz:3}}\,\text{m}$. The climb is ${{raw:3}}$ of those, so it takes ${{n}}$ steps of ${{each:3}}\,\text{m}$.

  The lower limit isn't in play. With this much damping the rocket brakes far more gently than it sets off. If the photographer wants fewer stops, give each one more time: the largest step grows as the square of $t_s$.
```

```problem
id: wrong-number-in-the-box
level: 3
cases:
  - {which: 0, gname: "$K_p$", other: "$K_d$"}
  - {which: 0, gname: "$K_p$", other: "$K_d$"}
  - {which: 1, gname: "$K_d$", other: "$K_p$"}
params:
  wp: {range: [0.8, 1.2], step: 0.1}
  zp: {choice: [0.7, 0.75, 0.8]}
  f: {range: [1.7, 2.6], step: 0.1}
  k: {range: [0.35, 0.65], step: 0.05}
derived:
  kpP: round(wp^2, 2)
  kdP: round(2 * zp * wp, 2)
  kp0: if(which == 0, kpP * f, kpP)
  kd0: if(which == 1, kdP * k, kdP)
  wd0: sqrt(kp0 - kd0^2 / 4)
  tp: round(pi / wd0, 2)
  up: round(2 * exp(-kd0 / 2 * pi / wd0), 3)
  peak: 12 + up
  Mp: up / 2
  lnM: -ln(Mp)
  sg: lnM / tp
  wd: pi / tp
  kd: 2 * sg
  kp: wd^2 + sg^2
  ans: if(which == 0, kp, kd)
  plan: if(which == 0, kpP, kdP)
require: [kp0 < 2.5, up > 0.06]
prompt: |
  Before a flight somebody typed the hover gains into the flight computer from the design sheet, which says $K_p = {{kpP:.2f}}\,\text{s}^{-2}$ and $K_d = {{kdP:.2f}}\,\text{s}^{-1}$. The controller is the lab's PD, with gravity feed-forward on and the D term on the measured climb rate.

  On the first test the rocket is hovering at $10\,\text{m}$ and the setpoint is stepped to $12\,\text{m}$. It overshoots more than anybody expected. The record says it peaked at ${{peak:.3f}}\,\text{m}$, ${{tp:.2f}}\,\text{s}$ after the step, and the throttle never touched a limit.

  One of the two gains was typed wrongly. What value is in the computer in its place?
answer: ans
tolerance: 0.04
hints:
  - The record gives you two numbers, a height and a time, and there are two gains to find.
  - The first peak comes at $t_p = \pi/\omega_d$, and by then the envelope has shrunk to $e^{-\zeta\omega_n t_p}$, which is the overshoot as a fraction of the step. Both are in [the stability lesson](lesson:stability-poles).
solution: |
  Two gains are in doubt and the record has two numbers in it, so work both gains out from the record and compare them with the sheet.

  The rocket went ${{up:.3f}}\,\text{m}$ past a $2\,\text{m}$ step, an overshoot of ${{Mp:4}}$ of the step. From [the stability lesson](lesson:stability-poles), the overshoot is what's left of the envelope $e^{-\zeta\omega_n t}$ at the first peak, so

  $$\zeta\omega_n = \frac{-\ln {{Mp:4}} }{ {{tp:.2f}} } \approx {{sg:4}}\,\text{s}^{-1} \quad\Longrightarrow\quad K_d = 2\zeta\omega_n \approx {{kd:3}}\,\text{s}^{-1}$$

  The time of the peak gives the frequency of the swing, $\omega_d = \pi/{{tp:.2f}} \approx {{wd:4}}\,\text{rad/s}$. The natural frequency follows from the two of them, because $\omega_n^2 = \omega_d^2 + (\zeta\omega_n)^2$:

  $$K_p = \omega_n^2 = {{wd:4}}^2 + {{sg:4}}^2 \approx {{kp:3}}\,\text{s}^{-2}$$

  The sheet has $K_p = {{kpP:.2f}}$ and $K_d = {{kdP:.2f}}$. So {{other}} is as it should be, and the wrong one is {{gname}}, which is ${{ans:3}}$ in the computer instead of ${{plan:.2f}}$. A large overshoot by itself couldn't have told you which, since too much $K_p$ and too little $K_d$ both cause one.
```
