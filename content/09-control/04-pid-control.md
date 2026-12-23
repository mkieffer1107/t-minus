---
id: pid-control
title: PID Control
summary: The proportional, integral and derivative terms that run most control loops, what each one does, how to choose their gains, and how they fail in practice.
minutes: 100
prereqs:
  - stability-poles
  - forced-response
  - rotational-dynamics
exercises:
  - stability-poles
  - transfer-functions
  - rotational-dynamics
objectives:
  - Say what the proportional, integral and derivative terms each do, and tell from a record which one isn't doing its job
  - Choose the gains that give a loop the natural frequency and damping ratio you want, on a double integrator and on a first-order plant
  - Work out how much integral gain a loop can take, what windup and sensor noise do to the actuator, and what to do about each
  - Tune a PID loop, from a model or by trial
practice:
  - finish-the-satellite
  - chamber-pressure
  - lean-that-stays
  - held-on-the-pad
  - ki-under-the-limit
  - filter-or-gyro
  - bench-tuning
terms:
  - pid-controller
  - proportional-gain
  - integral-action
  - derivative-action
  - integral-windup
  - steady-state-error
  - anti-windup
  - derivative-filter
notes: "Double integrator 1/s² (a mass, or a rocket's attitude in vacuum): PD gives s² + Kd s + Kp → choose
  ω_n, ζ. P = spring, D = damper, I = patient accountant. Actuator saturation. Widget: PID step response with
  gain sliders on selectable plants (μ_c set to 10 to match the brief and tvc-loop-designer). Worked: test rocket PD
  design ω_n = 3, ζ = 0.7 → K_p = 0.9, K_d = 0.42 s. Ends by pointing to lab-pid-tuning."
---

Watch someone balance a broom upright on the palm of their hand, and keep your eyes on the hand. When the broom leans, the hand slides under it, further for a bigger lean. When the broom starts to topple quickly, the hand moves sooner and harder than the lean alone would call for, as if it knew where the broom would be a moment later. And if the broom has been sagging a little to one side for several seconds, the person slowly shifts their whole stance that way until the sag is gone.

Those are three reactions to three different things: the error now, where the error is heading, and the error that has piled up in the past. Add them together and you have the most widely used controller in engineering. The large majority of industrial control loops are some version of it, and a rocket's attitude loop is a close relative.

We'll build it one term at a time on the pitch of the test rocket, the small single-engine rocket that takes off and lands vertically and serves as the example vehicle of the control lessons.

## The three terms

Start with the simplest rule there is: push in proportion to the error, $u = K_p e$, where $e$ is the setpoint minus the measurement and $u$ the command we send to the actuator. On the car in [the feedback lesson](lesson:feedback) this made the response faster and left an error behind. The car settled short of the requested speed $r$ by $r/(1 + L_0)$, with $L_0$ the loop gain, because it needs throttle to hold its speed against drag, and a proportional controller only gives throttle while there's an error to multiply.

On the rocket's pitch, P alone does worse, as the next section shows. A push in proportion to the distance from a resting point is what a spring gives you, and a spring with no friction rings forever.

Think about what goes wrong as the rocket swings back toward its target. The error is shrinking fast but isn't zero yet, so the P term is still pushing, and the rocket arrives with speed to spare and sails through. The controller needed to know that the error was about to vanish, and that's in the error's rate of change, $\dot e$. If a positive error is shrinking fast, $\dot e$ is negative, and a term $K_d\,\dot e$ eases off the push before the overshoot happens. When the error is growing fast, the same term pushes harder at once, before the error has had time to get large.

That leaves the car's problem, the small error that won't go away. Any gain times a small error is a small push. But the integral of a small error isn't small, if you wait: half a degree held for ten seconds integrates to 5 degree-seconds, and for a minute to 30. So a term $K_i\int e\,dt$ keeps adding to the push for as long as any error lasts, and it only stops growing when the error is exactly zero.

Put the three together and you have the [[pid-controller]]. The [[laplace-transform|Laplace transform]] turns a derivative into a factor of $s$ and an integral into a factor of $1/s$, so its transfer function follows at once:

$$u(t) = K_p\,e(t) + K_i\int_0^t e\,dt' + K_d\,\frac{de}{dt} \qquad\Longleftrightarrow\qquad C(s) = K_p + \frac{K_i}{s} + K_d\,s$$

Each term behaves like something familiar, and I'd keep the pictures in mind.

The proportional term is a spring. The [[proportional-gain]] $K_p$ pulls the output toward the setpoint in proportion to the distance, so a stiffer spring gives a quicker response and, on its own, more oscillation.

The derivative term is a damper, like a car's shock absorber. [[derivative-action]] pushes against the *rate* of change of the error, so it resists motion and soaks up oscillation. It also anticipates: a large $\dot e$ means the error is about to change, and the D term acts before it does.

The integral term is a patient accountant. [[integral-action]] keeps a running total of past error and pushes a little harder each second until there's no error left to add. It's slow, but it keeps at it, and that persistence removes [[steady-state-error]].

For the rocket, $e$ is a pitch error and $u$ a gimbal angle, both angles, so $K_p$ has no units, $K_d$ is in seconds (it turns degrees per second into degrees), and $K_i$ in $\text{s}^{-1}$ (it turns degree-seconds into degrees).

:::intuition[The hand on the broom]
Of the three, the derivative is most of the skill: your eye is very good at judging how fast the broom is tipping, and that judgment is what keeps it up. Take the derivative away and the broom swings wider and wider until it falls. Take the integral away instead and the broom stays up, but a steady push on it, a draft or a handle that's a little bent, leaves it leaning slightly to one side for as long as the push lasts.
:::

::figure[The three terms on the broom. P moves the hand in proportion to the present lean, D moves it sooner when the lean is changing fast, and I shifts the stance in proportion to a lean that has lasted.]{src="figures/pid-control-broom-terms.svg" alt="Three frames of a hand balancing a broom, one for each term of a PID controller. P, the lean now: the broom leans by an angle theta and the hand moves under it by an amount proportional to the lean. D, how fast it is falling: the broom leans only a little but is rotating fast, shown by a curved arrow at its head, and the hand moves sooner and harder. I, the lean that persists: a small lean has lasted a long time, faint earlier positions of the hand trail behind, and the hand has shifted its whole stance in proportion to the lean accumulated over time."}

## PD on a double integrator

In vacuum the only thing that turns the test rocket is its own engine. Gimbal it through a small angle $\delta$ and the sideways thrust, about $F\delta$, acts a distance $l_{cg}$ behind the center of mass. Divide that torque by the pitch moment of inertia $I$, as we did in [transfer functions](lesson:transfer-functions), and

$$\ddot\theta = \frac{F\,l_{cg}}{I}\,\delta = \mu_c\,\delta$$

with $\mu_c = 10\,\text{s}^{-2}$ at full thrust. The gimbal angle is integrated twice, into a pitch rate and then into a pitch, so $G = \mu_c/s^2$, a double integrator, like any mass pushed by a force.

We closed a PD loop around it in that lesson. The loop gain is the controller times the plant, $L = (K_p + K_d s)\,\mu_c/s^2$, the closed-loop poles are the roots of $1 + L = 0$, and multiplying through by $s^2$ to clear the fraction gives the characteristic equation

$$s^2 + \mu_c K_d\,s + \mu_c K_p = 0$$

:::think
Before we design anything, set $K_d = 0$. Where are the closed-loop poles, and what does the rocket do after a step command?

---

With $K_d = 0$ the equation is $s^2 + \mu_c K_p = 0$, so $s^2 = -\mu_c K_p$ and $s = \pm j\sqrt{\mu_c K_p}$: two poles right on the imaginary axis. The rocket swings back and forth about the setpoint forever at $\omega = \sqrt{\mu_c K_p}$, exactly like a spring with no damper, and raising $K_p$ only makes it swing faster.

Any lag in the actuator makes it worse. In [the stability lesson](lesson:stability-poles) a lag $\tau_a$ turned the characteristic equation into $\tau_a s^3 + s^2 + \mu_c K_d s + \mu_c K_p = 0$, and with $K_d = 0$ its term in $s$ is missing, so proportional control alone is then unstable.
:::

Why a spring? Write the loop out in time. Hold the command at zero, so the error is $e = -\theta$ and its rate is $\dot e = -\dot\theta$. The gimbal command is then $\delta = K_p e + K_d\dot e = -K_p\theta - K_d\dot\theta$, and putting that into $\ddot\theta = \mu_c\delta$ gives

$$\ddot\theta = -\mu_c K_p\,\theta - \mu_c K_d\,\dot\theta$$

That's a mass on a spring with a damper, $m\ddot x = -kx - c\dot x$, divided through by $m$, with $\mu_c K_p$ as the spring constant per unit mass, $k/m$, and $\mu_c K_d$ as the damping per unit mass, $c/m$. The figure sets the two side by side. From [second-order differential equations](lesson:second-order-odes) we know what such a system does: it rings at $\omega_n = \sqrt{k/m}$, and it's damped according to $c/m = 2\zeta\omega_n$.

::figure[PD control of a double integrator is a mass on a spring and damper. The proportional gain sets the stiffness of the spring and the derivative gain the strength of the damper; the setpoint is the spring's rest position.]{src="figures/pid-control-spring-damper.svg" alt="A block standing for the rocket's pitch rests on the ground, displaced to the right of a dashed line marking the setpoint by an error theta. A spring and a damper connect it to a wall on the left. The spring is labeled with the control effectiveness times the proportional gain, the damper with the control effectiveness times the derivative gain. To the right, the equation of the closed loop, theta double-dot equals minus the spring's label times theta minus the damper's label times theta-dot, stands above the equation of a mass on a spring and damper, m x double-dot equals minus k x minus c x-dot."}

So we design by matching our polynomial to the standard second-order form, $s^2 + 2\zeta\omega_n s + \omega_n^2$, one coefficient at a time. $K_p$ appears only in the constant term and $K_d$ only in the term in $s$, so each gain sets one coefficient by itself, and we can put the poles anywhere we like. The constant terms give $\mu_cK_p = \omega_n^2$, so $K_p = \omega_n^2/\mu_c$.

:::think
Do the same for the other gain. What $K_d$ gives the damping ratio $\zeta$ at the natural frequency $\omega_n$? And if you want the loop twice as fast with the same damping, what happens to each gain?

```formula
lhs: K_d
answer: 2 * zeta * wn / muc
vars: [zeta, wn, muc]
symbols: {zeta: \zeta, wn: \omega_n, muc: \mu_c}
catch:
  - answer: 2 * zeta * wn
    say: That's the damping per unit mass. The gimbal gets there through μ_c.
  - answer: zeta * wn / muc
    say: Look at the standard form again. There's a factor in its middle term that's easy to lose.
  - answer: 2 * zeta / muc
    say: Check the units. K_d has to be in seconds, and μ_c is in 1/s².
```

---

The terms in $s$ have to agree, $\mu_cK_d = 2\zeta\omega_n$, so $K_d = 2\zeta\omega_n/\mu_c$.

Doubling $\omega_n$ doubles $K_d$ and multiplies $K_p$ by four.
:::

Here are the two together.

:::key[PD design for a double integrator]
$$\mu_c K_p = \omega_n^2, \qquad \mu_c K_d = 2\zeta\omega_n \qquad\Longrightarrow\qquad K_p = \frac{\omega_n^2}{\mu_c}, \quad K_d = \frac{2\zeta\omega_n}{\mu_c}$$

The proportional gain sets the speed and the derivative gain the damping.
:::

The units check: $\mu_c K_p$ is in $\text{s}^{-2}$, a frequency squared, as $\omega_n^2$ must be. And $\mu_c$ sits underneath both gains, so a vehicle with more [[control-authority]], a bigger $\mu_c$, needs proportionally smaller gains for the same response, since each degree of gimbal does more to it.

```problem
id: pd-kp-design
level: 1
quick: true
params:
  muc: {choice: [4, 6, 8, 10, 12]}
  wn: {range: [1.5, 5], step: 0.5}
derived:
  Kp: wn^2 / muc
prompts:
  - |
    A vehicle's pitch obeys $\ddot\theta = \mu_c\delta$ with $\mu_c = {{muc}}\,\text{s}^{-2}$. You want a PD loop on it with a closed-loop natural frequency of $\omega_n = {{wn}}\,\text{rad/s}$. What proportional gain $K_p$ does that take?
  - |
    PD control of $G = {{muc}}/s^2$ should give $\omega_n = {{wn}}\,\text{rad/s}$. Find $K_p$.
answer: Kp
hint: The characteristic equation is $s^2 + \mu_c K_d s + \mu_c K_p = 0$, and its constant term plays the part of $\omega_n^2$.
solution: |
  Match the characteristic equation $s^2 + \mu_c K_d s + \mu_c K_p$ to the standard form $s^2 + 2\zeta\omega_n s + \omega_n^2$. Only the constant terms involve $K_p$, so they're all we need:

  $$\mu_c K_p = \omega_n^2 \quad\Longrightarrow\quad K_p = \frac{ {{wn}}^2 }{ {{muc}} } = {{Kp:3}}$$
```

```problem
id: pd-kd-symbolic
type: expression
level: 1
vars: {zeta: [0.3, 1.2], wn: [0.5, 8], muc: [2, 20]}
symbols: {zeta: \zeta, wn: \omega_n, muc: \mu_c}
lhs: K_d
catch:
  - {answer: wn^2 / muc, say: "That's the proportional gain."}
  - {answer: zeta * wn / muc, say: "Check the middle term of the standard form for a factor of 2."}
prompt: |
  For PD control of $\mu_c/s^2$, what derivative gain $K_d$ gives the damping ratio $\zeta$ and the natural frequency $\omega_n$?
answer: 2 * zeta * wn / muc
answerTex: \frac{2\zeta\omega_n}{\mu_c}
solution: |
  The derivative gain only appears in the term in $s$, so match the coefficients of $s$ in $s^2 + \mu_c K_d s + \mu_c K_p$ and $s^2 + 2\zeta\omega_n s + \omega_n^2$, and divide by $\mu_c$:

  $$\mu_c K_d = 2\zeta\omega_n \quad\Longrightarrow\quad K_d = \frac{2\zeta\omega_n}{\mu_c}$$

  With $\mu_c$ in $\text{s}^{-2}$ and $\zeta\omega_n$ in $\text{s}^{-1}$, $K_d$ comes out in seconds, as a derivative gain should.
```

```problem
id: finish-the-satellite
level: 1
params:
  I: {range: [200, 900], step: 50}
  M: {range: [60, 300], step: 20}
  thd: {choice: [0.005, 0.01, 0.015, 0.02, 0.03]}
derived:
  thr: thd * pi / 180
  Mn: M / 1000000
  Kp: Mn / thr
  wn: sqrt(Kp / I)
  Kd: 1.4 * wn * I
prompt: |
  This one is half done, and you finish it.

  Reaction wheels turn a satellite by pushing against it with a torque. Its moment of inertia is ${{I}}\,\text{kg·m}^2$, and a PD controller asks the wheels for the torque $-K_p\theta - K_d\dot\theta$, where $\theta$ is the pointing error in radians. Sunlight pushes on the solar panels with a steady torque of ${{M}}\times10^{-6}\,\text{N·m}$. The telescope on board needs the steady error held to ${{thd}}^\circ$, and we want a damping ratio of 0.7.

  **First,** the proportional gain. At rest the wheels have to hold off the sunlight, and they only push while there's an error, so $K_p$ times the allowed error is the sunlight's torque:

  $$K_p = \frac{ {{M}}\times10^{-6} }{ {{thd}}\times\pi/180} \approx {{Kp}}\,\text{N·m/rad}$$

  **Second,** the equation of motion with the controller in it, leaving the sunlight out:

  $${{I}}\,\ddot\theta = -K_p\theta - K_d\dot\theta$$

  **Third,** you know everything in it but $K_d$. What should $K_d$ be, in newton-meter-seconds?
answer: Kd
unit: N·m·s
tolerance: 0.03
hints:
  - Divide by the moment of inertia and compare with the standard second-order form.
  - Find $\omega_n$ first.
solution: |
  Divide by the moment of inertia and it's the standard form, with $K_p/I$ as $\omega_n^2$ and $K_d/I$ as $2\zeta\omega_n$. So $1/I$ plays the part that $\mu_c$ played on the rocket. The first gives

  $$\omega_n = \sqrt{\frac{ {{Kp}} }{ {{I}} }} \approx {{wn}}\,\text{rad/s}$$

  and the second gives the gain:

  $$K_d = 2 \times 0.7 \times {{wn}} \times {{I}} \approx {{Kd:3}}\,\text{N·m·s}$$

  That's a very slow loop beside the rocket's $3\,\text{rad/s}$. A satellite with only sunlight to fight can afford one.
```

## The test rocket's gains

Now the test rocket's numbers, and what they ask of its gimbal.

:::example[Designing the test rocket's pitch loop]
Choose PD gains for the test rocket ($\mu_c = 10\,\text{s}^{-2}$, gimbal limit $\pm 8°$) that give $\omega_n = 3\,\text{rad/s}$ and $\zeta = 0.7$. What gimbal angle does a $5°$ pitch-over command ask for at the first instant?

---

Straight from the design rule:

$$K_p = \frac{\omega_n^2}{\mu_c} = \frac{3^2}{10} = 0.9, \qquad K_d = \frac{2\zeta\omega_n}{\mu_c} = \frac{2 \times 0.7 \times 3}{10} = 0.42\,\text{s}$$

What response do they promise? The poles of the standard pair sit at $-\zeta\omega_n \pm j\omega_n\sqrt{1 - \zeta^2}$, which here is $-2.1 \pm 2.14j$. In [the stability lesson](lesson:stability-poles) we saw that the overshoot depends only on $\zeta$ and the 2% settling time only on the real part $\sigma$:

$$M_p = e^{-\pi\zeta/\sqrt{1-\zeta^2}} = e^{-\pi \times 0.7/0.714} \approx 0.046, \qquad t_s \approx \frac{4}{|\sigma|} = \frac{4}{2.1} \approx 1.9\,\text{s}$$

So we expect about 5% overshoot and settling in about $1.9\,\text{s}$. The overshoot comes out much higher, about 21%, if the D term acts on the error, because the controller then puts a zero into the closed loop at $s = -K_p/K_d \approx -2.1$, and a zero that close to the poles adds a lot of overshoot.

Now the first instant. At $t = 0$ the rocket hasn't started to turn, so its pitch rate is zero, and if the D term acts on the measured rate it contributes nothing (more on that choice at the end of the lesson). So the first command is all P:

$$\delta = K_p \times 5° = 0.9 \times 5° = 4.5°$$

which is inside the $\pm 8°$ limit. A $20°$ command would ask for $18°$, and the gimbal would saturate.

Why $\omega_n = 3$? A faster loop needs more gimbal for the same maneuver and runs closer to the actuator's own lag and the flight computer's delay, and a slower one responds sluggishly to gusts. [Frequency-domain design](lesson:frequency-domain) makes that trade precise.
:::

There's a catch: the broom changes its mass while you balance it. Both gains were divided by $\mu_c = Fl_{cg}/I$, and the test rocket throttles between 40% and 100%, so thrust alone moves $\mu_c$ over a factor of 2.5 (and $I$ changes as propellant burns). With fixed gains, $\omega_n = \sqrt{\mu_c K_p}$ goes as $\sqrt{\mu_c}$, so the loop slows down with the engine. What about the damping?

:::think
Suppose $K_p$ and $K_d$ stay as they are while $\mu_c$ changes. Write the damping ratio in terms of the two gains and $\mu_c$. Does throttling down make the loop more damped, or less?

```formula
lhs: \zeta
answer: Kd / 2 * sqrt(muc / Kp)
vars: [Kp, Kd, muc]
symbols: {Kp: K_p, Kd: K_d, muc: \mu_c}
catch:
  - answer: muc * Kd / 2
    say: That's ζω_n. The natural frequency depends on μ_c as well, so divide it out.
  - answer: Kd * sqrt(muc / Kp)
    say: There's a factor of 2 in the middle term of the standard form.
  - answer: Kd / (2 * Kp)
    say: The constant term gives the square of the natural frequency. Take its root before you divide.
```

---

The term in $s$ gives $2\zeta\omega_n = \mu_cK_d$, and the constant term gives $\omega_n = \sqrt{\mu_cK_p}$. Divide the first by twice the second:

$$\zeta = \frac{\mu_cK_d}{2\sqrt{\mu_cK_p}} = \frac{K_d}{2}\sqrt{\frac{\mu_c}{K_p}}$$

So $\zeta$ goes as $\sqrt{\mu_c}$ too, and less thrust means less damping. The damper gets weaker in proportion to $\mu_c$, while the damping the loop needs, which goes with $\omega_n$, only falls as $\sqrt{\mu_c}$.
:::

At 40% thrust, with $I$ unchanged, $\mu_c$ falls to $4\,\text{s}^{-2}$, and our $\omega_n = 3\,\text{rad/s}$ and $\zeta = 0.7$ become about $1.9\,\text{rad/s}$ and $0.44$: slower, and noticeably less damped. Flight software rescales the gains as the vehicle changes, which is called [gain scheduling](lesson:lqr).

::widget{name="pid-step-explorer"}

The explorer integrates the real loop, gimbal limit and all. On the rocket plant, set $K_p = 0.9$ and $K_d = 0.42$ and see what the limit does to the textbook response for the $20°$ command. The second half of the caption, about the disturbance and windup, is for the next section.

```problem
id: throttle-detunes
level: 2
params:
  z0: {range: [0.6, 0.9], step: 0.05}
  f: {range: [40, 90], step: 10}
derived:
  ratio: f / 100
  znew: z0 * sqrt(ratio)
prompt: |
  Suppose the test rocket's PD pitch gains were designed at full thrust for $\zeta = {{z0}}$. During a landing the engine throttles down to ${{f}}\%$ of full thrust, and the gains stay as they were. If the moment of inertia hasn't changed, what is the damping ratio now?
answer: znew
tolerance: 0.01
hints:
  - With $I$ fixed, $\mu_c = F l_{cg}/I$ is proportional to the thrust.
  - From $\mu_c K_p = \omega_n^2$ and $\mu_c K_d = 2\zeta\omega_n$, $\zeta = \dfrac{\mu_c K_d}{2\sqrt{\mu_c K_p}} \propto \sqrt{\mu_c}$.
solution: |
  The gains are fixed, so follow $\mu_c$ through the two design equations. The constant term gives $\omega_n = \sqrt{\mu_c K_p}$, which goes as $\sqrt{\mu_c}$. The term in $s$ gives $2\zeta\omega_n = \mu_c K_d$, so divide by $2\omega_n$ and put $\sqrt{\mu_c K_p}$ in for $\omega_n$:

  $$\zeta = \frac{\mu_c K_d}{2\omega_n} = \frac{K_d}{2}\sqrt{\frac{\mu_c}{K_p}} \propto \sqrt{\mu_c}$$

  The thrust, and $\mu_c$ with it, falls to ${{ratio}}$ of its design value, so the damping ratio falls by the square root of that:

  $$\zeta = {{z0}} \times \sqrt{ {{ratio}} } = {{znew:3}}$$

  So the loop gets slower *and* less damped as the engine throttles down, which is one reason to schedule the gains with thrust.
```

```problem
id: largest-unsaturated-step
level: 2
params:
  muc: {choice: [8, 10]}
  wn: {range: [2, 5], step: 0.5}
  dmax: {choice: [5, 6, 8, 10]}
derived:
  Kp: wn^2 / muc
  step: dmax / Kp
prompt: |
  A pitch loop on $\mu_c/s^2$ with $\mu_c = {{muc}}\,\text{s}^{-2}$ is designed for $\omega_n = {{wn}}\,\text{rad/s}$. Its derivative term acts on the measured pitch rate, so a step command produces no derivative kick. The gimbal limit is $\pm{{dmax}}^\circ$. What is the largest pitch step, in degrees, that doesn't saturate the gimbal at the first instant?
answer: step
unit: °
hints:
  - At $t = 0^+$ the rocket hasn't moved yet, so the pitch rate is zero and only the P term acts.
solution: |
  First the proportional gain, from the design rule, $K_p = \omega_n^2/\mu_c = {{wn}}^2/{{muc}} = {{Kp}}$. At the first instant the rocket hasn't moved, so the measured pitch rate is zero and the D term gives nothing. The gimbal command is just $K_p\,\Delta\theta$, and that has to stay within the limit:

  $$\Delta\theta_{\max} = \frac{\delta_{\max}}{K_p} = \frac{ {{dmax}} }{ {{Kp}} } \approx {{step:3}}^\circ$$

  A bigger step pins the gimbal at the start, which is why large maneuvers are usually commanded as smooth ramps and not as steps.
```

## Integral action and windup

PD control has a blind spot, and it's a steady push: an engine mounted slightly crooked, so its thrust acts as if the gimbal were always deflected by an extra $d$, or a steady crosswind torque. In [transfer functions](lesson:transfer-functions) we worked out how the pitch answers such a disturbance under PD:

$$\frac{\Theta}{D} = \frac{\mu_c}{s^2 + \mu_c K_d s + \mu_c K_p}$$

A constant disturbance is a step, $D = d/s$, and the [[final-value-theorem|final value theorem]] gives where the pitch ends up:

$$\theta_\infty = \lim_{s \to 0} s \cdot \frac{\mu_c}{s^2 + \mu_c K_d s + \mu_c K_p} \cdot \frac{d}{s} = \frac{d}{K_p}$$

The pitch settles off by $d/K_p$ and stays there, for the reason the car had. To hold still, the rocket needs zero net input, so the gimbal has to sit at $-d$, and a PD controller only holds the gimbal away from zero while there's a pitch error to multiply. So the rocket leans until the P term exactly cancels the disturbance. Its own double integrator doesn't help, because it lies after the point where the disturbance comes in.

So add the integral term. The controller is now $C = K_p + K_i/s + K_d s$, and over a common denominator that's

$$C(s) = \frac{K_d s^2 + K_p s + K_i}{s}$$

The loop gain $C\mu_c/s^2$ now has $s^3$ underneath, one $s$ from the controller's integrator and two from the rocket. The poles are still the roots of $1 + C\mu_c/s^2 = 0$, and multiplying through by $s^3$ gives a cubic:

$$s^3 + \mu_c K_d\,s^2 + \mu_c K_p\,s + \mu_c K_i = 0$$

The disturbance reaches the pitch through $G/(1 + CG)$, as before. Multiply the top and bottom by $s^3$, and the top, $\mu_c/s^2$, becomes $\mu_c s$, while the bottom becomes the cubic:

$$\frac{\Theta}{D} = \frac{\mu_c\,s}{s^3 + \mu_c K_d s^2 + \mu_c K_p s + \mu_c K_i}$$

That lone $s$ on top came from the integrator's $1/s$. Put in $D = d/s$ and apply the final value theorem: the theorem's $s$ cancels the step's $1/s$, the $s$ on top is left over, and at $s = 0$ the whole expression is zero. No offset, provided the loop is stable. The integrator has infinite gain for anything that lasts, so as long as any error remains its output keeps climbing. Once the rocket has settled, the integral term on its own holds the gimbal at $-d$, and P and D have nothing left to do.

:::think
Is there a price? Apply the [[routh-hurwitz-criterion|Routh–Hurwitz]] test to the cubic, and find how large $K_i$ can be.

```formula
lhs: K_{i,\max}
answer: muc * Kp * Kd
vars: [muc, Kp, Kd]
symbols: {muc: \mu_c, Kp: K_p, Kd: K_d}
catch:
  - answer: Kp * Kd
    say: Count the factors of μ_c on each side of the condition. They don't all cancel.
  - answer: muc^2 * Kp * Kd
    say: The constant term has a μ_c in it too.
  - answer: Kp / Kd
    say: Check which coefficient is which. The s² term carries K_d and the s term carries K_p, and they multiply.
```

---

For a cubic $a_3s^3 + a_2s^2 + a_1s + a_0$, the [[routh-hurwitz-criterion|Routh–Hurwitz]] conditions from [the stability lesson](lesson:stability-poles) are that every coefficient be positive and that $a_2a_1 > a_3a_0$. Here $a_3 = 1$, $a_2 = \mu_c K_d$, $a_1 = \mu_c K_p$ and $a_0 = \mu_c K_i$, all positive for positive gains, so only the second condition bites. Write it out and divide by $\mu_c$:

$$(\mu_c K_d)(\mu_c K_p) > \mu_c K_i \qquad\Longrightarrow\qquad K_i < \mu_c K_p K_d$$

For the test rocket's design that's $10 \times 0.9 \times 0.42 = 3.78\,\text{s}^{-1}$. Too much integral action destabilizes the loop.
:::

Why should more integral action hurt? A correction built from a running total of old errors is always a little behind the present, and a late correction acts like a delay, which pushes a loop toward oscillation. Notice that $K_d$ is in the bound. Damping is what absorbs the integrator's lag, and with $K_d = 0$ the cubic loses its $s^2$ term and no integral action at all is stable.

:::rule[Integral action is a slow correction]
Use only as much $K_i$ as is needed to remove offsets over a few closed-loop time constants. A common starting point is $K_i/K_p \approx \omega_n/5$ to $\omega_n/10$, which keeps the integral's effect well below the loop's own speed. For the test rocket, with $\omega_n = 3\,\text{rad/s}$ and $K_p = 0.9$, that's $K_i$ between about $0.27$ and $0.54\,\text{s}^{-1}$, far inside the $3.78\,\text{s}^{-1}$ limit.
:::

The integral also has a characteristic way of getting into trouble, through the actuator's limits. In a large maneuver the gimbal hits its $8°$ stop and stays pinned. The gimbal is doing all it can, and the error shrinks, but slowly, so for a long time it stays large. All that time the integrator adds it up, and none of what it adds can do anything, because the gimbal is already as far over as it goes. By the time the pitch reaches its target the integral is enormous. The error is zero, but the stored integral still holds the gimbal hard over, so the rocket sails past and only comes back once an error of the opposite sign has lasted long enough to pay the integral back down. This is called [[integral-windup]].

The fix, [[anti-windup]], keeps the integrator from piling up what the actuator can't use. Conditional integration stops integrating while the actuator is saturated and the error would push it further into the limit. Back-calculation bleeds the integrator back whenever the actuator output the controller asked for differs from the one it got. In the explorer in the last section, set $K_i \approx 1$, watch the dashed integral term climb while the gimbal is pinned, then switch anti-windup on.

```problem
id: pid-ki-limit
level: 2
params:
  muc: {choice: [6, 8, 10, 12]}
  Kp: {range: [0.5, 2], step: 0.1}
  Kd: {range: [0.2, 0.8], step: 0.05}
derived:
  Kimax: muc * Kp * Kd
prompt: |
  A PID controller with $K_p = {{Kp}}$ and $K_d = {{Kd}}\,\text{s}$ controls a plant $\mu_c/s^2$ with $\mu_c = {{muc}}\,\text{s}^{-2}$. What's the largest integral gain $K_i$ that keeps the closed loop stable?
answer: Kimax
unit: 1/s
hints:
  - Multiply $1 + C G = 0$ through by $s^3$ to get a cubic.
solution: |
  Over a common denominator the controller is $C = (K_d s^2 + K_p s + K_i)/s$, so the loop gain has $s^3$ underneath, and multiplying $1 + CG = 0$ through by $s^3$ gives the characteristic equation $s^3 + \mu_c K_d s^2 + \mu_c K_p s + \mu_c K_i = 0$. Every coefficient is positive, so Routh–Hurwitz leaves one condition for a cubic, $a_2a_1 > a_3a_0$, which here is $(\mu_c K_d)(\mu_c K_p) > \mu_c K_i$. Divide by $\mu_c$:

  $$K_i < \mu_c K_p K_d = {{muc}} \times {{Kp}} \times {{Kd}} = {{Kimax:3}}\,\text{s}^{-1}$$
```

```problem
id: explain-windup
type: self
level: 2
prompts:
  - |
    During a 30° pitch-over, the test rocket's gimbal sits at its 8° limit for the first half second, and its PID controller has no anti-windup. Describe what happens when the pitch reaches 30°, and why. Then say what anti-windup would change.
  - |
    Explain integral windup to a colleague: what causes it, what it looks like in a step response, and one standard fix.
rubric:
  - While saturated, the error stays large and the integrator keeps accumulating it, although the actuator cannot respond
  - At the setpoint the large stored integral keeps the actuator pushing, so the output overshoots far, until opposite error unwinds the integral
  - Anti-windup stops (or bleeds back) integration while the actuator is saturated, so the integral holds only what the actuator can use
solution: |
  While the actuator, here the rocket's gimbal, is pinned at its limit, the pitch error stays large and the integral term keeps adding it up. None of that does anything, because the gimbal can't deflect any further, so the extra command is simply stored. When the pitch reaches its target the error is zero, but the stored integral still asks for a large gimbal angle, so the gimbal stays hard over and the rocket overshoots the target. It only comes back once an error of the opposite sign has lasted long enough to unwind the integral, so the response has a large overshoot and a slow, lurching recovery.

  Anti-windup stops integrating while the actuator is saturated and the error would drive it further into the limit (or it feeds the difference between the commanded and the achieved actuator output back to drain the integrator). Then the integral only ever holds what the actuator could actually use, and most of the overshoot goes away.
```

```problem
id: chamber-pressure
level: 3
params:
  K: {range: [0.8, 1.6], step: 0.1}
  tau: {range: [0.2, 0.6], step: 0.05}
  wn: {range: [4, 10], step: 0.5}
  z: {choice: [0.7, 0.8, 0.9]}
  f: {choice: [0.4, 0.5, 0.6]}
derived:
  Kp: (2 * z * wn * tau - 1) / K
  Ki: wn^2 * tau / K
  K2: f * K
  wn2: sqrt(K2 * Ki / tau)
  top: 1 + K2 * Kp
  z2: top / (2 * wn2 * tau)
require: [Kp > 0.6, Kp < 5, abs(z2 - z) > 0.05]
prompt: |
  The chamber pressure $y$ of a throttleable engine follows the opening $u$ of its propellant valve as a first-order plant, $\tau\dot y + y = Ku$. The pressure has to settle at exactly what's commanded, so P alone won't do. We'll use P and I, and no D:

  $$u = K_p\,e + K_i\int e\,dt$$

  This plant isn't a double integrator, so the design rule from the lesson doesn't fit it, and we need a new one.
steps:
  - ask: |
      Which $K_p$ gives the closed loop a natural frequency $\omega_n$ and a damping ratio $\zeta$?
    lhs: K_p
    answer: (2 * zeta * wn * tau - 1) / K
    vars: [zeta, wn, tau, K]
    symbols: {zeta: \zeta, wn: \omega_n, tau: \tau}
    catch:
      - {answer: 2 * zeta * wn * tau / K, say: "The plant already has some decay of its own. It shows up as a 1 beside the gain."}
      - {answer: (2 * zeta * wn - 1) / K, say: "Before you compare with the standard form, the coefficient of s squared has to be 1."}
      - {answer: wn^2 * tau / K, say: "That's the other gain. Which coefficient does the proportional term go into?"}
    hints:
      - The plant is $K/(\tau s + 1)$ and the controller $K_p + K_i/s$. Clear the fractions in $1 + CG = 0$.
      - Divide by $\tau$ and match the terms in $s$.
    solution: |
      Close the loop. With $C = K_p + K_i/s$ and $G = K/(\tau s + 1)$, clearing the fractions in $1 + CG = 0$ gives

      $$\tau s^2 + (1 + KK_p)\,s + KK_i = 0 \qquad\Longrightarrow\qquad s^2 + \frac{1 + KK_p}{\tau}\,s + \frac{KK_i}{\tau} = 0$$

      Match the terms in $s$ to $2\zeta\omega_n$:

      $$1 + KK_p = 2\zeta\omega_n\tau \qquad\Longrightarrow\qquad K_p = \frac{2\zeta\omega_n\tau - 1}{K}$$

      The integral makes the "spring" here and the proportional term adds to the damping, which is the other way around from the rocket.
  - ask: |
      The engine has $K = {{K}}\,\text{bar}$ per percent of opening and $\tau = {{tau}}\,\text{s}$, and you want $\omega_n = {{wn}}\,\text{rad/s}$ with $\zeta = {{z}}$. What's $K_i$, in percent per second for each bar of error?
    answer: Ki
    unit: "%/(bar·s)"
    hints:
      - Now match the constant terms.
    solution: |
      The constant term is $KK_i/\tau = \omega_n^2$, so

      $$K_i = \frac{\omega_n^2\,\tau}{K} = \frac{ {{wn}}^2 \times {{tau}} }{ {{K}} } \approx {{Ki:3}}$$

      The proportional gain that goes with it is $(2 \times {{z}} \times {{wn}} \times {{tau}} - 1)/{{K}} \approx {{Kp:3}}$ percent per bar.
  - ask: |
      At another point in the throttle range each percent of opening is worth only ${{K2}}\,\text{bar}$. The time constant is the same, and nobody changes the gains. What's the damping ratio there?
    answer: z2
    tolerance: 0.03
    hints:
      - Both coefficients have $K$ in them. Work out the new natural frequency first.
    solution: |
      Put the new $K$ into both coefficients, with the old gains. The constant term gives

      $$\omega_n = \sqrt{\frac{ {{K2}} \times {{Ki}} }{ {{tau}} }} \approx {{wn2}}\,\text{rad/s}$$

      and the term in $s$ gives

      $$\zeta = \frac{1 + {{K2}} \times {{Kp}} }{2 \times {{wn2}} \times {{tau}} } \approx {{z2:3}}$$

      It was ${{z}}$ where you did the design. A loop that's going to be used over a whole throttle range has to be checked at both ends of it.
```

```problem
id: lean-that-stays
level: 2
cases:
  - {on: 0, verdict: "So the integral term isn't doing anything, whatever its switch says. I'd look for a gain that was never loaded, or an integrator that's being reset over and over."}
  - {on: 1, verdict: "So the integral term is on, but it has stopped short. A working integrator would go on adding as long as there's any lean at all, so something is holding it, most likely an anti-windup limit that's been set too low."}
params:
  Kp: {range: [0.8, 1.6], step: 0.1}
  Ki: {range: [0.2, 0.5], step: 0.1}
  Kd: {range: [0.3, 0.5], step: 0.02}
  e: {range: [0.3, 0.8], step: 0.05}
  I0: {range: [0.3, 1.1], step: 0.05}
derived:
  P: Kp * e
  del: round(P + on * I0, 2)
  part: on * (del - P)
  show: del - P
prompt: |
  A rocket hovers under PID control with $K_p = {{Kp}}$, $K_i = {{Ki}}\,\text{s}^{-1}$ and $K_d = {{Kd}}\,\text{s}$. For the last half minute it has been leaning ${{e:.2f}}^\circ$ to the left of upright, without moving. All that time the gimbal has sat still at ${{del:.2f}}^\circ$, on the side that pushes the rocket back to the right.

  A steady lean is what the integral term is there to remove. The software engineer says it's switched on. How many degrees of that gimbal angle are coming from the integral term? (Answer 0 if it's contributing nothing.)
answer: part
unit: °
abs: 0.03
hints:
  - The controller's output is a sum of three terms. How many of them can you work out from the record?
solution: |
  The gimbal angle is the sum of the three terms, and two of them we can work out. The rocket isn't moving, so the derivative term is zero. The proportional term is

  $$K_p\,e = {{Kp}} \times {{e:.2f}} \approx {{P:.2f}}^\circ$$

  The gimbal is at ${{del:.2f}}^\circ$, and whatever the proportional term doesn't account for has to come from the integral. That's ${{part:.2f}}^\circ$. {{verdict}}

  If the integral were doing its job, the lean would be zero and all ${{del:.2f}}^\circ$ would be coming from it. That's about how crooked the engine sits.
```

```problem
id: held-on-the-pad
level: 3
params:
  F: {range: [24, 36], step: 1}
  l: {range: [2.4, 3.4], step: 0.1}
  I: {range: [8000, 11000], step: 500}
  Ki: {range: [0.3, 0.6], step: 0.05}
  e: {range: [0.3, 0.8], step: 0.05}
  T: {range: [18, 50], step: 1}
derived:
  mu: 1000 * F * l / I
  Pt: 0.9 * e
  It: Ki * e * T
  ask: Pt + It
  del: min(ask, 8)
  acc: mu * del
  acc0: mu * Pt
require: abs(ask - 8) > 0.3
prompt: |
  A small rocket stands clamped to its test stand while its engine runs at a steady ${{F}}\,\text{kN}$ and the crew goes through its checks. The stand isn't quite level, so the pitch reads ${{e:.2f}}^\circ$ away from upright. The pitch controller has been on since ignition, with upright as its setpoint. It's a PID with $K_p = 0.9$, $K_i = {{Ki}}\,\text{s}^{-1}$ and $K_d = 0.42\,\text{s}$, it has no anti-windup, and the gimbal can swing $8^\circ$ each way.

  ${{T}}\,\text{s}$ after ignition the clamps let go. The engine pivots ${{l}}\,\text{m}$ behind the center of mass, and the pitch moment of inertia is ${{I}}\,\text{kg·m}^2$. With what angular acceleration does the rocket start to turn, in degrees per second squared?
answer: acc
unit: °/s²
tolerance: 0.03
hints:
  - The clamps hold the rocket. Do they hold the controller?
  - Work out what gimbal angle the controller is asking for when the clamps open, and whether it can have it.
solution: |
  While the rocket is clamped it can't turn, but the controller doesn't know that. It sees a ${{e:.2f}}^\circ$ error that refuses to go away, and the integral goes on adding. After ${{T}}\,\text{s}$ it's asking for

  $$K_p e + K_i\,e\,T = 0.9 \times {{e:.2f}} + {{Ki}} \times {{e:.2f}} \times {{T}} \approx {{ask:3}}^\circ$$

  (nothing from the derivative, since nothing is moving). The gimbal can give at most $8^\circ$, so it stands at ${{del:3}}^\circ$ when the clamps open.

  From there it's torque over moment of inertia ([rotational dynamics](lesson:rotational-dynamics)):

  $$\mu_c = \frac{ {{F}} \times 1{,}000 \times {{l}} }{ {{I}} } \approx {{mu}}\,\text{s}^{-2}, \qquad \ddot\theta = {{mu}} \times {{del:4}} \approx {{acc:3}}^\circ/\text{s}^2$$

  The error itself deserved only $0.9 \times {{e:.2f}} \approx {{Pt:3}}^\circ$ of gimbal and ${{acc0:3}}^\circ/\text{s}^2$. The rest is windup, and it will throw the rocket well past upright. That's why the integrator is held at zero until the vehicle is free to move.
```

```problem
id: ki-under-the-limit
type: self
level: 3
prompt: |
  The test rocket flies on $K_p = 0.9$, $K_d = 0.42\,\text{s}$ and $K_i = 0.4\,\text{s}^{-1}$, with $\mu_c = 10\,\text{s}^{-2}$ at full thrust. In a descent the engine runs at anything from 40% to 100% of full thrust, and the gains don't change. When the engine sits a little crooked, the lean takes several seconds to go away.

  A colleague writes: "That's far too slow. The limit is $K_i < \mu_cK_pK_d = 3.78$, so let's set $K_i = 3.5$. It's under the limit, so it's stable."

  Write your reply. Check the claim with numbers, and say what you'd do about the slow lean.
rubric:
  - The limit scales with $\mu_c$, so at 40% thrust it's $4 \times 0.9 \times 0.42$, about 1.5 per second, and $K_i = 3.5$ is unstable there
  - Even at full thrust 3.5 is so close to the limit that the loop would ring for a long time after any upset
  - Recommends something workable with a figure or a reason, such as keeping $K_i$ to roughly a tenth to a fifth of $\omega_nK_p$, scaling the gains with thrust, or giving the gimbal a fixed trim for the known crookedness
solution: |
  Your limit is right at full thrust, but it has $\mu_c$ in it, and we throttle. At 40% thrust $\mu_c$ is $4\,\text{s}^{-2}$ and the limit is

  $$4 \times 0.9 \times 0.42 \approx 1.5\,\text{s}^{-1}$$

  So $K_i = 3.5$ is more than twice what the loop can take there, and we'd lose the vehicle in the descent. I wouldn't want it at full thrust either. At the limit itself the loop swings forever, and 7% below it a swing still takes something like 18 seconds to shrink to a third.

  With $K_i = 0.4$ we're nearly a factor of four under the limit at the lowest throttle, and I'd like to keep about that much. Raising the gains as the thrust falls would keep the margin the same at every throttle setting, and it's worth doing, but even then the rule of thumb says 0.3 to 0.5 at full thrust and not 3.5.

  For the lean I'd rather not ask the integral to find out something we already know. We can measure how crooked the engine sits and add that angle to the gimbal command from the start. Then the integral only has the small remainder to clear up, and it doesn't matter much that it takes a few seconds.
```

## Derivative noise and tuning

Derivative action has a fault of its own. The derivative of $a\sin\omega t$ is $a\omega\cos\omega t$, so differentiating multiplies each frequency's amplitude by $\omega$. Slow signals come through small and fast ones large, and sensor noise is mostly fast.

:::think
Suppose the pitch measurement carries noise of amplitude $0.02°$, a fiftieth of a degree, at $50\,\text{Hz}$. If the D term differentiates it with $K_d = 0.42\,\text{s}$, how much does the gimbal shake?

---

Convert the frequency first, $\omega = 2\pi \times 50 \approx 314\,\text{rad/s}$. The derivative of the noise then has amplitude

$$a\omega = 0.02° \times 314\,\text{s}^{-1} \approx 6.3°/\text{s}$$

which is a respectable pitch rate, and entirely made up. The D term multiplies it by $K_d$, so the gimbal jitters by $0.42 \times 6.3 \approx 2.6°$. The gimbal can swing $8°$ each way, so a third of its range is being spent chasing noise.
:::

There are two standard ways out. The first is a [[derivative-filter]], which replaces $K_d s$ by

$$\frac{K_d\,s}{\tau_f s + 1}$$

At low frequencies the denominator is about 1 and this is just the derivative. At high frequencies $\tau_f s$ swamps the 1, the $s$ cancels top and bottom, and the gain levels off at $K_d/\tau_f$ instead of growing without limit. The changeover is at $\omega = 1/\tau_f$, and the filter time constant $\tau_f$ is chosen several times shorter than the time scale of the loop, so the derivative still works where the loop needs it. Our loop has $\omega_n = 3\,\text{rad/s}$, a time scale of about a third of a second, so I'll take $\tau_f = 0.05\,\text{s}$, and at $314\,\text{rad/s}$ the filtered gain is

$$\left|\frac{K_d\,j\omega}{\tau_f j\omega + 1}\right| = \frac{K_d\,\omega}{\sqrt{1 + (\tau_f\omega)^2}} = \frac{0.42 \times 314}{\sqrt{1 + 15.7^2}} \approx 8.4$$

against $0.42 \times 314 \approx 132$ without the filter, so the jitter falls from $2.6°$ to about $0.17°$.

The second way is not to differentiate at all. A [[gyroscope|rate gyro]] measures $\dot\theta$ directly, so the rocket's D term can be $K_d$ times the gyro's reading, and the noise in that reading is never multiplied by $\omega$.

Noise isn't the only fast signal that reaches the D term. Since $e = r - y$, the error's rate is $\dot e = \dot r - \dot y$, and the setpoint's part, $\dot r$, is zero while the setpoint holds still. When the setpoint jumps, though, $\dot r$ is a spike, in principle an infinite one, and a D term on the error passes it straight to the actuator as a jolt, the "derivative kick". So we apply D to the measurement instead, $-K_d\dot y$, which gives the same damping without the kick. The explorer works this way.

```problem
id: derivative-noise
level: 2
params:
  a: {range: [0.01, 0.05], step: 0.005}
  fn: {choice: [20, 50, 100]}
  Kd: {range: [0.2, 0.8], step: 0.05}
derived:
  w: 2 * pi * fn
  rate: a * w
  jitter: Kd * rate
prompt: |
  A pitch sensor has noise that behaves like a sinusoid of amplitude ${{a}}^\circ$ at ${{fn}}\,\text{Hz}$. The controller differentiates the measured pitch, with no filter, and $K_d = {{Kd}}\,\text{s}$. What amplitude of gimbal jitter, in degrees, does the noise produce?
answer: jitter
unit: °
hints:
  - The derivative of $a\sin\omega t$ has amplitude $a\omega$, with $\omega = 2\pi f$.
solution: |
  Differentiating multiplies the amplitude by the angular frequency, so convert the frequency first, $\omega = 2\pi \times {{fn}} = {{w:5}}\,\text{rad/s}$. The derivative of the noise then has amplitude

  $$a\omega = {{a}} \times {{w:5}} = {{rate:3}}\,^\circ/\text{s}$$

  and the D term multiplies that by $K_d$, giving a gimbal jitter of $K_d\,a\omega = {{Kd}} \times {{a}} \times {{w:5}} = {{jitter:3}}^\circ$.

  A derivative filter, or a rate gyro in place of the differentiation, keeps this jitter off the actuator.
```

How does anyone pick the gains in practice? With a model, you place the poles: for a plant that behaves like a double integrator, the PD design from earlier, then a small $K_i$ by the rule of thumb above. Then you check the limits, by simulating the largest maneuver you expect and seeing whether the actuator saturates and anything winds up.

Without a model, you tune by experiment. Raise $K_p$ until the response is brisk, add $K_d$ until the overshoot is acceptable, then add $K_i$ until the offset goes away in a reasonable time. Ziegler and Nichols turned this into a recipe for *stable* plants. With I and D off, raise P until the loop just oscillates steadily, neither growing nor dying away. Call that gain, the ultimate gain, $K_u$, and the period of the oscillation $P_u$, and set

$$K_p = 0.6\,K_u, \qquad K_i = \frac{1.2\,K_u}{P_u}, \qquad K_d = 0.075\,K_uP_u$$

That gives an aggressive starting point, not a finished design. And it can't even begin on the test rocket, because it needs a plant that's stable at low gain and starts to oscillate at one particular higher gain. Under P alone the rocket oscillates at *any* gain (and with its actuator lag, diverges), so there's no $K_u$ to find.

```problem
id: ziegler-nichols-cubic
level: 3
params:
  a: {range: [1, 4], step: 0.5}
derived:
  Ku: 8 * a^3
  wu: sqrt(3) * a
  Pu: 2 * pi / wu
  Kd: 0.075 * Ku * Pu
prompt: |
  A stable plant $G = \dfrac{1}{(s + a)^3}$ with $a = {{a}}$ is to be tuned by Ziegler–Nichols. We found in [the stability lesson](lesson:stability-poles) that under P control it oscillates steadily at $K_u = 8a^3$, with frequency $\omega_u = \sqrt3\,a$. What derivative gain $K_d = 0.075\,K_uP_u$ does the recipe give?
answer: Kd
unit: s
hints:
  - The period of the oscillation is $P_u = 2\pi/\omega_u$.
solution: |
  First the two numbers the recipe asks for. The ultimate gain is $K_u = 8 \times {{a}}^3 = {{Ku}}$, and the oscillation runs at $\omega_u = \sqrt3 \times {{a}} = {{wu}}\,\text{rad/s}$, so its period is

  $$P_u = \frac{2\pi}{\omega_u} = {{Pu}}\,\text{s}$$

  Then the derivative gain:

  $$K_d = 0.075 \times {{Ku}} \times {{Pu}} = {{Kd:3}}\,\text{s}$$

  The recipe needs a plant that's stable at small gains and oscillates at some larger one. This plant qualifies. A rocket doesn't.
```

```problem
id: filter-or-gyro
level: 3
cases:
  - {fits: 1, verdict: "There's room, so the filter will do, and there's no need to buy a gyro for this."}
  - {fits: 0, verdict: "A filter that heavy would hold back the very signal the damping depends on. So no filter does both jobs, and the answer is 0. You'd buy the rate gyro."}
params:
  a: {range: [0.02, 0.06], step: 0.005}
  fn: {choice: [30, 40, 50, 80]}
  Kd: {range: [0.3, 0.6], step: 0.02}
  J: {range: [0.2, 0.5], step: 0.05}
  wn: {range: [2.5, 6], step: 0.5}
derived:
  w: 2 * pi * fn
  raw: a * Kd * w
  cut: raw / J
  tfs: sqrt(cut^2 - 1) / w
  tf: 1000 * tfs
  top: 1000 / (5 * wn)
  room: (top - tf) / top
  out: fits * tf
require: [room * (2 * fits - 1) > 0.1, cut > 2, tf < 130, tf > 12]
prompt: |
  A rocket's pitch is measured by a sensor whose noise behaves like a sinusoid of amplitude ${{a}}^\circ$ at ${{fn}}\,\text{Hz}$. The controller differentiates that measurement and multiplies it by $K_d = {{Kd}}\,\text{s}$. The actuator's makers say that it will wear out early if the noise shakes it by more than ${{J}}^\circ$ in amplitude.

  You could put the filter $\dfrac{1}{\tau_f s + 1}$ on the derivative. But the loop has $\omega_n = {{wn}}\,\text{rad/s}$, and to leave its damping alone you want $\tau_f$ to be no more than a fifth of $1/\omega_n$. Or you could buy a rate gyro.

  What's the smallest $\tau_f$ that protects the actuator, in milliseconds? If it breaks the other limit, so that you need the gyro, answer 0. (Count only the noise that comes through the derivative term.)
answer: out
unit: ms
abs: 1.5
hints:
  - Without a filter, how far would the noise shake the actuator? By what factor does that have to come down?
  - At a frequency $\omega$ the filter divides an amplitude by $\sqrt{1 + (\tau_f\omega)^2}$.
solution: |
  Start with what the noise does unfiltered. Its angular frequency is $\omega = 2\pi \times {{fn}} \approx {{w}}\,\text{rad/s}$, so the derivative term shakes the actuator by

  $$K_d\,a\,\omega = {{Kd}} \times {{a}} \times {{w}} \approx {{raw}}^\circ$$

  and that has to come down to ${{J}}^\circ$, by a factor of ${{cut}}$. The filter divides by $\sqrt{1 + (\tau_f\omega)^2}$, so

  $$\tau_f = \frac{\sqrt{ {{cut}}^2 - 1}}{ {{w}} } \approx {{tfs:3}}\,\text{s} = {{tf:3}}\,\text{ms}$$

  The loop allows a fifth of $1/\omega_n$, which is $1/(5 \times {{wn}})\,\text{s}$, or ${{top:3}}\,\text{ms}$. {{verdict}}
```

```problem
id: bench-tuning
level: 2
params:
  Ku: {range: [4, 16], step: 1}
  P10: {range: [16, 48], step: 1}
  s0: {range: [2, 5], step: 0.5}
derived:
  k1: Ku * 0.5
  k2: Ku * 0.75
  k3: Ku * 1.25
  Pa: round(P10 * 1.24, 1)
  Pb: round(P10 * 1.1, 1)
  Pc: round(P10 * 0.92, 1)
  sa: round(s0 * 0.04, 2)
  sb: round(s0 * 0.31, 2)
  sc: round(s0 * 2.4, 1)
  Pu: P10 / 10
  Ki: 1.2 * Ku / Pu
prompt: |
  A pump keeps a regulator's coolant at temperature. Nobody has a model of it, only the knowledge that it settles by itself when the controller is off. You've run it with P alone at four gains, stepping the setpoint each time, and written down how large the swing was at first, how large it was ten full swings later (there and back is one), and how long those ten took:

  | $K_p$ (%/°C) | First swing (°C) | After ten (°C) | Ten swings took (s) |
  |:--:|:--:|:--:|:--:|
  | {{k1}} | {{s0:.1f}} | {{sa:.2f}} | {{Pa:.1f}} |
  | {{k2}} | {{s0:.1f}} | {{sb:.2f}} | {{Pb:.1f}} |
  | {{Ku}} | {{s0:.1f}} | {{s0:.1f}} | {{P10:.1f}} |
  | {{k3}} | {{s0:.1f}} | {{sc:.1f}} | {{Pc:.1f}} |

  You need a first set of gains for a full PID controller. What integral gain does the Ziegler–Nichols recipe give you?
answer: Ki
unit: "%/(°C·s)"
hints:
  - The recipe starts from one particular gain. What does the loop do there?
solution: |
  The recipe wants the gain at which the loop just keeps swinging, and the period it swings with. The swings die away at the first two gains and grow at the last. At ${{Ku}}$ they're as large after ten as they were at first, so $K_u = {{Ku}}$, and ten of them took ${{P10:.1f}}\,\text{s}$, so $P_u = {{Pu}}\,\text{s}$. Then

  $$K_i = \frac{1.2\,K_u}{P_u} = \frac{1.2 \times {{Ku}} }{ {{Pu}} } \approx {{Ki:3}}$$

  in percent per second for each degree of error. It's a first guess, and an aggressive one. If the pump minds being worked hard, I'd start at half of it and come up.
```

That's everything you need to tune a loop by hand. [The PID tuning lab](lesson:lab-pid-tuning) gives you a hovering rocket and an inverted pendulum to practice on, first by feel and then by design.

:::recap
- PID: $C(s) = K_p + K_i/s + K_d s$. P acts as a spring (speed), D as a damper (damping and anticipation), and I as an accountant that removes steady-state error.
- On a double integrator $\mu_c/s^2$, PD gives $s^2 + \mu_c K_d s + \mu_c K_p$, so choose $K_p = \omega_n^2/\mu_c$ and $K_d = 2\zeta\omega_n/\mu_c$. P alone only oscillates.
- The gains scale with $1/\mu_c$, so as thrust or inertia change the poles move: the broom that changes its mass. Flight software schedules the gains to follow it.
- Integral action removes the offset a constant disturbance leaves, but must satisfy $K_i < \mu_c K_p K_d$. It winds up when the actuator saturates, and anti-windup prevents that.
- D amplifies noise in proportion to frequency: filter it or measure the rate directly. Applied to the measurement instead of the error, it gives no kick when the setpoint steps.
:::
