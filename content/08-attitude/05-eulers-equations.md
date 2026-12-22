---
id: eulers-equations
title: Euler's Equations and Torque-Free Motion
summary: The dynamics of a rigid body written in its own axes, and why a wingnut flipping over in orbit is obeying ordinary physics.
minutes: 40
prereqs:
  - inertia-tensor
  - angular-velocity-kinematics
  - state-space
exercises:
  - inertia-tensor
  - state-space
objectives:
  - Derive Euler's equations from dL/dt = τ in a rotating frame
  - Analyze the stability of spin about each principal axis
  - Explain the intermediate-axis (tennis-racket) instability
  - Describe the precession and nutation of a spinning body, and spin stabilization
terms:
  - eulers-equations
  - intermediate-axis-theorem
  - precession
  - nutation
  - spin-stabilization
  - torque-free-motion
notes: "Linearize about spin on each axis, then eigenvalues (callback). Energy dissipation: Explorer 1 ended in a
  flat spin (major-axis rule). Widget: integrate Euler's equations for a box and render it tumbling; choose
  the spin axis."
---

In 1985, aboard the Salyut 7 space station, the cosmonaut Vladimir Dzhanibekov unscrewed a wingnut and watched it spin off the end of its bolt. It traveled a short way spinning steadily, and then, with nothing touching it, it flipped over through half a turn. It spun on for a while the other way up, flipped back, and kept doing that, again and again.

You can see the same thing at home. Toss a book into the air so that it turns end over end, about the axis that runs across the width of its cover, and it twists over as it goes around. Spin it about its long axis, or flat about the axis through its cover, and it doesn't. So why is the middle axis different?

Nothing is wrong with the wingnut, or with physics. The equations that explain it, [[eulers-equations|Euler's equations]], fit on three lines, and every attitude simulator and every attitude controller is built on them.

## Euler's equations

For a wheel on a fixed axle, [rotational dynamics](lesson:rotational-dynamics) gave us $\tau = I\alpha$, or $\tau = I\dot\omega$. In three dimensions the law is $\dot{\mathbf L} = \boldsymbol\tau$, and the last lesson gave us $\mathbf L = \mathbf I\boldsymbol\omega$, with $\mathbf I$ the [[inertia-tensor]]. So the natural first guess is to differentiate that and write $\mathbf I\dot{\boldsymbol\omega} = \boldsymbol\tau$.

It's wrong, because $\dot{\mathbf L} = \boldsymbol\tau$ holds in an inertial frame, one that isn't turning, and in that frame the inertia tensor won't sit still. Its entries are sums such as $\sum m\,(y^2 + z^2)$ over the body, and every $x$, $y$ and $z$ changes as the body turns. Stand the test rocket of the last lesson upright and its moment about the vertical is its roll inertia, about $290\,\text{kg·m}^2$. Tip it onto its side and the moment about that same vertical line is its pitch inertia, about $8{,}700\,\text{kg·m}^2$. We'd have to differentiate $\mathbf I$ as well.

In body axes, fixed to the vehicle and turning with it, the tensor is constant, because the mass doesn't move relative to them. (I'm treating the body as rigid, which means forgetting the draining propellant of the last lesson.) The price is that these axes rotate, and $\dot{\mathbf L} = \boldsymbol\tau$ isn't true as it stands in a rotating frame. So we need a rule for how a vector's rate of change looks when its components are measured along turning axes.

:::think
Write $\mathbf L$ in body axes, $\mathbf L = L_1\hat{\mathbf b}_1 + L_2\hat{\mathbf b}_2 + L_3\hat{\mathbf b}_3$, where the unit vectors $\hat{\mathbf b}_j$ are fixed to the body and turn with it at $\boldsymbol\omega$. Differentiate with the product rule, as seen from the inertial frame. What are the two parts? (In [angular velocity](lesson:angular-velocity-kinematics) we found how fast each body axis turns.)

---

The product rule gives two sums. In the first the components change and the axes are held still, $\dot L_1\hat{\mathbf b}_1 + \dot L_2\hat{\mathbf b}_2 + \dot L_3\hat{\mathbf b}_3$. That's the rate someone riding on the body would see, so call it $(d\mathbf L/dt)_{\text{body}}$. In the second the components are held and the axes turn. Each axis changes at $\dot{\hat{\mathbf b}}_j = \boldsymbol\omega\times\hat{\mathbf b}_j$, so this sum is $\boldsymbol\omega\times(L_1\hat{\mathbf b}_1 + L_2\hat{\mathbf b}_2 + L_3\hat{\mathbf b}_3) = \boldsymbol\omega\times\mathbf L$. Together,

$$\Big(\frac{d\mathbf L}{dt}\Big)_{\text{inertial}} = \Big(\frac{d\mathbf L}{dt}\Big)_{\text{body}} + \boldsymbol\omega\times\mathbf L$$

Nothing here was special to $\mathbf L$. It's how the rate of any vector looks from a turning frame.
:::

Newton's law says the left-hand side is the torque. On the right, the rate the rider sees is now easy: in body axes $\mathbf L = \mathbf I\boldsymbol\omega$ with $\mathbf I$ constant, so it's just $\mathbf I\dot{\boldsymbol\omega}$. Put both in:

$$\mathbf I\,\dot{\boldsymbol\omega} + \boldsymbol\omega\times(\mathbf I\boldsymbol\omega) = \boldsymbol\tau$$

Every quantity in it is in body components, and that's how we measure them: the gyros are bolted to the body and measure body rates, and the engines and thrusters that make the torques are bolted to it too.

Compared with the first guess there's one new term, $\boldsymbol\omega\times(\mathbf I\boldsymbol\omega)$, which comes from measuring in turning axes. It vanishes when the body spins about a principal axis, because then $\mathbf I\boldsymbol\omega$ is parallel to $\boldsymbol\omega$. About any other axis it doesn't, so even with no torque, $\boldsymbol\omega$ has to change. That's the wobble [the last lesson](lesson:inertia-tensor) predicted for a stage whose angular momentum was off its spin axis.

It gets simpler if we line the body axes up with the [[principal-axes]]. Then the tensor is diagonal and $\mathbf I\boldsymbol\omega = (I_1\omega_1,\ I_2\omega_2,\ I_3\omega_3)$. The first component of a cross product $\mathbf a\times\mathbf b$ is $a_2b_3 - a_3b_2$, so the first component of $\boldsymbol\omega\times(\mathbf I\boldsymbol\omega)$ is

$$\omega_2\,(I_3\omega_3) - \omega_3\,(I_2\omega_2) = (I_3 - I_2)\,\omega_2\omega_3$$

and the first line of the vector equation reads $I_1\dot\omega_1 + (I_3 - I_2)\,\omega_2\omega_3 = \tau_1$. Move the product across to the right-hand side, which turns $(I_3 - I_2)$ into $(I_2 - I_3)$. The other two lines come out the same way, with every label moved along one place, 1 to 2, 2 to 3 and 3 to 1:

:::key[Euler's equations (principal axes)]
$$\begin{aligned} I_1\dot\omega_1 &= (I_2 - I_3)\,\omega_2\omega_3 + \tau_1 \\ I_2\dot\omega_2 &= (I_3 - I_1)\,\omega_3\omega_1 + \tau_2 \\ I_3\dot\omega_3 &= (I_1 - I_2)\,\omega_1\omega_2 + \tau_3 \end{aligned}$$
:::

Take the products $\omega_i\omega_j$ away and each line is $I\dot\omega = \tau$ again, one axis at a time. The products are the new thing, the *gyroscopic* coupling: a body turning about two axes at once picks up an angular acceleration about the third, with no torque at all, unless the two moments in the bracket are equal. The pattern only cycles, $1 \to 2 \to 3 \to 1$, so I'd remember the first line and rebuild the others.

Try them on a uniform sphere. All three moments are equal, every bracket is zero, and with no torque nothing changes: a ball keeps spinning about whatever axis you start it on, as balls do.

These three lines say how the rates change. To know where the body points we also need the [quaternion kinematic equation](lesson:angular-velocity-kinematics), $\dot q = \tfrac12\,q\otimes[0,\boldsymbol\omega]$. Together they make a system of seven states, four for the attitude and three for the rates, which is the complete rotational model of a rigid body. The figure in the next section integrates exactly that.

```problem
id: gyroscopic-acceleration
level: 1
quick: true
params:
  i1: {range: [100, 300], step: 10}
  i2: {range: [400, 700], step: 10}
  i3: {range: [800, 1200], step: 10}
  w1: {range: [0.1, 0.5], step: 0.05}
  w2: {range: [0.1, 0.5], step: 0.05}
require: i1 + i2 > i3   # true of every real body: the difference is twice the sum of m z²
derived:
  wd3: (i1 - i2) * w1 * w2 / i3
prompts:
  - |
    A satellite has principal moments $I_1 = {{i1}}$, $I_2 = {{i2}}$, $I_3 = {{i3}}\,\text{kg·m}^2$. No torque acts on it. At this instant its body rates are $\omega_1 = {{w1}}$, $\omega_2 = {{w2}}$ and $\omega_3 = 0\,\text{rad/s}$. What is $\dot\omega_3$?
  - |
    With no torque acting, a body with principal moments ${{i1}}$, ${{i2}}$ and ${{i3}}\,\text{kg·m}^2$ turns at $\boldsymbol\omega = ({{w1}},\ {{w2}},\ 0)\,\text{rad/s}$ in principal axes. Find its angular acceleration about axis 3.
answer: wd3
unit: rad/s²
hint: It's the third Euler equation, with $\tau_3 = 0$.
solution: |
  Only the third equation has $\dot\omega_3$ in it. Set $\tau_3 = 0$ and divide through by $I_3$:

  $$\dot\omega_3 = \frac{(I_1 - I_2)\,\omega_1\omega_2}{I_3} = \frac{({{i1}} - {{i2}})\times{{w1}}\times{{w2}}}{ {{i3}} } = {{wd3:3}}\,\text{rad/s}^2$$

  It's negative because $I_1 < I_2$. No torque acts, and yet the body starts to turn about axis 3: that's the gyroscopic term. The angular momentum hasn't changed at all. Only its components in the body frame are being rearranged as the body turns.
```

## Which spins are stable

Switch the torque off, which is [[torque-free-motion|torque-free motion]], and spin the body steadily about one principal axis, say $\boldsymbol\omega = (\Omega, 0, 0)$. Every product in Euler's equations has a zero in it, so nothing changes, and the same goes for a spin about axis 2 or axis 3. All three steady spins are equilibria, and so far nothing singles out the wingnut's middle axis.

What does is a small nudge. A pendulum has two equilibria too, hanging down and standing on end, and only one of them survives being touched. The way to find out which is [linearization](lesson:nonlinear-linearization): disturb the equilibrium a little, keep only the terms of first order in the disturbance, and look at the eigenvalues of what's left.

So take the spin about axis 1 and nudge it,

$$\boldsymbol\omega = (\Omega + \epsilon_1,\ \epsilon_2,\ \epsilon_3)$$

with all three $\epsilon$'s small, and go through the torque-free equations one line at a time. The first has $\omega_2\omega_3 = \epsilon_2\epsilon_3$ on the right, a small number times a small number, which is second order, so we drop it. With $\Omega$ constant, that leaves $\dot\epsilon_1 = 0$: to first order the spin rate doesn't change. The second has $\omega_3\omega_1 = \epsilon_3(\Omega + \epsilon_1) = \Omega\epsilon_3 + \epsilon_3\epsilon_1$, and dropping the second-order piece leaves $\Omega\epsilon_3$. In the third, the same way, $\omega_1\omega_2 \approx \Omega\epsilon_2$. On the left, $\omega_2$ and $\omega_3$ are just $\epsilon_2$ and $\epsilon_3$. To first order, then,

$$I_2\dot\epsilon_2 = (I_3 - I_1)\,\Omega\,\epsilon_3, \qquad I_3\dot\epsilon_3 = (I_1 - I_2)\,\Omega\,\epsilon_2$$

The two sideways wobbles are coupled, each one setting how fast the other changes. That's a linear system with two states, $\mathbf x = (\epsilon_2, \epsilon_3)$, the kind [state space](lesson:state-space) taught us to read from its eigenvalues.

:::think
Combine the two equations into a single second-order equation for $\epsilon_2$. When does $\epsilon_2$ oscillate, and when does it grow?

---

Differentiate the first equation, $I_2\ddot\epsilon_2 = (I_3 - I_1)\,\Omega\,\dot\epsilon_3$, and replace $\dot\epsilon_3$ by what the second equation says it is, $(I_1 - I_2)\,\Omega\,\epsilon_2/I_3$. That gives $I_2\ddot\epsilon_2 = (I_3 - I_1)(I_1 - I_2)\,\Omega^2\epsilon_2/I_3$. Divide by $I_2$, and write $(I_3 - I_1)$ as $-(I_1 - I_3)$ so that both brackets start with $I_1$:

$$\ddot\epsilon_2 = -\,\Omega^2\,\frac{(I_1 - I_2)(I_1 - I_3)}{I_2 I_3}\,\epsilon_2$$

Everything hangs on the sign of $(I_1 - I_2)(I_1 - I_3)$. If $I_1$ is the largest moment both brackets are positive, and if it's the smallest both are negative. Either way the product is positive, the right-hand side is minus a positive number times $\epsilon_2$, and that's an oscillator: a bounded wobble. If $I_1$ is the middle one, the brackets have opposite signs, the right-hand side is plus a positive number times $\epsilon_2$, and $\epsilon_2$ grows exponentially. In state-space terms, the eigenvalues of this $2\times2$ system are an imaginary pair in the first case, and in the second they're real, one of them positive.
:::

That's the [[intermediate-axis-theorem]], also called the tennis-racket theorem: spin about the axis of greatest or of least inertia is stable against small disturbances, and spin about the intermediate axis isn't.

How fast does the wobble grow? Put the spin on axis 2 and run the same steps with the labels moved along one place. The wobbles are now $\epsilon_3$ and $\epsilon_1$, and each obeys

$$\ddot\epsilon = -\,\Omega^2\,\frac{(I_2 - I_3)(I_2 - I_1)}{I_3 I_1}\,\epsilon$$

With $I_1 < I_2 < I_3$ the first bracket is negative. Use the minus sign in front to turn it into $(I_3 - I_2)$, and everything left is positive:

$$\ddot\epsilon = \lambda^2\epsilon, \qquad \lambda = \Omega\sqrt{\frac{(I_2 - I_1)(I_3 - I_2)}{I_1 I_3}}$$

The solutions are $e^{\lambda t}$ and $e^{-\lambda t}$, and whatever the nudge, the growing one soon takes over.

The square root is a ratio of moments of inertia, of order one unless two of them are nearly equal, so the growth rate is comparable to the spin rate itself. Try a thin flat plate with moments of 30, 60 and 90 kg·m², spun about the middle axis at 30 rpm, which is $\Omega = \pi\,\text{rad/s}$, a turn every two seconds:

$$\lambda = \pi\sqrt{\frac{(60 - 30)(90 - 60)}{30\times90}} = \pi\sqrt{\tfrac13} \approx 1.8\,\text{s}^{-1}$$

The wobble grows by a factor of $e$ every $0.55\,\text{s}$. A nudge of a tenth of a degree has to grow three-hundredfold to reach 30 degrees, which takes $\ln 300 \approx 5.7$ of those factors, about three seconds, or a turn and a half. By then the linear picture has stopped being accurate, and the nonlinear terms we dropped carry the body through a half-turn and back. The flip then repeats periodically, indefinitely, as Dzhanibekov saw.

The drawing puts the three spins side by side, and below it you can throw a box yourself.

::figure[The same body spun about each principal axis. Spin about the axis of least or of greatest inertia is steady; spin about the intermediate axis grows any small wobble until the body turns over.]{src="figures/eulers-equations-three-spins.svg" alt="Three drawings of the same book-shaped body, spun about each of its three principal axes in turn. About the long axis (least inertia) and about the axis through the cover (greatest inertia) the spin stays steady. About the middle axis, across the width of the cover, the spin is unstable and the body repeatedly turns over."}

::widget{name="tumbling-box"}

Watch the two arrows. $\mathbf L$ never moves, because no torque acts on the box, while $\boldsymbol\omega$ wanders and the box turns over around it. The kinetic energy and $|\mathbf L|$ readouts stay constant while the body rates change sign, as they must for a rigid body with no torque on it, and the linear prediction is the formula we just derived, worked out for this box.

```problem
id: intermediate-growth
level: 2
params:
  i1: {range: [20, 40], step: 2}
  i2: {range: [50, 70], step: 2}
  i3: {range: [80, 100], step: 2}
  rpm: {range: [10, 60], step: 5}
require: i1 + i2 > i3   # true of every real body: the difference is twice the sum of m z²
derived:
  W: rpm * 2 * pi / 60
  lam: W * sqrt((i2 - i1) * (i3 - i2) / (i1 * i3))
  te: 1 / lam
prompt: |
  A box-shaped satellite has principal moments $I_1 = {{i1}}$, $I_2 = {{i2}}$, $I_3 = {{i3}}\,\text{kg·m}^2$. It's spun at ${{rpm}}\,\text{rpm}$ about axis 2. At what exponential rate (in $\text{s}^{-1}$) do small wobbles grow?
answer: lam
unit: 1/s
hints:
  - Convert rpm to rad/s first.
  - Use the linearized result with axis 2 as the spin axis; the two other moments are $I_1$ and $I_3$.
solution: |
  First the spin rate in radians per second. A revolution is $2\pi$ radians and a minute is 60 seconds, so $\Omega = {{rpm}}\times2\pi/60 = {{W:5}}\,\text{rad/s}$.

  Axis 2 has the middle moment, so the wobble obeys $\ddot\epsilon = +\lambda^2\epsilon$ and grows, with

  $$\lambda = \Omega\sqrt{\frac{(I_2 - I_1)(I_3 - I_2)}{I_1 I_3}} = {{W:5}}\times\sqrt{\frac{({{i2}} - {{i1}})({{i3}} - {{i2}})}{ {{i1}}\times{{i3}} }} = {{lam:3}}\,\text{s}^{-1}$$

  So a wobble grows by a factor of $e$ every ${{te:3}}$ seconds, which is less than one spin period. No spin about the intermediate axis lasts long.
```

```problem
id: major-axis-wobble
level: 2
params:
  i1: {range: [20, 40], step: 2}
  i2: {range: [50, 70], step: 2}
  i3: {range: [80, 100], step: 2}
  rpm: {range: [10, 60], step: 5}
require: i1 + i2 > i3   # true of every real body: the difference is twice the sum of m z²
derived:
  W: rpm * 2 * pi / 60
  wn: W * sqrt((i3 - i1) * (i3 - i2) / (i1 * i2))
  T: 2 * pi / wn
prompt: |
  A box-shaped satellite with principal moments $I_1 = {{i1}}$, $I_2 = {{i2}}$ and $I_3 = {{i3}}\,\text{kg·m}^2$ is spun at ${{rpm}}\,\text{rpm}$ about axis 3. A small disturbance makes the body rates wobble. What is the period of that wobble, as seen in the body rates?
answer: T
unit: s
hint: For spin about axis 3, the linearized wobble frequency is $\Omega\sqrt{(I_3 - I_1)(I_3 - I_2)/(I_1 I_2)}$.
solution: |
  The spin rate is $\Omega = {{W:4}}\,\text{rad/s}$. Axis 3 has the largest moment, so both brackets are positive, the eigenvalues are imaginary, and the motion is a bounded oscillation at

  $$\omega_n = \Omega\sqrt{\frac{(I_3 - I_1)(I_3 - I_2)}{I_1 I_2}} = {{wn:4}}\,\text{rad/s}, \qquad T = \frac{2\pi}{\omega_n} = {{T:3}}\,\text{s}$$

  For a rigid body that wobble neither grows nor dies away.
```

## Energy and the major-axis rule

All of this assumed a perfectly rigid body, and real spacecraft aren't. Propellant sloshes in the tanks, and antennas, booms and solar panels flex. These are internal motions, one part of the spacecraft pushing on another, so they can't change the total angular momentum: with no external torque, $\mathbf L$ stays exactly what it was. But each of them has a little friction in it and turns a little rotational energy into heat. In the rigid box above the energy readout holds steady; in a real spacecraft the energy slowly runs down. Where does the spin end up?

Compare the energy of the steady spins at the same angular momentum. For a spin at rate $\Omega$ about principal axis $k$, $L = I_k\Omega$ and the kinetic energy is $T = \tfrac12 I_k\Omega^2$. It's $L$ that's fixed, so put $\Omega = L/I_k$ into the energy:

$$T = \tfrac12 I_k\Big(\frac{L}{I_k}\Big)^2 = \frac{L^2}{2I_k}$$

That's the formula from [rotational dynamics](lesson:rotational-dynamics). With $L$ fixed, the bigger the moment, the lower the energy: the same angular momentum about the axis of greatest inertia means a slower spin and less energy. So a body losing energy at constant $L$ slides downhill, through the wobbling and tumbling motions in between, until it spins about its major axis. There it stops, because no motion with that angular momentum has less energy.

That changes the verdict of the last section for one of the three axes. Spin about the minor axis, the axis of least inertia, is stable for a rigid body and unstable for a real one. Only the major axis is stable for both.

:::aside[Explorer 1]
America's first satellite, launched in 1958, was a long thin cylinder spun about its long axis, which is the axis of *least* inertia, with four flexible wire antennas sticking out of it. The antennas flexed and dissipated energy, and within hours the satellite was tumbling end over end, spinning about a transverse axis. Working out what had happened gave spacecraft designers the major-axis rule.
:::

:::rule[The major-axis rule]
A body stabilized passively by spin must spin about its axis of **maximum** moment of inertia, with some margin over the transverse moments. A body spinning about its minor axis, such as a long upper stage, needs active nutation control, or a mission short enough that the slow growth doesn't matter.
:::

```problem
id: flat-spin-energy
level: 2
params:
  imin: {range: [5, 20], step: 1}
  imax: {range: [40, 120], step: 5}
derived:
  frac: 100 * (1 - imin / imax)
  ratio: imax / imin
prompt: |
  A satellite with moments ${{imin}}\,\text{kg·m}^2$ (long axis) and ${{imax}}\,\text{kg·m}^2$ (transverse axes) is spun about its long axis. Flexible antennas dissipate energy until it ends up spinning about a transverse axis, with no external torque acting. What percentage of the original rotational kinetic energy has been dissipated?
answer: frac
unit: "%"
abs: 0.5
hints:
  - Angular momentum is conserved, so write the energy as $T = L^2/(2I)$.
solution: |
  No external torque acts, so $L$ at the end is what it was at the start. Written as $T = L^2/(2I)$, the energy changes only through $I$, so

  $$\frac{T_{\text{final}}}{T_{\text{initial}}} = \frac{I_{\min}}{I_{\max}} = \frac{ {{imin}} }{ {{imax}} }$$

  and the fraction dissipated is $1 - {{imin}}/{{imax}} = {{frac:3}}\,\%$. Since $\Omega = L/I$, the spin rate falls by the same factor, ${{ratio:3}}$, and the satellite ends up turning slowly end over end.
```

```problem
id: explorer-1
type: self
level: 2
prompt: |
  Explorer 1 was spun about its long axis, which a rigid-body analysis says is a stable spin. Within hours it was tumbling. Explain what the rigid-body analysis missed, and state the design rule that came out of it.
rubric:
  - Real spacecraft are not rigid; flexible antennas (or fuel slosh) dissipate kinetic energy while angular momentum is conserved
  - At fixed L, T = L²/2I is lowest for the axis of maximum inertia, so dissipation drives the spin from the minor axis to the major axis (a flat spin)
  - The rule is that bodies stabilized passively by spin must spin about the axis of maximum moment of inertia (or use active nutation control)
solution: |
  The linear analysis treats the satellite as rigid, and for a rigid body a spin about the minor axis is a stable oscillation. But Explorer 1's whip antennas flexed with the wobble and turned kinetic energy into heat, while no external torque changed its angular momentum. At fixed $L$ the energy $L^2/2I$ is smallest for spin about the axis of greatest inertia, so losing energy drove the satellite out of its spin about the long axis and into a flat spin about a transverse axis.

  The design rule is that a spacecraft stabilized passively by spin must spin about its major axis, with some margin. A spin about the minor axis needs active nutation damping.
```

## Precession, nutation and spin stabilization

Many spacecraft and most stages are close to axisymmetric, round in cross-section, so their two transverse moments are equal: $I_1 = I_2 = I_t$ (transverse), and $I_3 = I_a$ (axial). Look at what that does to Euler's third equation with no torque, $I_3\dot\omega_3 = (I_1 - I_2)\,\omega_1\omega_2$. The bracket is zero, so $\dot\omega_3 = 0$, and the spin about the symmetry axis never changes. The first two equations then have a constant where $\omega_3$ was, and they say that the transverse part of $\boldsymbol\omega$, the part across the axis, goes around in the body at a steady rate. (One of this lesson's practice problems works out how fast.)

What does that look like from outside? $\mathbf L$ is fixed in space, because there's no torque. Its component along the symmetry axis is $I_a\,\omega_3$, which is constant, and its component across the axis is $I_t\,\omega_t$, where $\omega_t$ is the size of the transverse rate. That rate only goes around, so its size is constant too. The symmetry axis therefore keeps a fixed angle to $\mathbf L$ while it sweeps steadily around it on a cone. This coning of a spinning body with no torque on it is [[nutation]]. (A physics course may have called it free precession; spacecraft engineers say nutation.) The half-angle of the cone is the angle between the axis and $\mathbf L$, and the two components give it at once:

$$\tan\theta_n = \frac{I_t\,\omega_t}{I_a\,\omega_3}$$

A bigger wobble opens the cone, and a faster spin closes it.

Now put a torque on. In a short time $dt$ it adds $d\mathbf L = \boldsymbol\tau\,dt$ to the angular momentum, which is $\dot{\mathbf L} = \boldsymbol\tau$ again. If the torque is at right angles to $\mathbf L$, as in the right half of the figure, the piece it adds is sideways. It doesn't make $\mathbf L$ any longer, to first order; it only turns it, through the small angle $|d\mathbf L|/L = \tau\,dt/L$. Divide by $dt$, and the axis turns at the rate

$$\Omega_p = \frac{\tau}{L}$$

::figure[Left, torque-free nutation: $\mathbf L$ is fixed and the symmetry axis sweeps a cone around it. Right, precession: a torque across $\mathbf L$ adds $\boldsymbol\tau\,dt$ sideways, turning $\mathbf L$ through $\tau\,dt/L$ without changing its length.]{src="figures/eulers-equations-precession.svg" alt="Two diagrams. Left: a fixed vertical angular momentum vector L, with the symmetry axis of a spinning body tilted from it and sweeping a dotted cone around it. Right: an angular momentum vector L, a small torque increment tau dt added at its tip at right angles, and the new vector L plus dL, turned through a small angle equal to tau dt over L."}

This is [[precession]], and two things about it are odd the first time you meet them. The axis doesn't tip the way you pushed it: the tip of $\mathbf L$ moves along the torque vector, which is at right angles to the push that made the torque, so press down on one end of a spinning axle and it swings sideways. And it moves slowly if $L$ is large.

That slowness is the basis of [[spin-stabilization]]. Spin a spacecraft up so that $L$ is large, and small disturbance torques can only nudge its axis around very slowly, with no sensors, computers or power involved. There's a second benefit. A torque fixed in the body, from a motor whose thrust is slightly off its axis, say, goes around with the spin, pushing one way for half a turn and the opposite way for the other half, so it averages to nearly zero. For both reasons solid kick motors were spun up before firing, and many early satellites spun for the whole mission.

:::rule[Spin stabilization in practice]
- Typical spin rates run from a few to about $100\,\text{rpm}$. Spinning upper stages are spun up before a solid-motor burn so that the thrust misalignment averages out.
- In a high orbit the environmental torques, mostly from the pressure of sunlight, are a few to a few tens of micronewton-meters; with $L$ in the hundreds of $\text{N·m·s}$, the axis drifts by degrees over weeks.
- The cost is that the whole body spins, so instruments sweep the sky instead of staring at one point. That led to dual-spin designs with a despun platform, and to three-axis control with [reaction wheels](lesson:attitude-actuators).
:::

```problem
id: spin-drift-days
level: 2
params:
  ia: {range: [200, 1000], step: 50}
  rpm: {range: [10, 60], step: 5}
  tau: {range: [5, 50], step: 5}
  deg0: {choice: [1, 2, 5]}
derived:
  W: rpm * 2 * pi / 60
  L: ia * W
  rate: tau * 1e-6 / L
  drad: rad(deg0)
  days: drad / rate / 86400
prompt: |
  A spin-stabilized satellite has an axial moment of inertia of ${{ia}}\,\text{kg·m}^2$ and spins at ${{rpm}}\,\text{rpm}$. Solar radiation pressure exerts a steady torque of ${{tau}}\,\mu\text{N·m}$ perpendicular to the spin axis, fixed in direction in space. How many days pass before the spin axis has drifted by ${{deg0}}^\circ$?
answer: days
unit: days
hints:
  - The angular momentum is $L = I_a\Omega$, with $\Omega$ in rad/s.
  - The axis precesses at $\Omega_p = \tau/L$.
solution: |
  First the angular momentum. The spin rate is $\Omega = {{rpm}}\times2\pi/60 = {{W:5}}\,\text{rad/s}$, so $L = I_a\Omega = {{ia}}\times{{W:5}} \approx {{L:5}}\,\text{N·m·s}$.

  The torque is in micronewton-meters, so it needs a factor of $10^{-6}$ to be in N·m:

  $$\Omega_p = \frac{\tau}{L} = \frac{ {{tau}}\times10^{-6} }{ {{L:5}} } \approx {{rate:4}}\,\text{rad/s}$$

  ${{deg0}}^\circ$ is ${{drad:5}}$ rad, and at that rate it takes ${{drad:5}}/({{rate:4}})\,\text{s}$, or about ${{days:3}}$ days. An occasional thruster pulse to re-point the axis is all it needs.
```

```problem
id: nutation-body-rate
type: expression
level: 3
vars: {Ia: [50, 200], It: [210, 600], W: [1, 10]}
prompt: |
  An axisymmetric body has axial moment `Ia` and transverse moment `It`, and spins at rate `W` about its symmetry axis with a small transverse wobble. Using Euler's equations with $I_1 = I_2 = I_t$, write the rate at which the transverse part of $\boldsymbol\omega$ rotates *as seen in the body frame* (positive in the direction of spin).
answer: W * (Ia - It) / It
answerTex: \Omega\,\dfrac{I_a - I_t}{I_t}
hints:
  - With $I_1 = I_2 = I_t$ and $I_3 = I_a$, the third equation says that $\omega_3 = \Omega$ is constant.
  - The first two become $\dot\omega_1 = -\lambda\omega_2$ and $\dot\omega_2 = \lambda\omega_1$ for some $\lambda$.
solution: |
  With $I_1 = I_2$ the bracket in the third equation is zero, so $\omega_3 = \Omega$ stays constant. Put that into the first two equations:

  $$I_t\dot\omega_1 = (I_t - I_a)\,\Omega\,\omega_2, \qquad I_t\dot\omega_2 = (I_a - I_t)\,\Omega\,\omega_1$$

  Divide each by $I_t$ and they read $\dot\omega_1 = -\lambda\omega_2$ and $\dot\omega_2 = \lambda\omega_1$, with $\lambda = \Omega\,(I_a - I_t)/I_t$. Those are the equations of a vector $(\omega_1, \omega_2)$ turning at the rate $\lambda$: try $\omega_1 = \cos\lambda t$, $\omega_2 = \sin\lambda t$ and both hold. So the transverse rate goes around in the body at $\lambda$. For a long body, $I_a < I_t$, $\lambda$ is negative, and the wobble runs backward relative to the spin.
```

:::recap
- In body axes, $\mathbf I\dot{\boldsymbol\omega} + \boldsymbol\omega\times\mathbf I\boldsymbol\omega = \boldsymbol\tau$; in principal axes, $I_1\dot\omega_1 = (I_2 - I_3)\omega_2\omega_3 + \tau_1$ and its cyclic permutations.
- Together with the quaternion kinematics, these make the complete seven-state rotational model of a rigid body.
- Linearizing about a steady spin shows that the axes of greatest and least inertia are stable and the intermediate axis is unstable.
- Energy dissipation at constant $L$ drives a real body to spin about its major axis, so a spacecraft stabilized passively by spin must spin about it.
- A torque precesses $\mathbf L$ at $\tau/L$. A large $L$ makes a spinning body stiff, and torques fixed in the body average out.
:::
