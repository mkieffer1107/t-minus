---
id: lab-pid-tuning
title: "Lab: Tune a PID"
summary: Hover the test rocket in one dimension and balance a broom on a moving hand, first tuning the gains by feel and then working them out on paper.
kind: lab
minutes: 50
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

:::think
Why does a 0.3 m jitter in the altimeter make the throttle swing from limit to limit? And why, with the noise on and no filter, does the rocket drift several meters *up* instead of just shaking about its setpoint?

---

The swinging comes from the D term, because it differentiates the measurement, and differentiating noise makes it much bigger. Two readings 0.02 s apart each carry their own independent error of 0.3 m, so their difference is off by about $0.3\sqrt2 \approx 0.4\,\text{m}$. Divided by the 0.02 s between them, that looks like a climb rate of $\sim 20\,\text{m/s}$, all of it invented. Multiply by your $K_d = 1.6$ and the controller is demanding over $30\,\text{m/s}^2$ in random directions, fifty times a second, from an engine with only a few meters per second squared to give either way.

A [[derivative-filter]] averages the noise out before the D term sees it. This one is a first-order low-pass filter with a time constant of 0.25 s, and it costs a little phase lag, since a smoothed rate is always slightly out of date. That lag costs much less damping than halving $K_d$, which would halve $\zeta = K_d/(2\sqrt{K_p})$ outright. And halving $K_d$ hardly quiets the throttle at all, because half of that invented demand is still several times what the engine can give either way. Real flight software does better still, estimating the velocity with a filter that also uses an accelerometer, which we'll meet in [estimation](lesson:estimation-filters).

The drift comes from the throttle limits. Hovering takes $mg \approx 19{,}600\,\text{N}$, which is 65% of the engine's 30 kN, and that's 25 points above the 40% floor but 35 points below the 100% ceiling. So a command that's mostly zero-mean noise around 65% gets clipped more at the floor than at the ceiling. The *average* thrust comes out above what hovering needs, and the rocket climbs until the P term (or the integral) asks for enough less to cancel the bias. A saturating actuator turns noise into a steady push, which is one more reason to keep noise out of the loop.
:::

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

Two things there may have surprised you. The first is that after a poke the hand keeps sliding along at a steady speed. Nothing in this controller cares where the hand is, only that the broom is upright, and a broom carried along at constant speed is as upright as one standing still. Holding the position as well needs a second, slower loop wrapped around the first, which is what the [thrust-vector-control lab](lesson:lab-tvc-hopper) builds.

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

The gains first: $K_p = 1.2^2 = 1.44\,\text{s}^{-2}$, and $K_d = 2 \times 0.75 \times 1.2 = 1.80\,\text{s}^{-1}$.

For the overshoot we need $\zeta/\sqrt{1-\zeta^2}$. With $\zeta = 0.75$, $1 - \zeta^2 = 0.4375$, whose square root is $0.6614$, so the ratio is $0.75/0.6614 = 1.134$ and $M_p = e^{-\pi \times 1.134} \approx e^{-3.56} \approx 2.8\%$. The settling time is $4/(\zeta\omega_n) = 4/0.9 = 4.4\,\text{s}$. Both sit comfortably inside the 5% and 6 s of the specification.

What have we left out? The linear model doesn't know the throttle has limits. At the instant of a 5 m step the controller asks for $K_p \times 5 = 7.2\,\text{m/s}^2$, and the engine can give only $5.2\,\text{m/s}^2$. So the thrust clips, but only for a fraction of a second, and the response hardly notices: the simulator gives about 2.6% and 4.7 s. (The extra 0.3 s isn't the engine's doing. $4/(\zeta\omega_n)$ is a rule of thumb, and here it comes out a little short.) A 20 m step asks for about $29\,\text{m/s}^2$ and keeps the throttle pinned for about three seconds, and then the prediction fails: the overshoot is about 5% and the settling takes 6 s.
:::

Now look back at the gains you found by hand in step 2. If they were close to these, what you were doing by feel was pole placement. What the formulas $K_p = \omega_n^2$ and $K_d = 2\zeta\omega_n$ add is a place to start, and a way to see what you trade when you leave it. Raise $K_p$ alone and the loop gets faster, since $\omega_n = \sqrt{K_p}$, but less damped, since $\zeta = K_d/(2\sqrt{K_p})$. Raise $K_d$ alone and only the damping changes.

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
prompt: |
  For the broom under PD control, the closed loop is $L s^2 + K_d s + (K_p - g) = 0$. Write the proportional gain $K_p$ that places the closed-loop natural frequency at $\omega_n$ (write it `wn`), in terms of `wn`, `L` and `g`.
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
