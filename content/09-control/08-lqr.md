---
id: lqr
title: "LQR: Optimal Control"
summary: Choosing a state-feedback controller by saying what we can tolerate, as a cost to be made small, instead of saying where the poles go. This is the linear-quadratic regulator.
minutes: 44
prereqs:
  - state-feedback
  - optimization
exercises:
  - state-feedback
  - optimization
objectives:
  - Set up the quadratic cost with state and control weights, and pick first weights with Bryson's rule
  - Explain what the Riccati equation computes, and solve the scalar case by hand
  - Tune Q and R to trade performance against control effort
  - Explain gain scheduling for a vehicle whose mass and inertia change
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

Now let's see whether the algebra agrees. With $u = -kx$ the integrand is $qx^2 + rk^2x^2 = (q + rk^2)\,x^2$, and squaring the solution gives $x^2 = x_0^2\,e^{-2(bk-a)t}$, so everything except the exponential comes outside the integral:

$$J(k) = (q + rk^2)\,x_0^2 \int_0^\infty e^{-2(bk-a)t}\,dt$$

The integral of $e^{-ct}$ from zero to infinity is $1/c$, as long as $c$ is positive. (If it isn't, the exponential grows and the integral is infinite, which is what an unstable loop costs.) Here $c = 2(bk - a)$, so

$$J(k) = \frac{(q + rk^2)\,x_0^2}{2(bk - a)}$$

and the guess comes true. The error part, $q x_0^2/2(bk-a)$, falls as the gain rises, because a stiffer loop gets rid of the error sooner. The effort part, $rk^2x_0^2/2(bk-a)$, ends up growing in proportion to $k$ at large gain: the first push, $kx_0$, is charged as its square, so as $k^2$, while the time it lasts, about $1/bk$, shrinks only as $1/k$. The figure draws the two parts and their sum, and the sum is a bowl. And since $x_0^2$ multiplies the whole thing, the bottom of the bowl is at the same gain whatever the starting error, which is just as well, because the controller can't know how hard the next gust will hit.

::figure[The cost of the scalar regulator against its gain, for $a = 2$, $b = 10$, $q/r = 2.56$. The error cost falls, the effort cost rises (after a dip close to $a/b$), and their sum has one lowest point. Below are the responses at the three marked gains; the two terms of the cost add up the squares of the shaded error and push.]{src="figures/lqr-cost-bowl.svg" alt="Cost J against gain k: a falling error cost plus a rising effort cost make a bowl with its minimum at the optimal gain; below k = a/b the loop is unstable. Beneath, responses at a low, the optimal and a high gain."}

## The bottom of the bowl

To find the bottom we set the slope $dJ/dk$ to zero. $J$ is a fraction $N/D$, so by the quotient rule its slope is $(N'D - ND')/D^2$, which is zero exactly where $N'D - ND'$ is. The constant $x_0^2$ divides straight out of that condition, so I'll leave it aside and take the top as $N = q + rk^2$, with $N' = 2rk$, and the bottom as $D = 2(bk - a)$, with $D' = 2b$. The slope vanishes where

$$2rk \cdot 2(bk - a) - (q + rk^2) \cdot 2b = 0$$

Divide through by 2 and multiply out the brackets:

$$2rbk^2 - 2rak - bq - rbk^2 = 0$$

The two $k^2$ terms combine, $2rbk^2 - rbk^2 = rbk^2$, and what's left is a quadratic in $k$:

$$rb\,k^2 - 2ra\,k - bq = 0$$

The quadratic formula, $k = \big(-\beta \pm \sqrt{\beta^2 - 4\alpha\gamma}\big)/2\alpha$ for $\alpha k^2 + \beta k + \gamma = 0$, with $\alpha = rb$, $\beta = -2ra$ and $\gamma = -bq$, gives

$$k = \frac{2ra \pm \sqrt{4r^2a^2 + 4rb^2q}}{2rb}$$

It tidies up if we take $4r^2$ out of the square root as $2r$, so that $\sqrt{4r^2a^2 + 4rb^2q} = 2r\sqrt{a^2 + b^2q/r}$. The $2r$ then cancels top and bottom, leaving $k = \big(a \pm \sqrt{a^2 + b^2 q/r}\big)/b$.

Which sign? The square root is bigger than $a$, so the minus sign gives a negative gain. Then $bk - a$ is negative, the loop is unstable and the true cost is infinite; the quotient rule found a stationary point there only because our formula for $J(k)$ stops meaning anything once the integral diverges. So we take the plus sign. The closed-loop pole is then $s = a - bk = a - \big(a + \sqrt{a^2 + b^2q/r}\big)$, and the two $a$'s cancel:

:::key[Scalar LQR]
$$k = \frac{a + \sqrt{a^2 + b^2 q/r}}{b}, \qquad \text{closed-loop pole } s = a - bk = -\sqrt{a^2 + b^2\,\frac{q}{r}}$$
:::

The units check out. Because $qx^2$ and $ru^2$ are added, $q/r$ has the units of $u^2/x^2$, and $b$, which turns a control into a rate of change of $x$, has the units of $x$ per second per unit of $u$. So in $b^2q/r$ the $u$'s and $x$'s cancel and leave $\text{s}^{-2}$, like $a^2$, and the pole is a rate in $\text{s}^{-1}$, as it should be.

Now read the pole back. The weights come into it only as the ratio $q/r$, as the question about doubling $Q$ and $R$ led us to expect. If control is cheap, $q/r \to \infty$, the pole heads off toward $-\infty$, and that's a fast and violent controller. If control is expensive, $q/r \to 0$, the square root shrinks to $a$ and the pole settles at $-a$, the mirror image of the plant's unstable pole at $+a$. However sparing we make it, LQR never leaves the plant unstable. It finds the gentlest push that does the job, $k = (a + a)/b = 2a/b$, and that turns the growth $e^{at}$ into the decay $e^{-at}$.

Why not a gain only just above $a/b$, which would also stop the growth? Because then the error dies away very slowly, and the control, being proportional to the error, has to be paid for all that time. Even the effort part of $J(k)$ on its own is smallest at $2a/b$.

Engineers usually write this result another way, with a new unknown $P$ defined by $k = bP/r$. It looks like a strange thing to do, but substitute it into the quadratic $rbk^2 - 2rak - bq = 0$,

$$rb\,\frac{b^2P^2}{r^2} - 2ra\,\frac{bP}{r} - bq = \frac{b^3}{r}P^2 - 2abP - bq = 0$$

and divide through by $-b$:

$$2aP - \frac{b^2}{r}P^2 + q = 0$$

This is the scalar [[riccati-equation|Riccati equation]]. It's a quadratic again, now in $P$, and its positive root has a meaning of its own: the smallest cost we can get is exactly $J_{\min} = P x_0^2$. So $P$ is the price of starting with an error of 1, and the next section shows why.

:::example[A single unstable mode]
A simplified pitch mode grows as $\dot x = 2x + 10u$, with $x$ and $u$ in radians. We can tolerate $x_{\max} = 5^\circ$ and $u_{\max} = 8^\circ$. Find the LQR gain and the closed-loop pole, and check how hard the controller pushes.

---

First, how fast is the trouble? With $a = 2\,\text{s}^{-1}$ the mode grows as $e^{2t}$, and it doubles when $2t = \ln 2$, which takes $\ln 2/2 \approx 0.35\,\text{s}$.

Bryson's rule, $q/r = (u_{\max}/x_{\max})^2$, gives the weight ratio, and since both limits are in degrees the units cancel:

$$\frac{q}{r} = \left(\frac{8}{5}\right)^2 = 2.56$$

(These are the numbers the cost figure was drawn with.) The gain is then

$$k = \frac{2 + \sqrt{2^2 + 10^2 \times 2.56}}{10} = \frac{2 + \sqrt{260}}{10} = \frac{2 + 16.12}{10} = 1.81$$

and the pole is at $s = -\sqrt{260} = -16.1\,\text{s}^{-1}$, so errors shrink with a time constant of $1/16.1\,\text{s}$, about 60 ms, far quicker than the 0.35 s the plant needs to double them.

Now the effort, which is always worth a look. Starting from $x_0 = 5^\circ$, the first command is $kx_0 = 1.81 \times 5^\circ = 9.1^\circ$, a little more than the $8^\circ$ we named. Bryson's rule balances the two terms of the cost; it doesn't enforce limits, and the push is largest at the first instant, when the error is. If $8^\circ$ is a hard stop, we lower $q/r$ and try again.
:::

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
  For the scalar plant $\dot x = a x + b u$ with LQR weights `q` and `r`, write the closed-loop pole $s$ in terms of `a`, `b`, `q` and `r`.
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

## Gain scheduling

Every LQR design is made for one linear model, and a rocket isn't one model. The engine's leverage is $\mu_c = F l_{cg}/I$, the thrust times the lever arm from the gimbal to the center of mass, over the moment of inertia, and as propellant burns the mass and the moment of inertia fall and the center of mass moves. As the vehicle climbs, the dynamic pressure rises to Max-Q and falls again, and $\mu_\alpha$ changes with it. Both change by large factors during a flight, so the model we designed for at liftoff isn't the one we're flying a minute later.

One design can't cover all of that, so we make several, and that's [[gain-scheduling]]. We pick a handful of flight conditions along the planned trajectory: liftoff, Max-Q, a few points in between, and near burnout. At each one we linearize the model, as if the vehicle were frozen there, and design a controller for it. The gains go into a table, indexed by something the flight computer knows during the flight, such as the time since liftoff, the Mach number, an estimate of the dynamic pressure or the propellant remaining. In flight the computer looks up where it is and interpolates between the neighboring rows, as the drawing shows for an ascent.

::figure[Gain scheduling along an ascent. A controller is designed at each marked flight condition, and in flight the computer looks up the present condition in the table and interpolates between rows.]{src="figures/lqr-gain-schedule.svg" alt="An ascent with five design points from liftoff to near burnout, each a row of a gain table; the present moment lies between rows 3 and 4."}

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

:::recap
- LQR chooses the state feedback $u = -K\mathbf{x}$ that minimizes $\int (\mathbf{x}^\mathsf{T}Q\mathbf{x} + u^\mathsf{T}Ru)\,dt$. Only the balance of $Q$ against $R$ matters.
- Bryson's rule, $Q_{ii} = 1/x_{i,\max}^2$ and $R = 1/u_{\max}^2$, weights each quantity by one over the square of its tolerable size. It's a first guess, to be refined.
- In the scalar case $k = \big(a + \sqrt{a^2 + b^2 q/r}\big)/b$ and the pole is at $-\sqrt{a^2 + b^2 q/r}$. Expensive control moves an unstable pole to its mirror image and never leaves it unstable.
- In general $K = R^{-1}B^\mathsf{T}P$, with $P$ from the algebraic Riccati equation, solved numerically.
- A vehicle whose properties change is handled by designing at several flight conditions and scheduling the gains, typically dividing them by the control effectiveness.
:::
