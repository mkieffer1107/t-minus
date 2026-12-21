---
id: angular-velocity-kinematics
title: Angular Velocity and Attitude Kinematics
summary: How a flight computer turns gyro readings into an attitude, through the body rates, the quaternion rate equation and strapdown integration, and the two errors that creep in on the way.
minutes: 35
prereqs:
  - quaternions
  - numerical-integration
exercises:
  - quaternions
  - numerical-integration
objectives:
  - Define the angular velocity vector and tell body rates apart from Euler-angle rates
  - Use the quaternion kinematic equation
  - Integrate gyro measurements to propagate attitude
  - Explain coning error and why the integration rate matters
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

The roll axis is the body $x$ axis, $(1, 0, 0)$. The pitch axis was set before the roll, so when the body then rolls by $\phi$ about its nose, the pitch axis appears from the body to have turned by $-\phi$, to $(0,\ \cos\phi,\ -\sin\phi)$. With no roll that's the body's own $y$ axis, as it should be. The vertical has been tipped by both the pitch and the roll. Its body components are $R^{\mathsf T}$ applied to "down", $(0, 0, 1)$, which picks out the bottom row of $R$ from [rotations in 3-D](lesson:rotations-3d), $(-\sin\theta,\ \cos\theta\sin\phi,\ \cos\theta\cos\phi)$. Multiply each axis by its rate and add:

$$\boldsymbol\omega_b = \dot\phi\begin{pmatrix}1\\0\\0\end{pmatrix} + \dot\theta\begin{pmatrix}0\\ \cos\phi\\ -\sin\phi\end{pmatrix} + \dot\psi\begin{pmatrix}-\sin\theta\\ \cos\theta\sin\phi\\ \cos\theta\cos\phi\end{pmatrix} = \begin{pmatrix} \dot\phi - \dot\psi\sin\theta \\ \dot\theta\cos\phi + \dot\psi\cos\theta\sin\phi \\ -\dot\theta\sin\phi + \dot\psi\cos\theta\cos\phi \end{pmatrix}$$

Try it where you know the answer. With the wings and the nose level, $\phi = \theta = 0$, every sine vanishes and each gyro reads its own Euler rate, as we'd have guessed. Tilt the vehicle and the rates mix. The first row says that a vehicle pitched up and turning in heading sees part of that turn on its roll gyro, though it isn't rolling at all, and the first problem below puts numbers on it.

The figure shows why. The three axes about which the Euler angles turn aren't all perpendicular to one another, and as the nose rises toward the vertical, the yaw axis and the roll axis close up onto one line.

::figure[The three axes about which the Euler angles turn. The yaw axis is the vertical, the pitch axis is horizontal, and the roll axis is the nose. The vertical and the nose are $90° - \theta$ apart, so they aren't perpendicular, and at $\theta = 90°$ they coincide.]{src="figures/angular-velocity-kinematics-euler-axes.svg" alt="A rocket pitched nose-up. Three axes are drawn through it: the vertical, about which the yaw angle turns; a horizontal axis across the rocket, about which the pitch angle turns; and the rocket's nose axis, about which the roll angle turns. The angle between the vertical and the nose is marked 90 degrees minus theta."}

The gyros give us body rates, so to integrate Euler angles we'd need the relation the other way around. The second and third rows contain only $\dot\theta$ and $\dot\psi$, so they can be solved for those two (one of this lesson's practice problems does it), and then the first row gives $\dot\phi$:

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
  Write the yaw-angle rate $\dot\psi$ in terms of the roll angle `ph`, the pitch angle `th` and the body rates `wy` and `wz`. Then say at which pitch angle your expression fails.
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

## Coning: when the axis moves

The second kind of error is in the arithmetic, and it shows up when the axis moves during the interval. The update treats each angle increment as one turn about a fixed axis, and when the axis is really swinging around, that's wrong, because rotations don't commute. By how much?

The quaternion product will tell us. Take two small turns in succession about body axes, with rotation vectors $\mathbf a$ and then $\mathbf b$ (each the angle in radians times the axis). To first order each is $[1, \tfrac12\mathbf a]$, as we found for $q(t + dt)$, and the multiplication rule gives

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
