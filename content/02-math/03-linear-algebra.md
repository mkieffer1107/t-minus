---
id: linear-algebra
title: Matrices and Linear Systems
summary: A matrix as a way of moving the whole plane, and what that picture gives us for multiplying matrices, solving linear systems, determinants, inverses and rotations.
minutes: 90
prereqs:
  - vectors-kinematics
  - rotational-dynamics
exercises:
  - rotational-dynamics
objectives:
  - Multiply matrices and read the product as one transformation followed by another
  - Solve a small linear system and recognize when it has no unique solution
  - Compute 2×2 and 3×3 determinants and say what they measure
  - Build a 2-D rotation matrix and use it to turn a vector from body axes to world axes
practice:
  - cross-talk
  - thruster-allocation
  - blind-spot
  - two-engines
  - rescue-the-log
  - how-far-to-cant
  - tiny-determinant
terms:
  - matrix
  - linear-system
  - determinant
  - matrix-inverse
  - rotation-matrix
  - linear-transformation
  - identity-matrix
notes: "Geometric first (columns are where basis vectors land). Widget: 2x2 matrix transforming a grid/shape
  with determinant = area scale. Rocket example: rotating a thrust vector from body to inertial axes. Numeric
  problems with small integer matrices."
---

A rocket's engine pushes along the rocket's own axis. That's the only direction the engine knows about. The flight computer, though, needs to know where that push points in the world: how much of it is holding the vehicle up and how much is carrying it sideways, downrange. And the answer keeps changing. The vehicle pitches over by $20^\circ$, the engine gimbals by $5^\circ$, the vehicle rolls, and after every one of those the same question comes back. We have an arrow described by its components along one set of axes, and we want the same arrow described along another set, turned relative to the first.

The operation that does this is a matrix multiplication, and it won't be the last one in this book. Engineers reach for a matrix whenever several quantities act on one another at once: coordinate frames, networks of forces, coupled vibrations, the dynamics of a whole vehicle. I'm going to treat a matrix as a *transformation that moves the whole plane* rather than as a box of numbers with rules for combining them, because once you have that picture, determinants and inverses fall out with very little work, and so do the eigenvalues of the [next lesson](lesson:eigenvalues).

## A matrix as a transformation

Here is the rule for a $2\times2$ matrix acting on a vector, written two ways:

$$\begin{bmatrix} a & b \\ c & d \end{bmatrix}\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} ax + by \\ cx + dy \end{bmatrix} = x\begin{bmatrix} a \\ c \end{bmatrix} + y\begin{bmatrix} b \\ d \end{bmatrix}$$

The middle form is how you'd compute it, a row at a time. The last form is the one I'd like you to keep in your head. It says the answer is $x$ times the first column plus $y$ times the second.

Why is that the useful way to look at it? Put in the unit vector $\hat{\mathbf x} = (1, 0)$, so $x = 1$ and $y = 0$, and out comes the first column, $(a, c)$. Put in $\hat{\mathbf y} = (0, 1)$ and out comes the second, $(b, d)$. So the columns of a [[matrix]] are simply the places where the two unit vectors end up. And that's enough to know where everything else goes, because any vector $(x, y)$ is $x$ steps of $\hat{\mathbf x}$ plus $y$ steps of $\hat{\mathbf y}$, and it lands at $x$ steps of the first column plus $y$ steps of the second. Tell me where the two unit vectors go and I can tell you where every point in the plane goes.

A map that behaves this way is called a [[linear-transformation]]. It leaves the origin where it was, it keeps straight lines straight, and it respects combinations of vectors:

$$A(\alpha\mathbf u + \beta\mathbf v) = \alpha A\mathbf u + \beta A\mathbf v$$

That last property is the reason two columns are enough: knowing what $A$ does to the pieces tells you what it does to the sum. Every linear transformation of the plane is given by a $2\times2$ matrix, and every $2\times2$ matrix gives one. It's the same sense of "linear" as in [linearization](lesson:approximations), too. Look closely enough at any smooth map near a point and it behaves like a matrix, which is a large part of why matrices turn up all over engineering.

::widget{name="matrix-transform-grid"}

Play with the figure before you go on. Press **Rotate 30°**, **Stretch**, **Shear** and **Flip** one at a time, and each time keep your eye on the two arrows. The whole grid goes wherever they take it, because the matrix is nothing but those two arrows written down side by side as its columns.

Now suppose we do one transformation and then another: first $B$, then $A$. A vector $\mathbf v$ goes to $B\mathbf v$, and then $A$ takes that to $A(B\mathbf v)$. The single matrix that does both at once is written $AB$, and the thing to get used to is that it reads right to left. In $AB\mathbf v$ the matrix next to the vector acts first. Applying one transformation after another is what matrix multiplication *is*.

What are the columns of $AB$? Its first column is wherever $\hat{\mathbf x}$ ends up. $B$ sends $\hat{\mathbf x}$ to the first column of $B$, and then $A$ moves that on. So the columns of $AB$ are $A$ applied to the columns of $B$. If you work that out entry by entry you get the rule you probably memorized long ago, without the reason behind it: the $(i, j)$ entry of $AB$ is row $i$ of $A$ dotted with column $j$ of $B$. For two $2\times2$ matrices it comes to

$$\begin{bmatrix}a&b\\c&d\end{bmatrix}\begin{bmatrix}e&f\\g&h\end{bmatrix} = \begin{bmatrix}ae + bg & af + bh\\ ce + dg & cf + dh\end{bmatrix}$$

:::think
Let $R$ turn the plane by $90^\circ$ counterclockwise, $R = \begin{bmatrix}0&-1\\1&0\end{bmatrix}$, and let $S = \begin{bmatrix}2&0\\0&1\end{bmatrix}$ double the $x$-coordinate. Send $\hat{\mathbf x} = (1, 0)$ through "rotate, then stretch", and then through "stretch, then rotate". Does it end up in the same place?

---

Rotate first: $R\hat{\mathbf x} = (0, 1)$, which points straight up. Then stretch: $S$ doubles the $x$-coordinate, and this vector has none, so $S(0, 1) = (0, 1)$. Since $R$ acted first, the matrix for this order is $SR$.

Stretch first: $S\hat{\mathbf x} = (2, 0)$. Then rotate: $R(2, 0) = (0, 2)$. The matrix for this order is $RS$.

So the same vector ends up at $(0, 1)$ one way and $(0, 2)$ the other, and the matrices differ as well: $SR = \begin{bmatrix}0&-2\\1&0\end{bmatrix}$ but $RS = \begin{bmatrix}0&-1\\2&0\end{bmatrix}$. **Matrix multiplication is not commutative**, and the reason is that the order in which you do things matters. You'll meet this with spacecraft attitude: a spacecraft pitched and then yawed ends up pointing somewhere different from one yawed and then pitched.
:::

One matrix does nothing at all. It leaves both unit vectors where they are, so its columns are $(1, 0)$ and $(0, 1)$, and it's called the [[identity-matrix|identity matrix]], $I = \begin{bmatrix}1&0\\0&1\end{bmatrix}$. Doing nothing before or after $A$ is the same as just doing $A$, so $AI = IA = A$, and $I$ plays the part in matrix algebra that the number 1 plays in ordinary arithmetic.

```problem
id: product-entry
level: 2
params:
  a: {int: [-3, 5]}
  b: {int: [-3, 5]}
  c: {int: [-3, 5]}
  d: {int: [-3, 5]}
  e: {int: [-3, 5]}
  f: {int: [-3, 5]}
  g: {int: [-3, 5]}
  h: {int: [-3, 5]}
derived:
  top_right: a * f + b * h
  bottom_left: c * e + d * g
prompt: |
  Let $A = \begin{bmatrix}{{a}}&{{b}}\\{{c}}&{{d}}\end{bmatrix}$ and $B = \begin{bmatrix}{{e}}&{{f}}\\{{g}}&{{h}}\end{bmatrix}$. What is the **top-right** entry of the product $AB$?
answer: top_right
abs: 0.5
hints:
  - The top-right entry sits in row 1 and column 2, so it's row 1 of $A$ dotted with column 2 of $B$.
solution: |
  The top-right entry is in row 1, column 2, so we need row 1 of $A$, which is $({{a}}, {{b}})$, dotted with column 2 of $B$, which is $({{f}}, {{h}})$. Multiply the matching entries and add:

  $$(AB)_{12} = ({{a}})\cdot({{f}}) + ({{b}})\cdot({{h}}) = {{top_right}}$$

  For comparison, the bottom-left entry, row 2 of $A$ with column 1 of $B$, is ${{bottom_left}}$. There's no reason for the two to be related.
```

## Rotations: from body axes to world axes

When the plane is turned counterclockwise through an angle $\theta$, where do the unit vectors go? We've just seen that the columns of a matrix are where the unit vectors land, so answering that question writes the matrix down for us.

Take $\hat{\mathbf x}$ first. It has length 1, and after the turn it makes the angle $\theta$ with the horizontal. That's the definition of cosine and sine: it arrives at $(\cos\theta, \sin\theta)$. Now $\hat{\mathbf y}$. It started a quarter turn ahead of $\hat{\mathbf x}$, and turning both by the same amount keeps it a quarter turn ahead.

:::think
Sketch the two arrows before and after the turn. What's the horizontal component of $\hat{\mathbf y}$ once it has been turned?

```formula
lhs: \text{horizontal part}
answer: -sin(theta)
vars: [theta]
symbols: {theta: \theta}
catch:
  - answer: sin(theta)
    say: The size is right. When the first arrow swings up, which way does the second one swing?
  - answer: cos(theta)
    say: That's the vertical part. Check it at an angle of zero, where this arrow points straight up.
```

---

It now points at the angle $\theta + 90^\circ$, so it arrives at

$$\big(\cos(\theta + 90^\circ),\ \sin(\theta + 90^\circ)\big) = (-\sin\theta,\ \cos\theta)$$

Shifting an angle by a quarter turn trades the cosine for minus the sine, and the sine for the cosine. On your sketch, as $\hat{\mathbf x}$ swings up, $\hat{\mathbf y}$ swings to the left, which is where the minus sign comes from.
:::

Those two landing points are the two columns:

::figure[Where a rotation sends the unit vectors. The turned $\hat{\mathbf x}$ has components $\cos\theta$ and $\sin\theta$. The turned $\hat{\mathbf y}$, a quarter turn ahead of it, has $-\sin\theta$ and $\cos\theta$. Written side by side as columns, these four numbers are the rotation matrix.]{src="figures/linear-algebra-rotation.svg" alt="The unit vectors x-hat and y-hat, drawn dashed, and the same two vectors turned counterclockwise through an angle theta. The turned x-hat has components cosine theta across and sine theta up; the turned y-hat has components minus sine theta across and cosine theta up. These two pairs are the columns of the rotation matrix."}

:::key[The 2-D rotation matrix]
$$R(\theta) = \begin{bmatrix}\cos\theta & -\sin\theta \\ \sin\theta & \cos\theta\end{bmatrix}$$

Its columns are perpendicular unit vectors, so it preserves lengths and angles, and a rotation is undone by rotating back: $R(\theta)^{-1} = R(-\theta) = R(\theta)^T$. Successive rotations add their angles, $R(\alpha)R(\beta) = R(\alpha + \beta)$; this property of the [[rotation-matrix]] is the angle-addition formulas written in matrix form.
:::

Two claims in that box deserve a check, and both are short.

The first is that the transpose undoes the rotation. The transpose $R^T$ has the columns of $R$ laid down as its rows, so each entry of $R^TR$ is one column of $R$ dotted with another (the dot product of $\mathbf p = (p_1, p_2)$ and $\mathbf q = (q_1, q_2)$ being $p_1q_1 + p_2q_2$, which is zero when they're perpendicular). On the diagonal each column is dotted with itself, and that gives $\cos^2\theta + \sin^2\theta = 1$. Off the diagonal the two different columns are dotted together, giving $\cos\theta\,(-\sin\theta) + \sin\theta\cos\theta = 0$. Ones on the diagonal and zeros off it is the identity, so $R^TR = I$, and the transpose is the inverse. That's handy, because transposing a matrix costs nothing at all.

The second is that rotations add. Multiply $R(\alpha)$ by $R(\beta)$ with the rule from the last section, and the top-left entry is $\cos\alpha\cos\beta - \sin\alpha\sin\beta$ while the bottom-left is $\sin\alpha\cos\beta + \cos\alpha\sin\beta$. Those are the two angle-addition formulas we got from Euler's formula in [the complex-numbers lesson](lesson:complex-numbers),

$$\cos(\alpha+\beta) = \cos\alpha\cos\beta - \sin\alpha\sin\beta \qquad \sin(\alpha+\beta) = \sin\alpha\cos\beta + \cos\alpha\sin\beta$$

so the first column of the product is $(\cos(\alpha+\beta), \sin(\alpha+\beta))$, and the second column works out the same way. Turning by $\beta$ and then by $\alpha$ is turning by $\alpha + \beta$, as it has to be.

Now we can answer the question we started with. Attach a pair of axes to the vehicle, with $x_b$ along the body axis toward the nose and $y_b$ at right angles to it, and say the body axis points at an angle $\theta$ above the horizontal. The body frame is just the world frame turned through $\theta$, so a vector whose components in body axes are $\mathbf v_b$ has world components

$$\mathbf v_w = R(\theta)\,\mathbf v_b$$

An engine gimbaled at an angle $\delta$ from the body axis pushes along a direction $\delta$ away from $x_b$, so in body axes its thrust is $F(\cos\delta, \sin\delta)$.

:::think
Turn that into world axes. How much of the thrust is holding the vehicle up? Get it down to one trigonometric function.

```formula
lhs: F_{\text{up}}
answer: F * sin(theta + delta)
vars: [F, theta, delta]
symbols: {theta: \theta, delta: \delta}
catch:
  - answer: F * cos(theta + delta)
    say: That's the part along the ground. Which row of the matrix gives the vertical?
  - answer: F * sin(theta) * cos(delta)
    say: That's the first of two products. The sideways part of the thrust has a vertical component as well.
  - answer: F * sin(theta - delta)
    say: One sign has gone wrong. The vertical comes from the second row of R, and both of its entries are positive here.
```

---

The matrix does the bookkeeping, row times vector, and then each row closes up into a single cosine or sine of $\theta + \delta$, as it did when we multiplied two rotations:

$$\mathbf F_w = R(\theta)\,F\begin{bmatrix}\cos\delta \\ \sin\delta\end{bmatrix} = F\begin{bmatrix}\cos\theta\cos\delta - \sin\theta\sin\delta \\ \sin\theta\cos\delta + \cos\theta\sin\delta\end{bmatrix} = F\begin{bmatrix}\cos(\theta + \delta) \\ \sin(\theta + \delta)\end{bmatrix}$$

The lower entry is the vertical part, $F\sin(\theta + \delta)$.
:::

The angles add, which is what you'd expect: the thrust points $\delta$ beyond a body axis that already points $\theta$ above the horizon. Try it with $F = 30\,\text{kN}$, $\theta = 70^\circ$ and $\delta = 5^\circ$. The thrust points $75^\circ$ above the horizon, so its vertical part is $30\sin75^\circ = 29.0\,\text{kN}$ and its horizontal part $30\cos75^\circ = 7.8\,\text{kN}$.

Flight software does exactly this, in three dimensions, with $3\times3$ rotation matrices (or with quaternions). And it's easy to get wrong. Using the transpose where you meant the matrix, or the other way around, turns from world to body when you wanted body to world, and that's a well-known way of steering a vehicle in the wrong direction. The [reference frames](lesson:reference-frames) lesson goes through this carefully.

```problem
id: rotate-vector
level: 1
quick: true
params:
  th: {range: [10, 80], step: 5}
  x: {int: [3, 10]}
  y: {int: [1, 6]}
derived:
  rx: x * cosd(th) - y * sind(th)
  ry: x * sind(th) + y * cosd(th)
require:
  - abs(rx) > 0.5
prompts:
  - |
    Rotate the vector $(x, y) = ({{x}}, {{y}})$ counterclockwise by ${{th}}^\circ$ using the rotation matrix. What is its new $x$-component?
  - |
    The vector $({{x}}, {{y}})$ is turned ${{th}}^\circ$ counterclockwise about the origin. What is its new horizontal component?
answer: rx
hints:
  - The new $x$-component comes from the first row of $R(\theta)$, which is $(\cos\theta, -\sin\theta)$.
solution: |
  Write the rotation out with the matrix:

  $$\begin{bmatrix}x'\\y'\end{bmatrix} = \begin{bmatrix}\cos {{th}}^\circ & -\sin {{th}}^\circ\\ \sin {{th}}^\circ & \cos {{th}}^\circ\end{bmatrix}\begin{bmatrix}{{x}}\\{{y}}\end{bmatrix}$$

  The new $x$-component is the first row dotted with the vector:

  $$x' = {{x}} \times \cos {{th}}^\circ - {{y}} \times \sin {{th}}^\circ = {{rx:4}}$$

  The second row gives the other component, $y' = {{ry:4}}$. A good check is that the length hasn't changed, since a rotation only turns things: $\sqrt{ ({{rx:4}})^2 + ({{ry:4}})^2 } \approx \sqrt{ {{x}}^2 + {{y}}^2 }$.
```

```problem
id: gimballed-thrust
level: 2
params:
  F: {range: [15, 30], step: 1}
  th: {range: [40, 85], step: 5}
  dl: {range: [2, 8], step: 1}
derived:
  fy: F * sind(th + dl)
  fx: F * cosd(th + dl)
prompt: |
  A rocket engine produces ${{F}}\,\text{kN}$ of thrust. The body axis points ${{th}}^\circ$ above the horizontal, and the engine is gimbaled so that its thrust points a further ${{dl}}^\circ$ above that axis. How large is the **vertical** component of the thrust in world axes?
answer: fy
unit: kN
hints:
  - In body axes the thrust is $F(\cos\delta, \sin\delta)$. Turn it into world axes with $R(\theta)$.
solution: |
  In body axes the thrust is $F(\cos\delta, \sin\delta)$. Rotating it by $\theta$ into world axes, and using the angle-addition formulas,

  $$\mathbf F_w = R(\theta)\begin{bmatrix}F\cos\delta\\F\sin\delta\end{bmatrix} = F\begin{bmatrix}\cos(\theta+\delta)\\\sin(\theta+\delta)\end{bmatrix}$$

  so the thrust simply points at $\theta + \delta$ above the horizontal, and its vertical part is $F_y = {{F}}\sin({{th}}^\circ + {{dl}}^\circ) = {{fy:4}}\,\text{kN}$. The horizontal part is $F_x = {{fx:4}}\,\text{kN}$.
```

```problem
id: rescue-the-log
level: 3
params:
  th: {range: [20, 60], step: 5}
  V: {range: [80, 200], step: 10}
  a: {choice: [-8, -6, 6, 8]}
derived:
  lx: round(V * cosd(a - th), 1)
  ly: round(V * sind(a - th), 1)
  bx: lx * cosd(th) - ly * sind(th)
  by: lx * sind(th) + ly * cosd(th)
  t2: 2 * th
  tx: lx * cosd(t2) - ly * sind(t2)
  ty: lx * sind(t2) + ly * cosd(t2)
  flip: -ly
prompt: |
  A rocket measures its velocity in body axes, $x_b$ toward the nose and $y_b$ a quarter turn counterclockwise from it. The flight computer turns that into world axes, $x$ along the ground and $y$ up, using the pitch angle $\theta$ of the nose above the horizontal.

  After the flight somebody notices that the log has the rocket going down while the cameras show it going up. The program had multiplied by $R(\theta)^T$ where it should have multiplied by $R(\theta)$. The body-axis measurements weren't kept. For one moment the log has a pitch of ${{th}}^\circ$, which is correct, and a world velocity of $({{lx}}, {{ly}})\,\text{m/s}$, which isn't.

  What was the rocket's real vertical speed at that moment?
answer: ty
unit: m/s
hints:
  - Can you get back the body-axis velocity the program started from? What undoes a multiplication by $R(\theta)^T$?
  - Then do what the program should have done.
solution: |
  Nothing has been lost, because a rotation can always be undone. The program computed $\mathbf v_{\text{log}} = R(\theta)^T\,\mathbf v_b$, and the transpose is the inverse, so multiplying the log by $R(\theta)$ gives back the measurement:

  $$\mathbf v_b = R(\theta)\,\mathbf v_{\text{log}}$$

  For ${{th}}^\circ$ that's $({{bx:4}}, {{by:4}})\,\text{m/s}$, nearly all of it along the nose, as it should be for a rocket. Now do it right:

  $$\mathbf v_w = R(\theta)\,\mathbf v_b = R(\theta)R(\theta)\,\mathbf v_{\text{log}} = R(2\theta)\,\mathbf v_{\text{log}}$$

  Two turns by $\theta$ are one turn by $2\theta = {{t2}}^\circ$. The vertical speed is the second row of that matrix dotted with the log:

  $$v_y = {{lx}}\,\sin {{t2}}^\circ + ({{ly}})\cos {{t2}}^\circ \approx {{ty:4}}\,\text{m/s}$$

  So every line of the log can be put right the same way. Just changing the sign of the logged vertical speed would have given ${{flip}}\,\text{m/s}$, which is wrong, because the rocket wasn't flying exactly nose first.
```

## Determinants: the scaling of area

Go back to the grid figure in the first section and look at the shaded parallelogram. It started out as the unit square, the one with sides $\hat{\mathbf x}$ and $\hat{\mathbf y}$, and the matrix has carried it to the parallelogram whose sides are the two columns. Its area tells us what the matrix does to *every* area. Each little square of the grid is carried to a copy of that same parallelogram, so every square, and every shape you could build out of small squares, has its area multiplied by the same factor. That factor is the [[determinant]], and we can work it out with nothing more than the areas of rectangles and triangles.

The easy case first. If $b = c = 0$ the matrix is diagonal: $\hat{\mathbf x}$ goes to $(a, 0)$ and $\hat{\mathbf y}$ goes to $(0, d)$. The unit square becomes an $a$ by $d$ rectangle, and its area is $ad$.

Now let the columns lean. In general they're $(a, c)$ and $(b, d)$, and the parallelogram between them is slanted, so its area is awkward to get at directly. The way around it, in the drawing below, is to put the parallelogram in a box. The rectangle that just encloses it has width $a + b$ and height $c + d$. The space between the rectangle and the parallelogram is made of pieces we can measure: two right triangles with legs $a$ and $c$, of area $\tfrac12 ac$ each, two with legs $b$ and $d$, of area $\tfrac12 bd$ each, and two small $b$ by $c$ rectangles in the corners, of area $bc$ each. Take them all away from the big rectangle, and multiply out the first product to see what cancels:

$$(a+b)(c+d) - ac - bd - 2bc = (ac + ad + bc + bd) - ac - bd - 2bc = ad - bc$$

::figure[Measuring the parallelogram spanned by the columns $(a, c)$ and $(b, d)$. The enclosing rectangle, minus the four triangles and the two small rectangles, leaves the area $ad - bc$. Drawn for $a = 3$, $b = 1$, $c = 1$, $d = 2$, where the area is 5.]{src="figures/linear-algebra-determinant.svg" alt="A parallelogram spanned by the column arrows (a, c) and (b, d), drawn inside the rectangle that just encloses it, of width a plus b and height c plus d. The space between them is filled by two triangles of area one half a c, two triangles of area one half b d, and two rectangles of area b c. Subtracting these pieces from the rectangle leaves the parallelogram's area, a d minus b c."}

You can check it on the drawing's own numbers. The box is $4$ by $3$, an area of $12$. The two $ac$ triangles take away $3$, the two $bd$ triangles $2$, and the two corner rectangles another $2$, which leaves $5$. And $ad - bc = 3\cdot2 - 1\cdot1 = 5$.

:::key[The determinant of a 2×2 matrix]
$$\det\begin{bmatrix}a&b\\c&d\end{bmatrix} = ad - bc$$

The factor by which the matrix multiplies areas, with a sign that records whether the plane has been turned over.
:::

The two terms have a meaning each. The $ad$ is the rectangle of the diagonal case, and the $bc$ is what the slant of the two columns takes away from it. Lean the columns toward each other until they're parallel and the two terms become equal, and the area vanishes. I should own up to one thing: the drawing assumes positive entries, with the first column lying below the second. For other arrangements the same bookkeeping gives the same formula up to a sign, and the sign turns out to mean something.

Areas are multiplied by $|\det A|$, and the sign records orientation. A negative determinant means the plane has been turned over, like a mirror image. Press **Flip** in the grid figure: it sends $\hat{\mathbf x}$ to $(-1, 0)$ and leaves $\hat{\mathbf y}$ alone, so $\det = (-1)(1) - 0 = -1$. Areas are unchanged and the plane is reversed. A rotation has $\det = \cos^2\theta + \sin^2\theta = 1$, which it must, since it moves things around without changing their size. And a determinant of zero means the two column arrows lie along the same line, so the whole plane is squashed flat onto that line. (**Squash** does this: its columns are $(1, 0.5)$ and $(2, 1)$, one twice the other, and $1\cdot1 - 2\cdot0.5 = 0$.) Once that happens, information has been lost. Many different points have landed on the same spot, and no transformation can sort them out again.

For a $3\times3$ matrix the determinant is the signed *volume* of the box spanned by the three columns. To compute it we expand along the top row. Each entry of that row is multiplied by the $2\times2$ determinant of what's left when its own row and column are struck out, and the three terms are taken with alternating signs, plus, minus, plus:

$$\det\begin{bmatrix}a&b&c\\d&e&f\\g&h&i\end{bmatrix} = a(ei - fh) - b(di - fg) + c(dh - eg)$$

I'm not going to derive this one. Doing it properly needs the general theory of determinants, which is more than we need here. But two checks show it's the right kind of thing. For a diagonal matrix, every entry off the diagonal is zero, and only $aei$ survives, which is the volume of an $a$ by $e$ by $i$ box. And if two columns are equal, the box is flattened into a plane and should have no volume. Set the second column equal to the first, $b = a$, $e = d$, $h = g$, and the formula gives $a(di - fg) - a(di - fg) + c(dg - dg)$: the first two terms cancel and the third is zero, so the six products cancel in pairs and the determinant comes out zero, as it should.

```problem
id: area-scale
level: 1
params:
  a: {int: [-3, 6]}
  b: {int: [-3, 6]}
  c: {int: [-3, 6]}
  d: {int: [-3, 6]}
require:
  - abs(a * d - b * c) > 1
derived:
  det: a * d - b * c
  area: abs(a * d - b * c)
prompt: |
  The matrix $A = \begin{bmatrix}{{a}}&{{b}}\\{{c}}&{{d}}\end{bmatrix}$ transforms the plane. By what factor does it multiply areas?
answer: area
hint: Areas are multiplied by the size of the determinant, its absolute value.
solution: |
  The determinant is $\det A = ad - bc = ({{a}})({{d}}) - ({{b}})({{c}}) = {{det}}$. Its sign only says whether the plane is flipped, so areas are multiplied by its absolute value, $|{{det}}| = {{area}}$.
```

```problem
id: det3
level: 2
params:
  a: {int: [-3, 4]}
  b: {int: [-3, 4]}
  c: {int: [-3, 4]}
  d: {int: [-3, 4]}
  e: {int: [-3, 4]}
  f: {int: [-3, 4]}
  g: {int: [-3, 4]}
  h: {int: [-3, 4]}
  i: {int: [-3, 4]}
derived:
  m1: e * i - f * h
  m2: d * i - f * g
  m3: d * h - e * g
  det: a * m1 - b * m2 + c * m3
prompt: |
  Compute $\det\begin{bmatrix}{{a}}&{{b}}&{{c}}\\{{d}}&{{e}}&{{f}}\\{{g}}&{{h}}&{{i}}\end{bmatrix}$.
answer: det
abs: 0.5
hints:
  - Expand along the first row, with signs $+,-,+$. Each entry multiplies the $2\times2$ determinant left when you strike out its row and column.
solution: |
  Expand along the first row. Each entry multiplies the $2\times2$ determinant left over when its row and column are struck out: $ei - fh = {{m1}}$ for the first, $di - fg = {{m2}}$ for the second and $dh - eg = {{m3}}$ for the third. With the signs plus, minus, plus,

  $$\det = ({{a}})\,({{m1}}) - ({{b}})\,({{m2}}) + ({{c}})\,({{m3}}) = {{det}}$$
```

```problem
id: blind-spot
level: 2
params:
  a1: {int: [1, 3]}
  a2: {int: [0, 2]}
  a3: {int: [-2, 2]}
  b1: {int: [0, 2]}
  b2: {int: [1, 3]}
  b3: {int: [-2, 3]}
  c1: {int: [1, 3]}
  c2: {int: [1, 3]}
derived:
  m: a1 * b2 - b1 * a2
  k1: a1 * c2 * b3
  k2: b1 * c2 * a3
  m3: a2 * b3 - b2 * a3
  k3: c1 * m3
  rhs: k1 - k2 - k3
  p: rhs / m
require: [abs(m) >= 1, abs(p) > 0.3, abs(p) < 9, abs(a3) + abs(b3) > 1]
prompt: |
  A gyro measures how fast a spacecraft turns about the gyro's own axis, and tells you nothing about turning around any direction at right angles to it. You have three of them, and from the three readings the flight computer has to work out the spacecraft's whole rotation.

  Two are already bolted down, with their axes along $({{a1}}, {{a2}}, {{a3}})$ and $({{b1}}, {{b2}}, {{b3}})$. (Only the directions matter, so nobody has made these unit vectors.) The bracket for the third can be bent to point it along $({{c1}}, {{c2}}, p)$, for any $p$ you like. There's one value of $p$ you must stay away from, because it leaves a rotation that none of the three can see. Which?
answer: p
hints:
  - For a rotation to be invisible to all three, its axis has to be at right angles to all three arrows. When can one direction be at right angles to three arrows?
  - When they lie in one plane. What's the volume of the box they span then?
solution: |
  A rotation that no gyro sees is about an axis at right angles to all three of theirs. In space that can happen only if the three axes lie in one plane, and then the box they span is flat and has no volume. The volume is the determinant, so put the three arrows in as columns and ask for zero:

  $$\det\begin{bmatrix}{{a1}}&{{b1}}&{{c1}}\\{{a2}}&{{b2}}&{{c2}}\\{{a3}}&{{b3}}&p\end{bmatrix} = 0$$

  Expand along the top row:

  $$({{a1}})\,({{b2}}\,p - ({{c2}})({{b3}})) - ({{b1}})\,({{a2}}\,p - ({{c2}})({{a3}})) + ({{c1}})\,({{m3}}) = 0$$

  and collect the terms with $p$. That leaves ${{m}}\,p = {{rhs}}$, so $p = {{p:3}}$.

  I'd keep well away from that value, and not only off it. If the three axes nearly lie in a plane, the rotation about the direction they can hardly see has to be worked out from small differences between the readings, and the noise in them swamps it.
```

## Inverses and linear systems

A transformation that doesn't squash the plane flat can be run backward. The [[matrix-inverse]] $A^{-1}$ is the matrix that undoes $A$, so that doing one and then the other leaves everything where it was: $A^{-1}A = AA^{-1} = I$. For a $2\times2$ matrix we can build it by hand.

The entries of $A^{-1}A$ are the rows of $A^{-1}$ dotted with the columns of $A$, by the multiplication rule. We want the off-diagonal entries to be zero, so the first row of $A^{-1}$ has to be perpendicular to the second column of $A$, which is $(b, d)$. One vector perpendicular to $(b, d)$ is $(d, -b)$, since their dot product is $bd - db = 0$. In the same way the second row has to be perpendicular to the first column, $(a, c)$, and $(-c, a)$ is. Those fix the directions of the two rows and leave their lengths open, so the first row is $p\,(d, -b)$ for some number $p$.

:::think
The top-left entry of $A^{-1}A$ has to be 1. What does that make $p$?

```formula
lhs: p
answer: 1 / (a * d - b * c)
vars: [a, b, c, d]
catch:
  - answer: a * d - b * c
    say: That's what you get with p left out. What must p be to bring it to 1?
  - answer: 1 / (a * d + b * c)
    say: Look at the sign of the second entry of the row.
  - answer: 1 / (a * d)
    say: The first column of A has two entries, a and c, and both of them count.
```

---

The top-left entry is the first row dotted with the first column of $A$, which is $(a, c)$. That's $p\,(da - bc)$, and it has to be 1, so $p = 1/(ad - bc)$. The determinant has turned up by itself.

The second row needs the same factor. Here are both of them at once, with the factor still to come:

$$\begin{bmatrix}d & -b \\ -c & a\end{bmatrix}\begin{bmatrix}a & b \\ c & d\end{bmatrix} = \begin{bmatrix}da - bc & db - bd \\ -ca + ac & -cb + ad\end{bmatrix} = \begin{bmatrix}ad - bc & 0 \\ 0 & ad - bc\end{bmatrix} = (ad - bc)\,I$$

The zeros came out as planned, and the diagonal entries are both the determinant.
:::

So dividing by the determinant finishes the job:

$$A^{-1} = \frac{1}{ad - bc}\begin{bmatrix}d & -b \\ -c & a\end{bmatrix}$$

In words: swap the two diagonal entries, change the sign of the two off-diagonal ones, and divide by the determinant. The formula fails exactly when $\det A = 0$, which is the case where the plane is squashed onto a line, so the algebra and the picture agree about when there's no way back.

Why do we want an inverse? Because a [[linear-system]], a set of unknowns tied together by linear equations, can always be written as one matrix equation, $A\mathbf x = \mathbf b$. The unknowns are the vector $\mathbf x$, the coefficients are the matrix $A$, and the right-hand sides are $\mathbf b$. Multiply both sides by $A^{-1}$ and the $A$ on the left goes away, leaving the solution, $\mathbf x = A^{-1}\mathbf b$.

:::example[Allocating two thrusters]
A spacecraft has two fixed thrusters. Thruster 1 pushes along a direction $30^\circ$ from the $x$-axis and thruster 2 along $120^\circ$. What thrust magnitudes $F_1, F_2$ produce a net force of $(100, 80)\,\text{N}$?

---

Each thruster contributes its own magnitude times a unit vector in its direction, and the net force is the sum. A unit vector at angle $\phi$ is $(\cos\phi, \sin\phi)$, so the net force is $F_1$ times the first unit vector plus $F_2$ times the second. That's exactly a matrix with those unit vectors as its columns, acting on $(F_1, F_2)$:

$$\begin{bmatrix}\cos30^\circ & \cos120^\circ \\ \sin30^\circ & \sin120^\circ\end{bmatrix}\begin{bmatrix}F_1\\F_2\end{bmatrix} = \begin{bmatrix}100\\80\end{bmatrix}, \qquad A = \begin{bmatrix}0.866 & -0.5 \\ 0.5 & 0.866\end{bmatrix}$$

Before inverting anything, look at the determinant: $\det A = 0.866\cdot0.866 - (-0.5)(0.5) = 0.866\cdot0.866 + 0.5\cdot0.5 = 1$. That's no accident. The two thrusters are $90^\circ$ apart, so the columns are perpendicular unit vectors, and $A$ is itself a rotation, $R(30^\circ)$. We showed in the section on rotations that a rotation's inverse is its transpose, so we don't even need the inverse formula: $A^{-1} = A^T$, the same matrix with its rows and columns swapped. Then

$$\begin{bmatrix}F_1\\F_2\end{bmatrix} = \begin{bmatrix}0.866 & 0.5 \\ -0.5 & 0.866\end{bmatrix}\begin{bmatrix}100\\80\end{bmatrix} = \begin{bmatrix}126.6\\19.3\end{bmatrix}\,\text{N}$$

Both numbers came out positive, and that matters, because a thruster can push but it can't pull. The force we asked for points between the two thruster directions, so both thrusters push. If we'd asked for a force outside the wedge between them, at least one of the answers would have come out negative, and no real setting of the thrusters could have met the request.
:::

Now the case where this goes wrong. Suppose the two thrusters lie along the same line, both at $30^\circ$, say, or one at $30^\circ$ and the other at $210^\circ$, pointing the opposite way. Then the columns of $A$ are parallel, $\det A = 0$, and there's no inverse. (Such a matrix is called *singular*.) What happens to the request depends on where it points. If the force we want lies along that line, there are infinitely many ways to split it between the two thrusters. If it doesn't, no combination of thrusts will ever produce it, because everything they can do lies along the one line. The same holds for any $2\times2$ system:

| $\det A$ | Solutions of $A\mathbf x = \mathbf b$ |
|---|---|
| $\neq 0$ | exactly one, $\mathbf x = A^{-1}\mathbf b$ |
| $= 0$ | none, or infinitely many, depending on $\mathbf b$ |

:::rule[A nearly singular matrix is nearly as bad]
When the determinant is close to zero, as it is for two thrusters that are almost parallel, the solution is unique but may demand very large thrusts to produce a modest sideways force, and small errors in $A$ or $\mathbf b$ are greatly amplified. So engineers lay out thrusters and other actuators so that this matrix stays well away from singular.
:::

```problem
id: thruster-allocation
level: 3
params:
  a1: {choice: [20, 30, 40]}
  a2: {choice: [100, 120, 140]}
  Fx: {range: [50, 200], step: 10}
  Fy: {range: [50, 200], step: 10}
derived:
  det: sind(a2 - a1)
  F1: (Fx * sind(a2) - Fy * cosd(a2)) / sind(a2 - a1)
  F2: (Fy * cosd(a1) - Fx * sind(a1)) / sind(a2 - a1)
require:
  - F1 > 0
  - F2 > 0
prompt: |
  Two fixed thrusters push along directions ${{a1}}^\circ$ and ${{a2}}^\circ$ from the $x$-axis. A net force of $({{Fx}}, {{Fy}})\,\text{N}$ is required. How much thrust must thruster 1 (the one at ${{a1}}^\circ$) provide?
answer: F1
unit: N
hints:
  - Write $A\mathbf F = \mathbf b$, with the two unit direction vectors as the columns of $A$.
  - For a $2\times2$ matrix, $A^{-1} = \frac{1}{\det A}\begin{bmatrix}d&-b\\-c&a\end{bmatrix}$.
solution: |
  Put the two unit direction vectors in as the columns of $A$, and work out the determinant. By the angle-subtraction formula it collapses to a single sine:

  $$A = \begin{bmatrix}\cos {{a1}}^\circ & \cos {{a2}}^\circ\\ \sin {{a1}}^\circ & \sin {{a2}}^\circ\end{bmatrix}$$

  $$\det A = \cos{{a1}}^\circ \sin{{a2}}^\circ - \cos{{a2}}^\circ\sin{{a1}}^\circ = \sin({{a2}}^\circ - {{a1}}^\circ) = {{det}}$$

  The thrusters needn't be perpendicular this time, so we use the general inverse. $F_1$ is the first row of $A^{-1}$, which is $(d, -b)/\det A$, dotted with the required force:

  $$F_1 = \frac{ {{Fx}}\sin {{a2}}^\circ - {{Fy}}\cos {{a2}}^\circ }{\det A} = {{F1:4}}\,\text{N}$$

  The second row gives the other thrust, $F_2 = {{F2:4}}\,\text{N}$. Both are positive, so both thrusters are pushing and the request can be met.
```

```problem
id: inverse-entry
type: expression
level: 2
vars: {a: [3, 6], b: [0.5, 2], c: [0.5, 2], d: [3, 6]}
prompt: |
  For $A = \begin{bmatrix}a&b\\c&d\end{bmatrix}$, write the **top-left** entry of $A^{-1}$.
answer: d / (a * d - b * c)
lhs: (A^{-1})_{11}
catch:
  - answer: a / (a * d - b * c)
    say: Try it on a diagonal matrix. Undoing a stretch by a should shrink by a.
  - answer: 1 / a
    say: That's right only when the matrix is diagonal. Inverting a matrix isn't inverting its entries.
  - answer: d
    say: One factor is missing. What do you divide by?
answerTex: \frac{d}{ad - bc}
solution: |
  The inverse swaps the diagonal entries, changes the sign of the off-diagonal ones and divides by the determinant:

  $$A^{-1} = \dfrac{1}{ad - bc}\begin{bmatrix}d&-b\\-c&a\end{bmatrix}$$

  so its top-left entry is $\dfrac{d}{ad - bc}$. Check it on $A = I$: there $d = 1$ and $ad - bc = 1$, which gives $1$, and the inverse of the identity is the identity, as it should be.
```

```problem
id: cross-talk
level: 1
params:
  a: {choice: [0.98, 0.99, 1.01, 1.02]}
  b: {range: [0.02, 0.05], step: 0.01}
  c: {range: [0.03, 0.06], step: 0.01}
  d: {choice: [0.97, 0.98, 1.02, 1.03]}
  Fa: {range: [20, 30], step: 1}
  Fs: {range: [1, 2.4], step: 0.2}
derived:
  r1: round(a * Fa + b * Fs, 2)
  r2: round(c * Fa + d * Fs, 3)
  det: a * d - b * c
  top: a * r2 - c * r1
  ans: top / det
  leak: r2 - d * ans
prompt: |
  This one is half done, and you finish it.

  A small engine is bolted into a test stand with two load cells, one meant to measure the thrust along the engine's axis and one meant to measure the force to the side. No stand is perfect, and each cell picks up a little of the other force. Pulling on the stand with known forces has shown that the readings $r_1$ and $r_2$ depend on the axial force $F_a$ and the side force $F_s$ like this:

  $$r_1 = {{a}}\,F_a + {{b}}\,F_s, \qquad r_2 = {{c}}\,F_a + {{d}}\,F_s$$

  During a firing the cells read $r_1 = {{r1}}\,\text{kN}$ and $r_2 = {{r2}}\,\text{kN}$. How large was the side force?

  **First,** write it as one matrix equation:

  $$\begin{bmatrix}{{a}}&{{b}}\\{{c}}&{{d}}\end{bmatrix}\begin{bmatrix}F_a\\F_s\end{bmatrix} = \begin{bmatrix}{{r1}}\\{{r2}}\end{bmatrix}$$

  **Second,** the determinant is ${{a}} \times {{d}} - {{b}} \times {{c}} = {{det:5}}$. It's nowhere near zero, so there's one answer.

  **Third,** you want only one of the two unknowns. Which row of the inverse gives it?
answer: ans
unit: kN
tolerance: 0.03
hints:
  - The second row of $A^{-1}$ is $(-c,\ a)$ divided by the determinant.
solution: |
  The side force is the second unknown, so it comes from the second row of the inverse, $(-c, a)/\det A$, dotted with the readings:

  $$F_s = \frac{-{{c}} \times {{r1}} + {{a}} \times {{r2}} }{ {{det:5}} } \approx {{ans:3}}\,\text{kN}$$

  Take the side cell at its word and you'd have reported ${{r2}}\,\text{kN}$. About ${{leak:2}}\,\text{kN}$ of that is the main thrust leaking in. The leak is only a few percent, but it's a few percent of a much larger force.
```

```problem
id: two-engines
level: 3
params:
  Fmax: {range: [20, 30], step: 2}
  u: {choice: [0.5, 0.55, 0.6, 0.65, 0.8, 0.85, 0.9]}
  l: {range: [0.8, 1.6], step: 0.1}
  q: {choice: [0.4, 0.5, 0.6, 0.7]}
derived:
  F: round(2 * u * Fmax)
  half: F / 2
  Fmin: 0.4 * Fmax
  up: Fmax - half
  down: half - Fmin
  room: min(up, down)
  tau: round(2 * l * room * q, 1)
  arm: tau / l
  F1: (F + arm) / 2
  F2: (F - arm) / 2
  tmax: 2 * l * room
require: [room > 1.5, abs(up - down) > 1]
prompt: |
  A lander stands on two engines, one on the left and one on the right, each a distance $\ell$ from the center line, both pointing straight down. It has no gimbals. To turn, it runs one engine harder than the other. The flight computer decides on a total thrust $F$ and a torque $\tau$ about the center of gravity, which is on the center line, and counts the torque positive when the left engine is the stronger one.
steps:
  - ask: |
      Which thrust $F_1$ does it have to ask of the left engine?
    lhs: F_1
    answer: (F + tau / l) / 2
    vars: {F: [20, 50], tau: [1, 20], l: [0.6, 2]}
    symbols: {tau: \tau, l: \ell}
    catch:
      - {answer: (F - tau / l) / 2, say: "That's the right-hand engine. Which one is stronger when the torque is positive?"}
      - {answer: F / 2 + tau / l, say: "One engine goes up and the other comes down by the same amount. How much of the torque does each of the two changes make?"}
      - {answer: (F + tau) / 2, say: "Check the units. A torque can't be added to a force."}
      - {answer: tau / l, say: "That's the difference between the two engines. You also know their sum."}
    hints:
      - Two unknown thrusts need two equations. One says what they add up to. What does the other say?
      - A thrust at a distance $\ell$ from the center of gravity makes a torque of $\ell$ times the thrust, and the two engines turn the lander opposite ways.
    solution: |
      The two thrusts have to add up to $F$, and their torques, one each way, have to add up to $\tau$:

      $$\begin{bmatrix}1&1\\ \ell&-\ell\end{bmatrix}\begin{bmatrix}F_1\\F_2\end{bmatrix} = \begin{bmatrix}F\\\tau\end{bmatrix}$$

      The determinant is $-2\ell$, so there's one answer for any lander whose engines aren't both on the center line. Divide the second equation by $\ell$ and add it to the first, and $F_2$ is gone: $2F_1 = F + \tau/\ell$, so

      $$F_1 = \frac12\left(F + \frac{\tau}{\ell}\right)$$
  - ask: |
      The engines are ${{l}}\,\text{m}$ from the center line. The computer wants ${{F}}\,\text{kN}$ of thrust and ${{tau}}\,\text{kN·m}$ of torque. How hard should the **right-hand** engine push?
    answer: F2
    unit: kN
    solution: |
      The right-hand engine gives whatever the left one doesn't, which flips the sign of the torque term:

      $$F_2 = \frac12\left(F - \frac{\tau}{\ell}\right) = \frac12\left({{F}} - \frac{ {{tau}} }{ {{l}} }\right) \approx {{F2:4}}\,\text{kN}$$
  - ask: |
      Each engine can be throttled anywhere between ${{Fmin}}$ and ${{Fmax}}\,\text{kN}$, and it mustn't be shut off. With the total held at ${{F}}\,\text{kN}$, what's the largest torque the lander has available?
    answer: tmax
    unit: kN·m
    hints:
      - Start with both engines at half the total. One goes up as the other goes down. Which of them runs out of room first?
    solution: |
      With no torque each engine gives ${{half}}\,\text{kN}$. To make a torque, one goes up and the other comes down by the same amount. The one going up has ${{Fmax}} - {{half}} = {{up}}\,\text{kN}$ of room, and the one coming down has ${{half}} - {{Fmin}} = {{down}}\,\text{kN}$. The smaller of the two, ${{room}}\,\text{kN}$, is all they can both do. Each engine's change makes a torque of $\ell$ times that, and the two add:

      $$\tau_{\max} = 2 \times {{l}} \times {{room}} = {{tmax:3}}\,\text{kN·m}$$

      So how well this lander can turn depends on how hard it happens to be braking. Near full throttle or near the lowest throttle there's hardly any torque left, and whoever plans the descent has to stay away from both.
```

```problem
id: how-far-to-cant
level: 3
params:
  Fx: {range: [60, 120], step: 10}
  Fy: {range: [6, 36], step: 2}
  b1: {choice: [10, 15, 20]}
  b2: {choice: [35, 40, 45]}
  lim: {range: [60, 110], step: 5}
  thin: {int: [1, 24]}
derived:
  pa: Fx / (2 * cosd(b1))
  qa: Fy / (2 * sind(b1))
  a1: pa + qa
  a2: pa - qa
  pb: Fx / (2 * cosd(b2))
  qb: Fy / (2 * sind(b2))
  w1: pb + qb
  w2: pb - qb
  okn: if(a2 > 0 && a1 < lim, 1, 0)
  keep: if(okn, 3, if(a2 > 0, 24, if(a1 < lim, 6, 2)))
  suma: a1 + a2
  sumb: w1 + w2
  tot: if(okn, suma, sumb)
  best: if(okn, b1, b2)
require: [abs(a2) > 2, abs(a1 - lim) > 2.5, w2 > 2, w1 < lim - 2.5, thin <= keep]
prompt: |
  A spacecraft gets two small fixed thrusters at its tail. One will push along a direction $\beta$ to the left of straight ahead and the other $\beta$ to the right. Each can give anything from nothing up to ${{lim}}\,\text{N}$, and each burns propellant in proportion to its thrust.

  The hardest thing they'll be asked to do is a long push of ${{Fx}}\,\text{N}$ straight ahead together with ${{Fy}}\,\text{N}$ to one side. Two mountings have been drawn, one with $\beta = {{b1}}^\circ$ and one with $\beta = {{b2}}^\circ$.

  Choose the one that does the job on less propellant. What do its two thrusters give together, in newtons, during that push?
answer: tot
unit: N
hints:
  - Work out the two thrusts each mounting needs. Is there anything a thruster can't do?
  - Take the thrusts as $F_1$ and $F_2$. Straight ahead you get $(F_1 + F_2)\cos\beta$ and sideways $(F_1 - F_2)\sin\beta$.
solution: |
  Before asking which mounting is cheaper, ask whether each can do it at all. Call the thrusts $F_1$ and $F_2$. Straight ahead both help, and sideways they work against each other:

  $$\begin{bmatrix}\cos\beta&\cos\beta\\ \sin\beta&-\sin\beta\end{bmatrix}\begin{bmatrix}F_1\\F_2\end{bmatrix} = \begin{bmatrix}{{Fx}}\\{{Fy}}\end{bmatrix} \qquad\Longrightarrow\qquad F_{1,2} = \frac{ {{Fx}} }{2\cos\beta} \pm \frac{ {{Fy}} }{2\sin\beta}$$

  | Mounting | Stronger thruster | Weaker thruster | Together |
  |:--:|:--:|:--:|:--:|
  | ${{b1}}^\circ$ | ${{a1:.1f}}\,\text{N}$ | ${{a2:.1f}}\,\text{N}$ | ${{suma:.1f}}\,\text{N}$ |
  | ${{b2}}^\circ$ | ${{w1:.1f}}\,\text{N}$ | ${{w2:.1f}}\,\text{N}$ | ${{sumb:.1f}}\,\text{N}$ |

  The small angle always needs less thrust in total, because less of it is spent pushing one thruster against the other. But a thruster can't pull, so a negative number rules a mounting out, and so does anything above ${{lim}}\,\text{N}$. Go through the table with that in mind and the mounting to build is the one at ${{best}}^\circ$, with ${{tot:.1f}}\,\text{N}$ in all.

  The sideways force has $\sin\beta$ underneath it. Bring the thrusters close to parallel and a modest push to the side takes a very large difference between them.
```

```problem
id: tiny-determinant
type: self
level: 2
prompt: |
  For a $2{,}000\,\text{kg}$ spacecraft with two fixed thrusters, somebody has written down the matrix that takes the two thrusts, in newtons, to the acceleration they give, in $\text{m/s}^2$:

  $$A = \begin{bmatrix}4\times10^{-4} & -3\times10^{-4}\\ 3\times10^{-4} & 4\times10^{-4}\end{bmatrix}$$

  A colleague's review says: "I get $\det A = 2.5\times10^{-7}$. That's zero for all practical purposes, so the layout is nearly singular, and the thrusters have to be moved."

  Is your colleague right? Write the answer you'd give, and say what you'd look at to decide whether a layout is nearly singular.
rubric:
  - The determinant's size depends on the units, so a small number by itself says nothing (in $\text{mm/s}^2$ the same matrix has $\det A = 0.25$)
  - The two columns are perpendicular, so this is as far from singular as two thrusters can be
  - Gives a test that doesn't depend on units, such as the angle between the columns, or the determinant compared with the product of the columns' lengths
solution: |
  The arithmetic is right: $16\times10^{-8} + 9\times10^{-8} = 2.5\times10^{-7}$. The conclusion isn't. The entries are small because a newton doesn't do much to two metric tons. Write the accelerations in $\text{mm/s}^2$ and every entry is a thousand times larger, so the determinant is a million times larger, 0.25, and the thrusters haven't moved.

  What makes a layout nearly singular is that the two columns point nearly the same way. Here the first column is along $(4, 3)$ and the second along $(-3, 4)$, and their dot product is $-12 + 12 = 0$. The thrusters push at right angles to each other, which is the best two thrusters can do.

  To get that out of the determinant, compare it with the lengths of the columns. Each column is $5\times10^{-4}$ long, and two arrows of that length span an area of at most $(5\times10^{-4})^2 = 2.5\times10^{-7}$. That's what we have, so the ratio is 1. In general the ratio is the sine of the angle between the columns. I'd start to worry if it were 0.1, which is two thrusters within about $6^\circ$ of parallel.
```

```problem
id: singular-meaning
type: self
level: 2
prompts:
  - |
    Two thrusters on a spacecraft are mounted so that they point in exactly the same direction. In a few sentences, explain in terms of the matrix $A$ in $A\mathbf F = \mathbf b$ why some net forces can't be produced, and give the value of $\det A$.
  - |
    A $2\times2$ matrix has $\det A = 0$. Describe geometrically what it does to the plane, and explain why that means $A\mathbf x = \mathbf b$ can't always be solved.
rubric:
  - The columns of $A$ are parallel, so $\det A = 0$ and the area scale factor is zero
  - The matrix flattens the plane onto a line, so only targets on that line can be reached
  - No inverse exists; for targets on the line there are infinitely many solutions, for others none
solution: |
  A matrix with $\det A = 0$ has its two columns along one line, and two thrusters pointing the same way give exactly that: both columns are the same unit vector, so $\det A = 0$. Whatever $\mathbf x$ we choose (whatever thrusts), $A\mathbf x$ is a combination of the columns and lies along that line, so the matrix flattens the plane onto it. A target $\mathbf b$ off the line has no solution at all. For a target on the line there's more than one solution, in fact infinitely many (for the thrusters, infinitely many ways to split the force between them). Many inputs land on the same output, and so there's no way to run the transformation backward.
```

:::recap
- The columns of a matrix are where the unit vectors land, and $A\mathbf x$ is a combination of the columns. A matrix represents a linear transformation.
- A matrix product composes transformations, with the right-hand factor acting first, and in general $AB \neq BA$.
- $R(\theta) = \begin{bmatrix}\cos\theta & -\sin\theta\\ \sin\theta & \cos\theta\end{bmatrix}$ turns vectors through $\theta$, or equivalently converts body components to world components. $R^{-1} = R^T$ and $\det R = 1$.
- The determinant is the signed factor by which areas (or volumes) are scaled. $\det = 0$ means the transformation collapses space and has no inverse.
- $A\mathbf x = \mathbf b$ has the unique solution $A^{-1}\mathbf b$ when $\det A \neq 0$; otherwise it has none or infinitely many.
:::
