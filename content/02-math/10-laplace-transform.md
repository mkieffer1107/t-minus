---
id: laplace-transform
title: The Laplace Transform
summary: Why multiplying by e to the −st and integrating turns a derivative into a factor of s, how that solves linear ODEs by algebra, and what a transfer function's poles tell you.
minutes: 44
prereqs:
  - second-order-odes
  - complex-numbers
exercises:
  - second-order-odes
objectives:
  - Transform common signals and use the derivative rule
  - Solve a linear ODE with initial conditions by transform and partial fractions
  - Define a transfer function and find its poles and zeros
  - Read the shape of a time response from the pole locations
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

That ought to look suspicious. Since when can you multiply differential equations? What makes it legitimate is the Laplace transform, which turns differentiation into multiplication by a number, and so turns a differential equation into algebra. The whole [Control part](lesson:feedback) is written in its language, so we'd better see where it comes from.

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
Work out two transforms straight from the definition: the unit step, $f(t) = 1$ for $t \ge 0$, and the decaying exponential $f(t) = e^{-at}$.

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
    After shutdown, a thruster's chamber pressure decays as $p(t) = P\,e^{-at}$. Write its Laplace transform in terms of `P`, `a` and `s`.
  - |
    Use the table and linearity to write the Laplace transform of $P\,e^{-at}$, in terms of `P`, `a` and `s`.
answer: P/(s + a)
answerTex: \frac{P}{s+a}
solution: |
  The table has $\mathcal{L}\{e^{-at}\} = \dfrac{1}{s+a}$. The transform is linear, so the constant $P$ just rides along in front:

  $$\mathcal{L}\{P\,e^{-at}\} = \frac{P}{s+a}$$

  Notice that it's infinite at $s = -a$, which is the signal's exponent.
```

## Derivatives become multiplication by s

All of that was preparation. What we built the transform for is what it does to a derivative, and we picked the weight $e^{-st}$ so that this would come out well.

:::think
Apply the definition to $\dot x(t)$ and integrate by parts, this time keeping the bracket. What do you get in terms of $X(s)$?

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
prompt: |
  Transform the left-hand side of $\tau\dot x + x = u$ when the initial value is $x(0) = x_0$. Write the result in terms of `tau`, `s`, `X` (standing for $X(s)$) and `x0`.
answer: tau*(s*X - x0) + X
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

## Transfer functions

Every time we've transformed an equation so far, the initial conditions have come along as extra terms. Let's see what's left when there aren't any. Set them to zero, so the system starts at rest, and transform the mass, spring and damper with a force on it, $m\ddot x + c\dot x + kx = F$:

$$\begin{aligned} (ms^2 + cs + k)\,X(s) &= F(s) \\ \Longrightarrow\quad X(s) &= \frac{1}{ms^2 + cs + k}\,F(s) \end{aligned}$$

Look at the form of that. The transform of the output is the transform of the input, multiplied by a fixed fraction, and the fraction doesn't depend on what the input is. It belongs to the system. It's called the system's [[transfer-function]]:

$$G(s) = \frac{X(s)}{F(s)} = \frac{1}{ms^2 + cs + k}$$

There's nothing in $G$ that wasn't in the differential equation. It's the same equation rewritten as a ratio, and its denominator is the characteristic polynomial. And now you can see what the fractions inside the boxes of the opening figure are. Each one is the transfer function of the equation written under its box.

```problem
id: transfer-function-from-ode
type: expression
level: 2
vars: {I: [1, 10], c: [1, 10], k: [1, 50], b: [1, 20], s: [0.5, 5]}
prompt: |
  A finned rocket's pitch angle responds to gimbal angle according to

  $$I\ddot\theta + c\,\dot\theta + k\,\theta = b\,\delta$$

  With zero initial conditions, write the transfer function $G(s) = \Theta(s)/\Delta(s)$ in terms of `I`, `c`, `k`, `b` and `s`.
answer: b/(I*s^2 + c*s + k)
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

## Boxes in a chain

Now we can go back to the rocket and its row of boxes, starting with the first two.

:::think
For the small rocket of the opening, the gimbal actuator is $G_a(s) = \dfrac{1}{\tau s + 1}$. Its pitch dynamics $\ddot\theta = b\,\delta$ give $G_r(s) = \dfrac{b}{s^2}$. The output of the first box is the input of the second. What is the transfer function from gimbal *command* to pitch angle, and where are its poles?

---

Call the command $\Delta_c$ and the actual gimbal angle $\Delta$. The actuator box says $\Delta = G_a\,\Delta_c$ and the rocket box says $\Theta = G_r\,\Delta$. Put the first into the second:

$$\frac{\Theta(s)}{\Delta_c(s)} = G_r(s)\,G_a(s) = \frac{b}{s^2\,(\tau s + 1)}$$

So boxes in a chain multiply. We've got a third-order system here, and we never had to write down a third-order differential equation.

The poles are $s = 0$, twice, and $s = -1/\tau$. The double pole at the origin is the rocket itself, which has neither a restoring torque nor any damping, so once it's turning it just drifts. The third pole belongs to the actuator. With a 10 Hz bandwidth, $\tau \approx 16\,\text{ms}$ and the pole lies at about $-63\,\text{s}^{-1}$, far out to the left. Its term is fast and makes no trouble unless a controller tries to act on that time scale.
:::

The rule we used there holds for any chain, and it answers the question from the start of the lesson. Each box multiplies the transform of its input by its own transfer function. When the output of one box is the input of the next, the second multiplication acts on the result of the first, and that's all there is to it. So the chain in the opening figure, actuator, rocket and gyro, is one fraction, the product of three. Its denominator is a fifth-degree polynomial, and its five poles are the poles of the three boxes taken together.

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
