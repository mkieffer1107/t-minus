---
id: tvc-control
title: Thrust Vector Control
summary: Designing the attitude loop that keeps an unstable rocket upright while it loses mass, bends and sloshes.
minutes: 43
prereqs:
  - rocket-6dof
  - frequency-domain
  - state-feedback
exercises:
  - rocket-6dof
  - pid-control
  - frequency-domain
objectives:
  - Derive the pitch-plane transfer function from gimbal angle to attitude
  - Design a PD attitude loop and check its margins with actuator lag and delay
  - Explain how aerodynamic instability sets a minimum bandwidth, and how the actuator, delay and flexible structure set a maximum
  - Explain why bending modes and slosh need filtering, why gains are scheduled, and what an engine failure does to the loop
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
A crosswind adds an angle of attack $\alpha_w$, so the air's term becomes $\mu_\alpha(\theta + \alpha_w)$. What gimbal angle does the rocket need to hold a steady attitude against it? And with the gimbal limited to 8°, what's the largest total angle of attack the test rocket can hold in the dash?

---

A steady attitude means $\ddot\theta = 0$, so the engine's moment has to cancel the air's exactly: $\mu_c\,\delta = -\mu_\alpha\,\alpha_{\text{total}}$. That takes $|\delta| = (\mu_\alpha/\mu_c)\,\alpha_{\text{total}}$, the trim angle from the rigid-body lesson. Turn it around to find the angle of attack that uses up the whole gimbal:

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

## A PD attitude loop

Think about the broom again. If it's upright but already toppling, you move your hand anyway, because the rate tells you where the lean is about to be. So we command the gimbal against both the lean and the rate of leaning, which is the PD controller of [the PID lesson](lesson:pid-control):

$$\delta = -\big(K_p\,\theta + K_d\,\dot\theta\big)$$

We don't get $\dot\theta$ by differentiating $\theta$, because differentiating a noisy angle makes the noise far worse. A rate gyro measures the turning rate directly, and feeding its reading straight into the rate term is called [[rate-gyro-feedback]]. It's the standard inner loop of launch vehicles. Put the control law into the plant, still with $\alpha = \theta$, and gather everything on the left:

$$\ddot\theta + \mu_c K_d\,\dot\theta + (\mu_c K_p - \mu_\alpha)\,\theta = 0$$

That's a damped oscillator, the equation of a mass on a spring with a damper. Match it term by term against the standard form $\ddot\theta + 2\zeta\omega_n\dot\theta + \omega_n^2\theta = 0$ and it says $\omega_n^2 = \mu_c K_p - \mu_\alpha$ and $2\zeta\omega_n = \mu_c K_d$.

The first of those has a surprise in it. On the double integrator any positive $K_p$ made a spring, but here the air takes $\mu_\alpha$ away from it. Below $K_p = \mu_\alpha/\mu_c$ the "spring" is negative, so it pushes the rocket further over, and the rocket falls. The attitude gain has a minimum, the lower limit that [the frequency-domain lesson](lesson:frequency-domain) promised for a plant that's unstable on its own. The second thing is plainer: for any $\omega_n$ and $\zeta$ we want, the two lines give the gains.

:::key[PD gains for the pitch loop]
$$K_p = \frac{\omega_n^2 + \mu_\alpha}{\mu_c}, \qquad K_d = \frac{2\zeta\omega_n}{\mu_c}$$

Part of the attitude gain, $\mu_\alpha/\mu_c$, does nothing but cancel the instability. The rest sets the response.
:::

:::example[Designing the test rocket's pitch loop]
The test rocket in the dash has $\mu_c = 10$ and $\mu_\alpha = 4\,\text{s}^{-2}$. We want $\omega_n = 6\,\text{rad/s}$ and $\zeta = 0.7$. Find the gains, then the steady lean and gimbal angle in a gust that adds $\alpha_w = 5^\circ$. Then put in a 10 Hz actuator and 15 ms of loop delay, and find the phase margin that's left.

---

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

## The bandwidth window

So why should a loop have a speed limit at both ends? Every TVC design has to put its [[crossover-frequency]] $\omega_c$ between two limits, which the frequency ruler at the bottom of the figure draws as red zones.

The floor comes from the instability. The loop has to be faster than the rocket falls over, but how much faster? The downward gain margin tells us. I'll leave out the lags for now, since they belong to the ceiling, and then the loop at a frequency $\omega$ is the PD term times the plant's $-\mu_c/(\omega^2 + \mu_\alpha)$:

$$L(j\omega) = -\frac{\mu_c\,(K_p + j\omega K_d)}{\omega^2 + \mu_\alpha}, \qquad |L| = \frac{\mu_c\sqrt{K_p^2 + \omega^2K_d^2}}{\omega^2 + \mu_\alpha}$$

The controller's lead $\varphi$ is the angle of $K_p + j\omega K_d$. Picture a right triangle with sides $K_p$ and $\omega K_d$: its hypotenuse is that square root, so $\cos\varphi = K_p/\sqrt{K_p^2 + \omega^2K_d^2}$, and we can swap the awkward square root for $K_p/\cos\varphi$. At crossover $|L| = 1$, so

$$\frac{\mu_c K_p}{\cos\varphi} = \omega_c^2 + \mu_\alpha \quad\Longrightarrow\quad \mu_c K_p = (\omega_c^2 + \mu_\alpha)\cos\varphi$$

The gain can fall until $\mu_c K_p$ is down to $\mu_\alpha$, where the spring vanishes, so the factor it may fall by is $\mu_c K_p/\mu_\alpha$. Divide the last line by $\mu_\alpha$ and there it is:

$$\frac{\mu_c K_p}{\mu_\alpha} = \left(\frac{\omega_c^2}{\mu_\alpha} + 1\right)\cos\varphi$$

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

At $s = j\omega_b$ we have $s^2 = -\omega_b^2$, so the $s^2$ and $\omega_b^2$ terms cancel, in the numerator and the denominator both, and what's left is

$$N(j\omega_b) = \frac{2\zeta_z\,\omega_b\,j\omega_b}{2\zeta_p\,\omega_b\,j\omega_b} = \frac{\zeta_z}{\zeta_p}$$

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

:::recap
- The pitch plane is $\theta(s)/\delta(s) = \mu_c/(s^2 - \mu_\alpha)$: an inverted pendulum whose lean doubles every $\ln 2/\sqrt{\mu_\alpha}$.
- PD control with rate-gyro feedback gives $\omega_n^2 = \mu_c K_p - \mu_\alpha$ and $2\zeta\omega_n = \mu_c K_d$. $K_p$ has a minimum, $\mu_\alpha/\mu_c$, so the loop is conditionally stable.
- Control authority, $\alpha_{\max} = \delta_{\max}\mu_c/\mu_\alpha$, is a limit separate from the margins: once the actuator saturates, the loop is open.
- The crossover must sit above about $2\sqrt{\mu_\alpha}$, and below both $0.5/(\tau_a + \tau)$ and a fraction of the first bending frequency.
- Bending modes are notched out, slosh is damped with baffles, gains are scheduled as $\mu_c$ and $\mu_\alpha$ change, and stages with several engines trim out an engine failure.
:::

Next we fly it. [The test-rocket lab](lesson:lab-tvc-hopper) puts this loop on a simulated test rocket, wraps a position loop around it, and lets wind, noise and lag try to knock it over.
