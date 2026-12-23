---
id: angular-velocity-kinematics
title: Angular Velocity and Attitude Kinematics
summary: How a flight computer turns gyro readings into an attitude, through the body rates, the quaternion rate equation and strapdown integration, and the two errors that creep in on the way.
minutes: 110
prereqs:
  - quaternions
  - numerical-integration
  - rocket-equation
exercises:
  - quaternions
  - numerical-integration
  - reference-frames
  - rocket-equation
objectives:
  - Read an angular velocity vector in body axes, and tell body rates apart from Euler-angle rates
  - Use the quaternion kinematic equation to take one step in time, and say what a crude step gets wrong
  - Propagate attitude from gyros, and work out what a gyro's bias does to it and what that costs a mission
  - Estimate coning error, and choose an update rate that keeps it small enough
practice:
  - finish-the-roll-rate
  - tilted-over-the-ground
  - first-order-under-rotation
  - drift-on-granite
  - cheaper-gyros
  - coning-budget
  - integrate-each-gyro
terms:
  - angular-velocity-vector
  - body-rates
  - strapdown-integration
  - attitude
  - quaternion-kinematics
  - attitude-propagation
notes: "q̇ = ½ q ⊗ [0, ω]. Small-angle update each step. Connects the IMU lab (gyro) to navigation. Problems:
  propagate a quaternion one step; angle error from a gyro bias over time."
---

A flight computer wants to know its vehicle's [[attitude]], which way it's pointing, a few hundred times a second, and no instrument will tell it that directly. Star trackers come closest, but they give a fix only a few times a second, and only when they can see stars, and a rocket climbing through cloud can't. What the vehicle *can* measure, continuously and quickly, is how fast it's turning. Three [[gyroscope|gyros]] in an [[inertial-measurement-unit]], bolted to the structure, report the angular velocity about the vehicle's own axes.

So the attitude is built up from the turning: the computer adds up gyro readings and keeps a quaternion that records which way the vehicle points. Done right, this is so good that what's left is the gyros' own error, hundredths of a degree per hour for a navigation-grade unit. Done slightly wrong, with perfect gyros, it gives you a unit that sits on a shaking test table, going nowhere on average, and reports that it's turning steadily. We'll find out at the end where that phantom turn comes from.

## Body rates

Start with one of the vehicle's own axes. In [rotations in 3-D](lesson:rotations-3d) we wrote the three body axes ($x$ out of the nose, $y$ out of the right side, $z$ out of the belly) in reference components and stood them side by side as the columns of the attitude matrix $R$, so that $\mathbf v_{\text{ref}} = R\,\mathbf v_b$. As the vehicle turns those columns change, and we want $\dot R$.

A body axis $\hat{\mathbf b}$ is a unit vector fixed in the body, so it can't change its length, and all it can do is swing around. We met this in [circular motion](lesson:circular-motion): a vector of fixed length turning at a rate $\omega$ changes at $\omega$ times its length, at right angles to itself. In three dimensions the turning also has an axis, and we package the axis and the rate into one vector, the [[angular-velocity-vector]] $\boldsymbol\omega$, which points along the instantaneous axis of rotation and has the rate in rad/s as its length. Then

$$\dot{\hat{\mathbf b}} = \boldsymbol\omega\times\hat{\mathbf b}$$

The change is at right angles to both the axis and $\hat{\mathbf b}$, and its size is $\omega$ times the sine of the angle between them, so a vector lying along the axis doesn't move at all and one square across it moves fastest.

:::think
Write $\boldsymbol\omega$ in body components, $\boldsymbol\omega_b$. Using $\mathbf v_{\text{ref}} = R\,\mathbf v_b$, show that $\dot R = R\,[\boldsymbol\omega_b\times]$, where $[\boldsymbol\omega\times]$ is the matrix that takes a cross product with $\boldsymbol\omega$:

$$[\boldsymbol\omega\times] = \begin{bmatrix} 0 & -\omega_z & \omega_y \\ \omega_z & 0 & -\omega_x \\ -\omega_y & \omega_x & 0 \end{bmatrix}, \qquad [\boldsymbol\omega\times]\,\mathbf u = \boldsymbol\omega\times\mathbf u$$

---

Go one column at a time. Column $j$ of $R$ is body axis $j$ in reference components, so its derivative is $\boldsymbol\omega\times\hat{\mathbf b}_j$, also in reference components. That cross product is easier in body components, where $\hat{\mathbf b}_j$ is simply the unit vector $\mathbf e_j$, and we're allowed to do it there: turning two vectors turns their cross product the same way, so we can take the cross product in body components and convert the answer afterward,

$$\boldsymbol\omega\times\hat{\mathbf b}_j = R\,(\boldsymbol\omega_b\times\mathbf e_j)$$

Now $\boldsymbol\omega_b\times\mathbf e_j$ is $[\boldsymbol\omega_b\times]$ times $\mathbf e_j$, which is column $j$ of that matrix. So column $j$ of $\dot R$ is $R$ times column $j$ of $[\boldsymbol\omega_b\times]$, and standing the three columns side by side gives $\dot R = R\,[\boldsymbol\omega_b\times]$.
:::

That's the matrix way of saying "every body axis swings around at $\boldsymbol\omega$". Notice that $\boldsymbol\omega_b$, in body components, multiplies $R$ on the right, the side where body components go in. The quaternion will do the same.

The three components of $\boldsymbol\omega_b = (\omega_x, \omega_y, \omega_z)$ are the [[body-rates]]: the roll rate, the pitch rate and the yaw rate, each about the vehicle's own axis. (Aircraft texts call them $p$, $q$ and $r$, and I'll keep $q$ for the quaternion.) A gyro bolted to the body measures exactly these, so they're the natural input to everything that follows.

## Body rates aren't Euler-angle rates

It's tempting to think the roll gyro reads the rate of change of the roll angle, $\dot\phi$, and likewise the pitch gyro $\dot\theta$ and the yaw gyro $\dot\psi$. They don't. To find what they do read, you could differentiate $R = R_z(\psi)R_y(\theta)R_x(\phi)$ and grind through nine entries, but it's quicker to add up turns.

Each Euler rate is a turn about its own axis: $\dot\psi$ about the reference vertical ("down", in north–east–down axes), $\dot\theta$ about the $y$ axis as it stood after the yaw and before the roll, and $\dot\phi$ about the nose. Finite turns don't add, but in a short time $dt$ these three are tiny, and tiny turns do add, to first order. (We'll meet the second-order leftover near the end of the lesson, and it will matter.) So $\boldsymbol\omega$ is each rate times its axis, summed, and all we need is the three axes in body components.

The roll axis is the body $x$ axis, $(1, 0, 0)$. The pitch axis was set before the roll, so when the body then rolls by $\phi$ about its nose, the pitch axis appears from the body to have turned by $-\phi$, to $(0,\ \cos\phi,\ -\sin\phi)$. With no roll that's the body's own $y$ axis, as it should be. That leaves the vertical, and it's been tipped by both the pitch and the roll.

:::think
What does the roll gyro read, then? It measures the part of $\boldsymbol\omega$ that lies along the nose. Take the three turns one at a time, and ask how much of each is about the nose.

```formula
lhs: \omega_x
answer: phd - psd * sin(th)
vars: [phd, thd, psd, th]
symbols: {phd: \dot\phi, thd: \dot\theta, psd: \dot\psi, th: \theta}
catch:
  - answer: phd
    say: That would be right for a level nose. Raise the nose and turn in heading. Is any of that turn about the nose?
  - answer: phd + psd * sin(th)
    say: The yaw turns about the line pointing down, and the nose is up. Do those two point the same way?
  - answer: phd - psd * cos(th)
    say: Try it with the nose level. Then the vertical is square to the nose, so what should the roll gyro see of the yaw?
```

---

All of the roll rate is about the nose, and none of the pitch rate is, because the pitch axis lies across it. For the yaw we need the vertical in body components, which is $R^{\mathsf T}$ applied to "down", $(0, 0, 1)$. That picks out the bottom row of $R$ from [rotations in 3-D](lesson:rotations-3d), $(-\sin\theta,\ \cos\theta\sin\phi,\ \cos\theta\cos\phi)$. Its nose component is $-\sin\theta$: raise the nose, and it points partly away from down. So

$$\omega_x = \dot\phi - \dot\psi\sin\theta$$
:::

The other two gyros go the same way, with the other components of the three axes. Multiply each axis by its rate and add:

$$\boldsymbol\omega_b = \dot\phi\begin{pmatrix}1\\0\\0\end{pmatrix} + \dot\theta\begin{pmatrix}0\\ \cos\phi\\ -\sin\phi\end{pmatrix} + \dot\psi\begin{pmatrix}-\sin\theta\\ \cos\theta\sin\phi\\ \cos\theta\cos\phi\end{pmatrix} = \begin{pmatrix} \dot\phi - \dot\psi\sin\theta \\ \dot\theta\cos\phi + \dot\psi\cos\theta\sin\phi \\ -\dot\theta\sin\phi + \dot\psi\cos\theta\cos\phi \end{pmatrix}$$

Try it where you know the answer. With the wings and the nose level, $\phi = \theta = 0$, every sine vanishes and each gyro reads its own Euler rate, as we'd have guessed. Tilt the vehicle and the rates mix. The first row says that a vehicle pitched up and turning in heading sees part of that turn on its roll gyro, though its roll angle isn't changing at all, and the first problem below puts numbers on it.

The figure shows why. The three axes about which the Euler angles turn aren't all perpendicular to one another, and as the nose rises toward the vertical, the yaw axis and the roll axis close up onto one line.

::figure[The three axes about which the Euler angles turn. The yaw axis is the vertical, the pitch axis is horizontal, and the roll axis is the nose. The vertical and the nose are $90° - \theta$ apart, so they aren't perpendicular, and at $\theta = 90°$ they coincide.]{src="figures/angular-velocity-kinematics-euler-axes.svg" alt="A rocket pitched nose-up. Three axes are drawn through it: the vertical, about which the yaw angle turns; a horizontal axis across the rocket, about which the pitch angle turns; and the rocket's nose axis, about which the roll angle turns. The angle between the vertical and the nose is marked 90 degrees minus theta."}

The gyros give us body rates, so to integrate Euler angles we'd need the relation the other way around.

:::think
The second and third rows contain only two of the unknown rates:

$$\omega_y = \dot\theta\cos\phi + \dot\psi\cos\theta\sin\phi, \qquad \omega_z = -\dot\theta\sin\phi + \dot\psi\cos\theta\cos\phi$$

Get rid of $\dot\theta$ and find how fast the yaw angle changes.

```formula
lhs: \dot\psi
answer: (wy * sin(ph) + wz * cos(ph)) / cos(th)
vars: [wy, wz, ph, th]
symbols: {wy: \omega_y, wz: \omega_z, ph: \phi, th: \theta}
catch:
  - answer: wy * sin(ph) + wz * cos(ph)
    say: Nearly. What multiplied the yaw rate in both rows?
  - answer: (wy * cos(ph) - wz * sin(ph)) / cos(th)
    say: That combination gets rid of the yaw rate and keeps the pitch rate. You want the other one.
```

---

Multiply the second row by $\sin\phi$ and the third by $\cos\phi$, and add. The $\dot\theta$ terms come with $\cos\phi\sin\phi$ and $-\sin\phi\cos\phi$ and cancel. The $\dot\psi$ terms come with $\sin^2\phi + \cos^2\phi = 1$, so

$$\omega_y\sin\phi + \omega_z\cos\phi = \dot\psi\cos\theta$$

and we divide by $\cos\theta$.
:::

Multiply by $\cos\phi$ and $-\sin\phi$ instead and it's $\dot\psi$ that drops out, which leaves $\dot\theta$. Then the first row gives $\dot\phi = \omega_x + \dot\psi\sin\theta$. All three together:

$$
\begin{aligned}
\dot\phi &= \omega_x + (\omega_y\sin\phi + \omega_z\cos\phi)\tan\theta \\[4pt]
\dot\theta &= \omega_y\cos\phi - \omega_z\sin\phi \\[4pt]
\dot\psi &= \frac{\omega_y\sin\phi + \omega_z\cos\phi}{\cos\theta}
\end{aligned}
$$

At $\theta = \pm 90°$ the $\cos\theta$ is zero, and perfectly finite body rates demand infinite Euler-angle rates. That's the gimbal lock of [rotations in 3-D](lesson:rotations-3d) come back, this time in the rates. A rocket standing on the pad is at exactly $\theta = 90°$, so a flight computer integrating Euler angles would be dividing by zero before liftoff.

```problem
id: climbing-turn-roll-gyro
level: 1
quick: true
params:
  th: {range: [10, 60], step: 5}
  psidot: {range: [2, 12], step: 1}
derived:
  wx: -psidot * sind(th)
  wz: psidot * cosd(th)
prompts:
  - |
    A vehicle flies with its wings level ($\phi = 0$) and its nose ${{th}}^\circ$ above the horizon, turning steadily in heading at $\dot\psi = {{psidot}}^\circ/\text{s}$, with $\theta$ and $\phi$ held constant. What does its roll gyro, on the body $x$ axis, read?
  - |
    Roll and pitch are held constant at $\phi = 0$ and $\theta = {{th}}^\circ$ while the heading changes at ${{psidot}}^\circ/\text{s}$. What body roll rate $\omega_x$ does the IMU measure?
answer: wx
unit: °/s
abs: 0.05
hint: |
  Use the first row of the body-rate equation, with $\dot\phi = 0$ because the roll angle isn't changing.
solution: |
  The roll angle isn't changing, so $\dot\phi = 0$, and the first row of the body-rate equation leaves only the heading term:

  $$\omega_x = \dot\phi - \dot\psi\sin\theta = 0 - {{psidot}}\sin {{th}}^\circ = {{wx:3}}^\circ/\text{s}$$

  So the roll gyro reads ${{wx:3}}^\circ/\text{s}$ on a vehicle whose roll angle stays put. The turn is about the vertical, and with the nose tilted up the vertical isn't square to the nose anymore, so part of the turn lies along the body's own nose axis, and the roll gyro sees that part. The yaw gyro sees $\dot\psi\cos\theta = {{wz:3}}^\circ/\text{s}$.
```

```problem
id: yaw-rate-expression
type: expression
level: 2
vars: {ph: [-1.2, 1.2], th: [-1.2, 1.2], wy: [-0.5, 0.5], wz: [-0.5, 0.5]}
prompt: |
  Write the yaw-angle rate $\dot\psi$ in terms of the roll angle $\phi$, the pitch angle $\theta$ and the body rates $\omega_y$ and $\omega_z$. Then say to yourself at which pitch angle your expression fails.
lhs: \dot\psi
symbols: {ph: \phi, th: \theta, wy: \omega_y, wz: \omega_z}
answer: (wy * sin(ph) + wz * cos(ph)) / cos(th)
answerTex: \dfrac{\omega_y\sin\phi + \omega_z\cos\phi}{\cos\theta}
hints:
  - Take the second and third rows of the body-rate equation. Multiply the second by $\sin\phi$ and the third by $\cos\phi$, and add them.
solution: |
  The second and third rows hold $\dot\psi$ together with $\dot\theta$, so we want a combination of them in which $\dot\theta$ cancels. Multiply the second row by $\sin\phi$ and the third by $\cos\phi$ and add. The $\dot\theta$ terms come with $\cos\phi\sin\phi$ and $-\sin\phi\cos\phi$, which cancel, and the $\dot\psi$ terms come with $\sin^2\phi + \cos^2\phi$, which is 1:

  $$\omega_y\sin\phi + \omega_z\cos\phi = \dot\theta(\cos\phi\sin\phi - \sin\phi\cos\phi) + \dot\psi\cos\theta(\sin^2\phi + \cos^2\phi) = \dot\psi\cos\theta$$

  Divide both sides by $\cos\theta$:

  $$\dot\psi = \frac{\omega_y\sin\phi + \omega_z\cos\phi}{\cos\theta}$$

  It fails at $\theta = \pm90°$, where $\cos\theta = 0$. That's the gimbal-lock attitude, and there any nonzero numerator asks for an infinite yaw rate.
```

```problem
id: finish-the-roll-rate
level: 1
params:
  th: {range: [40, 75], step: 5}
  ph: {range: [-60, 60], step: 10}
  wx: {range: [-1, 1], step: 0.1}
  wy: {range: [-6, 6], step: 0.5}
  wz: {range: [-6, 6], step: 0.5}
derived:
  S: round(wy * sind(ph) + wz * cosd(ph), 3)
  psd: round(S / cosd(th), 3)
  add: psd * sind(th)
  phd: wx + add
require: [abs(ph) >= 10, abs(S) > 0.8, abs(phd) > 4, abs(wx) >= 0.1, abs(wy) >= 0.5, abs(wz) >= 0.5]
prompt: |
  This one is half done, and you finish it.

  A rocket is climbing at a pitch of $\theta = {{th}}^\circ$ with a roll angle of $\phi = {{ph}}^\circ$. On the screen the roll angle is changing quickly, and the operator thinks the display is broken, because the roll gyro reads only ${{wx}}^\circ/\text{s}$. The other two gyros read $\omega_y = {{wy}}$ and $\omega_z = {{wz}}^\circ/\text{s}$. If the display is right, how fast is the roll angle changing?

  **First,** combine the pitch and yaw gyros so that the pitch-angle rate drops out:

  $$\dot\psi\cos\theta = \omega_y\sin\phi + \omega_z\cos\phi \approx {{S:.3f}}^\circ/\text{s}$$

  **Second,** divide by $\cos {{th}}^\circ$, and the heading is changing at $\dot\psi \approx {{psd:.3f}}^\circ/\text{s}$.

  **Third,** the roll gyro sees the roll-angle rate and a part of that heading rate. Find $\dot\phi$.
answer: phd
unit: °/s
abs: 0.1
hints:
  - The heading turns about the line pointing down. How much of that line lies along a nose that's ${{th}}^\circ$ up, and with which sign?
  - The first row of the body-rate equation is $\omega_x = \dot\phi - \dot\psi\sin\theta$.
solution: |
  The roll gyro reads the turning about the nose, and that has two parts, the changing roll angle and the share of the heading rate that falls along the nose:

  $$\omega_x = \dot\phi - \dot\psi\sin\theta \qquad\Longrightarrow\qquad \dot\phi = \omega_x + \dot\psi\sin\theta$$

  With the numbers, $\dot\phi = {{wx}} + ({{psd:.3f}})\sin {{th}}^\circ \approx {{phd:.2f}}^\circ/\text{s}$.

  So there's nothing wrong with the display or with the gyro. They're measuring two different things, and the closer the nose gets to the vertical, the further apart the two will be.
```

```problem
id: tilted-over-the-ground
level: 3
params:
  P: {range: [92, 100], step: 0.5}
  phi: {range: [-25, 25], step: 1}
derived:
  n: 360 / (60 * P)
  wy: round(-n * cosd(phi), 5)
  wz: round(n * sind(phi), 5)
  mwy: -wy
  tot: sqrt(wy^2 + wz^2)
  roll: deg(atan2(wz, mwy))
require: abs(phi) >= 3
prompt: |
  An imaging satellite goes around the Earth once every ${{P}}$ minutes. It flies nose first, and it's supposed to keep its belly toward the ground and its right and left sides level. The pictures are sharp, but they show the wrong strip of ground.

  The gyros, with their biases taken out, read steadily

  $$\omega_x = 0.00000, \quad \omega_y = {{wy:.5f}}, \quad \omega_z = {{wz:.5f}}\ ^\circ/\text{s}$$

  How many degrees is the satellite rolled away from level? Count it positive if the right side is too low.
answer: roll
unit: °
abs: 0.3
hints:
  - Why is a satellite that keeps its belly toward the Earth turning at all? About which axis, and how fast?
  - That axis is horizontal, and it would lie along the body $y$ axis if the satellite were level.
solution: |
  A satellite that keeps its belly toward the Earth has to turn once per orbit, nose down, or it would end up looking at the sky on the far side. So it turns at $360^\circ$ in ${{P}}$ minutes, ${{n:.5f}}^\circ/\text{s}$, and the gyros agree: $\sqrt{\omega_y^2 + \omega_z^2} \approx {{tot:.5f}}$. The rate is right, and what's wrong is where the axis lies.

  That axis is horizontal and square to the direction of flight. If the satellite were level it would lie along the body $y$ axis, and since the nose goes down, the pitch gyro would read all of it with a minus sign and the yaw gyro nothing. Roll the body by $\phi$ about its nose and the axis appears from the body at $(0,\ \cos\phi,\ -\sin\phi)$, as we found for the pitch axis. Multiply that by the rate, $-{{n:.5f}}$:

  $$\omega_y = -{{n:.5f}}\cos\phi, \qquad \omega_z = {{n:.5f}}\sin\phi$$

  $$\phi = \operatorname{atan2}(\omega_z,\ -\omega_y) = \operatorname{atan2}({{wz:.5f}},\ {{mwy:.5f}}) \approx {{roll:.1f}}^\circ$$

  The orbit period wasn't strictly needed, but it's the check that the gyros can be believed. The same idea finds a satellite's heading. If the nose points a little off the direction of flight, part of the orbital turning shows up on the roll gyro. That's called gyrocompassing.
```

## The quaternion rate equation

So $\dot R = R\,[\boldsymbol\omega_b\times]$ works, but it carries nine numbers that have to stay orthogonal, and the Euler angles fail on the launch pad. The quaternion of [the last lesson](lesson:quaternions) has four numbers, one constraint and no singular attitude, so let's ask it the same question.

In a short interval $dt$ the body turns through the small angle $|\boldsymbol\omega|\,dt$ about the axis $\hat{\boldsymbol\omega}$. That's a turn about the body's own axes, and we found last time that such a turn goes on the right, $q = q_1\otimes q_2$. Its quaternion is the cosine of half the angle, then the sine of half the angle times the axis, so

$$q(t + dt) = q(t)\otimes\big[\cos\tfrac{|\boldsymbol\omega| dt}{2},\ \sin\tfrac{|\boldsymbol\omega| dt}{2}\,\hat{\boldsymbol\omega}\big]$$

For a small angle the cosine is about 1 and the sine is about the angle itself, here $\tfrac12|\boldsymbol\omega|\,dt$. That sine multiplies the unit axis $\hat{\boldsymbol\omega}$, and $|\boldsymbol\omega|\,\hat{\boldsymbol\omega}$ is just $\boldsymbol\omega_b$, so

$$q(t + dt) \approx q(t)\otimes\big[\,1,\ \tfrac12\boldsymbol\omega_b\,dt\,\big]$$

:::think
Subtract $q(t)$ from both sides, divide by $dt$, and let $dt \to 0$. What differential equation does $q$ obey?

---

Split the small turn into the 1 and the rest, $[1, \tfrac12\boldsymbol\omega_b\,dt] = [1, \mathbf 0] + [0, \tfrac12\boldsymbol\omega_b\,dt]$. The product distributes over the sum like any multiplication, and $q\otimes[1, \mathbf 0]$ is just $q$, because $[1, \mathbf 0]$ is the number 1. So $q(t+dt) \approx q + q\otimes[0, \tfrac12\boldsymbol\omega_b\,dt]$, and the change in $q$ over the interval is $\tfrac12\,q\otimes[0, \boldsymbol\omega_b]\,dt$. Divide by $dt$ and let it shrink:

$$\dot q = \tfrac12\,q\otimes[\,0,\ \boldsymbol\omega_b\,]$$

The $\tfrac12$ is the half angle of [quaternions](lesson:quaternions), turning up once more.
:::

:::key[Quaternion kinematics]
$$\dot q = \tfrac12\, q \otimes [\,0,\ \boldsymbol\omega_b\,]$$

The body rates measured by the gyros drive the attitude quaternion directly.
:::

This is the [[quaternion-kinematics]]. It has no sines or cosines and nothing in a denominator, so there's no attitude at which it blows up, and it's linear in $q$. That's why attitude estimators are written in quaternions. To see the linearity, write it out with the multiplication rule from the last lesson,

$$[\,a,\ \mathbf a\,] \otimes [\,b,\ \mathbf b\,] = \big[\,ab - \mathbf a\cdot\mathbf b,\ \ a\,\mathbf b + b\,\mathbf a + \mathbf a\times\mathbf b\,\big]$$

With $q = [w, \mathbf v]$ on the left and $[0, \boldsymbol\omega]$ on the right, $b = 0$ removes two terms and leaves $[\,-\mathbf v\cdot\boldsymbol\omega,\ w\,\boldsymbol\omega + \mathbf v\times\boldsymbol\omega\,]$, so

$$\dot w = -\tfrac12\,\boldsymbol\omega\cdot\mathbf v, \qquad \dot{\mathbf v} = \tfrac12\big(w\,\boldsymbol\omega + \mathbf v\times\boldsymbol\omega\big)$$

Every term is a component of $q$ times a component of $\boldsymbol\omega$, so these are four linear ODEs of the form $\dot{\mathbf x} = A(t)\,\mathbf x$ that we met in [state space](lesson:state-space). If $\boldsymbol\omega$ held still we could solve them exactly, and the answer would be the finite turn we started from, $q(0)$ multiplied on the right by $[\cos\tfrac{|\boldsymbol\omega| t}{2},\ \sin\tfrac{|\boldsymbol\omega| t}{2}\,\hat{\boldsymbol\omega}]$. In flight the rates change all the time, so the equation is integrated numerically, and the choice of integrator matters.

```problem
id: one-step-update
level: 2
params:
  a: {range: [30, 150], step: 10}
  wy: {range: [5, 40], step: 5}
  dt: {choice: [0.01, 0.02, 0.05]}
derived:
  b: wy * dt
  c0: cosd(a / 2)
  s0: sind(a / 2)
  c1: cosd(b / 2)
  s1: sind(b / 2)
  qw: c0 * c1
  qx: -s0 * s1
  qy: c0 * s1
  qz: c1 * s0
prompt: |
  A vehicle's attitude is a pure yaw of ${{a}}^\circ$, so $q_k = [\cos({{a}}^\circ/2),\ 0,\ 0,\ \sin({{a}}^\circ/2)]$. Over the next ${{dt}}\,\text{s}$ its gyros measure a constant pitch rate $\omega_y = {{wy}}^\circ/\text{s}$ and nothing else. Propagate the quaternion one step, exactly. What is the $x$ component of $q_{k+1}$?
answer: qx
hints:
  - The increment is a turn of $\omega_y\,\Delta t$ about the body $y$ axis, and because it's about a body axis it multiplies on the right.
  - Use $[a,\mathbf a]\otimes[b,\mathbf b] = [ab - \mathbf a\cdot\mathbf b,\ a\mathbf b + b\mathbf a + \mathbf a\times\mathbf b]$. Only the cross product can put anything into the $x$ component.
solution: |
  The rate is constant and about one fixed axis, so the exact update is a single turn. Its angle is ${{wy}}\times{{dt}} = {{b:3}}^\circ$ about the body $y$ axis, so $\Delta q = [\cos({{b:3}}^\circ/2),\ (0, \sin({{b:3}}^\circ/2), 0)] = [{{c1:6}},\ (0, {{s1:6}}, 0)]$.

  It's a turn about a body axis, so it goes on the right, $q_{k+1} = q_k\otimes\Delta q$, with $q_k = [{{c0:5}},\ (0, 0, {{s0:5}})]$. The multiplication rule gives the vector part as $a\,\mathbf b + b\,\mathbf a + \mathbf a\times\mathbf b$:

  $$
  \begin{aligned}
  &{{c0:5}}\,(0, {{s1:5}}, 0) + {{c1:6}}\,(0, 0, {{s0:5}}) \\
  &\quad + (0, 0, {{s0:5}})\times(0, {{s1:5}}, 0)
  \end{aligned}
  $$

  The first two terms have nothing in $x$. The cross product of a $z$ vector with a $y$ vector points along $-x$, because $\hat{\mathbf z}\times\hat{\mathbf y} = -\hat{\mathbf x}$, so it's $(-{{s0:5}}\times{{s1:5}},\ 0,\ 0)$. The scalar part is $ab - \mathbf a\cdot\mathbf b$, and the two vector parts are perpendicular, so it's just the product of the two scalars. Altogether

  $$q_{k+1} = [\,{{qw:4}},\ {{qx:4}},\ {{qy:4}},\ {{qz:4}}\,]$$

  and the $x$ component is ${{qx:4}}$. Nothing turned about $x$ in the body, but after the yaw the body's $y$ axis points partly along the reference $x$ axis. So a pitch about it is, seen from the reference frame, partly a turn about reference $x$, and the cross term of the product is what records that.
```

## Strapdown integration

The first inertial systems kept their gyros on a platform inside motor-driven gimbals, which turned the platform back whenever a gyro sensed it starting to move, so that it held one orientation while the vehicle rotated around it. The Saturn V was guided from a platform like that. Modern systems bolt the gyros to the vehicle ("strap them down") and do in software what the gimbals did in hardware. That's [[strapdown-integration]]: at every IMU sample the computer applies the measured rotation to the attitude quaternion. Doing it sample after sample, for the whole flight, is [[attitude-propagation]].

What the IMU hands over at each sample isn't always the rate. A cheap chip does report the rate, but the IMUs that guide rockets mostly report an *angle increment*, the rate integrated over the sample interval,

$$\Delta\boldsymbol\theta_k = \int_{t_k}^{t_{k+1}} \boldsymbol\omega_b\,dt$$

because the hardware can do that integral continuously and lose nothing between samples. The update is then the right-multiplication above, with the finite angle in place of the small-angle shortcut: a turn by $|\Delta\boldsymbol\theta|$ about the unit vector $\Delta\boldsymbol\theta/|\Delta\boldsymbol\theta|$,

$$q_{k+1} = q_k \otimes \big[\cos\tfrac{|\Delta\boldsymbol\theta|}{2},\ \sin\tfrac{|\Delta\boldsymbol\theta|}{2}\,\tfrac{\Delta\boldsymbol\theta}{|\Delta\boldsymbol\theta|}\big], \quad\text{then renormalize}$$

The renormalizing is the single division from the quaternion lesson, which puts back the length that rounding error slowly takes away.

The update is exact if the rotation axis didn't move during the interval, because then $\Delta\boldsymbol\theta$ is just that axis times the angle turned. If the axis wandered, $\Delta\boldsymbol\theta$ is still the integral of the rate, but it's no longer the rotation that happened, and how far off it can be is the subject of the final section.

```problem
id: first-order-under-rotation
level: 3
params:
  w: {range: [100, 400], step: 50}
  dt: {choice: [0.02, 0.05, 0.1]}
derived:
  beta: rad(w * dt)
  wq: 1 / sqrt(1 + beta ^ 2 / 4)
  ang: 2 * atan(beta / 2)
  bdeg: w * dt
  errdeg: deg(beta - ang)
  angdeg: deg(ang)
prompt: |
  A crude flight program propagates attitude with one explicit Euler step of $\dot q = \tfrac12 q\otimes[0,\boldsymbol\omega]$ and then renormalizes. Starting from $q = [1, 0, 0, 0]$, the vehicle rolls at a constant ${{w}}\,°/\text{s}$ for one step of ${{dt}}\,\text{s}$. By how many degrees does the propagated attitude fall short of the true roll angle?
answer: errdeg
unit: °
tolerance: 0.03
hints:
  - |
    One Euler step adds $\Delta t$ times the rate, so $q_1 = q_0 + \tfrac12 q_0\otimes[0,\boldsymbol\omega]\,\Delta t = [1,\ \tfrac12\beta,\ 0,\ 0]$, with $\beta = \omega\Delta t$ in radians.
  - |
    Renormalizing doesn't change the ratio of the vector part to the scalar part, and that ratio is $\tan(\text{angle}/2)$.
solution: |
  First, what should have happened. The vehicle rolls at ${{w}}\,°/\text{s}$ for ${{dt}}\,\text{s}$, so the true roll in one step is $\beta = {{w}}\times{{dt}} = {{bdeg}}°$. (We're about to subtract two nearly equal angles, so keep plenty of digits.)

  Now what the program does. One [Euler step](lesson:numerical-integration) from the identity adds $\Delta t$ times the rate there, $\tfrac12[1, \mathbf 0]\otimes[0, \boldsymbol\omega] = [0, \tfrac12\boldsymbol\omega]$, so $q_1 = [1,\ \tfrac12\beta,\ 0,\ 0]$. That isn't a unit quaternion. Renormalizing divides both parts by the same number, which leaves their ratio alone, and for a turn by $\alpha$ that ratio is $\sin(\alpha/2)/\cos(\alpha/2) = \tan(\alpha/2)$. So the angle the program ends up storing satisfies $\tan(\alpha/2) = \beta/2$, with $\beta$ in radians on the right:

  $$\alpha = 2\arctan\left(\frac{1}{2}\times{{bdeg}}\times\frac{\pi}{180}\right) = {{angdeg:7}}^\circ$$

  The shortfall is $\beta - \alpha = {{bdeg}}° - {{angdeg:7}}° = {{errdeg:3}}°$ per step. To see how it scales, expand the arctangent for a small argument, $\arctan x \approx x - x^3/3$, which gives $\alpha \approx \beta - \beta^3/12$. So the shortfall is about $\beta^3/12$, and halving the step cuts it eightfold on each step (and fourfold over a fixed stretch of flight, which then takes twice as many steps). That's why flight software uses the exact, trigonometric increment, or a fast update rate.
```

## Two kinds of error

So the update can be exact and the attitude still drifts away from the truth. There are two reasons, of quite different kinds.

The first has nothing to do with the arithmetic. Whatever error the gyro makes is integrated right along with the motion. The simplest is a constant [[sensor-bias|bias]] $b$, a gyro that reads $\omega + b$ when the vehicle turns at $\omega$. Integrated, it adds $b\,t$ to the attitude, growing linearly and without limit, and since the gyro alone can't tell it from a real slow turn, it keeps growing until something outside the IMU (a star tracker, or a filter fed by GPS) corrects it.

Bias is quoted in degrees per hour: roughly $1$–$10\,°/\text{h}$ for a good MEMS gyro, the small silicon kind made like a computer chip, and $0.01\,°/\text{h}$ or better for a navigation-grade ring-laser or fiber-optic gyro. The example shows what that difference is worth, and [inertial navigation](lesson:inertial-navigation) follows what a tilt error like this does to the computed position.

:::example[Tilt from a gyro bias]
A small test rocket uses a MEMS IMU whose pitch gyro has an uncorrected bias of $5\,°/\text{h}$. A test flight lasts $60\,\text{s}$, and the vehicle starts perfectly aligned. How far off is its pitch estimate at touchdown? And how far off would it be if the same gyro were used, uncorrected, for a 10-minute ascent?

---

A rough guess first. Five degrees an hour is a twelfth of a degree a minute, and the flight lasts a minute.

**The short flight.** The bias is per hour and the flight is in seconds, so convert: $5\,°/\text{h} = 5/3{,}600\,°/\text{s} = 1.39\times10^{-3}\,°/\text{s}$. A constant bias integrates to $b\,t$, so after $60\,\text{s}$

$$\Delta\theta = b\,t = 1.39\times10^{-3}\times60 = 0.083°$$

which is the twelfth of a degree we guessed, and does no harm on a flight this short.

**The ascent.** Ten times as long gives ten times the error, $0.83°$ after $600\,\text{s}$. That sounds small too, until you ask what it does to the velocity. A pointing error of $0.83°$ is $0.0145$ radians, and if the rocket gained its whole $7.8\,\text{km/s}$ pointing that far off, the velocity would be wrong by about $7{,}800\times0.0145 \approx 110\,\text{m/s}$, sideways. The error builds up from zero during the ascent, so the real figure is nearer half that, which is still far too much. That's why launch vehicles carry navigation-grade gyros or update their attitude from GPS and star trackers.
:::

```problem
id: gyro-bias-drift
level: 1
params:
  b: {choice: [0.5, 1, 2, 5, 10, 20]}
  tmin: {range: [2, 30], step: 1}
derived:
  err: b * tmin / 60
prompts:
  - |
    A gyro has an uncorrected bias of ${{b}}\,°/\text{h}$. The vehicle propagates its attitude from the gyros alone for ${{tmin}}$ minutes. What is the attitude error at the end, in degrees?
  - |
    How much attitude error builds up in ${{tmin}}\,\text{min}$ of propagation from gyros alone, if the gyro bias is ${{b}}\,°/\text{h}$?
answer: err
unit: °
hint: |
  A constant bias integrates to an angle that grows linearly in time. Watch the units, which mix hours and minutes.
solution: |
  A constant bias integrates to an angle that grows in proportion to the time, $\Delta\theta = b\,t$. The only care needed is with the units: the bias is per hour and the time is in minutes, so divide the minutes by 60 to get hours.

  $$\Delta\theta = b\,t = {{b}}\,°/\text{h} \times \frac{ {{tmin}} }{60}\,\text{h} = {{err:3}}°$$

  Nothing stops this growth. It goes on for as long as the vehicle flies on its gyros alone, and only a measurement from outside the IMU can take it out.
```

```problem
id: drift-on-granite
level: 3
cases:
  - {lab: "Pasadena", lat: 34}
  - {lab: "Toulouse", lat: 44}
  - {lab: "Bremen", lat: 53}
  - {lab: "Huntsville", lat: 35}
params:
  T: {range: [2, 5], step: 0.5}
  bias: {range: [-1, 1], step: 0.05}
  spec: {choice: [0.4, 0.5, 0.6]}
derived:
  X: round((15.041 + bias) * T, 1)
  rate: X / T
  own: rate - 15.041
  aown: abs(own)
  spare: spec - aown
require: [abs(bias) >= 0.2, abs(spare) > 0.12]
prompt: |
  A new inertial unit has been standing on a block of granite in a laboratory in {{lab}}, at a latitude of ${{lat}}^\circ$ north. The computer inside was told "this is zero" and then propagated its attitude from the gyros alone, for ${{T}}$ hours. At the end it reported that the unit had turned by ${{X:.1f}}^\circ$ about an axis that points north and ${{lat}}^\circ$ above the horizontal. Nobody had touched it.

  The datasheet promises a gyro bias of no more than ${{spec}}\,°/\text{h}$, and somebody has already started filling in the form to send the unit back.

  Take it that whatever error the gyros made was along that same axis. How far inside its datasheet is the unit, in degrees per hour? Make it negative if it's outside.
answer: spare
unit: °/h
abs: 0.05
hints:
  - Divide the angle by the time. Does that number of degrees per hour remind you of anything?
  - A line that points north and is raised by your own latitude is parallel to what?
  - "[Reference frames](lesson:reference-frames) has the rate at which the ground turns: once in 86,164 s."
solution: |
  The unit turned ${{X:.1f}}/{{T}} \approx {{rate:.2f}}\,°/\text{h}$, and if that were all bias, the gyros would be terrible. But look at the axis. A line pointing north and raised by the latitude is parallel to the Earth's own axis. And granite doesn't keep still. It goes around with the ground, once in 86,164 s, which is

  $$\frac{360^\circ}{86{,}164/3{,}600\ \text{h}} \approx 15.04\,°/\text{h}$$

  Gyros measure turning against the stars, so a perfect unit would have reported that much. What's left over is the gyros' own error:

  $${{rate:.2f}} - 15.04 \approx {{own:.2f}}\,°/\text{h}$$

  Set against a limit of ${{spec}}\,°/\text{h}$ on its size, that leaves ${{spare:.2f}}\,°/\text{h}$. Inside the limit or outside it, the number to put on the form is this one. Most of the other was the Earth.

  Good units use this the other way around. Standing still on the pad, they feel the Earth turn, and from the direction of that small rate they work out which way is north.
```

```problem
id: cheaper-gyros
level: 3
params:
  m: {range: [1500, 4000], step: 100}
  dv: {range: [1800, 3200], step: 100}
  tc: {range: [4, 20], step: 1}
  b: {choice: [1, 1.5, 2, 3]}
  mb: {range: [1, 3], step: 0.5}
  mg: {range: [9, 24], step: 1}
  ve: {range: [2200, 2800], step: 100}
derived:
  dm: mg - mb
  th: b * tc / 60
  thr: rad(th)
  side: dv * thr
  prop: m * (1 - exp(-side / ve))
  gain: dm - prop
require: [abs(gain) > 1.2, abs(gain) < 20]
prompt: |
  A spacecraft coasts for ${{tc}}$ minutes with nothing but its gyros to tell it where it points, and then its main engine gives it $\Delta v = {{dv}}\,\text{m/s}$ in one short burn. After the burn it has a mass of ${{m}}\,\text{kg}$. The ground then measures the velocity, and small thrusters with an exhaust velocity of ${{ve}}\,\text{m/s}$ take out whatever is wrong with it.

  Two gyro units are on offer.

  | | Mass | Bias, pitch and yaw combined |
  |:--|:--:|:--:|
  | Fiber-optic | ${{mg}}\,\text{kg}$ | too small to matter here |
  | MEMS | ${{mb}}\,\text{kg}$ | ${{b}}\,°/\text{h}$ |

  Everything else about them is the same. How many kilograms does the spacecraft gain for its payload by flying the lighter unit? Make it negative if it loses.
answer: gain
unit: kg
abs: 0.6
hints:
  - Follow the bias through. What does it do to the attitude, and what does that do to the burn?
  - The lighter unit has to pay for the thrusters' propellant out of what it saves.
  - "Small thrusters or large, a velocity change costs what the [rocket equation](lesson:rocket-equation) says it costs."
solution: |
  Masses can only be compared with masses, so turn the bias into kilograms of propellant. It adds up through the coast to an angle

  $$\theta = b\,t = {{b}} \times \frac{ {{tc}} }{60} \approx {{th:.3f}}^\circ, \quad\text{which is } {{thr:.5f}}\,\text{rad}$$

  The main burn then goes off in a direction that's wrong by that much, and a small angle times the $\Delta v$ is the velocity that goes sideways:

  $${{dv}} \times {{thr:.5f}} \approx {{side:.2f}}\,\text{m/s}$$

  The thrusters have to give that back. The spacecraft's mass is ${{m}}\,\text{kg}$ when they start, so they burn

  $$m_p = m_0\left(1 - e^{-\Delta v/v_e}\right) = {{m}}\left(1 - e^{-{{side:.2f}}/{{ve}} }\right) \approx {{prop:.1f}}\,\text{kg}$$

  The lighter unit saves ${{mg}} - {{mb}} = {{dm}}\,\text{kg}$, so the gain is ${{dm}} - {{prop:.1f}} \approx {{gain:.1f}}\,\text{kg}$.

  Before I signed for the light one I'd ask how the ${{b}}\,°/\text{h}$ was measured and at what temperature, because the propellant goes up in proportion to it. A star tracker that's allowed one look at the sky just before the burn would change the sum completely.
```

## Coning: when the axis moves

The second kind of error is in the arithmetic, and it shows up when the axis moves during the interval. The update treats each angle increment as one turn about a fixed axis, and when the axis is really swinging around, that's wrong, because rotations don't commute. By how much?

The quaternion product will tell us. To first order a small turn is $[1, \tfrac12\mathbf a]$, as we found for $q(t + dt)$, where $\mathbf a$ is its rotation vector, the angle in radians times the axis.

:::think
Try the simplest case. Turn by a small angle $a$ about body $x$, and then by a small angle $b$ about the new body $y$. Nothing has turned about $z$. Multiply $[1, (\tfrac12 a, 0, 0)]\otimes[1, (0, \tfrac12 b, 0)]$ and read off the rotation vector of the single turn that does the same job. What's its $z$ component?

```formula
lhs: \text{turn about } z
answer: a * b / 2
vars: [a, b]
catch:
  - answer: a * b / 4
    say: That's the z component of the quaternion. The rotation vector is twice the vector part.
  - answer: -a * b / 2
    say: Check the sign of x cross y.
  - answer: a * b
    say: Each quaternion carries half of its turn. Count the halves again, and remember to double at the end.
```

---

The cross product of the two vector parts is $\tfrac12 a\,\tfrac12 b\;\hat{\mathbf x}\times\hat{\mathbf y} = \tfrac14 ab\,\hat{\mathbf z}$, and nothing else in the rule points along $z$. The vector part of a small turn's quaternion is half its rotation vector, so the turn about $z$ is twice that, $\tfrac12 ab$.
:::

The same thing works for any two small turns in succession about body axes, with rotation vectors $\mathbf a$ and then $\mathbf b$. The multiplication rule gives

$$[1, \tfrac12\mathbf a]\otimes[1, \tfrac12\mathbf b] = \big[\,1 - \tfrac14\,\mathbf a\cdot\mathbf b,\ \ \tfrac12\mathbf a + \tfrac12\mathbf b + \tfrac14\,\mathbf a\times\mathbf b\,\big]$$

The scalar part only says how big the turn is, which the vector part says too, so let's read the turn off the vector part. Pull out the $\tfrac12$ and it's the quaternion of a single small turn with rotation vector

$$\mathbf a + \mathbf b + \tfrac12\,\mathbf a\times\mathbf b$$

Adding the two increments, which is what $\Delta\boldsymbol\theta = \int\boldsymbol\omega_b\,dt$ does, gets the first two terms and loses the cross product. That's second order in the angles, so for small turns it's small, but it's the part that makes the order matter: swap $\mathbf a$ and $\mathbf b$ and it changes sign.

:::think
The cross term is easiest to see with turns that aren't small at all. Rotate $90°$ about $x$, then $90°$ about $y$. Adding the rotation vectors would give $(90°, 90°, 0)$, a single turn of $127°$ about $(1,1,0)/\sqrt2$. Work out the real composite with the quaternion product. Does it contain any rotation about $z$?

---

Both turns are $90°$, so both quaternions are built on $45°$, with $c = \cos45° = s = \sin45° = 0.7071$. In $[c, (s,0,0)]\otimes[c, (0,s,0)]$ the axes are perpendicular, so the scalar part is just $c^2 = 0.5$, and the vector part is $c\,(0,s,0) + c\,(s,0,0) + (s,0,0)\times(0,s,0) = (0.5,\ 0.5,\ 0.5)$, the last $0.5$ coming from $\hat{\mathbf x}\times\hat{\mathbf y} = \hat{\mathbf z}$. A scalar part of $0.5$ is $\cos(\theta/2)$ with $\theta = 120°$, so the composite is a turn of $120°$ about $(1,1,1)/\sqrt3$.

It has a $z$ component, although nothing ever turned about $z$. Adding the increments misses that completely, and gets the angle wrong too.
:::

## When the lost turns pile up

In flight the turns are tiny, and their cross terms matter because of a motion, called coning, that produces them with the same sign over and over, so that they pile up.

Picture the nose tracing a small circle, so that the body axis sweeps out a narrow cone, as in the figure. That happens when the pitch and the yaw oscillate at the same frequency a quarter-cycle apart, as they can on a vibrating vehicle. The pitch and yaw gyros each see a sinusoid that averages to zero. But the rate vector lies across the body axis and goes around with the motion, so each short increment points a little further around than the one before, and the cross product of two of them lies along the axis of the cone, with the same sign every time. So the pitch and yaw motion together carry a steady turn about the cone axis, which on a narrow cone is nearly the roll axis. In true coning the roll gyro reads a small steady rate that exactly cancels it, and the attitude, on average, goes nowhere.

::figure[Coning. The nose sweeps a small cone while the angular velocity, lying almost entirely across the body axis, turns around with it. The pitch and yaw gyros see sinusoids a quarter-cycle apart, and the turns they describe don't commute.]{src="figures/angular-velocity-kinematics-coning.svg" alt="A body axis tilted by a small angle from a fixed cone axis, with its tip tracing a circle around it. Ghost positions of the body axis are drawn around the cone. The angular velocity vector lies nearly perpendicular to the body axis and rotates around with the motion."}

Now the algorithm. It multiplies each interval's increment onto the last, so the cross terms *between* intervals are in the quaternion product and come out right. But inside each interval the IMU has already done its integral, and an integral is a sum, so the cross terms *within* the interval were thrown away before the computer saw them. The missing piece has the same sign in every cycle, so the computed attitude rolls steadily away from the truth. This is **coning error**, the phantom turn from the start of the lesson: a drift that comes from the arithmetic and not from anything the vehicle did.

The cure is to put the cross term back. The standard correction in the rule below combines the increments from two halves of each interval with their cross product. Its coefficient is $\tfrac23$ rather than our $\tfrac12$, because it also allows for the rate changing linearly within each interval, which I won't derive here.

:::rule[How flight software keeps it small]
- Run the attitude update fast, at hundreds of hertz to kilohertz, so that each increment is small. For a simple first-order update the coning error falls roughly as the square of the interval.
- Use a coning correction, combining successive sub-increments as $\Delta\boldsymbol\theta_1 + \Delta\boldsymbol\theta_2 + \tfrac23\,\Delta\boldsymbol\theta_1\times\Delta\boldsymbol\theta_2$ (the standard two-sample algorithm), which puts the cross term back.
- Renormalize the quaternion at every update.
- Bound whatever drift is left with an outside fix, from stars, the Sun or GPS, through an estimator such as the [Kalman filter](lesson:kalman-filter).
:::

```problem
id: coning-budget
level: 3
params:
  A: {range: [10, 30], step: 2}
  fv: {range: [6, 12], step: 1}
  N: {choice: [120, 150, 200]}
  b: {choice: [0.2, 0.3, 0.5, 1]}
derived:
  w0: rad(A)
  Om: 2 * pi * fv
  T: 1 / N
  miss: w0^2 * Om * T^3 / 12
  rate: w0^2 * Om * T^2 / 12
  drift: deg(rate) * 3600
  fold: drift / b
  Nn: N * sqrt(fold)
require: drift > 2.5 * b
prompt: |
  An engine shakes the shelf that a navigation unit is bolted to, and the unit's nose traces a small circle. The part of the angular velocity that lies across the nose has a steady size $\omega_0$ and goes around at a rate $\Omega$. The flight program takes one angle increment per interval $T$ from each gyro and applies it as a single turn, so it loses the cross term inside every interval.

  The two-sample rule in the lesson says how much that is. Split the interval into halves with increments $\Delta\boldsymbol\theta_1$ and $\Delta\boldsymbol\theta_2$, and the missing turn is $\tfrac23\,\Delta\boldsymbol\theta_1\times\Delta\boldsymbol\theta_2$.
steps:
  - ask: |
      How big a turn is lost in one interval? Take $\Omega T$ to be small, so that each half-interval increment is $\omega_0$ times its duration, and the second points a small angle further around than the first.
    lhs: \text{lost per interval}
    answer: w0^2 * Om * T^3 / 12
    vars: {w0: [0.1, 1], Om: [10, 100], T: [0.001, 0.02]}
    symbols: {w0: \omega_0, Om: \Omega}
    catch:
      - {answer: w0^2 * T^2 / 6, say: "That takes the two increments as square to each other. How far does the vector go around in half an interval?"}
      - {answer: w0^2 * Om * T^3 / 6, say: "How long is it from the middle of the first half to the middle of the second?"}
      - {answer: 2 * w0^2 * Om * T^3 / 3, say: "Each increment covers only half of the interval, and so does the step from one to the other."}
      - {answer: w0^2 * Om * T^2 / 12, say: "That's the rate of drift, per second. You want the angle lost in one interval."}
    hints:
      - Each half lasts $T/2$, so each increment has the size $\omega_0 T/2$.
      - The middles of the two halves are $T/2$ apart, and in that time the vector goes around by $\Omega T/2$.
    solution: |
      Each half-interval increment has the size $\omega_0 T/2$. From the middle of the first half to the middle of the second is a time $T/2$, so the second increment points $\Omega T/2$ further around, and the sine of that small angle is the angle itself. So

      $$\tfrac23\,\lvert\Delta\boldsymbol\theta_1\times\Delta\boldsymbol\theta_2\rvert = \tfrac23\left(\frac{\omega_0 T}{2}\right)^2\frac{\Omega T}{2} = \frac{\omega_0^2\,\Omega\,T^3}{12}$$
  - ask: |
      The pitch and yaw gyros each swing between $+{{A}}$ and $-{{A}}\,°/\text{s}$, a quarter cycle apart, ${{fv}}$ times a second. The program updates ${{N}}$ times a second. How fast does the computed attitude drift, in degrees per hour?
    answer: drift
    unit: °/h
    tolerance: 0.04
    hints:
      - Two sinusoids a quarter cycle apart make a vector of constant size, so $\omega_0$ is the amplitude. It has to be in rad/s.
      - The same turn is lost in every interval, and there are ${{N}}$ intervals in a second.
    solution: |
      Two equal swings a quarter cycle apart are the two components of a vector of constant size going around in a circle, so $\omega_0 = {{A}}\,°/\text{s} \approx {{w0:.4f}}\,\text{rad/s}$, and $\Omega = 2\pi\times{{fv}} \approx {{Om:.2f}}\,\text{rad/s}$. The loss is the same in every interval, so divide it by $T$ to get a rate:

      $$\frac{\omega_0^2\,\Omega\,T^2}{12} = \frac{ {{w0:.4f}}^2 \times {{Om:.2f}} }{12 \times {{N}}^2} \approx {{rate:e3}}\,\text{rad/s}$$

      Times $180/\pi$ and $3{,}600$, that's ${{drift:3}}\,°/\text{h}$.
  - ask: |
      The gyros themselves are good to ${{b}}\,°/\text{h}$, and the arithmetic oughtn't to be worse than the gyros. At least how many updates a second does the program need, if nothing else changes?
    answer: Nn
    unit: Hz
    tolerance: 0.04
    hints:
      - How does the drift rate depend on $T$?
    solution: |
      The drift goes as $T^2$. It has to come down by a factor of ${{drift:3}}/{{b}} \approx {{fold:3}}$, so the interval has to shrink by the square root of that:

      $${{N}} \times \sqrt{ {{fold:3}} } \approx {{Nn:3}}\ \text{updates a second}$$

      I'd round up generously, since the shaking on the day may be worse than it was in the test. The other way out is to leave the update rate alone and have the gyros sampled twice as often, so that the correction term can be put in. That's usually cheaper, because it takes away nearly all of the error and not just a factor.
```

```problem
id: integrate-each-gyro
type: self
level: 3
prompt: |
  A colleague is writing the attitude software for a small sounding rocket. "It's simple," they say. "Three gyros, three angles. I add up the roll gyro and that's the roll, I add up the pitch gyro and that's the pitch, and the yaw gyro gives me the yaw. The gyros are good, the flight lasts a minute, and I don't need quaternions."

  You could argue. Or you could hand them the inertial unit and ask them to turn it over a few times on the table. Find a short series of quarter turns, each about one of the box's own axes, after which their program is plainly wrong and anybody can see it. Say what the program will show at the end and how the box will really be sitting. Then say when the simple method would have been good enough.
rubric:
  - Gives a definite series of quarter turns about the box's own axes, such as +90° about x, +90° about y, −90° about x
  - Says what the sums show (for that series 0°, 90°, 0°, so nose straight up) and where the box really is (flat, with its nose turned 90° to the right), and the two are plainly different
  - Gives the reason, that turns about different axes don't add, so each gyro's sum isn't the corresponding angle
  - Says when it would do, such as turning about one axis only, or all the angles staying small
solution: |
  Here's one with three turns. Start with the box flat on the table, nose away from you. Roll it a quarter turn to the right, so that its right side is down. Now turn it a quarter turn about its own $y$ axis, which at the moment points at the table, so the nose swings around to the right. Then roll it a quarter turn back to the left.

  The roll gyro has seen $+90^\circ$ and $-90^\circ$, which add up to nothing. The pitch gyro has seen $+90^\circ$, and the yaw gyro hasn't moved. So the program says roll 0, pitch $90^\circ$, yaw 0: the nose is pointing at the ceiling. The box is lying flat on the table with its nose turned to the right, a pure change of heading of $90^\circ$. The gyros were perfect, and it took ten seconds.

  The sums go wrong because the axes move with the box. When it made the "pitch" turn, its pitch axis was vertical, so that turn was a change of heading. Finite turns about different axes don't add, and the quaternion product is what keeps the account properly.

  Adding up each gyro would do if the rocket only ever turned about one axis, or if every angle stayed down to a few degrees, because the cross terms are then small. A sounding rocket usually spins about its long axis and tips over while it's spinning, and that's about the worst case there is for this method.
```

```problem
id: coning-explain
type: self
level: 3
prompt: |
  An IMU is tested on a vibration table that makes its nose trace a small circle: pitch and yaw oscillate at the same frequency, a quarter-cycle apart. Optical measurements show that the true attitude only oscillates, with no net drift. The gyros are perfect, but the flight algorithm, which updates at 50 Hz and treats each interval's angle increment as a rotation about a fixed axis, reports a steady roll drift. Explain where the drift comes from and what the team should change.
rubric:
  - Rotations do not commute, so small rotations about a moving axis combine into a rotation about the cone (roll) axis that the individual increments do not show; the gyro data are consistent with no net drift only when that cross-coupling is included exactly
  - A fixed-axis update misses the cross-coupling within each interval, always with the same sign, so the error accumulates as a steady drift (coning error)
  - The fixes are a higher update rate (the error shrinks roughly as the square of the interval), a coning correction using cross products of successive increments, renormalization, and external attitude fixes
solution: |
  The drift comes from the arithmetic, not from the table. Finite rotations don't commute, so pitch and yaw rates oscillating a quarter-cycle apart combine into an effective rotation about the roll axis. In exact coning motion the roll gyro reads a small steady rate that this cross-coupling exactly cancels, and that's why the true attitude only oscillates. The flight algorithm multiplies successive increments together, so it gets the cross-coupling *between* samples right. But it treats each interval's increment, the plain integral of the rate, as one turn about a fixed axis, and that throws away the cross-coupling *within* the interval. The part it misses has the same sign in every cycle, so the computed attitude drifts at a rate set by the update interval rather than by anything the IMU is doing. That's coning error.

  The cure is to put the cross term back. The team should update much faster (the error of a simple update falls roughly as the square of the interval) and use a coning-compensation algorithm that adds terms such as $\tfrac23\,\Delta\boldsymbol\theta_1\times\Delta\boldsymbol\theta_2$ from successive sub-increments. External attitude measurements then bound whatever drift remains.
```

:::recap
- The angular velocity in body axes, the body rates, drives the DCM through $\dot R = R\,[\boldsymbol\omega_b\times]$. Gyros measure the body rates.
- Euler-angle rates aren't body rates, and converting between them divides by $\cos\theta$, which is gimbal lock again.
- The quaternion obeys $\dot q = \tfrac12\,q\otimes[0,\boldsymbol\omega_b]$, a linear equation with no singularities.
- Strapdown integration multiplies the quaternion on the right by each measured angle increment and then renormalizes.
- A gyro bias makes the attitude drift linearly in time. Coning error comes from the arithmetic, and is kept small with fast updates and coning corrections.
:::
