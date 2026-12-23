---
id: eigenvalues
title: Eigenvalues and Eigenvectors
summary: The directions that a matrix only stretches, how to find them, and what they tell us about modes, stability and the principal axes of a spinning body.
minutes: 85
prereqs:
  - linear-algebra
  - complex-numbers
  - oscillations
exercises:
  - linear-algebra
  - oscillations
objectives:
  - Find the eigenvalues and eigenvectors of a 2×2 matrix
  - Interpret eigenvectors as the natural modes of a system
  - Use diagonalization to find what a matrix does when it's applied many times
  - Explain what complex eigenvalues mean in terms of rotation and oscillation
practice:
  - what-is-left
  - matrix-power
  - two-boxes
  - filter-cycles
  - ring-down
  - tilted-axis
  - eigenvalue-list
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

For a $2\times2$ matrix that's one equation for one unknown, and you can write it down.

:::think
Take $A = \begin{bmatrix}a&b\\c&d\end{bmatrix}$. What is $A - \lambda I$, and what's its determinant?

```formula
lhs: \det(A - \lambda I)
answer: (a - l) * (d - l) - b * c
vars: [a, b, c, d, l]
symbols: {l: \lambda}
catch:
  - answer: a * d - b * c - l
    say: That takes λ off the determinant. It has to come off the matrix first. Which entries does λ times the identity change?
  - answer: (a - l) * (d - l) - (b - l) * (c - l)
    say: The identity has zeros off the diagonal, so two of the four entries don't change.
  - answer: (a - l) * (d - l) + b * c
    say: Check the sign of the second product in a determinant.
```

---

Subtracting $\lambda I$ takes $\lambda$ off the two diagonal entries and leaves the others alone. The determinant of a $2\times2$ matrix is the product down the diagonal less the product of the other two:

$$\det\begin{bmatrix}a - \lambda & b\\ c & d - \lambda\end{bmatrix} = (a - \lambda)(d - \lambda) - bc$$
:::

Multiply out the brackets, collect the powers of $\lambda$, and set the whole thing to zero. That gives the [[characteristic-polynomial]]:

$$(a - \lambda)(d - \lambda) - bc = \lambda^2 - (a + d)\lambda + (ad - bc) = 0$$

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
  Write the characteristic polynomial $\det(A - \lambda I)$ of $A = \begin{bmatrix}a&b\\c&d\end{bmatrix}$.
answer: (a - l) * (d - l) - b * c
lhs: \det(A - \lambda I)
symbols: {l: \lambda}
catch:
  - answer: a * d - b * c - l
    say: λ has to come off the matrix before you take the determinant. Which entries does it change?
  - answer: (a - l) * (d - l) + b * c
    say: Check the sign of the second product in a determinant.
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

In a small case we can do it by eye. Take our $A = \begin{bmatrix}2&1\\1&2\end{bmatrix}$ and apply it $n$ times to $(1, 0)$. That vector isn't an eigenvector, but it's a sum of two, $(1, 0) = \tfrac12(1,1) + \tfrac12(1,-1)$, and splitting it up like this is the job $P^{-1}$ would do. The eigenvalues are 3 for $(1, 1)$ and 1 for $(1, -1)$.

:::think
What's the first component of $A^n(1, 0)$?

```formula
lhs: \text{first component}
answer: (3^n + 1) / 2
vars: [n]
catch:
  - answer: 3^n
    say: Only half of the vector is the piece that gets multiplied by 3. What happens to the other half?
  - answer: (3^n - 1) / 2
    say: That's the second component. Look at the signs in the two pieces.
  - answer: 3^n / 2
    say: You've left out the other piece. It doesn't grow, but it doesn't go away.
  - answer: 3^n + 1
    say: Each piece came with a half in front.
```

---

Each application of $A$ multiplies the first piece by 3 and the second by 1, so after $n$ of them

$$A^n\begin{bmatrix}1\\0\end{bmatrix} = \tfrac12\,3^n\begin{bmatrix}1\\1\end{bmatrix} + \tfrac12\begin{bmatrix}1\\-1\end{bmatrix}$$

and the first component is $\tfrac12(3^n + 1)$.
:::

For $n = 5$, $3^5 = 243$ and the whole vector is $\tfrac12(243 + 1,\ 243 - 1) = \tfrac12(244, 242) = (122, 121)$. Here's the slow way, multiplying by $A$ five times, to check:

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

```problem
id: filter-cycles
level: 2
params:
  s: {choice: [0.9, 0.92, 0.94, 0.95, 0.96]}
  g: {choice: [0.2, 0.3, 0.4, 0.5]}
  e0: {range: [20, 80], step: 10}
  lim: {choice: [0.5, 1, 2]}
  rate: {choice: [10, 20, 50]}
derived:
  p: (s + g) / 2
  q: (s - g) / 2
  half: e0 / 2
  r: lim / half
  n: ln(r) / ln(s)
  t: n / rate
require: n > 30
prompt: |
  A lander's navigation filter works out its height and its sideways position together. Every time it takes in a new measurement, the errors in the two, $e_1$ and $e_2$, shrink and mix a little:

  $$\begin{bmatrix}e_1\\e_2\end{bmatrix}_{\text{new}} = \begin{bmatrix}{{p}}&{{q}}\\{{q}}&{{p}}\end{bmatrix}\begin{bmatrix}e_1\\e_2\end{bmatrix}$$

  It does this ${{rate}}$ times a second. When the radar locks on, the height is wrong by ${{e0}}\,\text{m}$ and the sideways position is right. How long does it take until the error in height is down to ${{lim}}\,\text{m}$?
answer: t
unit: s
tolerance: 0.04
hints:
  - You could multiply by the matrix again and again, but there's a shorter way. Which pairs of errors only shrink, without mixing?
  - $(1, 1)$ and $(1, -1)$ do. Split the starting error into those two. Which of the two pieces is still there after a while?
solution: |
  The same matrix is applied over and over, so find the directions it only stretches. It has equal entries on the diagonal and equal entries off it, so those are $(1, 1)$ and $(1, -1)$ again, with eigenvalues ${{p}} + {{q}} = {{s}}$ and ${{p}} - {{q}} = {{g}}$.

  The starting error is $({{e0}}, 0)$, which is ${{half}}\,(1, 1) + {{half}}\,(1, -1)$. After $n$ cycles the height is wrong by

  $$e_1 = {{half}} \times {{s}}^n + {{half}} \times {{g}}^n$$

  The second piece dies almost at once, so after ten cycles only the first one matters. Set it equal to ${{lim}}\,\text{m}$ and take logarithms:

  $${{s}}^n = \frac{ {{lim}} }{ {{half}} } \qquad\Longrightarrow\qquad n = \frac{\ln({{lim}}/{{half}})}{\ln {{s}} } \approx {{n:3}}$$

  At ${{rate}}$ cycles a second that takes ${{t:3}}\,\text{s}$. Notice what the errors look like by then. The sideways position, which was right to begin with, is now wrong by as much as the height.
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

```problem
id: what-is-left
level: 1
params:
  a: {int: [2, 6]}
  d: {int: [2, 7]}
  b: {int: [1, 3]}
  c: {int: [1, 3]}
derived:
  tr: a + d
  dt: a * d - b * c
  disc: tr^2 - 4 * dt
  ls: (-tr + sqrt(disc)) / 2
  lf: (-tr - sqrt(disc)) / 2
  m: (ls + a) / b
  chk: c / (ls + d)
  num: ls + a
require: [dt > 0.5, ls < -0.4, ls - lf > 2, m > 0.3, m < 3, abs(m - 1) > 0.08, a != d, a > b, d > c]
prompt: |
  This one is half done, and you finish it.

  A battery and the electronics next to it both lose heat to a cold plate, and they pass heat to each other. The temperatures above the plate, $x_1$ for the battery and $x_2$ for the electronics, obey, with time in hours,

  $$\dot{\mathbf x} = \begin{bmatrix}-{{a}}&{{b}}\\{{c}}&-{{d}}\end{bmatrix}\mathbf x$$

  Everything is switched off while the two are at different temperatures. A few hours later both are still very slightly warmer than the plate. What's the ratio $x_2/x_1$ by then?

  **First,** the eigenvalues. The trace is $-{{tr}}$ and the determinant is ${{dt}}$, so $\lambda^2 + {{tr}}\lambda + {{dt}} = 0$, which gives $\lambda = {{ls}}$ and $\lambda = {{lf}}$ per hour.

  **Second,** the solution is a sum of two modes, $c_1e^{ {{ls:4}}\,t}\,\mathbf v_1 + c_2e^{ {{lf:4}}\,t}\,\mathbf v_2$.

  **Third,** decide which mode is still there after a few hours, and find its shape.
answer: m
tolerance: 0.03
hints:
  - The mode with the more negative eigenvalue dies first. So the ratio you want belongs to $\lambda = {{ls}}$.
  - Put $\mathbf v = (1, m)$ into the first row of $(A - \lambda I)\mathbf v = \mathbf 0$.
solution: |
  Compare the two exponentials. The one with ${{lf:4}}$ dies away faster, so after a few hours only the mode with $\lambda = {{ls}}$ is left, and the temperatures have the ratio of its eigenvector, whatever they were at the start.

  Write that eigenvector as $(1, m)$ and use the first row of $(A - \lambda I)\mathbf v = \mathbf 0$:

  $$(-{{a}} - \lambda) + {{b}}\,m = 0 \qquad\Longrightarrow\qquad m = \frac{ {{a}} + ({{ls}}) }{ {{b}} } \approx {{m:3}}$$

  The second row has to agree: $m = {{c}}/({{d}} + ({{ls}})) \approx {{chk:3}}$. It does. From then on both cool with the same time constant and keep this ratio.
```

```problem
id: two-boxes
level: 3
params:
  m: {range: [8, 20], step: 2}
  k: {range: [200, 600], step: 50}
  s: {range: [100, 400], step: 50}
  fp: {choice: [40, 50, 60]}
derived:
  k2: k + 2 * s
  w1: sqrt(1000 * k / m)
  f1: w1 / (2 * pi)
  w2: sqrt(1000 * k2 / m)
  f2: w2 / (2 * pi)
  ft: 1.2 * fp
  wt: 2 * pi * ft
  kt: m * wt^2 / 1000
  need: (kt - k) / 2
require: [f1 < 0.8 * fp, f2 > 0.84 * fp, f2 < 1.12 * fp, f2 > f1 * 1.15, need > s * 1.1]
prompt: |
  Two identical avionics boxes, each of mass $m$, sit side by side on a panel. Each stands on its own bracket, which acts as a spring of stiffness $k$, and a cross brace of stiffness $s$ ties one box to the other. With $x_1$ and $x_2$ for how far each has moved,

  $$m\ddot x_1 = -kx_1 - s\,(x_1 - x_2), \qquad m\ddot x_2 = -kx_2 - s\,(x_2 - x_1)$$

  or, with both in one vector,

  $$m\ddot{\mathbf x} = -\begin{bmatrix}k+s&-s\\-s&k+s\end{bmatrix}\mathbf x$$
steps:
  - ask: |
      The pair can vibrate in two ways, each at its own frequency. Find the angular frequency of the **faster** one.
    lhs: \omega
    answer: sqrt((k + 2 * s) / m)
    vars: {k: [200, 600], s: [100, 400], m: [5, 20]}
    catch:
      - {answer: sqrt(k / m), say: "That's the other one, where the boxes move together and the brace isn't stretched."}
      - {answer: sqrt((k + s) / m), say: "That would be right if one box were held still. When the boxes move opposite ways, how much is the brace stretched?"}
      - {answer: (k + 2 * s) / m, say: "That's the square of it. Check the units."}
      - {answer: sqrt(k + 2 * s), say: "You have the eigenvalue of the stiffness matrix. The mass comes in too."}
    hints:
      - Try a fixed shape that swings, $\mathbf x = \mathbf v\cos\omega t$. What does the equation turn into?
      - You know the eigenvectors of a matrix with this pattern without calculating anything.
    solution: |
      Try a shape that keeps its proportions and swings, $\mathbf x = \mathbf v\cos\omega t$. Two derivatives bring down $-\omega^2$, and what's left is an eigenvalue problem for the stiffness matrix, call it $K$:

      $$K\mathbf v = m\omega^2\,\mathbf v$$

      The matrix has the pattern of our symmetric one, so the eigenvectors are $(1, 1)$ and $(1, -1)$. For $(1, 1)$ the first row gives $k + s - s = k$: the boxes move together and the brace does nothing. For $(1, -1)$ it gives $k + s + s = k + 2s$. So

      $$\omega_1 = \sqrt{\frac km}, \qquad \omega_2 = \sqrt{\frac{k + 2s}{m}}$$

      and the second is the faster.
  - ask: |
      Each box is ${{m}}\,\text{kg}$, each bracket ${{k}}\,\text{kN/m}$ and the brace ${{s}}\,\text{kN/m}$. What's that faster frequency, in hertz?
    answer: f2
    unit: Hz
    hints:
      - The stiffnesses are in kilonewtons per meter, and $\omega$ is in radians per second.
    solution: |
      $$f_2 = \frac{1}{2\pi}\sqrt{\frac{({{k}} + 2 \times {{s}}) \times 1{,}000}{ {{m}} }} = {{f2:3}}\,\text{Hz}$$

      The slower one, with the boxes in step, is at ${{f1:3}}\,\text{Hz}$.
  - ask: |
      A coolant pump on the same panel runs at ${{fp}}\,\text{Hz}$. The rule is that no natural frequency may come within 20% of it. The brackets can't be changed, but the brace can. What's the smallest stiffness, in kN/m, that would put the faster frequency safely above the pump's?
    answer: need
    unit: kN/m
    tolerance: 0.03
    hints:
      - Twenty percent above ${{fp}}\,\text{Hz}$ is ${{ft}}\,\text{Hz}$.
    solution: |
      The slower mode, at ${{f1:3}}\,\text{Hz}$, is well below the pump, and the brace doesn't affect it. The faster one has to be at ${{ft}}\,\text{Hz}$ or more. Turn its formula around:

      $$k + 2s = m\,(2\pi f)^2 = {{m}} \times (2\pi \times {{ft}})^2 \approx {{kt:4}} \times 10^3\,\text{N/m}$$

      $$s = \frac{ {{kt:4}} - {{k}} }{2} \approx {{need:3}}\,\text{kN/m}$$

      A brace that stiff has a mass of its own, which we've left out. The other way to go is to soften the brace until both frequencies are well below the pump, and then it gets lighter instead of heavier.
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

:::think
Say the damping is light, so the mass rings. At what angular frequency does it swing? Get it from the eigenvalues.

```formula
lhs: \omega
answer: sqrt(k - c^2 / 4)
vars: [k, c]
catch:
  - answer: sqrt(k)
    say: That's the frequency with no damping at all. What does the formula for the roots of a quadratic say when c isn't zero?
  - answer: sqrt(4 * k - c^2)
    say: Nearly. In the formula for the roots, everything is divided by 2.
  - answer: c / 2
    say: That's the size of the real part, and it says how fast the ringing dies away.
```

---

The roots of $\lambda^2 + c\lambda + k = 0$ are

$$\lambda = -\frac c2 \pm \sqrt{\frac{c^2}{4} - k} = -\frac c2 \pm j\sqrt{k - \frac{c^2}{4}}$$

where I've turned the root around because light damping means $c^2/4 < k$. The imaginary part is the frequency, $\omega = \sqrt{k - c^2/4}$. With $c = 0$ it's $\sqrt k$, the $\sqrt{k/m}$ of [oscillations](lesson:oscillations) with $m = 1$, and damping makes it a little slower. The real part, $-c/2$, is the rate at which the swings die away.
:::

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

```problem
id: ring-down
level: 3
cases:
  - {kf: 1, stiff: 0, verdict: "The spring is as good as it ever was. The slower ringing comes from the damper, which is dragging much harder than before, so I'd look for thickened oil or a seal that rubs."}
  - {kf: 1, stiff: 0, verdict: "The spring is as good as it ever was, and the damper has become much stiffer to move. I'd take the damper apart and leave the spring alone."}
  - {kf: 0.8, stiff: 1, verdict: "So it has lost stiffness, and I'd look for a crack before anybody jumps on it again."}
  - {kf: 0.85, stiff: 1, verdict: "So it has lost stiffness, and I'd look for a crack before anybody jumps on it again."}
params:
  m: {range: [300, 600], step: 50}
  f0: {range: [2, 4], step: 0.2}
  z0: {choice: [0.1, 0.12, 0.15]}
  z1: {choice: [0.4, 0.45, 0.5]}
derived:
  wn: 2 * pi * f0
  wnb: wn * sqrt(kf)
  sa: z0 * wn
  sb: if(stiff, sa, z1 * wn)
  fa: round(wn * sqrt(1 - z0^2) / (2 * pi), 2)
  fb: round(sqrt(wnb^2 - sb^2) / (2 * pi), 2)
  ta: round(ln(2) / sa, 3)
  tb: round(ln(2) / sb, 3)
  Sa: ln(2) / ta
  Sb: ln(2) / tb
  Wa: 2 * pi * fa
  Wb: 2 * pi * fb
  Ka: Sa^2 + Wa^2
  Kb: Sb^2 + Wb^2
  loss: 100 * (1 - Kb / Ka)
  ans: stiff * loss
prompt: |
  Each leg of a lander has a spring and a damper in it, and carries ${{m}}\,\text{kg}$. To check a leg you push it down, let go, and record how the lander's corner bobs up and down as it settles. Here is one leg before and after a hard landing test:

  | | Before | After |
  |:--|:--:|:--:|
  | Frequency of the bobbing | ${{fa:.2f}}\,\text{Hz}$ | ${{fb:.2f}}\,\text{Hz}$ |
  | Time for the swings to fall to half, from a curve fitted to the record | ${{ta:.3f}}\,\text{s}$ | ${{tb:.3f}}\,\text{s}$ |

  The technician points at the lower frequency and says the spring must be cracked. By what percentage has the stiffness of the spring gone down? (If you find it hasn't changed, answer 0. The leg obeys $m\ddot x + c\dot x + kx = 0$.)
answer: ans
unit: "%"
abs: 2.5
hints:
  - A bob that swings and dies away is a pair of eigenvalues $\sigma \pm j\omega$. Each row of the table gives you one of the two numbers.
  - The product of the two eigenvalues is the determinant. What's the determinant of this system in terms of $k$ and $m$?
solution: |
  The lower frequency could have two causes. A softer spring swings more slowly, but so does the same spring with a stronger damper. The frequency can't tell them apart, so we need the second row of the table as well.

  Divide the equation by $m$, and the matrix has trace $-c/m$ and determinant $k/m$. The eigenvalues are $\sigma \pm j\omega$, and their product is the determinant:

  $$\frac km = \sigma^2 + \omega^2$$

  The record gives both. The envelope $e^{\sigma t}$ falls to half in a time $\ln 2/|\sigma|$, and $\omega = 2\pi f$.

  Before: $|\sigma| = \ln 2/{{ta:.3f}} = {{Sa:4}}\,\text{s}^{-1}$ and $\omega = {{Wa:4}}\,\text{rad/s}$, so $k/m \approx {{Ka:4}}\,\text{s}^{-2}$.

  After: $|\sigma| = \ln 2/{{tb:.3f}} = {{Sb:4}}\,\text{s}^{-1}$ and $\omega = {{Wb:4}}\,\text{rad/s}$, so $k/m \approx {{Kb:4}}\,\text{s}^{-2}$.

  The mass hasn't changed, so the stiffness is down by ${{ans:.0f}}\,\%$. {{verdict}}
```

```problem
id: eigenvalue-list
type: self
level: 2
prompt: |
  The program that analyzes a launch vehicle's upper stage prints the eigenvalues of $\dot{\mathbf x} = A\mathbf x$ for the stage under its autopilot, in $1/\text{s}$:

  | Eigenvalues |
  |:--:|
  | $-12$ |
  | $-3 \pm 4j$ |
  | $-0.05 \pm 2j$ |
  | $+0.004$ |

  A colleague says: "There's one positive one, but it's tiny. The one to worry about is $-12$, because it's by far the largest."

  The engine burns for 150 s, and after that the stage coasts for an hour with the same autopilot running. Write what you'd tell your colleague. For each of the four, say what a disturbance would look like in the flight data, and then say what has to be fixed.
rubric:
  - The $-12$ is the most harmless of all, because it's gone in a fraction of a second
  - The $+0.004$ grows, by a factor of about 1.8 over the burn but without any useful limit over an hour (about $e^{14}$), so it has to be fixed for the coast
  - The $-0.05 \pm 2j$ is stable but rings for a long time, with a period of about 3 s and a time constant of 20 s
  - The real part decides whether a mode dies away, and how fast, and the size of the eigenvalue doesn't
solution: |
  Each eigenvalue is a mode that goes as $e^{\lambda t}$, so take them one at a time.

  The $-12$ has a time constant of $1/12$ of a second. Whatever sets it off, it's gone before anyone sees it, and it's the last one I'd worry about. The pair $-3 \pm 4j$ dies with a time constant of a third of a second while it would take $2\pi/4 \approx 1.6$ seconds to swing once, so it shows up as one quick lurch and no more.

  The pair $-0.05 \pm 2j$ is stable, but only just. It swings once every $2\pi/2 \approx 3.1$ seconds and its envelope has a time constant of 20 seconds, so every bump leaves the stage rocking for about a minute. If something shakes the stage near that frequency, sloshing propellant for example, it'll build up. I'd want more damping there.

  The $+0.004$ grows. Over the 150 s of the burn a disturbance is multiplied by $e^{0.6} \approx 1.8$, and you could live with that. Over an hour it would be $e^{0.004 \times 3{,}600} = e^{14.4}$, which is about two million, and long before that the stage has turned around. So this is the one that has to be fixed before the coast. Small only means slow, and here there's an hour for it.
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

```problem
id: tilted-axis
level: 3
params:
  Ix: {range: [120, 200], step: 10}
  gap: {range: [20, 60], step: 5}
  P: {range: [0.4, 3.2], step: 0.2}
  lim: {choice: [1, 1.5, 2]}
derived:
  Iy: Ix - gap
  two: 2 * P / gap
  th: deg(atan(two)) / 2
  mean: (Ix + Iy) / 2
  rad2: (gap / 2)^2 + P^2
  lam: mean + sqrt(rad2)
  lamd: lam - Ix
  slope: lamd / P
  over: th - lim
require: [abs(over) > 0.3, th < 5]
prompt: |
  A satellite will be spun up about its $x$-axis, the axis its antenna is lined up with, and then left to spin freely. A machine that measures the mass properties gives, for the plane of $x$ and $y$,

  $$I = \begin{bmatrix}{{Ix}}&{{P}}\\{{P}}&{{Iy}}\end{bmatrix}\ \text{kg·m}^2$$

  Everything about the third axis is as it should be. Left to itself, a body spins steadily only about a principal axis, so if that axis is tilted from $x$ the antenna will sweep around a cone. The antenna can stand a tilt of ${{lim}}^\circ$ and no more.

  By how many degrees is this satellite over the limit? Make it negative if it's inside. If it's over, somebody will have to bolt on balance weights.
answer: over
unit: °
abs: 0.12
hints:
  - Which direction does this matrix only stretch? You want the one that's close to $x$.
  - With the larger eigenvalue in hand, an eigenvector $(1, m)$ points at an angle $\arctan m$ from the $x$-axis. Keep enough figures, because $\lambda$ is very close to ${{Ix}}$.
solution: |
  The principal axes are the eigenvectors of $I$, and the one near $x$ belongs to the larger eigenvalue. Half the trace is ${{mean}}$, so

  $$\lambda = {{mean}} + \sqrt{\left(\frac{ {{Ix}} - {{Iy}} }{2}\right)^2 + {{P}}^2} \approx {{lam:.3f}}\,\text{kg·m}^2$$

  which is only ${{lamd:3}}$ more than the ${{Ix}}$ in the corner of the matrix. Put $(1, m)$ into the first row of $(I - \lambda I_d)\mathbf v = \mathbf 0$ and

  $$m = \frac{\lambda - {{Ix}} }{ {{P}} } = \frac{ {{lamd:3}} }{ {{P}} } \approx {{slope:2}}$$

  which is an angle of about ${{th:.2f}}^\circ$. Against a limit of ${{lim}}^\circ$ that's ${{over:.2f}}^\circ$ over, or inside if it's negative.

  When the tilt is small there's a quicker way. The second row says ${{P}} + ({{Iy}} - \lambda)\,m = 0$, and $\lambda$ is very nearly ${{Ix}}$, so the tilt in radians is about ${{P}}/({{Ix}} - {{Iy}})$, the product of inertia over the difference of the moments. A satellite that's nearly as easy to spin about one axis as the other gets a large tilt from a very small imbalance.
```
