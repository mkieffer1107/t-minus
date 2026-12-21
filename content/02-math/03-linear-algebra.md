---
id: linear-algebra
title: Matrices and Linear Systems
summary: A matrix as a way of moving the whole plane, and what that picture gives us for multiplying matrices, solving linear systems, determinants, inverses and rotations.
minutes: 40
prereqs:
  - vectors-kinematics
objectives:
  - Multiply matrices and read the product as one transformation followed by another
  - Solve a small linear system and recognize when it has no unique solution
  - Compute 2×2 and 3×3 determinants and say what they measure
  - Build a 2-D rotation matrix and use it to turn a vector from body axes to world axes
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

Take $\hat{\mathbf x}$ first. It has length 1, and after the turn it makes the angle $\theta$ with the horizontal. That's the definition of cosine and sine: it arrives at $(\cos\theta, \sin\theta)$. Now $\hat{\mathbf y}$. It started a quarter turn ahead of $\hat{\mathbf x}$, and turning both by the same amount keeps it a quarter turn ahead, at the angle $\theta + 90^\circ$. So it arrives at

$$\big(\cos(\theta + 90^\circ),\ \sin(\theta + 90^\circ)\big) = (-\sin\theta,\ \cos\theta)$$

Shifting an angle by a quarter turn trades the cosine for minus the sine, and the sine for the cosine. You can see it in the figure: as $\hat{\mathbf x}$ swings up, $\hat{\mathbf y}$ swings to the left, which is where the minus sign comes from. Those two landing points are the two columns:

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

An engine gimbaled at an angle $\delta$ from the body axis pushes along a direction $\delta$ away from $x_b$, so in body axes its thrust is $F(\cos\delta, \sin\delta)$. Rotate that into the world:

$$\mathbf F_w = R(\theta)\,F\begin{bmatrix}\cos\delta \\ \sin\delta\end{bmatrix} = F\begin{bmatrix}\cos\theta\cos\delta - \sin\theta\sin\delta \\ \sin\theta\cos\delta + \cos\theta\sin\delta\end{bmatrix} = F\begin{bmatrix}\cos(\theta + \delta) \\ \sin(\theta + \delta)\end{bmatrix}$$

The middle step is just row times vector, and the last step is the angle-addition formulas again. The angles add, which is what you'd expect: the thrust points $\delta$ beyond a body axis that already points $\theta$ above the horizon. Try it with $F = 30\,\text{kN}$, $\theta = 70^\circ$ and $\delta = 5^\circ$. The thrust points $75^\circ$ above the horizon, so its vertical part is $30\sin75^\circ = 29.0\,\text{kN}$ and its horizontal part $30\cos75^\circ = 7.8\,\text{kN}$.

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

## Inverses and linear systems

A transformation that doesn't squash the plane flat can be run backward. The [[matrix-inverse]] $A^{-1}$ is the matrix that undoes $A$, so that doing one and then the other leaves everything where it was: $A^{-1}A = AA^{-1} = I$. For a $2\times2$ matrix we can build it by hand.

The entries of $A^{-1}A$ are the rows of $A^{-1}$ dotted with the columns of $A$, by the multiplication rule. We want the off-diagonal entries to be zero, so the first row of $A^{-1}$ has to be perpendicular to the second column of $A$, which is $(b, d)$. One vector perpendicular to $(b, d)$ is $(d, -b)$, since their dot product is $bd - db = 0$. In the same way the second row has to be perpendicular to the first column, $(a, c)$, and $(-c, a)$ is. Let's try those as rows and see what we get:

$$\begin{bmatrix}d & -b \\ -c & a\end{bmatrix}\begin{bmatrix}a & b \\ c & d\end{bmatrix} = \begin{bmatrix}da - bc & db - bd \\ -ca + ac & -cb + ad\end{bmatrix} = \begin{bmatrix}ad - bc & 0 \\ 0 & ad - bc\end{bmatrix} = (ad - bc)\,I$$

The zeros came out as planned, and the diagonal entries are both the determinant. So we haven't quite got the identity, but we've got the identity multiplied by the determinant, and dividing by the determinant finishes the job:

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
  For $A = \begin{bmatrix}a&b\\c&d\end{bmatrix}$, write the **top-left** entry of $A^{-1}$ in terms of `a`, `b`, `c`, `d`.
answer: d / (a * d - b * c)
answerTex: \frac{d}{ad - bc}
solution: |
  The inverse swaps the diagonal entries, changes the sign of the off-diagonal ones and divides by the determinant:

  $$A^{-1} = \dfrac{1}{ad - bc}\begin{bmatrix}d&-b\\-c&a\end{bmatrix}$$

  so its top-left entry is $\dfrac{d}{ad - bc}$. Check it on $A = I$: there $d = 1$ and $ad - bc = 1$, which gives $1$, and the inverse of the identity is the identity, as it should be.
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
