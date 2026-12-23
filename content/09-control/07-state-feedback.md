---
id: state-feedback
title: "State-Space Control: Controllability and Pole Placement"
summary: Feeding back the whole state to put the closed-loop poles where we choose, and the conditions under which the system lets us.
minutes: 100
prereqs:
  - stability-poles
  - nonlinear-linearization
exercises:
  - state-space
  - stability-poles
objectives:
  - Form the closed-loop matrix A − BK and find its characteristic polynomial
  - Place poles for a second-order system by matching coefficients
  - Test controllability with the controllability matrix, and say what can't be controlled when the test fails
  - Explain how an observer estimates states that aren't measured, and what its gains do
practice:
  - finish-the-valve
  - fast-costs-gimbal
  - heater-for-two-tanks
  - how-far-to-throttle
  - what-the-air-did
  - the-gap-that-stays
  - rate-gyro-only
terms:
  - state-feedback
  - controllability
  - pole-placement
  - observability
  - state-observer
  - full-state-feedback
notes: "Inverted pendulum (linearized) as the running example: unstable open loop, stabilized by u = −Kx. PD
  control is state feedback on [θ, θ̇]. Observer idea only (Kalman comes later). Model θ̈ = μ_α θ + μ_c δ with
  μ_α = 4, μ_c = 10 (same as lqr and the widget). Measurement matrix written H because C is the controller.
  Worked: ω_n = 3, ζ = 0.7 → K_θ = 1.3, K_ω = 0.42 s (widget default)."
---

Balance a broom upright on your fingertip and your hand can't keep still. The moment the broom leans, gravity pulls the top further over, and the more it leans the harder it's pulled, so your hand has to keep moving underneath to catch it. A rocket climbing through the lower atmosphere has the same problem. When its [[center-of-pressure|center of pressure]] lies ahead of its center of mass, any angle of attack makes an aerodynamic moment that turns the nose further from the direction of flight, and the engine, swinging on its gimbal, has to keep catching it. Linearized, as in [the rocket as a rigid body](lesson:rocket-6dof), the pitch obeys the [[pitch-plane-model|pitch-plane model]],

$$\ddot\theta = \mu_\alpha\,\theta + \mu_c\,\delta$$

with $\mu_\alpha = N_\alpha l_{cp}/I$ the aerodynamic instability and $\mu_c = F l_{cg}/I$ the leverage of the engine, both angular accelerations per radian, so both in $\text{s}^{-2}$. (I've taken the angle of attack to equal the pitch angle measured from the flight direction, which is fair over the second or two that matter here.) Center the gimbal, $\delta = 0$, and what's left, $\ddot\theta = \mu_\alpha\theta$, says that a tilt drives an angular acceleration in its own direction. It's the broom's equation exactly, with a gimbal where the hand was.

[PD control](lesson:pid-control) could hold it up, and with only two gains you could tune it by feel. But a real vehicle has more than two states. The actuator has dynamics of its own, propellant sloshes in the tanks, the airframe flexes, and guidance cares about position as well as attitude. "Add a little more derivative" tells you nothing about what to do with twelve coupled knobs. State space does. We'll feed back every state at once, each through its own gain, and choose the gains to put the closed-loop poles exactly where we want them. There's a catch, or really two: the one input we have must be able to reach every state, and we must be able to see every state we're feeding back.

## Feeding back the whole state

In [state space](lesson:state-space) the pitch dynamics become two first-order equations: the angle changes at the rate $\dot\theta$, and the rate changes according to the pitch model. With $\mathbf{x} = [\theta,\ \dot\theta]^\mathsf{T}$ and input $u = \delta$,

$$\dot{\mathbf{x}} = A\mathbf{x} + Bu, \qquad A = \begin{bmatrix} 0 & 1 \\ \mu_\alpha & 0 \end{bmatrix}, \quad B = \begin{bmatrix} 0 \\ \mu_c \end{bmatrix}$$

$B$ has a zero on top because the gimbal can't move the angle directly. It changes the rate, and the rate changes the angle.

Left alone, the system moves according to the eigenvalues of $A$, the roots of $\det(sI - A) = s\cdot s - (-1)(-\mu_\alpha) = s^2 - \mu_\alpha = 0$. They're $\pm\sqrt{\mu_\alpha}$, one stable and one unstable, and the unstable one wins. For $\mu_\alpha = 4\,\text{s}^{-2}$ it sits at $+2\,\text{s}^{-1}$, and once it dominates, an error doubles every $\ln 2/2 \approx 0.35\,\text{s}$, the [[time-to-double]].

[[state-feedback|State feedback]] makes the input a fixed linear combination of all the states, one gain for each:

$$u = -K\mathbf{x} = -K_\theta\,\theta - K_\omega\,\dot\theta$$

The minus sign is only a convention, so that positive gains push back against the error. Put this $u$ into the state equation and we get $\dot{\mathbf{x}} = A\mathbf{x} - BK\mathbf{x}$, and $\mathbf{x}$ factors out:

:::key[Closed loop under state feedback]
$$\dot{\mathbf{x}} = (A - BK)\,\mathbf{x}$$

The closed-loop poles are the eigenvalues of $A - BK$, so choosing $K$ means choosing the poles.
:::

:::think
Write out $A - BK$ for the pitch model and find its characteristic polynomial. Then set it beside the one that PD control gave in [PID control](lesson:pid-control). What's the same, and what's new?

```formula
lhs: \det\big(sI - (A - BK)\big)
answer: s^2 + muc * Kw * s + muc * Kt - mua
vars: [s, muc, mua, Kt, Kw]
symbols: {muc: \mu_c, mua: \mu_\alpha, Kt: K_\theta, Kw: K_\omega}
catch:
  - answer: s^2 + muc * Kw * s + muc * Kt + mua
    say: Check the sign of the air's term. Does the air help to hold the rocket upright?
  - answer: s^2 - muc * Kw * s - muc * Kt - mua
    say: That's the loop with the feedback pushing the wrong way, A + BK. The minus sign is in the control law.
  - answer: s^2 + muc * Kt * s + muc * Kw - mua
    say: The two gains have changed places. Which one multiplies the rate?
```

---

$B$ is a column and $K$ a row, so their product is a $2 \times 2$ matrix, and only its bottom row, the one the gimbal acts on, has anything in it:

$$BK = \begin{bmatrix} 0 \\ \mu_c \end{bmatrix}\begin{bmatrix} K_\theta & K_\omega \end{bmatrix} = \begin{bmatrix} 0 & 0 \\ \mu_c K_\theta & \mu_c K_\omega \end{bmatrix}$$

Subtract that from $A$:

$$A - BK = \begin{bmatrix} 0 & 1 \\ \mu_\alpha - \mu_c K_\theta & -\mu_c K_\omega \end{bmatrix}$$

Then form $sI$ minus the result:

$$sI - A + BK = \begin{bmatrix} s & -1 \\ \mu_c K_\theta - \mu_\alpha & s + \mu_c K_\omega \end{bmatrix}$$

The determinant is the diagonal product, $s(s + \mu_c K_\omega)$, minus the off-diagonal one, $(-1)(\mu_c K_\theta - \mu_\alpha)$:

$$\det(sI - A + BK) = s^2 + \mu_c K_\omega\,s + (\mu_c K_\theta - \mu_\alpha)$$

PD control of the rocket in vacuum gave the characteristic equation $s^2 + \mu_c K_d\,s + \mu_c K_p = 0$. It's the same polynomial, with $K_\theta$ in the place of $K_p$, $K_\omega$ in the place of $K_d$, and one new term, $-\mu_\alpha$, from the air. So for two states, state feedback *is* PD control, acting on the measured angle and rate. What's different is that the recipe, form $A - BK$ and find its eigenvalues, works unchanged for any number of states.
:::

The same polynomial falls out without any matrices, and this way you can see where each term comes from. Put $\delta = -K_\theta\theta - K_\omega\dot\theta$ into $\ddot\theta = \mu_\alpha\theta + \mu_c\delta$ and move everything to one side:

$$\ddot\theta + \mu_c K_\omega\,\dot\theta + (\mu_c K_\theta - \mu_\alpha)\,\theta = 0$$

Try $\theta = e^{st}$, divide out the exponential, and it's $s^2 + \mu_c K_\omega s + (\mu_c K_\theta - \mu_\alpha) = 0$ again. This is a mass on a spring with a damper. The rate gain supplies the damping, the angle gain supplies the spring, and the air takes part of the spring away. The figure draws the loop: two integrators inside the vehicle turn the angular acceleration into rate and then angle, and the controller taps both and feeds each back through its own gain.

::figure[State feedback on the pitch. The vehicle turns the gimbal angle into angular acceleration, which integrates into rate and then angle; the controller measures both states and feeds each back through its own gain.]{src="figures/state-feedback-loop.svg" alt="Block diagram of state feedback on the rocket's pitch. Inside a dashed outline labeled the vehicle, the gimbal angle passes through a gain, the engine's leverage, into a summing junction, whose output, the angular acceleration, passes through two integrators in turn to give the pitch rate and then the pitch angle. An inner path from the pitch angle returns to the junction through a gain of its own, the aerodynamic instability. Inside a second dashed outline labeled the controller, the pitch rate passes through the rate gain and the pitch angle through the angle gain; both are subtracted at a second junction to form the gimbal command. The text beside it says that the gimbal angle is minus the angle gain times the pitch angle, minus the rate gain times the pitch rate: every state measured, one gain for each."}

Look at that constant term, $\mu_c K_\theta - \mu_\alpha$. The angle gain has to *cancel* the aerodynamic instability before any of it is left over to act as a spring. Suppose it falls short, $K_\theta < \mu_\alpha/\mu_c$, so that the constant term is negative. For any quadratic $s^2 + a_1 s + a_0$, multiplying out $(s - s_1)(s - s_2)$ shows that $a_0 = s_1 s_2$, the product of the roots. A complex pair has a positive product, $|s_1|^2$, so a negative $a_0$ means two real roots of opposite sign, and the positive one stays in the right half-plane however much damping $K_\omega$ adds.

In vacuum any positive gains were stable on paper, and the danger, once [delay](lesson:frequency-domain) came in, was too much gain. An unstable plant puts a floor under the gain as well.

Feeding back every state like this is called [[full-state-feedback]]. It assumes that every state is measured, and we'll come back to that in the last section.

```problem
id: closed-loop-wn
level: 1
quick: true
params:
  mua: {range: [1, 6], step: 0.5}
  muc: {choice: [8, 10, 12]}
  Kt: {range: [0.8, 3], step: 0.1}
  Kw: {range: [0.2, 0.8], step: 0.05}
derived:
  c0: muc * Kt - mua
  wn: sqrt(c0)
  used: mua / muc
require: c0 > 1
prompts:
  - |
    A rocket's pitch obeys $\ddot\theta = \mu_\alpha\theta + \mu_c\delta$ with $\mu_\alpha = {{mua}}\,\text{s}^{-2}$ and $\mu_c = {{muc}}\,\text{s}^{-2}$, and its controller feeds back both states, $\delta = -{{Kt}}\,\theta - {{Kw}}\,\dot\theta$. What is the closed-loop natural frequency?
  - |
    The pitch model $\ddot\theta = {{mua}}\,\theta + {{muc}}\,\delta$ is closed with $\delta = -K_\theta\theta - K_\omega\dot\theta$, where $K_\theta = {{Kt}}$ and $K_\omega = {{Kw}}\,\text{s}$. That gives a pair of closed-loop poles. Find their natural frequency $\omega_n$.
answer: wn
unit: rad/s
hint: The closed-loop characteristic polynomial is $s^2 + \mu_c K_\omega s + (\mu_c K_\theta - \mu_\alpha)$. Which of its terms plays the part of $\omega_n^2$?
solution: |
  Set the closed-loop polynomial $s^2 + \mu_c K_\omega s + (\mu_c K_\theta - \mu_\alpha)$ beside the standard form $s^2 + 2\zeta\omega_n s + \omega_n^2$, and the constant term is $\omega_n^2$:

  $$\omega_n^2 = {{muc}} \times {{Kt}} - {{mua}} = {{c0:3}} \quad\Longrightarrow\quad \omega_n = {{wn:3}}\,\text{rad/s}$$

  The rate gain doesn't come into it, because it only sets the damping. And part of the angle gain, $\mu_\alpha/\mu_c = {{used:3}}$, went into canceling the instability before any of it stiffened the loop.
```

```problem
id: what-the-air-did
level: 3
params:
  muc0: {range: [8, 11], step: 0.5}
  Kt: {range: [1, 1.4], step: 0.05}
  Kw: {range: [0.1, 0.15], step: 0.01}
  mua0: {range: [2.5, 6], step: 0.5}
  th1: {range: [2.5, 4], step: 0.5}
derived:
  sg0: muc0 * Kw / 2
  wn20: muc0 * Kt - mua0
  wd0: sqrt(wn20 - sg0^2)
  P: round(2 * pi / wd0, 2)
  th2: round(th1 * exp(-sg0 * 2 * pi / wd0), 2)
  lnr: ln(th1 / th2)
  sg: round(lnr / P, 4)
  muc: round(2 * sg / Kw, 3)
  wd: round(2 * pi / P, 3)
  wn2: round(wd^2 + sg^2, 3)
  grip: muc * Kt
  mua: grip - wn2
require: [wn20 > 4, th2 > 0.4, mua > 2, sg^2 > 0.065 * mua]
prompt: |
  A small rocket without fins flew with its gains turned well down, $\delta = -K_\theta\theta - K_\omega\dot\theta$ with $K_\theta = {{Kt}}$ and $K_\omega = {{Kw}}\,\text{s}$. Near its highest speed a gust hit it, and once the gust had passed, the pitch record showed the nose swinging and settling. One peak was ${{th1:.2f}}°$ from the flight direction. The next peak on the same side came ${{P:.2f}}\,\text{s}$ later and was ${{th2:.2f}}°$.

  The thrust wasn't measured, and nobody trusts the wind-tunnel figure for how strongly the air turned the rocket over. The aerodynamics group asks you for $\mu_\alpha$, from the flight.
answer: mua
unit: 1/s²
tolerance: 0.06
hints:
  - The record gives a period and a rate of decay. The closed-loop polynomial has two coefficients, and you know both gains.
  - The swing dies away as $e^{-\sigma t}$, and for $s^2 + a_1 s + a_0$ the decay rate is $\sigma = a_1/2$. The rate term will give you $\mu_c$.
  - The natural frequency isn't the frequency of the swing. $\omega_n^2 = \omega_d^2 + \sigma^2$, from [the stability lesson](lesson:stability-poles).
solution: |
  What we know is how the closed loop moved, and what we want is a number inside it, so start from its polynomial, $s^2 + \mu_c K_\omega\,s + (\mu_c K_\theta - \mu_\alpha)$. The gains are known. The record has to supply $\mu_c$ as well as $\mu_\alpha$, and there are two things in it to use.

  Take the decay first. In one period the swing shrank from ${{th1:.2f}}°$ to ${{th2:.2f}}°$, so $e^{-\sigma P} = {{th2:.2f}}/{{th1:.2f}}$ and

  $$\sigma = \frac{\ln({{th1:.2f}}/{{th2:.2f}})}{ {{P:.2f}} } \approx {{sg:.4f}}\,\text{s}^{-1}$$

  The real part of the poles is half the coefficient of $s$, so $\mu_c K_\omega = 2\sigma$, and the engine's leverage in flight was

  $$\mu_c = \frac{2 \times {{sg:.4f}} }{ {{Kw}} } \approx {{muc:.3f}}\,\text{s}^{-2}$$

  Now the period. The swing runs at $\omega_d = 2\pi/{{P:.2f}} \approx {{wd:.3f}}\,\text{rad/s}$, and [the poles' distance from the origin](lesson:stability-poles) gives

  $$\omega_n^2 = \omega_d^2 + \sigma^2 = {{wd:.3f}}^2 + {{sg:.4f}}^2 \approx {{wn2:.3f}}\,\text{s}^{-2}$$

  That's the constant term, what's left of the spring after the air has taken its part. So

  $$\mu_\alpha = \mu_c K_\theta - \omega_n^2 = {{muc:.3f}} \times {{Kt}} - {{wn2:.3f}} \approx {{mua:3}}\,\text{s}^{-2}$$

  It's a difference of two larger numbers, so a small error in reading the record makes a bigger one here. I'd do the same with several swings before arguing with the wind tunnel.
```

## Pole placement

Now turn it around. Decide where the poles should go, write out the polynomial they make, and match its coefficients against ours. That's [[pole-placement]].

Two poles with natural frequency $\omega_n$ and [[damping-ratio|damping ratio]] $\zeta$ are the roots of $s^2 + 2\zeta\omega_n s + \omega_n^2$. Set our closed-loop polynomial, $s^2 + \mu_c K_\omega s + (\mu_c K_\theta - \mu_\alpha)$, equal to it. Equal polynomials have equal coefficients, so the $s$ terms give one equation and the constants another, each with just one gain in it.

:::think
Which angle gain puts the poles at the natural frequency we want? Before you write it down, guess how it'll differ from the vacuum design's $K_p = \omega_n^2/\mu_c$.

```formula
lhs: K_\theta
answer: (wn^2 + mua) / muc
vars: [wn, mua, muc]
symbols: {wn: \omega_n, mua: \mu_\alpha, muc: \mu_c}
catch:
  - answer: wn^2 / muc
    say: That's the gain for a vacuum. Here part of it gets used up before there's any spring.
  - answer: (wn^2 - mua) / muc
    say: This one asks for less gain in air than in a vacuum. Which way does the air push?
  - answer: wn^2 + mua
    say: That's the angular acceleration you need per radian of tilt. How much gimbal does it take?
```

---

It has to be larger, because the air is pushing the rocket over and the engine must beat that first. The constant terms say $\mu_c K_\theta - \mu_\alpha = \omega_n^2$. Move $\mu_\alpha$ across and divide by $\mu_c$, and that's the gain. The $s$ terms give the other one, $\mu_c K_\omega = 2\zeta\omega_n$, with nothing of the air in it.
:::

:::key[Pole placement for the inverted pendulum]
$$K_\theta = \frac{\omega_n^2 + \mu_\alpha}{\mu_c}, \qquad K_\omega = \frac{2\zeta\omega_n}{\mu_c}$$
:::

The vacuum design of [PID control](lesson:pid-control), for the double integrator, was $K_p = \omega_n^2/\mu_c$ and $K_d = 2\zeta\omega_n/\mu_c$. So the rate gain hasn't changed at all. Only the angle gain has, and what it picked up is an extra $\mu_\alpha/\mu_c$, exactly the part needed to cancel the instability; with $\mu_\alpha = 0$ we're back to the vacuum design. The units agree: $\omega_n^2$ and $\mu_\alpha$ are both in $\text{s}^{-2}$, and dividing by $\mu_c$, also in $\text{s}^{-2}$, leaves $K_\theta$ as radians of gimbal per radian of pitch.

:::example[Balancing the test rocket through the air]
Take the test rocket, the small single-engine vehicle that takes off and lands vertically and serves as the example of the control lessons, in a fast dash through the lower atmosphere, with $\mu_\alpha = 4\,\text{s}^{-2}$ and $\mu_c = 10\,\text{s}^{-2}$. Place the closed-loop poles at $\omega_n = 3\,\text{rad/s}$, $\zeta = 0.7$. Then find the largest initial tilt, from rest, that the $\pm 8°$ gimbal can recover.

---

Let's guess first. The rate gain doesn't know about the air, so it should match the vacuum design's 0.42 s, and the angle gain should be the vacuum 0.9 plus $\mu_\alpha/\mu_c = 0.4$. From the box,

$$K_\theta = \frac{3^2 + 4}{10} = 1.3, \qquad K_\omega = \frac{2 \times 0.7 \times 3}{10} = 0.42\,\text{s}$$

just as expected.

To check, $A - BK = \begin{bmatrix} 0 & 1 \\ 4 - 13 & -4.2 \end{bmatrix}$, with characteristic polynomial $s^2 + 4.2s + 9$. Its roots are $-2.1 \pm \sqrt{2.1^2 - 9} = -2.1 \pm 2.14j$, so $\omega_n = \sqrt 9 = 3$ and $\zeta = 2.1/3 = 0.7$, as specified.

Linear theory says that any tilt can be recovered, because nothing in it stops $\delta$ from growing as large as the control law asks. The real gimbal stops at $8°$. Start at rest with tilt $\theta_0$ and the gimbal hard over:

$$\ddot\theta = \mu_\alpha\theta_0 - \mu_c\delta_{\max}$$

If this is positive, the rocket accelerates *away* even at full correction, and the further it tips the harder the air pushes. Recovery needs it to be negative:

$$\theta_0 < \frac{\mu_c\,\delta_{\max}}{\mu_\alpha} = \frac{10 \times 8°}{4} = 20°$$

($\theta_0$ and $\delta_{\max}$ are in the same units, so degrees are fine.) Beyond this point of no return no choice of poles helps. Well inside it, aggressive poles still drive the gimbal into its stop, and then the linear design no longer describes what happens.
:::

::widget{name="pole-placement-pendulum"}

The figure starts from the design of the example. Drag the poles to the left and watch the peak gimbal angle climb: fast poles are paid for in actuator deflection. Then raise $\mu_\alpha$ to its maximum of 9 (a broom's is about 12) and watch the point of no return come down toward the initial tilt.

For larger systems the idea is the same: $n$ states, $n$ gains, $n$ poles to place. Matching coefficients by hand gets tedious, so engineers use a formula (Ackermann's) or, more often, software. The harder question is *where* to put a dozen poles when every fast one costs actuator deflection, and that's the problem [LQR](lesson:lqr) takes on.

```problem
id: place-k-theta
level: 2
params:
  mua: {range: [1, 9], step: 0.5}
  muc: {choice: [6, 8, 10]}
  sg: {range: [1.5, 4], step: 0.25}
  wd: {range: [0.5, 4], step: 0.25}
derived:
  wn2: sg^2 + wd^2
  Kt: (wn2 + mua) / muc
  Kw: 2 * sg / muc
  twosg: 2 * sg
prompt: |
  A vehicle's pitch obeys $\ddot\theta = {{mua}}\,\theta + {{muc}}\,\delta$, and we want to put its closed-loop poles at $s = -{{sg}} \pm {{wd}}j$ using the state feedback $\delta = -K_\theta\theta - K_\omega\dot\theta$. What angle gain $K_\theta$ does that take?
answer: Kt
hints:
  - The polynomial with those roots is $(s + {{sg}})^2 + {{wd}}^2 = s^2 + 2({{sg}})s + ({{sg}}^2 + {{wd}}^2)$.
  - Match its constant term to $\mu_c K_\theta - \mu_\alpha$.
solution: |
  Poles at $-{{sg}} \pm {{wd}}j$ are the roots of $(s + {{sg}})^2 + {{wd}}^2$, which multiplies out to $s^2 + {{twosg}}\,s + {{wn2}}$. So $\omega_n^2 = {{sg}}^2 + {{wd}}^2 = {{wn2}}$, the square of the poles' distance from the origin.

  The closed loop's constant term is $\mu_c K_\theta - \mu_\alpha$. Set it equal and solve for the gain:

  $$\mu_c K_\theta - \mu_\alpha = \omega_n^2 \;\Longrightarrow\; K_\theta = \frac{ {{wn2}} + {{mua}} }{ {{muc}} } = {{Kt:3}}$$

  The $s$ terms give the other gain the same way, $K_\omega = 2 \times {{sg}}/{{muc}} = {{Kw:3}}\,\text{s}$.
```

```problem
id: k-theta-symbolic
type: expression
level: 1
vars: {wn: [0.5, 8], mua: [0, 10], muc: [2, 20]}
symbols: {wn: \omega_n, mua: \mu_\alpha, muc: \mu_c}
lhs: K_\theta
catch:
  - {answer: wn^2 / muc, say: "That's the gain for a vacuum. The air has to be canceled as well."}
  - {answer: (wn^2 - mua) / muc, say: "Check the sign of the air's term in the closed-loop polynomial."}
prompt: |
  The pitch model $\ddot\theta = \mu_\alpha\theta + \mu_c\delta$ is closed with $\delta = -K_\theta\theta - K_\omega\dot\theta$. Write the angle gain $K_\theta$ that gives a closed-loop natural frequency $\omega_n$, in terms of $\omega_n$, $\mu_\alpha$ and $\mu_c$.
answer: (wn^2 + mua) / muc
answerTex: \frac{\omega_n^2 + \mu_\alpha}{\mu_c}
solution: |
  The constant term of the closed-loop polynomial is $\mu_c K_\theta - \mu_\alpha$, and it has to equal $\omega_n^2$. Add $\mu_\alpha$ to both sides and divide by $\mu_c$:

  $$K_\theta = \frac{\omega_n^2 + \mu_\alpha}{\mu_c}$$
```

```problem
id: point-of-no-return
level: 3
params:
  f: {range: [40, 100], step: 10}
  mua: {range: [2, 8], step: 0.5}
  dmax: {choice: [6, 8, 10]}
derived:
  muc: 10 * f / 100
  th: muc * dmax / mua
prompt: |
  A rocket much like the test rocket has $\mu_c = 10\,\text{s}^{-2}$ at full thrust. It's flying at ${{f}}\%$ throttle (with the same moment of inertia) through air that gives $\mu_\alpha = {{mua}}\,\text{s}^{-2}$, and its gimbal is limited to $\pm{{dmax}}^\circ$. A gust leaves it at rest with a tilt $\theta_0$. Above what tilt, in degrees, can no controller bring it back?
answer: th
unit: °
hints:
  - $\mu_c = F l_{cg}/I$ is proportional to thrust.
  - With the gimbal hard over, $\ddot\theta = \mu_\alpha\theta_0 - \mu_c\delta_{\max}$. Recovery needs this to be negative.
solution: |
  First the engine's leverage. Only the thrust has changed, and $\mu_c = F l_{cg}/I$ goes with it, so at ${{f}}\%$ throttle $\mu_c = 10 \times {{f}}/100 = {{muc}}\,\text{s}^{-2}$.

  With the gimbal at its limit, pushing against the tilt, the angular acceleration is $\mu_\alpha\theta_0 - \mu_c\delta_{\max}$. It turns the rocket back only if it's negative, which needs

  $$\theta_0 < \frac{\mu_c\,\delta_{\max}}{\mu_\alpha} = \frac{ {{muc}} \times {{dmax}} }{ {{mua}} } = {{th:3}}^\circ$$

  Throttling down shrinks this boundary in proportion. The boundary is the vehicle's control authority, and we'll meet it again in [thrust vector control](lesson:tvc-control).
```

```problem
id: finish-the-valve
level: 1
params:
  wv: {range: [8, 15], step: 1}
  zv: {choice: [0.2, 0.3, 0.4]}
  b: {range: [60, 200], step: 20}
  wn: {range: [25, 40], step: 5}
  zeta: {choice: [0.7, 0.8]}
derived:
  a0: wv^2
  a1: round(2 * zv * wv, 1)
  want: 2 * zeta * wn
  K1: (wn^2 - a0) / b
  K2: (want - a1) / b
prompt: |
  This one is half done, and you finish it.

  The throttle valve of an engine is turned by an electric motor against a return spring. With $\theta$ its angle away from where we want it and $u$ the motor voltage, tests gave

  $$\ddot\theta = -{{a0}}\,\theta - {{a1}}\,\dot\theta + {{b}}\,u$$

  in radians, seconds and volts. On its own it's slow, and it rings. We want $\omega_n = {{wn}}\,\text{rad/s}$ and $\zeta = {{zeta}}$.

  **First,** the state equation, with $\mathbf{x} = [\theta,\ \dot\theta]^\mathsf{T}$:

  $$A = \begin{bmatrix} 0 & 1 \\ -{{a0}} & -{{a1}} \end{bmatrix}, \qquad B = \begin{bmatrix} 0 \\ {{b}} \end{bmatrix}$$

  **Second,** close the loop with $u = -K_1\theta - K_2\dot\theta$:

  $$A - BK = \begin{bmatrix} 0 & 1 \\ -{{a0}} - {{b}}K_1 & -{{a1}} - {{b}}K_2 \end{bmatrix}$$

  **Third,** find its characteristic polynomial, match it with the one you want, and give the rate gain $K_2$ (in volts per radian per second).
answer: K2
unit: V·s
tolerance: 0.03
hints:
  - The polynomial is $\det(sI - A + BK)$. For a matrix with a top row of $[0\ \ 1]$ the bottom row, with its signs changed, gives the coefficients.
  - The valve already has some damping of its own. The gain only has to supply the rest.
solution: |
  The determinant of $sI - A + BK$ is

  $$s^2 + ({{a1}} + {{b}}K_2)\,s + ({{a0}} + {{b}}K_1)$$

  and we want $s^2 + 2\zeta\omega_n s + \omega_n^2$, whose middle coefficient is $2 \times {{zeta}} \times {{wn}} = {{want}}$. Match the terms in $s$:

  $${{a1}} + {{b}}K_2 = {{want}} \quad\Longrightarrow\quad K_2 = \frac{ {{want}} - {{a1}} }{ {{b}} } \approx {{K2:3}}$$

  The constant terms give the other gain the same way, $K_1 = ({{wn}}^2 - {{a0}})/{{b}} \approx {{K1:3}}$ volts per radian. Here the plant's own spring and friction are on our side, so both are subtracted. The rocket's $\mu_\alpha$ was a spring pushing the wrong way, and it had to be added.
```

```problem
id: fast-costs-gimbal
level: 2
params:
  muc: {range: [7, 10], step: 0.5}
  mua: {range: [2, 5], step: 0.5}
  dmax: {choice: [6, 7, 8]}
  th0: {range: [2, 5], step: 0.5}
  zeta: {choice: [0.7, 0.8]}
  ts: {range: [1, 2], step: 0.1}
derived:
  acc: muc * dmax / th0
  wn2: acc - mua
  wn: sqrt(wn2)
  wr: 4 / (zeta * ts)
  wr2: wr^2
  thm: muc * dmax / (wr2 + mua)
  lost: muc * dmax / mua
prompt: |
  A rocket's pitch obeys $\ddot\theta = \mu_\alpha\theta + \mu_c\delta$, and it's held by the state feedback $\delta = -K_\theta\theta - K_\omega\dot\theta$. A gust has left it at rest, tilted by $\theta_0$. From there the controller asks for the most gimbal at the very first instant, and the gimbal has stops at $\pm\delta_{\max}$. If it hits them, the poles you placed no longer describe what happens.
steps:
  - ask: |
      You'd like the loop as fast as possible. Find the highest natural frequency you can place without the gimbal reaching its stop.
    lhs: \omega_n
    answer: sqrt(muc * dmax / th0 - mua)
    vars: {muc: [8, 12], dmax: [0.1, 0.2], th0: [0.03, 0.1], mua: [1, 5]}
    symbols: {muc: \mu_c, dmax: "\\delta_{\\max}", th0: \theta_0, mua: \mu_\alpha}
    catch:
      - {answer: sqrt(muc * dmax / th0), say: "That would do in a vacuum. Part of the angle gain is spent on the air."}
      - {answer: sqrt(muc * dmax / th0 + mua), say: "Check the sign. Does the air leave you more gimbal for the spring, or less?"}
      - {answer: muc * dmax / th0 - mua, say: "That's the square of it."}
    hints:
      - At the first instant the rate is zero. What does the control law ask for?
      - Put in $K_\theta = (\omega_n^2 + \mu_\alpha)/\mu_c$, and solve for $\omega_n$.
    solution: |
      At the first instant $\dot\theta = 0$, so the command is $K_\theta\theta_0$ in size, and it has to stay within $\delta_{\max}$. Put in the gain that places the poles:

      $$\frac{\omega_n^2 + \mu_\alpha}{\mu_c}\,\theta_0 \le \delta_{\max} \quad\Longrightarrow\quad \omega_n \le \sqrt{\frac{\mu_c\,\delta_{\max}}{\theta_0} - \mu_\alpha}$$

      Let the tilt grow until the square root is zero and you're at $\theta_0 = \mu_c\delta_{\max}/\mu_\alpha$, the point of no return.
  - ask: |
      Try it with $\mu_c = {{muc}}\,\text{s}^{-2}$, $\mu_\alpha = {{mua}}\,\text{s}^{-2}$, a gimbal that stops at $\pm{{dmax}}°$ and a tilt of ${{th0}}°$. How high can $\omega_n$ go?
    answer: wn
    unit: rad/s
    solution: |
      Both angles are in degrees, so their ratio is fine as it is:

      $$\omega_n = \sqrt{\frac{ {{muc}} \times {{dmax}} }{ {{th0}} } - {{mua}} } = \sqrt{ {{wn2:4}} } \approx {{wn:3}}\,\text{rad/s}$$
  - ask: |
      The guidance group wants a promise: after a gust, the rocket is back within 2% of upright in ${{ts}}\,\text{s}$. You'll use $\zeta = {{zeta}}$. Up to what tilt, in degrees, can you promise that without touching the gimbal's stops?
    answer: thm
    unit: °
    tolerance: 0.03
    hints:
      - The 2% settling time is about $4/(\zeta\omega_n)$, from [the stability lesson](lesson:stability-poles).
      - Now $\omega_n$ is fixed by the promise, and the tilt is the unknown.
    solution: |
      This turns the question around. The promise fixes the poles: [settling to 2%](lesson:stability-poles) in ${{ts}}\,\text{s}$ takes

      $$\omega_n = \frac{4}{\zeta\,t_s} = \frac{4}{ {{zeta}} \times {{ts}} } \approx {{wr:4}}\,\text{rad/s}$$

      and the stops then fix the tilt. Solve the same condition for $\theta_0$:

      $$\theta_0 \le \frac{\mu_c\,\delta_{\max}}{\omega_n^2 + \mu_\alpha} = \frac{ {{muc}} \times {{dmax}}° }{ {{wr:4}}^2 + {{mua}} } \approx {{thm:3}}°$$

      The rocket isn't lost until ${{lost:3}}°$, so between the two it can still be brought back, only more slowly than we promised.
```

```problem
id: how-far-to-throttle
level: 3
cases:
  - {c: 1}
  - {c: 2}
params:
  mua: {range: [3, 6], step: 0.5}
  Kt: {range: [1.2, 1.5], step: 0.1}
  Kw: {choice: [0.4, 0.42, 0.45]}
  wmin: {range: [1.4, 2.4], step: 0.2}
  thg: {range: [6, 15], step: 1}
  dmax: {choice: [7, 8]}
derived:
  m1: (wmin^2 + mua) / Kt
  m2: mua * thg / dmax
  mneed: max(m1, m2)
  f1: 10 * m1
  f2: 10 * m2
  ans: max(f1, f2)
require: ["ans < 95", "min(f1, f2) > 35", "abs(f1 - f2) > 5", "if(c == 1, f1 > f2, f2 > f1)", "ans > 42"]
prompt: |
  Many rockets throttle down while the air load on them is greatest. You're asked how far this one may go. In that part of the flight the air gives $\mu_\alpha = {{mua}}\,\text{s}^{-2}$. The engine's leverage is $\mu_c = 10\,\text{s}^{-2}$ at full thrust and goes in proportion to the thrust. The gimbal stops at $\pm{{dmax}}°$. The gains are fixed, $K_\theta = {{Kt}}$ and $K_\omega = {{Kw}}\,\text{s}$.

  There are two requirements. The natural frequency of the pitch loop mustn't fall below ${{wmin}}\,\text{rad/s}$, or the rocket can't follow its guidance. And a gust can leave the rocket at rest with a tilt of ${{thg}}°$ from its direction of flight, and the engine has to be able to turn it back from there.

  What's the lowest throttle setting that meets both, in percent of full thrust?
answer: ans
unit: "%"
hints:
  - Each requirement sets a smallest $\mu_c$ of its own.
  - For the gust, forget the gains. Put the gimbal hard over and ask which way the rocket turns.
solution: |
  Throttling down lowers $\mu_c$, and each requirement needs a certain $\mu_c$, so find both and see which one bites first.

  For the pitch loop, $\omega_n^2 = \mu_c K_\theta - \mu_\alpha$ has to be at least ${{wmin}}^2$:

  $$\mu_c \ge \frac{ {{wmin}}^2 + {{mua}} }{ {{Kt}} } \approx {{m1:3}}\,\text{s}^{-2}$$

  For the gust, the gains don't matter. With the gimbal hard over the rocket turns back only if $\mu_c\delta_{\max}$ is more than $\mu_\alpha\theta_0$:

  $$\mu_c > \frac{ {{mua}} \times {{thg}}° }{ {{dmax}}° } \approx {{m2:3}}\,\text{s}^{-2}$$

  The larger of the two decides, ${{mneed:3}}\,\text{s}^{-2}$. Full thrust gives 10, so the throttle can go down to about ${{ans:3}}\,\%$.

  If the pitch loop is what stops you, a larger $K_\theta$ at low thrust would help, and that's a change in software. If it's the gust, no gain will help, and you need more gimbal travel or less air load. I'd want to know which of the two it was before the meeting.
```

## Controllability: can the input reach every state?

Pole placement promised poles wherever we like. For the pitch model it delivered, because each gain landed in a coefficient of its own, but nothing guarantees that in general. The promise needs one condition: the input must be able to drive the state anywhere, directly or through the dynamics. That condition is called [[controllability]].

:::think
Balance two identical brooms, one at each end of a tray held in one hand. The single input is the motion of the tray, and each broom obeys $\ddot\theta_i = a^2\theta_i + b\,u$ with the same $a$ and $b$. Can the pair be controlled? Look at the difference $\theta_1 - \theta_2$.

---

Subtract the second equation from the first. The two $b\,u$ terms are identical, so they cancel:

$$\frac{d^2}{dt^2}(\theta_1 - \theta_2) = a^2(\theta_1 - \theta_2)$$

The input has disappeared. The difference grows as $e^{at}$ whatever the hand does, so if the brooms start out leaning by different amounts, one of them falls. The system is uncontrollable.

If the brooms have different lengths, so that $a_1 \ne a_2$, the input affects the two differently, and the pair becomes controllable. Balancing them is hard, but possible.
:::

Add the two equations instead and the input comes in twice, so the hand can steer the average lean as it likes. The difference is another matter. It behaves like a single broom with no hand at all, with poles at $\pm a$ that no gain will move. With brooms of different lengths, as on the right of the figure, the same push affects each at a different rate, and the difference comes within reach.

::figure[Two brooms on one tray. When they are identical, the tray pushes both alike and cannot touch the difference between their leans; when their lengths differ, the same push affects each differently and both can be held up.]{src="figures/state-feedback-two-brooms.svg" alt="Left: two identical brooms stand on the ends of a tray held in one hand, leaning by different angles. Moving the tray pushes both alike, so it cannot change the difference between their leans, which grows on its own: the pair is uncontrollable. Right: a short broom and a long broom on the same tray. Because they fall at different rates, the same motion of the tray affects them differently, and both can be held up: the pair is controllable."}

With two brooms we could spot the trouble by eye. With twenty states we need a test, and we can find one by following a push from the input through the dynamics. Start from rest, $\mathbf{x} = 0$, and hold the input at a constant $u$ for a moment. At the first instant $\dot{\mathbf{x}} = Bu$, since $\mathbf{x}$ is still zero. Differentiate the state equation, and with $u$ constant the $Bu$ term drops out, leaving $\ddot{\mathbf{x}} = A\dot{\mathbf{x}}$, which starts at $ABu$. Once more and the third derivative starts at $A^2Bu$. So the Taylor series of the motion is

$$\mathbf{x}(t) \approx Bu\,t + ABu\,\frac{t^2}{2} + A^2Bu\,\frac{t^3}{6} + \cdots$$

The input pushes the state along $B$ at once, a moment later the dynamics have carried that push along $AB$, then along $A^2B$, and so on. For the pitch model, $B$ points along the rate (the gimbal changes $\dot\theta$ first), and $AB$ along the angle (the rate then changes $\theta$). If these directions together span the whole state space, the input can reach every state. Directions beyond $A^{n-1}B$ add nothing new, because a theorem of linear algebra (Cayley–Hamilton) writes $A^n$ as a combination of lower powers of $A$.

:::key[Controllability test]
A system with $n$ states is controllable if and only if the controllability matrix

$$\mathcal{C} = \begin{bmatrix} B & AB & A^2B & \cdots & A^{n-1}B \end{bmatrix}$$

has full rank $n$. For one input this means $\det\mathcal{C} \neq 0$. A system is controllable exactly when its poles can be placed anywhere (a theorem we state without proof; for two states it can be checked by matching coefficients as above).
:::

For the pitch model, multiplying the rows of $A$ into $B$ gives $AB = \begin{bmatrix} \mu_c \\ 0 \end{bmatrix}$, so $\mathcal{C} = \begin{bmatrix} 0 & \mu_c \\ \mu_c & 0 \end{bmatrix}$ with determinant $-\mu_c^2$. The system is controllable whenever the engine has any leverage at all. If the thrust drops to zero, $\mu_c = 0$, and no gain can help, which we knew, but it's good to see the test agree.

```problem
id: controllability-det
level: 2
params:
  q: {int: [-4, 4]}
  r: {int: [-3, 1]}
  b1: {int: [0, 3]}
  b2: {int: [1, 3]}
derived:
  ab2: q * b1 + r * b2
  detc: b1 * ab2 - b2 * b2
prompt: |
  A two-state system has
  $$A = \begin{bmatrix} 0 & 1 \\ {{q}} & {{r}} \end{bmatrix}, \qquad B = \begin{bmatrix} {{b1}} \\ {{b2}} \end{bmatrix}$$
  Find the determinant of its controllability matrix $[\,B \;\; AB\,]$. (If it's zero, the system is uncontrollable.)
answer: detc
abs: 0.01
hints:
  - Write $A = \begin{bmatrix} 0 & 1 \\ q & r \end{bmatrix}$ and $B = \begin{bmatrix} b_1 \\ b_2 \end{bmatrix}$. Then $AB = \begin{bmatrix} b_2 \\ q\,b_1 + r\,b_2 \end{bmatrix}$.
solution: |
  Each row of $A$ times $B$ gives one entry of $AB$:

  $$AB = \begin{bmatrix} 0 \cdot {{b1}} + 1 \cdot {{b2}} \\ {{q}} \cdot {{b1}} + ({{r}}) \cdot {{b2}} \end{bmatrix} = \begin{bmatrix} {{b2}} \\ {{ab2}} \end{bmatrix}$$

  Put $B$ and $AB$ side by side and take the determinant, the diagonal product minus the off-diagonal one:

  $$\det\begin{bmatrix} {{b1}} & {{b2}} \\ {{b2}} & {{ab2}} \end{bmatrix} = {{b1}} \times ({{ab2}}) - {{b2}}^2 = {{detc}}$$
```

```problem
id: heater-for-two-tanks
level: 3
params:
  M1: {range: [60, 120], step: 5}
  M2: {range: [40, 100], step: 5}
  f0: {choice: [30, 35, 40, 45]}
derived:
  tot: M1 + M2
  bad: 100 * M1 / tot
  g0: 100 - f0
  Mx: M2 * f0 / g0
require: [abs(bad - 50) > 3, abs(bad - f0) > 5, Mx < M1 - 10]
prompt: |
  A spacecraft carries its hydrazine in two tanks, side by side. To keep it from freezing there's a single heater, one long wire on one switch, with part of the wire wound around tank 1 and the rest around tank 2. The tanks are well wrapped, and a little heat leaks from the warmer one to the cooler one. With $u$ the heater's power,

  $$\dot T_1 = -k_1(T_1 - T_2) + b_1 u, \qquad \dot T_2 = -k_2(T_2 - T_1) + b_2 u$$

  You'd like the flight computer to be able to steer both temperatures.
steps:
  - ask: |
      Take $[T_1,\ T_2]^\mathsf{T}$ as the state and find the determinant of the controllability matrix $[\,B \;\; AB\,]$.
    lhs: \det\mathcal{C}
    answer: (b1 - b2) * (k2 * b1 + k1 * b2)
    vars: {b1: [1, 3], b2: [0.3, 0.9], k1: [0.5, 2], k2: [0.5, 2]}
    symbols: {b1: b_1, b2: b_2, k1: k_1, k2: k_2}
    catch:
      - {answer: (b2 - b1) * (k2 * b1 + k1 * b2), say: "The size is right and the sign isn't. B is the first column and AB the second."}
      - {answer: (b1 - b2) * (k2 * b1 - k1 * b2), say: "Check the signs in A. Its diagonal entries are negative and the other two are positive."}
    hints:
      - $A = \begin{bmatrix} -k_1 & k_1 \\ k_2 & -k_2 \end{bmatrix}$.
      - $AB$ has the difference $b_2 - b_1$ in both of its entries.
    solution: |
      Read $A$ off the two equations and multiply it into $B$:

      $$AB = \begin{bmatrix} -k_1 & k_1 \\ k_2 & -k_2 \end{bmatrix}\begin{bmatrix} b_1 \\ b_2 \end{bmatrix} = \begin{bmatrix} k_1(b_2 - b_1) \\ k_2(b_1 - b_2) \end{bmatrix}$$

      Then the determinant is the diagonal product minus the other one:

      $$\det\begin{bmatrix} b_1 & k_1(b_2 - b_1) \\ b_2 & k_2(b_1 - b_2) \end{bmatrix} = b_1k_2(b_1 - b_2) + b_2k_1(b_1 - b_2) = (b_1 - b_2)(k_2b_1 + k_1b_2)$$

      The second bracket can't be zero, because everything in it is positive. The first can.
  - ask: |
      Tank 1 holds ${{M1}}\,\text{kg}$ of hydrazine and tank 2 holds ${{M2}}\,\text{kg}$. The heat per degree of each is in proportion to what's in it (leave out the tanks themselves). Somebody has to decide how much of the wire goes around tank 1. Which percentage must they avoid?
    answer: bad
    unit: "%"
    hints:
      - When is the determinant zero, and what does that say about how fast the two tanks warm up?
      - A tank with a share $f$ of the wire and a mass $M$ of propellant warms at a rate proportional to $f/M$.
    solution: |
      The determinant is zero when $b_1 = b_2$, that is, when the heater warms both tanks at the same rate. Then it can move the two temperatures only together, and it can't touch the difference between them. It's the two brooms on one tray again.

      The rate goes as the share of the wire over the mass, so with a fraction $f$ around tank 1 the trouble comes when $f/{{M1}} = (1 - f)/{{M2}}$:

      $$f = \frac{ {{M1}} }{ {{M1}} + {{M2}} } = \frac{ {{M1}} }{ {{tot}} } \approx {{bad:3}}\,\%$$

      That's the split most people would choose first, since it looks the fairest.
  - ask: |
      It was built with ${{f0}}\%$ of the wire around tank 1 and ${{g0}}\%$ around tank 2. In flight, tank 1 is emptied first, while tank 2 stays at ${{M2}}\,\text{kg}$. At what mass left in tank 1 does the flight computer lose its hold on the temperature difference?
    answer: Mx
    unit: kg
    solution: |
      The wire doesn't change but the masses do, so the two warming rates can become equal on the way. That happens when ${{f0}}/M_1 = {{g0}}/{{M2}}$:

      $$M_1 = \frac{ {{f0}} \times {{M2}} }{ {{g0}} } \approx {{Mx:3}}\,\text{kg}$$

      Near that mass the heater has very little say in the difference, and on the other side of it the same heating pushes the difference the other way. If the software doesn't know about the change of sign, its feedback will drive the tanks apart. A second switch, so that each tank has its own heater, takes the whole trouble away.
```

## Observers: when not every state is measured

State feedback needs the whole state, and a rocket doesn't hand it over. Its gyros measure angular rate. Its angle comes from integrating that rate, with help from other sensors. Its angle of attack, slosh and bending are hardly measured at all. A state that isn't measured has to be inferred.

Write the measurements as $z = H\mathbf{x}$ (the letter $C$ is taken by the controller). A system is [[observability|observable]] if the history of $z$, together with the inputs we know we sent, pins down the whole state. The test mirrors the one for controllability: the matrix

$$\mathcal{O} = \begin{bmatrix} H \\ HA \\ \vdots \\ HA^{n-1} \end{bmatrix}$$

must have full rank. Measure only $\theta$ in the pitch model and $H = [1\ \ 0]$, which picks out the top row of whatever it multiplies, so $HA = [0\ \ 1]$. Stacked, they make the identity, and the system is observable. Of course it is: the rate can be found by differentiating the angle.

A [[state-observer]] does the inferring as the rocket flies. It runs a copy of the model on the flight computer, fed the same commands as the vehicle, and keeps nudging the copy toward agreement with the sensors:

$$\dot{\hat{\mathbf{x}}} = A\hat{\mathbf{x}} + Bu + \mathbf{l}\,(z - H\hat{\mathbf{x}})$$

The first two terms are just the model. The last is the nudge: $z - H\hat{\mathbf{x}}$ is the gap between what the sensors read and what the copy says they ought to read, and the gain $\mathbf{l}$ sets how hard each estimated state is pulled by it.

Does the copy settle onto the truth? Subtract its equation from the vehicle's own, $\dot{\mathbf{x}} = A\mathbf{x} + Bu$. The input cancels, because the observer knows it. And since the sensors see the true state, $z - H\hat{\mathbf{x}} = H(\mathbf{x} - \hat{\mathbf{x}})$. So the estimation error $\mathbf{e} = \mathbf{x} - \hat{\mathbf{x}}$ obeys

$$\dot{\mathbf{e}} = A\mathbf{e} - \mathbf{l}H\mathbf{e} = (A - \mathbf{l}H)\,\mathbf{e}$$

That's the same shape as $A - BK$. The observer gain $\mathbf{l}$ places the poles of the error just as $K$ placed those of the controller.

Let's see it do that. Take the pitch model again, with only the angle measured, so that $H = [1\ \ 0]$. The observer has two gains, $\mathbf{l} = [l_1,\ l_2]^\mathsf{T}$, the first correcting the estimated angle and the second the estimated rate.

:::think
Write out $A - \mathbf{l}H$ and find the characteristic polynomial of the estimation error.

```formula
lhs: \det\big(sI - (A - \mathbf{l}H)\big)
answer: s^2 + l1 * s + l2 - mua
vars: [s, l1, l2, mua]
symbols: {l1: l_1, l2: l_2, mua: \mu_\alpha}
catch:
  - answer: s^2 + l1 * s + l2 + mua
    say: Check the sign of the air's term. Left uncorrected, with both gains at zero, the error should grow like the tilt does.
  - answer: s^2 + l2 * s + l1 - mua
    say: The two gains have changed places. The column l times the row H puts both of them in the first column.
  - answer: s^2 + l1 * s + l2
    say: That's right for a vacuum. What does the copy of the model know about the air?
```

---

$\mathbf{l}$ is a column and $H$ a row, so $\mathbf{l}H$ is a matrix, with both gains in its first column:

$$A - \mathbf{l}H = \begin{bmatrix} 0 & 1 \\ \mu_\alpha & 0 \end{bmatrix} - \begin{bmatrix} l_1 & 0 \\ l_2 & 0 \end{bmatrix} = \begin{bmatrix} -l_1 & 1 \\ \mu_\alpha - l_2 & 0 \end{bmatrix}$$

The determinant of $sI$ minus that is $(s + l_1)\,s - (-1)(l_2 - \mu_\alpha)$, so

$$\det(sI - A + \mathbf{l}H) = s^2 + l_1 s + (l_2 - \mu_\alpha)$$

The gain on the angle does the damping here, and the gain on the rate makes the spring.
:::

So we place these poles as we placed the others. For a natural frequency $\omega_o$ and a damping ratio $\zeta_o$, $l_1 = 2\zeta_o\omega_o$ and $l_2 = \omega_o^2 + \mu_\alpha$. With $\mu_\alpha = 4\,\text{s}^{-2}$, an observer at $12\,\text{rad/s}$ and $\zeta_o = 0.7$ takes $l_1 = 16.8\,\text{s}^{-1}$ and $l_2 = 148\,\text{s}^{-2}$. It finds the pitch rate without anything on board that measures a rate.

Now feed back the estimate, $u = -K\hat{\mathbf{x}} = -K(\mathbf{x} - \mathbf{e})$. The vehicle obeys $\dot{\mathbf{x}} = (A - BK)\mathbf{x} + BK\mathbf{e}$, and together with the error,

$$\begin{bmatrix} \dot{\mathbf{x}} \\ \dot{\mathbf{e}} \end{bmatrix} = \begin{bmatrix} A - BK & BK \\ 0 & A - \mathbf{l}H \end{bmatrix}\begin{bmatrix} \mathbf{x} \\ \mathbf{e} \end{bmatrix}$$

The zero in the lower left says the error doesn't care what the state is doing. A block-triangular matrix like this has the eigenvalues of its diagonal blocks, so for a linear model the closed-loop poles are the controller's and the observer's together. That's the separation principle, and it lets the controller and the observer be designed separately. Observer poles are usually made a few times faster than the controller's, so that the estimate has settled before the controller relies on it.

With noisy sensors, the best choice of $\mathbf{l}$ becomes a statistical question: pull hard toward the sensors and their noise comes into the estimate, pull gently and you're trusting a model that may be wrong. Its answer is the [Kalman filter](lesson:kalman-filter).

```problem
id: the-gap-that-stays
level: 3
params:
  I: {range: [800, 2000], step: 100}
  l2: {range: [0.02, 0.06], step: 0.005}
  gap: {range: [20, 60], step: 2}
  r: {range: [0.8, 1.6], step: 0.1}
derived:
  l1: round(1.5 * sqrt(l2), 2)
  e: gap / 3600 * pi / 180
  d: l2 * e
  tq: I * d
  F: 1000 * tq / r
  Fs: tq / r
require: [F > 2, F < 40]
prompt: |
  A satellite is holding still, pointing at a fixed star. Its rate gyro has failed, so an observer like the one in this lesson runs on the star tracker alone, which measures the angle. Its model is the satellite in vacuum, $\ddot\theta = u$, where $u$ is the angular acceleration that the reaction wheels are told to give. Its gains are $l_1 = {{l1}}\,\text{s}^{-1}$ and $l_2 = {{l2}}\,\text{s}^{-2}$.

  For the last half hour the star tracker has read ${{gap}}$ arcseconds more than the observer's estimate of the angle. The gap doesn't change. The tracker has been checked against a second one, and the wheels do exactly what they're told. Everybody suspects a thruster valve that doesn't quite close. The thruster pushes at right angles to its lever arm, ${{r}}\,\text{m}$ from the center of mass, and the satellite's moment of inertia is ${{I}}\,\text{kg·m}^2$.

  How hard is the leak pushing, in millinewtons?
answer: F
unit: mN
tolerance: 0.03
hints:
  - The observer's copy knows about the wheels. What doesn't it know about?
  - Write the equations for the errors in the angle and in the rate, with an extra angular acceleration $d$ in the real satellite. Then ask what they say when nothing is changing anymore.
  - An arcsecond is $1/3{,}600$ of a degree.
solution: |
  With a perfect model the gap would have died away, whatever the wheels did. It hasn't, so the real satellite is feeling something that the copy isn't. Call it an extra angular acceleration $d$, and put it into the error equations. With $e_1$ the error in the angle and $e_2$ the error in the rate,

  $$\dot e_1 = e_2 - l_1 e_1, \qquad \dot e_2 = -l_2 e_1 + d$$

  The gap isn't changing, so both left sides are zero, and the second equation gives $d = l_2 e_1$. The observer pushes its rate estimate by $l_2 e_1$ all the time, and that's exactly what it takes to keep up with a push it was never told about.

  The gap in radians is ${{gap}}/3{,}600 \times \pi/180 \approx {{e:e3}}\,\text{rad}$. So

  $$d = {{l2}} \times {{e:e3}} \approx {{d:e3}}\,\text{rad/s}^2$$

  The torque is $I d = {{I}} \times {{d:e3}} \approx {{tq:4}}\,\text{N·m}$, and the force behind it is

  $$F = \frac{ {{tq:4}} }{ {{r}} } \approx {{Fs:3}}\,\text{N} = {{F:3}}\,\text{mN}$$

  That's the weight of a few grams at most. The wheels have been speeding up all this time to hold the satellite against it, so their speed gives you a second way to measure the same leak. The gain $l_1$ wasn't needed. It says how wrong the estimated rate is, $e_2 = l_1 e_1$, which matters to the controller and not to us.
```

```problem
id: rate-gyro-only
type: self
level: 3
prompts:
  - |
    Suppose the only sensor is a rate gyro, so $z = \dot\theta$ and $H = [0\ \ 1]$. Is the pitch model $\ddot\theta = \mu_\alpha\theta + \mu_c\delta$ observable when $\mu_\alpha > 0$? What about a spacecraft in vacuum, with $\mu_\alpha = 0$? Use the observability matrix, and then explain the answer physically.
rubric:
  - Builds the observability matrix from $H$ and $HA$ and finds its determinant is $-\mu_\alpha$
  - Observable for $\mu_\alpha \neq 0$, because the measured angular acceleration (rate of change of the gyro reading), minus the known control part, reveals the angle
  - Not observable for $\mu_\alpha = 0$, because a constant angle offset produces no change in the rate, so the gyro alone cannot tell absolute attitude
solution: |
  $H$ picks out the bottom row of whatever it multiplies, so $HA = [0\ \ 1]\begin{bmatrix} 0 & 1 \\ \mu_\alpha & 0 \end{bmatrix} = [\mu_\alpha\ \ 0]$. Stack $H$ on top of it:

  $$\mathcal{O} = \begin{bmatrix} 0 & 1 \\ \mu_\alpha & 0 \end{bmatrix}, \qquad \det\mathcal{O} = -\mu_\alpha$$

  With $\mu_\alpha > 0$ the system is observable. Physically, the angle drives the angular acceleration, $\ddot\theta - \mu_c\delta = \mu_\alpha\theta$, and both terms on the left are known: the first is how fast the gyro reading is changing, and the second comes from the gimbal angle we commanded. Divide by $\mu_\alpha$ and you have the angle.

  With $\mu_\alpha = 0$ the angle affects nothing the gyro sees. A vehicle pointing $5°$ off with zero rate looks exactly like one pointing correctly. So a spacecraft needs an absolute attitude sensor, such as a star tracker or sun sensor, as well as its gyros.
```

:::recap
- With $\dot{\mathbf{x}} = A\mathbf{x} + Bu$ and $u = -K\mathbf{x}$, the closed loop is $\dot{\mathbf{x}} = (A - BK)\mathbf{x}$, and its poles are the eigenvalues of $A - BK$.
- For $\ddot\theta = \mu_\alpha\theta + \mu_c\delta$: $K_\theta = (\omega_n^2 + \mu_\alpha)/\mu_c$ and $K_\omega = 2\zeta\omega_n/\mu_c$. State feedback on $[\theta, \dot\theta]$ is PD control, and part of $K_\theta$ only cancels the instability.
- Actuator limits set a point of no return, $\theta_0 = \mu_c\delta_{\max}/\mu_\alpha$ from rest, that no choice of poles can overcome.
- A system is controllable exactly when $[B\ AB\ \cdots\ A^{n-1}B]$ has full rank, and then its poles can be placed anywhere.
- Unmeasured states are estimated by an observer, a model corrected by the gap between the sensors' readings and its own predictions; observability is the matching rank test. The Kalman filter is the optimal observer.
:::
