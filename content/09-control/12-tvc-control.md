---
id: tvc-control
title: Thrust Vector Control
summary: Designing the attitude loop that keeps an unstable rocket upright while it loses mass, bends and sloshes.
minutes: 115
prereqs:
  - rocket-6dof
  - frequency-domain
  - state-feedback
exercises:
  - rocket-6dof
  - pid-control
  - frequency-domain
objectives:
  - Find a rocket's time to double and its control authority from the pitch-plane model
  - Design a PD attitude loop and check its margins with actuator lag and delay
  - Explain how aerodynamic instability sets a minimum bandwidth, and find which of the actuator, the delay and the flexible structure sets the maximum
  - Size a notch filter for a bending mode, and check it again when the mode moves
  - Work out what falling mass or a lost engine does to the loop, and tell from a flight record what has changed
practice:
  - finish-the-margin
  - how-much-wind
  - did-the-engine-quit
  - engine-out-lean
  - faster-actuator
  - notch-that-stayed-put
  - why-a-window
terms:
  - thrust-vector-control
  - actuator-saturation
  - notch-filter
  - control-authority
  - time-to-double
  - rate-gyro-feedback
  - bending-mode-filter
notes: "θ(s)/δ(s) = μ_c / (s² − μ_α). Same notation as rocket-6dof. Minimum bandwidth from time-to- double;
  maximum from actuator (~5-10 Hz), sample delay and first bending mode. Use test rocket and a Falcon-9-like case.
  Widget: TVC loop designer (Kp, Kd, actuator bandwidth, delay; shows margins and response to a wind gust)."
---

You can balance a broom upright on the palm of your hand. Your eyes catch the lean as it starts, and your hand moves underneath before it gets away. Now make it harder. Suppose the broom loses 40% of its mass while you hold it, that it bends, that liquid sloshes about inside it, and that your hand has been swapped for a motor that can't follow anything much faster than about 10 Hz and may never tilt more than 8°.

That's the job of [[thrust-vector-control]], steering a rocket by swiveling its engine. We'll do it for the test rocket, the small single-engine vehicle that takes off and lands vertically and has been our example all through the control lessons. Flying fast and left to itself, it would double its lean every 0.35 seconds.

The loop that holds it up has a speed limit at both ends. Too slow, and the rocket falls over before the loop can catch it, which you'd guess. But the loop can also be too fast, and on a large launch vehicle the room between the two limits is only about a factor of four.

## The plant: an inverted broom with a motor

We built the model for this in [the rigid-body lesson](lesson:rocket-6dof), so I'll only bring it back. The engine pushes sideways from below the center of gravity, the air pushes sideways ahead of it, and dividing each moment by the pitch inertia $I$ gives the [[pitch-plane-model]]:

$$\ddot\theta = \mu_c\,\delta + \mu_\alpha\,\alpha, \qquad \mu_c = \frac{F\,l_{cg}}{I}, \qquad \mu_\alpha = \frac{N_\alpha\,l_{cp}}{I}$$

Here $\theta$ is the pitch, $\delta$ the [[engine-gimbal]] angle and $\alpha$ the [[angle-of-attack]]. $\mu_c$ is the control effectiveness, the angular acceleration you get per radian of gimbal from the thrust $F$ acting at a lever arm $l_{cg}$ below the CG. $\mu_\alpha$ is the same thing for the air, with the [[normal-force-slope|normal-force slope]] $N_\alpha$ in place of the thrust. It's positive when the [[center-of-pressure]] sits a distance $l_{cp}$ ahead of the CG, which is the usual case for a rocket without fins, and positive is the bad sign: the air's moment then turns the nose further the way it's already leaning. The drawing shows the two moments and the loop that balances them.

::figure[The pitch plane of a rocket leaning by $\theta$ from its flight path. The normal force at the center of pressure, ahead of the CG, turns the nose further away; the sideways part of the gimbaled thrust, a distance $l_{cg}$ below the CG, turns it back. The rate gyro, flight computer and actuator close the loop. Angles exaggerated.]{src="figures/tvc-control-loop.svg" alt="A rocket leaning from its vertical flight path, with the normal force at the center of pressure ahead of the center of gravity turning the nose away and the side component of the gimbaled thrust below the center of gravity turning it back; a rate gyro feeds the flight computer, which commands the gimbal actuator."}

With no wind and a straight flight path, the air meets the rocket at exactly the angle it leans, so $\alpha = \theta$ and the equation is in $\theta$ and $\delta$ alone. Take the Laplace transform from rest, so that each time derivative becomes a factor of $s$, then move the $\mu_\alpha\theta$ term to the left and divide:

$$s^2\theta = \mu_c\,\delta + \mu_\alpha\,\theta \quad\Longrightarrow\quad G(s) = \frac{\theta(s)}{\delta(s)} = \frac{\mu_c}{s^2 - \mu_\alpha}$$

The poles are where the denominator vanishes, at $s = \pm\sqrt{\mu_\alpha}$, and one of them is in the right half-plane. That pole is the broom falling. With the loop open, a small lean grows as $e^{\sqrt{\mu_\alpha}\,t}$, and the handiest measure of how fast is the [[time-to-double]], the time that exponential takes to reach 2. It gets there when the exponent reaches $\ln 2$, so

$$t_2 = \frac{\ln 2}{\sqrt{\mu_\alpha}}$$

The test rocket has $30\,\text{kN}$ of thrust, its gimbal $3.0\,\text{m}$ below the CG and a pitch inertia of $9{,}000\,\text{kg·m}^2$, so $\mu_c = 30{,}000 \times 3.0 / 9{,}000 = 10\,\text{s}^{-2}$ per radian. $\mu_\alpha$ depends on the airspeed. In a hover it's essentially zero, and the axis is a pure double integrator, $\ddot\theta = \mu_c\,\delta$, the plant we tuned in [the PID lesson](lesson:pid-control).

Flying fast is another matter. The air's push goes as the square of the airspeed, and in the rigid-body lesson we found $\mu_\alpha \approx 0.77\,\text{s}^{-2}$ at $50\,\text{m/s}$ with the CP about 2 m ahead of the CG. In a dash at about $115\,\text{m/s}$, with the CP still roughly 2 m ahead (I've picked the speed that makes the answer a round number), that grows to

$$\mu_\alpha \approx 0.77 \times \left(\frac{115}{50}\right)^2 \approx 4\,\text{s}^{-2}, \qquad t_2 = \frac{0.693}{\sqrt{4}} \approx 0.35\,\text{s}$$

Left alone, the lean doubles about three times a second. That dash is the case we'll design for.

:::think
A crosswind adds an angle of attack $\alpha_w$, so the air's term becomes $\mu_\alpha(\theta + \alpha_w)$. Call the whole angle in the bracket $\alpha$. The gimbal can swing by $\delta_{\max}$ and no further. What's the largest $\alpha$ at which the rocket can still hold a steady attitude? (Take sizes only and leave the signs out.)

```formula
lhs: \alpha_{\max}
answer: dmax * muc / mua
vars: [dmax, muc, mua]
symbols: {dmax: "\\delta_{\\max}", muc: \mu_c, mua: \mu_\alpha}
catch:
  - answer: dmax * mua / muc
    say: With this one, a rocket that's more unstable can take more wind. Turn it over.
  - answer: muc * dmax
    say: That's the angular acceleration the engine can give. What does it have to cancel?
```

---

A steady attitude means $\ddot\theta = 0$, so the engine's moment has to cancel the air's exactly: $\mu_c\,\delta = -\mu_\alpha\,\alpha_{\text{total}}$. That takes $|\delta| = (\mu_\alpha/\mu_c)\,\alpha_{\text{total}}$, the trim angle from the rigid-body lesson. Turn it around to find the angle of attack that uses up the whole gimbal, and try it on the test rocket in its dash, with 8° of gimbal:

$$\alpha_{\max} = \delta_{\max}\,\frac{\mu_c}{\mu_\alpha} = 8^\circ \times \frac{10}{4} = 20^\circ$$

That limit is the vehicle's [[control-authority]]. More leverage on the engine raises it and a stronger aerodynamic instability lowers it, and beyond it no controller can win, however clever. The gimbal sits against its stop, which is called [[actuator-saturation]], and the rocket turns away.
:::

```problem
id: time-to-double
level: 1
quick: true
params:
  mua: {range: [0.2, 12], step: 0.2}
derived:
  p: sqrt(mua)
  t2: ln(2) / p
prompts:
  - |
    A rocket's pitch axis has an aerodynamic instability of $\mu_\alpha = {{mua}}\,\text{s}^{-2}$. With the control loop open, how long does a small attitude error take to double?
  - |
    With $\mu_\alpha = {{mua}}\,\text{s}^{-2}$ and nothing controlling the attitude, what is the time to double of the rocket's pitch error?
answer: t2
unit: s
hint: The unstable pole is at $s = +\sqrt{\mu_\alpha}$, so the error grows as $e^{\sqrt{\mu_\alpha}\,t}$.
solution: |
  The unstable pole sits at $\sqrt{ {{mua}} } = {{p}}\,\text{s}^{-1}$, so the error grows as $e^{ {{p}}\,t }$. It has doubled when that exponential reaches 2, which is when the exponent reaches $\ln 2$:

  $$t_2 = \frac{\ln 2}{ {{p}} } \approx {{t2:3}}\,\text{s}$$

  Whatever the controller does, it has to do it well inside that time.
```

```problem
id: control-authority
level: 2
params:
  F: {range: [20, 30], step: 1}
  I: {range: [7000, 11000], step: 500}
  mua: {range: [2, 8], step: 0.5}
  dmax: {range: [5, 10], step: 1}
derived:
  muc: F * 1000 * 3.0 / I
  amax: dmax * muc / mua
prompt: |
  A variant of the test rocket has ${{F}}\,\text{kN}$ of thrust, a pitch inertia of ${{I}}\,\text{kg·m}^2$ and its gimbal 3.0 m below the CG. In a dash, $\mu_\alpha = {{mua}}\,\text{s}^{-2}$. Its gimbal can swing $\pm{{dmax}}^\circ$. What is the largest steady total angle of attack it can hold, in degrees?
answer: amax
unit: °
hints:
  - Find the engine's leverage first, $\mu_c = F l_{cg}/I$, with the thrust in newtons.
  - In a steady state the engine's moment cancels the air's, $\mu_c\delta = -\mu_\alpha\alpha$.
solution: |
  First the engine's leverage, with the thrust in newtons:

  $$\mu_c = \frac{ {{F}}{,}000 \times 3.0}{ {{I}} } = {{muc}}\,\text{s}^{-2}\ \text{per rad}$$

  Holding a steady attitude means the engine's moment cancels the air's, so $\mu_c\,\delta = \mu_\alpha\,\alpha$ in size. With the gimbal at its stop, that gives the most angle of attack it can hold:

  $$\alpha_{\max} = \delta_{\max}\,\frac{\mu_c}{\mu_\alpha} = {{dmax}}^\circ \times \frac{ {{muc}} }{ {{mua}} } \approx {{amax:3}}^\circ$$

  Past that, the gimbal is pinned and the rocket turns away. That's why launch teams measure the upper-level winds before a launch and steer to keep $\alpha$ small near Max-Q.
```

```problem
id: how-much-wind
level: 3
params:
  v1: {range: [45, 65], step: 5}
  k: {range: [0.8, 1.3], step: 0.05}
  v2: {range: [95, 130], step: 5}
  keep: {range: [3, 5], step: 0.5}
derived:
  t2: round(ln(2) / sqrt(0.77 * k * (v1 / 50)^2), 2)
  mu1: (ln(2) / t2)^2
  mu2: mu1 * (v2 / v1)^2
  d: 8 - keep
  al: d * 10 / mu2
  w: v2 * tand(al)
  alfull: 80 / mu2
require: [al < 11, al > 4]
prompt: |
  On its last flight the test rocket climbed straight up through still air at ${{v1}}\,\text{m/s}$, and for a moment its engine was held centered on purpose. The lean, once it got going, doubled every ${{t2}}\,\text{s}$.

  The next flight is to climb at ${{v2}}\,\text{m/s}$ through the same air, with as much propellant aboard as last time and at full thrust, where the engine gives $\mu_c = 10\,\text{s}^{-2}$ per radian of gimbal. The gimbal swings $\pm 8^\circ$, and the flight team wants to keep ${{keep}}^\circ$ of that in hand for steering and gusts.

  What is the strongest steady crosswind you'd let them fly in? The rocket is to stay upright on its way straight up, so its whole angle of attack comes from the wind.
answer: w
unit: m/s
tolerance: 0.04
hints:
  - The first flight measured something about the air's moment. What, and how does it change with speed?
  - Find the angle of attack that uses up the gimbal you're allowed. Then ask what wind makes that angle at ${{v2}}\,\text{m/s}$.
solution: |
  Holding a steady attitude against a wind is a balance between the engine's moment and the air's, so we need $\mu_\alpha$ at the new speed. Nobody gives it, but the last flight measured it at the old one. From $t_2 = \ln 2/\sqrt{\mu_\alpha}$,

  $$\mu_\alpha = \left(\frac{\ln 2}{t_2}\right)^2 = \left(\frac{0.6931}{ {{t2}} }\right)^2 \approx {{mu1}}\,\text{s}^{-2} \quad \text{at } {{v1}}\,\text{m/s}$$

  The air's push goes as the dynamic pressure, so [$\mu_\alpha$ goes as the square of the speed](lesson:rocket-6dof):

  $$\mu_\alpha = {{mu1}} \times \left(\frac{ {{v2}} }{ {{v1}} }\right)^2 \approx {{mu2}}\,\text{s}^{-2} \quad \text{at } {{v2}}\,\text{m/s}$$

  Of the gimbal's $8^\circ$ we may use ${{d}}^\circ$, and that holds

  $$\alpha = \delta\,\frac{\mu_c}{\mu_\alpha} = {{d}}^\circ \times \frac{10}{ {{mu2}} } \approx {{al:3}}^\circ$$

  A rocket going up at ${{v2}}\,\text{m/s}$ meets a crosswind $w$ at an angle whose tangent is $w/v$, so

  $$w = {{v2}} \times \tan {{al:3}}^\circ \approx {{w:3}}\,\text{m/s}$$

  Going faster hurts here. The wind makes a smaller angle, as $1/v$, but the moment per degree goes up as $v^2$.
```

## A PD attitude loop

Think about the broom again. If it's upright but already toppling, you move your hand anyway, because the rate tells you where the lean is about to be. So we command the gimbal against both the lean and the rate of leaning, which is the PD controller of [the PID lesson](lesson:pid-control):

$$\delta = -\big(K_p\,\theta + K_d\,\dot\theta\big)$$

We don't get $\dot\theta$ by differentiating $\theta$, because differentiating a noisy angle makes the noise far worse. A rate gyro measures the turning rate directly, and feeding its reading straight into the rate term is called [[rate-gyro-feedback]]. It's the standard inner loop of launch vehicles.

:::think
Put the control law into the plant, $\ddot\theta = \mu_c\,\delta + \mu_\alpha\,\theta$, and gather everything on the left. What you have is a mass on a spring with a damper, whose standard form is $\ddot\theta + 2\zeta\omega_n\dot\theta + \omega_n^2\theta = 0$. We'd like it to have a natural frequency $\omega_n$ of our own choosing. What must $K_p$ be?

```formula
lhs: K_p
answer: (wn^2 + mua) / muc
vars: [wn, mua, muc]
symbols: {wn: \omega_n, mua: \mu_\alpha, muc: \mu_c}
catch:
  - answer: wn^2 / muc
    say: That was right for the hover, where the air does nothing. What does the air do to the spring here?
  - answer: (wn^2 - mua) / muc
    say: Check the sign. Does the air help the spring or work against it?
```

---

With $\delta = -(K_p\theta + K_d\dot\theta)$ in the plant and every term on the left,

$$\ddot\theta + \mu_c K_d\,\dot\theta + (\mu_c K_p - \mu_\alpha)\,\theta = 0$$

Match it term by term against the standard form and it says

$$\omega_n^2 = \mu_c K_p - \mu_\alpha, \qquad 2\zeta\omega_n = \mu_c K_d$$

The first gives $K_p = (\omega_n^2 + \mu_\alpha)/\mu_c$, and the second gives the rate gain, $K_d = 2\zeta\omega_n/\mu_c$.
:::

The first of those two lines, $\omega_n^2 = \mu_c K_p - \mu_\alpha$, has a surprise in it. On the double integrator any positive $K_p$ made a spring, but here the air takes $\mu_\alpha$ away from it. Below $K_p = \mu_\alpha/\mu_c$ the "spring" is negative, so it pushes the rocket further over, and the rocket falls. The attitude gain has a minimum, the lower limit that [the frequency-domain lesson](lesson:frequency-domain) promised for a plant that's unstable on its own. Above that, the two lines give us the gains for any $\omega_n$ and $\zeta$ we want.

:::key[PD gains for the pitch loop]
$$K_p = \frac{\omega_n^2 + \mu_\alpha}{\mu_c}, \qquad K_d = \frac{2\zeta\omega_n}{\mu_c}$$

Part of the attitude gain, $\mu_\alpha/\mu_c$, does nothing but cancel the instability. The rest sets the response.
:::

:::example[Designing the test rocket's pitch loop]
The test rocket in the dash has $\mu_c = 10$ and $\mu_\alpha = 4\,\text{s}^{-2}$. We want $\omega_n = 6\,\text{rad/s}$ and $\zeta = 0.7$. Find the gains, then the steady lean and gimbal angle in a gust that adds $\alpha_w = 5^\circ$. Then put in a 10 Hz actuator and 15 ms of loop delay, and find the phase margin that's left.

---

There are three different questions in this. The gains come from the poles we want. A steady lean is a matter of balance, so there we'll set every rate to zero. And a margin is a matter of lags, so for that we go to the crossover and add up the phases.

The gains come straight from the box: $K_p = (36 + 4)/10 = 4.0$ and $K_d = (2 \times 0.7 \times 6)/10 = 0.84\,\text{s}$.

Now the gust. The air sees $\theta + \alpha_w$, so the plant reads $\ddot\theta = \mu_c\,\delta + \mu_\alpha(\theta + \alpha_w)$. In the steady state $\ddot\theta = \dot\theta = 0$ and the command is just $\delta = -K_p\theta$, so the plant says $\mu_\alpha(\theta + \alpha_w) = \mu_c K_p\,\theta$. Solve for $\theta$:

$$\theta = \frac{\mu_\alpha\,\alpha_w}{\mu_c K_p - \mu_\alpha} = \frac{4 \times 5^\circ}{40 - 4} = 0.56^\circ, \qquad \delta = -K_p\theta = -2.2^\circ$$

So the air wins a little. The rocket gives way by about half a degree, in the direction that makes the angle of attack bigger, and the engine holds 2.2° of gimbal, well inside the 8° limit. The denominator is the spring, $\mu_c K_p - \mu_\alpha$, so a stiffer loop gives way less.

Last, real hardware. The actuator behaves like a first-order lag with $\tau_a = 1/(2\pi \times 10) = 0.016\,\text{s}$, the loop has $\tau = 0.015\,\text{s}$ of delay, and with both in place the loop crosses over at $\omega_c \approx 9.0\,\text{rad/s}$. The plant contributes exactly $-180°$ there, and at every other frequency, because at $s = j\omega$ its denominator is $-\omega^2 - \mu_\alpha$, real and negative. So every degree of margin has to come from the PD controller's lead, the angle of $K_p + j\omega_c K_d$, less what the actuator and the delay take away:

| At $\omega_c = 9.0\,\text{rad/s}$ | Phase |
|---|:--:|
| PD lead, $\arctan(\omega_c K_d/K_p) = \arctan 1.89$ | $+62°$ |
| actuator lag, $\arctan(\omega_c\tau_a) = \arctan 0.14$ | $-8°$ |
| delay, $\omega_c\tau = 0.135\,\text{rad}$ | $-8°$ |

The phase at crossover is $-180° + 62° - 8° - 8° = -134°$, so the [[phase-margin|phase margin]], $\text{PM} = 180° + \angle L(j\omega_c)$, is about $46°$.
:::

The figure below is this loop flying into the gust. It shows two [[gain-margin|gain margins]], because this loop has two. The gain can rise by a factor of about 8 (18 dB) before the lags win, and it can fall by a factor of $40/4 = 10$ (20 dB) before $\mu_c K_p$ drops to $\mu_\alpha$ and the rocket topples. Too much gain is unstable and so is too little: a plant that's unstable in open loop is only conditionally stable in closed loop.

::widget{name="tvc-loop-designer"}

:::think
Put the figure back to its starting values ($K_p = 4$, $K_d = 0.84$, a 10 Hz actuator and 15 ms of delay), then raise $\mu_\alpha$ to 12. The phase margin barely moves and both gain margins still look healthy. So why does the rocket fall over in the gust?

---

Watch the gimbal trace: it runs into the 8° stop. With $\mu_\alpha = 12$ the steady lean becomes $\theta = 12 \times 5°/(40 - 12) = 2.1°$, so the total angle of attack is about 7.1°, and the most the gimbal can hold is $\alpha_{\max} = 8° \times 10/12 = 6.7°$. The margins describe a linear loop. Once the actuator saturates it stops answering the error, the loop is effectively open, and this plant with its loop open diverges. Stability margins and control authority are separate checks, and a design has to pass both.
:::

```problem
id: pd-gains
level: 2
params:
  muc: {range: [5, 15], step: 0.5}
  mua: {range: [1, 8], step: 0.5}
  wn: {range: [3, 9], step: 0.5}
  zeta: {range: [0.5, 0.9], step: 0.1}
derived:
  kp: (wn^2 + mua) / muc
  kd: 2 * zeta * wn / muc
  kmin: mua / muc
prompt: |
  A pitch axis has $\mu_c = {{muc}}\,\text{s}^{-2}$ per radian and $\mu_\alpha = {{mua}}\,\text{s}^{-2}$. You want the PD-controlled closed loop to have $\omega_n = {{wn}}\,\text{rad/s}$ and $\zeta = {{zeta}}$. What attitude gain $K_p$ do you need?
answer: kp
hints:
  - The closed loop is $\ddot\theta + \mu_c K_d\dot\theta + (\mu_c K_p - \mu_\alpha)\theta = 0$.
solution: |
  Match the closed loop, $\ddot\theta + \mu_c K_d\dot\theta + (\mu_c K_p - \mu_\alpha)\theta = 0$, against the standard form $\ddot\theta + 2\zeta\omega_n\dot\theta + \omega_n^2\theta = 0$. The $\theta$ terms say $\omega_n^2 = \mu_c K_p - \mu_\alpha$, so

  $$K_p = \frac{\omega_n^2 + \mu_\alpha}{\mu_c} = \frac{ {{wn}}^2 + {{mua}} }{ {{muc}} } = {{kp}}$$

  The $\dot\theta$ terms give the rate gain the same way, $K_d = 2\zeta\omega_n/\mu_c = {{kd}}\,\text{s}$. Of that $K_p$, ${{kmin}}$ (which is $\mu_\alpha/\mu_c$) goes only to canceling the instability.
```

```problem
id: finish-the-margin
level: 2
params:
  muc: {range: [11, 15], step: 0.5}
  mua: {range: [1, 5], step: 0.5}
  fa: {range: [6, 12], step: 1}
  dms: {range: [10, 35], step: 5}
derived:
  ta: 1 / (2 * pi * fa)
  b0: (muc * 0.84)^2 / 2 - mua
  x0: b0 + sqrt(b0^2 + (muc * 4)^2 - mua^2)
  m1: muc^2 / (1 + x0 * ta^2)
  b1: m1 * 0.84^2 / 2 - mua
  x1: b1 + sqrt(b1^2 + m1 * 16 - mua^2)
  m2: muc^2 / (1 + x1 * ta^2)
  b2: m2 * 0.84^2 / 2 - mua
  wc: round(sqrt(b2 + sqrt(b2^2 + m2 * 16 - mua^2)), 1)
  lead: round(deg(atan(wc * 0.84 / 4)), 1)
  act: deg(atan(wc * ta))
  del: deg(wc * dms / 1000)
  pm: lead - act - del
  pmr: rad(pm)
  more: 1000 * pmr / wc
require: pm > 15
prompt: |
  This one is half done, and you finish it.

  The loop in the worked example has $K_p = 4.0$ and $K_d = 0.84\,\text{s}$, chosen for $\mu_c = 10\,\text{s}^{-2}$. Somebody forgot to schedule them. The rocket has grown lighter since, and now $\mu_c = {{muc}}\,\text{s}^{-2}$, with $\mu_\alpha = {{mua}}\,\text{s}^{-2}$. Its actuator has a bandwidth of ${{fa}}\,\text{Hz}$ and the loop has ${{dms}}\,\text{ms}$ of delay.

  **First,** a larger $\mu_c$ raises the whole loop gain, so the crossover has moved up. It's now at $\omega_c = {{wc}}\,\text{rad/s}$.

  **Second,** the plant still gives $-180^\circ$, and at this frequency the PD controller's lead is $\arctan(\omega_c K_d/K_p) = {{lead}}^\circ$.

  **Third,** find the phase margin that's left. Then answer what the software group wants to know: how many *more* milliseconds of delay could this loop stand before it has no margin at all?
answer: more
unit: ms
tolerance: 0.04
hints:
  - Take the actuator's lag, $\arctan(\omega_c/2\pi f)$, and the delay's, $\omega_c\tau$ radians, off the lead.
  - A delay doesn't change the size of the loop gain, so the crossover stays where it is. How much delay uses up the margin there?
solution: |
  Two things take away from the lead. The actuator lags by $\arctan\big({{wc}}/(2\pi \times {{fa}})\big) \approx {{act:3}}^\circ$, and the delay by ${{wc}} \times {{dms}}/1{,}000$ radians, which is ${{del:3}}^\circ$. So the margin is

  $$\text{PM} = {{lead}}^\circ - {{act:3}}^\circ - {{del:3}}^\circ \approx {{pm:3}}^\circ = {{pmr:3}}\,\text{rad}$$

  More delay changes only the phase and leaves the crossover where it is. It uses up the margin when $\omega_c\,\Delta\tau$ equals it:

  $$\Delta\tau = \frac{ {{pmr:3}} }{ {{wc}} }\,\text{s} \approx {{more:3}}\,\text{ms}$$

  The higher the crossover, the fewer milliseconds a degree is worth, and that's what stale gains cost here.
```

```problem
id: did-the-engine-quit
level: 3
cases:
  - {n: 9, verdict: "That's what nine engines give. It was only the sensor that died."}
  - {n: 8, verdict: "That's eight engines' worth. The sensor was telling the truth, and the engine had gone."}
params:
  fe: {range: [650, 750], step: 10}
  lcg: {range: [26, 32], step: 1}
  In: {range: [1.3, 1.6], step: 0.05}
  d1: {range: [-1.2, 1.2], step: 0.1}
  jump: {range: [2, 3.6], step: 0.1}
  lean: {range: [1.5, 4], step: 0.1}
derived:
  mu: n * fe * lcg / (In * 100000)
  d2: round(d1 - jump, 1)
  a1: round(mu * (d1 + 0.3 * (9 - n)) + 0.08 * lean, 2)
  a2: round(mu * (d2 + 0.3 * (9 - n)) + 0.08 * lean, 2)
  da: a1 - a2
  mur: da / jump
  Fmn: mur * In * 100 / lcg
  nine: 9 * fe / 1000
  eight: 8 * fe / 1000
require: [abs(d1) > 0.05, abs(a1) > 0.1]
prompt: |
  A first stage flies on nine engines, each giving ${{fe}}\,\text{kN}$. A gust hits it, and at the same moment the pressure sensor on one engine goes dead. Did the engine die as well, or only the sensor?

  The gyros and the sensors on the gimbals kept recording. Shortly after the gust, with the stage leaning ${{lean}}^\circ$ from its flight path, the flight computer swung all the gimbals together from ${{d1}}^\circ$ to ${{d2}}^\circ$. It took a fraction of a second, too short a time for the lean to change. Just before the swing the pitch rate was changing by ${{a1}}^\circ/\text{s}$ every second, and just after it by ${{a2}}^\circ/\text{s}$ every second.

  At that moment the stage's pitch inertia was ${{In}}\times10^8\,\text{kg·m}^2$, and the gimbals were ${{lcg}}\,\text{m}$ below the CG. How much thrust was the stage really getting?
answer: Fmn
unit: MN
tolerance: 0.03
hints:
  - The air turns the stage too, and so does an engine missing from one side, and you don't know how much. What do these do to the pitch acceleration during that fraction of a second?
  - The *change* in the pitch acceleration comes from the change in the gimbal angle alone.
solution: |
  The thrust sits inside $\mu_c = F\,l_{cg}/I$, so we want $\mu_c$ from the record. The pitch equation has other terms in it, though: the air's $\mu_\alpha\alpha$, and a steady push to one side if an engine really is missing. We know neither. But neither had time to change while the gimbals swung, so they drop out if we subtract the pitch acceleration after the swing from the one before:

  $$\mu_c = \frac{\Delta\ddot\theta}{\Delta\delta} = \frac{ {{a1}} - ({{a2}})}{ {{d1}} - ({{d2}})} = \frac{ {{da}} }{ {{jump}} } \approx {{mur}}\,\text{s}^{-2}$$

  (Degrees above and below, so there's nothing to convert.) Then

  $$F = \frac{\mu_c I}{l_{cg}} = \frac{ {{mur}} \times {{In}}\times10^8}{ {{lcg}} }\,\text{N} \approx {{Fmn:3}}\,\text{MN}$$

  Nine engines would give ${{nine:3}}\,\text{MN}$ and eight ${{eight:3}}\,\text{MN}$. {{verdict}}

  Dividing one acceleration by one gimbal angle, without the subtraction, would have mixed in the air's part.
```

## The bandwidth window

So why should a loop have a speed limit at both ends? Every TVC design has to put its [[crossover-frequency]] $\omega_c$ between two limits, which the frequency ruler at the bottom of the figure draws as red zones.

The floor comes from the instability. The loop has to be faster than the rocket falls over, but how much faster? The downward gain margin tells us. I'll leave out the lags for now, since they belong to the ceiling, and then the loop at a frequency $\omega$ is the PD term times the plant's $-\mu_c/(\omega^2 + \mu_\alpha)$:

$$L(j\omega) = -\frac{\mu_c\,(K_p + j\omega K_d)}{\omega^2 + \mu_\alpha}, \qquad |L| = \frac{\mu_c\sqrt{K_p^2 + \omega^2K_d^2}}{\omega^2 + \mu_\alpha}$$

The controller's lead $\varphi$ is the angle of $K_p + j\omega K_d$. Picture a right triangle with sides $K_p$ and $\omega K_d$: its hypotenuse is that square root, so $\cos\varphi = K_p/\sqrt{K_p^2 + \omega^2K_d^2}$, and we can swap the awkward square root for $K_p/\cos\varphi$. At crossover $|L| = 1$, so

$$\frac{\mu_c K_p}{\cos\varphi} = \omega_c^2 + \mu_\alpha \quad\Longrightarrow\quad \mu_c K_p = (\omega_c^2 + \mu_\alpha)\cos\varphi$$

:::think
Now turn all the gains down together, slowly, until the rocket can no longer hold itself up. By what factor had they fallen, as a number above 1? Write it with the crossover frequency we started from, the instability and the lead.

```formula
lhs: \text{factor}
answer: (wc^2 / mua + 1) * cos(phi)
vars: [wc, mua, phi]
symbols: {wc: \omega_c, mua: \mu_\alpha, phi: \varphi}
catch:
  - answer: (wc^2 + mua) * cos(phi)
    say: That's the spring we started with. How much of it does the rocket need, at the least?
  - answer: 1 / ((wc^2 / mua + 1) * cos(phi))
    say: You have it upside down. This one is below 1.
```

---

The gain can fall until $\mu_c K_p$ is down to $\mu_\alpha$, where the spring vanishes, so the factor it may fall by is $\mu_c K_p/\mu_\alpha$. Divide the last line by $\mu_\alpha$ and there it is:

$$\frac{\mu_c K_p}{\mu_\alpha} = \left(\frac{\omega_c^2}{\mu_\alpha} + 1\right)\cos\varphi$$
:::

Check it on our design: $(81/4 + 1) \times \cos 62° = 21.25 \times 0.47 \approx 10$, the factor of 10 the figure showed.

Now read it. With the crossover well above $\sqrt{\mu_\alpha}$ the bracket is big and the margin comfortable. Bring the crossover down toward $\sqrt{\mu_\alpha}$ and the bracket shrinks toward 2, and since $\cos\varphi$ is less than 1, the margin drops below a factor of 2, the usual minimum (6 dB). With a typical lead of 50 to 60°, $\cos\varphi$ is about 0.5 to 0.65, and keeping the factor above 2 needs

$$\frac{\omega_c^2}{\mu_\alpha} \ge \frac{2}{\cos\varphi} - 1$$

which is 2.1 to 3. Take the square root and $\omega_c$ must be at least $1.4$ to $1.7\sqrt{\mu_\alpha}$, and designers round that up to $2\sqrt{\mu_\alpha}$. The loop has to react at least about twice as fast as the rocket diverges.

The ceiling comes from lag. The actuator lags by $\arctan\omega_c\tau_a$, which is about $\omega_c\tau_a$ while it's small, and a delay lags by $\omega_c\tau$. Both grow with frequency, and both come out of the controller's lead, which can't usefully go much past about 70°. The lead is $\arctan(\omega K_d/K_p)$, so more than that needs a very large rate gain, and a large rate gain passes the gyro's noise straight to the gimbal. Keeping 40° of margin leaves about 30° for the lags, which is about $0.5\,\text{rad}$:

$$\omega_c\,(\tau_a + \tau) \lesssim 0.5 \quad\Longrightarrow\quad \omega_c \lesssim \frac{0.5}{\tau_a + \tau}$$

A flexible rocket adds a second ceiling, about a fifth of its first bending frequency, for reasons the next section explains. The floor and the two ceilings together:

:::key[The TVC bandwidth window]
$$2\sqrt{\mu_\alpha} \;\lesssim\; \omega_c \;\lesssim\; \frac{0.5}{\tau_a + \tau}\ \ \text{and}\ \ \lesssim \frac{\omega_{\text{bend}}}{5}$$

The instability sets the minimum. The actuator, the delay and the structure set the maximum.
:::

For the test rocket the window runs from $2\sqrt{4} = 4$ to $0.5/(0.016 + 0.015) \approx 16$ rad/s (its bending mode is far above that), and our design crosses over at 9. In the figure, slide $\mu_\alpha$ up and the actuator bandwidth down, and the two red zones close in on each other until no gains fit between them.

```problem
id: window-ceiling
level: 2
params:
  fa: {range: [3, 15], step: 1}
  dms: {range: [5, 50], step: 5}
  mua: {range: [0.5, 6], step: 0.5}
derived:
  tauA: 1 / (2 * pi * fa)
  tau: tauA + dms / 1000
  whi: 0.5 / tau
  wlo: 2 * sqrt(mua)
  ratio: whi / wlo
prompt: |
  A TVC actuator has a bandwidth of ${{fa}}\,\text{Hz}$, which makes its time constant $\tau_a = 1/(2\pi f)$, and the loop has ${{dms}}\,\text{ms}$ of delay. Using the rule $\omega_c \lesssim 0.5/(\tau_a + \tau)$, what is the highest sensible crossover frequency, in rad/s?
answer: whi
unit: rad/s
solution: |
  Turn the bandwidth into a time constant, and add the delay in seconds:

  $$\tau_a = \frac{1}{2\pi \times {{fa}}} = {{tauA}}\,\text{s}, \qquad \tau_a + \tau = {{tauA}} + {{dms}}/1{,}000 = {{tau}}\,\text{s}$$

  Then the rule gives the ceiling:

  $$\omega_c \lesssim \frac{0.5}{ {{tau}} } \approx {{whi:3}}\,\text{rad/s}$$

  To see whether that leaves any room, set it beside the floor. A vehicle with $\mu_\alpha = {{mua}}\,\text{s}^{-2}$ needs at least $2\sqrt{\mu_\alpha} = {{wlo}}\,\text{rad/s}$, so the window spans a factor of ${{ratio:2}}$. Below about 1 the window has closed, and no PD design fits.
```

```problem
id: why-a-window
type: self
level: 3
prompts:
  - |
    A colleague proposes making a launch vehicle's attitude loop "safer" by halving all its gains, since lower gain usually means more stability margin. Explain why this could be dangerous for an aerodynamically unstable rocket, and what else limits how high the gains can go.
  - |
    In four or five sentences, explain why a TVC loop has both a minimum and a maximum acceptable bandwidth, and what physical effect sets each.
rubric:
  - The minimum is set by the open-loop unstable pole at $\sqrt{\mu_\alpha}$; the loop must be faster than the divergence, and $K_p$ must exceed $\mu_\alpha/\mu_c$ (conditional stability, gain may fall only so far)
  - The maximum is set by actuator bandwidth and loop delay (sampling, computation), which add phase lag that grows with frequency
  - The maximum is also set by the first bending mode (and slosh), which must stay outside the loop's bandwidth or be filtered at the cost of phase
  - Halving gains lowers crossover toward $2\sqrt{\mu_\alpha}$, reducing the downward gain margin; it can destabilize rather than help
solution: |
  The rocket runs away through a pole at $+\sqrt{\mu_\alpha}$, so the loop has to react at least about twice as fast as that: the crossover must sit above about $2\sqrt{\mu_\alpha}$, and $K_p$ above $\mu_\alpha/\mu_c$, or the spring in $\omega_n^2 = \mu_c K_p - \mu_\alpha$ goes negative. That's also why simply halving the gains, in the hope of more margin, can be dangerous. The loop is only conditionally stable, so too little gain is as fatal as too much, and halving pushes the crossover down toward the floor, leaving too little downward gain margin, or none at all.

  The ceiling comes from everything whose phase lag grows with frequency: the actuator's bandwidth, the sample-and-hold and computation delay, and the filters. On top of that, the first bending mode and slosh have to stay clear of the crossover or be notched out, at a further cost in phase. A good design sits between the two limits, and it's checked at every flight condition, because both limits move as the rocket flies.
```

## Bending, slosh and the notch filter

So far we've treated the rocket as rigid, and it isn't. A launch vehicle is a long, thin, lightly damped tube, and its first [[bending-mode]] rings with a damping ratio of only 1 to 2%. Why should the attitude loop care? Because a rate gyro bolted to the structure measures the rotation of the structure where it's mounted, and when the vehicle bends, that's the rigid-body rate plus the rate at which the local slope of the bent shape is changing. The gyro can't tell the two apart. So the controller swings the engine to correct a rotation that isn't really there, and the engine's side force pushes on the structure at the mode's own frequency.

How badly can that go? A mode this lightly damped has a resonant peak of $1/(2\zeta)$, a gain of 25 to 50. Up at the bending frequency the rigid-body loop gain is small, but the resonance multiplies it by that much, and if the result exceeds 1 with the wrong phase, the vehicle shakes itself apart. The drawing shows the shape of the first mode and where a gyro sits on it.

::figure[Left: the first bending mode of a launch vehicle, exaggerated. The ends and the middle swing in opposite directions about two nodes, and a gyro between them reads the swinging slope of the structure as rotation. Right: slosh, the liquid in a tank moving like a pendulum in the vehicle's acceleration.]{src="figures/tvc-control-bending-slosh.svg" alt="A vehicle bent in its first mode about two nodes, with a rate gyro on the bent body whose local slope changes; beside it a tank with a tilted liquid surface and the equivalent pendulum of length about R over 1.84 in the effective gravity."}

There are two defenses. *Phase stabilization* places the sensor so that the bending feedback arrives with a phase that damps the mode instead of driving it. *Gain stabilization* takes the mode out of the loop with a [[notch-filter]], which passes everything except a narrow band around the frequency $\omega_b$ it's aimed at:

$$N(s) = \frac{s^2 + 2\zeta_z\,\omega_b\,s + \omega_b^2}{s^2 + 2\zeta_p\,\omega_b\,s + \omega_b^2}, \qquad \zeta_z \ll \zeta_p$$

:::think
How deep is the notch at its center? Put $s = j\omega_b$ and see what's left.

```formula
lhs: N(j\omega_b)
answer: zz / zp
vars: [zz, zp, wb]
symbols: {zz: \zeta_z, zp: \zeta_p, wb: \omega_b}
catch:
  - answer: zp / zz
    say: That's larger than 1, so it would make the bending worse. Which damping ratio is on top?
```

---

At $s = j\omega_b$ we have $s^2 = -\omega_b^2$, so the $s^2$ and $\omega_b^2$ terms cancel, in the numerator and the denominator both, and what's left is

$$N(j\omega_b) = \frac{2\zeta_z\,\omega_b\,j\omega_b}{2\zeta_p\,\omega_b\,j\omega_b} = \frac{\zeta_z}{\zeta_p}$$

:::

With $\zeta_z = 0.02$ and $\zeta_p = 0.5$ that's a cut by a factor of 25 (28 dB) right on the bending frequency. Far from $\omega_b$ the gain goes back to 1, since the top and the bottom are both about $\omega_b^2$ at low frequency and both about $s^2$ at high. The price is phase lag below the notch, which is where the crossover sits and where the loop needs every degree of lead it has. A filter aimed at structural modes like this one is a [[bending-mode-filter]]. Bending frequencies drift as the propellant drains, so the notch is made wide or is scheduled to follow them.

[[propellant-slosh|Slosh]] is the other unwanted mode: the liquid in a tank swings like a pendulum. For a cylindrical tank of radius $R$ under an acceleration $a$, the first slosh mode lies near $\omega_s \approx \sqrt{1.84\,a/R}$, the frequency of a pendulum of length $R/1.84$ in an effective gravity $a$. (The 1.84 comes from the shape of the first sloshing wave that fits in a circular tank, as in [the vibrations lesson](lesson:vibrations-modes).) For the test rocket in a hover, with $R \approx 0.55\,\text{m}$ and $a = g$, that's $\sqrt{1.84 \times 9.81/0.55} \approx 5.7\,\text{rad/s}$, inside the loop's window, so it can't be notched out without ruining the margins. Slosh is fought instead with [[slosh-baffle|baffles]], rings inside the tank wall that the liquid has to squeeze past, which add damping, and with phase stabilization.

Here's how all of it looks on a big vehicle, beside the test rocket:

| | Test rocket in a dash | Falcon-9-like at Max-Q |
|---|---|---|
| $\mu_c$ and $\mu_\alpha$, in $\text{s}^{-2}$ | 10, 4 | ≈ 1.2, ≈ 0.079 |
| Time to double | 0.35 s | ≈ 2.5 s |
| Floor $2\sqrt{\mu_\alpha}$ | 4 rad/s | ≈ 0.6 rad/s |
| Ceiling from actuator + delay | 16 rad/s (10 Hz, 15 ms) | ≈ 8 rad/s (≈ 5 Hz, 30 ms) |
| First bending mode | tens of Hz | ≈ 2 Hz (≈ 13 rad/s) |
| Usable window | 4–16 rad/s | ≈ 0.6–2.5 rad/s |

The numbers for the large vehicle are illustrative round numbers of the right size for a Falcon 9 first stage, not published data ($I \approx 1.5\times10^8\,\text{kg·m}^2$, thrust ≈ 6,000 kN, $l_{cg} \approx 30\,\text{m}$, $q \approx 30\,\text{kPa}$, $S = 10.5\,\text{m}^2$, $C_{N\alpha} \approx 2.5$, CP roughly 15 m ahead of the CG, as in [the rigid-body lesson](lesson:rocket-6dof)), and they change through the flight.

The big vehicle is slower in every respect. It diverges about seven times more slowly, so its floor is down at 0.6 rad/s, and its actuator and delay alone would allow 8. But its first bending mode is near 2 Hz, and a fifth of that, 2.5 rad/s, is the ceiling that wins. (The 2 Hz is an assumption like the rest. The uniform tube of [vibrations and modes](lesson:vibrations-modes) gives under 1 Hz at this point in the flight, and real vehicles of this size sit at one to a few hertz; a lower mode would squeeze the window further.) The window narrows to a factor of about four, with slosh near 0.6 Hz (4 rad/s) sitting just above it. That's the factor of four from the start of the lesson, and it's the flexible structure that sets it.

```problem
id: notch-phase-cost
level: 3
params:
  fb: {range: [1.5, 4], step: 0.5}
  wc: {range: [1.5, 4], step: 0.25}
  zp: {range: [0.3, 0.7], step: 0.1}
derived:
  wb: 2 * pi * fb
  r: wc / wb
  phz: atan(2 * 0.02 * r / (1 - r^2))
  php: atan(2 * zp * r / (1 - r^2))
  lagrad: php - phz
  lag: deg(lagrad)
  phzd: deg(phz)
  phpd: deg(php)
require: r < 0.4
prompt: |
  A large launch vehicle's first bending mode is at ${{fb}}\,\text{Hz}$. You add the notch $N(s) = \dfrac{s^2 + 2(0.02)\omega_b s + \omega_b^2}{s^2 + 2({{zp}})\omega_b s + \omega_b^2}$, centered on it. How many degrees of phase lag does the notch add at the crossover frequency $\omega_c = {{wc}}\,\text{rad/s}$?
answer: lag
unit: °
tolerance: 0.03
hints:
  - At $s = j\omega$, each quadratic is $(\omega_b^2 - \omega^2) + j\,2\zeta\omega_b\omega$. Divide through by $\omega_b^2$ and use $r = \omega/\omega_b$.
  - The phase of each factor is $\arctan\!\big(2\zeta r/(1 - r^2)\big)$, and the notch's phase is the numerator's minus the denominator's.
solution: |
  First the bending frequency in rad/s, and how far below it the crossover sits: $\omega_b = 2\pi \times {{fb}} = {{wb}}\,\text{rad/s}$, so $r = {{wc}}/{{wb}} \approx {{r:.4f}}$.

  The two quadratics differ only in their $\zeta$, so each has the phase $\arctan\!\big(2\zeta r/(1 - r^2)\big)$ with its own $\zeta$. The numerator, with $\zeta_z = 0.02$, gives $\arctan\!\big(2 \times 0.02 \times {{r:.4f}}/(1 - {{r:.4f}}^2)\big) \approx {{phzd:.2f}}^\circ$.

  The denominator, with $\zeta_p = {{zp}}$, gives $\arctan\!\big(2 \times {{zp}} \times {{r:.4f}}/(1 - {{r:.4f}}^2)\big) \approx {{phpd:.2f}}^\circ$.

  The notch's phase is the numerator's minus the denominator's, so it lags by

  $$\text{lag} = {{phpd:.2f}}^\circ - {{phzd:.2f}}^\circ \approx {{lag:.1f}}^\circ$$

  That's phase margin, which is hard to come by, spent on keeping a structural mode out of the loop.
```

```problem
id: faster-actuator
level: 3
params:
  f1: {range: [2, 4], step: 0.5}
  f2: {range: [6, 10], step: 1}
  dms: {range: [20, 50], step: 5}
  fb: {range: [3, 8], step: 0.5}
  t2: {range: [1.5, 3], step: 0.1}
derived:
  ta1: 1 / (2 * pi * f1)
  ta2: 1 / (2 * pi * f2)
  sum1: ta1 + dms / 1000
  sum2: ta2 + dms / 1000
  c1: 0.5 / sum1
  c2: 0.5 / sum2
  cb: 2 * pi * fb / 5
  top1: min(c1, cb)
  top2: min(c2, cb)
  gain: top2 - top1
require: [abs(cb - c1) > 0.3, abs(cb - c2) > 0.3]
prompt: |
  The engines of a new launch vehicle are swung by actuators with a bandwidth of ${{f1}}\,\text{Hz}$. A supplier offers a set that manages ${{f2}}\,\text{Hz}$, at a price in money and in mass. You have this on the vehicle:

  | | |
  |:--|:--:|
  | Delay in the loop, computer and sampling | ${{dms}}\,\text{ms}$ |
  | First bending mode | ${{fb}}\,\text{Hz}$ |
  | Time for a lean to double with the engines held still | ${{t2}}\,\text{s}$ |

  You'd like the attitude loop to be as fast as this vehicle allows, by the lesson's rules of thumb. How much would the new actuators add to the highest crossover frequency you could use, in rad/s? Answer 0 if they'd add nothing.
answer: gain
unit: rad/s
abs: 0.08
hints:
  - More than one thing limits the crossover from above. Work out each limit, first with the old actuators and then with the new.
  - Bandwidth in hertz becomes a time constant as $\tau_a = 1/(2\pi f)$.
solution: |
  Two limits stand over the crossover, and the lower one counts. The lags allow $0.5/(\tau_a + \tau)$. With the old actuators $\tau_a = 1/(2\pi \times {{f1}}) \approx {{ta1:3}}\,\text{s}$, and with the new ones $1/(2\pi \times {{f2}}) \approx {{ta2:3}}\,\text{s}$, so

  $$\frac{0.5}{ {{sum1}} } \approx {{c1:3}}\,\text{rad/s} \qquad \text{and} \qquad \frac{0.5}{ {{sum2}} } \approx {{c2:3}}\,\text{rad/s}$$

  The structure allows a fifth of the bending frequency, whichever actuators we buy:

  $$\frac{2\pi \times {{fb}} }{5} \approx {{cb:3}}\,\text{rad/s}$$

  So the old set lets us go to ${{top1:3}}\,\text{rad/s}$ and the new one to ${{top2:3}}$, a gain of ${{gain:.2f}}\,\text{rad/s}$. An actuator is worth paying for only as far as it's the actuator that holds the loop back.

  The doubling time sets the floor, and the question wasn't about that.
```

```problem
id: notch-that-stayed-put
level: 3
params:
  muc: {range: [1, 1.5], step: 0.1}
  kd: {range: [1.4, 2.2], step: 0.1}
  fb: {range: [1.6, 2.8], step: 0.2}
  zb: {choice: [0.01, 0.012, 0.015]}
  pct: {range: [8, 15], step: 1}
derived:
  wb: 2 * pi * fb
  rigid: muc * kd / wb
  peak: 1 / (2 * zb)
  g: rigid * peak
  cut: g / 0.5
  zp: 0.02 * cut
  r: 1 + pct / 100
  a: r^2 - 1
  top: sqrt(a^2 + (0.04 * r)^2)
  bot: sqrt(a^2 + (2 * zp * r)^2)
  N: top / bot
  g1: g / r
  g2: g1 * N
require: [zp > 0.1, zp < 0.6, g2 > 1.1]
prompt: |
  A large launch vehicle has a PD attitude loop, and a gyro that feels the first bending mode as well as the rotation. Let's find out whether the mode needs a notch, how deep, and what happens to the notch as the flight goes on.
steps:
  - ask: |
      Start with the rigid vehicle. The size of the loop gain is $|L| = \mu_c\sqrt{K_p^2 + \omega^2K_d^2}\,/(\omega^2 + \mu_\alpha)$. The bending frequency $\omega_b$ is far above the crossover, so $\omega_bK_d$ is much larger than $K_p$ and $\omega_b^2$ is much larger than $\mu_\alpha$. What does $|L|$ come down to at $\omega_b$?
    lhs: "|L|"
    answer: muc * kd / wb
    vars: {muc: [1, 2], kd: [1, 3], wb: [8, 20]}
    symbols: {muc: \mu_c, kd: K_d, wb: \omega_b}
    catch:
      - {answer: muc * kd / wb^2, say: "Watch the powers. The rate term brings a factor of the frequency with it."}
    solution: |
      Drop $K_p^2$ under the root and $\mu_\alpha$ underneath. The root is then $\omega_bK_d$, and one factor of $\omega_b$ cancels:

      $$|L| \approx \frac{\mu_c\,\omega_b K_d}{\omega_b^2} = \frac{\mu_c K_d}{\omega_b}$$
  - ask: |
      The vehicle has $\mu_c = {{muc}}\,\text{s}^{-2}$, $K_d = {{kd}}\,\text{s}$ and its first bending mode at ${{fb}}\,\text{Hz}$, with a damping ratio of ${{zb}}$. As in the lesson, let the resonance multiply the rigid vehicle's loop gain by its peak. How large is the loop gain at the bending frequency?
    answer: g
    tolerance: 0.03
    hints:
      - The peak of a lightly damped resonance is $1/(2\zeta)$.
      - The formula wants $\omega_b$ in rad/s.
    solution: |
      The mode is at $\omega_b = 2\pi \times {{fb}} \approx {{wb}}\,\text{rad/s}$, and its peak is $1/(2 \times {{zb}}) = {{peak}}$. So

      $$|L| \approx \frac{ {{muc}} \times {{kd}} }{ {{wb}} } \times {{peak}} \approx {{g:3}}$$

      That's well above 1, and the phase at a resonance swings through $180^\circ$, so we can't count on it being harmless.
  - ask: |
      You decide to bring it down to 0.5 with a notch centered on the mode, with $\zeta_z = 0.02$ in the numerator. What must $\zeta_p$ be?
    answer: zp
    tolerance: 0.03
    hints:
      - At its center the notch multiplies the gain by $\zeta_z/\zeta_p$.
    solution: |
      The notch has to cut by a factor of ${{g:3}}/0.5 \approx {{cut:3}}$, and at its center it cuts by $\zeta_p/\zeta_z$:

      $$\zeta_p = 0.02 \times {{cut:3}} \approx {{zp:3}}$$
  - ask: |
      A minute later propellant has drained away and the bending frequency has gone up by ${{pct}}\%$. Nobody has moved the notch. How large is the loop gain at the mode now? Take $\mu_c$, $K_d$ and the mode's damping as unchanged.
    answer: g2
    tolerance: 0.04
    hints:
      - The mode is now at $\omega = {{r}}\,\omega_b$, where $\omega_b$ is still the notch's own frequency. The rigid vehicle's gain has changed a little too.
      - Put $s = j\omega$ into $N(s)$ and divide the top and the bottom by $\omega_b^2$. With $r = \omega/\omega_b$, each becomes $(1 - r^2) + j\,2\zeta r$.
    solution: |
      Without the notch, the gain goes as $1/\omega$, so at the new frequency it's ${{g:3}}/{{r}} \approx {{g1:3}}$.

      Now the notch, away from its center. With $r = {{r}}$, each of its two quadratics divided by $\omega_b^2$ is $(1 - r^2) + j\,2\zeta r$, and $1 - r^2 = -{{a:4}}$:

      $$|N| = \sqrt{\frac{ {{a:4}}^2 + (2 \times 0.02 \times {{r}})^2 }{ {{a:4}}^2 + (2 \times {{zp:3}} \times {{r}})^2 }} \approx {{N:3}}$$

      $$|L| \approx {{g1:3}} \times {{N:3}} \approx {{g2:3}}$$

      We wanted 0.5 and it's back above 1. This notch needs to follow the mode as the tanks drain, or it needs to be a good deal wider, and a wider one costs more phase at the crossover.
```

## A changing vehicle, and engine-out

Everything so far was designed at one moment of the flight, and the rocket doesn't hold still. As the propellant burns, the test rocket's mass falls from 2,000 to 1,200 kg and its pitch inertia from very roughly 11,000 to 7,500 kg·m² (assumed values around the mid-flight figure of 9,000). Hold the 3.0 m arm fixed, which is only roughly true since the CG moves as the tanks drain, and here's what $\mu_c = F\,l_{cg}/I$ does:

| $\mu_c$ ($\text{s}^{-2}$) | Tanks full | Nearly empty |
|---|:--:|:--:|
| Full thrust, 30 kN | $30{,}000 \times 3.0/11{,}000 \approx 8$ | $30{,}000 \times 3.0/7{,}500 = 12$ |
| Hovering, thrust = weight | $2{,}000 \times 9.81 \times 3.0/11{,}000 \approx 5.4$ | $1{,}200 \times 9.81 \times 3.0/7{,}500 \approx 4.7$ |

At full thrust $\mu_c$ climbs from about 8 to 12 as the inertia falls. In a hover the thrust has to match the weight, which falls too, so $\mu_c$ stays near 5. Over the whole envelope it changes by a factor of more than 2, and $\mu_\alpha$ goes from zero to 4 as the airspeed rises. Fixed gains designed for one corner of that envelope would be sluggish at another and nearly unstable at a third.

So the gains are scheduled, as in [the LQR lesson](lesson:lqr). The flight computer estimates $\mu_c$ and $\mu_\alpha$ from the thrust, the propellant used and the dynamic pressure, and recomputes $K_p = (\omega_n^2 + \mu_\alpha)/\mu_c$ and $K_d = 2\zeta\omega_n/\mu_c$, which holds the closed-loop poles where we put them.

Losing an engine is the most extreme change. For the single-engine test rocket it ends powered flight. A nine-engine stage loses a ninth of its thrust, so $\mu_c$ drops by 11%, and the schedule can absorb that. The harder part comes if the lost engine is an outer one, because then the remaining thrust is off-center and makes a turning moment that never goes away. The other engines have to hold a permanent trim gimbal angle against it, and a pure PD loop can't do that cleanly. With nothing moving its command is $-K_p\theta$, and that can only be a steady, nonzero gimbal angle if $\theta$ is a steady, nonzero error. So it holds the trim only by standing off at the wrong attitude. Flight controllers add integral action, or an estimate of the trim, to get rid of it.

In 2012 a Falcon 9 lost one of its nine first-stage engines during ascent and still delivered its primary payload to orbit.

```problem
id: schedule-tvc-gains
level: 2
params:
  muc1: {range: [6, 9], step: 0.5}
  muc2: {range: [10, 14], step: 0.5}
  mua: {range: [0, 5], step: 0.5}
  wn: {range: [4, 8], step: 0.5}
derived:
  kp1: (wn^2 + mua) / muc1
  kp2: (wn^2 + mua) / muc2
  wnbad: sqrt(muc2 * kp1 - mua)
prompt: |
  Early in flight a pitch loop was designed for $\mu_c = {{muc1}}\,\text{s}^{-2}$, $\mu_\alpha = {{mua}}\,\text{s}^{-2}$ and $\omega_n = {{wn}}\,\text{rad/s}$. Late in the burn $\mu_c$ has risen to ${{muc2}}$, with $\mu_\alpha$ unchanged. What attitude gain $K_p$ keeps $\omega_n$ at ${{wn}}\,\text{rad/s}$?
answer: kp2
hints:
  - $\omega_n^2 = \mu_c K_p - \mu_\alpha$.
solution: |
  First see what happens if nobody touches the gains. The original was $K_p = ({{wn}}^2 + {{mua}})/{{muc1}} = {{kp1}}$, and with the new $\mu_c$ it gives $\omega_n = \sqrt{ {{muc2}} \times {{kp1}} - {{mua}} } \approx {{wnbad:3}}\,\text{rad/s}$. That's a faster loop than we designed, and the extra speed eats into the actuator and bending margins.

  To reschedule, solve $\omega_n^2 = \mu_c K_p - \mu_\alpha$ again with the new $\mu_c$:

  $$K_p = \frac{\omega_n^2 + \mu_\alpha}{\mu_c} = \frac{ {{wn}}^2 + {{mua}} }{ {{muc2}} } = {{kp2}}$$
```

```problem
id: engine-out-trim
level: 2
params:
  re: {range: [0.8, 1.6], step: 0.1}
  lcg: {range: [15, 35], step: 1}
  n: {choice: [5, 7, 9]}
derived:
  d: re / ((n - 1) * lcg)
  ddeg: deg(d)
prompt: |
  A first stage has ${{n}}$ identical gimbaled engines, the outer ones on a circle of radius ${{re}}\,\text{m}$, with the gimbal plane ${{lcg}}\,\text{m}$ below the CG. One outer engine shuts down. What gimbal angle must the remaining engines hold, in degrees, to cancel the moment of the now off-center thrust?
answer: ddeg
unit: °
hints:
  - The missing engine's thrust $F_e$ sat a distance $r_e$ off the vehicle's axis, so without it the others leave an unbalanced moment $F_e r_e$.
  - The remaining $N-1$ engines, deflected by $\delta$, produce a moment $(N-1)F_e\,\delta\,l_{cg}$.
solution: |
  Before the failure the engines' moments canceled. Take one outer engine away and the moment it was balancing, $F_e r_e$, is left over. Each of the remaining $N - 1$ engines, swung by $\delta$, pushes sideways with $F_e\delta$ at an arm $l_{cg}$, so balance the two:

  $$(N-1)\,F_e\,\delta\,l_{cg} = F_e\,r_e \quad\Longrightarrow\quad \delta = \frac{r_e}{(N-1)\,l_{cg}} $$

  The engine thrust has canceled, and only geometry is left:

  $$\delta = \frac{ {{re}} }{ ({{n}} - 1) \times {{lcg}} } = {{d}}\,\text{rad} \approx {{ddeg:3}}^\circ$$

  The angle is small because $l_{cg}$ is long, so for the attitude loop an engine-out is survivable. The bigger loss is the thrust.
```

```problem
id: engine-out-lean
level: 3
params:
  n: {choice: [5, 7, 9]}
  re: {range: [1, 1.6], step: 0.1}
  lcg: {range: [12, 22], step: 1}
  muc: {range: [1, 2], step: 0.1}
  mua: {range: [0.2, 0.5], step: 0.05}
  kp: {range: [0.7, 1.2], step: 0.05}
  wmax: {range: [1.8, 2.6], step: 0.1}
derived:
  dt: re / ((n - 1) * lcg)
  dtd: deg(dt)
  spring: muc * kp - mua
  th: muc * dtd / spring
  wn: sqrt(spring)
  thmin: muc * dtd / wmax^2
  left: n - 1
  dcmd: kp * th
require: [spring > 0.5, wn < 0.8 * wmax]
prompt: |
  A first stage has a ring of outer engines around its axis, and in flight one of them shuts down. All the others can swing. The attitude loop is a plain PD loop with no integral term. What will the stage do now, and can the loop be tuned to do better?
steps:
  - ask: |
      There are $n$ identical engines, and the one that stopped sat a distance $r_e$ from the axis. The gimbals are $l_{cg}$ below the CG. By what angle $\delta_t$ must the engines that are left be swung to cancel the turning moment?
    lhs: \delta_t
    answer: re / ((n - 1) * lcg)
    vars: {re: [1, 2], n: [4, 10], lcg: [10, 30]}
    symbols: {re: r_e, lcg: "l_{cg}"}
    catch:
      - {answer: re / (n * lcg), say: "Nearly. How many engines are left to do the work?"}
      - {answer: re / lcg, say: "That would be one engine holding it alone. All of the others can swing."}
    hints:
      - The moment left over is that of the missing engine, $F_e r_e$, turned the other way.
    solution: |
      Before the failure the engines' moments balanced, so what's left over has the size of the missing one, $F_e r_e$. Each of the $n - 1$ engines, swung by $\delta_t$, pushes sideways with $F_e\delta_t$ at an arm $l_{cg}$:

      $$(n-1)\,F_e\,\delta_t\,l_{cg} = F_e\,r_e \quad\Longrightarrow\quad \delta_t = \frac{r_e}{(n-1)\,l_{cg}}$$
  - ask: |
      The lost engine acts on the stage as a gimbal stuck $\delta_t$ to one side would, so the pitch equation is now $\ddot\theta = \mu_c(\delta + \delta_t) + \mu_\alpha\theta$, with $\delta = -K_p\theta - K_d\dot\theta$ as before. At what lean does the stage come to rest?
    lhs: \theta
    answer: muc * dt / (muc * kp - mua)
    vars: {muc: [1, 2], dt: [0.005, 0.03], kp: [0.7, 1.2], mua: [0.1, 0.4]}
    symbols: {muc: \mu_c, dt: \delta_t, kp: K_p, mua: \mu_\alpha}
    catch:
      - {answer: dt / kp, say: "That would do in a vacuum. Once the stage leans, what does the air add?"}
      - {answer: muc * dt / (muc * kp + mua), say: "Check the sign of the air's term. It makes a lean worse."}
    hints:
      - At rest $\ddot\theta$ and $\dot\theta$ are both zero.
    solution: |
      At rest the rates are zero and $\delta = -K_p\theta$, so $0 = \mu_c\delta_t - \mu_cK_p\theta + \mu_\alpha\theta$. Collect the $\theta$ terms:

      $$\theta = \frac{\mu_c\,\delta_t}{\mu_c K_p - \mu_\alpha}$$

      Underneath is the loop's spring, $\omega_n^2$.
  - ask: |
      Put numbers in. The stage had ${{n}}$ engines, with $r_e = {{re}}\,\text{m}$ and $l_{cg} = {{lcg}}\,\text{m}$. After the failure $\mu_c = {{muc}}\,\text{s}^{-2}$ and $\mu_\alpha = {{mua}}\,\text{s}^{-2}$, and the loop has $K_p = {{kp}}$. How far does the stage lean, in degrees?
    answer: th
    unit: °
    tolerance: 0.03
    solution: |
      $$\delta_t = \frac{ {{re}} }{ {{left}} \times {{lcg}} } = {{dt}}\,\text{rad} \approx {{dtd:3}}^\circ, \qquad \theta = \frac{ {{muc}} \times {{dtd:3}}^\circ}{ {{muc}} \times {{kp}} - {{mua}} } \approx {{th:3}}^\circ$$

      The engines are then swung by $K_p\theta \approx {{dcmd:3}}^\circ$, which is more than $\delta_t$, because they're holding the air's push as well.
  - ask: |
      The payload's owner would like less lean than that. The bending of the stage lets you raise $\omega_n$ as far as ${{wmax}}\,\text{rad/s}$ and no further. What is the smallest lean you can offer without adding an integral term, in degrees?
    answer: thmin
    unit: °
    tolerance: 0.02
    hints:
      - Write the lean with $\omega_n^2$ in place of $\mu_cK_p - \mu_\alpha$.
    solution: |
      The denominator is $\omega_n^2$, so the lean is $\mu_c\delta_t/\omega_n^2$. The loop has $\omega_n = \sqrt{ {{muc}} \times {{kp}} - {{mua}} } \approx {{wn:3}}\,\text{rad/s}$ now, and at its limit

      $$\theta = \frac{ {{muc}} \times {{dtd:3}}^\circ}{ {{wmax}}^2} \approx {{thmin:3}}^\circ$$

      A stiffer loop makes the lean smaller and never makes it zero. To get rid of the rest, something has to remember the offset, and that's the integral term.
```

:::recap
- The pitch plane is $\theta(s)/\delta(s) = \mu_c/(s^2 - \mu_\alpha)$: an inverted pendulum whose lean doubles every $\ln 2/\sqrt{\mu_\alpha}$.
- PD control with rate-gyro feedback gives $\omega_n^2 = \mu_c K_p - \mu_\alpha$ and $2\zeta\omega_n = \mu_c K_d$. $K_p$ has a minimum, $\mu_\alpha/\mu_c$, so the loop is conditionally stable.
- Control authority, $\alpha_{\max} = \delta_{\max}\mu_c/\mu_\alpha$, is a limit separate from the margins: once the actuator saturates, the loop is open.
- The crossover must sit above about $2\sqrt{\mu_\alpha}$, and below both $0.5/(\tau_a + \tau)$ and a fraction of the first bending frequency.
- Bending modes are notched out, slosh is damped with baffles, gains are scheduled as $\mu_c$ and $\mu_\alpha$ change, and stages with several engines trim out an engine failure.
:::

Next we fly it. [The test-rocket lab](lesson:lab-tvc-hopper) puts this loop on a simulated test rocket, wraps a position loop around it, and lets wind, noise and lag try to knock it over.
