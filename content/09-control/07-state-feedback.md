---
id: state-feedback
title: "State-Space Control: Controllability and Pole Placement"
summary: Feeding back the whole state to put the closed-loop poles where we choose, and the conditions under which the system lets us.
minutes: 36
prereqs:
  - stability-poles
  - nonlinear-linearization
exercises:
  - state-space
  - eigenvalues
  - nonlinear-linearization
objectives:
  - Form the closed-loop matrix A − BK and find its characteristic polynomial
  - Place poles for a second-order system by matching coefficients
  - Test controllability with the controllability matrix
  - Explain the role of an observer when states are not measured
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
Write out $A - BK$ for the pitch model and find its characteristic polynomial, $\det(sI - (A - BK))$. How does it compare with the PD control of [PID control](lesson:pid-control)?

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

## Pole placement

Now turn it around. Decide where the poles should go, write out the polynomial they make, and match its coefficients against ours. That's [[pole-placement]].

Two poles with natural frequency $\omega_n$ and [[damping-ratio|damping ratio]] $\zeta$ are the roots of $s^2 + 2\zeta\omega_n s + \omega_n^2$. Set our closed-loop polynomial, $s^2 + \mu_c K_\omega s + (\mu_c K_\theta - \mu_\alpha)$, equal to it. Equal polynomials have equal coefficients, so the $s$ terms give one equation and the constants another, each with just one gain in it:

:::key[Pole placement for the inverted pendulum]
$$\mu_c K_\omega = 2\zeta\omega_n, \qquad \mu_c K_\theta - \mu_\alpha = \omega_n^2$$

so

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
prompt: |
  The pitch model $\ddot\theta = \mu_\alpha\theta + \mu_c\delta$ is closed with $\delta = -K_\theta\theta - K_\omega\dot\theta$. Write the angle gain $K_\theta$ that gives a closed-loop natural frequency `wn`, in terms of `wn`, `mua` and `muc`.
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

Now feed back the estimate, $u = -K\hat{\mathbf{x}} = -K(\mathbf{x} - \mathbf{e})$. The vehicle obeys $\dot{\mathbf{x}} = (A - BK)\mathbf{x} + BK\mathbf{e}$, and together with the error,

$$\begin{bmatrix} \dot{\mathbf{x}} \\ \dot{\mathbf{e}} \end{bmatrix} = \begin{bmatrix} A - BK & BK \\ 0 & A - \mathbf{l}H \end{bmatrix}\begin{bmatrix} \mathbf{x} \\ \mathbf{e} \end{bmatrix}$$

The zero in the lower left says the error doesn't care what the state is doing. A block-triangular matrix like this has the eigenvalues of its diagonal blocks, so for a linear model the closed-loop poles are the controller's and the observer's together. That's the separation principle, and it lets the controller and the observer be designed separately. Observer poles are usually made a few times faster than the controller's, so that the estimate has settled before the controller relies on it.

With noisy sensors, the best choice of $\mathbf{l}$ becomes a statistical question: pull hard toward the sensors and their noise comes into the estimate, pull gently and you're trusting a model that may be wrong. Its answer is the [Kalman filter](lesson:kalman-filter).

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
