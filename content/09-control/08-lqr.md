---
id: lqr
title: "LQR: Optimal Control"
summary: Choosing a state-feedback controller by saying what we can tolerate, as a cost to be made small, instead of saying where the poles go. This is the linear-quadratic regulator.
minutes: 110
prereqs:
  - state-feedback
  - optimization
  - frequency-domain
exercises:
  - state-feedback
  - first-order-odes
  - frequency-domain
objectives:
  - Set up the quadratic cost with state and control weights, and pick first weights with Bryson's rule
  - Say what the Riccati equation's $P$ measures, and solve for it by hand for one state and for a rigid body
  - Tune Q and R until the design meets a limit on the gimbal or on the speed of the loop
  - Say what LQR's optimality and its guaranteed margins don't cover
  - Decide whether one gain will do for a vehicle whose mass and inertia change, and schedule the gains when it won't
practice:
  - wrong-gain-loaded
  - riccati-scalar
  - weights-from-the-stop
  - slower-than-designed
  - rigid-body-lqr
  - optimal-so-no-checks
  - one-gain-or-a-table
terms:
  - linear-quadratic-regulator
  - riccati-equation
  - state-weighting
  - control-weighting
  - gain-scheduling
  - optimal-control
  - brysons-rule
notes: "Scalar LQR fully worked (quadratic in P). Bryson's rule for initial weights. Multi-state solved
  numerically (the widget does it). Widget: LQR on the linearized test rocket pitch model with Q/R sliders, showing gains,
  pole locations and response."
---

In [the state-feedback lesson](lesson:state-feedback) we balanced the test rocket, the small single-engine vehicle that takes off and lands vertically and serves as our example in all the control lessons, by putting its two closed-loop poles where we wanted them. We asked for a natural frequency of 3 rad/s and a damping ratio of 0.7, and it worked. But there was a question we never answered honestly: why 3 rad/s, and not 2, or 5? Pole placement will put the poles anywhere you like, and it has no opinion at all about where they ought to go.

With two poles you can get away with that, because you can try a few places and look at what happens. Now add the gimbal actuator as a third state, since the nozzle can't swing over instantly, and there are three poles to choose. A full rigid-body model with an outer loop that holds position as well as attitude has a dozen states, and nobody can tell you where twelve poles ought to go.

What an engineer *can* tell you sounds quite different: "I can live with 2° of pitch error, and I'd rather not use more than 8° of gimbal." That's a statement about what we care about and what we're willing to spend, and it doesn't mention poles at all. The linear-quadratic regulator is a way of turning a sentence like that into gains. It's one of the standard tools of modern flight control, and the gains it hands back are guaranteed to stabilize the model they were designed for.

## Writing down what we want

A regulator's job is to bring the state $\mathbf{x}$ back to zero after something knocks it away, a gust, say, and it spends control $u$ doing it. To say that one controller does this better than another, we have to boil each response down to a single number, a [[cost-function|cost]], that's low when the job was done well, and then pick the controller that makes it smallest, as in [optimization](lesson:optimization). That's the starting point of [[optimal-control|optimal control]].

So what goes into the number? A big error is worse than a small one, and an error that lingers is worse than one that's gone quickly, so we should add the error up over the whole response, which means integrating it over time. A lean to the left is as bad as a lean to the right, so whatever we integrate has to ignore the sign, and the simplest smooth choice is the square, $x^2$.

If that were the whole cost, the best controller would slam the gimbal over infinitely hard and kill every error at once. So we charge for control too, with $u^2$, put a weight in front of each charge to say how much we mind it, and integrate from now on:

$$J = \int_0^\infty \left( \mathbf{x}^\mathsf{T} Q\, \mathbf{x} + u^\mathsf{T} R\, u \right) dt$$

The matrix notation is only a compact way of writing a weighted sum of squares. With one state and one input it's $J = \int_0^\infty (q x^2 + r u^2)\,dt$: the first term charges for every moment the state spends away from zero, and the second for every bit of control spent. With several states, $Q$ is the [[state-weighting]] matrix, usually diagonal with one weight for each state, so that $\mathbf{x}^\mathsf{T}Q\,\mathbf{x} = Q_{11}x_1^2 + Q_{22}x_2^2 + \cdots$. $R$ is the [[control-weighting]], and with a single input it's one number.

Why squares? Partly because large errors really are much worse than small ones. And partly, I'll admit, because squares make the mathematics come out linear: with a quadratic cost on a linear model, the best controller turns out to be ordinary [[state-feedback]], $u = -K\mathbf{x}$, and three sections from now we'll see why. A linear model with a quadratic cost is called a *linear-quadratic* problem, and the controller that solves it is the [[linear-quadratic-regulator]], or LQR.

:::think
Suppose we double every entry of $Q$ and of $R$. Which controller is best now? And what if we double only $Q$?

---

Doubling both doubles $J$ for every controller you could try, so their order from best to worst doesn't change and the best one is the same as before. Only the ratio of $Q$ to $R$ matters, and what we're really choosing is the balance between them.

Doubling $Q$ alone makes errors in the state more expensive compared with control. So the best controller moves toward spending more control to bring the state back faster: higher gains, faster poles and bigger gimbal angles.
:::

Choosing that balance has a catch, which is that the weights have units. The two terms of the cost are added, so $q\theta^2$ has to come out in the same units as $r\delta^2$, and the numbers can't be picked out of the air. A sensible first guess is [[brysons-rule|Bryson's rule]], which divides each quantity by the largest value of it we're prepared to tolerate.

:::rule[Bryson's rule]
$$Q_{ii} = \frac{1}{(x_{i,\max})^2}, \qquad R = \frac{1}{(u_{\max})^2}$$

Each term in the cost then equals 1 when its quantity reaches its tolerable limit. This is a starting point: we run the design, look at the response, and adjust.
:::

With these weights $qx^2$ becomes $(x/x_{\max})^2$, a pure number, whatever units $x$ was measured in. Try it on the sentence we started with: 2° of pitch and 8° of gimbal give $q/r = (8/2)^2 = 16$, so a degree of pitch error is charged sixteen times as much as a degree of gimbal.

```problem
id: bryson-ratio
level: 1
quick: true
params:
  xmax: {range: [1, 6], step: 0.5}
  umax: {range: [4, 15], step: 1}
derived:
  ratio: (umax / xmax) ^ 2
prompts:
  - |
    A pitch error of ${{xmax}}^\circ$ and a gimbal deflection of ${{umax}}^\circ$ are the most you're willing to tolerate. What ratio $q/r$ of the state weight to the control weight does Bryson's rule give? (Both angles are in the same unit, so the ratio is dimensionless.)
  - |
    By Bryson's rule, with an acceptable state excursion of ${{xmax}}^\circ$ and an acceptable control of ${{umax}}^\circ$, find $q/r$.
answer: ratio
hint: Bryson's rule sets $q = 1/x_{\max}^2$ and $r = 1/u_{\max}^2$, so the ratio is $(u_{\max}/x_{\max})^2$.
solution: |
  Divide one weight by the other. Dividing by $1/u_{\max}^2$ is the same as multiplying by $u_{\max}^2$, so the two limits trade places:

  $$\frac{q}{r} = \frac{1/x_{\max}^2}{1/u_{\max}^2} = \left(\frac{u_{\max}}{x_{\max}}\right)^2 = \left(\frac{ {{umax}} }{ {{xmax}} }\right)^2 = {{ratio:3}}$$

  The degrees cancel, so any unit would do as long as both limits are in the same one, and this ratio is the only thing about the weights that the controller cares about.
```

## The scalar regulator by hand

The smallest problem that's still interesting has one state, and it's unstable:

$$\dot x = a x + b u, \qquad a > 0$$

Left alone it grows as $e^{at}$. Think of it as a stripped-down rocket pitch: something that runs away by itself, and a control that can push it back. We'll try the simplest feedback, $u = -kx$, and look for the best $k$. The closed loop is $\dot x = (a - bk)\,x$, the plainest first-order equation there is (we solved it in [first-order differential equations](lesson:first-order-odes)), so

$$x(t) = x_0\,e^{-(bk - a)t}$$

which decays provided $bk > a$. The gain has to beat the plant's own growth before it does any good at all.

:::think
Before we do any integrals, guess. What happens to the cost $J = \int_0^\infty (q x^2 + r u^2)\,dt$ when $k$ is only just above $a/b$? What happens when $k$ is enormous? What does that tell you about the shape of $J$ plotted against $k$?

---

Just above $a/b$ the decay rate $bk - a$ is tiny, so the error hangs around for a very long time, and the first term of the cost, which adds up $x^2$ over all that time, gets huge. (Below $a/b$ the error grows, and the cost is infinite.)

With an enormous gain the error is gone almost at once, so the first term is small. But the first push, $u = -kx_0$, is enormous too, and the second term charges for its square. So the cost is large at both ends and has a lowest point somewhere in between. That lowest point is the gain we want.
:::

Now let's see whether the algebra agrees. We know that $u = -kx$, and we know $x(t)$, so everything under the integral sign can be written in terms of one exponential, and an exponential we can integrate.

:::think
Put the solution $x(t) = x_0\,e^{-(bk - a)t}$ into $J = \int_0^\infty (q x^2 + r u^2)\,dt$ and do the integral. The starting error comes out in front as $x_0^2$, so find what multiplies it.

```formula
lhs: \frac{J}{x_0^2}
answer: (q + r * k^2) / (2 * (b * k - a))
vars: [q, r, k, b, a]
catch:
  - answer: q / (2 * (b * k - a))
    say: That's what the error costs. The push is charged for too, and it's -kx.
  - answer: (q + r * k^2) / (b * k - a)
    say: You need x squared under the integral. What does squaring do to the rate of an exponential?
  - answer: (q + r * k) / (2 * (b * k - a))
    say: The charge for control is on its square, so square the gain as well.
```

---

With $u = -kx$ the integrand is $qx^2 + rk^2x^2 = (q + rk^2)\,x^2$, and squaring the solution gives $x^2 = x_0^2\,e^{-2(bk-a)t}$, so everything except the exponential comes outside the integral:

$$J(k) = (q + rk^2)\,x_0^2 \int_0^\infty e^{-2(bk-a)t}\,dt$$

The integral of $e^{-ct}$ from zero to infinity is $1/c$, as long as $c$ is positive. (If it isn't, the exponential grows and the integral is infinite, which is what an unstable loop costs.) Here $c = 2(bk - a)$, so

$$J(k) = \frac{(q + rk^2)\,x_0^2}{2(bk - a)}$$
:::

And the guess comes true. The error part, $q x_0^2/2(bk-a)$, falls as the gain rises, because a stiffer loop gets rid of the error sooner. The effort part, $rk^2x_0^2/2(bk-a)$, ends up growing in proportion to $k$ at large gain: the first push, $kx_0$, is charged as its square, so as $k^2$, while the time it lasts, about $1/bk$, shrinks only as $1/k$. The figure draws the two parts and their sum, and the sum is a bowl. And since $x_0^2$ multiplies the whole thing, the bottom of the bowl is at the same gain whatever the starting error, which is just as well, because the controller can't know how hard the next gust will hit.

::figure[The cost of the scalar regulator against its gain, for $a = 2$, $b = 10$, $q/r = 2.56$. The error cost falls, the effort cost rises (after a dip close to $a/b$), and their sum has one lowest point. Below are the responses at the three marked gains; the two terms of the cost add up the squares of the shaded error and push.]{src="figures/lqr-cost-bowl.svg" alt="Cost J against gain k: a falling error cost plus a rising effort cost make a bowl with its minimum at the optimal gain; below k = a/b the loop is unstable. Beneath, responses at a low, the optimal and a high gain."}

## The bottom of the bowl

To find the bottom we set the slope $dJ/dk$ to zero, and what we have to differentiate is

$$J(k) = \frac{(q + rk^2)\,x_0^2}{2(bk - a)}$$

That's a fraction $N/D$, so by the quotient rule its slope is $(N'D - ND')/D^2$, which is zero exactly where $N'D - ND'$ is. The constant $x_0^2$ divides straight out of that condition, so leave it aside and take the top as $N = q + rk^2$ and the bottom as $D = 2(bk - a)$.

:::think
Carry it through to the best gain. You'll meet a quadratic in $k$, so there'll be two roots, and only one of them is a controller you'd fly.

```formula
lhs: k
answer: (a + sqrt(a^2 + b^2 * q / r)) / b
vars: [a, b, q, r]
catch:
  - answer: (a - sqrt(a^2 + b^2 * q / r)) / b
    say: That's the other root. What sign does it have, and what would a push of that sign do to a plant that's already running away?
  - answer: a + sqrt(a^2 + b^2 * q / r)
    say: Very close. Try the units, or look again at what the quadratic formula divides by.
  - answer: sqrt(q / r)
    say: That would be right for a plant with a = 0, one that stays wherever it's left. Look for a term with a in it that got lost.
```

---

The derivatives are $N' = 2rk$ and $D' = 2b$, so the slope vanishes where

$$2rk \cdot 2(bk - a) - (q + rk^2) \cdot 2b = 0$$

Divide through by 2 and multiply out the brackets:

$$2rbk^2 - 2rak - bq - rbk^2 = 0$$

The two $k^2$ terms combine, $2rbk^2 - rbk^2 = rbk^2$, and what's left is a quadratic in $k$:

$$rb\,k^2 - 2ra\,k - bq = 0$$

The quadratic formula, $k = \big(-\beta \pm \sqrt{\beta^2 - 4\alpha\gamma}\big)/2\alpha$ for $\alpha k^2 + \beta k + \gamma = 0$, with $\alpha = rb$, $\beta = -2ra$ and $\gamma = -bq$, gives

$$k = \frac{2ra \pm \sqrt{4r^2a^2 + 4rb^2q}}{2rb}$$

It tidies up if we take $4r^2$ out of the square root as $2r$, so that $\sqrt{4r^2a^2 + 4rb^2q} = 2r\sqrt{a^2 + b^2q/r}$. The $2r$ then cancels top and bottom, leaving $k = \big(a \pm \sqrt{a^2 + b^2 q/r}\big)/b$.

Which sign? The square root is bigger than $a$, so the minus sign gives a negative gain. Then $bk - a$ is negative, the loop is unstable and the true cost is infinite; the quotient rule found a stationary point there only because our formula for $J(k)$ stops meaning anything once the integral diverges. So we take the plus sign:

$$k = \frac{a + \sqrt{a^2 + b^2 q/r}}{b}$$
:::

The closed-loop pole is then $s = a - bk = a - \big(a + \sqrt{a^2 + b^2q/r}\big)$, and the two $a$'s cancel:

:::key[Scalar LQR]
$$k = \frac{a + \sqrt{a^2 + b^2 q/r}}{b}, \qquad \text{closed-loop pole } s = a - bk = -\sqrt{a^2 + b^2\,\frac{q}{r}}$$
:::

The units check out. Because $qx^2$ and $ru^2$ are added, $q/r$ has the units of $u^2/x^2$, and $b$, which turns a control into a rate of change of $x$, has the units of $x$ per second per unit of $u$. So in $b^2q/r$ the $u$'s and $x$'s cancel and leave $\text{s}^{-2}$, like $a^2$, and the pole is a rate in $\text{s}^{-1}$, as it should be.

Now read the pole back. The weights come into it only as the ratio $q/r$, as the question about doubling $Q$ and $R$ led us to expect. If control is cheap, $q/r \to \infty$, the pole heads off toward $-\infty$, and that's a fast and violent controller. If control is expensive, $q/r \to 0$, the square root shrinks to $a$ and the pole settles at $-a$, the mirror image of the plant's unstable pole at $+a$. However sparing we make it, LQR never leaves the plant unstable. It finds the gentlest push that does the job, $k = (a + a)/b = 2a/b$, and that turns the growth $e^{at}$ into the decay $e^{-at}$.

Why not a gain only just above $a/b$, which would also stop the growth? Because then the error dies away very slowly, and the control, being proportional to the error, has to be paid for all that time. Even the effort part of $J(k)$ on its own is smallest at $2a/b$.

Engineers usually write this result another way, with a new unknown $P$ defined by $k = bP/r$. It looks like a strange thing to do, but substitute it into the quadratic we've just solved, $rbk^2 - 2rak - bq = 0$,

$$rb\,\frac{b^2P^2}{r^2} - 2ra\,\frac{bP}{r} - bq = \frac{b^3}{r}P^2 - 2abP - bq = 0$$

and divide through by $-b$:

$$2aP - \frac{b^2}{r}P^2 + q = 0$$

This is the scalar [[riccati-equation|Riccati equation]]. It's a quadratic again, now in $P$, and its positive root has a meaning of its own: the smallest cost we can get is exactly $J_{\min} = P x_0^2$. So $P$ is the price of starting with an error of 1, and the next section shows why.

:::example[A single unstable mode]
A simplified pitch mode grows as $\dot x = 2x + 10u$, with $x$ and $u$ in radians. We can tolerate $x_{\max} = 5^\circ$ and $u_{\max} = 8^\circ$. Find the LQR gain and the closed-loop pole, and check how hard the controller pushes.

---

We've been given limits and the formula wants weights, so Bryson's rule has to come first, and with only one state the boxed result does the rest. But how fast is the trouble? With $a = 2\,\text{s}^{-1}$ the mode grows as $e^{2t}$, and it doubles when $2t = \ln 2$, which takes $\ln 2/2 \approx 0.35\,\text{s}$.

Bryson's rule, $q/r = (u_{\max}/x_{\max})^2$, gives the weight ratio, and since both limits are in degrees the units cancel:

$$\frac{q}{r} = \left(\frac{8}{5}\right)^2 = 2.56$$

(These are the numbers the cost figure was drawn with.) The gain is then

$$k = \frac{2 + \sqrt{2^2 + 10^2 \times 2.56}}{10} = \frac{2 + \sqrt{260}}{10} = \frac{2 + 16.12}{10} = 1.81$$

and the pole is at $s = -\sqrt{260} = -16.1\,\text{s}^{-1}$, so errors shrink with a time constant of $1/16.1\,\text{s}$, about 60 ms, far quicker than the 0.35 s the plant needs to double them.

Now the effort, which is always worth a look. Starting from $x_0 = 5^\circ$, the first command is $kx_0 = 1.81 \times 5^\circ = 9.1^\circ$, a little more than the $8^\circ$ we named. Bryson's rule balances the two terms of the cost; it doesn't enforce limits, and the push is largest at the first instant, when the error is. If $8^\circ$ is a hard stop, we lower $q/r$ and try again.
:::

```problem
id: wrong-gain-loaded
level: 1
params:
  a: {range: [1, 3], step: 0.5}
  b: {range: [6, 14], step: 1}
  qr: {range: [1, 6], step: 0.5}
  f: {choice: [0.5, 0.6, 1.8, 2.2]}
derived:
  lam: sqrt(a^2 + b^2 * qr)
  ks: (a + lam) / b
  kf: round(f * ks, 2)
  best: ks / b
  bot: 2 * (b * kf - a)
  top: qr + kf^2
  got: top / bot
  pct: 100 * (got / best - 1)
  tau: 1 / (b * kf - a)
require: [pct > 12, pct < 90]
prompt: |
  This one is half done, and you finish it.

  A pitch mode obeys $\dot x = {{a}}\,x + {{b}}\,u$, and its controller was designed by LQR with $q/r = {{qr}}$. After a hop, somebody finds that the flight computer had been loaded with a gain of ${{kf}}$, which belongs to another vehicle. The loop was stable, so nobody noticed. How much did the mistake cost?

  **First,** the gain it should have had is

  $$k = \frac{ {{a}} + \sqrt{ {{a}}^2 + {{b}}^2 \times {{qr}} } }{ {{b}} } = {{ks}}$$

  **Second,** the Riccati equation's $P$ is the best cost per unit of $x_0^2$, and since $k = bP/r$,

  $$\frac{J_{\min}}{r\,x_0^2} = \frac{P}{r} = \frac{k}{b} = {{best}}$$

  **Third,** find the same quantity for the gain that was flown. By how many percent was the response more expensive than it had to be?
answer: pct
unit: "%"
abs: 1.2
hints:
  - The gain that was flown isn't the best one, so $P$ has nothing to say about it. Which formula gives the cost of any gain?
  - Divide $J(k)$ by $r\,x_0^2$, and only $q/r$ is left of the weights.
solution: |
  $P$ is the cost of the best gain only. For any other we go back to $J(k) = (q + rk^2)\,x_0^2/2(bk - a)$. Divide it by $r\,x_0^2$ and put in the gain that was flown:

  $$\frac{J}{r\,x_0^2} = \frac{q/r + k^2}{2(bk - a)} = \frac{ {{qr}} + {{kf}}^2 }{ 2\,({{b}} \times {{kf}} - {{a}}) } \approx {{got}}$$

  Against the best possible ${{best}}$ that's ${{pct:3}}\,\%$ more.

  That's not much for a gain that was off by a factor of about ${{f}}$. The bowl is flat near its bottom, and a gain that's wrong by 10% would have cost 1% extra or less. So there's no point in polishing the third figure of an LQR gain.
```

```problem
id: scalar-lqr-gain
level: 2
params:
  a: {range: [0.5, 4], step: 0.5}
  b: {range: [2, 20], step: 1}
  qr: {range: [1, 30], step: 1}
derived:
  lam: sqrt(a^2 + b^2 * qr)
  k: (a + lam) / b
prompts:
  - |
    A plant $\dot x = {{a}}\,x + {{b}}\,u$ is regulated by LQR with weight ratio $q/r = {{qr}}$. What is the optimal gain $k$ in $u = -kx$?
  - |
    For $\dot x = a x + b u$ with $a = {{a}}\,\text{s}^{-1}$, $b = {{b}}\,\text{s}^{-1}$ and cost $\int (q x^2 + r u^2)\,dt$ with $q/r = {{qr}}$, find the LQR gain.
answer: k
hint: Use the scalar LQR result, $k = \big(a + \sqrt{a^2 + b^2 q/r}\big)/b$, and work out the square root first.
solution: |
  Work out the square root first, since it's also the size of the closed-loop pole:

  $$\sqrt{a^2 + b^2 q/r} = \sqrt{ {{a}}^2 + {{b}}^2 \times {{qr}} } \approx {{lam}}$$

  Then add $a$ and divide by $b$:

  $$k = \frac{ {{a}} + {{lam}} }{ {{b}} } \approx {{k:3}}$$

  As a check, the closed-loop pole is $a - bk \approx -{{lam}}\,\text{s}^{-1}$, in the left half-plane, as it always is.
```

```problem
id: scalar-pole-formula
type: expression
level: 2
vars: {a: [0.5, 5], b: [1, 20], q: [1, 100], r: [0.5, 50]}
prompt: |
  For the scalar plant $\dot x = a x + b u$ with LQR weights $q$ and $r$, write the closed-loop pole $s$ in terms of $a$, $b$, $q$ and $r$.
lhs: s
catch:
  - {answer: sqrt(a^2 + b^2 * q / r), say: "The size is right. Which half of the plane does a stable pole live in?"}
  - {answer: -(a + sqrt(a^2 + b^2 * q / r)), say: "That's minus b times the gain. The plant's own a still has to be added."}
answer: -sqrt(a^2 + b^2 * q / r)
answerTex: -\sqrt{a^2 + b^2 q / r}
solution: |
  Start from the optimal gain, $k = \big(a + \sqrt{a^2 + b^2 q/r}\big)/b$, and put it into the closed-loop pole $s = a - bk$. Multiplying by $b$ clears the $1/b$, and then the two $a$'s cancel:

  $$s = a - bk = a - a - \sqrt{a^2 + b^2 q/r} = -\sqrt{a^2 + b^2\,\frac{q}{r}}$$

  Only the ratio $q/r$ appears, and since a square root is positive, the pole always lies in the left half-plane.
```

```problem
id: riccati-scalar
level: 2
params:
  a: {range: [0.5, 3], step: 0.5}
  b: {range: [2, 10], step: 1}
  q: {range: [10, 400], step: 10}
  r: {range: [10, 100], step: 5}
derived:
  lam: sqrt(a^2 + b^2 * q / r)
  P: r * (a + lam) / b^2
  k: b * P / r
prompt: |
  Solve the scalar Riccati equation $2aP - \dfrac{b^2}{r}P^2 + q = 0$ for its positive root $P$, with $a = {{a}}$, $b = {{b}}$, $q = {{q}}$, $r = {{r}}$.
answer: P
hints:
  - Multiply through by $-1$ to get $\dfrac{b^2}{r}P^2 - 2aP - q = 0$, then use the quadratic formula.
solution: |
  Multiply through by $-1$ so the $P^2$ term is positive, $\frac{b^2}{r}P^2 - 2aP - q = 0$, and use the quadratic formula, taking the plus sign because we want the positive root. Then take the 4 out of the square root as a 2 and cancel it against the 2 underneath:

  $$P = \frac{2a + \sqrt{4a^2 + 4 b^2 q / r}}{2 b^2 / r} = \frac{r}{b^2}\left(a + \sqrt{a^2 + b^2 q/r}\right)$$

  With our numbers $\sqrt{a^2 + b^2 q/r} \approx {{lam}}$, so

  $$P = \frac{ {{r}} }{ {{b}}^2 } \times ({{a}} + {{lam}}) \approx {{P:3}}$$

  The gain follows as $k = bP/r \approx {{k:3}}$, which is what the direct formula gives, as it should be.
```

```problem
id: place-pole-with-weights
level: 3
params:
  a: {range: [1, 4], step: 0.5}
  b: {range: [4, 16], step: 1}
  lam: {range: [6, 20], step: 1}
derived:
  qr: (lam^2 - a^2) / b^2
  k: (a + lam) / b
prompt: |
  An unstable mode obeys $\dot x = {{a}}\,x + {{b}}\,u$. You want the LQR closed-loop pole at $s = -{{lam}}\,\text{s}^{-1}$. What weight ratio $q/r$ should you use?
answer: qr
hints:
  - The scalar LQR pole is at $-\sqrt{a^2 + b^2 q/r}$. Set its magnitude equal to the target and solve for $q/r$.
solution: |
  Write the target as $s = -\lambda$, so $\lambda = {{lam}}\,\text{s}^{-1}$. The scalar LQR pole is at $-\sqrt{a^2 + b^2 q/r}$, so we need $\sqrt{a^2 + b^2 q/r} = \lambda$. Square both sides, subtract $a^2$ and divide by $b^2$:

  $$\frac{q}{r} = \frac{\lambda^2 - a^2}{b^2} = \frac{ {{lam}}^2 - {{a}}^2 }{ {{b}}^2 } = {{qr:3}}$$

  The gain is then $k = (a + \lambda)/b = {{k:3}}$. In the scalar case, then, LQR and pole placement are the same design seen from two sides (as long as the pole you ask for lies to the left of $-a$, since $q/r$ can't be negative). With many states there are many poles to place, and the weights choose them all at once.
```

```problem
id: weights-from-the-stop
level: 3
params:
  a: {range: [2, 4], step: 0.5}
  b: {range: [6, 10], step: 0.5}
  stop: {choice: [6, 8, 10]}
  x0: {range: [2, 6], step: 0.5}
derived:
  k: stop / x0
  qr: k^2 - 2 * a * k / b
  lam: b * k - a
  bry: k^2
  lim: b * stop / (2 * a)
  gone: b * stop / a
require: [qr > 0.4, x0 < 0.75 * lim]
prompt: |
  A pitch mode obeys $\dot x = a x + b u$ with $a > 0$. The gimbal has a hard stop, and we don't want the controller to run into it. The LQR routine takes weights and hands back a gain, so somebody has to find the weights that respect the stop.
steps:
  - ask: |
      Suppose you already know the gain $k$ you want. Find the weight ratio that makes LQR hand you back exactly that gain.
    lhs: \frac{q}{r}
    answer: k^2 - 2 * a * k / b
    vars: {a: [0.5, 4], b: [4, 12], k: [2, 6]}
    catch:
      - {answer: k^2, say: "That's right only for a plant that doesn't run away. Where does a come in?"}
      - {answer: k^2 + 2 * a * k / b, say: "Check the sign of the second term. Put your answer back into the gain formula with easy numbers and see."}
      - {answer: (b * k - a)^2 / b^2, say: "Nearly. Square both sides again, and look for a squared a that has to be taken off."}
    hints:
      - Start from $k = \big(a + \sqrt{a^2 + b^2 q/r}\big)/b$ and get the square root alone on one side.
    solution: |
      Multiply the gain formula by $b$ and take $a$ to the other side, so that the square root stands alone: $bk - a = \sqrt{a^2 + b^2q/r}$. Square both sides:

      $$b^2k^2 - 2abk + a^2 = a^2 + b^2\,\frac{q}{r}$$

      The $a^2$ cancels, and dividing by $b^2$ leaves

      $$\frac{q}{r} = k^2 - \frac{2ak}{b}$$
  - ask: |
      The worst gust expected leaves an error of ${{x0}}^\circ$ all at once, and the stop is at ${{stop}}^\circ$. With $a = {{a}}\,\text{s}^{-1}$ and $b = {{b}}\,\text{s}^{-1}$, what weight ratio gives the fastest design whose command never goes past the stop?
    answer: qr
    tolerance: 0.03
    hints:
      - The command is $-kx$. When is it largest?
    solution: |
      The command is $kx$ in size, and the error only shrinks, so the first instant is the worst. The largest gain that keeps it inside the stop is

      $$k = \frac{ {{stop}}^\circ }{ {{x0}}^\circ } = {{k}}$$

      and a larger gain is a faster loop, so that's the one we want. The weights that produce it are

      $$\frac{q}{r} = {{k}}^2 - \frac{2 \times {{a}} \times {{k}} }{ {{b}} } \approx {{qr:3}}$$

      Bryson's rule with the same two numbers would have said ${{k}}^2 \approx {{bry:3}}$, and the first command would have gone past the stop.
  - ask: |
      The gust forecast is revised upward. What's the largest error for which there are still weights that keep the first command off the stop?
    answer: lim
    unit: °
    hints:
      - A bigger error needs a smaller gain. What happens to your formula as $k$ comes down?
      - The weights can't be negative.
    solution: |
      A larger error calls for a smaller gain, and as $k$ comes down the formula $q/r = k(k - 2a/b)$ reaches zero at $k = 2a/b$. That's control so expensive that LQR gives the gentlest push it ever gives, and there are no weights that make it gentler. So

      $$x_0 = \frac{u_{\text{stop}}}{2a/b} = \frac{ {{b}} \times {{stop}}^\circ }{ 2 \times {{a}} } \approx {{lim:3}}^\circ$$

      Past that angle every LQR design starts out against the stop. The rocket isn't lost yet, because a gimbal held at its stop still turns it back as long as $b\,u_{\text{stop}} > a\,x_0$, which is up to ${{gone:3}}^\circ$. But the loop we designed isn't what's flying it.
```

```problem
id: slower-than-designed
level: 2
params:
  t2: {range: [0.2, 0.34], step: 0.02}
  b: {range: [4, 6], step: 0.5}
  umax: {choice: [6, 8]}
  xd: {choice: [2, 2.5]}
  xf: {choice: [4, 5, 6, 7]}
  e1: {range: [1, 2], step: 0.1}
  dt: {choice: [0.12, 0.16, 0.2]}
derived:
  a: ln(2) / t2
  lam: sqrt(a^2 + b^2 * (umax / xf)^2)
  e2: round(e1 * exp(-lam * dt), 3)
  ta: 0.1
  tb: ta + dt
  lm: ln(e1 / e2) / dt
  qrm: (lm^2 - a^2) / b^2
  xm: umax / sqrt(qrm)
  lamd: sqrt(a^2 + b^2 * (umax / xd)^2)
  kk: (a + lam) / b
require: [kk * e1 < 0.8 * umax, e2 > 0.2, lam < 3.2 * a]
prompt: |
  A pitch mode obeys $\dot x = a x + b u$. Its LQR gain was worked out from Bryson's rule, with ${{xd}}^\circ$ as the most pitch error we'd tolerate and ${{umax}}^\circ$ as the most gimbal. On the first hop the vehicle seems lazy after a gust. The log shows

  | Time after the gust | Pitch error |
  |:--:|:--:|
  | ${{ta:.2f}}\,\text{s}$ | ${{e1:.3f}}^\circ$ |
  | ${{tb:.2f}}\,\text{s}$ | ${{e2:.3f}}^\circ$ |

  and the gimbal never came near its stops. The plant has been checked, and it's as the model says: $b = {{b}}\,\text{s}^{-1}$, and with the gimbal centered an error doubles in ${{t2:.2f}}\,\text{s}$.

  Somebody suspects that the pitch limit was typed in wrong when the gain was computed, and that everything else was right. What pitch limit does the log say was used?
answer: xm
unit: °
tolerance: 0.03
hints:
  - The error decays as one exponential. What does the log say its rate is, and what does LQR say its rate should be?
  - The doubling time gives you $a$.
solution: |
  What the log can tell us is how fast the loop is, and for LQR the speed of the loop leads straight back to the weights. The error decays as $e^{-\lambda t}$ ([first-order equations](lesson:first-order-odes)), so two readings are enough:

  $$\lambda = \frac{\ln({{e1:.3f}}/{{e2:.3f}})}{ {{dt}}\,\text{s} } \approx {{lm}}\,\text{s}^{-1}$$

  The plant on its own grows as $e^{at}$ and doubles in ${{t2:.2f}}\,\text{s}$, so $a = \ln 2/{{t2:.2f}} \approx {{a}}\,\text{s}^{-1}$.

  The scalar LQR pole has $\lambda^2 = a^2 + b^2 q/r$. Solve it for the ratio that was really flown:

  $$\frac{q}{r} = \frac{\lambda^2 - a^2}{b^2} = \frac{ {{lm}}^2 - {{a}}^2 }{ {{b}}^2 } \approx {{qrm}}$$

  Bryson's rule says that's $({{umax}}^\circ/x_{\max})^2$, so $x_{\max} = {{umax}}^\circ/\sqrt{ {{qrm}} } \approx {{xm:3}}^\circ$, and not ${{xd}}^\circ$. With the right limit the loop would have had $\lambda \approx {{lamd:3}}\,\text{s}^{-1}$.
```

```problem
id: expensive-control
type: self
level: 2
prompts:
  - |
    A colleague tunes an LQR on an aerodynamically unstable rocket and keeps raising $R$ to save actuator wear, expecting the gains to go to zero. Explain in three or four sentences what actually happens, using the scalar result.
  - |
    In the scalar LQR, what happens to the gain and the closed-loop pole as the control weight $r \to \infty$, (a) for a stable plant ($a < 0$) and (b) for an unstable one ($a > 0$)? Explain why the two cases differ.
rubric:
  - The pole is $-\sqrt{a^2 + b^2 q/r}$, which tends to $-|a|$ as $r \to \infty$
  - The gain tends to zero only for a stable plant, which comes back to zero on its own, so control would only add cost
  - For an unstable plant the gain tends to $2a/b$, not zero; the pole is mirrored to $-a$
  - No finite cost exists unless the loop is stable, so LQR always stabilizes
solution: |
  Let $r \to \infty$ in the scalar result. The term $b^2q/r$ vanishes, so $\sqrt{a^2 + b^2 q/r} \to \sqrt{a^2} = |a|$. The pole tends to $-|a|$, and the gain $k = \big(a + \sqrt{a^2 + b^2q/r}\big)/b$ tends to $(a + |a|)/b$.

  What that comes to depends on the sign of $a$. For a stable plant ($a < 0$) we have $|a| = -a$, so $k \to 0$: the plant comes back to zero on its own, and control would only add cost. For an unstable plant ($a > 0$) we get $k \to 2a/b$ and a pole at $-a$, the mirror image of the unstable one. A gain below $a/b$ would leave the state growing, and a growing state makes the integral infinite, so even "infinitely expensive" control has to stabilize. Raising $R$ makes the controller gentler, but it never leaves an unstable plant uncontrolled.
```

## Where the Riccati equation comes from

$P$ is more than a change of variable. It opens a second road to the same answer, and that road carries on to many states, where the first one doesn't. With twelve states the response is a sum of twelve exponentials, each depending on all the gains at once, and nobody wants to write out $J$ for that and minimize it by hand. So instead of comparing whole responses, we'll ask a local question. The error is $x$ right now. How hard should we push at this instant?

To answer that we need to know what the future is going to cost. Call the best cost from the present state onward the *cost-to-go*, $V(x)$, and guess that it's $V(x) = Px^2$. Why proportional to $x^2$? The system is linear, so the best response from an error of $2x$ is exactly twice the best response from $x$, control and all, and the cost is built of squares, so it comes out four times as big. I'll take this guess as given, and say at the end what that costs us.

Now take a short interval $dt$ and push with some $u$. The interval costs us $(qx^2 + ru^2)\,dt$. The state moves by $dx = (ax + bu)\,dt$, and because it has moved, the cost-to-go changes by $dV = (dV/dx)\,dx = 2Px\,(ax + bu)\,dt$. The best push is the one that makes the cost paid now plus the change in future cost as small as possible:

$$\big(qx^2 + ru^2\big)\,dt + 2Px\,(ax + bu)\,dt$$

Only two of the terms contain $u$, namely $ru^2$ and $2Pbxu$. Differentiate those with respect to $u$ and set the result to zero, $2ru + 2Pbx = 0$, and out comes

$$u = -\frac{bP}{r}\,x$$

There's the gain, $k = bP/r$, and the push has come out proportional to the error, which is the linear state feedback promised when we wrote down the cost. Each factor in the gain now has a reason: $P$ is what an error of 1 will cost from here on, $b$ is how strongly the control moves the error, and $1/r$ is how readily we pay for control.

One more fact pins down $P$. If we're on the best path, the cost-to-go is just the part of the bill still outstanding. Each second we pay $qx^2 + ru^2$ of it, so it has to shrink by exactly that much each second:

$$\frac{dV}{dt} = -(qx^2 + ru^2)$$

We already know the left side, since dividing $dV$ by $dt$ gives $dV/dt = 2Px\,(ax + bu)$. Put the optimal $u = -(bP/r)\,x$ into both sides. The left becomes $2Px\,(ax - b^2Px/r)$, and on the right $ru^2 = r\,b^2P^2x^2/r^2 = b^2P^2x^2/r$. Every term is now a multiple of $x^2$:

$$2aP\,x^2 - \frac{2b^2P^2}{r}x^2 = -q x^2 - \frac{b^2P^2}{r}x^2$$

Divide by $x^2$ and move everything to the left. The two $P^2$ terms combine, $-2 + 1 = -1$, and we get

$$2aP - \frac{b^2}{r}P^2 + q = 0$$

That's the Riccati equation again, reached from the other side, and this time each term has a meaning. $2aP$ is the rate at which the unstable plant makes the error more expensive. $q$ is the rate at which the error costs us. And $-b^2P^2/r$ is the net relief from control: the future cost it saves, $2b^2P^2/r$, less its price, $b^2P^2/r$.

I said I'd come back to the guess. A proof that the cost-to-go really is quadratic belongs to optimal-control theory, beyond this lesson. In the scalar case we've checked the result anyway: minimizing $J(k)$ directly, a completely different calculation, gave the same equation.

## Many states: the Riccati equation

For a state vector the argument goes through in the same way, with matrices in place of numbers. The cost-to-go becomes $V = \mathbf{x}^\mathsf{T}P\,\mathbf{x}$ with a symmetric matrix $P$, and the same two steps (find the best push, then insist that the cost-to-go falls as fast as cost is paid) give the optimal gain

$$K = R^{-1} B^\mathsf{T} P$$

where $P$ is the symmetric, positive-definite solution of the *algebraic Riccati equation*

$$A^\mathsf{T} P + P A - P B R^{-1} B^\mathsf{T} P + Q = 0$$

:::derivation[The two steps with matrices]
Over a short time $dt$ we pay $(\mathbf{x}^\mathsf{T}Q\mathbf{x} + \mathbf{u}^\mathsf{T}R\mathbf{u})\,dt$, and the state moves by $(A\mathbf{x} + B\mathbf{u})\,dt$, which changes the cost-to-go by $2\mathbf{x}^\mathsf{T}P(A\mathbf{x} + B\mathbf{u})\,dt$. That's the matrix version of $2Px\,dx$, and it uses the symmetry of $P$.

First, the best push. The terms that contain $\mathbf{u}$ are $\mathbf{u}^\mathsf{T}R\mathbf{u} + 2\mathbf{x}^\mathsf{T}PB\mathbf{u}$. Their gradient with respect to $\mathbf{u}$ is $2R\mathbf{u} + 2B^\mathsf{T}P\mathbf{x}$, just as the derivative of $ru^2 + 2Pbxu$ was $2ru + 2Pbx$, and it vanishes at

$$\mathbf{u} = -R^{-1}B^\mathsf{T}P\,\mathbf{x}$$

Second, the cost-to-go has to fall as fast as cost is paid:

$$2\mathbf{x}^\mathsf{T}P(A\mathbf{x} + B\mathbf{u}) = -\mathbf{x}^\mathsf{T}Q\mathbf{x} - \mathbf{u}^\mathsf{T}R\mathbf{u}$$

Substitute the $\mathbf{u}$ we just found. On the left, $2\mathbf{x}^\mathsf{T}PB\mathbf{u}$ becomes $-2\mathbf{x}^\mathsf{T}PBR^{-1}B^\mathsf{T}P\mathbf{x}$. On the right, $\mathbf{u}^\mathsf{T}R\mathbf{u} = \mathbf{x}^\mathsf{T}PBR^{-1}\,R\,R^{-1}B^\mathsf{T}P\mathbf{x} = \mathbf{x}^\mathsf{T}PBR^{-1}B^\mathsf{T}P\mathbf{x}$. That leaves $2\mathbf{x}^\mathsf{T}PA\mathbf{x}$. It's a single number, and a number equals its own transpose, so $\mathbf{x}^\mathsf{T}PA\mathbf{x} = \mathbf{x}^\mathsf{T}A^\mathsf{T}P\mathbf{x}$ and the two copies can be written $\mathbf{x}^\mathsf{T}(A^\mathsf{T}P + PA)\mathbf{x}$. Collect everything on the left, where the two $PBR^{-1}B^\mathsf{T}P$ terms combine as $-2 + 1 = -1$:

$$\mathbf{x}^\mathsf{T}\big(A^\mathsf{T}P + PA - PBR^{-1}B^\mathsf{T}P + Q\big)\mathbf{x} = 0$$

This holds for every $\mathbf{x}$. The matrix in brackets is symmetric, and a symmetric matrix that gives zero for every $\mathbf{x}$ must be zero itself.
:::

Put it next to the scalar version and you can see what turned into what: $2aP$ has become $A^\mathsf{T}P + PA$, and $b^2P^2/r$ has become $PBR^{-1}B^\mathsf{T}P$. The trouble is that it's now a quadratic equation in a whole $n\times n$ matrix, and there's no quadratic formula for that. For more than two states we let a computer solve it: the `lqr` functions of MATLAB and Python take $A$, $B$, $Q$ and $R$ and hand back $K$. The engineer's real work is choosing $Q$ and $R$.

There's some small print: two conditions have to hold before LQR can promise a stable loop. The model must be [[controllability|controllable]], or at least every unstable mode of it must be, because a mode the input can't reach grows forever whatever we do. And every unstable mode must show up in the weighted states, because otherwise the cost can't see it growing and the regulator has no reason to stop it.

```problem
id: rigid-body-lqr
level: 3
params:
  mu: {range: [4, 12], step: 1}
  dm: {choice: [3, 4, 5, 6]}
  wl: {range: [1.5, 4], step: 0.5}
derived:
  K1: wl^2 / mu
  th: mu * dm / wl^2
require: [th > 1.5, th < 9]
prompt: |
  Two states are still within reach of a pencil, if the plant is simple. Take an upper stage in vacuum, steered by its gimbal: $\ddot\theta = \mu_c\,\delta$, with the state $[\theta,\ \dot\theta]$. Put a weight $q$ on the angle, none on the rate, and $r$ on the gimbal. With

  $$P = \begin{bmatrix} p_1 & p_2 \\ p_2 & p_3 \end{bmatrix}$$

  the matrix Riccati equation multiplies out into three ordinary ones,

  $$q = \frac{\mu_c^2\,p_2^2}{r}, \qquad p_1 = \frac{\mu_c^2\,p_2\,p_3}{r}, \qquad 2p_2 = \frac{\mu_c^2\,p_3^2}{r}$$

  and $K = R^{-1}B^\mathsf{T}P$ gives the angle gain $K_\theta = \mu_c\,p_2/r$ and the rate gain $K_\omega = \mu_c\,p_3/r$, in $\delta = -K_\theta\theta - K_\omega\dot\theta$.
steps:
  - ask: |
      Find the angle gain from the weights.
    lhs: K_\theta
    answer: sqrt(q / r)
    vars: {q: [1, 50], r: [0.5, 20], mu: [2, 12]}
    symbols: {mu: \mu_c}
    catch:
      - {answer: sqrt(q * r) / mu, say: "That's the entry of P. There's one more step from there to the gain."}
      - {answer: q / r, say: "The first equation has a square in it."}
    hints:
      - The first of the three equations has only one unknown.
    solution: |
      The first equation has only $p_2$ in it: $p_2^2 = qr/\mu_c^2$, so $p_2 = \sqrt{qr}/\mu_c$. We take the positive root, because the third equation makes $p_2$ a square. Then

      $$K_\theta = \frac{\mu_c\,p_2}{r} = \frac{\sqrt{qr}}{r} = \sqrt{\frac{q}{r}}$$

      The leverage $\mu_c$ has dropped out of it.
  - ask: |
      Now the rate gain. Write it in terms of $K_\theta$ and $\mu_c$.
    lhs: K_\omega
    answer: sqrt(2 * K / mu)
    vars: {K: [0.3, 4], mu: [2, 12]}
    symbols: {K: K_\theta, mu: \mu_c}
    catch:
      - {answer: sqrt(K / mu), say: "There's a 2 in the third equation."}
      - {answer: 2 * K / mu, say: "That's the square of it."}
    hints:
      - Use the third equation. Swap $p_2$ for $rK_\theta/\mu_c$ and $p_3$ for $rK_\omega/\mu_c$.
    solution: |
      Turn the definitions of the gains around, $p_2 = rK_\theta/\mu_c$ and $p_3 = rK_\omega/\mu_c$, and put both into the third equation:

      $$\frac{2rK_\theta}{\mu_c} = \frac{\mu_c^2}{r}\cdot\frac{r^2K_\omega^2}{\mu_c^2} = rK_\omega^2 \qquad\Longrightarrow\qquad K_\omega = \sqrt{\frac{2K_\theta}{\mu_c}}$$
  - ask: |
      How well damped is the loop? Put the feedback into the plant, and write the coefficient of $s$ in the closed-loop polynomial as a multiple of the natural frequency $\omega_n$.
    lhs: \mu_c K_\omega
    answer: sqrt(2) * wn
    vars: {wn: [1, 6]}
    symbols: {wn: \omega_n}
    catch:
      - {answer: 2 * wn, say: "That would be critical damping. Express the rate gain through the angle gain first, and then the angle gain through the natural frequency."}
      - {answer: sqrt(2 * wn), say: "Check the units. Which power of the natural frequency is the angle gain times the leverage?"}
    hints:
      - "The closed loop is $s^2 + \\mu_c K_\\omega\\,s + \\mu_c K_\\theta$, and $\\omega_n^2$ is its last term, as in [pole placement](lesson:state-feedback)."
    solution: |
      Put the feedback into the plant and the characteristic polynomial is $s^2 + \mu_c K_\omega\,s + \mu_c K_\theta$. Match it to $s^2 + 2\zeta\omega_n s + \omega_n^2$, as in [pole placement](lesson:state-feedback). The constant term gives $\omega_n = \sqrt{\mu_c K_\theta}$, and the coefficient of $s$ is

      $$\mu_c K_\omega = \mu_c\sqrt{\frac{2K_\theta}{\mu_c}} = \sqrt{2\mu_c K_\theta} = \sqrt2\,\omega_n$$

      In the standard form it's $2\zeta\omega_n$, so $\zeta = \sqrt2/2 \approx 0.707$. It's the same for every stage and every $q/r$. The 0.7 we chose by habit in pole placement is what LQR picks when we charge for angle and gimbal and leave the rate free.
  - ask: |
      Propellant sloshing in the tanks means that the loop's natural frequency mustn't be higher than ${{wl}}\,\text{rad/s}$. The stage has $\mu_c = {{mu}}\,\text{s}^{-2}$ per radian, and you've settled on ${{dm}}^\circ$ as the most gimbal you'd tolerate. What's the tightest pitch limit you can write into Bryson's rule?
    answer: th
    unit: °
    tolerance: 0.03
    hints:
      - The natural frequency depends on $K_\theta$, and $K_\theta$ on the two limits.
    solution: |
      Bryson's rule makes $q/r = (\delta_{\max}/\theta_{\max})^2$, so the angle gain is simply the ratio of the two limits, $K_\theta = \delta_{\max}/\theta_{\max}$. Then

      $$\omega_n^2 = \mu_c K_\theta = \frac{\mu_c\,\delta_{\max}}{\theta_{\max}}$$

      A tighter pitch limit is a faster loop, and at the slosh limit

      $$\theta_{\max} = \frac{\mu_c\,\delta_{\max}}{\omega_n^2} = \frac{ {{mu}} \times {{dm}}^\circ }{ {{wl}}^2 } \approx {{th:3}}^\circ$$
```

## LQR on the test rocket

Let's put the test rocket's pitch axis through it, in the same fast dash through the lower atmosphere as before. In [the state-feedback lesson](lesson:state-feedback) the pitch obeyed

$$\ddot\theta = \mu_\alpha\,\theta + \mu_c\,\delta, \qquad \mu_\alpha = 4\,\text{s}^{-2}, \quad \mu_c = 10\,\text{s}^{-2} \text{ per radian}$$

and this time we include the gimbal actuator. Its bandwidth is 10 Hz, and we model it as a first-order lag, $\tau_a\dot\delta = u - \delta$, so the nozzle angle $\delta$ chases the command $u$ with time constant $\tau_a$, like the actuator in [first-order differential equations](lesson:first-order-odes). Dividing by $\tau_a$ gives $\dot\delta = -\delta/\tau_a + u/\tau_a$, which is the third row below. The state is now $\mathbf{x} = [\theta,\ \dot\theta,\ \delta]^\mathsf{T}$ and the input is the gimbal command:

$$A = \begin{bmatrix} 0 & 1 & 0 \\ \mu_\alpha & 0 & \mu_c \\ 0 & 0 & -1/\tau_a \end{bmatrix}, \qquad B = \begin{bmatrix} 0 \\ 0 \\ 1/\tau_a \end{bmatrix}, \qquad \tau_a = \frac{1}{2\pi \times 10\,\text{Hz}} = 16\,\text{ms}$$

For the weights we use Bryson's rule with $2^\circ$ on pitch, $30^\circ/\text{s}$ on rate, nothing on $\delta$ and $8^\circ$ on the command, which is the engineer's sentence from the start of the lesson with a limit on the rate added. The solver returns $K \approx [4.48,\ 1.05\,\text{s},\ 0.15]$.

The first two entries are an angle gain and a rate gain, a PD pair like the ones we placed by hand. To see what loop they make, put them into the closed-loop polynomial of the two-state model from the state-feedback lesson, $s^2 + \mu_c K_\omega s + (\mu_c K_\theta - \mu_\alpha)$:

$$s^2 + 10 \times 1.05\,s + (10 \times 4.48 - 4) = s^2 + 10.5\,s + 40.8$$

That's a natural frequency of $\sqrt{40.8} \approx 6.4\,\text{rad/s}$ and a damping ratio of $10.5/(2 \times 6.4) \approx 0.8$. (That leaves out the actuator. The figure's readouts give the full three-state loop, a shade slower and less damped.) So, told that 2° of pitch costs as much as 8° of gimbal, LQR picks a well-damped loop about twice as fast as the 3 rad/s we chose by hand, and the speed came out of what we said we could tolerate. The third gain, which feeds back the gimbal's own position, is one we would probably not have thought to try.

::widget{name="lqr-pitch-designer"}

:::think
In the figure, make $\theta_{\max}$ large and $\delta_{\max}$ small, so that control is very expensive. Where do the rigid-body poles go? Compare that with the scalar result.

---

They gather near $-2$, the mirror image of the unstable open-loop pole at $+2$, and that's about as gentle as stabilization can be. It's the scalar result again: on an unstable plant, expensive control doesn't mean no control, it means the cheapest push that still stabilizes. The rocket leans much further in the gust, because the controller is reluctant to gimbal. And in the end that costs it more gimbal, about 4° instead of 2.6°, because the air pushes harder on a rocket that leans further.
:::

:::note
For single-input state feedback with a perfect measurement of the state, LQR guarantees at least $60^\circ$ of [[phase-margin]] and a [[gain-margin]] from $\tfrac12$ to $\infty$. These guarantees disappear once a state estimator, a sampling delay or an unmodeled actuator lag is added, so the margins must still be checked on the real loop, as in [the TVC lesson](lesson:tvc-control).
:::

```problem
id: optimal-so-no-checks
type: self
level: 3
prompt: |
  The worked example had a pitch mode $\dot x = 2x + 10u$. Bryson's rule with $5^\circ$ of pitch and $8^\circ$ of gimbal gave it a gain of $k = 1.81$. The gimbal has a hard stop at $8^\circ$, a bad gust can leave $10^\circ$ of error, and between the gyro and the nozzle the real loop has $40\,\text{ms}$ of delay.

  A colleague writes: "We told LQR that $8^\circ$ is the maximum, so it won't ask for more. And LQR guarantees $60^\circ$ of phase margin, so we can skip the delay analysis."

  Write the reply you'd send. Deal with both claims, with a number for each, and say what you'd do next.
rubric:
  - The weights only set a price. After the bad gust the first command is about 18°, far beyond the stop, so the gimbal saturates
  - "The guarantee is for the loop without delay. The crossover is near 18 rad/s, so 40 ms costs about 0.72 rad, roughly 41° of phase margin"
  - Names a sensible next step, such as a smaller $q/r$ (which lowers both the first command and the crossover), a shorter delay, or a simulation with the stop and the delay in it
  - (Bonus) The vehicle can still be caught from 10° with the gimbal on its stop, because $10 \times 8^\circ$ is more than $2 \times 10^\circ$
solution: |
  The $8^\circ$ went into the cost as a price, and nothing in LQR treats it as a limit. The command is $kx$, so after the bad gust it starts at $1.81 \times 10^\circ \approx 18^\circ$, and the gimbal will be sitting on its stop. We'd get away with it here: at the stop, $\dot x = 2 \times 10^\circ - 10 \times 8^\circ$, which is $-60^\circ/\text{s}$, so the error does come back. But while the gimbal is on its stop the feedback isn't working, and nothing LQR promised applies.

  The $60^\circ$ is a promise about a loop with no delay in it. To see what $40\,\text{ms}$ costs we need the crossover ([frequency-domain design](lesson:frequency-domain)). The loop is $L = kb/(s - a) = 18.1/(s - 2)$, and its size is 1 where $\omega^2 + 2^2 = 18.1^2$, at $\omega_c \approx 18\,\text{rad/s}$. The delay takes off $18 \times 0.040 = 0.72\,\text{rad}$, about $41^\circ$. Without it this loop has a margin of $\arctan(18/2) \approx 84^\circ$, so it would be left with a little over $42^\circ$, below the $45^\circ$ we usually ask for. A loop with the same crossover and only the guaranteed $60^\circ$ would be left with $19^\circ$.

  I'd lower $q/r$. A smaller gain brings down the first command and the crossover together, so it helps with both. Then I'd run the gust in a simulation with the stop and the delay in it before anybody loads the gain.
```

## Gain scheduling

Every LQR design is made for one linear model, and a rocket isn't one model. The engine's leverage is $\mu_c = F l_{cg}/I$, the thrust times the lever arm from the gimbal to the center of mass, over the moment of inertia, and as propellant burns the mass and the moment of inertia fall and the center of mass moves. As the vehicle climbs, the dynamic pressure rises to Max-Q and falls again, and $\mu_\alpha$ changes with it. Both change by large factors during a flight, so the model we designed for at liftoff isn't the one we're flying a minute later.

One design can't cover all of that, so we make several, and that's [[gain-scheduling]]. We pick a handful of flight conditions along the planned trajectory: liftoff, Max-Q, a few points in between, and near burnout. At each one we linearize the model, as if the vehicle were frozen there, and design a controller for it. The gains go into a table, indexed by something the flight computer knows during the flight, such as the time since liftoff, the Mach number, an estimate of the dynamic pressure or the propellant remaining. In flight the computer looks up where it is and interpolates between the neighboring rows, as the drawing shows for an ascent.

::figure[Gain scheduling along an ascent. A controller is designed at each marked flight condition, and in flight the computer looks up the present condition in the table and interpolates between rows.]{src="figures/lqr-gain-schedule.svg" alt="An ascent with five design points from liftoff to near burnout, each a row of a gain table; the present moment lies between rows 3 and 4."}

:::think
The simplest index for the table is the time since liftoff, because it needs no estimate of anything. Now suppose that one engine of nine shuts down a minute into the ascent, and the others carry on. What's wrong with the row the computer looks up from then on? What would you index on instead?

---

The clock keeps to the schedule and the rocket doesn't. With a ninth of the thrust gone it climbs more slowly, so at any given time it's lower and slower than the table assumes, and Max-Q comes later. It also burns propellant more slowly, so it's heavier, with more inertia. Less thrust and more inertia both make $\mu_c$ smaller than the table's. So the gains in the row for that time, which were cut back for a light vehicle with a strong engine, are too low for the one that's flying, and it may still have the worst of the air ahead of it.

I'd index on what the gains depend on. The propellant remaining tells us about the mass and the inertia, the estimated dynamic pressure tells us about $\mu_\alpha$, and the thrust has to be corrected for the engines that are actually running.
:::

How should the gains change from one row to the next? For an axis that behaves like a double integrator, $\ddot\theta = \mu_c\,\delta$ (pitch once the air is thin enough that $\mu_\alpha$ hardly matters, for instance), there's a simple answer. Feed back $\delta = -(k_1\theta + k_2\dot\theta)$ and the closed loop is

$$\ddot\theta + \mu_c k_2\,\dot\theta + \mu_c k_1\,\theta = 0$$

with characteristic polynomial $s^2 + \mu_c k_2\,s + \mu_c k_1$. The gains only ever appear multiplied by $\mu_c$, so the poles stay put as long as the products $\mu_c k_1$ and $\mu_c k_2$ do.

:::rule[Scheduling on control effectiveness]
For an axis that behaves roughly like a double integrator, dividing the gains by $\mu_c$ keeps the closed-loop poles near where they were designed: if the engine's leverage doubles, halve the gains. Check the design at the tabulated flight conditions (the *breakpoints*) and also between them, and fly the full schedule in simulation, because the plant is changing while the gains are switching.
:::

I should be honest about what we've done here. Each controller in the table is stable with the vehicle frozen at its own flight condition, but the vehicle is never frozen, and stability at every frozen operating point doesn't strictly guarantee stability while the parameters are changing. So gain scheduling is an engineering compromise. In practice it works when the vehicle changes slowly compared with the closed-loop response, and for a rocket, where the attitude loop settles in about a second and the vehicle changes over tens of seconds to minutes, that condition holds comfortably.

```problem
id: schedule-integrator
level: 2
params:
  b1: {range: [4, 8], step: 0.5}
  fac: {range: [1.4, 2.5], step: 0.1}
  k1: {range: [0.5, 2], step: 0.1}
derived:
  b2: b1 * fac
  s1: b1 * k1
  s2: b2 * k1
  k2: s1 / b2
prompt: |
  A roll axis behaves as $\dot\omega = b\,u$ with $b = {{b1}}\,\text{s}^{-1}$ at liftoff, and is controlled with $u = -k\omega$, $k = {{k1}}$. Late in the burn the vehicle is lighter and $b$ has risen to ${{b2}}\,\text{s}^{-1}$. What gain keeps the closed-loop pole where it was at liftoff?
answer: k2
hint: Putting $u = -k\omega$ into the model gives $\dot\omega = -bk\,\omega$, whose pole is at $s = -bk$.
solution: |
  Put the feedback into the model and you get $\dot\omega = -bk\,\omega$, a first-order decay with its pole at $s = -bk$. At liftoff the pole is at $s = -b_1 k_1 = -{{b1}} \times {{k1}} = -{{s1}}\,\text{s}^{-1}$.

  If we left the gain alone, late in the burn the pole would be at $-{{b2}} \times {{k1}} = -{{s2:3}}\,\text{s}^{-1}$. That's faster, and closer to the limits of the actuator and the structure.

  To keep the pole where it was, the product $bk$ has to stay the same:

  $$k_2 = \frac{b_1 k_1}{b_2} = \frac{ {{s1}} }{ {{b2}} } = {{k2:3}}$$

  So the schedule divides the gain by the control effectiveness: when $b$ goes up by some factor, $k$ comes down by the same factor.
```

```problem
id: one-gain-or-a-table
level: 3
params:
  a1: {range: [0.5, 1], step: 0.1}
  b1: {range: [5, 8], step: 0.5}
  a2: {range: [2, 3.6], step: 0.2}
  db: {range: [0.5, 2], step: 0.5}
  a3: {range: [0.3, 0.8], step: 0.1}
  f: {range: [1.6, 2.4], step: 0.1}
  th: {choice: [0.1, 0.12, 0.15]}
  hi: {range: [12, 16], step: 1}
derived:
  b2: b1 + db
  b3: round(b1 * f, 1)
  lam: ln(2) / th
  l1: (a1 + lam) / b1
  l2: (a2 + lam) / b2
  l3: (a3 + lam) / b3
  h1: (a1 + hi) / b1
  h2: (a2 + hi) / b2
  h3: (a3 + hi) / b3
  low: max(l1, l2, l3)
  high: min(h1, h2, h3)
  gap: high - low
require: abs(gap) > 0.06
prompt: |
  The pitch of a first stage is modeled as $\dot x = a x + b u$ and controlled with $u = -kx$. The numbers change on the way up:

  | | $a$ ($\text{s}^{-1}$) | $b$ ($\text{s}^{-1}$) |
  |:--|:--:|:--:|
  | Liftoff | ${{a1}}$ | ${{b1}}$ |
  | Max-Q | ${{a2}}$ | ${{b2}}$ |
  | Near burnout | ${{a3}}$ | ${{b3}}$ |

  The trajectory people need any pitch error to halve within ${{th}}\,\text{s}$, all the way up. The actuator people won't accept a closed-loop pole further left than $-{{hi}}\,\text{s}^{-1}$ at any point, because their gimbal can't keep up with it.

  One fixed gain would save a table, and the testing that goes with it. Is there one? Answer with the width of the range of gains that would do, from the lowest to the highest. If no single gain will do, it comes out negative: take the highest gain the actuator allows and subtract the lowest the trajectory needs.
answer: gap
abs: 0.02
hints:
  - Turn the halving time into a pole. Then each flight condition gives you a lowest gain and a highest one.
  - The fixed gain has to be above all three of the lowest and below all three of the highest.
solution: |
  Both demands are about the closed-loop pole, $a - bk$, so put them both in those terms. An error that decays as $e^{-\lambda t}$ halves in $\ln 2/\lambda$, so the trajectory needs $\lambda \ge \ln 2/{{th}} = {{lam:3}}\,\text{s}^{-1}$, and the actuator needs $\lambda \le {{hi}}\,\text{s}^{-1}$. With $\lambda = bk - a$, the gain is $k = (a + \lambda)/b$, and each flight condition gives a lowest and a highest one:

  | | Lowest $k$ | Highest $k$ |
  |:--|:--:|:--:|
  | Liftoff | ${{l1:.3f}}$ | ${{h1:.3f}}$ |
  | Max-Q | ${{l2:.3f}}$ | ${{h2:.3f}}$ |
  | Near burnout | ${{l3:.3f}}$ | ${{h3:.3f}}$ |

  A fixed gain has to be at least the largest number in the first column, ${{low:.3f}}$, and at most the smallest in the second, ${{high:.3f}}$. So the room is ${{high:.3f}} - {{low:.3f}} \approx {{gap:.2f}}$.

  If that's negative, the gains have to be scheduled, and dividing by $b$ takes care of most of it. If it's positive a single gain in the middle of the range will do, though I'd want to know how sure anybody is of the $b$ near burnout before I gave up the table, because that's the one that sets the upper limit.
```

:::recap
- LQR chooses the state feedback $u = -K\mathbf{x}$ that minimizes $\int (\mathbf{x}^\mathsf{T}Q\mathbf{x} + u^\mathsf{T}Ru)\,dt$. Only the balance of $Q$ against $R$ matters.
- Bryson's rule, $Q_{ii} = 1/x_{i,\max}^2$ and $R = 1/u_{\max}^2$, weights each quantity by one over the square of its tolerable size. It's a first guess, to be refined.
- In the scalar case $k = \big(a + \sqrt{a^2 + b^2 q/r}\big)/b$ and the pole is at $-\sqrt{a^2 + b^2 q/r}$. Expensive control moves an unstable pole to its mirror image and never leaves it unstable.
- In general $K = R^{-1}B^\mathsf{T}P$, with $P$ from the algebraic Riccati equation, solved numerically.
- A vehicle whose properties change is handled by designing at several flight conditions and scheduling the gains, typically dividing them by the control effectiveness.
:::
