---
id: optimization
title: Optimization and Lagrange Multipliers
summary: How to find the best design under constraints, using gradients, Lagrange multipliers and gradient descent.
minutes: 40
prereqs:
  - linear-algebra
  - approximations
objectives:
  - Find and classify stationary points using gradients
  - Solve equality-constrained problems with Lagrange multipliers
  - Explain gradient descent and the ways in which it fails
  - Formulate an engineering trade as a cost and a set of constraints
terms:
  - gradient
  - lagrange-multiplier
  - gradient-descent
  - cost-function
  - constraint
  - convex-function
notes: "Rocket hooks: optimal split of Δv between stages (done fully in Staging), minimum-mass tank. Briefly
  define convex (one valley) since landing guidance leans on it. Widget: contour plot with a constraint curve
  and gradient arrows; drag along the constraint to find the tangent point."
---

Each kilogram of tank wall on a rocket's upper stage is a kilogram that could have been payload. Suppose a tank has to hold a fixed volume of propellant. You could make it a long thin tube or a short, wide drum, and either would hold the volume. Which shape uses the least metal? Have a guess before we work it out.

A lot of engineering questions are built like this one. How should a total $\Delta v$ be divided between two stages? What thrust profile lands a vehicle on the least propellant? Which line fits a set of data best? In each there's a quantity we want to make small, some design variables we're free to choose, and usually some conditions the design has to meet. The tank only needs a derivative set to zero. Stage splits and landings need one more tool, a multiplier that puts a price on each condition, and [staging](lesson:staging) and landing guidance are both built on it.

## Cost, gradient and the bottom of the bowl

The quantity we want to make small is called the [[cost-function|cost function]], $f$. It might be a mass, a propellant load, an error or a risk. It depends on the design variables, which I'll collect into a vector $\mathbf{x}$, and optimizing means finding the $\mathbf{x}$ that makes $f$ as small as it can be.

For the tank, take a closed cylinder of radius $r$ and height $h$: two flat ends and a side wall. I'm cheating a little, because real tanks have domed ends and walls whose thickness depends on the pressure, but the method is the same and only the numbers change. If the wall has the same thickness everywhere, its mass is proportional to its surface area, so the area is our cost. The two ends are disks of area $\pi r^2$ each, and the side wall, unrolled, is a rectangle $2\pi r$ long and $h$ high:

$$A = 2\pi r^2 + 2\pi r h$$

That has two variables in it, but we aren't free to choose both. The volume $V = \pi r^2 h$ is fixed, so once we've picked $r$ the height has to be $h = V/\pi r^2$. Put that in, and the area depends on $r$ alone:

$$A(r) = 2\pi r^2 + 2\pi r h = 2\pi r^2 + \frac{2V}{r}$$

The first term is the ends, and it grows as the tank gets wider. The second is the side wall, and it blows up as $r$ gets small, because a thin tube has to be very long. So somewhere in between there's a best radius.

:::think
At the best radius, what must be true of $dA/dr$? Find that radius, and then find $h/r$ there.

---

At a minimum the curve is flat, so $dA/dr = 0$. Differentiate term by term, set the result to zero, and multiply through by $r^2$ to clear the fraction:

$$\frac{dA}{dr} = 4\pi r - \frac{2V}{r^2} = 0 \;\Rightarrow\; r^3 = \frac{V}{2\pi}$$

For the height, go back to $h = V/\pi r^2$ and use what we just found, $V = 2\pi r^3$. Then $h = V/\pi r^2 = 2\pi r^3/\pi r^2 = 2r$. The best tank is exactly as tall as it is wide, which is neither the tube nor the drum.

A flat spot could also be the top of a hill, so we should check. The second derivative is $d^2A/dr^2 = 4\pi + 4V/r^3$, and that's positive for every $r$. The curve bends upward everywhere, like a bowl, and its one flat spot is the bottom.
:::

The tank came down to one variable, and most designs don't. With several variables the slope depends on which way you face. The slope along each coordinate axis is a partial derivative, and the list of all of them is a vector, the [[gradient]]:

$$\nabla f = \left(\frac{\partial f}{\partial x_1}, \dots, \frac{\partial f}{\partial x_n}\right)$$

What makes this vector useful is the first-order expansion from [approximations](lesson:approximations). Take a small step $\mathbf{d}$ away from the point $\mathbf{x}$, and

$$f(\mathbf{x} + \mathbf{d}) \approx f(\mathbf{x}) + \nabla f \cdot \mathbf{d}$$

so the step changes $f$ by $\nabla f \cdot \mathbf{d}$. Two things follow from that dot product.

Along a contour line $f$ doesn't change, so for a step along the contour $\nabla f \cdot \mathbf{d} = 0$. The gradient is perpendicular to the contour through its point.

And among all steps of a given length, which one raises $f$ the most? The dot product is $|\nabla f|\,|\mathbf{d}|\cos\theta$, which is largest when the step is parallel to $\nabla f$. So the gradient points in the direction in which $f$ increases fastest, and the fastest way down is the opposite direction.

Now we can say what the bottom of a bowl looks like in many variables. If the gradient isn't zero, a small step against it lowers $f$, so we aren't at a minimum yet. A minimum needs $\nabla f = 0$, and a point like that is called a **stationary point**, because no small step changes $f$ to first order. It's $dA/dr = 0$ again, once for each variable.

```problem
id: tank-radius
level: 1
quick: true
params:
  V: {range: [10, 100], step: 5}
derived:
  r: cbrt(V / (2 * pi))
  h: 2 * r
prompts:
  - |
    A closed cylindrical tank has to hold ${{V}}\,\text{m}^3$. Ignore domed ends and any variation in wall thickness. What radius, in meters, gives it the least surface area?
  - |
    Of all closed cylinders with a volume of ${{V}}\,\text{m}^3$, one has the smallest surface area. What is its radius, in meters?
answer: r
unit: m
hint: Minimize $A(r) = 2\pi r^2 + 2V/r$.
solution: |
  At the minimum the slope of $A(r)$ is zero. Setting $dA/dr = 4\pi r - 2V/r^2 = 0$ and multiplying through by $r^2$ gives $r^3 = V/2\pi$, so

  $$r = \left(\frac{ {{V}} }{2\pi}\right)^{1/3} = {{r:4}}\,\text{m}$$

  The best cylinder is as tall as it is wide, so the height is $h = 2r = {{h:3}}\,\text{m}$.
```

```problem
id: tank-slope
type: expression
level: 1
vars: {r: [0.5, 5], V: [5, 100]}
prompt: |
  The tank's surface area is $A(r) = 2\pi r^2 + 2V/r$. Write its derivative $dA/dr$ (use `r`, `V` and `pi`).
answer: 4 * pi * r - 2 * V / r^2
answerTex: 4\pi r - \dfrac{2V}{r^2}
solution: |
  Take the two terms one at a time. The ends give $\frac{d}{dr}(2\pi r^2) = 4\pi r$. For the side wall, write $2V/r$ as $2Vr^{-1}$, and then $\frac{d}{dr}(2V r^{-1}) = -2Vr^{-2}$.
```

## Minimum, maximum or saddle

A zero gradient only says the ground is level. It's level at the bottom of a bowl, and it's also level on top of a hill and in the middle of a mountain pass, where the ground rises on either side of you and falls away ahead and behind. That last kind is a saddle.

For the tank we settled the matter with the second derivative, so let's do the same here and go to second order. At a stationary point the first-order term has vanished, and what's left of the change in $f$ is $\tfrac12\,\mathbf{d}^T H\,\mathbf{d}$, where $H$ is the matrix of second derivatives, $H_{ij} = \partial^2 f/\partial x_i\,\partial x_j$, called the Hessian.

As it stands that's hard to read, because it mixes every component of the step with every other. But $H$ is symmetric, so it has perpendicular eigenvectors $\mathbf{v}_i$ with $H\mathbf{v}_i = \lambda_i\mathbf{v}_i$ (from [eigenvalues](lesson:eigenvalues)). Write the step along those eigenvectors, with components $d_i$, and the cross terms drop out:

$$\tfrac12\,\mathbf{d}^T H\,\mathbf{d} = \tfrac12\sum_i \lambda_i d_i^2$$

So each eigenvalue is the curvature along its own principal direction, and the directions don't interfere. If all the eigenvalues are positive, every term is positive, every step goes uphill and the point is a minimum. If all are negative it's a maximum. And if their signs are mixed, some directions go up and others go down, which is a saddle.

:::example[A cost in two variables]
Find and classify the stationary point of $f(x,y) = x^2 + xy + y^2 - 3x$.

---

Differentiate with respect to each variable to get the gradient, $\nabla f = (2x + y - 3,\; x + 2y)$, and set both components to zero. The second one is the easier, and it gives $y = -x/2$. Substituting this into the first gives $2x - x/2 = 3$, so $x = 2$ and $y = -1$.

Is it a minimum? The second derivatives are $\partial^2 f/\partial x^2 = 2$, $\partial^2 f/\partial y^2 = 2$ and $\partial^2 f/\partial x\,\partial y = 1$, so the Hessian is $H = \begin{bmatrix}2 & 1\\ 1 & 2\end{bmatrix}$, with eigenvalues $3$ and $1$. Both are positive, so the point is a minimum, and the cost there is $f = 4 - 2 + 1 - 6 = -3$.
:::

That test is local, and it can't say whether there's a deeper valley somewhere else. When can we be sure that a stationary point is the best of all?

We can when $f$ is **convex**. A [[convex-function|convex function]] has a single valley: draw the straight line between any two points on its graph, and the line never passes below the graph. Another way to say the same thing is that its Hessian has no negative eigenvalues anywhere, so the surface never curves downward. A convex problem has no false minima. Every local minimum is the global minimum, and simple algorithms are guaranteed to find it. We'll need this later, because it's the reason powered-descent guidance is worth the trouble of formulating as a convex problem, as the [landing lessons](lesson:convex-landing) show.

```problem
id: quadratic-min
level: 1
params:
  p: {range: [2, 9], step: 1}
derived:
  xs: 2 * p / 3
  ys: -p / 3
  fmin: -p^2 / 3
prompt: |
  What is the minimum value of the cost $f(x,y) = x^2 + xy + y^2 - {{p}}x$?
answer: fmin
tolerance: 0.01
hints:
  - Set both partial derivatives to zero. That gives two linear equations in $x$ and $y$.
solution: |
  At the minimum both partial derivatives are zero: $\partial f/\partial x = 2x + y - {{p}} = 0$ and $\partial f/\partial y = x + 2y = 0$. The second gives $y = -x/2$, and putting that into the first gives $\tfrac32 x = {{p}}$, so $x = {{xs}}$ and $y = {{ys}}$.

  To be sure it's a minimum, look at the Hessian. It's $\begin{bmatrix}2&1\\1&2\end{bmatrix}$, with eigenvalues $3$ and $1$, both positive. So this is the minimum, and putting $x$ and $y$ back into the cost gives $f = {{fmin}}$.
```

## Constraints and Lagrange multipliers

The tank had a condition on it, the fixed volume, and we got rid of it by substitution: solve the volume for $h$, put that into the area, and the condition is gone. Often that isn't possible, and we need a way to minimize with the condition left in place.

A [[constraint]] is a condition the solution must satisfy. An equality constraint is written $g(\mathbf{x}) = 0$, and what it does is confine the search. In two variables we're no longer free to roam the plane. We can only walk along the curve $g = 0$ (with more variables, a surface).

So picture the contours of $f$ with that curve drawn across them, as in the figure below, and walk along the curve. Each time you cross a contour, $f$ has changed, and if it's going down you should keep walking. Where can it stop going down? Only at a point where you aren't crossing contours anymore, which means the curve is running along a contour there and just touching it. The cost stops improving where the constraint curve is tangent to a contour.

Now let's say that with gradients, using $f(\mathbf{x} + \mathbf{d}) \approx f(\mathbf{x}) + \nabla f \cdot \mathbf{d}$ once more. A small step $\mathbf{d}$ along the constraint keeps $g$ fixed, so $\nabla g \cdot \mathbf{d} = 0$. At the optimum that same step mustn't change $f$ either, so $\nabla f \cdot \mathbf{d} = 0$. (If it did change $f$, either $\mathbf{d}$ or $-\mathbf{d}$ would lower it, and both are allowed.) Both gradients are perpendicular to every allowed step, so they point along the same line, and one is a multiple of the other.

::figure[Contours of the cost $f = u_1^2 + u_2^2$ (circles) and the constraint $u_1 + 2u_2 = 5$ (a straight line). Moving along the line, the cost falls until the line just touches a contour, at $(1, 2)$; there the two gradients are parallel.]{src="figures/optimization-lagrange-tangent.svg" alt="Concentric circles around the origin of the u1, u2 plane, the contours of the cost. A straight line, the constraint, crosses the outer circles and touches one circle of radius root 5 at the point (1, 2). At that point an arrow for the gradient of f points outward along the radius, and an arrow for the gradient of g points the same way, perpendicular to the line."}

:::key[The Lagrange condition]
$$\nabla f = \lambda\,\nabla g, \qquad g(\mathbf{x}) = 0$$

With $n$ variables these are $n+1$ equations for the $n$ unknowns and the number $\lambda$, called the [[lagrange-multiplier|Lagrange multiplier]].
:::

:::example[Dividing a command between two thrusters]
Two thrusters with effectiveness $a = 1$ and $b = 2$ must together deliver an impulse $c = 5$, so that $a u_1 + b u_2 = c$, where $u_1$ and $u_2$ are the commands. The energy cost is $f = u_1^2 + u_2^2$. Which commands deliver the impulse at the least cost?

---

You'd expect to lean on the stronger thruster. Let's see by how much.

The constraint is $g = a u_1 + b u_2 - c = 0$, and its gradient is $(a, b)$. The gradient of the cost is $(2u_1, 2u_2)$. So the Lagrange condition is $\nabla f = (2u_1, 2u_2) = \lambda(a, b)$, which gives $u_1 = \lambda a/2$ and $u_2 = \lambda b/2$. We don't know $\lambda$ yet, and the constraint is the equation that fixes it. Substituting the two commands into $a u_1 + b u_2 = c$,

$$\frac{\lambda}{2}(a^2 + b^2) = c \;\Rightarrow\; \lambda = \frac{2c}{a^2+b^2}, \qquad u_1 = \frac{ca}{a^2+b^2},\; u_2 = \frac{cb}{a^2+b^2}$$

With the numbers given, $a^2 + b^2 = 5$, so $\lambda = 2$, $u_1 = 1$, $u_2 = 2$ and the cost is $f = 1 + 4 = 5$. That's the point $(1, 2)$ where the line touches the circle in the figure. Each thruster's command is proportional to its effectiveness, so the one that's twice as effective gets twice the command. With the letters left in, the cost is $u_1^2 + u_2^2 = c^2(a^2+b^2)/(a^2+b^2)^2$, so in general $f_{\min} = c^2/(a^2+b^2)$.
:::

```problem
id: thruster-split
level: 2
params:
  a: {range: [1, 4], step: 0.5}
  b: {range: [1, 4], step: 0.5}
  c: {range: [2, 10], step: 1}
derived:
  d: a^2 + b^2
  u1: c * a / d
  u2: c * b / d
prompt: |
  Two thrusters have effectiveness $a = {{a}}$ and $b = {{b}}$ (impulse per unit command). Together their commands $u_1, u_2$ have to deliver an impulse $c = {{c}}$, so that $au_1 + bu_2 = c$. Use a Lagrange multiplier to minimize $u_1^2 + u_2^2$. What is $u_1$?
answer: u1
tolerance: 0.01
hints:
  - The Lagrange condition is $\nabla f = (2u_1, 2u_2) = \lambda\,({{a}}, {{b}})$.
solution: |
  The Lagrange condition $(2u_1, 2u_2) = \lambda(a, b)$ gives $u_1 = \lambda a/2$ and $u_2 = \lambda b/2$. Put those into the constraint and it becomes $\frac{\lambda}{2}(a^2+b^2) = c$. Here $a^2 + b^2 = {{d}}$, so $\lambda = 2\times{{c}}/{{d}}$, and

  $$u_1 = \frac{ca}{a^2+b^2} = \frac{ {{c}}\times{{a}} }{ {{d}} } = {{u1:4}}, \qquad u_2 = {{u2:4}}$$
```

## The price of a constraint

In the example $\lambda$ looked like a by-product, a number we had to find on the way to the commands. I think it's the most useful number in the solution, because it answers a designer's question: if the requirement gets a little harder, how much worse does the best design get?

Write the constraint as $g(\mathbf{x}) = c$ and raise $c$ a little, by $dc$. The optimum moves by some small $d\mathbf{x}$. The new point has to satisfy the new constraint, so $g$ must have gone up by exactly $dc$, which says $\nabla g \cdot d\mathbf{x} = dc$. The optimal cost, which I'll write $f^*$, changes by $\nabla f \cdot d\mathbf{x}$, and at the optimum we know $\nabla f = \lambda\,\nabla g$. So

$$df^* = \nabla f \cdot d\mathbf{x} = \lambda\,\nabla g \cdot d\mathbf{x} = \lambda\,dc$$

and $\lambda = df^*/dc$. The multiplier is the rate at which the optimal cost rises when the constraint is tightened by one unit. It's the price of the constraint.

Check it on the thrusters. There $f^* = c^2/(a^2+b^2)$, and differentiating with respect to $c$ gives $df^*/dc = 2c/(a^2+b^2)$, which is the $\lambda$ we found. In numbers, $\lambda = 2$ at $c = 5$, so asking for an impulse of 5.1 should cost about $2 \times 0.1 = 0.2$ more. The exact cost is $5.1^2/5 = 5.202$, against 5 before.

The tank has a price too. Leave both $r$ and $h$ free this time, with cost $A = 2\pi r^2 + 2\pi r h$ and constraint $g = \pi r^2 h = V$. Taking the derivatives with respect to $r$ and then $h$, the gradients are $\nabla A = (4\pi r + 2\pi h,\; 2\pi r)$ and $\nabla g = (2\pi r h,\; \pi r^2)$. The $h$ components of $\nabla A = \lambda\nabla g$ say $2\pi r = \lambda\,\pi r^2$, so $\lambda = 2/r$. Put that into the $r$ components, $4\pi r + 2\pi h = (2/r)(2\pi r h) = 4\pi h$, and out comes $h = 2r$, the same tank as before. But now we also know that each additional cubic meter of volume costs $2/r$ square meters of wall.

:::rule[Why multipliers matter in design]
The value of $\lambda$ shows where effort is best spent. A large multiplier means the constraint is expensive, and relaxing it would pay. A multiplier near zero, $\lambda \approx 0$, means the constraint hardly binds. In the [staging](lesson:staging) lesson a total $\Delta v$ is divided between stages, and the Lagrange condition says that at the optimum the *marginal* mass cost of one more meter per second is the same in every stage. If it isn't, some $\Delta v$ should be moved from the more expensive stage to the cheaper one.
:::

Many real conditions are inequalities, $g \le 0$, such as thrust $\le$ maximum. They're handled in the same way with one addition. Such a constraint is either *active*, in which case the solution sits on its boundary and $\lambda \ne 0$ (negative, with the signs as we've written them, because loosening the limit can only lower the best cost), or *inactive*, in which case the solution lies in the interior and the constraint can be ignored.

```problem
id: tank-price
level: 3
params:
  V: {range: [20, 80], step: 5}
  dV: {range: [0.5, 2], step: 0.5}
derived:
  r: cbrt(V / (2 * pi))
  lam: 2 / r
  dA: lam * dV
prompt: |
  The closed cylinder of volume $V$ with the least area has a Lagrange multiplier $\lambda = 2/r$ on its volume constraint (area per unit volume). For $V = {{V}}\,\text{m}^3$, use $\lambda$ to estimate how much the minimum surface area grows if the required volume goes up by ${{dV}}\,\text{m}^3$. Give the answer in m$^2$.
answer: dA
unit: m²
hints:
  - The multiplier is the price of volume, so $\Delta A^* \approx \lambda\,\Delta V$.
  - You need $r$ to get $\lambda$, so find the optimal radius first.
solution: |
  The multiplier depends on the radius, so start there. The optimum has $r = (V/2\pi)^{1/3} = {{r:5}}\,\text{m}$, so $\lambda = 2/r = {{lam:4}}\,\text{m}^{-1}$, and

  $$\Delta A^* \approx \lambda\,\Delta V = {{lam:4}}\times{{dV}} = {{dA:3}}\,\text{m}^2$$

  The multiplier is the price of volume. It gave us the effect of a small change without solving the optimization again.
```

## Gradient descent

Most real problems have no formula for their solution: we can compute the gradient at any point, but we can't solve $\nabla f = 0$ by hand. So a computer finds the minimum by moving downhill. The gradient points uphill, so from the current point $\mathbf{x}_k$ it takes a step against the gradient,

$$\mathbf{x}_{k+1} = \mathbf{x}_k - \alpha\,\nabla f(\mathbf{x}_k)$$

and then does it again from the new point. This is [[gradient-descent|gradient descent]], and the number $\alpha$ is the step size. It can be applied to any problem in which the gradient can be evaluated, from fitting data to the trajectory optimizers that plan ascents and landings.

The one thing we have to choose is $\alpha$, and the simplest bowl there is shows how: $f = \tfrac12\lambda x^2$ in one variable. (I'm sorry about the letter. This $\lambda$ is a curvature, like the Hessian's eigenvalues, and has nothing to do with a multiplier.) The gradient is $\lambda x$, so one step is

$$x_{k+1} = x_k - \alpha\lambda x_k = (1 - \alpha\lambda)\,x_k$$

Each step multiplies $x$ by the same factor, $(1 - \alpha\lambda)$. Follow that factor as $\alpha$ grows. For a small step it's just under 1, and $x$ creeps toward zero. At $\alpha = 1/\lambda$ it's exactly zero, and one step lands on the minimum. Beyond that it's negative, which means each step overshoots and lands on the far side of the bowl. And once it passes $-1$, each overshoot is bigger than the last and the iteration diverges. So the factor must satisfy $|1-\alpha\lambda| < 1$. The side that bites is $1 - \alpha\lambda > -1$, or $\alpha\lambda < 2$: **the step size must be below $2/\lambda$**.

A real bowl has different curvatures in different directions, say $\lambda_{\max}$ along the steepest and $\lambda_{\min}$ along the shallowest, and one $\alpha$ has to serve them all. The steepest direction imposes $\alpha < 2/\lambda_{\max}$, and with a step that small, progress along the shallowest direction is slow.

How slow depends on the ratio $\kappa = \lambda_{\max}/\lambda_{\min}$, which is called the condition number, and we can work out the best that a fixed step can do. Along the two principal directions each step multiplies the error by $1 - \alpha\lambda_{\min}$ and by $1 - \alpha\lambda_{\max}$. A small $\alpha$ makes the first factor close to 1, so the shallow direction crawls. A large $\alpha$ makes the second factor large and negative, so the steep direction overshoots. We're stuck with whichever of the two is worse, and the worse one is as small as it can be when they're equal and opposite, $1 - \alpha\lambda_{\min} = -(1 - \alpha\lambda_{\max})$. Collect the $\alpha$ terms on one side, $\alpha(\lambda_{\min} + \lambda_{\max}) = 2$, and that gives $\alpha = 2/(\lambda_{\min} + \lambda_{\max})$. Each iteration then multiplies the error by

$$\rho = 1 - \frac{2\lambda_{\min}}{\lambda_{\min} + \lambda_{\max}} = \frac{\lambda_{\max} - \lambda_{\min}}{\lambda_{\max} + \lambda_{\min}} = \frac{\kappa - 1}{\kappa + 1}$$

where the last step divides top and bottom by $\lambda_{\min}$.

Try it on two cases. For a round bowl, $\kappa = 1$, so $\rho = 0$ and a single step reaches the minimum. For a long, narrow valley with $\kappa = 100$ we get $\rho = 99/101 = 0.98$, so each step removes only 2% of the error. The iteration zig-zags from one side of the valley to the other, as in the figure, and needs hundreds of steps to travel its length. Methods that use the Hessian, such as Newton's method, correct for the shape of the valley and take far fewer steps, at the cost of more work per step.

::figure[Gradient descent in a narrow valley, drawn on the contours of a quadratic cost with $\kappa = 10$. Each step runs straight downhill, which is more across the valley than along it, so the path zig-zags from wall to wall and makes slow progress along the valley floor toward the minimum.]{src="figures/optimization-zigzag.svg" alt="Nested ellipses, long and thin, around a minimum marked with a dot. A path of straight steps starts near one end of the valley and zig-zags across it, each step perpendicular to the contour it starts on, creeping slowly toward the minimum."}

So gradient descent can fail in several ways.

- **Step size.** Too large a step causes divergence or oscillation, and too small a step makes progress very slow.
- **Poor conditioning.** A narrow valley leads to slow zig-zagging.
- **Non-convexity.** Descent finds the bottom of *a* valley, which isn't necessarily the lowest one, and it can stall near saddles. This is the practical reason for caring about convexity.

:::note[Why the landing problem needs care]
Minimizing the propellant used in a powered landing is, in its natural form, almost a convex problem. The main thing that spoils it is the engine. One that can't throttle below, say, 40% has a thrust magnitude restricted to a *non-convex* set: either off, or between 40% and 100%. A technique known as lossless convexification recovers a convex problem in this case, and that's what makes onboard solutions reliable. The [convex-landing](lesson:convex-landing) lesson develops it.
:::

```problem
id: descent-steps
level: 1
params:
  lam: {range: [1, 10], step: 1}
  alpha: {range: [0.05, 0.3], step: 0.05}
  x0: {range: [1, 5], step: 1}
derived:
  fac: 1 - alpha * lam
  x3: fac^3 * x0
require: abs(x3) < 10
prompt: |
  Gradient descent with step size $\alpha = {{alpha}}$ is run on $f(x) = \tfrac12 \cdot {{lam}}\,x^2$, starting from $x_0 = {{x0}}$. What is $x$ after three steps?
answer: x3
abs: 0.01
hint: Each step multiplies $x$ by $1 - \alpha\lambda$.
solution: |
  The gradient is $\nabla f = {{lam}}x$, so one step is $x_{k+1} = x_k - {{alpha}}\times{{lam}}\,x_k = (1 - {{alpha}}\times{{lam}})\,x_k = {{fac}}\,x_k$. Every step multiplies $x$ by the same factor.

  Three steps multiply by it three times, so $x_3 = ({{fac}})^3\times{{x0}} = {{x3}}$.

  Whenever $|1-\alpha\lambda| > 1$ the sequence grows, which is why the step size must stay below $2/\lambda$.
```

```problem
id: condition-steps
level: 2
params:
  kappa: {choice: [4, 9, 25, 100]}
derived:
  rho: (kappa - 1) / (kappa + 1)
  nl: -ln(rho)
  n: ceil(ln(1000) / nl)
prompt: |
  A quadratic cost has curvatures in the ratio $\lambda_{\max}/\lambda_{\min} = \kappa = {{kappa}}$. With the best fixed step, each iteration of gradient descent multiplies the error by $\rho = (\kappa-1)/(\kappa+1)$. How many iterations does it take to reduce the error by a factor of $1{,}000$?
answer: n
abs: 1
hint: Solve $\rho^n = 10^{-3}$ for $n$.
solution: |
  Each iteration multiplies the error by $\rho = ({{kappa}}-1)/({{kappa}}+1) = {{rho}}$, so after $n$ of them it's down by $\rho^n$, and we want $\rho^n = 10^{-3}$. Take logarithms of both sides: $n = \ln(1{,}000)/(-\ln\rho) = 6.908/{{nl:4}}$, which rounds up to $n = {{n}}$.

  Doubling the condition number roughly doubles the work, so poorly scaled problems are slow to solve.
```

```problem
id: formulate-landing
type: self
level: 2
prompt: |
  Set up a vertical rocket landing as an optimization problem: name the design variables, the cost function and at least three constraints. Then say in one or two sentences why engineers would want that problem to be convex.
rubric:
  - Variables are the thrust profile over time (or thrust commands at discrete times), with the state following from them
  - Cost is the propellant used (fuel), which is the integral of thrust divided by exhaust velocity
  - Constraints include the dynamics, touchdown at the target with near-zero velocity, and thrust bounds (including the throttle floor and ceiling)
  - Convexity means any local minimum is the global one, so a solver reliably finds the answer without a good initial guess
solution: |
  *Variables:* the thrust vector at each time step. *Cost:* the propellant burned, $\int F\,dt/v_e$. *Constraints:* the equations of motion (gravity plus thrust); position at the landing pad and velocity $v \approx 0$ at touchdown; thrust between the throttle floor and ceiling; and possibly a glide-slope limit that keeps the vehicle above the ground until the end.

  A convex problem has no false minima. Wherever the solver starts, it converges to the true optimum, and in a predictable time. That's what you need from an algorithm running on board a vehicle while it's landing.
```

:::recap
- Optimization means minimizing a cost $f(\mathbf{x})$ over design variables, usually subject to constraints. Stationary points have $\nabla f = 0$, and the eigenvalues of the Hessian distinguish minimum, maximum and saddle.
- A convex function has a single valley, so any local minimum is the global one. This property is what makes onboard solvers trustworthy.
- With an equality constraint $g = 0$, the optimum satisfies $\nabla f = \lambda\nabla g$. The multiplier $\lambda$ is the price of the constraint, $df^*/dc$.
- At an optimal division between stages (or thrusters), every share has the same marginal cost.
- Gradient descent steps against $\nabla f$. The step must be below $2/\lambda_{\max}$, and the condition number $\kappa$ sets the rate of convergence, $\rho = (\kappa-1)/(\kappa+1)$.
:::
