---
id: pid-control
title: PID Control
summary: The proportional, integral and derivative terms that run most control loops, what each one does, how to choose their gains, and how they fail in practice.
minutes: 40
prereqs:
  - stability-poles
  - forced-response
exercises:
  - stability-poles
  - forced-response
  - transfer-functions
objectives:
  - Explain what the proportional, integral and derivative terms each do, and what fault of the others each one fixes
  - Design PD control of a double integrator for a chosen damping ratio and natural frequency
  - Explain integral windup and derivative noise, and their standard fixes
  - Tune a PID loop systematically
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

So we design by matching our polynomial to the standard second-order form, $s^2 + 2\zeta\omega_n s + \omega_n^2$, one coefficient at a time. $K_p$ appears only in the constant term and $K_d$ only in the term in $s$, so each gain sets one coefficient by itself, and we can put the poles anywhere we like:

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
prompt: |
  For PD control of $\mu_c/s^2$, what derivative gain $K_d$ gives the damping ratio `zeta` and the natural frequency `wn`? Write it in terms of `zeta`, `wn` and `muc`.
answer: 2 * zeta * wn / muc
answerTex: \frac{2\zeta\omega_n}{\mu_c}
solution: |
  The derivative gain only appears in the term in $s$, so match the coefficients of $s$ in $s^2 + \mu_c K_d s + \mu_c K_p$ and $s^2 + 2\zeta\omega_n s + \omega_n^2$, and divide by $\mu_c$:

  $$\mu_c K_d = 2\zeta\omega_n \quad\Longrightarrow\quad K_d = \frac{2\zeta\omega_n}{\mu_c}$$

  With $\mu_c$ in $\text{s}^{-2}$ and $\zeta\omega_n$ in $\text{s}^{-1}$, $K_d$ comes out in seconds, as a derivative gain should.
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

There's a catch: the broom changes its mass while you balance it. Both gains were divided by $\mu_c = Fl_{cg}/I$, and the test rocket throttles between 40% and 100%, so thrust alone moves $\mu_c$ over a factor of 2.5 (and $I$ changes as propellant burns). With fixed gains, $\omega_n = \sqrt{\mu_c K_p}$ goes as $\sqrt{\mu_c}$, and so does $\zeta$, as one of the problems in this lesson's practice asks you to show. At 40% thrust, with $I$ unchanged, $\mu_c$ falls to $4\,\text{s}^{-2}$, and our $\omega_n = 3\,\text{rad/s}$ and $\zeta = 0.7$ become about $1.9\,\text{rad/s}$ and $0.44$: slower, and noticeably less damped. Flight software rescales the gains as the vehicle changes, which is called [gain scheduling](lesson:lqr).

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
Is there a price? Apply the Routh–Hurwitz test to the cubic, and find how large $K_i$ can be.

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

That's everything you need to tune a loop by hand. [The PID tuning lab](lesson:lab-pid-tuning) gives you a hovering rocket and an inverted pendulum to practice on, first by feel and then by design.

:::recap
- PID: $C(s) = K_p + K_i/s + K_d s$. P acts as a spring (speed), D as a damper (damping and anticipation), and I as an accountant that removes steady-state error.
- On a double integrator $\mu_c/s^2$, PD gives $s^2 + \mu_c K_d s + \mu_c K_p$, so choose $K_p = \omega_n^2/\mu_c$ and $K_d = 2\zeta\omega_n/\mu_c$. P alone only oscillates.
- The gains scale with $1/\mu_c$, so as thrust or inertia change the poles move: the broom that changes its mass. Flight software schedules the gains to follow it.
- Integral action removes the offset a constant disturbance leaves, but must satisfy $K_i < \mu_c K_p K_d$. It winds up when the actuator saturates, and anti-windup prevents that.
- D amplifies noise in proportion to frequency: filter it or measure the rate directly. Applied to the measurement instead of the error, it gives no kick when the setpoint steps.
:::
