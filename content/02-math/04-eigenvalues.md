---
id: eigenvalues
title: Eigenvalues and Eigenvectors
summary: The directions that a matrix only stretches, how to find them, and what they tell us about modes, stability and the principal axes of a spinning body.
minutes: 38
prereqs:
  - linear-algebra
  - complex-numbers
exercises:
  - linear-algebra
objectives:
  - Find the eigenvalues and eigenvectors of a 2×2 matrix
  - Interpret eigenvectors as the natural modes of a system
  - Diagonalize a matrix and use the result to compute powers
  - Explain what complex eigenvalues mean in terms of rotation and oscillation
terms:
  - eigenvalue
  - eigenvector
  - characteristic-polynomial
  - diagonalization
  - mode
notes: "Preview both uses: stability of x' = Ax (sign of real parts) and principal axes of inertia. Widget:
  drag a vector and see when Av is parallel to v. Trace/determinant shortcuts for 2x2."
---

Pluck a guitar string and it rings, but it doesn't take up just any shape while it does. It vibrates in a few distinct patterns, with one hump along its length, or two, or three, and each pattern sounds at its own pitch. A launch vehicle does the same thing. When an engine starts up or shuts down and kicks the structure, the vehicle doesn't wobble at random. It bends in a short list of characteristic shapes, and each one oscillates at its own frequency and dies away at its own rate.

Those patterns are called **modes**, and finding them comes down to one calculation, the eigenvalue problem. It keeps coming back in this book. The same arithmetic tells you which axes a spacecraft can spin about steadily, and whether a control system will settle down or run away, and in the [state-space lesson](lesson:state-space) it becomes the stability test for a whole vehicle.

## Directions that keep their line

Take a matrix $A$ and a vector $\mathbf v$ and multiply them. We saw in [the last lesson](lesson:linear-algebra) that a matrix moves the whole plane, so in general $A\mathbf v$ points somewhere else: the vector has been turned as well as stretched. But many matrices have a few special directions where that doesn't happen. A vector pointing along one of them comes out on the same line it went in on, only longer, or shorter, or flipped around to point the other way. All the matrix does to it is multiply it by a number, which we'll call $\lambda$:

$$A\mathbf v = \lambda\mathbf v$$

A nonzero vector $\mathbf v$ that does this is an [[eigenvector]] of $A$, and the stretch factor $\lambda$ is its [[eigenvalue]]. ("Eigen" is German for "own", so these are the matrix's own directions.) If $\mathbf v$ works, so does $2\mathbf v$ or $-5\mathbf v$, since $A(c\mathbf v) = c\,A\mathbf v = \lambda\,(c\mathbf v)$, so what an eigenvector really gives us is a *direction*, and which arrow along it we pick is up to us.

The drawing shows an example. The symmetric matrix $A = \begin{bmatrix}2&1\\1&2\end{bmatrix}$, which we'll keep using through the lesson, turns the circle of unit vectors into an ellipse. A vector along the $x$-axis, $\mathbf u = (1, 0)$, goes to the first column, $(2, 1)$, which is off the line it started on. Now try the diagonal: $A(1, 1) = (2 + 1,\ 1 + 2) = (3, 3)$, the same line and three times as long, so $(1, 1)$ is an eigenvector with eigenvalue 3. And $(1, -1)$ goes to $(2 - 1,\ 1 - 2) = (1, -1)$, exactly itself, eigenvalue 1. Those two lines are the axes of the ellipse, and along them the matrix does nothing but stretch.

::figure[What a matrix does to the circle of unit vectors. Most vectors, such as $\mathbf u$, are turned as well as stretched. The eigenvectors $\mathbf v_1$ and $\mathbf v_2$ stay on their own lines and are only scaled, by their eigenvalues 3 and 1.]{src="figures/eigenvalues-directions.svg" alt="A circle of unit vectors and the ellipse that the symmetric matrix with rows (2, 1) and (1, 2) turns it into. Along the diagonal direction (1, 1) the vector is stretched three times and stays on its line; along (1, minus 1) it is left unchanged. A vector along the x-axis is carried to (2, 1), off its original line."}

In the figure below you can try this yourself. Turn $\mathbf v$ around and watch for the moments when the two arrows line up. The symmetric matrix has two such directions. The rotation has none, because it turns every direction, and that's a first hint of what we'll find for complex eigenvalues.

::widget{name="eigenvector-finder"}

## Finding the eigenvalues

Hunting by eye won't do in general, so let's calculate. Bring everything to one side of $A\mathbf v = \lambda\mathbf v$. We can't subtract a number from a matrix, but we can write $\lambda\mathbf v$ as $\lambda I\mathbf v$, with $I$ the identity, and then the $\mathbf v$ factors out:

$$(A - \lambda I)\mathbf v = \mathbf 0$$

So the matrix $A - \lambda I$ sends a nonzero vector to zero. We saw in [the last lesson](lesson:linear-algebra) that a matrix can only do that if it squashes the plane flat, which is when its [[determinant]] is zero:

$$\det(A - \lambda I) = 0$$

For a $2\times2$ matrix the determinant is $\det\begin{bmatrix}a&b\\c&d\end{bmatrix} = ad - bc$. Subtracting $\lambda I$ takes $\lambda$ off the two diagonal entries, so we multiply out $(a - \lambda)(d - \lambda)$, take away $bc$, and collect the powers of $\lambda$. That gives the [[characteristic-polynomial]]:

$$\det\begin{bmatrix}a - \lambda & b\\ c & d - \lambda\end{bmatrix} = (a - \lambda)(d - \lambda) - bc = \lambda^2 - (a + d)\lambda + (ad - bc) = 0$$

Look at the coefficients of this quadratic. The constant term, $ad - bc$, is $\det A$ itself, and $a + d$, the sum of the diagonal entries, has a name of its own, the trace. So the whole thing is built from two numbers you can read off the matrix at a glance.

:::key[The 2×2 shortcut]
$$\lambda^2 - (\operatorname{tr}A)\,\lambda + \det A = 0$$

where $\operatorname{tr}A = a + d$ is the trace. It follows that the eigenvalues add up to the trace and multiply to the determinant: $\lambda_1 + \lambda_2 = \operatorname{tr}A$ and $\lambda_1\lambda_2 = \det A$.
:::

Where does that last line come from? A quadratic with leading coefficient 1 and roots $\lambda_1$ and $\lambda_2$ can be written $(\lambda - \lambda_1)(\lambda - \lambda_2) = \lambda^2 - (\lambda_1 + \lambda_2)\lambda + \lambda_1\lambda_2$. Set that beside $\lambda^2 - (\operatorname{tr}A)\lambda + \det A$ and match term by term, and out come the sum and the product. The product fits the picture from the last lesson, too. The determinant is the factor by which areas grow, and a matrix that stretches by $\lambda_1$ along one eigenvector and by $\lambda_2$ along the other multiplies areas by $\lambda_1\lambda_2$.

:::think
A $2\times2$ matrix has trace $7$ and determinant $10$. What are its eigenvalues? See if you can get them without writing out the quadratic.

---

We need two numbers that add to $7$ and multiply to $10$, and those are $2$ and $5$. If you'd rather see it the long way, the quadratic is $\lambda^2 - 7\lambda + 10 = (\lambda - 2)(\lambda - 5)$.
:::

To get the direction that goes with each eigenvalue, we put it back into $(A - \lambda I)\mathbf v = \mathbf 0$ and solve for $\mathbf v$. Here's the whole job for the matrix in the drawing.

:::example[Eigenpairs of a symmetric matrix]
Find the eigenvalues and eigenvectors of $A = \begin{bmatrix}2&1\\1&2\end{bmatrix}$.

---

Eigenvalues first. The trace is $2 + 2 = 4$ and the determinant $2\cdot2 - 1\cdot1 = 3$, so we want two numbers that add to 4 and multiply to 3:

$$\lambda^2 - 4\lambda + 3 = (\lambda - 1)(\lambda - 3) = 0$$

which gives $\lambda = 3$ or $\lambda = 1$.

Now the eigenvector for $\lambda = 3$. Take 3 off each diagonal entry and solve $(A - 3I)\mathbf v = \mathbf 0$:

$$\begin{bmatrix}-1&1\\1&-1\end{bmatrix}\begin{bmatrix}v_1\\v_2\end{bmatrix} = \mathbf 0 \quad\Rightarrow\quad v_1 = v_2,\quad \mathbf v = \begin{bmatrix}1\\1\end{bmatrix}$$

The two rows say the same thing, $v_1 = v_2$. That isn't luck. We chose $\lambda$ to make this determinant zero, so the rows have to be parallel and one is enough, and it's also why we get a whole line of answers, of which we take the simplest arrow.

For $\lambda = 1$, $(A - I)\mathbf v = \mathbf 0$ gives $v_1 + v_2 = 0$, so $\mathbf v = (1, -1)$.

Check: $A(1,1)^T = (3, 3)^T = 3\,(1,1)^T$, as required, and these are the lines we found by eye.
:::

```problem
id: eigen-trace-det
level: 1
quick: true
params:
  a: {int: [-3, 5]}
  b: {int: [-3, 5]}
  c: {int: [-3, 5]}
  d: {int: [-3, 5]}
require:
  - (a - d) ^ 2 + 4 * b * c >= 1
derived:
  tr: a + d
  dt: a * d - b * c
  disc: tr ^ 2 - 4 * dt
  lam: (tr + sqrt(disc)) / 2
  lam2: (tr - sqrt(disc)) / 2
prompt: |
  Find the larger eigenvalue of $A = \begin{bmatrix}{{a}}&{{b}}\\{{c}}&{{d}}\end{bmatrix}$.
answer: lam
abs: 0.02
hints:
  - Work out the trace and the determinant, then solve $\lambda^2 - (\operatorname{tr}A)\lambda + \det A = 0$.
solution: |
  The quadratic needs two numbers from the matrix. The trace is the sum of the diagonal, $\operatorname{tr}A = {{tr}}$, and the determinant is $\det A = ({{a}})({{d}}) - ({{b}})({{c}}) = {{dt}}$. Put them into the characteristic equation and use the quadratic formula:

  $$\lambda^2 - ({{tr}})\lambda + ({{dt}}) = 0 \quad\Rightarrow\quad \lambda = \frac{ {{tr}} \pm \sqrt{ {{disc}} } }{2}$$

  So the eigenvalues are ${{lam}}$ and ${{lam2}}$, and the larger is ${{lam}}$. As a check, the two add up to the trace.
```

```problem
id: eigenvector-slope
level: 2
params:
  a: {int: [-2, 5]}
  b: {int: [1, 4]}
  c: {int: [-2, 5]}
  d: {int: [-2, 5]}
derived:
  tr: a + d
  dt: a * d - b * c
  disc: tr ^ 2 - 4 * dt
  lam: (tr + sqrt(disc)) / 2
  m: (lam - a) / b
require:
  - disc >= 1
  - abs(m) > 0.3
prompt: |
  The matrix $A = \begin{bmatrix}{{a}}&{{b}}\\{{c}}&{{d}}\end{bmatrix}$ has a real eigenvalue $\lambda = {{lam}}$ (the larger of its two). The corresponding eigenvector can be written $(1, m)$. Find $m$.
answer: m
hints:
  - Write out the first row of $(A - \lambda I)\mathbf v = \mathbf 0$ with $\mathbf v = (1, m)$.
solution: |
  The eigenvector satisfies $(A - \lambda I)\mathbf v = \mathbf 0$, and since the determinant of $A - \lambda I$ is zero, one row of it is enough. The first row, with $\mathbf v = (1, m)$, reads $(a - \lambda)\cdot1 + b\,m = 0$. Solve it for $m$:

  $$m = \frac{\lambda - a}{b} = \frac{ {{lam}} - ({{a}}) }{ {{b}} } = {{m:3}}$$

  The second row, $c + (d - \lambda)m = 0$, has to give the same $m$, and that makes a good check.
```

```problem
id: char-poly
type: expression
level: 1
vars: {a: [-3, 5], b: [-3, 5], c: [-3, 5], d: [-3, 5], l: [-4, 6]}
prompt: |
  Write the characteristic polynomial $\det(A - \lambda I)$ of $A = \begin{bmatrix}a&b\\c&d\end{bmatrix}$ as an expression in `a`, `b`, `c`, `d` and `l` (for $\lambda$).
answer: (a - l) * (d - l) - b * c
answerTex: (a - \lambda)(d - \lambda) - bc
solution: |
  Subtracting $\lambda I$ takes $\lambda$ off the two diagonal entries, so $A - \lambda I = \begin{bmatrix}a - \lambda & b\\ c & d - \lambda\end{bmatrix}$. The determinant of a $2\times2$ matrix is (top-left)(bottom-right) $-$ (top-right)(bottom-left), which here is $(a - \lambda)(d - \lambda) - bc$. Multiplied out, that's $\lambda^2 - (a+d)\lambda + (ad - bc)$.
```

## Diagonalization: a change of axes, then a scaling

Suppose $A$ has two eigenvectors $\mathbf v_1$ and $\mathbf v_2$ that point along different lines (independent, is the word), with eigenvalues $\lambda_1$ and $\lambda_2$. Since every vector in the plane is a combination of those two, knowing what $A$ does to them tells us everything. Let's put that in matrices. Stand the eigenvectors side by side as the columns of a matrix $P$, and put the eigenvalues on the diagonal of a matrix $\Lambda$ (a capital lambda). Then

$$AP = P\Lambda$$

To see it, compare the two a column at a time. The columns of $AP$ are $A$ applied to the columns of $P$, which is how we found the columns of a product in the last lesson, so they're $A\mathbf v_1$ and $A\mathbf v_2$. Multiplying $P$ on the right by a diagonal matrix just scales its columns, so the columns of $P\Lambda$ are $\lambda_1\mathbf v_1$ and $\lambda_2\mathbf v_2$. They're equal column for column, because that's what $A\mathbf v_i = \lambda_i\mathbf v_i$ says, so $AP = P\Lambda$ is just the eigenvector equation for both columns at once. Now we'd like $A$ on its own. Because the eigenvectors point along different lines, $P$ doesn't squash the plane flat, so it has an inverse. Multiply both sides on the right by $P^{-1}$, and since $PP^{-1} = I$, we're left with

$$A = P\Lambda P^{-1}$$

That factorization is called [[diagonalization]].

Read it from right to left, the order in which the three act on a vector. $P^{-1}$ rewrites the vector in terms of the eigenvectors, so many steps of $\mathbf v_1$ and so many of $\mathbf v_2$. $\Lambda$ scales each of those coordinates by its own eigenvalue. And $P$ turns the result back into ordinary $x$ and $y$. So in the eigenvector axes the matrix is nothing but two separate multiplications by numbers.

That pays off in powers. Write $A^n$ as $n$ copies of $P\Lambda P^{-1}$ in a row, $A^n = P\Lambda P^{-1}P\Lambda P^{-1}\cdots = P\Lambda^nP^{-1}$, because every $P^{-1}P$ where two copies meet is the identity and drops out. And $\Lambda^n$ is easy, since a diagonal matrix is raised to a power by raising each eigenvalue to it. A hundred matrix multiplications have become two numbers raised to the hundredth power.

In a small case we can do it by eye. For our $A = \begin{bmatrix}2&1\\1&2\end{bmatrix}$, write $(1, 0) = \tfrac12(1,1) + \tfrac12(1,-1)$, which is the job $P^{-1}$ would do. Each application of $A$ multiplies the first piece by 3 and the second by $1$, so after $n$ of them

$$A^n\begin{bmatrix}1\\0\end{bmatrix} = \tfrac12\,3^n\begin{bmatrix}1\\1\end{bmatrix} + \tfrac12\begin{bmatrix}1\\-1\end{bmatrix}$$

For $n = 5$, $3^5 = 243$ and this is $\tfrac12(243 + 1,\ 243 - 1) = \tfrac12(244, 242) = (122, 121)$. Here's the slow way, multiplying by $A$ five times, to check:

| $n$ | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| $A^n(1, 0)$ | $(2, 1)$ | $(5, 4)$ | $(14, 13)$ | $(41, 40)$ | $(122, 121)$ |

Notice the vector swinging toward the $(1, 1)$ line as the $3^n$ piece takes over.

Not every matrix can be diagonalized. The shear $\begin{bmatrix}1&1\\0&1\end{bmatrix}$ in the interactive figure has both eigenvalues equal to 1 and only one eigenvector direction, the $x$-axis, so there's nothing to make a second column of $P$ from. A matrix with a full set of independent eigenvectors can be diagonalized, and every symmetric matrix has such a set.

```problem
id: matrix-power
level: 2
params:
  p: {int: [2, 4]}
  q: {int: [1, 2]}
  n: {int: [3, 6]}
derived:
  s: p + q
  dd: p - q
  v1: 0.5 * (s ^ n + dd ^ n)
  v2: 0.5 * (s ^ n - dd ^ n)
prompt: |
  Let $A = \begin{bmatrix}{{p}}&{{q}}\\{{q}}&{{p}}\end{bmatrix}$. Its eigenvectors are $(1,1)$ and $(1,-1)$. Compute the **first component** of $A^{ {{n}} }\begin{bmatrix}1\\0\end{bmatrix}$.
answer: v1
hints:
  - Find the eigenvalues belonging to $(1,1)$ and $(1,-1)$ by applying $A$ to each.
  - Write $(1,0)$ as $\tfrac12(1,1) + \tfrac12(1,-1)$ and scale each part by its eigenvalue raised to the $n$th power.
solution: |
  First we need the eigenvalues, and since we're given the eigenvectors, we can just apply $A$ to each. $A(1,1) = ({{p}}+{{q}})(1,1)$, so $\lambda_1 = {{s}}$, and $A(1,-1) = ({{p}}-{{q}})(1,-1)$, so $\lambda_2 = {{dd}}$.

  Now split $(1, 0)$ into the two eigenvector pieces, $\tfrac12(1,1) + \tfrac12(1,-1)$, and let each piece be multiplied by its own eigenvalue ${{n}}$ times:

  $$A^{ {{n}} }\begin{bmatrix}1\\0\end{bmatrix} = \tfrac12\,{{s}}^{ {{n}} }\begin{bmatrix}1\\1\end{bmatrix} + \tfrac12\,{{dd}}^{ {{n}} }\begin{bmatrix}1\\-1\end{bmatrix}$$

  The first component is $\tfrac12({{s}}^{ {{n}} } + {{dd}}^{ {{n}} }) = {{v1}}$, and the second is ${{v2}}$.
```

## Eigenvalues and modes

The use that matters most to an engineer is in dynamics. Take a system whose rates of change are linear in its state,

$$\dot{\mathbf x} = A\mathbf x,$$

a few temperatures, say, or positions and velocities, each changing at a rate that depends on all of them. With one variable, $\dot x = ax$ is solved by $e^{at}$, so let's guess something like it: a fixed shape that grows or shrinks as a whole, $\mathbf x(t) = e^{\lambda t}\mathbf v$, with $\mathbf v$ a constant vector. Then $\dot{\mathbf x} = \lambda e^{\lambda t}\mathbf v$ and $A\mathbf x = e^{\lambda t}A\mathbf v$, and the two agree exactly when $A\mathbf v = \lambda\mathbf v$.

So **every eigenpair gives a solution**. The eigenvector is the *shape* of the motion and $e^{\lambda t}$ says how that shape evolves in time, and the two together are a [[mode]]. If there's a full set of eigenvectors, any starting state can be written as a sum of them, $\mathbf x(0) = c_1\mathbf v_1 + c_2\mathbf v_2$, and because the system is linear, the response is the same sum of modes, each piece following its own:

$$\mathbf x(t) = c_1 e^{\lambda_1 t}\mathbf v_1 + c_2 e^{\lambda_2 t}\mathbf v_2$$

:::example[Two coupled thermal masses]
Two small parts each lose heat to a cold environment and also exchange heat with each other. Their temperature excesses $x_1, x_2$ obey

$$\dot x_1 = -3x_1 + x_2, \qquad \dot x_2 = x_1 - 3x_2 \qquad\text{i.e.}\quad \dot{\mathbf x} = \begin{bmatrix}-3&1\\1&-3\end{bmatrix}\mathbf x\ \ (\text{time in minutes}).$$

If $\mathbf x(0) = (1, 0)$, how does the state evolve?

---

Modes first. The trace is $-6$ and the determinant $9 - 1 = 8$, so $\lambda^2 + 6\lambda + 8 = (\lambda + 2)(\lambda + 4) = 0$ and $\lambda = -2$ or $-4$. The matrix has the same pattern as our symmetric one, so try the same eigenvectors: $(1, 1)$ goes with $-2$ (check: $-3 + 1 = -2$), and $(1, -1)$ with $-4$.

The modes mean something physical. In the $(1, 1)$ mode the parts are at the same temperature, so no heat passes between them and each cools only to the environment, with a time constant of $1/2$ minute. In the $(1, -1)$ mode one is warm and the other cool, so the link between them *adds* to the cooling, and the time constant is $1/4$ minute.

Since $(1, 0) = \tfrac12(1,1) + \tfrac12(1,-1)$, each half follows its own exponential:

$$x_1 = \tfrac12\left(e^{-2t} + e^{-4t}\right), \qquad x_2 = \tfrac12\left(e^{-2t} - e^{-4t}\right)$$

The second part starts at zero, warms as heat flows in from the first, peaks and then cools. The fast mode dies out first, and what's left afterward is the slow $(1, 1)$ mode, both parts cooling together.

:::

In the drawing of those two modes, each pattern of temperatures keeps its shape and only shrinks, and the heat flows show why one shrinks faster.

::figure[The two modes of the coupled thermal masses. In the $(1, 1)$ mode the parts are equally warm and the link carries nothing. In the $(1, -1)$ mode the link and the surroundings both push each part back toward zero, so the pattern decays twice as fast.]{src="figures/eigenvalues-thermal-modes.svg" alt="Two panels, each showing two small parts joined by a conducting link and losing heat to cold surroundings above them. Left, the (1, 1) mode: both parts equally warm, no heat in the link, each cools only to the surroundings. Right, the (1, minus 1) mode: one part warm and one cool, heat flows through the link from the warm part to the cool one while the surroundings also pull each back toward zero, so the pattern dies twice as fast."}

```problem
id: slowest-mode
level: 2
params:
  a: {int: [4, 9]}
  b: {int: [1, 3]}
derived:
  lam_slow: -(a - b)
  lam_fast: -(a + b)
  tau: 1 / (a - b)
prompt: |
  Two coupled thermal masses obey $\dot{\mathbf x} = \begin{bmatrix}-{{a}}&{{b}}\\{{b}}&-{{a}}\end{bmatrix}\mathbf x$, with time in minutes. Find the time constant of the **slowest** mode, in minutes.
answer: tau
unit: min
hints:
  - The eigenvectors are $(1,1)$ and $(1,-1)$. Apply the matrix to each.
solution: |
  The matrix has the same pattern as in the worked example, so the eigenvectors are again $(1, 1)$ and $(1, -1)$, and applying $A$ to each gives its eigenvalue. $A(1,1) = (-{{a}} + {{b}})(1,1)$, so $\lambda = {{lam_slow}}$, and $A(1,-1) = (-{{a}} - {{b}})(1,-1)$, so $\lambda = {{lam_fast}}$.

  Each mode decays as $e^{\lambda t}$, and the smaller $|\lambda|$ is, the slower it goes. So the slow mode is the one whose eigenvalue is closer to zero, $\lambda = {{lam_slow}}$, the in-step $(1, 1)$ mode, and its time constant is

  $$\tau = \frac{1}{|\lambda|} = \frac{1}{ {{a}} - {{b}} } = {{tau:3}}\,\text{min}$$
```

## What the eigenvalues say: decay, growth, oscillation

Each mode goes as $e^{\lambda t}$, the function [the first-order lesson](lesson:first-order-odes) takes apart properly, so how a mode behaves is all in its eigenvalue. A **real, negative** $\lambda$ gives decay, with [[time-constant|time constant]] $\tau = -1/\lambda$, as in the thermal example. A **real, positive** $\lambda$ gives exponential growth, and the system is unstable.

The interesting case is a **complex** $\lambda$. A real matrix has a characteristic polynomial with real coefficients, so complex roots come as a conjugate pair, $\lambda = \sigma \pm j\omega$. By [[eulers-formula|Euler's formula]], $e^{j\theta} = \cos\theta + j\sin\theta$, from [the complex-numbers lesson](lesson:complex-numbers),

$$e^{(\sigma \pm j\omega)t} = e^{\sigma t}(\cos\omega t \pm j\sin\omega t)$$

The two modes of the pair combine into something real, and what you see is an **oscillation** at $\omega$ inside an envelope that grows or decays as $e^{\sigma t}$. The imaginary part sets how fast it swings, and the real part whether the swings die away or build up.

The rotation in the interactive figure is an example. Its trace is $2\cos\theta$ and its determinant $\cos^2\theta + \sin^2\theta = 1$, so

$$\lambda^2 - 2\cos\theta\,\lambda + 1 = 0$$

and the quadratic formula gives $\lambda = \cos\theta \pm \sqrt{\cos^2\theta - 1} = \cos\theta \pm \sqrt{-\sin^2\theta}$, which is $\lambda = \cos\theta \pm j\sin\theta = e^{\pm j\theta}$. For the figure's $60^\circ$ that's $0.5 \pm 0.866j$. Both have size 1, so nothing grows or shrinks, and their angle is the angle of the turn: a pure turning, with no real eigenvector, which is why the arrows never lined up.

:::rule[Stability test]
$\dot{\mathbf x} = A\mathbf x$ returns to zero from any starting state if and only if **every eigenvalue has a negative real part**. For a $2\times2$ matrix this is equivalent to $\operatorname{tr}A < 0$ together with $\det A > 0$; if either condition fails, some mode doesn't die away. The eigenvalue whose real part is closest to zero belongs to the slowest mode, and it determines how long the system takes to settle.
:::

The $2\times2$ form comes from the sum and product, $\lambda_1 + \lambda_2 = \operatorname{tr}A$ and $\lambda_1\lambda_2 = \det A$. If the eigenvalues are real, $\det A > 0$ says they have the same sign and $\operatorname{tr}A < 0$ says that sign is minus. If they're a complex pair $\sigma \pm j\omega$, their product $\sigma^2 + \omega^2$ is positive anyway, and their sum is $2\sigma$, so a negative trace is exactly a negative real part.

You've met one case of this before. A mass on a spring with a damper, with $m = 1$, obeys $\ddot x + c\dot x + kx = 0$. Give the velocity its own name, $v = \dot x$, and the one second-order equation becomes two first-order ones, $\dot x = v$ and $\dot v = -kx - cv$, or $\frac{d}{dt}(x, v) = \begin{bmatrix}0&1\\-k&-c\end{bmatrix}(x, v)$. That matrix has trace $-c$ and determinant $k$, so its characteristic polynomial is $\lambda^2 + c\lambda + k = 0$, the characteristic equation of a [second-order ODE](lesson:second-order-odes), which gets a lesson of its own shortly. Complex roots mean oscillation, and the sign of $c$ decides whether the oscillation dies away.

```problem
id: oscillation-frequency
level: 2
params:
  k: {int: [5, 60]}
  c: {range: [0.5, 4], step: 0.5}
derived:
  c2: c ^ 2
  k4: 4 * k
  w: sqrt(k - c ^ 2 / 4)
  sg: -c / 2
prompt: |
  A unit mass on a spring and damper obeys $\ddot x + c\,\dot x + k\,x = 0$, with $c = {{c}}$ and $k = {{k}}$ in SI units. Written as $\dot{\mathbf x} = A\mathbf x$ with $\mathbf x = (x, \dot x)$, it has $A = \begin{bmatrix}0&1\\-{{k}}&-{{c}}\end{bmatrix}$, whose eigenvalues are complex. At what angular frequency, in rad/s, does the system oscillate?
answer: w
unit: rad/s
hints:
  - The imaginary part of $\lambda$ is the oscillation frequency.
  - $\operatorname{tr}A = -{{c}}$ and $\det A = {{k}}$. Use $\lambda = \tfrac12\left(\operatorname{tr}A \pm \sqrt{(\operatorname{tr}A)^2 - 4\det A}\right)$.
solution: |
  The trace is $-{{c}}$ and the determinant ${{k}}$, so the characteristic equation is $\lambda^2 + c\lambda + k = 0$. Its discriminant is $c^2 - 4k = {{c2}} - {{k4}}$, which is negative, so the roots are a complex pair. Half the trace gives the real part and the square root of what's left gives the imaginary part:

  $$\lambda = {{sg:3}} \pm j\sqrt{ {{k}} - {{c}}^2/4 } = {{sg:3}} \pm {{w:4}}\,j$$

  The imaginary part is the oscillation frequency, $\omega = {{w:4}}\,\text{rad/s}$, and the real part says the amplitude envelope decays as $e^{ {{sg:3}}\,t}$.
```

```problem
id: complex-eigen-meaning
type: self
level: 2
prompts:
  - |
    A linear system $\dot{\mathbf x} = A\mathbf x$ has eigenvalues $-0.5 \pm 3j$. In a few sentences, describe how it responds to a disturbance, and say which number decides how quickly the oscillation decays.
  - |
    Explain, in terms of the modes $e^{\lambda t}\mathbf v$, why a linear system is stable if and only if all its eigenvalues have negative real parts. What does a complex pair do?
rubric:
  - Each eigenvalue gives a mode $e^{\lambda t}$; the response is a sum of modes, so every one must decay
  - A complex pair $\sigma \pm j\omega$ gives oscillation at $\omega$ times an envelope $e^{\sigma t}$
  - The real part $\sigma$ sets the decay, with envelope time constant $1/|\sigma|$, and $\omega$ the rate of oscillation (for $-0.5 \pm 3j$, $2\,\text{s}$ and $3\,\text{rad/s}$)
solution: |
  The solution is a sum of modes $e^{\lambda t}\mathbf v$, one for each eigenvalue, so it dies away only if every mode does. A real $\lambda$ gives $e^{\lambda t}$, which decays when $\lambda < 0$. A complex pair $\sigma \pm j\omega$ gives two modes that combine into a sinusoid at $\omega$ inside an envelope $e^{\sigma t}$, which decays when $\sigma < 0$. Either way the real part decides, and a single mode with a positive real part is enough to make the whole response grow.

  With eigenvalues $-0.5 \pm 3j$, a disturbance sets off a sinusoid at $\omega = 3\,\text{rad/s}$, which is a period of $2\pi/3$, about $2.1\,\text{s}$, inside a decaying envelope $e^{-0.5t}$. How quickly it decays is set by the real part. The envelope's time constant is $1/0.5 = 2\,\text{s}$, so the oscillation stays visible for roughly five time constants, about $10\,\text{s}$, and then it's gone.
```

## Principal axes: eigenvectors of symmetric matrices

One family of matrices gets a section of its own, because rocket engineers meet it all the time. A **symmetric** matrix ($A = A^T$) always has real eigenvalues, and its eigenvectors belonging to different eigenvalues are perpendicular, as $(1, 1)$ and $(1, -1)$ were for our matrix. For a $2\times2$ symmetric matrix, with $b = c$, the first claim takes a line. The discriminant of the characteristic polynomial is $(a + d)^2 - 4(ad - b^2) = a^2 - 2ad + d^2 + 4b^2 = (a - d)^2 + 4b^2$, a sum of squares, which is never negative. For bigger matrices the proof needs more machinery, and I'll ask you to take it on trust. Symmetric matrices turn up naturally: stiffness matrices, whose eigenvectors are a structure's mode shapes when its masses are all equal, and the **inertia matrix** of a rigid body.

For a body spinning about some axis, $\mathbf L = I\boldsymbol\omega$, where $I$ is the inertia matrix. In general $\mathbf L$ is *not* parallel to $\boldsymbol\omega$, and that's why an unbalanced wheel shakes. An eigenvector of $I$ is exactly a direction where they are parallel. So the eigenvectors of $I$ are the [[principal-axes|principal axes]], the axes about which angular momentum and angular velocity are parallel, and its eigenvalues are the [[principal-moments|principal moments of inertia]]. Spacecraft are designed, and their thrusters sized, in terms of these; see [torque, inertia and angular momentum](lesson:rotational-dynamics).

:::example[Principal axes in a plane]
The inertia matrix of a bracket, in its body axes and in $\text{kg·m}^2$, is $I = \begin{bmatrix}8&2\\2&5\end{bmatrix}$; the off-diagonal entries are the products of inertia, with their sign. Find the principal moments and principal axes.

---

The principal moments are the eigenvalues. The trace is $13$ and the determinant $40 - 4 = 36$, so $\lambda^2 - 13\lambda + 36 = 0$ and $\lambda = \tfrac12(13 \pm \sqrt{169 - 144}) = \tfrac12(13 \pm 5)$, which is $9$ or $4\,\text{kg·m}^2$. Notice that 9 is above both diagonal entries and 4 below both: the products of inertia push the principal moments apart.

For $\lambda = 9$, $(I - 9I_d)\mathbf v = \begin{bmatrix}-1&2\\2&-4\end{bmatrix}\mathbf v = \mathbf 0$ (with $I_d$ the identity, so it isn't confused with the inertia matrix). The top row says $v_1 = 2v_2$, so $\mathbf v = (2, 1)$, an axis $\arctan\tfrac12 = 26.6^\circ$ from the $x$-axis. For $\lambda = 4$, $\begin{bmatrix}4&2\\2&1\end{bmatrix}\mathbf v = \mathbf 0$ gives $2v_1 + v_2 = 0$, so $\mathbf v = (1, -2)$.

The two axes are perpendicular, as they have to be, since $(2,1)\cdot(1,-2) = 2 - 2 = 0$. In axes lined up with them, $I$ is diagonal, $\operatorname{diag}(9, 4)$, and the products of inertia vanish.
:::

:::note
A freely tumbling rigid body spins stably about its axis of largest or of smallest principal moment, and unstably about the intermediate one. That's why a tennis racket thrown into the air spinning about its intermediate axis flips over, and why the choice of spin axis for a spacecraft matters. (A real spacecraft isn't perfectly rigid. Sloshing propellant and flexing antennas drain energy from the spin, and then only the axis of largest moment stays stable, as [Euler's equations](lesson:eulers-equations) will show.) The result comes back in the attitude-control lessons.
:::

```problem
id: principal-moment
level: 3
params:
  Ixx: {range: [20, 90], step: 5}
  Iyy: {range: [5, 40], step: 5}
  P: {range: [5, 30], step: 5}
derived:
  mean: (Ixx + Iyy) / 2
  half: (Ixx - Iyy) / 2
  big: mean + sqrt(half ^ 2 + P ^ 2)
  small: mean - sqrt(half ^ 2 + P ^ 2)
require:
  - small > 2
prompt: |
  A component has the inertia matrix $I = \begin{bmatrix}{{Ixx}}&{{P}}\\{{P}}&{{Iyy}}\end{bmatrix}\ \text{kg·m}^2$ in its body axes. What is its **largest principal moment** of inertia?
answer: big
unit: kg·m²
hints:
  - The principal moments are the eigenvalues. Use the trace and the determinant.
solution: |
  The principal moments are the eigenvalues of $I$, so we need its trace and determinant: $\operatorname{tr}I = {{Ixx}} + {{Iyy}}$ and $\det I = {{Ixx}}\cdot{{Iyy}} - {{P}}^2$. Half the trace, which we'll need in a moment, is ${{mean}}$.

  The quadratic formula applied to $\lambda^2 - (\operatorname{tr}I)\lambda + \det I = 0$ gives half the trace, plus or minus the square root of (half the trace squared, minus the determinant). For a symmetric matrix that square root tidies up, because $\left(\tfrac{I_{xx} + I_{yy}}{2}\right)^2 - (I_{xx}I_{yy} - P^2) = \left(\tfrac{I_{xx} - I_{yy}}{2}\right)^2 + P^2$. So

  $$\lambda = \frac{I_{xx} + I_{yy}}{2} \pm \sqrt{\left(\frac{I_{xx} - I_{yy}}{2}\right)^2 + P^2} = {{mean}} \pm \sqrt{ ({{half}})^2 + {{P}}^2 }$$

  The principal moments are ${{big:4}}$ and ${{small:4}}\,\text{kg·m}^2$, and the largest is ${{big:4}}\,\text{kg·m}^2$. The off-diagonal term is what pushes them apart: the larger principal moment is bigger than both diagonal entries, and the smaller is below both.
```

:::recap
- An eigenvector is a direction that $A$ only stretches, $A\mathbf v = \lambda\mathbf v$. The eigenvalues solve $\det(A - \lambda I) = 0$, which for a $2\times2$ matrix is $\lambda^2 - (\operatorname{tr}A)\lambda + \det A = 0$.
- Diagonalization, $A = P\Lambda P^{-1}$, turns matrix powers into powers of numbers: $A^n = P\Lambda^nP^{-1}$.
- For $\dot{\mathbf x} = A\mathbf x$, each eigenpair is a mode $e^{\lambda t}\mathbf v$, and the response is the sum of the modes.
- The real parts of the eigenvalues set decay or growth ($\tau = -1/\operatorname{Re}\lambda$), and the imaginary parts set oscillation. The system is stable when every real part is negative.
- Symmetric matrices, such as the inertia matrix, have real eigenvalues and perpendicular eigenvectors, which for inertia are the principal moments and principal axes.
:::
