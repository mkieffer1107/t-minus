---
id: state-space
title: State Space and Systems of ODEs
summary: Any linear dynamics can be written as ẋ = Ax + Bu, and then the eigenvalues of A tell you how the system moves on its own, before you solve anything.
minutes: 105
prereqs:
  - second-order-odes
  - eigenvalues
  - rotational-dynamics
exercises:
  - eigenvalues
  - second-order-odes
  - rotational-dynamics
objectives:
  - Convert an $n$-th order ODE into first-order state-space form
  - Relate the eigenvalues of $A$ to stability, decay rates and oscillation
  - Read a phase portrait and identify its type
  - Write the solution of $\dot{\mathbf{x}} = A\mathbf{x}$ as a sum of eigenvector modes
  - Decide from the matrix whether a design is stable, how fast it settles and what limits it
practice:
  - finish-the-two-box-model
  - stuck-for-a-moment
  - heater-that-hunts
  - one-autopilot-for-the-climb
  - mode-weights
  - one-late-reading
  - it-was-coming-back
terms:
  - state-space
  - state-vector
  - phase-portrait
  - stability
  - system-matrix
  - input-matrix
notes: "Mass-spring-damper and the pendulum as running examples; point out that this is the form every
  simulator and flight computer uses. Widget: phase portrait of a 2x2 system with eigenvalue readout and
  draggable initial condition (state-phase-portrait). The test rocket's pitch double integrator is introduced here
  as the 'no spring, no damper' case; the door-closer example (x'' + 3x' + 2x = 0, x(0)=1) is solved again by
  Laplace transform in laplace-transform so the learner sees two methods agree."
---

The guidance computer of a launch vehicle doesn't carry a second-order differential equation around in its memory. What it carries is a short list of numbers: where the vehicle is, how fast it's going, which way it's pointing, how fast it's turning and how much it weighs. For a rigid rocket that comes to about fourteen numbers. Three are for position and three for velocity, four describe the attitude (as a [quaternion](lesson:quaternions)), three are the rates of turn, and one is the mass.

What makes the list worth keeping is this. If you know those numbers at one instant, and you know what the throttle and the gimbal will be told to do from then on, the rest of the flight is settled, and nothing else about the past matters. The list is called the **state**, and every simulator, autopilot and navigation filter in this book is written in the same shape: the rate of change of the state equals some function of the state. Getting a [[differential-equation|differential equation]] into that shape takes one small trick. And when the system is linear, the shape pays us back right away, because a small square table of numbers then tells us whether the system settles, rings or runs away, before we've solved anything.

## Naming the velocity

Let's start with the system from [the second-order lesson](lesson:second-order-odes), a mass on a spring with a damper, pushed by a force $F$:

$$m\ddot x + c\dot x + kx = F$$

What's awkward about it, if you want to step it forward in time a little at a time, is the $\ddot x$. To say where the mass goes next we need two things about it right now, where it is and how fast it's moving. Yet the equation is written as though there were only one unknown, $x$, with the velocity tucked inside it as a derivative. The fix is almost too simple: give the velocity a name of its own and treat it as a second unknown.

$$x_1 = x \qquad\qquad x_2 = \dot x$$

Now we have to say how fast each of the two changes. The first one is free. The rate of change of position is the velocity, and the velocity is $x_2$, true by definition: $\dot x_1 = x_2$. The second takes one line of algebra.

:::think
How fast does $x_2$ change? Write it with $x_1$, $x_2$, the force and the constants, and with no derivatives in it.

```formula
lhs: \dot x_2
answer: (F - k * x1 - c * x2) / m
vars: [x1, x2, F, m, c, k]
symbols: {x1: x_1, x2: x_2}
catch:
  - answer: F - k * x1 - c * x2
    say: That's the net force. You want the rate of change of the velocity.
  - answer: (F + k * x1 + c * x2) / m
    say: Those two terms change sign when you move them to the other side.
  - answer: F / m
    say: That's a free mass. The spring and the damper push on it too.
```

---

The rate of change of the velocity is $\ddot x$, and the original equation tells us what that is once we solve it for its highest derivative, by moving the spring and damper terms to the right-hand side and dividing by $m$:

$$\dot x_1 = x_2 \qquad\qquad \dot x_2 = -\frac{k}{m}\,x_1 - \frac{c}{m}\,x_2 + \frac{1}{m}\,F$$
:::

So one second-order equation has become two first-order ones, and nothing has been lost, since the second is just the original equation rearranged. Look at the right-hand sides. Each is a sum of multiples of $x_1$, $x_2$ and $F$, and that's exactly what a matrix times a vector produces. Stack the two equations and the matrix appears:

$$\frac{d}{dt}\begin{bmatrix} x_1 \\ x_2 \end{bmatrix} = \begin{bmatrix} 0 & 1 \\ -k/m & -c/m \end{bmatrix}\begin{bmatrix} x_1 \\ x_2 \end{bmatrix} + \begin{bmatrix} 0 \\ 1/m \end{bmatrix} F$$

Multiply it out row by row and you get the two equations back. The top row of the matrix, $[0\ \ 1]$, just picks out $x_2$. The bottom row holds the spring and the damper.

:::key[State-space form]
$$\dot{\mathbf{x}} = A\mathbf{x} + B\mathbf{u}$$

Here $\mathbf{x}$ is the [[state-vector]], and $\mathbf{u}$ holds the inputs, which are the commands we give or the disturbances that act on the system. $A$ is the [[system-matrix]] and $B$ the [[input-matrix]]. The rate of change of the state is what the system does by itself, $A\mathbf{x}$, plus what the inputs do to it, $B\mathbf{u}$.
:::

Writing dynamics this way is called [[state-space]] form. If you'd like the bottom row in the notation of the second-order lesson, put in $k/m = \omega_n^2$ and $c/m = 2\zeta\omega_n$, and it becomes $[-\omega_n^2,\ -2\zeta\omega_n]$.

```problem
id: stiffness-entry
level: 1
quick: true
params:
  m: {range: [2, 20], step: 2}
  c: {range: [4, 40], step: 4}
  k: {range: [50, 500], step: 50}
derived:
  a21: -k / m
  a22: -c / m
prompts:
  - |
    A mass of ${{m}}\,\text{kg}$ sits on a spring of stiffness ${{k}}\,\text{N/m}$ with a damper of ${{c}}\,\text{N·s/m}$. With states $x_1 = x$ and $x_2 = \dot x$, the system matrix is $A = \begin{bmatrix} 0 & 1 \\ A_{21} & A_{22} \end{bmatrix}$. What is $A_{21}$?
  - |
    Put ${{m}}\,\ddot x + {{c}}\,\dot x + {{k}}\,x = F$ (SI units) into state-space form with $x_1 = x$ and $x_2 = \dot x$. What number goes in the bottom-left corner of $A$?
answer: a21
unit: 1/s²
hints:
  - Solve the equation for $\ddot x$. The bottom row of $A$ holds the coefficients of $x_1$ and $x_2$ in what you get.
solution: |
  First solve for the highest derivative, by moving the spring and damper terms across and dividing by the mass:

  $$\ddot x = -\frac{ {{k}} }{ {{m}} }\,x - \frac{ {{c}} }{ {{m}} }\,\dot x + \frac{F}{ {{m}} }$$

  The rate of change of $x_2$ is $\ddot x$, so the bottom row of $A$ is just the two coefficients in that expression, the one on $x_1 = x$ and the one on $x_2 = \dot x$:

  $$A = \begin{bmatrix} 0 & 1 \\ {{a21}} & {{a22}} \end{bmatrix}$$

  That makes $A_{21} = -k/m = {{a21}}\,\text{s}^{-2}$. The minus sign is the spring pulling the mass back.
```

## The state as a point in a plane

There's a picture that goes with this form, and I find it the most useful way to think about it. With two states, the state at any instant is a single point in a plane, position across and velocity up. The right-hand side $A\mathbf{x} + B\mathbf{u}$ is a vector too, so it attaches an arrow to that point, saying which way the point moves next and how fast. Take its two components in turn. The horizontal one is $\dot x_1 = x_2$, the velocity itself, so whenever the point is above the axis the arrow leans right, and whenever it's below, the arrow leans left. The vertical one is $\dot x_2$, the force on the mass divided by the mass. A solution of the differential equation is then nothing more than the curve the point traces as it keeps following its arrow.

::figure[The state of a mass on a spring with a damper is a point in the plane of position and velocity. The equation gives the arrow at that point, and following the arrows traces a curve that spirals into the origin, where the mass sits at rest at its equilibrium position.]{src="figures/state-space-state-point.svg" alt="Axes labeled x1 (position) and x2 (velocity). A curve spirals clockwise into the origin. At one point on it, a dot marks the present state, with an arrow along the curve; the arrow is split into a horizontal part labeled x1-dot equals x2 and a vertical part labeled x2-dot equals minus k over m x1 minus c over m x2."}

So what exactly belongs in the state? It's the smallest set of numbers that, together with the inputs from now on, determines the future. That's the same list as the initial conditions the equation asks for, and it has to be. The initial conditions are what you need to start a solution off, and any instant can be treated as a start. An $n$-th order equation needs $n$ of them, so it has $n$ states: the variable and its first $n - 1$ derivatives. The derivative of each state is simply the next state down the list, except for the last one, whose derivative comes from the equation itself.

:::think
The vehicle of the control lessons is a small test rocket with a single engine, which takes off and lands vertically and steers by gimbaling, that is, tilting, its engine. Tilt the engine by a small angle $\delta$, and the thrust $F$, acting a distance $\ell$ behind the center of mass, makes a torque $F\ell\,\delta$. If we ignore the air, the pitch angle $\theta$ obeys

$$I\ddot\theta = F\ell\,\delta$$

Take $\theta$ and $\omega = \dot\theta$ as the states and the gimbal angle $\delta$ as the input. What are $A$ and $B$?

---

The two first-order equations are $\dot\theta = \omega$, by definition, and $\dot\omega = (F\ell/I)\,\delta$, which is the pitch equation divided by $I$. So

$$\frac{d}{dt}\begin{bmatrix}\theta \\ \omega\end{bmatrix} = \begin{bmatrix} 0 & 1 \\ 0 & 0\end{bmatrix}\begin{bmatrix}\theta \\ \omega\end{bmatrix} + \begin{bmatrix} 0 \\ F\ell/I \end{bmatrix}\delta$$

Put in the test rocket's numbers at full thrust, $30\,\text{kN}$ on a lever arm of $3.0\,\text{m}$ with a moment of inertia of $9{,}000\,\text{kg·m}^2$, and $F\ell/I = 30{,}000 \times 3.0 / 9{,}000 = 10\,\text{s}^{-2}$. One degree of gimbal gives a pitch acceleration of ten degrees per second squared.

Now look at the bottom row of $A$. It's two zeros. There's no spring pulling the rocket back to vertical and no damper slowing its turning, so a tilted rocket left to itself stays tilted, and a turning one keeps turning. Whatever keeps it flying straight has to come in through $B$, and how to arrange that is the subject of [the Control part](lesson:feedback).
:::

:::rule[Why engineers use this form]
A numerical integrator wants exactly one thing from us: a function that takes the state and hands back its rate of change. A control law is a rule for choosing $\mathbf{u}$ from $\mathbf{x}$, and a navigation filter keeps a running estimate of $\mathbf{x}$. Write the dynamics once, as a function from the state to its rate of change, and all three can use it, whether the system has two states or two hundred.
:::

```problem
id: third-order-entry
level: 1
params:
  a: {int: [2, 9]}
  b: {int: [11, 30]}
  c: {int: [40, 90]}
derived:
  ans: -b
prompt: |
  A valve actuator is modeled by the third-order equation

  $$\dddot y + {{a}}\,\ddot y + {{b}}\,\dot y + {{c}}\,y = u$$

  With states $x_1 = y$, $x_2 = \dot y$, $x_3 = \ddot y$, the system matrix $A$ is 3×3. What is the entry $A_{32}$ (third row, second column)?
answer: ans
hints:
  - The first two rows only say that the derivative of each state is the next state. The third row is the equation solved for $\dddot y$.
solution: |
  Three states give three first-order equations. The first two come free, since each just says that the derivative of one state is the next one. The third is the equation solved for its highest derivative, $\dddot y$:

  $$\dot x_1 = x_2 \qquad \dot x_2 = x_3 \qquad \dot x_3 = -{{c}}\,x_1 - {{b}}\,x_2 - {{a}}\,x_3 + u$$

  $$A = \begin{bmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ -{{c}} & -{{b}} & -{{a}} \end{bmatrix}$$

  The entry in row 3, column 2 is the one that multiplies $x_2 = \dot y$, so $A_{32} = {{ans}}$. Notice that the coefficients sit along the bottom row in reverse order, with the one on $y$ first.
```

```problem
id: pitch-state-equation
type: expression
level: 2
vars: {theta: [-0.3, 0.3], omega: [-1, 1], delta: [-0.15, 0.15], I: [1000, 20000], k: [1000, 50000], c: [100, 5000], b: [10000, 100000]}
prompt: |
  A rocket with fins has an aerodynamic restoring torque $-k\theta$ and aerodynamic damping $-c\dot\theta$, plus a control torque $b\,\delta$ from its gimbal:

  $$I\ddot\theta = -k\theta - c\dot\theta + b\,\delta$$

  With states $\theta$ and $\omega = \dot\theta$, write the right-hand side of the equation $\dot\omega = \dots$ in terms of the states, the gimbal angle and the constants.
lhs: \dot\omega
answer: (b*delta - k*theta - c*omega)/I
catch:
  - {answer: b*delta - k*theta - c*omega, say: "That's the torque. Divide it by what resists the turning."}
  - {answer: (b*delta + k*theta + c*omega)/I, say: "The fins push the rocket back and the damping resists its turning. Which signs do those have?"}
answerTex: \frac{b\,\delta - k\,\theta - c\,\omega}{I}
hints:
  - $\dot\omega$ is $\ddot\theta$. Divide the whole equation by $I$ and write $\omega$ in place of $\dot\theta$.
solution: |
  The rate of change of $\omega$ is $\ddot\theta$, so all we have to do is divide the pitch equation by $I$ and write $\omega$ wherever $\dot\theta$ appears:

  $$\dot\omega = \frac{-k\,\theta - c\,\omega + b\,\delta}{I}$$

  Together with $\dot\theta = \omega$, that's the whole state-space model:

  $$A = \begin{bmatrix} 0 & 1 \\ -k/I & -c/I \end{bmatrix} \qquad B = \begin{bmatrix} 0 \\ b/I \end{bmatrix}$$

  It's the mass-spring-damper again, with the moment of inertia standing where the mass was, the fins' restoring torque as the spring and their damping as the damper.
```

```problem
id: stuck-for-a-moment
level: 3
params:
  F: {range: [22, 30], step: 1}
  l: {choice: [2.8, 3, 3.2]}
  I: {range: [8000, 10000], step: 500}
  d0: {range: [1.5, 3.5], step: 0.5}
  dm: {choice: [6, 8]}
  T: {range: [0.6, 1.3], step: 0.1}
  q: {choice: [0.7, 0.8, 1.25, 1.4]}
derived:
  b: F * 1000 * l / I
  acc: b * d0
  th1: acc * T ^ 2 / 2
  w1: acc * T
  back: b * dm
  th2: w1 ^ 2 / (2 * back)
  peak: th1 + th2
  lim: round(q * peak)
  room: lim - peak
require: [peak > 5, peak < 24, abs(room) > 0.8]
prompt: |
  A small rocket climbs straight up on one engine that gives ${{F}}\,\text{kN}$ and can be tilted to steer. The engine pivots ${{l}}\,\text{m}$ below the center of mass, and the moment of inertia about the pitch axis is ${{I}}\,\text{kg·m}^2$. The climb is slow, so leave the air out of it.

  The steering sticks, with the engine tilted ${{d0}}^\circ$ to one side, and it stays stuck for ${{T:.1f}}\,\text{s}$. Then it comes free, and the autopilot at once puts the engine over to its stop on the other side, ${{dm}}^\circ$, and holds it there until the rocket has stopped turning.

  If the rocket ever leans more than ${{lim}}^\circ$ the flight is lost. By how many degrees does it stay inside that? Make it negative if the flight is lost.
answer: room
unit: °
abs: 0.35
hints:
  - What are the two numbers that describe the rocket at the moment the steering comes free? You need both.
  - The pitch acceleration is $(F\ell/I)\,\delta$, with nothing pulling the rocket back to vertical. [Rotational dynamics](lesson:rotational-dynamics) has the argument.
solution: |
  Nothing in this rocket pulls it back toward vertical, and nothing slows its turning, so $\ddot\theta = (F\ell/I)\,\delta$ is the whole story. Here

  $$\frac{F\ell}{I} = \frac{ {{F}} \times 1{,}000 \times {{l}} }{ {{I}} } \approx {{b:4}}\,\text{s}^{-2}$$

  so each degree of tilt of the engine turns the rocket by that many degrees per second squared. (With angles this small the sine of the tilt is the tilt.)

  While it's stuck the acceleration is ${{b:4}} \times {{d0}} \approx {{acc:4}}^\circ/\text{s}^2$. When it comes free, the state is an angle and a rate:

  $$\theta = \tfrac12 \times {{acc:4}} \times {{T:.1f}}^2 \approx {{th1:3}}^\circ, \qquad \omega = {{acc:4}} \times {{T:.1f}} \approx {{w1:4}}^\circ/\text{s}$$

  The rate is what makes the trouble, because the rocket goes on leaning farther while the engine brings it to a stop. At ${{dm}}^\circ$ the other way it slows at ${{b:4}} \times {{dm}} \approx {{back:4}}^\circ/\text{s}^2$, and stopping takes

  $$\frac{\omega^2}{2 \times {{back:4}} } \approx {{th2:3}}^\circ$$

  more. The worst lean is ${{peak:3}}^\circ$, which is ${{room:.1f}}^\circ$ inside the limit of ${{lim}}^\circ$, or past it if that's negative. And the rocket is still leaning when it stops turning, so the job of bringing it upright has only begun.
```

## What the eigenvalues of A say

Now switch the input off and ask what the system does on its own, $\dot{\mathbf{x}} = A\mathbf{x}$. You've met this question in [the eigenvalues lesson](lesson:eigenvalues), and I'll go through the argument again here, because the rest of this lesson stands on it.

With one variable, $\dot x = ax$ has the solution $x = x_0e^{at}$. So the natural first guess for a vector is the same shape: some fixed direction $\mathbf{v}$, scaled up or down by an exponential,

$$\mathbf{x}(t) = \mathbf{v}\,e^{\lambda t}$$

Does it work? Put it into $\dot{\mathbf{x}} = A\mathbf{x}$ and see. On the left, differentiating brings down a factor of $\lambda$, so we get $\lambda\mathbf{v}\,e^{\lambda t}$. On the right, $A$ acts only on the constant vector, which gives $A\mathbf{v}\,e^{\lambda t}$. The exponential is never zero, so we can cancel it from both sides, and what's left is

$$A\mathbf{v} = \lambda\mathbf{v}$$

That's the [[eigenvalue]] equation. So the guess works exactly when $\mathbf{v}$ is an [[eigenvector]] of $A$ and $\lambda$ is the eigenvalue that goes with it. Each eigenvector is a direction in state space along which the system moves as a pure exponential, called a [[mode]], and its eigenvalue is the growth rate of that mode. The eigenvalues themselves are the roots of $\det(A - \lambda I) = 0$.

:::think
For the mass-spring-damper, $A = \begin{bmatrix} 0 & 1 \\ -\omega_n^2 & -2\zeta\omega_n \end{bmatrix}$. Work out $\det(A - \lambda I)$. Where have you seen the result before?

```formula
lhs: \det(A - \lambda I)
answer: lambda^2 + 2 * zeta * wn * lambda + wn^2
vars: [lambda, zeta, wn]
symbols: {lambda: \lambda, wn: \omega_n}
catch:
  - answer: lambda^2 + 2 * zeta * wn * lambda - wn^2
    say: Check the sign of the last term. You subtract the product of the other two corners, and one of them is already negative.
  - answer: -lambda^2 - 2 * zeta * wn * lambda + wn^2
    say: Check the first product. Both of its factors are negative.
  - answer: wn^2
    say: That's the determinant of A. Take lambda off both diagonal entries first.
```

---

Take $\lambda$ off both diagonal entries, then multiply the diagonal and take away the product of the other two corners:

$$\det\begin{bmatrix} -\lambda & 1 \\ -\omega_n^2 & -2\zeta\omega_n - \lambda \end{bmatrix} = (-\lambda)(-2\zeta\omega_n - \lambda) - (1)(-\omega_n^2) = \lambda^2 + 2\zeta\omega_n\lambda + \omega_n^2$$

Set that to zero and it's the [[characteristic-equation]] of the original second-order equation, term for term, with $\lambda$ where the second-order lesson wrote $s$. So the eigenvalues of $A$ are the characteristic roots, and we've computed nothing new. What state space gives us is the view from a step further back: the characteristic roots of an ODE were all along a special case of something every square matrix has.
:::

So everything we know about characteristic roots carries over, and now it applies to systems of any size, not only to ones that started life as a single second-order equation. To read a mode, split its eigenvalue into a real and an imaginary part, $\lambda = a + jb$, and the exponential splits with it, $e^{\lambda t} = e^{at}\,e^{jbt}$. The second factor has magnitude 1 for all time, and all it does is turn. The first one sets the size. So each eigenvalue tells us two separate things about its mode.

The real part sets the envelope. If $\operatorname{Re}\lambda < 0$ the mode decays, with [[time-constant]] $\tau = 1/|\operatorname{Re}\lambda|$, and if $\operatorname{Re}\lambda > 0$ it grows without limit.

The imaginary part sets the oscillation. Complex eigenvalues of a real matrix come in conjugate pairs, $a \pm jb$, and each pair combines into one real oscillation, $e^{at}\cos(bt + \phi)$, at angular frequency $b = |\operatorname{Im}\lambda|$. For the mass-spring-damper these are numbers you already know. The second-order lesson wrote its roots as $s = -\sigma \pm j\omega_d$, so $a$ is minus the decay rate $\sigma = \zeta\omega_n$, and $b$ is the damped frequency $\omega_d$.

Any free motion of the system is a sum of its modes. We'll show that at the end of the lesson, by splitting the starting state along the eigenvectors, so take it on trust for a few pages. A sum dies away exactly when every one of its terms does, and that gives the test we'll use for the rest of the course.

:::key[Stability]
The system $\dot{\mathbf{x}} = A\mathbf{x}$ is **stable**, meaning that every solution decays to zero, exactly when every eigenvalue of $A$ has a negative real part. A single eigenvalue with a positive real part is enough to make almost every solution grow without bound.
:::

The "almost" is there because a start with nothing at all along the growing mode never picks any up, though the smallest nudge would give it some. This is what [[stability]] will mean from here on. Eigenvalues that sit exactly on the imaginary axis are the borderline case: an undamped oscillator rings forever, neither growing nor dying away.

## Stability from the trace and determinant

For a 2×2 matrix we don't even need the eigenvalues themselves. Take a general one, $A = \begin{bmatrix} p & q \\ r & s \end{bmatrix}$, and expand $\det(A - \lambda I)$. It's $(p - \lambda)(s - \lambda) - qr$, and multiplying out gives $\lambda^2 - (p + s)\lambda + (ps - qr)$. The $p + s$ in the middle is the trace, the sum of the diagonal entries, and the constant is the determinant, so

$$\lambda^2 - (\operatorname{tr}A)\,\lambda + \det A = 0$$

which is the shortcut from the eigenvalues lesson. Now set it beside the way any quadratic with leading coefficient 1 can be written in terms of its roots $\lambda_1$ and $\lambda_2$, which is $(\lambda - \lambda_1)(\lambda - \lambda_2) = \lambda^2 - (\lambda_1 + \lambda_2)\lambda + \lambda_1\lambda_2$. Match the terms, and the sum of the eigenvalues is the trace and their product is the determinant.

That's enough to settle stability, because there are only two possibilities. If the eigenvalues are real, a positive product means they have the same sign, and then a negative sum means that sign is minus. If they're a complex pair $a \pm jb$, their product is $(a + jb)(a - jb) = a^2 + b^2$, which is positive whatever $a$ and $b$ are, and their sum is $2a$, so a negative trace is the same thing as a negative real part. Either way, both real parts are negative exactly when

$$\operatorname{tr}A < 0 \qquad\text{and}\qquad \det A > 0$$

Try it on the mass-spring-damper. The trace is $-c/m$, and the determinant is $0\cdot(-c/m) - (1)(-k/m) = k/m$. So the conditions read $-c/m < 0$ and $k/m > 0$, positive damping and positive stiffness: the damper has to take energy out and the spring has to pull back. That's what you'd have said without any algebra, which is reassuring.

And the test rocket? Its $A$ has trace 0 and determinant 0, so both its eigenvalues are zero, and it fails the test. But it doesn't fail in the usual way, by running off exponentially. It drifts. Give it any pitch rate and its angle grows steadily, in a straight line, for as long as you care to wait.

```problem
id: finish-the-two-box-model
level: 1
params:
  C1: {range: [20, 40], step: 2}
  C2: {range: [6, 12], step: 1}
  K1: {range: [3, 7], step: 0.5}
  K2: {range: [2, 5], step: 0.5}
derived:
  p: sig(3.6 * K1 / C1, 4)
  q: sig(3.6 * K1 / C2, 4)
  s: sig(3.6 * (K1 + K2) / C2, 4)
  a11: -p
  a22: -s
  tr: -(p + s)
  det: p * s - p * q
  disc: sqrt(tr ^ 2 / 4 - det)
  l2: tr / 2 - disc
  l1: det / l2
  l1m: -l1
  half: tr / 2
  t: 4 / l1m
prompt: |
  This one is half done, and you finish it.

  A satellite's battery (heat capacity ${{C1}}\,\text{kJ/K}$) is bolted to a plate (${{C2}}\,\text{kJ/K}$). Heat passes between the two at ${{K1}}\,\text{W}$ for each degree of difference, and from the plate into the satellite's cold frame at ${{K2}}\,\text{W}$ for each degree. Every time the load on the battery changes, both temperatures drift to new values, and the ground crew wants to know how long to wait before believing them. Four time constants of the slower mode will do.

  **First,** measure both temperatures from the values they're heading for, and balance the heat of each part:

  $$C_1\dot T_1 = -K_1(T_1 - T_2), \qquad C_2\dot T_2 = K_1(T_1 - T_2) - K_2T_2$$

  **Second,** take $T_1$ and $T_2$ as the states, divide by the heat capacities, and work in hours:

  $$A = \begin{bmatrix} {{a11:4}} & {{p:4}} \\ {{q:4}} & {{a22:4}} \end{bmatrix}\ \text{h}^{-1}$$

  **Third,** find the two eigenvalues, and from them the wait.
answer: t
unit: h
tolerance: 0.04
hints:
  - The trace is the sum of the two eigenvalues and the determinant is their product.
  - Which eigenvalue belongs to the slower mode, the one near zero or the one far from it?
solution: |
  The trace is ${{tr:4}}$ and the determinant is $({{a11:4}})({{a22:4}}) - ({{p:4}})({{q:4}}) \approx {{det:4}}$, so

  $$\lambda = \frac{ {{tr:4}} }{2} \pm \sqrt{\left(\frac{ {{tr:4}} }{2}\right)^2 - {{det:4}} } \approx {{half:4}} \pm {{disc:4}}$$

  The slow mode is the one near zero, where two nearly equal numbers are subtracted, and that's a good way to lose your figures. It's safer to take the other root, ${{l2:4}}$, and use the fact that the product is the determinant: the slow one is ${{det:4}}/({{l2:4}}) \approx {{l1:4}}\,\text{h}^{-1}$. So

  $$4\tau = \frac{4}{ {{l1m:4}} } \approx {{t:3}}\,\text{h}$$

  The plate follows the battery quickly, and the battery takes its time. A crew that reads the temperatures after an hour or two would see them drifting only slowly and might think they'd settled.
```

```problem
id: heater-that-hunts
level: 2
params:
  C: {range: [1.5, 4], step: 0.5}
  K: {range: [0.6, 1.4], step: 0.2}
  Kp: {range: [3, 7], step: 0.5}
  mult: {choice: [3, 4, 5, 6, 8]}
  Pm: {range: [40, 90], step: 10}
  dT: {choice: [5, 6, 8]}
derived:
  tot: K + Kp
  kmax: tot ^ 2 / (4000 * C)
  Ki: sig(mult * kmax, 2)
  w0: Ki / (1000 * C)
  sg: tot / (2000 * C)
  w02: 1e6 * w0
  sg2: 1e6 * sg ^ 2
  w: sqrt(w0 - sg ^ 2)
  wk: 1000 * w
  per: 2 * pi / w / 60
  Kn: Pm / dT
  tn: K + Kn
  ts: 2000 * C / tn
  tau: ts / 60
prompt: |
  An instrument in space sits on a plate that's kept warm by a small heater. Call $y$ the amount by which the plate is warmer than it should be. The plate stores $C$ joules for each degree and loses heat at $K$ watts for each degree. The electronics add heater power for two reasons, $-K_p\,y$ for the error now, and $-K_i\,z$ for the error that has piled up, where $z$ is the running total of $y$ over time, $\dot z = y$. With both measured from the values they settle to,

  $$C\,\dot y = -K\,y - K_p\,y - K_i\,z$$

  The temperature has been swinging up and down for hours after every disturbance.
steps:
  - ask: |
      The states are $z$ and $y$. Find the largest $K_i$ for which a disturbance dies away without any swinging.
    lhs: K_i
    answer: (K + Kp) ^ 2 / (4 * C)
    vars: {K: [0.5, 2], Kp: [2, 8], C: [1, 5]}
    symbols: {Kp: K_p}
    catch:
      - {answer: Kp ^ 2 / (4 * C), say: "The heater isn't the only thing that brings the plate back. What else is multiplied by y?"}
      - {answer: (K + Kp) ^ 2 / C, say: "Look at the quadratic formula again. What multiplies the determinant under the root?"}
      - {answer: (K + Kp) / (2 * C), say: "That's how fast the swing dies away. When does the swinging itself stop?"}
    hints:
      - Write $\dot z$ and $\dot y$ as a matrix times $(z, y)$. What are its trace and determinant?
      - Swinging means complex eigenvalues. Where's the border?
    solution: |
      The rate of change of $z$ is $y$, and the plate's own equation gives $\dot y$, so

      $$\frac{d}{dt}\begin{bmatrix} z \\ y \end{bmatrix} = \begin{bmatrix} 0 & 1 \\ -K_i/C & -(K + K_p)/C \end{bmatrix}\begin{bmatrix} z \\ y \end{bmatrix}$$

      It's a mass, a spring and a damper, with $K_i$ for the spring. The eigenvalues are real as long as $(\operatorname{tr}A)^2 \ge 4\det A$, which here says $(K + K_p)^2/C^2 \ge 4K_i/C$, so

      $$K_i \le \frac{(K + K_p)^2}{4C}$$
  - ask: |
      The plate has $C = {{C}}\,\text{kJ/K}$ and $K = {{K}}\,\text{W/K}$, and somebody has set $K_p = {{Kp}}\,\text{W/K}$ and $K_i = {{Ki}}\,\text{W/(K·s)}$. How long is one full swing of the temperature, in minutes?
    answer: per
    unit: min
    tolerance: 0.03
    hints:
      - The imaginary part of the eigenvalues is the angular frequency.
    solution: |
      The most it could stand without swinging is ${{tot}}^2/(4 \times {{C}} \times 1{,}000) \approx {{kmax:3}}$, and it's been given ${{Ki}}$, so it swings. The eigenvalues are half the trace plus or minus $j\omega$, with

      $$\omega = \sqrt{\det A - \left(\tfrac12\operatorname{tr}A\right)^2} \approx \sqrt{ {{w02:4}} - {{sg2:4}} } \times 10^{-3} \approx {{wk:3}} \times 10^{-3}\,\text{rad/s}$$

      One swing takes $2\pi/\omega$, which is about ${{per:3}}$ minutes.
  - ask: |
      You may set both gains again. The heater can give at most ${{Pm}}\,\text{W}$ on top of what it takes to hold the temperature, and at switch-on the plate may be ${{dT}}$ degrees too cold, with nothing piled up in $z$ yet. You mustn't ask the heater for more than it has. Take the largest $K_p$ that allows, and the largest $K_i$ that doesn't swing. With what time constant does a disturbance die away, in minutes?
    answer: tau
    unit: min
    tolerance: 0.03
    hints:
      - At switch-on only one of the two terms asks for anything.
      - At the border both eigenvalues are half the trace.
    solution: |
      At switch-on $z = 0$, so the whole demand is $K_p$ times the error, and $K_p$ can be at most ${{Pm}}/{{dT}} \approx {{Kn:4}}\,\text{W/K}$. With $K_i$ at the border the two eigenvalues are equal, and both are half the trace:

      $$\lambda = -\frac{K + K_p}{2C}, \qquad \tau = \frac{2C}{K + K_p} = \frac{2 \times {{C}} \times 1{,}000}{ {{K}} + {{Kn:4}} } \approx {{ts:3}}\,\text{s}$$

      or about ${{tau:3}}$ minutes. Turning $K_i$ up past that border would never have made it quicker, since $K_i$ isn't in the trace. What sets the pace is $K_p$, and what limits $K_p$ is the size of the heater.
```

```problem
id: one-autopilot-for-the-climb
level: 3
cases:
  - {ok: 1, f: 0.5, verdict: "All three are positive, so the rocket is stable the whole way up. The damping is best at Max-Q, oddly enough. The air is undoing most of the autopilot's pull there, so the same rate term goes further. Don't take comfort in it, though. The air cancels about half of that pull at Max-Q, far more than at the other two moments, so that's where there's least to spare."}
  - {ok: 1, f: 0.65, verdict: "All three are positive, so the rocket is stable the whole way up. The damping is best at Max-Q, oddly enough. The air is undoing most of the autopilot's pull there, so the same rate term goes further. Don't take comfort in it, though. The air cancels about two thirds of that pull at Max-Q, far more than at the other two moments, so that's where there's least to spare."}
  - {ok: 0, f: 1.25, verdict: "At Max-Q it's negative. There the air pushes the rocket over harder than the autopilot pulls it back, one eigenvalue is positive, and the rocket is lost. So the answer is 0, however good the damping is at the other two moments. A larger rate gain won't help either, because the rate gain isn't in the determinant. The angle gain has to go up."}
params:
  b1: {range: [3, 5], step: 0.2}
  b2: {range: [4.6, 6], step: 0.2}
  b3: {range: [3, 6], step: 0.2}
  a1: {range: [0.1, 0.4], step: 0.1}
  a3: {range: [0.1, 0.3], step: 0.1}
  Kp: {range: [0.6, 1], step: 0.1}
  Kd: {range: [0.4, 0.6], step: 0.05}
derived:
  a2: round(f * b2 * Kp, 1)
  D1: b1 * Kp - a1
  D2: b2 * Kp - a2
  D3: b3 * Kp - a3
  z1: b1 * Kd / (2 * sqrt(D1))
  z3: b3 * Kd / (2 * sqrt(D3))
  low: min(z1, z3)
  ans: ok * low
require: abs(z1 - z3) > 0.02
prompt: |
  A rocket without fins tends to tip over in the air. Its autopilot tilts the engine by $\delta = -K_p\theta - K_d\dot\theta$, and the pitch angle obeys

  $$\ddot\theta = a\,\theta + b\,\delta$$

  where $a$ comes from the air and $b$ from the thrust. Both change during the climb:

  | | $a$ in $\text{s}^{-2}$ | $b$ in $\text{s}^{-2}$ |
  |:--|:--:|:--:|
  | Just after liftoff | ${{a1:.1f}}$ | ${{b1:.1f}}$ |
  | At Max-Q | ${{a2:.1f}}$ | ${{b2:.1f}}$ |
  | Just before cutoff | ${{a3:.1f}}$ | ${{b3:.1f}}$ |

  To keep things simple, the same gains are to be used all the way up: $K_p = {{Kp:.1f}}$ and $K_d = {{Kd:.2f}}\,\text{s}$. What's the lowest damping ratio the rocket has at any of the three moments? If it's unstable at any of them, answer 0.
answer: ans
abs: 0.015
hints:
  - Put the autopilot into the pitch equation, and look at the matrix it gives at each of the three moments.
  - Check the determinant before you work out a damping ratio.
  - The trace is $-2\zeta\omega_n$ and the determinant is $\omega_n^2$.
solution: |
  With the autopilot put in, the pitch equation is $\ddot\theta = (a - bK_p)\,\theta - bK_d\,\dot\theta$. So the matrix has trace $-bK_d$ and determinant $bK_p - a$. The trace is negative at all three moments, so stability comes down to the determinant, which is

  $${{b1:.1f}} \times {{Kp:.1f}} - {{a1:.1f}} = {{D1:.2f}}, \qquad {{b2:.1f}} \times {{Kp:.1f}} - {{a2:.1f}} = {{D2:.2f}}, \qquad {{b3:.1f}} \times {{Kp:.1f}} - {{a3:.1f}} = {{D3:.2f}}$$

  {{verdict}}

  For the damping, match the trace with $-2\zeta\omega_n$ and the determinant with $\omega_n^2$, which gives $\zeta = bK_d/(2\sqrt{bK_p - a})$. Just after liftoff that's

  $$\frac{ {{b1:.1f}} \times {{Kd:.2f}} }{2\sqrt{ {{D1:.2f}} }} \approx {{z1:3}}$$

  and just before cutoff it's ${{z3:3}}$ in the same way. A real autopilot doesn't use one pair of gains for the whole climb. It looks them up in a table as the flight goes on.
```

```problem
id: slowest-mode
level: 2
quick: true
params:
  p1: {int: [1, 4]}
  d: {int: [1, 6]}
derived:
  p2: p1 + d
  c: p1 + p2
  k: p1 * p2
  tau: 1 / p1
  taufast: 1 / p2
prompts:
  - |
    A system has $A = \begin{bmatrix} 0 & 1 \\ -{{k}} & -{{c}} \end{bmatrix}$, with time in seconds. Its free response is a sum of two decaying exponentials. What is the time constant of the **slower** one?
  - |
    The state matrix of a damped mechanism is $A = \begin{bmatrix} 0 & 1 \\ -{{k}} & -{{c}} \end{bmatrix}$ (time in seconds). Long after the fast mode has died away, the response decays as $e^{-t/\tau}$. Find $\tau$.
answer: tau
unit: s
hints:
  - The eigenvalues satisfy $\lambda^2 - (\operatorname{tr}A)\lambda + \det A = 0$.
  - The slow mode is the one whose eigenvalue is closest to zero, and $\tau = 1/|\lambda|$.
solution: |
  The trace is $-{{c}}$ and the determinant is ${{k}}$, so the eigenvalues satisfy

  $$\lambda^2 + {{c}}\lambda + {{k}} = (\lambda + {{p1}})(\lambda + {{p2}}) = 0 \qquad\Longrightarrow\qquad \lambda = -{{p1}},\ -{{p2}}\ \text{s}^{-1}$$

  Both are negative, so the system is stable, and each mode dies away with time constant $1/|\lambda|$. The one that lasts longest is the one whose eigenvalue sits nearest zero:

  $$\tau_\text{slow} = \frac{1}{ {{p1}} } = {{tau:3}}\,\text{s}$$

  The fast mode, with $\tau = {{taufast:3}}\,\text{s}$, is gone first, and after that the slow one is all you see.
```

```problem
id: oscillation-period
level: 2
params:
  a: {range: [0.2, 1], step: 0.2}
  d: {range: [0.2, 1], step: 0.2}
  b: {int: [2, 6]}
  c: {int: [2, 6]}
derived:
  tr: -(a + d)
  det: a * d + b * c
  re: tr / 2
  im: sqrt(det - tr^2 / 4)
  period: 2 * pi / im
  decay: -re
  tau: -1 / re
prompt: |
  Two coupled states obey $\dot{\mathbf{x}} = A\mathbf{x}$ with

  $$A = \begin{bmatrix} -{{a}} & {{b}} \\ -{{c}} & -{{d}} \end{bmatrix}$$

  (time in seconds). The free response is a decaying oscillation. What is the **period** of the oscillation?
answer: period
unit: s
hints:
  - For a 2×2 matrix, $\lambda^2 - (\operatorname{tr}A)\lambda + \det A = 0$.
  - The period is $2\pi/|\operatorname{Im}\lambda|$.
solution: |
  Start with the two numbers the quadratic needs:

  $$\operatorname{tr}A = -{{a}} - {{d}} = {{tr}} \qquad \det A = (-{{a}})(-{{d}}) - ({{b}})(-{{c}}) = {{det}}$$

  The eigenvalues solve $\lambda^2 - (\operatorname{tr}A)\lambda + \det A = 0$, and the quadratic formula gives half the trace plus or minus a square root. Here the determinant is bigger than the square of half the trace, so the square root is of a negative number and the eigenvalues are a complex pair:

  $$\lambda = \frac{\operatorname{tr}A}{2} \pm j\sqrt{\det A - \left(\frac{\operatorname{tr}A}{2}\right)^2} = {{re}} \pm j\,{{im}}\ \text{s}^{-1}$$

  The imaginary part is the angular frequency of the oscillation, so the period is

  $$T = \frac{2\pi}{ {{im}} } \approx {{period:3}}\,\text{s}$$

  The real part sets the envelope, which shrinks by a factor of $e$ every $1/{{decay}} = {{tau}}\,\text{s}$.
```

```problem
id: critical-gain
level: 3
params:
  a: {range: [1, 6], step: 0.5}
  kd: {range: [0.2, 0.8], step: 0.1}
derived:
  b: 10
  c: b * kd
  kp: (a + c^2 / 4) / b
  lam: -c / 2
  kmin: a / b
prompt: |
  Flying through air, the test rocket is aerodynamically unstable: near vertical, its pitch obeys

  $$\ddot\theta = a\,\theta + b\,\delta \qquad a = {{a}}\,\text{s}^{-2},\quad b = 10\,\text{s}^{-2}$$

  The autopilot sets the gimbal angle from the state, $\delta = -K_p\theta - K_d\omega$, with $K_d = {{kd}}\,\text{s}$. Substituting this gives a system with no input, $\dot{\mathbf{x}} = A_\text{cl}\mathbf{x}$.

  What value of $K_p$ makes the two eigenvalues of $A_\text{cl}$ equal? This is the critically damped case, the fastest return without overshoot.
answer: kp
hints:
  - Substitute the control law. $\ddot\theta = (a - bK_p)\theta - bK_d\,\omega$, so the bottom row of $A_\text{cl}$ is $[a - bK_p,\ -bK_d]$.
  - The eigenvalues are equal when the discriminant of $\lambda^2 - (\operatorname{tr}A)\lambda + \det A$ vanishes, that is when $(\operatorname{tr}A)^2 = 4\det A$.
solution: |
  Put the control law into the pitch equation and collect the $\theta$ terms and the $\omega$ terms:

  $$\ddot\theta = (a - bK_p)\,\theta - bK_d\,\omega \qquad\Longrightarrow\qquad A_\text{cl} = \begin{bmatrix} 0 & 1 \\ a - bK_p & -bK_d \end{bmatrix}$$

  $$\operatorname{tr}A_\text{cl} = -bK_d = -{{c}} \qquad \det A_\text{cl} = bK_p - a$$

  Before going after equal roots, notice what stability alone asks for. It needs $\det A_\text{cl} > 0$, that is $K_p > a/b = {{kmin}}$: the feedback's pull back toward vertical has to beat the aerodynamic torque that tips the rocket over. The eigenvalues are equal when the square root in the quadratic formula vanishes, which happens when $(\operatorname{tr}A)^2 = 4\det A$:

  $$({{c}})^2 = 4\,(10K_p - {{a}}) \qquad\Longrightarrow\qquad K_p = \frac{ {{a}} + {{c}}^2/4}{10} = {{kp}}$$

  Both eigenvalues then sit at $\lambda = \operatorname{tr}A/2 = {{lam}}\,\text{s}^{-1}$. We chose two numbers and put the eigenvalues of an unstable rocket where we wanted them, and that's [state feedback](lesson:state-feedback) in its simplest form.
```

## Phase portraits

Go back to the picture of the state as a point in a plane, with $x_1$ across and $x_2$ up. With the input off, $\dot{\mathbf{x}} = A\mathbf{x}$ puts an arrow at every point of the plane, and if you start the state anywhere and follow the arrows, you trace out a trajectory. Draw a lot of trajectories from a lot of starting points and you have a [[phase-portrait]], a picture of every motion the system can make rather than of one solution.

::widget{name="state-phase-portrait"}

A few things help in reading one. The first is that time isn't an axis. It runs along each curve, and you can't see from the curve how fast the point is moving along it, which is why the plot underneath the portrait shows the same motion against time.

The direction of travel is fixed by the top row of $A$. In these portraits $x_2$ is the velocity of $x_1$, so a state in the upper half of the plane has to be moving right and one in the lower half has to be moving left. That makes the trajectories circulate clockwise, and wherever they cross the horizontal axis, where the velocity is zero, they cross it vertically.

The origin is the equilibrium. There $A\mathbf{x} = 0$, the arrows vanish, and a state that starts there stays there.

When the eigenvalues are real, the eigenvectors show up as straight-line trajectories. A state that starts exactly on one of those lines stays on it, moving in or out as $e^{\lambda t}$, because along an eigenvector all $A$ does is scale.

Beyond those, the overall pattern of the trajectories is set by the eigenvalues, and there are only a handful of patterns:

| Eigenvalues | Portrait | Physically |
|---|---|---|
| real, both negative | stable node: curves bend into the origin | overdamped |
| complex, negative real part | stable spiral | underdamped ringing |
| purely imaginary | center: closed loops | no damping, energy conserved |
| real, opposite signs | saddle: in along one line, out along the other | negative stiffness |
| both real parts positive | unstable node or spiral | energy being pumped in |

:::think
Two trajectories in a phase portrait can never cross. Why not? And if they can't, how is it that the time plots $x(t)$ of two different solutions cross each other freely?

---

A point in the phase plane is a complete state, and the state settles the future. If two trajectories crossed, the state at the crossing would have two different futures, one along each curve, and there would have to be two arrows at that point. But $A\mathbf{x}$ gives only one.

A time plot shows only $x_1$. Two solutions can be at the same position at the same moment, but they get there with different velocities, so in the phase plane they're at different points. That's exactly why position alone isn't a state.
:::

The saddle is worth a closer look, because it's the portrait of anything that tips over unless it's actively held up. Choose "Inverted" in the figure. One eigenvector is a stable direction and the other an unstable one. A state that starts exactly on the stable line slides into the origin, but any other state, however close to that line, is carried off in the end by the unstable mode. A pencil balanced on its tip has this portrait near upright, and so do [an inverted pendulum](lesson:nonlinear-linearization) and a [rocket without fins flying through air](lesson:rocket-stability).

```problem
id: read-the-portrait
type: self
level: 2
params:
  dec: {choice: [0.2, 0.4, 0.5]}
  w: {choice: [4, 6, 8, 10]}
derived:
  tau: 1 / dec
  settle: 4 * tau
  period: 2 * pi / w
  cycles: settle / period
prompt: |
  A two-state system (position and velocity, time in seconds) has eigenvalues $-{{dec}} \pm {{w}}j$. Without solving anything, describe its phase portrait and its time response: the shape, roughly how long it takes to die away, and about how many oscillations you would see before it does.
rubric:
  - Complex pair with negative real part, so a stable spiral winding (clockwise) into the origin; in time, a decaying oscillation
  - The envelope has time constant $1/{{dec}} = {{tau:3}}\,\text{s}$, so it has essentially died away after about four time constants, $\approx {{settle:2}}\,\text{s}$
  - The period is $2\pi/{{w}} \approx {{period:2}}\,\text{s}$, so roughly ${{cycles:2}}$ cycles are visible, which indicates a lightly damped system
solution: |
  The eigenvalues are a complex pair with a negative real part, so the portrait is a **stable spiral**. Trajectories wind clockwise into the origin, and against time the motion is a decaying oscillation.

  The real part sets the envelope, $e^{-{{dec}}t}$, whose time constant is $\tau = 1/{{dec}} = {{tau:3}}\,\text{s}$. After about four time constants, $\approx {{settle:2}}\,\text{s}$, the envelope is down to 2% and the motion has effectively stopped.

  The imaginary part sets the oscillation. It's $\omega = {{w}}\,\text{rad/s}$, so the period is $2\pi/{{w}} \approx {{period:2}}\,\text{s}$, and about ${{cycles:2}}$ cycles fit into the settling time. A spiral that makes many turns before it reaches the center belongs to a lightly damped system.
```

```problem
id: one-late-reading
level: 3
params:
  m: {choice: [400, 450, 500, 550, 600]}
  k: {range: [20, 40], step: 2}
  z0: {choice: [1.1, 1.2, 1.3]}
  g: {choice: [1.25, 1.4, 1.5, 1.6, 1.8]}
  x: {range: [10, 20], step: 1}
derived:
  w2: 1000 * k / m
  w: sqrt(w2)
  c0: round(2 * z0 * m * w, -2)
  zt: g * c0 / (2 * m * w)
  l: w * (zt - sqrt(zt ^ 2 - 1))
  v: round(x * l, 1)
  ls: v / x
  lf: w2 / ls
  c: m * (ls + lf)
  up: 100 * (c / c0 - 1)
  cn: 1000 * k / ls
  upn: 100 * (cn / c0 - 1)
prompt: |
  One leg of a lander is tested by dropping it with a mass of ${{m}}\,\text{kg}$ on top. The leg's gas spring has a stiffness of ${{k}}\,\text{kN/m}$, and its damper was built for $c = {{c0}}\,\text{N·s/m}$, a little more than critical, so that it gives once and then creeps back to rest.

  Today it creeps back more slowly than it did last month. The recorder missed the drop itself. All you have is one reading from late in the creep: the leg was ${{x}}\,\text{mm}$ from its rest position and moving back toward it at ${{v:.1f}}\,\text{mm/s}$.

  The spring and the mass have been checked and are as they should be. By what percentage has the damper's $c$ gone up?
answer: up
unit: "%"
abs: 3
hints:
  - On the phase portrait of an overdamped system, where are all the trajectories late in the motion? What does that say about the ratio of the speed to the distance?
  - That gives you one eigenvalue. You know the product of the two, and $c$ is in their sum.
solution: |
  Late in the motion the fast mode is gone, and the state is sliding in along the slow eigenvector, $[1,\ \lambda]$. So the speed divided by the distance is the slow eigenvalue:

  $$\lambda_1 = -\frac{ {{v:.1f}} }{ {{x}} } \approx -{{ls:4}}\,\text{s}^{-1}$$

  The matrix has determinant $k/m$, and that's the product of the eigenvalues. It gives us the fast one, which nobody recorded:

  $$\frac km = \frac{ {{k}} \times 1{,}000}{ {{m}} } \approx {{w2:4}}\,\text{s}^{-2} \qquad\Longrightarrow\qquad \lambda_2 \approx -\frac{ {{w2:4}} }{ {{ls:4}} } \approx -{{lf:4}}\,\text{s}^{-1}$$

  The trace, $-c/m$, is their sum, so

  $$c = {{m}} \times ({{ls:4}} + {{lf:4}}) \approx {{c:4}}\,\text{N·s/m}$$

  which is ${{up:3}}\%$ more than the ${{c0}}$ it was built for. The oil may have thickened, or something may be blocking its passage.

  You can also say that in a slow creep the spring and the damper balance, $c \approx k/|\lambda_1|$. That leaves the mass out and gives ${{upn:2}}\%$, which is the right idea and not quite the right number, since the damping isn't heavy enough for it.
```

## Building the solution from modes

Each eigenvector gives us one exponential solution. The equation is linear, so any weighted sum of solutions is also a solution: put a sum into $\dot{\mathbf{x}} = A\mathbf{x}$, and each term takes care of itself. For a 2×2 system with two different eigenvalues, that means

$$\mathbf{x}(t) = c_1\mathbf{v}_1e^{\lambda_1 t} + c_2\mathbf{v}_2e^{\lambda_2 t}$$

and all that's left is to find the weights $c_1$ and $c_2$. They come from the starting state. At $t = 0$ both exponentials are 1, so

$$\mathbf{x}(0) = c_1\mathbf{v}_1 + c_2\mathbf{v}_2$$

which is two equations in two unknowns, a small [[linear-system]] for $c_1$ and $c_2$. In words, we split the starting state into a piece along each eigenvector, and from then on each piece grows or shrinks at its own rate and pays no attention to the other.

The figure draws that split for the door closer we're about to work out. The two eigenvectors are two lines through the origin. To reach the starting state, go $c_1$ times $\mathbf{v}_1$ along the first line, then $c_2$ times $\mathbf{v}_2$ parallel to the second, which is the parallelogram rule for adding vectors. As time passes, each leg shrinks toward the origin by its own exponential, and the state is always the far corner of the parallelogram the two legs make.

::figure[The starting state of the door closer, $(1, 0)$, split along the two eigenvectors as $2\mathbf{v}_1 - \mathbf{v}_2$. The leg along $\mathbf{v}_2$ shrinks as $e^{-2t}$, twice as fast as the leg along $\mathbf{v}_1$, so the actual path (dotted) bends around and finishes along the slow eigenvector.]{src="figures/state-space-mode-split.svg" alt="Phase plane with position across and velocity up. Two lines through the origin mark the eigenvector directions, v1 with slope minus one and v2 with slope minus two. From the origin an arrow runs along v1 to the point (2, minus 2), labeled 2 v1; from there an arrow parallel to v2 runs to the starting state (1, 0), labeled minus v2. A dotted curve leaves (1, 0), dips below the axis and approaches the origin along the v1 line. A smaller pair of legs drawn the same way ends on the curve at t = 0.5."}

:::example[A door closer, solved by modes]
An overdamped door closer obeys $\ddot x + 3\dot x + 2x = 0$, where $x$ is the angle the door is open. The door starts open at $x(0) = 1$ and at rest, $\dot x(0) = 0$. Find $x(t)$.

---

First put it in state-space form. With $x_1 = x$ and $x_2 = \dot x$, the bottom row of $A$ is the equation solved for $\ddot x = -2x - 3\dot x$:

$$A = \begin{bmatrix} 0 & 1 \\ -2 & -3 \end{bmatrix} \qquad \mathbf{x}(0) = \begin{bmatrix} 1 \\ 0 \end{bmatrix}$$

Next the eigenvalues. The trace is $-3$ and the determinant $0\cdot(-3) - (1)(-2) = 2$, so the characteristic polynomial is $\lambda^2 - (\operatorname{tr}A)\lambda + \det A = \lambda^2 + 3\lambda + 2 = (\lambda + 1)(\lambda + 2)$, which gives $\lambda_1 = -1$ and $\lambda_2 = -2$. Both are real and negative, so the system is stable and doesn't oscillate, which is what you want from a door closer.

Then the eigenvectors, and for a matrix of this shape there's a shortcut. The top row of $A\mathbf{v} = \lambda\mathbf{v}$ reads $v_2 = \lambda v_1$, so if we take $v_1 = 1$, the eigenvector is always $[1,\ \lambda]$:

$$\mathbf{v}_1 = \begin{bmatrix} 1 \\ -1 \end{bmatrix} \qquad \mathbf{v}_2 = \begin{bmatrix} 1 \\ -2 \end{bmatrix}$$

That's what we should expect. If the position goes as $e^{\lambda t}$, the velocity is $\lambda$ times the position, and the eigenvector is saying exactly that.

Now fit the starting state, which gives one equation from each row:

$$c_1\begin{bmatrix} 1 \\ -1 \end{bmatrix} + c_2\begin{bmatrix} 1 \\ -2 \end{bmatrix} = \begin{bmatrix} 1 \\ 0 \end{bmatrix} \qquad\Longrightarrow\qquad c_1 + c_2 = 1, \quad -c_1 - 2c_2 = 0$$

Adding the two equations gets rid of $c_1$ and leaves $-c_2 = 1$, so $c_2 = -1$, and then the first equation gives $c_1 = 2$.

The position is the top component of $\mathbf{x}(t)$, and both eigenvectors have a 1 on top, so

$$x(t) = 2e^{-t} - e^{-2t}$$

Check it against the start: $x(0) = 2 - 1 = 1$, and differentiating, $\dot x(0) = -2 + 2 = 0$, as required.

The fast mode, $e^{-2t}$, is gone within a couple of seconds. After that the state slides in along the slow eigenvector $\mathbf{v}_1$, and that's why, in the figure, the path bends around and finishes along one line. Every trajectory of a stable node comes in along its slow line like this, except for the few that start exactly on the fast one.
:::

Complex eigenvalues are handled the same way, with complex weights and complex eigenvectors, but we rarely need to do that arithmetic. A conjugate pair $a \pm jb$ always combines into the real $e^{at}(C_1\cos bt + C_2\sin bt)$, and we can fit $C_1$ and $C_2$ to the starting state directly, as in [the second-order lesson](lesson:second-order-odes).

Two names belong to ideas we've now met. If you use the eigenvectors as your axes, the matrix $A$ becomes diagonal. That's [[diagonalization]], and it's the precise sense in which the modes are independent of each other: in those coordinates each equation contains only its own variable. The whole solution is also often written $\mathbf{x}(t) = e^{At}\mathbf{x}(0)$, where the matrix exponential $e^{At}$ is shorthand for the procedure we just followed: split the state into modes, multiply each by its own $e^{\lambda t}$, and add them up again. It comes back when [the Kalman filter](lesson:kalman-filter) predicts the state one time step ahead.

```problem
id: mode-weights
level: 3
params:
  p1: {int: [1, 3]}
  d: {int: [1, 4]}
  x0: {range: [1, 5], step: 0.5}
  v0: {range: [0, 4], step: 1}
  t1: {choice: [0.5, 1, 1.5, 2]}
derived:
  p2: p1 + d
  k: p1 * p2
  c: p1 + p2
  l1: -p1
  l2: -p2
  c1: (v0 - l2 * x0) / (l1 - l2)
  c2: (l1 * x0 - v0) / (l1 - l2)
  e1: exp(l1 * t1)
  e2: exp(l2 * t1)
  xt: c1 * e1 + c2 * e2
prompt: |
  A damped strut obeys $\ddot x + {{c}}\,\dot x + {{k}}\,x = 0$ (time in seconds, $x$ in centimeters). It is released from $x(0) = {{x0}}\,\text{cm}$ with velocity $\dot x(0) = {{v0}}\,\text{cm/s}$. Using the eigenvalues and eigenvectors of its system matrix, find $x$ at $t = {{t1}}\,\text{s}$.
answer: xt
unit: cm
hints:
  - The eigenvalues solve $\lambda^2 + {{c}}\lambda + {{k}} = 0$, and for this form of $A$ each eigenvector is $[1,\ \lambda]$.
  - Fit the initial state. The top row gives $c_1 + c_2 = x(0)$ and the bottom row $\lambda_1c_1 + \lambda_2c_2 = \dot x(0)$.
solution: |
  Start with the eigenvalues. The system matrix is $A = \begin{bmatrix} 0 & 1 \\ -{{k}} & -{{c}} \end{bmatrix}$, with trace $-{{c}}$ and determinant ${{k}}$, so $\lambda^2 + {{c}}\lambda + {{k}} = (\lambda + {{p1}})(\lambda + {{p2}}) = 0$, which gives $\lambda_1 = {{l1}}$ and $\lambda_2 = {{l2}}$.

  For a matrix of this shape each eigenvector is $[1,\ \lambda]$, so $\mathbf{v}_1 = [1,\ {{l1}}]$ and $\mathbf{v}_2 = [1,\ {{l2}}]$.

  Now fit the starting state, $\mathbf{x}(0) = [{{x0}},\ {{v0}}]$. The top row gives the position and the bottom row the velocity:

  $$c_1 + c_2 = {{x0}} \qquad ({{l1}})\,c_1 + ({{l2}})\,c_2 = {{v0}}$$

  Solving the pair gives $c_1 = {{c1}}$ and $c_2 = {{c2}}$.

  The position is the top component, and both eigenvectors have a 1 there, so at $t = {{t1}}\,\text{s}$

  $$x = c_1e^{\lambda_1t} + c_2e^{\lambda_2t} = ({{c1}})({{e1}}) + ({{c2}})({{e2}}) \approx {{xt:3}}\,\text{cm}$$

  Most of what's left is in the slow mode. The fast one has already shrunk to ${{e2:2}}$ of its starting size.
```

## When one of the modes grows

Splitting the start into modes works on a saddle too, and there it answers a question somebody is bound to ask about a rocket without fins: if it's leaning only a little, how long can it do without its steering? Close to vertical, with the engine held straight, it obeys $\ddot\theta = p^2\theta$: the farther it leans, the harder the air pushes it over. The eigenvalues of that are $\lambda = \pm p$, one growing and one dying away. Suppose the rocket is leaning by $\theta_0$ and turning at a rate $\omega_0$ at the moment the steering stops.

:::think
How much of the growing mode is in that start? Find its weight $c_1$ in $\theta = c_1e^{pt} + c_2e^{-pt}$.

```formula
lhs: c_1
answer: (theta0 + omega0 / p) / 2
vars: [theta0, omega0, p]
symbols: {theta0: \theta_0, omega0: \omega_0}
catch:
  - answer: (theta0 - omega0 / p) / 2
    say: That's the weight of the other mode, the one that dies away.
  - answer: theta0 / 2
    say: That's right for a rocket that starts at rest. This one is turning.
  - answer: (theta0 + omega0) / 2
    say: Check the units. One is an angle and the other an angle per second. What does differentiating the exponential bring down?
```

---

The angle at the start is the sum of the weights, $c_1 + c_2 = \theta_0$. Differentiating brings down a $p$ from the one and a $-p$ from the other, so the rate at the start is $p\,c_1 - p\,c_2 = \omega_0$. Divide the second by $p$, add it to the first, and $c_2$ goes away:

$$c_1 = \frac12\left(\theta_0 + \frac{\omega_0}{p}\right)$$

It's zero only if $\omega_0 = -p\,\theta_0$, a rocket coming back toward vertical at exactly the right rate. That's the stable line of the saddle. Any other start has some of the growing mode in it, and $e^{pt}$ will make a lot out of a little.
:::

That answers the question about the steering. The time you have is however long it takes $c_1e^{pt}$ to reach a lean you can't recover from, and halving $c_1$ buys you only another $\ln 2/p$.

Most real systems aren't linear, and most have no formula for their solution, so you might wonder how much of this survives. A good deal of it, and the next lessons show how. [Numerical integration](lesson:numerical-integration) takes the function "state in, rate of change out" and steps the state forward a little at a time, which works whether the system is linear or not. And [linearization](lesson:nonlinear-linearization) turns a nonlinear system into an $A$ matrix near an operating point, so that everything in this lesson applies there again.

:::recap
- The variable and its derivatives below the highest become the states, so an $n$-th order ODE becomes $n$ first-order equations, $\dot{\mathbf{x}} = A\mathbf{x} + B\mathbf{u}$.
- The eigenvalues of $A$ are the characteristic roots. The real part gives the rate of decay or growth, and the imaginary part the frequency of oscillation.
- The system is stable when every eigenvalue has a negative real part. For a 2×2 matrix that's the same as $\operatorname{tr}A < 0$ and $\det A > 0$.
- A phase portrait shows all the trajectories at once, and its type (node, spiral, center or saddle) is set by the eigenvalues.
- The solution is a sum of modes $c_i\mathbf{v}_ie^{\lambda_i t}$, with the weights found by splitting $\mathbf{x}(0)$ along the eigenvectors.
:::

```problem
id: it-was-coming-back
type: self
level: 3
prompt: |
  A small rocket without fins was flown with its steering switched off for one second, to see what it would do by itself. When the steering went off it was leaning $4.0^\circ$ and turning back toward vertical at $5.6^\circ$ a second. One second later it was leaning only $1.5^\circ$, still coming back, and the steering was switched on again.

  A colleague writes: "It rights itself. The air is stabilizing it, so on the next flight we can leave the steering off for three seconds."

  From wind-tunnel tests you know that near vertical this rocket obeys $\ddot\theta = 2.25\,\theta$, in seconds.

  Write your reply. Say what the phase portrait looks like and where this flight was on it, and what the lean would have been after three seconds, with a number. Suggest a test that would settle the question between you.
rubric:
  - The eigenvalues are $\pm1.5\,\text{s}^{-1}$, so the portrait is a saddle and the rocket is unstable
  - The flight started very close to the stable line, where the rate would be exactly $-1.5 \times 4.0 = -6.0^\circ$ a second, so it came in at first
  - The growing part is about $0.13^\circ$ at the start, and after three seconds it has become about $12^\circ$ and is still growing
  - Proposes a start that isn't on that line, such as leaning a little and not turning, or gives another start whose outcome differs between the two views
solution: |
  Near vertical the state matrix has eigenvalues $\pm\sqrt{2.25} = \pm1.5\,\text{s}^{-1}$. One is positive, so the rocket is unstable and the portrait is a saddle. A saddle has a line along which states slide in, though, and here it's the line where the rate is $-1.5$ times the angle. For a lean of $4.0^\circ$ that's $-6.0^\circ$ a second. Your flight started at $-5.6$, almost on that line, so of course it came back at first.

  Almost isn't good enough. Split the start into the two modes:

  $$c_1 = \tfrac12\left(4.0 - \frac{5.6}{1.5}\right) \approx 0.13^\circ, \qquad c_2 = 4.0 - 0.13 \approx 3.87^\circ$$

  After one second the lean is $0.13\,e^{1.5} + 3.87\,e^{-1.5} \approx 1.5^\circ$, which is just what you measured. After three seconds it's $0.133\,e^{4.5} + 3.87\,e^{-4.5} \approx 12^\circ$, and by then it doubles every half second. It would have come closest to vertical shortly after you switched the steering back on, and then turned around.

  The test I'd do is to let it start leaning one degree and not turning, and switch the steering off for one second. If the air rights it, the lean will shrink. If I'm right it will grow to $\cosh 1.5 \approx 2.4^\circ$, which the steering can still handle.
```
