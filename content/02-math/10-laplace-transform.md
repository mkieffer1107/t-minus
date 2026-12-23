---
id: laplace-transform
title: The Laplace Transform
summary: Why multiplying by e to the −st and integrating turns a derivative into a factor of s, how that solves linear ODEs by algebra, and what a transfer function's poles tell you.
minutes: 95
prereqs:
  - second-order-odes
  - complex-numbers
  - rotational-dynamics
exercises:
  - second-order-odes
  - rotational-dynamics
objectives:
  - Transform common signals and use the derivative rule
  - Solve a linear ODE with initial conditions by transform and partial fractions
  - Define a transfer function and find its poles and zeros
  - Read the shape of a time response from the pole locations
practice:
  - gauge-after-shutdown
  - pole-oscillation-frequency
  - valve-then-pump
  - pick-the-sensor
  - hard-over
  - damper-or-strut
  - cancel-the-pole
terms:
  - laplace-transform
  - transfer-function
  - pole
  - zero
  - partial-fractions
  - s-domain
notes: Motivate as "the eigen-functions of d/dt are e^{st}". Short table (step, exponential, sine,
  derivative). Keep inverse transforms to table lookup + partial fractions. Poles = the characteristic roots
  from the second-order lesson. No widget (the second-order lesson's root-location figure already covers
  drag-a-pole); instead a static figure, figures/s-plane-poles.svg. The door-closer example is the same ODE
  solved by eigenvectors in state-space, on purpose. DC gain and final value are only previewed here; the
  Control part owns them.
---

A small rocket that steers by swiveling its engine has a pitch loop that looks like this when you draw it as a chain of boxes. The flight computer asks for a gimbal angle. The actuator can't get the engine there instantly, so the real angle lags behind the command. The rocket turns in response to the gimbal, and a gyro, which has dynamics of its own, reports what happened.

Each box is a [[differential-equation|differential equation]], and it's written under the box in the figure: a first-order lag for the actuator, the rotation of the rocket, a second-order response for the gyro. Suppose we want to know what the whole chain does. We could substitute each equation into the next until we had a single fifth-order equation, and then solve that, and nobody does. What engineers do is write each box as a fraction, the expression inside it in the figure, and multiply the three fractions together.

That ought to look suspicious. Since when can you multiply differential equations? What makes it legitimate is the [[laplace-transform|Laplace transform]], which turns differentiation into multiplication by a number, and so turns a differential equation into algebra. The whole [Control part](lesson:feedback) is written in its language, so we'd better see where it comes from.

::figure[The pitch loop of a small rocket as a chain of three boxes. Under each box is the differential equation it obeys, and inside it is the fraction in $s$ that this lesson puts in its place. The whole chain, from command to measured pitch, is the product of the three fractions.]{src="figures/laplace-transform-pitch-chain.svg" alt="Block diagram, left to right: the commanded gimbal angle enters an actuator box containing 1 over (tau s plus 1); the actual gimbal angle enters a rocket box containing b over s squared; the pitch angle enters a gyro box containing omega squared over (s squared plus 2 zeta omega s plus omega squared); the measured pitch leaves on the right. Under the boxes are the matching time-domain equations: tau delta-dot plus delta equals the command, theta double-dot equals b delta, and the second-order gyro equation."}

## The functions that d/dt leaves unchanged

Differentiate an exponential and look at what comes back:

$$\frac{d}{dt}\,e^{st} = s\,e^{st}$$

It's the same function, multiplied by a number. You've seen that pattern before, in [the eigenvalues lesson](lesson:eigenvalues), where a matrix acting on one of its special vectors gave back the same vector, scaled: $A\mathbf{v} = \lambda\mathbf{v}$. Here the operation is $d/dt$ instead of a matrix and it acts on a function instead of a vector, but the statement has the same form. The exponential $e^{st}$ is an eigenfunction of $d/dt$, and its eigenvalue is $s$.

That's the reason exponentials have turned up in every ODE lesson so far. Take the left side of the mass, spring and damper equation, $m\ddot x + c\dot x + kx$, and feed it $e^{st}$. Each derivative brings down one factor of $s$, so

$$\left(m\frac{d^2}{dt^2} + c\frac{d}{dt} + k\right)e^{st} = (ms^2 + cs + k)\,e^{st}$$

and the differential operator has become an ordinary polynomial in $s$. Nothing says $s$ has to be real, either. Put $s = \sigma + j\omega$, and [[eulers-formula]], $e^{j\theta} = \cos\theta + j\sin\theta$, gives $e^{st} = e^{\sigma t}(\cos\omega t + j\sin\omega t)$. So growth, decay and oscillation all belong to the one family, and which you get depends on where $s$ sits in the complex plane.

This suggests a plan. Suppose we could write any signal in terms of exponentials $e^{st}$. A linear system does nothing to each piece but multiply it by a number, so the calculus would drop out and we'd be left with multiplication. What we need, then, is some way of turning a function of time $f(t)$ into a function of $s$, built so that taking a derivative in time shows up as a factor of $s$.

The natural thing to try is a weighted integral. Multiply $f$ by some weighting function $K(t)$, which we're free to choose, and integrate over all the time after switch-on. Let's see what that does to a derivative. Apply it to $\dot f$ and integrate by parts, which moves the derivative off $f$ and onto the weight:

$$\int_0^\infty \dot f\,K\,dt = \Big[f\,K\Big]_0^\infty - \int_0^\infty f\,\dot K\,dt$$

Leave the bracket alone for a moment and look at the last integral. We want it, minus sign and all, to be $s$ times the transform of $f$ itself, which is $s\int_0^\infty f\,K\,dt$. It will be if $\dot K = -sK$. That's a first-order equation for the weight, the simplest one there is, and it says the weight must be $K = e^{-st}$. (A constant in front would do no harm, and everybody takes it to be 1.) So the weight is an exponential again, and we shouldn't be surprised, because exponentials are the functions that differentiation only rescales. We didn't have much choice in the matter, and that fixes the definition of the [[laplace-transform]]:

$$F(s) = \mathcal{L}\{f(t)\} = \int_0^\infty f(t)\,e^{-st}\,dt$$

For each value of $s$ the integral gives one number, so what comes out is a function of $s$. The convention is to write the function of time in lower case and its transform in upper case, $x(t) \leftrightarrow X(s)$, and working with the functions of $s$ is called working in the [[s-domain]]. The integral starts at zero because an engineering problem starts at the moment something is switched on. And the bracket $[fK]$ that I set aside is where the signal's starting value is going to get in. We'll come back for it when we do the derivative properly.

I've left a hole in the argument. Nothing so far shows that $F(s)$ pins down $f(t)$, so that we can get back from $s$ to time. It does, for every signal you'll meet in engineering. There's a general formula for the return trip, an integral along a line in the complex $s$-plane, and this book doesn't use it. We'll get back by recognizing transforms in a table.

## A short table of transforms

So we need a table, and the first two entries are yours.

:::think
Work out two transforms straight from the definition. Do the unit step first, $f(t) = 1$ for $t \ge 0$, because it's the easier one, and then the decaying exponential $f(t) = e^{-at}$. Enter the second.

```formula
lhs: \mathcal{L}\{e^{-at}\}
answer: 1 / (s + a)
vars: [s, a]
catch:
  - answer: 1 / (s - a)
    say: Check the exponents. The signal and the weight both decay, so what do you get when you add them?
  - answer: -1 / (s + a)
    say: The integral of something positive has to come out positive. Which limit is it that counts, and with what sign?
  - answer: 1 / s
    say: That's the unit step. Now put the signal's own exponential under the integral as well.
```

---

For the step, $f$ is just 1 and only the weight is left to integrate:

$$\mathcal{L}\{1\} = \int_0^\infty e^{-st}\,dt = \left[-\frac{e^{-st}}{s}\right]_0^\infty = \frac{1}{s}$$

The upper limit contributes nothing as long as $e^{-st}$ dies away, which needs $\operatorname{Re}s > 0$. That condition never makes trouble in the problems of this course.

For the exponential, the two exponents add, and it's the same integral over again with $s + a$ where $s$ was:

$$\mathcal{L}\{e^{-at}\} = \int_0^\infty e^{-(s+a)t}\,dt = \frac{1}{s+a}$$

Now look at where $1/(s+a)$ becomes infinite. It's at $s = -a$, and $-a$ is the exponent in $e^{-at}$. The transform has kept a record of the signal's exponent, as the place where it blows up. We'll make a lot of that when we get to poles.
:::

Those two are really one result, since setting $a = 0$ in $1/(s+a)$ gives the step's $1/s$, and most of the short table below comes out of it with very little work.

An impulse is a kick of unit area packed into the instant $t = 0$. At that instant $e^{-st} = 1$, so the integral just collects the area, and the transform is 1.

For $t\,e^{-at}$ there's a trick I like. Take $\int_0^\infty e^{-at}e^{-st}\,dt = 1/(s+a)$ and differentiate both sides with respect to $a$. On the left that brings down a factor $-t$ inside the integral, and on the right it gives $-1/(s+a)^2$. The minus signs cancel, so $t\,e^{-at}$ transforms to $1/(s+a)^2$.

Sine and cosine are sums of exponentials, by Euler's formula, so they come out of the exponential row too. Write $\cos\omega t = \tfrac12\big(e^{j\omega t} + e^{-j\omega t}\big)$. The first term is $e^{-at}$ with $a = -j\omega$ and the second is the same with $a = +j\omega$, so

$$\mathcal{L}\{\cos\omega t\} = \frac12\left(\frac{1}{s - j\omega} + \frac{1}{s + j\omega}\right) = \frac{s}{s^2 + \omega^2}$$

where the last step puts the two fractions over their common denominator, $(s - j\omega)(s + j\omega) = s^2 + \omega^2$, and the numerators add up to $2s$. The same steps with $\sin\omega t = \big(e^{j\omega t} - e^{-j\omega t}\big)/2j$ give $\omega/(s^2 + \omega^2)$.

These few cover almost everything in this course. In practice nobody derives them afresh each time. You look them up.

| Signal $f(t)$ for $t \ge 0$ | Transform $F(s)$ |
|---|:--:|
| impulse $\delta(t)$ (a sharp kick) | $1$ |
| unit step, $1$ | $\dfrac{1}{s}$ |
| $e^{-at}$ | $\dfrac{1}{s+a}$ |
| $t\,e^{-at}$ | $\dfrac{1}{(s+a)^2}$ |
| $\sin\omega t$ | $\dfrac{\omega}{s^2+\omega^2}$ |
| $\cos\omega t$ | $\dfrac{s}{s^2+\omega^2}$ |
| $e^{-at}\sin\omega t$ | $\dfrac{\omega}{(s+a)^2+\omega^2}$ |
| $e^{-at}\cos\omega t$ | $\dfrac{s+a}{(s+a)^2+\omega^2}$ |

Two rules stretch the table further. The transform is **linear**, $\mathcal{L}\{af + bg\} = aF + bG$, because an integral is. And multiplying a signal by $e^{-at}$ replaces $s$ by $s + a$ in its transform. You can see why in the exponents: $e^{-at}e^{-st} = e^{-(s+a)t}$, so the integral for $e^{-at}f(t)$ is the very integral that defines $F$, evaluated at $s + a$. That's where the last two rows come from. Take the sine and cosine rows and write $s + a$ wherever there's an $s$.

```problem
id: transform-of-exponential
type: expression
level: 1
quick: true
vars: {P: [1, 10], a: [0.5, 5], s: [0.5, 5]}
prompts:
  - |
    After shutdown, a thruster's chamber pressure decays as $p(t) = P\,e^{-at}$. Write its Laplace transform.
  - |
    Use the table and linearity to write the Laplace transform of $P\,e^{-at}$.
lhs: \mathcal{L}\{P\,e^{-at}\}
answer: P/(s + a)
catch:
  - answer: P/(s - a)
    say: The table's row has a minus sign in the exponent and a plus sign underneath.
answerTex: \frac{P}{s+a}
solution: |
  The table has $\mathcal{L}\{e^{-at}\} = \dfrac{1}{s+a}$. The transform is linear, so the constant $P$ just rides along in front:

  $$\mathcal{L}\{P\,e^{-at}\} = \frac{P}{s+a}$$

  Notice that it's infinite at $s = -a$, which is the signal's exponent.
```

## Derivatives become multiplication by s

All of that was preparation. What we built the transform for is what it does to a derivative, and we picked the weight $e^{-st}$ so that this would come out well.

:::think
Apply the definition to $\dot x(t)$ and integrate by parts, this time keeping the bracket. Write the result with $X(s)$ and the starting value $x(0)$.

```formula
lhs: \mathcal{L}\{\dot x\}
answer: s * X - x0
vars: [s, X, x0]
symbols: {X: X(s), x0: x(0)}
catch:
  - answer: s * X
    say: That's the integral. What does the bracket give at the lower limit?
  - answer: s * X + x0
    say: Check the sign of the bracket. It's the value at the top minus the value at the bottom.
  - answer: x0 - s * X
    say: Both signs are the wrong way around. Differentiating the weight gives −s, and the formula for parts has a minus sign of its own.
```

---

$$\begin{aligned} \mathcal{L}\{\dot x\} &= \int_0^\infty \dot x\,e^{-st}\,dt \\ &= \Big[x\,e^{-st}\Big]_0^\infty + s\int_0^\infty x\,e^{-st}\,dt \end{aligned}$$

The $+s$ in front of the last integral is the $-s$ from differentiating $e^{-st}$, turned around by the minus sign in the parts formula. Now the bracket. At the upper limit the exponential makes it vanish. At the lower limit $e^{0} = 1$, so it equals $x(0)$, and being the lower limit it comes in with a minus sign. The integral that's left is the definition of $X(s)$, so

$$\mathcal{L}\{\dot x\} = sX(s) - x(0)$$
:::

It makes sense that the starting value has to appear. The integral only looks at the signal from $t = 0$ on, so as far as the transform is concerned the signal was nothing before the switch-on and then jumped straight to $x(0)$. Multiplying by $s$ counts that jump as part of the derivative, as if the signal had shot up from zero in an instant, and the $-x(0)$ takes it back out, leaving the derivative of the signal we actually have.

For a second derivative we don't need to integrate again. Use the rule twice, treating $\dot x$ as the function being differentiated, whose own starting value is $\dot x(0)$:

$$\begin{aligned} \mathcal{L}\{\ddot x\} &= s\big(sX(s) - x(0)\big) - \dot x(0) \\ &= s^2X(s) - s\,x(0) - \dot x(0) \end{aligned}$$

:::key[The derivative rule]
$$\begin{aligned} \mathcal{L}\{\dot x\} &= sX(s) - x(0) \\ \mathcal{L}\{\ddot x\} &= s^2X(s) - s\,x(0) - \dot x(0) \end{aligned}$$

Differentiation in time becomes multiplication by $s$, and the initial conditions come along automatically.
:::

That gives us a way to solve any linear ODE with constant coefficients, in three steps. First, transform every term, using the table and the derivative rule. What's left is an ordinary algebraic equation with $X(s)$ in it, so the second step is to solve that for $X(s)$. The third is to transform back and get $x(t)$.

Let's try it on something where we know the answer: the gimbal actuator, modeled as a first-order lag, $\tau\dot x + x = u$. Here $x$ is the angle the engine is really at and $u$ is the angle it has been asked for. The actuator starts at $x(0) = 0$, and at $t = 0$ the command $u$ steps from 0 to 1. From [first-order ODEs](lesson:first-order-odes) we expect $x$ to climb toward 1 as $1 - e^{-t/\tau}$.

For the first step, the derivative rule turns the left side into $\tau\big(sX - 0\big) + X$, and the step on the right becomes $1/s$ from the table. For the second, collect the $X$ terms and divide:

$$(\tau s + 1)\,X(s) = \frac{1}{s} \quad\Longrightarrow\quad X(s) = \frac{1}{s\,(\tau s + 1)}$$

In one sense the differential equation is solved already, because we know $X(s)$, and all it took was a division. But the third step is still to do, and this $X(s)$ isn't in the table.

```problem
id: derivative-rule
type: expression
level: 1
vars: {tau: [0.1, 5], s: [0.5, 5], X: [0.5, 5], x0: [-3, 3]}
symbols: {tau: \tau, X: X(s), x0: x_0}
lhs: \mathcal{L}\{\tau\dot x + x\}
prompt: |
  Transform the left-hand side of $\tau\dot x + x = u$ when the initial value is $x(0) = x_0$.
answer: tau*(s*X - x0) + X
catch:
  - answer: tau*s*X - x0 + X
    say: The time constant multiplies the whole derivative, and the starting value is part of its transform.
  - answer: tau*s*X + X
    say: That's right for a system that starts from zero. This one starts from x₀.
answerTex: (\tau s + 1)\,X(s) - \tau x_0
hints:
  - $\mathcal{L}\{\dot x\} = sX(s) - x(0)$. The constant $\tau$ multiplies all of that, the $x(0)$ included.
solution: |
  Take it one term at a time. The derivative rule gives $\mathcal{L}\{\dot x\} = sX(s) - x_0$, and $x$ itself transforms to $X(s)$:

  $$\begin{aligned} \mathcal{L}\{\tau\dot x + x\} &= \tau\big(sX(s) - x_0\big) + X(s) \\ &= (\tau s + 1)\,X(s) - \tau x_0 \end{aligned}$$

  The initial condition has turned into one extra term, and it's a known number. You can move it over to the right-hand side, where it acts just like an input.
```

## Returning to time: partial fractions

We're stuck with $X(s) = \dfrac{1}{s(\tau s + 1)}$, which isn't in the table. But $\dfrac1s$ is in the table, and so is $\dfrac{1}{s + 1/\tau}$. So if we could split our fraction into a sum of those two, we could read each piece off separately, and linearity says the answer is the sum. Splitting a fraction this way is the method of [[partial-fractions]].

First divide numerator and denominator by $\tau$, so that each factor is $s$ plus a constant, as in the table. Then propose the split, with two numbers $A$ and $B$ that we don't know yet:

$$X(s) = \frac{1/\tau}{s\,(s + 1/\tau)} = \frac{A}{s} + \frac{B}{s + 1/\tau}$$

You could find $A$ and $B$ by putting the right side over a common denominator and matching numerators. There's a quicker way, called the cover-up method. To get the coefficient that belongs to one factor, cover that factor in the denominator of $X(s)$ with your thumb, and evaluate what's still showing at the value of $s$ that makes the covered factor zero.

For $A$, cover the $s$ and set $s = 0$, which gives $A = \dfrac{1/\tau}{0 + 1/\tau} = 1$. For $B$, cover the $(s + 1/\tau)$ and set $s = -1/\tau$, which gives $B = \dfrac{1/\tau}{-1/\tau} = -1$.

That looks like a trick, and here's why it works. Multiply the whole split equation through by $s$. On the right, $A$ is left standing alone and the $B$ term picks up a factor of $s$. Now set $s = 0$ and the $B$ term is gone, so $A$ equals the left side with its $s$ canceled, at $s = 0$. Covering the factor is the multiplying, and setting it to zero is what removes every other term.

With $A$ and $B$ in hand, each piece can be read from the table:

$$X(s) = \frac{1}{s} - \frac{1}{s + 1/\tau} \quad\Longrightarrow\quad x(t) = 1 - e^{-t/\tau}$$

That's the first-order step response we expected, and we got it without integrating anything.

:::example[The door closer again, with initial conditions]
In [the state-space lesson](lesson:state-space) we solved the door closer $\ddot x + 3\dot x + 2x = 0$, released from $x(0) = 1$ and $\dot x(0) = 0$, with eigenvectors. Solve it by Laplace transform.

---

Start by transforming. The derivative rule goes on each term, with $x(0) = 1$ and $\dot x(0) = 0$ put in as we go:

$$\underbrace{s^2X - s}_{\ddot x} + 3\underbrace{(sX - 1)}_{\dot x} + 2X = 0$$

Now solve for $X$. Keep the terms with $X$ on the left and move everything else, the $-s$ and the $-3$, to the right:

$$\begin{aligned} (s^2 + 3s + 2)\,X &= s + 3 \\ \Longrightarrow\quad X(s) &= \frac{s + 3}{(s+1)(s+2)} \end{aligned}$$

That isn't in the table, so it gets split. Write $X = \dfrac{A}{s+1} + \dfrac{B}{s+2}$ and use the cover-up method, covering each factor in turn:

$$\begin{aligned} A &= \left.\frac{s+3}{s+2}\right|_{s=-1} = \frac{2}{1} = 2 \\ B &= \left.\frac{s+3}{s+1}\right|_{s=-2} = \frac{1}{-1} = -1 \end{aligned}$$

Both pieces are the exponential row of the table, so we can go back to time:

$$\begin{aligned} X(s) &= \frac{2}{s+1} - \frac{1}{s+2} \\ \Longrightarrow\quad x(t) &= 2e^{-t} - e^{-2t} \end{aligned}$$

It's the same answer the eigenvectors gave. Look at where each part of it came from. The denominator $s^2 + 3s + 2$ is the characteristic polynomial, and its roots $-1$ and $-2$ are the eigenvalues we found in the state-space lesson, so the equation alone decided the two exponents. The initial conditions only got into the numerator, and the numerator only set the coefficients 2 and $-1$.
:::

Two cases need a small change to the method.

The first is complex roots. Take $1/(s^2 + 2s + 5)$, whose denominator has the roots $-1 \pm 2j$. You could split it into two complex fractions and put them back together at the end, but it's less work to leave the quadratic whole and make it look like the damped-sine row of the table, $\omega/\big((s+a)^2 + \omega^2\big)$. Complete the square, $s^2 + 2s + 5 = (s+1)^2 + 4$, so $a = 1$ and $\omega = 2$. The table wants an $\omega$ on top, so multiply and divide by 2:

$$\begin{aligned} \frac{1}{s^2 + 2s + 5} &= \frac{1}{(s+1)^2 + 2^2} \\[10pt] &= \frac12\cdot\frac{2}{(s+1)^2 + 2^2} \\[10pt] &\Longrightarrow\quad \tfrac12\,e^{-t}\sin 2t \end{aligned}$$

The second is repeated roots. A factor $(s+a)^2$ needs two terms in the split, $\dfrac{A}{s+a} + \dfrac{B}{(s+a)^2}$, and by the fourth row of the table the second one transforms back to $B\,t\,e^{-at}$. This is the critically damped case, and it's the same $t\,e^{-at}$ that had to be brought in by hand in [the second-order lesson](lesson:second-order-odes).

```problem
id: cover-up-coefficient
level: 2
quick: true
params:
  a: {int: [1, 4]}
  d: {int: [1, 5]}
  c: {int: [1, 12]}
derived:
  b: a + d
  A: (c - a) / (b - a)
  B: (c - b) / (a - b)
require:
  - c != a
  - c != b
prompt: |
  Split into partial fractions:

  $$X(s) = \frac{s + {{c}}}{(s + {{a}})(s + {{b}})} = \frac{A}{s + {{a}}} + \frac{B}{s + {{b}}}$$

  What is $A$?
answer: A
hints:
  - Cover the factor $(s + {{a}})$ in the denominator and evaluate what's left at $s = -{{a}}$.
solution: |
  $A$ belongs to the factor $(s + {{a}})$, so cover that factor and put $s = -{{a}}$ into what's left:

  $$A = \left.\frac{s + {{c}}}{s + {{b}}}\right|_{s = -{{a}}} = \frac{-{{a}} + {{c}}}{-{{a}} + {{b}}} = {{A}}$$

  The other coefficient comes the same way, $B = \left.\dfrac{s + {{c}}}{s + {{a}}}\right|_{s = -{{b}}} = {{B}}$, so

  $$x(t) = ({{A}})\,e^{-{{a}}t} + ({{B}})\,e^{-{{b}}t}$$

  Here's a check you can do in your head. At $t = 0$ the two coefficients add up to $1$, and they have to, because the numerator $s + {{c}}$ has leading coefficient 1.
```

```problem
id: sensor-step-value
level: 2
params:
  tau: {choice: [0.5, 1, 2, 4]}
  u: {range: [200, 800], step: 50}
  r: {choice: [0.5, 1, 1.5, 2, 3]}
derived:
  y0: 20
  t1: r * tau
  ex: exp(-r)
  y: u + (y0 - u) * ex
prompt: |
  A thermocouple behaves as a first-order lag, $\tau\dot y + y = u$, with $\tau = {{tau}}\,\text{s}$. It reads $y(0) = 20\,^\circ\text{C}$ when, at $t = 0$, it is plunged into gas at $u = {{u}}\,^\circ\text{C}$. Use the Laplace transform to find its reading at $t = {{t1}}\,\text{s}$.
answer: y
unit: °C
hints:
  - Transform with the initial condition. $\tau(sY - 20) + Y = {{u}}/s$.
  - After solving for $Y(s)$ you'll need $\dfrac{1}{s(s + 1/\tau)}$ in partial fractions, which is $\tau\left(\dfrac1s - \dfrac{1}{s + 1/\tau}\right)$.
solution: |
  Transform first. The input is a step of height ${{u}}$, so its transform is ${{u}}/s$, and the derivative rule brings in the starting reading of 20:

  $$\tau\big(sY - 20\big) + Y = \frac{ {{u}} }{s}$$

  Now solve for $Y$. Move the $20\tau$ to the right, divide by $\tau s + 1$, and then divide top and bottom by $\tau$ so the factors read "$s$ plus a constant":

  $$Y(s) = \frac{ {{u}}/\tau}{s\,(s + 1/\tau)} + \frac{20}{s + 1/\tau}$$

  The second term is in the table already. The first needs partial fractions, and the cover-up method gives $+{{u}}$ over $s$ and $-{{u}}$ over $s + 1/\tau$:

  $$\begin{aligned} Y(s) &= \frac{ {{u}} }{s} - \frac{ {{u}} }{s + 1/\tau} + \frac{20}{s + 1/\tau} \\ y(t) &= {{u}} + (20 - {{u}})\,e^{-t/\tau} \end{aligned}$$

  Last, put in the time. At $t = {{t1}}\,\text{s}$ the exponent is $-t/\tau = -{{r}}$, and $e^{-{{r}}} = {{ex:5}}$:

  $$\begin{aligned} y &= {{u}} + (20 - {{u}}) \times {{ex:5}} \\ &= {{y}}\,^\circ\text{C} \end{aligned}$$

  The sensor still has ${{ex:2}}$ of the original difference left to close. That's worth knowing about any slow sensor: while the temperature is rising fast, it reads low.
```

```problem
id: step-response-overdamped
level: 3
params:
  p1: {int: [1, 3]}
  d: {int: [1, 4]}
  t1: {choice: [0.5, 1, 2]}
derived:
  p2: p1 + d
  c: p1 + p2
  k: p1 * p2
  B: -p2 / (p2 - p1)
  C: p1 / (p2 - p1)
  e1: exp(-p1 * t1)
  e2: exp(-p2 * t1)
  xt: 1 + B * e1 + C * e2
  p1t: p1 * t1
  p2t: p2 * t1
  Be: -B * e1
  Ce: C * e2
prompt: |
  A positioning servo obeys $\ddot x + {{c}}\,\dot x + {{k}}\,x = {{k}}\,u$, with time in seconds. It starts at rest at $x = 0$, and at $t = 0$ the command $u$ steps from 0 to 1. Using the Laplace transform, find $x$ at $t = {{t1}}\,\text{s}$.
answer: xt
hints:
  - With zero initial conditions, $(s^2 + {{c}}s + {{k}})\,X = {{k}}/s$. Factor the quadratic.
  - |
    Three factors in the denominator mean three partial fractions, one over $s$ and one over each of the other two factors.
solution: |
  Transform first. The servo starts at rest at zero, so both initial conditions are zero and each derivative is just a factor of $s$. The input is a unit step, $1/s$. Then divide by the quadratic, which factors as $(s + {{p1}})(s + {{p2}})$:

  $$\begin{aligned} (s^2 + {{c}}s + {{k}})\,X &= \frac{ {{k}} }{s} \\[8pt] \Longrightarrow\quad X(s) &= \frac{ {{k}} }{s\,(s + {{p1}})(s + {{p2}})} \end{aligned}$$

  Three factors underneath mean three partial fractions, $X = \dfrac{A}{s} + \dfrac{B}{s + {{p1}}} + \dfrac{C}{s + {{p2}}}$. Use the cover-up method on each, covering one factor and putting its root into the other two:

  $$\begin{aligned} A &= \frac{ {{k}} }{({{p1}})({{p2}})} = 1 \\[10pt] B &= \frac{ {{k}} }{(-{{p1}})(-{{p1}} + {{p2}})} = {{B}} \\[10pt] C &= \frac{ {{k}} }{(-{{p2}})(-{{p2}} + {{p1}})} = {{C}} \end{aligned}$$

  Each piece is in the table, so back in time

  $$x(t) = 1 + ({{B}})\,e^{-{{p1}}t} + ({{C}})\,e^{-{{p2}}t}$$

  and at $t = {{t1}}\,\text{s}$

  $$\begin{aligned} x &= 1 + B\,e^{-{{p1t}}} + C\,e^{-{{p2t}}} \\ &= 1 - {{Be:.5f}} + {{Ce:5}} = {{xt}} \end{aligned}$$

  As a check, the three coefficients add to zero, which is the servo starting at $x = 0$. And since both roots are real, there's nothing to make it oscillate, so the response climbs to 1 without overshooting.
```

```problem
id: gauge-after-shutdown
level: 1
params:
  P: {range: [50, 100], step: 5}
  a: {int: [4, 9]}
  c: {choice: [20, 25, 30, 40]}
  t: {choice: [0.04, 0.06, 0.08, 0.1]}
derived:
  taug: 1000 / c
  cma: c - a
  A: c * P / cma
  B: a * P / cma
  at: a * t
  ct: c * t
  Ae: A * exp(-at)
  Be: B * exp(-ct)
  y: Ae - Be
  real: P * exp(-at)
require: ct <= 2.5
prompt: |
  This one is half done, and you finish it.

  When an engine shuts down, its chamber pressure falls as $p(t) = {{P}}\,e^{-{{a}}t}$ (bar, with $t$ in seconds). The gauge sits at the end of a thin tube, and it follows the true pressure as a first-order lag with a time constant of $1/{{c}}\,\text{s}$, so $\dot y + {{c}}\,y = {{c}}\,p$. At shutdown it was reading the true ${{P}}\,\text{bar}$. What does it read ${{t}}\,\text{s}$ later?

  **First,** transform both sides, starting value included:

  $$(s + {{c}})\,Y - {{P}} = {{c}} \cdot \frac{ {{P}} }{s + {{a}}}$$

  **Second,** solve for $Y$ and put it all over one denominator:

  $$Y(s) = \frac{ {{P}}\,(s + {{a}} + {{c}})}{(s + {{a}})(s + {{c}})}$$

  **Third,** split it, go back to time, and put in $t$.
answer: y
unit: bar
tolerance: 0.025
hints:
  - Cover up one factor at a time and evaluate the rest at the value of $s$ that makes the covered factor zero.
  - You can check the split. At $t = 0$ the gauge reads ${{P}}\,\text{bar}$.
solution: |
  Use the cover-up method. Cover $(s + {{a}})$ and put in $s = -{{a}}$, and then the other way around:

  $$\frac{ {{P}} \times {{c}} }{ {{c}} - {{a}} } = {{A}}, \qquad \frac{ {{P}} \times {{a}} }{ {{a}} - {{c}} } = -{{B}}$$

  Both pieces are the exponential row of the table:

  $$y(t) = {{A}}\,e^{-{{a}}t} - {{B}}\,e^{-{{c}}t}$$

  At $t = {{t}}\,\text{s}$ that's ${{Ae:4}} - {{Be:4}} \approx {{y:3}}\,\text{bar}$. The true pressure by then is ${{real:3}}\,\text{bar}$, so the gauge reads high. A lagging gauge always shows you a pressure from a little while ago.
```

```problem
id: valve-then-pump
level: 3
params:
  tv: {range: [0.12, 0.27], step: 0.05}
  tp: {range: [0.5, 0.9], step: 0.05}
  t: {range: [0.3, 0.6], step: 0.05}
derived:
  diff: tp - tv
  ep: exp(-t / tp)
  ev: exp(-t / tv)
  top: tp * ep - tv * ev
  y: 1 - top / diff
  pct: 100 * y
  tv2: tv / 2
  diff2: tp - tv2
  ev2: exp(-t / tv2)
  top2: tp * ep - tv2 * ev2
  pct2: 100 * (1 - top2 / diff2)
  gain: pct2 - pct
  tp3: tp / 2
  diff3: tp3 - tv
  pct3: 100 * (1 - (tp3 * exp(-t / tp3) - tv * exp(-t / tv)) / diff3)
require: abs(diff3) > 0.04
prompt: |
  At engine start the computer orders the main valve open. The valve lags the order with a time constant $\tau_v$. The turbopump then spins up in answer to the valve, with a time constant $\tau_p$, and we'll say that the thrust follows the pump. Everything starts from rest, and all quantities are fractions of their full value, so the order is a unit step.
steps:
  - ask: |
      Write the transform of the thrust, $Y(s)$.
    lhs: Y(s)
    answer: 1 / (s * (tv * s + 1) * (tp * s + 1))
    vars: {s: [0.5, 5], tv: [0.1, 0.4], tp: [0.6, 1.5]}
    symbols: {tv: \tau_v, tp: \tau_p}
    catch:
      - {answer: 1 / ((tv * s + 1) * (tp * s + 1)), say: "That's the transfer function of the chain. What goes into it?"}
      - {answer: 1 / (s * ((tv + tp) * s + 1)), say: "Two lags in a chain aren't one lag with the time constants added. Multiply the two boxes."}
    hints:
      - Each lag is a box $1/(\tau s + 1)$, and boxes in a chain multiply.
      - The transform of the order is $1/s$.
    solution: |
      Each lag is a box $1/(\tau s + 1)$, the two boxes in a chain multiply, and what goes in is a unit step, $1/s$:

      $$Y(s) = \frac{1}{s\,(\tau_v s + 1)(\tau_p s + 1)}$$
  - ask: |
      Take it back to time. What fraction of full thrust is there at time $t$?
    lhs: y(t)
    answer: 1 - (tp * exp(-t / tp) - tv * exp(-t / tv)) / (tp - tv)
    vars: {t: [0.2, 2], tv: [0.1, 0.4], tp: [0.6, 1.5]}
    symbols: {tv: \tau_v, tp: \tau_p}
    catch:
      - {answer: (1 - exp(-t / tv)) * (1 - exp(-t / tp)), say: "It's the transforms that multiply. The two responses in time don't."}
      - {answer: 1 - exp(-t / tp), say: "That's the pump alone, answering a valve that opens at once."}
    hints:
      - Divide top and bottom by $\tau_v\tau_p$, so that each factor reads $s$ plus a constant. Then there are three factors to cover up.
      - The coefficient over $s$ is 1, and the three coefficients add to zero, because the thrust starts from nothing.
    solution: |
      Write the factors as $s + 1/\tau_v$ and $s + 1/\tau_p$, which puts $1/(\tau_v\tau_p)$ on top, and cover up each of the three in turn:

      $$Y(s) = \frac{1}{s} + \frac{\tau_v}{\tau_p - \tau_v}\cdot\frac{1}{s + 1/\tau_v} - \frac{\tau_p}{\tau_p - \tau_v}\cdot\frac{1}{s + 1/\tau_p}$$

      Each piece is in the table:

      $$y(t) = 1 - \frac{\tau_p\,e^{-t/\tau_p} - \tau_v\,e^{-t/\tau_v}}{\tau_p - \tau_v}$$

      At $t = 0$ that's zero, as it should be.
  - ask: |
      For one engine $\tau_v = {{tv}}\,\text{s}$ and $\tau_p = {{tp}}\,\text{s}$. What percentage of full thrust does it have ${{t}}\,\text{s}$ after the order?
    answer: pct
    unit: "%"
    solution: |
      The two exponentials are $e^{-{{t}}/{{tp}}} = {{ep:4}}$ and $e^{-{{t}}/{{tv}}} = {{ev:4}}$, so

      $$y = 1 - \frac{ {{tp}} \times {{ep:4}} - {{tv}} \times {{ev:4}} }{ {{tp}} - {{tv}} } \approx {{y:3}}$$

      or about ${{pct:3}}\%$.
  - ask: |
      The valve's supplier offers one that's twice as fast. How many percentage points more thrust would the engine have at that same moment?
    answer: gain
    abs: 0.6
    hints:
      - Only $\tau_v$ changes.
    solution: |
      Halve $\tau_v$ to ${{tv2}}\,\text{s}$, leave the rest alone, and the same formula gives ${{pct2:3}}\%$. That's ${{gain:.1f}}$ points more.

      A pump with half its time constant would have brought it to ${{pct3:3}}\%$ instead. The pump's pole is the one nearest the imaginary axis, so its term is the one we're waiting for.
```

## Transfer functions

Every time we've transformed an equation so far, the initial conditions have come along as extra terms. Let's see what's left when there aren't any. Set them to zero, so the system starts at rest, and transform the mass, spring and damper with a force on it, $m\ddot x + c\dot x + kx = F$.

:::think
Solve for $X(s)$. It comes out as $F(s)$ multiplied by something. What is it multiplied by?

```formula
lhs: \frac{X(s)}{F(s)}
answer: 1 / (m * s^2 + c * s + k)
vars: [m, s, c, k]
catch:
  - answer: m * s^2 + c * s + k
    say: That's what multiplies X(s). You want X(s) alone.
  - answer: 1 / (m * s + c + k)
    say: How many derivatives are there in each term?
```

---

With nothing to add for the initial conditions, each derivative is one factor of $s$ and no more:

$$\begin{aligned} (ms^2 + cs + k)\,X(s) &= F(s) \\ \Longrightarrow\quad X(s) &= \frac{1}{ms^2 + cs + k}\,F(s) \end{aligned}$$
:::

Look at the form of that. The transform of the output is the transform of the input, multiplied by a fixed fraction, and the fraction doesn't depend on what the input is. It belongs to the system. It's called the system's [[transfer-function]]:

$$G(s) = \frac{X(s)}{F(s)} = \frac{1}{ms^2 + cs + k}$$

There's nothing in $G$ that wasn't in the differential equation. It's the same equation rewritten as a ratio, and its denominator is the characteristic polynomial. And now you can see what the fractions inside the boxes of the opening figure are. Each one is the transfer function of the equation written under its box.

```problem
id: transfer-function-from-ode
type: expression
level: 2
vars: {I: [1, 10], c: [1, 10], k: [1, 50], b: [1, 20], s: [0.5, 5]}
lhs: G(s)
prompt: |
  A finned rocket's pitch angle responds to gimbal angle according to

  $$I\ddot\theta + c\,\dot\theta + k\,\theta = b\,\delta$$

  With zero initial conditions, write the transfer function $G(s) = \Theta(s)/\Delta(s)$.
answer: b/(I*s^2 + c*s + k)
catch:
  - answer: 1/(I*s^2 + c*s + k)
    say: The gimbal angle has a constant in front of it. Where does that go?
  - answer: (I*s^2 + c*s + k)/b
    say: That's input over output. The transfer function is output over input.
answerTex: \frac{b}{I s^2 + c s + k}
hints:
  - With zero initial conditions each time derivative becomes one factor of $s$.
solution: |
  With zero initial conditions the derivative rule has no extra terms, so $\ddot\theta \to s^2\Theta$ and $\dot\theta \to s\Theta$. Transform both sides and divide:

  $$\begin{aligned} (Is^2 + cs + k)\,\Theta(s) &= b\,\Delta(s) \\ G(s) = \frac{\Theta(s)}{\Delta(s)} &= \frac{b}{Is^2 + cs + k} \end{aligned}$$

  The denominator is the characteristic polynomial of the ODE, and the next section is about its roots. Put $s = 0$ and $G$ becomes $b/k$, which is the steady pitch angle per unit of steady gimbal angle, as you can see by dropping the derivatives from the equation.
```

## Poles and zeros

A fraction made of two polynomials is known, up to a constant factor, once you know where its top is zero and where its bottom is zero. Those two sets of numbers carry nearly everything there is to know about the system, and they have names.

:::key[Poles and zeros]
A [[pole]] is a value of $s$ at which $G(s)$ becomes infinite: a root of the denominator.

A [[zero]] is a value of $s$ at which $G(s) = 0$: a root of the numerator.
:::

You've met the poles twice already. They're the characteristic roots of [the second-order lesson](lesson:second-order-odes), and they're the eigenvalues of $A$ in [state space](lesson:state-space). That's three names for the same numbers, one from each way of writing the equation.

Why do they matter so much? Think about what partial fractions do. Every pole $p$ becomes a term $\dfrac{c}{s - p}$ in the split, and by the exponential row of the table that transforms back to $c\,e^{pt}$. So the poles alone tell us which shapes will appear in the response, before we've inverted anything. It's what we noticed when we transformed the exponential, where $1/(s+a)$ blew up at the exponent of $e^{-at}$.

::figure[The position of a pole fixes the shape of its term in the response. Complex poles come in conjugate pairs, and each pair gives one real oscillation.]{src="figures/s-plane-poles.svg" alt="The complex s-plane, real part across and imaginary part up, with the right half-plane shaded. Poles are marked with crosses, each beside a small sketch of the term it gives. On the real axis, a pole far to the left gives a fast decay, one nearer the origin a slow decay, one at the origin a constant, and one in the right half-plane a runaway. Conjugate pairs, one cross above the axis and one below, give a decaying oscillation in the left half-plane, a steady oscillation on the imaginary axis and a growing oscillation in the right half-plane. Arrows note that farther left means faster decay and higher means faster oscillation."}

So you can read a response off a map of the poles in the complex plane. Write a pole as $p = \sigma + j\omega$, and its term is $e^{pt} = e^{\sigma t}\,e^{j\omega t}$, an envelope times an oscillation.

- **If the real part is negative,** the term decays, with time constant $1/|\operatorname{Re}p|$.
- **If the imaginary part is nonzero,** the term oscillates at $|\operatorname{Im}p|$ radians per second.
- **If any pole lies in the right half-plane,** its term grows without limit and the system is unstable. This is the [[stability]] test of the state-space lesson in another notation.
- **The pole nearest the imaginary axis** decays most slowly, and its term is the last one you can still see.

Zeros don't add any new shapes. What they do is decide how much of each shape appears, which is to say they set the partial-fraction coefficients. We saw it in the door closer, where the numerator $s + 3$ is what fixed the coefficients at $2$ and $-1$.

```problem
id: pole-oscillation-frequency
level: 2
params:
  a: {range: [0.4, 4], step: 0.4}
  wn: {int: [3, 12]}
derived:
  b: wn^2
  re: -a / 2
  im: sqrt(b - a^2 / 4)
  f: im / (2 * pi)
  tau: 2 / a
prompt: |
  A structural bending mode of a rocket is modeled by the transfer function

  $$G(s) = \frac{K}{s^2 + {{a}}\,s + {{b}}}$$

  with $s$ in $\text{s}^{-1}$. After a sharp knock, at what frequency **in hertz** does the structure ring?
answer: f
unit: Hz
hints:
  - Find the poles from the quadratic formula. The ringing frequency in rad/s is the imaginary part.
  - Divide by $2\pi$ to convert rad/s to hertz.
solution: |
  The ringing is set by the poles, and the poles are the roots of the denominator. The quadratic formula gives

  $$s = \frac{-{{a}} \pm \sqrt{ {{a}}^2 - 4({{b}})}}{2} = {{re}} \pm j\,{{im}}\ \text{s}^{-1}$$

  The imaginary part is the ringing frequency in radians per second. One cycle is $2\pi$ radians, so divide by $2\pi$ to get hertz:

  $$f = \frac{ {{im}} }{2\pi} = {{f:3}}\,\text{Hz}$$

  The real part hasn't been wasted. It gives the envelope $e^{ {{re}}\,t}$, so the ringing dies away with a time constant of $1/|{{re}}| = {{tau:3}}\,\text{s}$.
```

```problem
id: read-the-poles
type: self
level: 2
params:
  fast: {choice: [40, 60, 80]}
  sg: {choice: [1, 2, 3]}
  w: {choice: [8, 10, 15]}
derived:
  tfast: 1000 / fast
  tslow: 1 / sg
  period: 2 * pi / w
prompt: |
  A transfer function has poles at $s = -{{fast}}$ and at $s = -{{sg}} \pm {{w}}j$ (in $\text{s}^{-1}$), and one zero. Without inverting anything, describe its response to a sharp kick: which terms appear, which disappears first, what the late part of the response looks like, and whether the system is stable. Say also what the zero does and does not change.
rubric:
  - |
    Two shapes appear, a fast real exponential $e^{-{{fast}}t}$ (time constant ≈ ${{tfast:2}}\,\text{ms}$) and a decaying oscillation $e^{-{{sg}}t}\cos({{w}}t + \phi)$ from the complex pair
  - The fast real pole dies first; late on only the oscillation is left, with envelope time constant ${{tslow:2}}\,\text{s}$ and period $\approx {{period:2}}\,\text{s}$
  - All poles are in the left half-plane, so the system is stable
  - The zero changes the sizes (and phase) of the terms, not their decay rates or frequency
solution: |
  Each pole contributes one term $e^{pt}$, so start by listing them:

  - the real pole at $-{{fast}}$ gives $e^{-{{fast}}t}$, with a time constant of $1/{{fast}}\,\text{s} \approx {{tfast:2}}\,\text{ms}$;
  - the complex pair $-{{sg}} \pm {{w}}j$ gives one decaying oscillation, $e^{-{{sg}}t}\cos({{w}}t + \phi)$.

  The fast exponential is over almost at once. What's left after that is the oscillation, ringing at ${{w}}\,\text{rad/s}$ (a period of about ${{period:2}}\,\text{s}$) inside an envelope with time constant $1/|\operatorname{Re}p| = {{tslow:2}}\,\text{s}$. The complex pair lies nearest the imaginary axis, so it's the one that dominates.

  Every pole has a negative real part, so the system is stable.

  The zero doesn't add a term and doesn't move a pole. It changes the partial-fraction coefficients, which means the size of each term and the phase $\phi$ of the oscillation.
```

```problem
id: pick-the-sensor
level: 2
params:
  tA: {choice: [8, 10, 12, 16]}
  h: {range: [40, 130], step: 10}
  wn: {choice: [200, 250, 300]}
  p1: {range: [30, 120], step: 10}
  p2: {choice: [400, 500, 600]}
  kd: {choice: [0.8, 0.85, 0.9]}
derived:
  tAs: tA / 1000
  aB: 2 * h
  bB: wn^2
  aC: p1 + p2
  bC: p1 * p2
  imB: sqrt(bB - h^2)
  sA: 4 * tA
  sB: 4000 / h
  sC: 4000 / p1
  best: min(sA, sB, sC)
require:
  - abs(ln(sA / sB)) > 0.08
  - abs(ln(sA / sC)) > 0.08
  - abs(ln(sB / sC)) > 0.08
prompt: |
  Four pressure sensors are on offer, and each supplier has sent the transfer function from true pressure to reading, with $s$ in $\text{s}^{-1}$.

  | Sensor | Transfer function |
  |:--:|:--:|
  | A | $\dfrac{1}{ {{tAs}}\,s + 1}$ |
  | B | $\dfrac{ {{bB}} }{s^2 + {{aB}}\,s + {{bB}}}$ |
  | C | $\dfrac{ {{bC}} }{s^2 + {{aC}}\,s + {{bC}}}$ |
  | D | $\dfrac{ {{kd}} }{0.005\,s + 1}$ |

  The reading goes straight into a shutdown circuit, which takes it as it comes. So once a sensor has settled it has to show the true pressure, and we want the one that settles soonest after a sudden change. Count a sensor as settled after four time constants of whichever part of its response lasts longest.

  Which would you buy? Answer with its settling time in milliseconds.
answer: best
unit: ms
hints:
  - What does each sensor read when the pressure is steady and all the derivatives are zero?
  - Each pole puts one term in the response. Which pole's term is the last to go?
solution: |
  First, does the sensor tell the truth when nothing is changing? With steady pressure the derivatives are zero, which is $s = 0$ in the transfer function. A, B and C give 1 there. D gives ${{kd}}$, so it would always read low, and the shutdown circuit would act on that. D is out, although it's the fastest of the four.

  For the other three, find the pole nearest the imaginary axis, because its term dies last.

  - A has one pole, at $-1/{{tAs}}$. Its time constant is ${{tA}}\,\text{ms}$, and four of those are ${{sA:3}}\,\text{ms}$.
  - B has the poles $-{{h}} \pm {{imB:3}}j$. It rings, inside an envelope with a time constant of $1/{{h}}\,\text{s}$, and four of those are ${{sB:3}}\,\text{ms}$.
  - C has the poles $-{{p1}}$ and $-{{p2}}$. The second is gone early. The first has a time constant of $1/{{p1}}\,\text{s}$, and four of those are ${{sC:3}}\,\text{ms}$.

  The shortest of the three is ${{best:3}}\,\text{ms}$. Whenever B comes out ahead I'd look at how far its ringing overshoots before buying it, because a shutdown circuit can be tripped by an overshoot too.
```

```problem
id: damper-or-strut
level: 3
cases:
  - {strut: 1, verdict: "The damping coefficient hasn't changed at all, so the damper is fine. Something that carries load has gone soft, and I'd look for a crack or a loose joint in the struts."}
  - {strut: 0, verdict: "So the struts are as stiff as ever, and it's the damper that has gone weak. The ringing got faster only because a heavily damped shelf rings slower than its natural frequency, and now there's less to hold it back."}
params:
  fn: {range: [2, 4], step: 0.2}
  z: {choice: [0.35, 0.4, 0.45, 0.5]}
  q: {choice: [0.7, 0.75, 0.8, 0.85]}
  cq: {choice: [0.3, 0.4, 0.5]}
  m: {range: [40, 90], step: 5}
derived:
  wn: 2 * pi * fn
  s1: z * wn
  w1: wn * sqrt(1 - z^2)
  kf: if(strut == 1, q, 1)
  cf: if(strut == 1, 1, cq)
  s2: s1 * cf
  w2: sqrt(kf * wn^2 - s2^2)
  f1: sig(w1 / (2 * pi), 4)
  f2: sig(w2 / (2 * pi), 4)
  t1: sig(1 / s1, 4)
  t2: sig(1 / s2, 4)
  g1: 1 / t1
  g2: 1 / t2
  o1: 2 * pi * f1
  o2: 2 * pi * f2
  k1: g1^2 + o1^2
  k2: g2^2 + o2^2
  ans: 100 * (kf - 1)
prompt: |
  A shelf of avionics, ${{m}}\,\text{kg}$ in all, stands on four struts with a damper beside them. Before the flight somebody hit it with a soft hammer and recorded how it rang, and after the flight they did it again.

  | | Before | After |
  |:--|:--:|:--:|
  | Ringing frequency (Hz) | {{f1}} | {{f2}} |
  | Time constant of the envelope (s) | {{t1}} | {{t2}} |

  Has the stiffness of the struts changed, or only the damper? Answer with the change in stiffness in percent, negative if they've gone softer, and 0 if it's the same as before.
answer: ans
unit: "%"
abs: 1.5
hints:
  - Each record gives you the poles. What polynomial has those roots?
  - The shelf obeys $m\ddot x + c\dot x + kx = 0$. Where does $k/m$ appear in the polynomial?
solution: |
  Each record gives a pair of poles, $-\sigma \pm j\omega$, with $\sigma$ one over the envelope's time constant and $\omega$ the ringing frequency in radians per second. The polynomial with those roots is

  $$(s + \sigma)^2 + \omega^2 = s^2 + 2\sigma s + (\sigma^2 + \omega^2)$$

  and for the shelf it's $s^2 + \tfrac cm s + \tfrac km$. So the stiffness shows up in $\sigma^2 + \omega^2$, and not in the frequency alone.

  Before: $k/m = (1/{{t1}})^2 + (2\pi \times {{f1}})^2 \approx {{k1:4}}\,\text{s}^{-2}$.

  After: $k/m = (1/{{t2}})^2 + (2\pi \times {{f2}})^2 \approx {{k2:4}}\,\text{s}^{-2}$.

  The mass is the same both times, so it cancels, and the stiffness has changed by ${{ans:int}}\%$. {{verdict}}
```

```problem
id: cancel-the-pole
type: self
level: 3
prompt: |
  A bare rocket is unstable: left alone, it tips over, and its transfer function has a pole at $s = +0.5$. A colleague has designed a controller and writes:

  "I put a zero in the controller at $s = 0.5$. It cancels the rocket's bad pole, and what's left from command to response is $\dfrac{4}{s + 4}$, which is stable and quick. We're done."

  You know the rocket's pole isn't at 0.5 exactly. Mass and thrust change during the burn, and today it's at 0.52, so the whole thing is really

  $$\frac{4\,(s - 0.5)}{(s - 0.52)(s + 4)}$$

  Write your reply. Work out what happens after a unit step in the command, and give roughly the time at which the term your colleague thought was gone is as big as the response they wanted. Then say whether tuning the zero more carefully would save the design.
rubric:
  - There's still a term $e^{0.52t}$ in the response. The zero only made its coefficient small, about 0.034
  - It grows to about 1 after 6 to 7 seconds, and goes on growing
  - Tuning can't save it, because the match is never exact and a gust or a starting tilt sets the growing term going anyway. The pole has to be moved, not covered up
solution: |
  I don't think we're done, I'm afraid. The pole at 0.52 is still there. Put a unit step in and split the result, and the piece that belongs to that pole has the coefficient

  $$\left.\frac{4\,(s - 0.5)}{s\,(s + 4)}\right|_{s = 0.52} = \frac{4 \times 0.02}{0.52 \times 4.52} \approx 0.034$$

  So the zero has made the bad term small, and that's all a zero can do. The term is $0.034\,e^{0.52t}$. It reaches 1, which is about the size of the response you wanted, when

  $$t = \frac{\ln(1/0.034)}{0.52} \approx 6.5\,\text{s}$$

  and four seconds later it's eight times bigger. On a plot of the first two seconds you wouldn't see it.

  Tuning the zero buys a little time. Get it ten times closer and the coefficient is ten times smaller, which delays the trouble by $\ln 10/0.52$, about 4.4 seconds. And even a perfect match wouldn't help on a real rocket, because the cancellation is only in the path from command to response. A gust, or a small tilt at the start, sets the $e^{0.52t}$ going by itself. The controller has to use feedback to move that pole into the left half-plane.
```

## Boxes in a chain

Now we can go back to the rocket and its row of boxes, starting with the first two. I told you at the start that engineers simply multiply the fractions, and I haven't yet shown that they may.

:::think
For the small rocket of the opening, the gimbal actuator is $G_a(s) = \dfrac{1}{\tau s + 1}$. Its pitch dynamics $\ddot\theta = b\,\delta$ give $G_r(s) = \dfrac{b}{s^2}$. The output of the first box is the input of the second. Start from that, and work out the transfer function from gimbal *command* to pitch angle. Once you have it, find its poles, and say what each of them belongs to.

```formula
lhs: \frac{\Theta(s)}{\Delta_c(s)}
answer: b / (s^2 * (tau * s + 1))
vars: [b, s, tau]
symbols: {tau: \tau}
catch:
  - answer: b / s^2 + 1 / (tau * s + 1)
    say: Adding is for boxes side by side that share an input. Here the second box works on what the first one puts out.
  - answer: b / s^2
    say: That starts from the angle the engine is really at. Start from the command.
```

---

Call the command $\Delta_c$ and the actual gimbal angle $\Delta$. The actuator box says $\Delta = G_a\,\Delta_c$ and the rocket box says $\Theta = G_r\,\Delta$. Put the first into the second:

$$\frac{\Theta(s)}{\Delta_c(s)} = G_r(s)\,G_a(s) = \frac{b}{s^2\,(\tau s + 1)}$$

So boxes in a chain multiply. We've got a third-order system here, and we never had to write down a third-order [[differential-equation|differential equation]].

The poles are $s = 0$, twice, and $s = -1/\tau$. The double pole at the origin is the rocket itself, which has neither a restoring torque nor any damping, so once it's turning it just drifts. The third pole belongs to the actuator. With a 10 Hz bandwidth, $\tau \approx 16\,\text{ms}$ and the pole lies at about $-63\,\text{s}^{-1}$, far out to the left. Its term is fast and makes no trouble unless a controller tries to act on that time scale.
:::

The rule we used there holds for any chain, and it answers the question from the start of the lesson. Each box multiplies the transform of its input by its own transfer function. When the output of one box is the input of the next, the second multiplication acts on the result of the first, and that's all there is to it. So the chain in the opening figure, actuator, rocket and gyro, is one fraction, the product of three. Its denominator is a fifth-degree polynomial, and its five poles are the poles of the three boxes taken together.

```problem
id: hard-over
level: 3
params:
  F: {range: [1500, 2500], step: 100}
  l: {range: [12, 18], step: 1}
  I7: {range: [3, 6], step: 0.5}
  del: {choice: [3, 4, 5, 6]}
  R: {choice: [3, 4, 5, 6, 8]}
  tau: {choice: [0.1, 0.15, 0.2, 0.25]}
derived:
  M: F * l
  b: F * 1000 * l / (I7 * 1e7)
  al: b * del
  t0: R / al
  t: t0 + tau
  k: t0 / tau
  kt: t / tau
require: [k > 4, k < 14]
prompt: |
  A software fault tells the engine to swivel to ${{del}}^\circ$ and stay there. The engine follows its orders as a first-order lag with a time constant of ${{tau}}\,\text{s}$. It pushes with ${{F}}\,\text{kN}$, its gimbal is ${{l}}\,\text{m}$ from the rocket's center of mass, and the rocket's moment of inertia about that point is ${{I7}} \times 10^7\,\text{kg·m}^2$. Leave the air out of it.

  The rocket had been flying straight. An abort system fires when the pitch rate reaches ${{R}}$ degrees per second. How long after the faulty order is that?
answer: t
unit: s
tolerance: 0.02
hints:
  - There are two boxes between the order and the pitch rate. What does the second one do with the engine's angle?
  - The torque is $F l \sin\delta \approx F l\,\delta$, and [torque is $I$ times the angular acceleration](lesson:rotational-dynamics).
  - A few time constants after the order, one of the terms in the response has died away.
solution: |
  The order goes through a chain. The first box is the engine's lag, $1/(\tau s + 1)$. The second is the rocket: the sideways part of the thrust makes a torque $F l\,\delta$, so the pitch rate $\omega$ obeys $I\dot\omega = F l\,\delta$, which is a box $b/s$ with

  $$b = \frac{F l}{I} = \frac{ {{F}} \times 10^3 \times {{l}} }{ {{I7}} \times 10^7 } = {{b:5}}\,\text{s}^{-2}$$

  The order is a step of height $\delta_0 = {{del}}^\circ$, so the transform of the rate is

  $$\Omega(s) = \frac{b\,\delta_0}{s^2\,(\tau s + 1)} = b\,\delta_0\left[\frac{1}{s^2} - \frac{\tau}{s} + \frac{\tau}{s + 1/\tau}\right] \quad\Longrightarrow\quad \omega(t) = b\,\delta_0\left[t - \tau + \tau e^{-t/\tau}\right]$$

  (The table has no row for $1/s^2$, but it's the $t\,e^{-at}$ row with $a = 0$, so it goes back to $t$.) The exponential is soon gone, and then the rate climbs in a straight line that starts $\tau$ late. With $b\,\delta_0 = {{b:5}} \times {{del}} \approx {{al:4}}\,^\circ/\text{s}^2$, it reaches ${{R}}\,^\circ/\text{s}$ at

  $$t = \frac{ {{R}} }{ {{al:4}} } + {{tau}} \approx {{t:3}}\,\text{s}$$

  By then the exponential is down to $e^{-{{kt:3}}}$, so we were right to drop it. Leave out the engine's lag and you'd say ${{t0:3}}\,\text{s}$, which is one time constant too soon. A slow actuator is a nuisance everywhere else, but here it buys a moment.
```

:::rule[What to read from a transfer function]
- **The poles** give stability, time constants and ringing frequencies.
- **$G(0)$** is the steady output per unit of constant input, once everything has settled (provided the system is stable). When the output is steady every derivative is zero, and setting $s = 0$ in the polynomials is what does that. For the spring, $G(0) = 1/k$: a constant force $F$ stretches it by $F/k$.
- **$G(j\omega)$**, which you get by putting $s = j\omega$, is the response to a sinusoid of frequency $\omega$. That's the [frequency response](lesson:forced-response).
:::

From here the Control part takes over. [Transfer functions and block diagrams](lesson:transfer-functions) turns the multiplying of boxes into a design method, and [stability and the s-plane](lesson:stability-poles) is about moving poles to where we want them.

:::recap
- $e^{st}$ is unchanged by $d/dt$ apart from a factor $s$. The Laplace transform writes signals in terms of these exponentials, so differentiation becomes multiplication: $\mathcal{L}\{\dot x\} = sX - x(0)$.
- The procedure is to transform, solve for $X(s)$ by algebra, split into partial fractions, and read each piece from the table.
- With zero initial conditions, the output is $G(s)$ times the input. $G(s)$ is the transfer function, the ODE written as a fraction.
- Poles (roots of the denominator) are the characteristic roots and the eigenvalues of $A$. Each pole $p$ contributes $e^{pt}$, which decays in the left half-plane, grows in the right half-plane and oscillates if $p$ has an imaginary part.
- Zeros (roots of the numerator) set how strongly each of those terms appears.
:::
