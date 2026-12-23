---
id: nonlinear-linearization
title: Linearizing Nonlinear Systems
summary: A nonlinear system near a state where it can sit still behaves like a linear one, so the eigenvalues we already know how to find tell us whether it stays there, and we work out how far from that state the answer can be trusted.
minutes: 100
prereqs:
  - state-space
  - approximations
exercises:
  - state-space
  - first-order-odes
  - second-order-odes
objectives:
  - Find the equilibrium points of a nonlinear system
  - Work out the Jacobian and linearize about an equilibrium
  - Decide whether an equilibrium is stable from the eigenvalues of the linearization
  - Say when and why a linear model stops being trustworthy
practice:
  - settle-the-level
  - small-chute-first
  - out-of-the-wind
  - bistable
  - fin-that-rocks
  - faster-than-gravity
  - past-saving
terms:
  - equilibrium-point
  - jacobian
  - operating-point
  - nonlinear-system
  - local-stability
notes: 'The pendulum, hanging (stable) vs inverted (unstable): same equations, different equilibria. The
  inverted pendulum is the "broom problem" and the template for rocket attitude. Widget: pendulum phase
  portrait with linearized trajectories overlaid near each equilibrium.'
---

Stand a broom upright on the palm of your hand and try to keep it there. You can do it, but only by working at it. The broom starts to tip, your hand chases it, and the moment you stop chasing, it's on the floor. Now hang the same broom from a nail and give it a push. It swings, settles down, and stays where it is with no help from anybody.

It's the same stick both times, pivoting under the same gravity, and we'll see that a single equation of motion, $\ddot\theta = -(g/L)\sin\theta$, covers both. All that differs is whether the stick starts near the bottom of its swing or near the top, and that decides whether it looks after itself or needs somebody steering it the whole time. A rocket whose center of pressure lies ahead of its center of mass is in the balanced broom's position, because the air pushes any tilt further over.

How do you tell which kind of resting place you've got, without building the thing and watching it fall over?

## Equilibria

We'll write the system the way the [state-space](lesson:state-space) lesson did, as a list of states $\mathbf{x}$ and a rule that gives their rates of change, $\dot{\mathbf{x}} = f(\mathbf{x})$. In that lesson the rule was always a matrix times the state, $\dot{\mathbf{x}} = A\mathbf{x}$, and the eigenvalues of $A$ told us everything. A system like that is linear. When $f$ is anything else, with the sine of a state in it, or a square, or two states multiplied together, we have a [[nonlinear-system]], and two things we've been leaning on go away. Superposition fails, which is to say that doubling the disturbance no longer simply doubles the response. And in general there's no formula for the solution at all.

So let's ask for less. Forget the whole motion for a moment and ask only where the system could sit still. A state $\mathbf{x}^*$ at which every rate of change is zero is called an [[equilibrium-point]]:

$$f(\mathbf{x}^*) = 0$$

Put the system exactly there and it stays there. The simplest example I know has a single state. A body falls through air, gravity speeds it up at $g$, and drag slows it down by an amount that grows as the square of its speed. So the speed $v$, measured downward, obeys

$$\dot v = g - k v^2 \qquad (k \text{ in } 1/\text{m})$$

The number $k$ collects the body's size, shape and mass and the density of the air. Its units have to be 1/m so that $kv^2$ comes out as an acceleration: $(1/\text{m})(\text{m}^2/\text{s}^2) = \text{m/s}^2$.

:::think
Set $\dot v = 0$ to find the speed $v^*$ at which the body could go on falling forever. Then, without solving the differential equation, decide whether that equilibrium is stable: what's the sign of $\dot v$ just below it, and just above it?

```formula
lhs: v^*
answer: sqrt(g / k)
vars: [g, k]
catch:
  - answer: g / k
    say: Check the units. This one is a speed squared.
  - answer: sqrt(k / g)
    say: With this one, more drag would mean a faster fall. Which way up should it be?
```

---

Setting $g - kv^2 = 0$ gives $v^* = \sqrt{g/k}$. That's the terminal speed, where drag exactly cancels gravity.

Below $v^*$ the drag term $kv^2$ is smaller than $g$, so $\dot v$ is positive and the body speeds up, toward $v^*$. Above $v^*$ drag wins, $\dot v$ is negative, and the body slows down, toward $v^*$ again. From either side the speed heads back, so the equilibrium is stable.
:::

Notice how little that took. We solved nothing, and only looked at the sign of the rate of change on each side of the equilibrium. The rest of the lesson is that same look, taken with more care and with more than one state.

```problem
id: terminal-speed
level: 1
quick: true
params:
  g: 9.81
  k: {range: [0.002, 0.01], step: 0.001}
derived:
  vstar: sqrt(g / k)
prompts:
  - |
    A body falls with $\dot v = g - kv^2$, where $g = 9.81\,\text{m/s}^2$ and $k = {{k}}\,\text{m}^{-1}$. What is its terminal speed in m/s?
  - |
    Find the equilibrium speed of $\dot v = 9.81 - {{k}}\,v^2$ (speed in m/s).
answer: vstar
unit: m/s
solution: |
  At the equilibrium, the terminal speed, nothing is changing, so set $\dot v = 0$. That leaves $g = k v^{*2}$, and solving for $v^*$,
  $$v^* = \sqrt{g/k} = \sqrt{9.81/{{k}}} = {{vstar:4}}\,\text{m/s}$$
```

```problem
id: terminal-expression
type: expression
level: 2
vars: {m: [1, 500], g: [1, 20], rho: [0.1, 1.2], Cd: [0.3, 1.5], A: [0.1, 5]}
prompt: |
  A body of mass $m$, drag coefficient $C_D$ and frontal area $A$ falls in air of density $\rho$. Its drag is $\tfrac12\rho C_D A v^2$. Write the terminal speed in terms of these and the local gravity $g$.
lhs: v^*
symbols: {rho: \rho, Cd: C_D}
catch:
  - {answer: sqrt(m * g / (rho * Cd * A)), say: "Close. What happened to the one half in the drag?"}
  - {answer: 2 * m * g / (rho * Cd * A), say: "That's the square of the speed."}
answer: sqrt(2 * m * g / (rho * Cd * A))
answerTex: \sqrt{\dfrac{2mg}{\rho C_D A}}
solution: |
  Newton's second law for the falling body is $m\dot v = mg - \tfrac12\rho C_D A v^2$. Divide by $m$ and compare with $\dot v = g - kv^2$, and you can read off $k = \rho C_D A/(2m)$. Setting $\dot v = 0$ then gives

  $$v^* = \sqrt{g/k} = \sqrt{\frac{2mg}{\rho C_D A}}$$
```

```problem
id: small-chute-first
level: 2
cases:
  - {alt: 3, rho: 0.91}
  - {alt: 4, rho: 0.82}
  - {alt: 5, rho: 0.74}
params:
  m: {range: [600, 2000], step: 100}
  vt: {range: [7, 10], step: 0.5}
  N: {range: [4, 8], step: 1}
derived:
  W: m * 9.81
  S: 2 * W / (1.225 * vt^2)
  pull: N * W
  vo: sqrt(2 * pull / (rho * S))
  S1: 2 * W / (rho * vo^2)
prompt: |
  A spent booster of ${{m}}\,\text{kg}$ comes home on parachutes and falls into the sea. It mustn't hit the water at more than ${{vt}}\,\text{m/s}$, and the air down there has a density of $1.225\,\text{kg/m}^3$. The main parachute is made just large enough for that.

  The main opens at ${{alt}}\,\text{km}$, where the density is ${{rho}}\,\text{kg/m}^3$, and it fills almost at once, before the booster has had any time to slow down. The fittings it hangs from can take a pull of ${{N}}$ times the booster's weight and no more. So a smaller parachute comes out first, to bring the booster to a steady speed at which the main can safely open, and it's let go as the main fills.

  How small may that first parachute be? Give its drag area $C_D A$ in square meters. Take $g = 9.81\,\text{m/s}^2$ and ignore the drag on the booster itself.
answer: S1
unit: m²
tolerance: 0.03
hints:
  - The booster settles twice, once under each parachute. What's true of the drag each time?
  - Start with the main. Its drag area follows from the speed at the water, and then the pull it may give fixes the fastest the booster can be falling when it opens.
solution: |
  Three speeds are tied together here, so start from the one we know. At the water the booster is at its terminal speed under the main, and there the drag equals the weight, $W = {{m}} \times 9.81 = {{W}}\,\text{N}$:

  $$\tfrac12\rho\,(C_D A)\,v^2 = W \qquad\Longrightarrow\qquad C_D A = \frac{2 \times {{W}} }{1.225 \times {{vt}}^2} \approx {{S}}\,\text{m}^2$$

  When that parachute fills at ${{alt}}\,\text{km}$ it may pull with ${{N}}W = {{pull}}\,\text{N}$, which sets the fastest the booster can be going:

  $$v = \sqrt{\frac{2 \times {{pull}} }{ {{rho}} \times {{S}} }} \approx {{vo}}\,\text{m/s}$$

  That has to be the terminal speed under the first parachute, at the same height. So the drag equals the weight once more:

  $$C_D A = \frac{2 \times {{W}} }{ {{rho}} \times {{vo}}^2} \approx {{S1:3}}\,\text{m}^2$$

  Look at the two areas and you'll find one is ${{N}}$ times the other. It had to be. At the same speed in the same air the main pulls with ${{N}}$ weights and the first parachute with one, so neither the height nor the density there made any difference.
```

## The slope at the equilibrium

We know the falling body ends up at $v^*$. How quickly does it get there?

To answer that we need more than the sign of $\dot v$ near $v^*$. We need its size. So let's measure the speed from the equilibrium, writing $v = v^* + \delta$, where $\delta$ is a small deviation. Since $v^*$ is a constant, $\delta$ changes exactly as fast as $v$ does, so

$$\dot\delta = g - k\,(v^* + \delta)^2$$

:::think
Multiply that out. What you know about $v^*$ gets rid of two of the terms, and one of the others is too small to matter as long as $\delta$ is small. What's left?

```formula
lhs: \dot\delta
answer: -2 * k * vs * delta
vars: [k, vs, delta]
symbols: {vs: v^*, delta: \delta}
catch:
  - answer: -2 * k * vs * delta - k * delta^2
    say: That's exact. Now compare the sizes of the two terms when the deviation is small, and drop one.
  - answer: 2 * k * vs * delta
    say: Check the sign. If the body is falling a little too fast, should it speed up or slow down?
  - answer: -k * vs * delta
    say: When you square a sum, how many times does the cross term turn up?
```

---

Multiplied out, the right-hand side is

$$\dot\delta = g - kv^{*2} - 2kv^*\delta - k\delta^2$$

The first two terms cancel, because $v^*$ is the speed at which gravity and drag balance. The last is the square of something small. At $v^* = 55\,\text{m/s}$, say, and a deviation of $1\,\text{m/s}$, it's less than a hundredth of the term before it. Drop it and we have

$$\dot\delta \approx -2kv^*\,\delta$$
:::

Multiplying out worked because $f(v) = g - kv^2$ is such a simple function. There's a way to the same place that works for any function. Use the first-order [[taylor-series|Taylor expansion]] from the [approximations](lesson:approximations) lesson, $f(a + \delta) \approx f(a) + f'(a)\,\delta$, which replaces a curve near the point $a$ by its tangent line there. Here the point is $v^*$:

$$\begin{aligned} \dot\delta &= f(v^* + \delta) \approx \underbrace{f(v^*)}_{0} + f'(v^*)\,\delta \\ f'(v) &= -2kv \end{aligned}$$

The first term is zero, because being zero there is what makes $v^*$ an equilibrium. Only the slope term survives. The figure shows what we've done. Near $v^*$ the curve $f(v)$ has been swapped for its tangent, and the tangent crosses zero at $v^*$ going downhill, so a little above the equilibrium the rate is negative and a little below it's positive. Those are the inward-pointing arrows on the speed axis.

::figure[The rate of change $f(v) = g - kv^2$ of a falling body's speed, plotted against the speed. The curve crosses zero at the terminal speed $v^*$, and near that point its tangent line, the linearization, stands in for it well. The slope there is negative, so from either side the speed moves toward $v^*$, as the arrows on the axis show.]{src="figures/nonlinear-linearization-tangent.svg" alt="A downward-curving parabola of rate of change against speed, starting at g on the vertical axis and crossing zero at v-star. A straight tangent line touches it at v-star with slope f-prime of v-star. On the horizontal axis, arrows on both sides of v-star point toward it."}

So the deviation obeys $\dot\delta = f'(v^*)\,\delta$, and we've met that equation before. It's the one from [first-order ODEs](lesson:first-order-odes), $\dot y = -y/\tau$, whose solution is $y = y_0\,e^{-t/\tau}$. Match the two and $-1/\tau = f'(v^*)$, so the deviation dies away with a [[time-constant]]

$$\tau = -\frac{1}{f'(v^*)}$$

The slope at the equilibrium tells us two things, then. Its sign decides stability: a negative slope gives a decaying exponential, and a positive one would give $e^{+t/|\tau|}$, a deviation that grows. Its size sets the pace.

Let's try it on a skydiver a few kilometers up, for whom $k$ is about $0.0032\,\text{m}^{-1}$:

$$\begin{aligned} v^* &= \sqrt{9.81/0.0032} = 55.4\,\text{m/s} \\ f'(v^*) &= -2(0.0032)(55.4) \approx -0.354\,\text{s}^{-1} \\ \tau &= -1/f'(v^*) = 2.8\,\text{s} \end{aligned}$$

That's about 200 km/h. If a gust leaves the skydiver 5 m/s off that speed, then $2.8\,\text{s}$ later the gap is down to 37% of 5, about 1.8 m/s, and after three time constants, about eight and a half seconds, it's a quarter of a meter per second. A few seconds after a small upset, the speed has forgotten it.

I said small, and I meant it. The tangent stands in for the curve only near $v^*$, so 2.8 s describes the last part of the approach. Someone who has just left the aircraft, at $v = 0$, is nowhere near the tangent point, and the number isn't to be trusted there.

```problem
id: settling-time-constant
level: 2
params:
  g: 9.81
  k: {range: [0.002, 0.01], step: 0.001}
derived:
  vstar: sqrt(g / k)
  fp: -2 * k * vstar
  tau: -1 / fp
prompt: |
  For $\dot v = g - kv^2$ with $g = 9.81\,\text{m/s}^2$ and $k = {{k}}\,\text{m}^{-1}$, linearize about the terminal speed and find the time constant of the approach to it, in seconds.
answer: tau
unit: s
hints:
  - Differentiate $f(v) = g - kv^2$ with respect to $v$, and put $v = v^*$ into the result.
solution: |
  First we need the equilibrium. Setting $\dot v = 0$ gives the terminal speed, $v^* = \sqrt{g/k} = {{vstar:4}}\,\text{m/s}$. Then the slope of $f(v) = g - kv^2$ at that speed, which is $f'(v^*) = -2kv^* = {{fp:4}}\,\text{s}^{-1}$.

  A small deviation obeys $\dot\delta = f'(v^*)\,\delta$, so it decays as $e^{f' t}$, and comparing with $e^{-t/\tau}$ gives $\tau = -1/f'(v^*) = {{tau:3}}\,\text{s}$. (In closed form, $\tau = 1/(2kv^*) = v^*/(2g)$, since $kv^{*2} = g$.)
```

```problem
id: settle-the-level
level: 1
params:
  A: {range: [0.6, 1.4], step: 0.1}
  h: {range: [1.5, 3], step: 0.25}
  q: {range: [0.015, 0.03], step: 0.005}
  d: {range: [4, 9], step: 1}
derived:
  C: sig(q / sqrt(h), 3)
  root: q / C
  hs: root^2
  fp: -C / (2 * A * root)
  tau: -1 / fp
  t: tau * ln(d)
prompt: |
  This one is half done, and you finish it.

  At an engine test stand, cooling water runs out through a pipe at the bottom of an open tank, and a pump tops the tank up at a steady $q = {{q}}\,\text{m}^3/\text{s}$. The outflow is $C\sqrt h$, where $h$ is the depth and $C = {{C}}$ in SI units, and the tank's cross-section is $A = {{A}}\,\text{m}^2$. So the depth obeys

  $$\dot h = \frac{q - C\sqrt h}{A}$$

  The pump hiccups and leaves the water ${{d}}\,\text{cm}$ below its steady depth. How long does it take to get back to within $1\,\text{cm}$?

  **First,** the steady depth. Setting $\dot h = 0$ gives $\sqrt{h^*} = q/C = {{root}}$, so $h^* = {{hs:3}}\,\text{m}$.

  **Second,** the slope of the right-hand side, by differentiating it with respect to $h$:

  $$f'(h) = -\frac{C}{2A\sqrt h}$$

  **Third,** put the steady depth into that slope, and work out from it how the missing ${{d}}\,\text{cm}$ dies away.
answer: t
unit: s
tolerance: 0.03
hints:
  - The deviation obeys $\dot\delta = f'(h^*)\,\delta$, so $f'(h^*)$ is $-1/\tau$.
  - It has to shrink from ${{d}}\,\text{cm}$ to $1\,\text{cm}$. How many time constants is that?
solution: |
  At the steady depth the slope is

  $$f'(h^*) = -\frac{ {{C}} }{2 \times {{A}} \times {{root}} } \approx {{fp}}\,\text{s}^{-1} \qquad\Longrightarrow\qquad \tau = -\frac{1}{f'(h^*)} \approx {{tau}}\,\text{s}$$

  The gap goes as $e^{-t/\tau}$, and we want the time at which it's down by a factor of ${{d}}$:

  $$t = \tau\ln {{d}} \approx {{t:3}}\,\text{s}$$

  We're entitled to the linear model here because ${{d}}\,\text{cm}$ is small next to a depth of ${{hs:3}}\,\text{m}$.
```

```problem
id: faster-than-gravity
type: self
level: 2
prompt: |
  A test article is to be let go from a hovering helicopter. In the air it obeys $\dot v = g - kv^2$ with $k = 0.0032\,\text{m}^{-1}$, which gives it a terminal speed of $55.4\,\text{m/s}$ and a time constant of $2.8\,\text{s}$.

  A colleague writes: "After three time constants only 5% of the gap is left. So it'll be at 95% of its terminal speed $8.5\,\text{s}$ after we let go."

  Write the reply you'd send. Work out the acceleration your colleague's model gives at the moment of release and say what's wrong with it. Then say whether the real article needs more or less than $8.5\,\text{s}$, how you know, and how you'd get the right number.
rubric:
  - At release the linear model gives $v^*/\tau \approx 19.6\,\text{m/s}^2$, twice what gravity alone can do
  - The real article takes longer, because the curve $g - kv^2$ lies below its tangent everywhere, so the real acceleration is always smaller than the model's
  - The time constant describes small deviations from terminal speed, and a start from rest is as far from there as one can get
  - The full equation has to be solved or integrated numerically (it gives a little over 10 s)
solution: |
  The time constant comes from the linear model $\dot v = (v^* - v)/\tau$. At release $v = 0$, and it gives

  $$\dot v = \frac{v^*}{\tau} = \frac{55.4}{2.8} \approx 19.8\,\text{m/s}^2$$

  which is $2g$ (exactly so if you don't round $\tau$, because $\tau = v^*/(2g)$). Nothing in this problem can pull harder than gravity, so the model is wrong by a factor of two at the start.

  It's too optimistic all the way down, too. Plot $g - kv^2$ against $v$ and it's a parabola that bends downward, so it lies below its tangent line at $v^*$ everywhere except at $v^*$ itself. The real acceleration is always less than the linear model's, and the article needs more than $8.5\,\text{s}$.

  For the number I'd step the full equation forward in time on a computer. It comes to about $10.3\,\text{s}$. The $2.8\,\text{s}$ is still good for what it was made for, which is a gust that knocks the article a few meters per second off its terminal speed.
```

## The Jacobian

The falling body had one state and one slope. A pendulum has two states, an angle and an angular rate, and a rocket has about fourteen. What takes the place of the slope?

With several states, $f$ has several components, $f_1, f_2, \dots$, one for the rate of each state, and each of them can depend on all of the states. We expand each component to first order just as before. The only new thing is that nudging any one of the states can now change it, so there's one slope for each state, and the small changes add up:

$$f_i(\mathbf{x}^* + \boldsymbol\delta) \approx \underbrace{f_i(\mathbf{x}^*)}_{0} + \frac{\partial f_i}{\partial x_1}\,\delta_1 + \frac{\partial f_i}{\partial x_2}\,\delta_2 + \dots$$

Each partial derivative is taken at the equilibrium, and the first term is zero there for the same reason as before. Now write that line for every component, one under the other. A stack of sums like these is what a matrix times a vector is, and the matrix here is the table of all the slopes, evaluated at the equilibrium. It's called the [[jacobian]]:

$$J_{ij} = \frac{\partial f_i}{\partial x_j}\bigg|_{\mathbf{x}^*}$$

Row $i$ holds the slopes of $f_i$ with respect to each state in turn. Column $j$ says how every one of the rates responds when state $j$ alone is nudged. With $\boldsymbol\delta = \mathbf{x} - \mathbf{x}^*$ for the deviation, and $\dot{\boldsymbol\delta} = \dot{\mathbf{x}}$ because $\mathbf{x}^*$ is constant, we have near the equilibrium

$$\dot{\boldsymbol\delta} \approx J\,\boldsymbol\delta$$

This is $\dot{\mathbf{x}} = A\mathbf{x}$ with $A = J$. So everything from the [state-space](lesson:state-space) and [eigenvalue](lesson:eigenvalues) lessons is ours to use again, on a system that isn't linear, as long as we stay near $\mathbf{x}^*$.

Let's do it for the stick, a pendulum of length $L$ with its angle $\theta$ measured from straight down. Its equation is the one from the top of the lesson, $\ddot\theta = -(g/L)\sin\theta$. In state-space form, with $x_1 = \theta$ and $x_2 = \dot\theta$,

$$\dot x_1 = x_2, \qquad \dot x_2 = -\frac{g}{L}\sin x_1$$

Where can it sit still? The first equation needs $x_2 = 0$ and the second needs $\sin x_1 = 0$. That gives $\theta = 0$, hanging straight down, and $\theta = \pi$, standing straight up, and then the same two again every $2\pi$. Those are the nail and the palm.

Now the Jacobian, one entry at a time. The first rate is $f_1 = x_2$. It doesn't depend on $x_1$, so the top-left entry is 0, and its slope with respect to $x_2$ is 1. The second rate is $f_2 = -(g/L)\sin x_1$. Its slope with respect to $x_1$ is $-(g/L)\cos x_1$, and it doesn't contain $x_2$ at all. So

$$\begin{gathered} J = \begin{bmatrix} 0 & 1 \\ -\frac{g}{L}\cos x_1 & 0 \end{bmatrix} \\[12pt] J_{\text{hang}} = \begin{bmatrix} 0 & 1 \\ -g/L & 0\end{bmatrix},\quad J_{\text{inv}} = \begin{bmatrix} 0 & 1 \\ +g/L & 0\end{bmatrix} \end{gathered}$$

The two matrices differ by one sign, and it comes from $\cos 0 = 1$ against $\cos\pi = -1$. That sign is the whole difference between the nail and the palm, and the [[eigenvalue|eigenvalues]] will tell us what it does.

:::think
Take the stick standing upright, $J_{\text{inv}}$, and find its eigenvalues from $\det(J - \lambda I) = 0$. One of the two is positive. What is it?

```formula
lhs: \lambda
answer: sqrt(g / L)
vars: [g, L]
catch:
  - answer: g / L
    say: That's the square of it. Its units are one over seconds squared.
  - answer: -sqrt(g / L)
    say: That one is an eigenvalue too, but it's the negative one.
  - answer: sqrt(L / g)
    say: That's a time. An eigenvalue here is a rate, one over seconds.
```

---

Keep the cosine in, and one calculation does for both matrices. Subtract $\lambda$ from the diagonal and take (top-left)(bottom-right) minus (top-right)(bottom-left):

$$\begin{aligned} (-\lambda)(-\lambda) - (1)\left(-\frac{g}{L}\cos x_1\right) &= 0 \\[10pt] \lambda^2 + \frac{g}{L}\cos x_1 &= 0 \end{aligned}$$

Upright, $\cos x_1 = -1$. That makes $\lambda^2 = +g/L$, so $\lambda = \pm\sqrt{g/L}$, both real, one positive and one negative.
:::

So for the upright stick one exponential grows and one decays, which is the saddle from the state-space lesson's phase portraits. Nearly every starting state has some of the growing one in it, so nearly every starting state falls away.

Hanging down, $\cos x_1 = +1$, and the same equation, $\lambda^2 + (g/L)\cos x_1 = 0$, says $\lambda^2 = -g/L$, so $\lambda = \pm j\sqrt{g/L}$. A purely imaginary pair means an oscillation that neither grows nor dies, at $\omega = \sqrt{g/L}$ radians per second, and that's the small-swing pendulum you already know.

::widget{name="pendulum-linearization"}

Start the dot close to $\theta = 0$ and the dashed curve, which is the linear model, lies right under the true one. Drag the dot out toward $\pm\pi$ and the two come apart. Now switch "Linearize about" to the inverted position and start the dot near it. There the linear model runs off along the unstable direction of the saddle, just as the real pendulum falls away, and the two agree until the nonlinearity takes over and the real pendulum swings down through the bottom.

:::note[Operating points and inputs]
Real systems have inputs as well as states, $\dot{\mathbf{x}} = f(\mathbf{x}, \mathbf{u})$. An [[operating-point]] is a pair $(\mathbf{x}^*, \mathbf{u}^*)$ with $f(\mathbf{x}^*, \mathbf{u}^*) = 0$. It's a steady condition that is being held on purpose, such as a hover, with the engine throttled so that thrust just balances weight. Expand in the state and the input together, writing $\boldsymbol\mu = \mathbf{u} - \mathbf{u}^*$ for the small change in the input, and you get $\dot{\boldsymbol\delta} = A\boldsymbol\delta + B\boldsymbol\mu$, with $A = \partial f/\partial\mathbf{x}$ and $B = \partial f/\partial\mathbf{u}$, both evaluated at the operating point. Control design starts from this form.
:::

```problem
id: pendulum-period
level: 1
params:
  g: 9.81
  L: {range: [0.2, 5], step: 0.1}
derived:
  w: sqrt(g / L)
  T: 2 * pi / w
prompt: |
  A pendulum of length ${{L}}\,\text{m}$ hangs at rest and is disturbed slightly. Linearize about the hanging equilibrium and find its period of oscillation, in seconds. ($g = 9.81\,\text{m/s}^2$.)
answer: T
unit: s
solution: |
  About the hanging equilibrium the Jacobian's eigenvalues satisfy $\lambda^2 = -g/L$, so they're $\pm j\omega$ with $\omega = \sqrt{g/L} = \sqrt{9.81/{{L}}} = {{w:4}}\,\text{rad/s}$.

  One full swing is $2\pi$ radians of that, so the period is $T = 2\pi/\omega = {{T:4}}\,\text{s}$.
```

```problem
id: out-of-the-wind
level: 3
params:
  vs: {range: [7, 10], step: 0.5}
  w: {range: [1.5, 2.5], step: 0.25}
  lim: {choice: [0.3, 0.4, 0.5]}
derived:
  rate: 9.81 / vs
  tau: vs / 9.81
  t: tau * ln(w / lim)
  H: vs * t
prompt: |
  A capsule is coming down under its parachutes. Its velocity relative to the air has a sideways part $v_x$ and a downward part $v_z$. The drag points against the motion and grows as the square of the total speed $v = \sqrt{v_x^2 + v_z^2}$, so

  $$\dot v_x = -k\,v\,v_x, \qquad \dot v_z = g - k\,v\,v_z$$

  In steady air it settles at $v_x = 0$ and $v_z = v^* = \sqrt{g/k}$. Then it drops out of a layer of wind into still air, and all at once it has some sideways speed to get rid of.
steps:
  - ask: |
      The top-left entry of the Jacobian is the slope of $\dot v_x$ with respect to $v_x$. Work it out at the equilibrium.
    lhs: J_{11}
    answer: -k * vs
    vars: {k: [0.05, 0.3], vs: [5, 12]}
    symbols: {vs: v^*}
    catch:
      - {answer: -2 * k * vs, say: "That's the slope for the downward speed, where a nudge changes the total speed as well. What does a small sideways nudge do to the total speed?"}
      - {answer: k * vs, say: "Check the sign. Does drag add to the sideways speed or take it away?"}
      - {answer: "0", say: "The rate itself is zero at the equilibrium. You want its slope there."}
    hints:
      - Use the product rule on $v\,v_x$, remembering that $v$ contains $v_x$ too. Then put $v_x = 0$ and $v_z = v^*$.
    solution: |
      Differentiate $-k\,v\,v_x$ with the product rule. The slope of $v = \sqrt{v_x^2 + v_z^2}$ with respect to $v_x$ is $v_x/v$, so

      $$\frac{\partial \dot v_x}{\partial v_x} = -k\left(v + \frac{v_x^2}{v}\right)$$

      At the equilibrium $v_x = 0$ and $v = v^*$, which leaves $J_{11} = -kv^*$. The other entry in that row, the slope with respect to $v_z$, is $-k\,v_x v_z/v$, and that's zero there. So the sideways speed dies away on its own, whatever the downward speed is doing.
  - ask: |
      The capsule falls at a steady ${{vs}}\,\text{m/s}$, and the wind it leaves behind was blowing at ${{w}}\,\text{m/s}$. Use the linear model to find how long the sideways speed takes to drop to ${{lim}}\,\text{m/s}$. Take $g = 9.81\,\text{m/s}^2$.
    answer: t
    unit: s
    tolerance: 0.03
    hints:
      - Nobody gave you $k$, but you know the speed at which the capsule settles.
      - The sideways speed goes as $e^{-kv^*t}$.
    solution: |
      The sideways speed decays as $e^{-kv^*t}$. We weren't given $k$, but $v^* = \sqrt{g/k}$ means $k = g/v^{*2}$, so the rate is

      $$kv^* = \frac{g}{v^*} = \frac{9.81}{ {{vs}} } \approx {{rate}}\,\text{s}^{-1}$$

      It has to fall from ${{w}}$ to ${{lim}}\,\text{m/s}$, so

      $$t = \frac{1}{kv^*}\ln\frac{ {{w}} }{ {{lim}} } \approx {{t:3}}\,\text{s}$$
  - ask: |
      The capsule's legs fold if it touches down with more than ${{lim}}\,\text{m/s}$ of sideways speed. At what height above the ground, at least, does the wind have to have stopped?
    answer: H
    unit: m
    tolerance: 0.03
    solution: |
      While the sideways speed dies away the capsule goes on falling at ${{vs}}\,\text{m/s}$, so it needs

      $${{vs}} \times {{t}} \approx {{H:3}}\,\text{m}$$

      of still air under the wind. Wind over open ground is usually still blowing well below that height, so in practice you'd build legs that can take some sideways speed, or land in little wind.
```

## Stability from the eigenvalues

What we did for the pendulum works at any equilibrium. Each eigenvalue $\lambda$ of the Jacobian belongs to a mode that goes as $e^{\lambda t}$, and the real part of $\lambda$ says whether that mode shrinks or grows. The verdict has a name, [[local-stability]]:

| Eigenvalues of $J$ | Near the equilibrium |
|---|---|
| all real parts $< 0$ | stable: disturbances die away |
| any real part $> 0$ | unstable: some disturbances grow |
| largest real part $= 0$ | the linear model can't decide, and the nonlinear terms do |

The word "local" is doing real work. The verdict holds near the equilibrium, and the last section asks how near.

The third row needs a word, because our own hanging pendulum sits in it: its eigenvalues are $\pm j\sqrt{g/L}$, with real part exactly zero. A linear model in that position neither grows nor decays, so the terms we threw away, small as they are, get the deciding vote. For the frictionless pendulum they change nothing, since energy is conserved and the swinging really does go on forever. Any real pendulum has some friction, though. Add a small drag on the angular rate, $\dot x_2 = -(g/L)\sin x_1 - c\,x_2$, and the bottom-right entry of $J_{\text{hang}}$ becomes $-c$. The determinant is now $(-\lambda)(-c - \lambda) + g/L = \lambda^2 + c\lambda + g/L$, and setting it to zero gives

$$\lambda = -\frac{c}{2} \pm j\sqrt{\frac{g}{L} - \frac{c^2}{4}}$$

The real part is $-c/2$, which is negative, so the swings die away and we're in the first row.

```problem
id: bistable
level: 3
params:
  a: {range: [1, 4], step: 0.5}
  b: {choice: [0.5, 1, 2]}
  c: {range: [0.2, 1], step: 0.2}
derived:
  xs: sqrt(a / b)
  j21: a - 3 * b * xs^2
  nj21: -j21
  wd: sqrt(nj21 - c^2 / 4)
prompt: |
  A buckled strut is modeled by $\dot x_1 = x_2,\; \dot x_2 = ax_1 - bx_1^3 - cx_2$, with time in seconds and $a = {{a}}$, $b = {{b}}$, $c = {{c}}$. It has an equilibrium at the origin and two others at $x_1 = \pm x^*$. Linearize about $x^*$ and find the angular frequency, in rad/s, of the small damped oscillations there.
answer: wd
unit: rad/s
hints:
  - Find $x^*$ from $a - b x^2 = 0$. The Jacobian is $\begin{bmatrix}0 & 1\\ a - 3bx_1^2 & -c\end{bmatrix}$.
  - The eigenvalues are $-c/2 \pm j\omega_d$.
solution: |
  Start with the equilibria. They need $x_2=0$ and $x_1(a - bx_1^2) = 0$, so besides the origin there's $x^* = \sqrt{a/b} = {{xs:3}}$.

  Now the Jacobian at $x^*$. Its lower-left entry is $a - 3bx^{*2} = {{j21}}$ (it's always $-2a$, because $bx^{*2} = a$). With $0$ and $1$ in the top row and $-c$ at the bottom right, the characteristic equation is $\lambda^2 + c\lambda + 2a = 0$, and the quadratic formula gives

  $$\begin{aligned} \lambda &= -\frac{ {{c}} }{2} \pm j\sqrt{ {{nj21}} - {{c}}^2/4} \\ \omega_d &= {{wd:4}}\,\text{rad/s} \end{aligned}$$

  The real part is negative, so both outer equilibria are stable spirals. At the origin the lower-left entry is $J_{21} = +a$, which makes it a saddle. Two stable states with an unstable one between them is why a strut can snap from one buckled shape to the other.
```

```problem
id: fin-that-rocks
level: 3
params:
  y0: {choice: [0.1, 0.15, 0.2]}
  Am: {range: [5, 7], step: 0.5}
  r: {range: [2, 2.8], step: 0.2}
  f: {range: [3, 8], step: 1}
  In: {range: [0.1, 0.3], step: 0.05}
derived:
  B: (Am / y0)^2 - 1
  y1: sig(Am / sqrt(1 + B * r^(-2)), 3)
  y2: sig(Am / sqrt(1 + B * r^(-4)), 3)
  y3: sig(Am / sqrt(1 + B * r^(-6)), 3)
  y4: sig(Am / sqrt(1 + B * r^(-8)), 3)
  y6: sig(Am / sqrt(1 + B * r^(-12)), 3)
  y9: sig(Am / sqrt(1 + B * r^(-18)), 3)
  fac: y1 / y0
  dt: 10 / f
  sg: ln(fac) / dt
  cd: 2 * In * sg
prompt: |
  A fin stands in a wind tunnel, mounted on the shaft of its actuator, which holds it like a stiff spring. Fin and shaft together have a moment of inertia of ${{In}}\,\text{kg·m}^2$. With the tunnel running, somebody taps the fin, and it starts to rock at ${{f}}\,\text{Hz}$. This is how far it swings to each side:

  | Cycles after the tap | Swing |
  |:--:|:--:|
  | 0 | ${{y0}}^\circ$ |
  | 10 | ${{y1}}^\circ$ |
  | 20 | ${{y2}}^\circ$ |
  | 30 | ${{y3}}^\circ$ |
  | 40 | ${{y4}}^\circ$ |
  | 60 | ${{y6}}^\circ$ |
  | 90 | ${{y9}}^\circ$ |

  The plan is to put a damper on the shaft, one that resists with a torque of $c$ times the rate of turning. What's the smallest $c$ that would make the fin settle back to its center after a small tap?
answer: cd
unit: N·m·s/rad
tolerance: 0.06
hints:
  - Which rows of the table belong to motion that's small enough for a linear model?
  - A growing swing goes as $e^{\sigma t}$, where $\sigma$ is the real part of the eigenvalues. Write the equation of motion with a damping term of unknown size and see how $\sigma$ depends on it.
solution: |
  "Settle back after a small tap" asks whether the center is a stable equilibrium, and that's decided by the eigenvalues of the linear model there. So we want the part of the record where the motion is small. In the first rows the swing grows by the same factor every 10 cycles, ${{y1}}/{{y0}} \approx {{fac:3}}$, as an exponential should. Later it levels off, and there the nonlinear terms are in charge.

  Ten cycles take $10/{{f}} \approx {{dt:3}}\,\text{s}$, so the growth rate is

  $$\sigma = \frac{\ln({{y1}}/{{y0}})}{ {{dt:3}} } \approx {{sg:3}}\,\text{s}^{-1}$$

  Now the model. The shaft pulls the fin back with a stiffness $K$, and the air evidently pushes it along in the direction it's already turning, with some torque $c_a\dot\theta$:

  $$I\ddot\theta = -K\theta + c_a\dot\theta \qquad\Longrightarrow\qquad \lambda^2 - \frac{c_a}{I}\lambda + \frac{K}{I} = 0$$

  That's the [mass, spring and damper](lesson:second-order-odes) with the sign of the damping turned around. The real part of the roots is $c_a/(2I)$, and we've just measured it. So the air feeds the motion with $c_a = 2I\sigma$, and the damper has to take out at least that much:

  $$c = 2 \times {{In}} \times {{sg:3}} \approx {{cd:3}}\,\text{N·m·s/rad}$$

  With exactly this much the real part is zero, so you'd fit a good deal more. The stiffness never came into it. In this model a stiffer shaft would make the fin rock faster and wouldn't stop it.
```

## Balancing the broom

Now back to the palm of your hand, and this time the hand gets to move. Let $\varphi$ be the broom's tilt from the vertical, treat the broom as a point mass $m$ at an effective length $L$ from the hand, and let $u$ be the acceleration of the hand in the direction the broom is leaning, which carries the pivot back under the mass.

We want the angular acceleration $\ddot\varphi$, and I think the easiest way to get it is to ride along with the hand. Seen from there the pivot is fixed, but we're in an accelerating frame, and that has a price: besides its weight $mg$ pulling down, the mass feels an inertial force $mu$ pointing backward, opposite to the hand's acceleration, as in the figure. Now take moments about the pivot. Gravity acts vertically, so its lever arm is the horizontal offset of the mass, $L\sin\varphi$, and it tips the broom further over. The inertial force acts horizontally, so its lever arm is the height of the mass, $L\cos\varphi$, and it tips the broom back. With the moment of inertia $mL^2$,

$$mL^2\ddot\varphi = mgL\sin\varphi - muL\cos\varphi$$

Divide both sides by $mL^2$ and the mass drops out:

$$\ddot\varphi = \frac{g}{L}\sin\varphi - \frac{u}{L}\cos\varphi$$

::figure[A broom balanced on a hand, modeled as a mass on a light rod. Seen from the moving hand, the mass feels its weight and an inertial force opposite to the hand's acceleration. Gravity's lever arm about the pivot is $L\sin\varphi$, and it tips the broom over. The inertial force's lever arm is $L\cos\varphi$, and it tips the broom back.]{src="figures/nonlinear-linearization-broom.svg" alt="A rod of length L stands on a hand, tilted by angle phi from the dashed vertical, with a mass at its top. The hand has an acceleration arrow u in the direction of the lean. At the mass, a weight arrow mg points down and an inertial force arrow mu points horizontally backward. Dimension lines mark the horizontal offset L sine phi and the height L cosine phi of the mass above the pivot."}

The operating point we care about is the broom upright with the hand still, $\varphi = 0$ and $u = 0$. Take the states as $\varphi$ and $\dot\varphi$, so the second rate is $f_2 = (g/L)\sin\varphi - (u/L)\cos\varphi$.

:::think
Now there's an input as well as a state, and both $\varphi$ and $u$ are small. Linearize: what does $\ddot\varphi$ come to, to first order in the two of them?

```formula
lhs: \ddot\varphi
answer: (g * phi - u) / L
vars: [g, L, phi, u]
symbols: {phi: \varphi}
catch:
  - answer: g * phi / L
    say: That's the broom with the hand held still. What does the cosine come to near zero, and what does that leave of the second term?
  - answer: (g * phi + u) / L
    say: Check the sign of the hand's term. It's supposed to carry the pivot back under the mass.
  - answer: (g * phi - u * phi) / L
    say: The second term has a cosine in it, and near zero a cosine isn't small.
```

---

We need the slopes of $f_2$ at the operating point. With respect to $\varphi$ it's $(g/L)\cos\varphi + (u/L)\sin\varphi$, which there is $g/L$. With respect to the input $u$ it's $-(1/L)\cos\varphi$, which is $-1/L$. Each slope times its own small change, added up, gives

$$\ddot\varphi \approx \frac{g}{L}\,\varphi - \frac{u}{L}$$

You get the same thing by putting $\sin\varphi \approx \varphi$ and $\cos\varphi \approx 1$ straight into the equation.
:::

In matrix form that's

$$\frac{d}{dt}\begin{bmatrix}\varphi\\ \dot\varphi\end{bmatrix} = \underbrace{\begin{bmatrix} 0 & 1 \\ g/L & 0\end{bmatrix}}_{A}\begin{bmatrix}\varphi\\ \dot\varphi\end{bmatrix} + \underbrace{\begin{bmatrix}0\\ -1/L\end{bmatrix}}_{B}u$$

Look at $A$. It's $J_{\text{inv}}$ again, as it had to be, since this is the inverted pendulum with the angle measured from the top. So with the hand still the eigenvalues are $\pm\sqrt{g/L}$, and the growing mode makes a small tilt swell as $e^{t\sqrt{g/L}}$. Put in $L = 1\,\text{m}$. The time for the tilt to grow by a factor of $e$, which is called the *e-folding time*, is $\sqrt{L/g} = 0.32\,\text{s}$, and to grow tenfold takes $\ln 10 = 2.3$ of those, so once the growing mode has taken over, a tilt of one degree becomes ten degrees in about 0.7 s. (If the broom starts from rest, the decaying mode is mixed in at first and the tilt goes as $\cosh(t\sqrt{g/L})$, which takes nearer 1 s to reach tenfold.) That's how long you've got.

What keeps the broom up is the $B$ term. You watch the tilt and how fast it's changing, and you choose $u$ from what you see, and that's all a feedback controller does. The [Control](lesson:state-feedback) part shows how a choice like that moves the eigenvalues over to the left, which puts the broom in the first row of the table.

:::think
Is a long broom easier or harder to balance than a short one? Use the growth rate $\sqrt{g/L}$ to decide.

---

A long one is easier. $L$ is underneath in $\sqrt{g/L}$, so a longer stick has a smaller growth rate. It falls more slowly, and you get more time to react. You can feel the difference by balancing a pencil on your finger and then a meter stick.

Rockets work the same way. An aerodynamically unstable rocket, one whose center of pressure lies ahead of its center of mass (see [aerodynamic stability](lesson:rocket-stability)), obeys $\ddot\theta = \lambda^2\theta$ for small angles, with $\lambda$ set by its geometry and the dynamic pressure. A bigger rocket usually has a smaller $\lambda$. Whatever the size, the control system has to act in a time well under $1/\lambda$, or the vehicle tumbles.
:::

```problem
id: broom-growth
level: 2
params:
  g: 9.81
  L: {choice: [0.5, 1, 1.5, 2]}
  ratio: {choice: [2, 10]}
derived:
  lam: sqrt(g / L)
  t: ln(ratio) / lam
prompt: |
  An inverted pendulum of effective length ${{L}}\,\text{m}$ is falling with no control. Its tilt is still small, and the growing mode $e^{\lambda t}$ has taken over from the decaying one. How long, in seconds, does the tilt take to grow by a further factor of ${{ratio}}$? Use the linearized model ($g = 9.81\,\text{m/s}^2$).
answer: t
unit: s
hints:
  - The growing mode goes as $e^{\lambda t}$, with $\lambda = \sqrt{g/L}$.
solution: |
  Once the decaying mode has died away the tilt grows as $e^{\lambda t}$, and the growth rate is $\lambda = \sqrt{g/L} = \sqrt{9.81/{{L}}} = {{lam:4}}\,\text{s}^{-1}$. We want the time at which $e^{\lambda t} = {{ratio}}$. Take the logarithm of both sides and divide by $\lambda$:

  $$t = \frac{\ln {{ratio}}}{\lambda} = {{t:3}}\,\text{s}$$

  (Released exactly from rest, the tilt is $\varphi_0\cosh\lambda t$, half growing mode and half decaying, so the first factor of ${{ratio}}$ takes longer than this, $\cosh^{-1}({{ratio}})/\lambda$.)
```

```problem
id: long-broom
type: self
level: 2
prompt: |
  Using the linearization about the inverted equilibrium, explain in a few sentences why a long thin pole is easier to balance than a short one, and what that means for how fast a controller has to react to an unstable system.
rubric:
  - The linearization gives eigenvalues $\pm\sqrt{g/L}$; the unstable one sets the growth rate
  - A longer pole has a smaller $\sqrt{g/L}$, so it diverges more slowly
  - The controller's reaction time must be well below the e-folding time $1/\lambda$
solution: |
  About the upright position the linear model has eigenvalues $\pm\sqrt{g/L}$, and the positive one makes the tilt grow as $e^{\sqrt{g/L}\,t}$. A longer pole has a smaller growth rate and so a longer e-folding time, which leaves more time to correct it. The same goes for any unstable system. If it has an eigenvalue at $+\lambda$, the controller has to respond in a time well below $1/\lambda$, and that time has to cover all of its delays: sensing, computing and moving the actuator.
```

## Where the linear model fails

A linear model matches the real system only close enough to $\mathbf{x}^*$. How close is close enough?

For the pendulum we can put a number on it. The linear model replaces $\sin\theta$ by $\theta$, the [[small-angle-approximation]]. The next term of the series is $-\theta^3/6$, so $\sin\theta \approx \theta - \theta^3/6$, and the error as a fraction of $\theta$ is about $\theta^2/6$.

At $10^\circ$, which is $0.175\,\text{rad}$, that's 0.5%, and at $30^\circ$ it's 4.6%.

The error has a direction, too.

:::think
Let a pendulum swing out to $30^\circ$ on each side. Is its real period longer or shorter than the linear model's $2\pi\sqrt{L/g}$? And could you mend the linear model, with a better choice of its numbers, so that it got the period right for every width of swing?

---

Longer. $\sin\theta$ is smaller than $\theta$, so the true restoring torque is weaker than the linear model thinks, and the real pendulum swings more slowly. The wider the swing, the more this shows.

No choice of numbers mends it. A linear system's frequencies are fixed by its eigenvalues whatever the amplitude, so a linear model has one period for all swings, and the real pendulum doesn't.
:::

How much longer? Carrying the expansion one order further, in a calculation I won't reproduce here, gives $T \approx T_0(1 + \theta_0^2/16)$ for a swing of amplitude $\theta_0$, which is about 1.7% longer at $30^\circ$.

```problem
id: small-angle-error
level: 1
params:
  th: {choice: [5, 10, 20, 30, 45]}
derived:
  r: rad(th)
  sr: sin(r)
  err: 100 * (r - sr) / sr
  rule: r^2 / 6
  rulep: 100 * rule
prompt: |
  The linear model replaces $\sin\theta$ by $\theta$. At $\theta = {{th}}^\circ$, how large is the error $\theta - \sin\theta$ as a percentage of the true value $\sin\theta$? Work it out exactly, without the $\theta^2/6$ estimate.
answer: err
unit: "%"
solution: |
  The approximation needs the angle in radians, so convert first: $\theta = {{r:4}}\,\text{rad}$. The true value is $\sin\theta = {{sr:4}}$, and the error as a fraction of it is
  $$\frac{\theta - \sin\theta}{\sin\theta} = {{err:3}}\,\%$$
  For comparison, the rule of thumb gives $\theta^2/6 = {{rule:3}}$, or ${{rulep:3}}\,\%$.
```

```problem
id: past-saving
level: 3
params:
  F: {range: [18, 26], step: 1}
  T: {range: [0.25, 0.4], step: 0.05}
derived:
  lam: ln(2) / T
  a: lam^2
  M: F * 3
  b: 1000 * M / 9000
  bd: b * 8
  th: bd / a
prompt: |
  The test rocket is climbing through thick air, and the air pushes any tilt further over, with a torque proportional to the tilt. With the engine held straight, a small tilt that has begun to grow doubles every ${{T}}\,\text{s}$.

  The engine pushes with ${{F}}\,\text{kN}$, a distance of $3.0\,\text{m}$ behind the center of mass, and can swivel by $8^\circ$ to either side. The rocket has a mass of $1{,}600\,\text{kg}$ and a moment of inertia of $9{,}000\,\text{kg·m}^2$. Its controller looks at the state 100 times a second, and its designer has shown that every eigenvalue of the linear model has a negative real part with the controller switched on, and says it will bring the rocket back from any tilt.

  A gust knocks the rocket over and leaves it, for an instant, not turning at all. Up to what tilt can it still be brought back?
answer: th
unit: °
tolerance: 0.03
hints:
  - What does the designer's linear model assume about the engine that can't be true at a large tilt?
  - Two torques act on the rocket. How does each depend on the tilt, and which of them has a ceiling?
  - The doubling time tells you $\lambda$ in $\ddot\theta = \lambda^2\theta$.
solution: |
  The eigenvalues are right for small tilts, where the engine can do whatever the controller asks. But the air's torque goes on growing with the tilt, and the engine's stops growing at $8^\circ$. From rest, the rocket comes back only if the engine at its stop beats the air. So we need both, as angular accelerations.

  The air first. With the engine straight, $\ddot\theta = \lambda^2\theta$, and the growing mode $e^{\lambda t}$ doubles in ${{T}}\,\text{s}$:

  $$\lambda = \frac{\ln 2}{ {{T}} } \approx {{lam}}\,\text{s}^{-1}, \qquad \lambda^2 \approx {{a}}\,\text{s}^{-2}$$

  Now the engine. Swiveled by a small angle $\delta$, its torque is $F\ell\,\delta$, as in the [state-space lesson](lesson:state-space), so at the stop it can give

  $$\frac{F\ell}{I}\,\delta_{\max} = \frac{ {{M}} \times 1{,}000}{9{,}000} \times 8^\circ \approx {{bd}}\,^\circ/\text{s}^2$$

  The two balance at the tilt where $\lambda^2\theta = {{bd}}\,^\circ/\text{s}^2$, which is another equilibrium, and an unstable one:

  $$\theta = \frac{ {{bd}} }{ {{a}} } \approx {{th:3}}^\circ$$

  Tilted less than that, the rocket can be turned back. Tilted more, it goes over with the engine hard against its stop, whatever the eigenvalues say. And that's the generous case. If the gust had left it still turning outward, it would be lost from a smaller tilt than this.
```

Being a few percent off is the mild way to go wrong. The ways that hurt are the ones where the linear model leaves out something the real system does, and there are four worth knowing.

1. **The motion gets big.** The linear model of the inverted pendulum says any tilt grows exponentially forever. The real one falls half a turn to the hanging position, a tilt of $\varphi = \pi$, and swings through that stable equilibrium.
2. **Something saturates.** An engine gimbal can tilt only a few degrees, say $\pm 8^\circ$. A controller designed on the linear model assumes it can have as much $u$ as it asks for. A vehicle that has tilted further than the gimbal can correct is lost, though the linear model still says it can be recovered.
3. **Behavior that linear systems don't have.** Several separate equilibria at once (the pendulum has two, hanging and upright), oscillations that settle to a fixed amplitude of their own, which are called limit cycles, and chaos never occur in a linear system. A linearization can't show them to you.
4. **The operating point moves.** A rocket's mass, speed and dynamic pressure change by an order of magnitude during the ascent, so any one linear model is good only for a short stretch of the flight.

:::rule[Practice]
Engineers linearize to *design*, and then simulate the full nonlinear model to *verify* (see [numerical integration](lesson:numerical-integration)). When the operating point moves, they build a family of linear models along the trajectory, design a controller for each, and interpolate between those controllers in flight. That technique is called [[gain-scheduling|gain scheduling]].
:::

:::recap
- An equilibrium satisfies $f(\mathbf{x}^*) = 0$. A system can have several, and they needn't share the same stability.
- With one state, $\dot\delta = f'(x^*)\,\delta$: a negative slope is stable, with $\tau = -1/f'(x^*)$.
- The Jacobian linearizes a system of several states: $\dot{\boldsymbol\delta} = J\boldsymbol\delta$, with $J_{ij} = \partial f_i/\partial x_j$ at $\mathbf{x}^*$. With inputs, $A = \partial f/\partial\mathbf{x}$ and $B = \partial f/\partial\mathbf{u}$ at an operating point.
- If every eigenvalue of $J$ has a negative real part the equilibrium is locally stable, and any positive real part makes it unstable. The pendulum's two equilibria differ by one sign: $\pm j\sqrt{g/L}$ hanging, $\pm\sqrt{g/L}$ inverted.
- The inverted pendulum is the model for unstable vehicles. It diverges at the rate $\sqrt{g/L}$, and the controller has to act faster than that.
- The linear model holds only near $\mathbf{x}^*$. Check it against a nonlinear simulation, and watch above all for saturation and a moving operating point.
:::
