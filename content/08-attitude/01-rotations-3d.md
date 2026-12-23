---
id: rotations-3d
title: Rotations in Three Dimensions
summary: Rotation matrices, yaw, pitch and roll, and why three angles break down at the attitude called gimbal lock.
minutes: 100
prereqs:
  - reference-frames
  - sensors
exercises:
  - linear-algebra
  - reference-frames
  - sensors
objectives:
  - Read a rotation matrix by its columns, and use it to carry a direction from one frame to another
  - Build the rotation matrix about each axis, compose turns about body axes in the right order, and say what the wrong order costs
  - Convert between yaw, pitch and roll angles and a rotation matrix, in both directions
  - Explain gimbal lock, recognize it in telemetry, and say at which attitude a given set of three angles fails
practice:
  - sun-in-the-tracker
  - two-axes-sent
  - bracket-cut-backwards
  - level-from-gravity
  - camera-out-the-side
  - phantom-roll
  - move-the-singularity
terms:
  - direction-cosine-matrix
  - euler-angles
  - gimbal-lock
  - yaw-pitch-roll
  - orthogonal-matrix
  - rotation-sequence
notes: "Widget: 3-D rocket and axes that can be rotated with yaw, pitch and roll sliders in different orders, showing the
  DCM and the gimbal-lock collapse at pitch = 90°. Apollo's gimbal-lock warning light as the aside."
---

A rocket standing on the pad points straight up. Ask for its attitude the way an aircraft instrument would report it, as yaw, pitch and roll, and you get a pitch of $90°$ and then something odd. The yaw and the roll have stopped meaning anything separately. You can add ten degrees to each of them and the rocket hasn't moved at all.

So the three numbers that describe every airplane in the sky break down at the one attitude every rocket starts in. That's awkward, because flight software has to answer "which way is the vehicle pointing?" hundreds of times a second, and it can't use an answer that fails like this. What it keeps instead is a $3\times3$ matrix, or a set of four numbers called a quaternion, which is the subject of the [next lesson](lesson:quaternions). We'll start with the matrix. The angles everyone reaches for first are a recipe for building one, and once we have the matrix in front of us we can see exactly what goes wrong at $90°$.

## The direction cosine matrix

In [reference frames](lesson:reference-frames) we met the [[body-frame]], the axes fixed to the vehicle. In this course they are $x$ out of the nose, $y$ out of the right side and $z$ out of the belly. The frame I'll measure them against in this lesson is local north–east–down (NED). Both frames are right-handed.

What is an attitude, then? It's how one triad of unit vectors sits relative to the other. The most direct way to write that down is to say where each body axis points. Write the nose axis in north, east and down components, do the same for the right-side axis and the belly axis, and stand the three lists side by side as the columns of a matrix:

$$R = \begin{bmatrix} \hat{\mathbf x}_b & \hat{\mathbf y}_b & \hat{\mathbf z}_b \end{bmatrix}, \qquad R_{ij} = \hat{\mathbf e}_i \cdot \hat{\mathbf b}_j$$

The first column is the direction in which the nose points, and we'll use that again and again. The entry in row $i$ and column $j$ is the dot product of reference axis $i$ with body axis $j$. Both are unit vectors, so that dot product is just the cosine of the angle between them. The matrix is nine cosines, which is why it's called the [[direction-cosine-matrix]] (DCM).

So far this is only a way of storing an attitude. The matrix earns its keep when we have a vector and need its components in the other frame. A vector is an arrow, and the arrow doesn't care which axes we use, but the three numbers that describe it do. The figure shows one arrow beside a rocket that has turned and tilted. Measured along north, east and down it's one list of numbers, and measured along the rocket's own axes it's another.

::figure[One arrow, two descriptions. Stepping along the reference axes reaches its tip with one set of components, and stepping along the body axes reaches the same tip with another.]{src="figures/rotations-3d-two-triads.svg" alt="The same arrow v drawn twice beside the same tilted rocket. On the left it is reached by steps along the north, east and down axes, giving its reference components; on the right by steps along the rocket's own nose, right-side and belly axes, giving its body components. The two lists of numbers differ, and the matrix R converts one into the other."}

:::think
A vector has components $\mathbf v_b = (a, b, c)$ in body axes, which means $\mathbf v = a\,\hat{\mathbf x}_b + b\,\hat{\mathbf y}_b + c\,\hat{\mathbf z}_b$. The columns of $R$ are the body axes written in reference components. How do you get the reference components of $\mathbf v$ from that? And how would you go back?

---

Body components $(a, b, c)$ are a recipe for reaching the tip of the arrow: $a$ steps along the nose axis, $b$ along the right-side axis and $c$ along the belly axis, as the right half of the figure draws them. Each of those axes, written in reference components, is a column of $R$. So the sum $a\,\hat{\mathbf x}_b + b\,\hat{\mathbf y}_b + c\,\hat{\mathbf z}_b$ is $a$ times the first column plus $b$ times the second plus $c$ times the third, and that's exactly what multiplying $R$ into the column $(a, b, c)$ does:

$$\mathbf v_{\text{ref}} = R\,\mathbf v_b$$

To go back we need the component of $\mathbf v$ along each body axis, and the component of a vector along a unit vector is its dot product with it. So we dot $\mathbf v_{\text{ref}}$ with the nose axis, then with the right-side axis, then with the belly axis. Three dot products stacked up like that are a multiplication by the matrix whose *rows* are the body axes, and that matrix is $R$ with its columns laid down as rows, $R^{\mathsf T}$:

$$\mathbf v_b = R^{\mathsf T}\,\mathbf v_{\text{ref}}$$
:::

Look at what that gives us. $R$ carries body components out to the reference frame and $R^{\mathsf T}$ brings them back, so one after the other has to leave every vector as it was. That means $R^{\mathsf T}R = I$, or $R^{-1} = R^{\mathsf T}$. If you've ever inverted a $3\times3$ matrix by hand you'll appreciate this one, which you invert by flipping it over.

A matrix with that property is called an [[orthogonal-matrix]], and you can see where the property comes from by reading $R^{\mathsf T}R$ one entry at a time. Each entry is the dot product of two columns of $R$. The columns are mutually perpendicular unit vectors, so you get 1 when the two columns are the same one and 0 when they aren't, which is the identity. And since multiplying by $R$ only describes the same arrow along different axes, it preserves lengths and the angles between vectors.

One more property separates a rotation from its reflection. A rotation has $\det R = +1$. An orthogonal matrix with a determinant of $-1$ would describe a mirror, which turns a right-handed triad into a left-handed one, and no amount of turning a rocket does that.

Now count. The DCM has nine numbers in it, but an attitude has only three degrees of freedom. The other six are taken up by what we just said about the columns: three of them have to have unit length, and the three pairs have to be at right angles. Nothing in a computer keeps those six conditions true for us. Flight software that stores a DCM has to keep enforcing them itself, because otherwise rounding errors slowly turn the matrix into something that is no longer a rotation.

:::key[The convention in this course]
$\mathbf v_{\text{ref}} = R\,\mathbf v_b$: the columns of $R$ are the body axes in reference components. Positive angles follow the right-hand rule. Read actively, $R$ rotates the reference triad onto the body triad; read passively, $R^{\mathsf T}$ converts reference components into body components. Some textbooks call $R^{\mathsf T}$ "the DCM", so check which way a matrix goes before you use it.
:::

```problem
id: two-axes-sent
level: 2
params:
  psi: {range: [0, 350], step: 10}
  th: {range: [-60, 60], step: 5}
  ph: {range: [-170, 170], step: 10}
derived:
  xN: round(cosd(psi) * cosd(th), 4)
  xE: round(sind(psi) * cosd(th), 4)
  xD: round(-sind(th), 4)
  yN: round(cosd(psi) * sind(th) * sind(ph) - sind(psi) * cosd(ph), 4)
  yE: round(sind(psi) * sind(th) * sind(ph) + cosd(psi) * cosd(ph), 4)
  yD: round(cosd(th) * sind(ph), 4)
  zD: xN * yE - xE * yN
  zmag: abs(zD)
  ang: asind(zD)
require: [abs(zD) > 0.15, abs(zD) < 0.95]
prompt: |
  To save space on the radio link, a vehicle sends down only two of its three body axes, as unit vectors in north, east and down components:

  | | North | East | Down |
  |:--|:--:|:--:|:--:|
  | Nose | ${{xN:.4f}}$ | ${{xE:.4f}}$ | ${{xD:.4f}}$ |
  | Right side | ${{yN:.4f}}$ | ${{yE:.4f}}$ | ${{yD:.4f}}$ |

  Its camera looks straight out of the belly, and the people on the ground want to know whether it can see them. How many degrees below the horizontal is the camera looking? Make it negative if it's looking above.
answer: ang
unit: °
abs: 0.5
hints:
  - The axis they didn't send isn't lost. It's perpendicular to the other two, and the three make a right-handed set.
  - Of the belly axis you only need the down component.
solution: |
  The camera looks along the body $z$ axis, the third column of $R$, and that's the one that's missing. But the axes are perpendicular and right-handed, so $\hat{\mathbf z}_b = \hat{\mathbf x}_b\times\hat{\mathbf y}_b$, and two columns are enough to rebuild the matrix.

  How far below the horizontal a unit vector points is decided by its down component, so that's the only one we need. The third component of a cross product is

  $$z_D = x_N y_E - x_E y_N = ({{xN:.4f}})({{yE:.4f}}) - ({{xE:.4f}})({{yN:.4f}}) \approx {{zD:.4f}}$$

  and the angle is $\arcsin({{zD:.4f}}) \approx {{ang:.1f}}^\circ$.

  There's a shortcut that nearly works. The bottom row of $R$ has length 1 as well, so $|z_D| = \sqrt{1 - x_D^2 - y_D^2} \approx {{zmag:.3f}}$. But the root can't tell you the sign, and the sign is whether the camera sees the ground or the sky.
```

## Turns about a single axis

That tells us how to use a DCM somebody hands us. To build one ourselves we start from the simplest rotations there are, a turn by an angle $a$ about one of the coordinate axes. We can write those down just by asking where each unit vector ends up, because the columns of a rotation matrix are the places where the three axes land.

Take a turn by $a$ about $z$. The $z$ axis is the one thing that doesn't move, so the third column is $(0, 0, 1)$. The $x$ axis swings in the $x$–$y$ plane toward $y$ and ends at $(\cos a, \sin a, 0)$. The $y$ axis started a quarter turn ahead of $x$ and it's still a quarter turn ahead, so it ends at $(-\sin a, \cos a, 0)$. Stand the three up as columns and that's $R_z(a)$:

$$R_z(a) = \begin{bmatrix}\cos a&-\sin a&0\\\sin a&\cos a&0\\0&0&1\end{bmatrix}$$

You've seen this one before. It's the 2-D rotation from [reference frames](lesson:reference-frames) with a 1 added for the axis it leaves alone.

:::think
Now turn by $a$ about $y$ instead. This time the $y$ axis stays put and the other two swing. Where does the $z$ axis land? Give the $x$ component of its new direction. The sign is the hard part, so get your right hand out: thumb along $+y$, and see which way the fingers carry $z$.

```formula
lhs: \hat{\mathbf z}_{\text{new}}\cdot\hat{\mathbf x}
answer: sin(a)
vars: [a]
catch:
  - answer: -sin(a)
    say: That tips z away from x. Check your hand again, with the thumb along +y and x, y, z a right-handed set.
  - answer: cos(a)
    say: That's how much of the new z axis still lies along the old one. How much of it lies along x?
```

---

The axes go around in the cycle $x \to y \to z \to x$. The plane perpendicular to $z$ is the $x$–$y$ plane, and a positive turn about $z$ carries $x$ toward $y$. Step the cycle back by one and the plane perpendicular to $y$ is the $z$–$x$ plane, in that order, so a positive turn about $y$ carries $z$ toward $+x$. After a turn by $a$ it's at $(\sin a, 0, \cos a)$, and that's the third column of $R_y(a)$.

The $x$ axis is a quarter turn ahead of $z$ in this plane and stays a quarter turn ahead, so it goes from $+x$ toward $-z$ and ends at $(\cos a, 0, -\sin a)$, which is the first column.
:::

A turn about $x$ carries $y$ toward $z$, and its matrix comes out the same way. So the other two are

$$
\begin{aligned}
R_x(a) &= \begin{bmatrix}1&0&0\\0&\cos a&-\sin a\\0&\sin a&\cos a\end{bmatrix} \\[10pt]
R_y(a) &= \begin{bmatrix}\cos a&0&\sin a\\0&1&0\\-\sin a&0&\cos a\end{bmatrix}
\end{aligned}
$$

$R_x$ has the pattern of $R_z$, moved to the other corner. $R_y$ is the one that looks wrong. Its minus sign sits at the lower left, where the other two have theirs at the upper right, and it's tempting to "fix" it. Don't. The signs are the ones you just found.

```problem
id: body-to-ned
level: 1
quick: true
params:
  psi: {range: [15, 165], step: 5}
  xb: {range: [0.5, 3], step: 0.1}
  yb: {range: [0.2, 1.5], step: 0.1}
derived:
  north: cosd(psi) * xb - sind(psi) * yb
  north_shown: round(north, 9)
  east: sind(psi) * xb + cosd(psi) * yb
require: abs(east) >= 0.1
prompts:
  - |
    A star tracker is mounted ${{xb}}\,\text{m}$ forward of the center of mass and ${{yb}}\,\text{m}$ to the right, in body axes. The vehicle is level, with a yaw (heading) of ${{psi}}^\circ$, so $R = R_z({{psi}}^\circ)$. How far east of the center of mass is the tracker (negative if it's to the west)?
  - |
    A level vehicle has heading ${{psi}}^\circ$, which means $R = R_z({{psi}}^\circ)$. A point on it has body coordinates $({{xb}}, {{yb}}, 0)\,\text{m}$. What's its east coordinate relative to the center of mass?
answer: east
unit: m
hint: The east component is the second row of $R_z$ times the body vector.
solution: |
  We have body components and want reference components, so it's $\mathbf v_{\text{ref}} = R_z(\psi)\,\mathbf v_b$. East is the second reference axis, so we only need the second row of $R_z$, which is $(\sin\psi,\ \cos\psi,\ 0)$:

  $$E = \sin({{psi}}^\circ)\times{{xb}} + \cos({{psi}}^\circ)\times{{yb}} = {{east:3}}\,\text{m}$$

  (The north coordinate comes out as ${{north_shown:3}}\,\text{m}$. The length $\sqrt{N^2+E^2}$ is still $\sqrt{ {{xb}}^2 + {{yb}}^2 }$, as it has to be, because a rotation doesn't change lengths.)
```

```problem
id: wind-in-body
level: 1
params:
  psi: {range: [10, 80], step: 5}
  w: {range: [4, 20], step: 1}
derived:
  u: cosd(psi) * w
  v: -sind(psi) * w
prompt: |
  A wind of ${{w}}\,\text{m/s}$ blows *toward* the north. The vehicle is level with heading $\psi = {{psi}}^\circ$ (nose ${{psi}}^\circ$ east of north). What is the wind's component along the body $y$ axis (positive out of the right side)?
answer: v
unit: m/s
abs: 0.15
hints:
  - We have reference components and want body components, so it's $R^{\mathsf T}$ we need.
  - The second row of $R_z(\psi)^{\mathsf T}$ is the second column of $R_z(\psi)$, $(-\sin\psi,\ \cos\psi,\ 0)$.
solution: |
  This time we're going the other way, from reference components to body components, so it's $\mathbf v_b = R^{\mathsf T}\mathbf v_{\text{ref}}$ with $\mathbf v_{\text{ref}} = ({{w}}, 0, 0)$. The body $y$ component is the body $y$ axis, which is the second column of $R_z(\psi)$, dotted with the wind:

  $$v_y = (-\sin\psi,\ \cos\psi,\ 0)\cdot({{w}}, 0, 0) = -{{w}}\sin {{psi}}^\circ = {{v:3}}\,\text{m/s}$$

  The sign is negative, and it's worth checking that against the picture. The nose has turned east, so the right side faces south-east, and a northward wind arrives from the right and pushes toward the left. Sign errors of this kind are the commonest bug in attitude code.
```

## Order matters

Lay a book flat on the table. Give it a quarter turn about its spine and then a quarter turn about its bottom edge, and look at how it sits. Now put it back and make the same two turns in the other order. It ends up sitting differently.

The matrices say the same thing. Two rotations one after the other compose by matrix multiplication, and matrix multiplication doesn't commute, so we shouldn't expect rotations to either.

If the order matters, we'd better know which order to multiply in, and that depends on a detail that's easy to skip past: what is the second rotation about? In flight work it's almost always one of the vehicle's *own* axes, as they stand after the previous turn. A list of turns of that kind is a [[rotation-sequence]].

Let's follow a vector through two of them. Call the first rotation $R_1$. On its own it's the attitude after one turn, so it takes components along the once-turned axes out to the reference frame. The second rotation, $R_2$, is a turn about one of those once-turned axes, so it's described relative to them: it takes components along the final body axes to components along the once-turned ones. A vector we know in final body components gets $R_2$ first, and then $R_1$ carries the result out to the reference frame:

$$\mathbf v_{\text{ref}} = R_1\,(R_2\,\mathbf v_b)$$

$R_2$ sits next to the vector and $R_1$ on the outside. A third turn about the newest axes goes on the right again, for the same reason, so

$$R = R_1\,R_2\,R_3 \qquad \text{(body-axis rotations, written in the order applied)}$$

That's convenient. For turns about body axes, you write the matrices from left to right in the order the turns are made. A rotation about a fixed *reference* axis multiplies on the left instead.

:::think
A rocket starts aligned with NED: nose north, belly down. In sequence A it yaws $+90°$ about the body $z$ axis and then pitches $+90°$ about the (new) body $y$ axis. Sequence B has the same two turns with the pitch first. Where does the nose point at the end of each?

---

Take sequence A first. A yaw of $+90°$ about "down" turns the nose from north to east (right-hand rule, with the thumb pointing down). The right side now faces south. A pitch of $+90°$ about that axis lifts the nose, so it ends pointing **up**.

In sequence B the pitch comes first, so after one turn the nose points up and the belly points north. The yaw of $+90°$ is now about the belly axis, and the belly axis points north, so the nose swings from up to **east** and ends level.

Let's see that the matrices agree. The nose is the first column of $R$, which is $R$ times $(1,0,0)^{\mathsf T}$. For A, $R_z(90°)R_y(90°)$ has first column $R_z(90°)\,(0,0,-1)^{\mathsf T} = (0,0,-1)$, which is up, since the third axis is down. For B, $R_y(90°)R_z(90°)$ has first column $R_y(90°)\,(0,1,0)^{\mathsf T} = (0,1,0)$, which is east.
:::

The same two angles have produced two different attitudes. So a set of three angles means nothing until we've also said what order they're applied in, and whether the axes are body axes or reference axes. That's why the specification of any attitude interface names its sequence.

```problem
id: order-matters
type: self
level: 2
prompt: |
  A colleague's simulation stores attitude as three angles and applies them as `R = Rx(roll) · Ry(pitch) · Rz(yaw)`. Yours uses `R = Rz(yaw) · Ry(pitch) · Rx(roll)`. You both feed in yaw = 30°, pitch = 20°, roll = 10° and get different nose directions. Who has the bug? Explain in two or three sentences.
rubric:
  - Neither is necessarily wrong, because they are different rotation sequences (1-2-3 against 3-2-1)
  - Rotations do not commute, so the same three angles in a different order give a different attitude
  - The fix is to agree on the sequence (and on body or reference axes) at the interface, not to change the numbers
solution: |
  Possibly neither of you. The two expressions are different rotation sequences, and because rotations in three dimensions don't commute, the same three angles give different matrices. A set of Euler angles only means something together with its sequence, so the real bug is an interface that passes angles around without saying which convention they belong to. The two programs should agree on one (this course uses 3-2-1, yaw then pitch then roll about body axes) or, better, pass a quaternion or a DCM instead.
```

```problem
id: bracket-cut-backwards
level: 3
params:
  a: {range: [25, 45], step: 5}
  b: {range: [25, 45], step: 5}
  tol: {choice: [5, 7, 9]}
derived:
  aN: cosd(a) * cosd(b)
  aE: sind(a) * cosd(b)
  aD: -sind(b)
  bN: cosd(b) * cosd(a)
  bE: sind(a)
  bD: -sind(b) * cosd(a)
  dot: aN * bN + aE * bE + aD * bD
  err: acosd(dot)
  over: err - tol
require: abs(over) > 0.4
prompt: |
  A small thruster sits in a metal block on the side of a spacecraft. In the drawing the block starts out lined up with the body axes, with the thruster along $x$. Then it's turned by ${{a}}^\circ$ about its own $z$ axis, and after that by ${{b}}^\circ$ about its own $y$ axis, as that axis stands after the first turn.

  The shop has made one with the right angles in the wrong order: first ${{b}}^\circ$ about its $y$ axis, then ${{a}}^\circ$ about its own new $z$ axis. A new block takes three weeks. The attitude controller has been shown to cope with a thruster up to ${{tol}}^\circ$ off its line.

  By how many degrees is this one over that limit? Make it negative if the block can be used.
answer: over
unit: °
abs: 0.15
hints:
  - Where does the thruster point in each block? It started along $(1, 0, 0)$.
  - Turns about the block's own axes multiply from left to right in the order they're made. You only need the first column of each product.
solution: |
  What matters is where the thruster points, so find that direction for each block and compare. The thruster starts along $(1, 0, 0)$, so its final direction is the first column of the block's rotation matrix.

  As drawn, the matrix is $R_z({{a}}^\circ)R_y({{b}}^\circ)$. The matrix on the right acts first and gives $(\cos {{b}}^\circ, 0, -\sin {{b}}^\circ)$, and then $R_z$ swings the horizontal part around:

  $$\hat{\mathbf d} = (\cos {{a}}^\circ\cos {{b}}^\circ,\ \sin {{a}}^\circ\cos {{b}}^\circ,\ -\sin {{b}}^\circ) \approx ({{aN:.4f}},\ {{aE:.4f}},\ {{aD:.4f}})$$

  As made, it's $R_y({{b}}^\circ)R_z({{a}}^\circ)$. Now $R_z$ acts first and gives $(\cos {{a}}^\circ, \sin {{a}}^\circ, 0)$, and $R_y$ tips only the $x$ part:

  $$\hat{\mathbf m} = (\cos {{b}}^\circ\cos {{a}}^\circ,\ \sin {{a}}^\circ,\ -\sin {{b}}^\circ\cos {{a}}^\circ) \approx ({{bN:.4f}},\ {{bE:.4f}},\ {{bD:.4f}})$$

  Both are unit vectors, so their dot product, ${{dot:.5f}}$, is the cosine of the angle between them, and that angle is ${{err:.2f}}^\circ$. Against a limit of ${{tol}}^\circ$ that's ${{over:.2f}}^\circ$ over, or inside if it's negative.

  The block as a whole is turned from the drawing by more than this. Most of the difference is a roll about the thruster's own line, and a round nozzle doesn't care about that. A camera in the same block would.
```

## Yaw, pitch and roll

Nine numbers with six constraints is a clumsy way to tell a person which way a vehicle is pointing. Three numbers are the minimum for three degrees of freedom, and the most familiar three are [[euler-angles]], the angles of three successive rotations about coordinate axes. The aerospace standard is the 3-2-1 sequence (axis $z$, then $y$, then $x$) called [[yaw-pitch-roll]]. Starting from alignment with NED, the vehicle turns through

1. the yaw $\psi$ about body $z$ (the heading, measured from north toward east),
2. the pitch $\theta$ about the new body $y$ (positive nose up),
3. the roll $\phi$ about the new body $x$ (positive right side down).

The figure draws the three steps. Each turn is about an axis of the vehicle as it stands after the turns before it, and the other two axes get carried along.

::figure[The 3-2-1 sequence. Each step turns about one of the rocket's own axes (in color), as that axis stands after the steps before it.]{src="figures/rotations-3d-yaw-pitch-roll.svg" alt="Four small drawings of the same rocket. First it is aligned with north, east and down. Then it yaws about its own belly axis, so the nose swings from north toward east. Then it pitches nose-up about its new right-side axis. Finally it rolls about its new nose axis. In each step the axis turned about is colored and the others are carried along."}

These are turns about body axes, so by the rule of the last section the matrices go from left to right in the order applied:

$$R = R_z(\psi)\,R_y(\theta)\,R_x(\phi)$$

Before we multiply all of that out, let's find one column of it, the first, because it's the one we use most. It's where the nose ends up. The nose starts along $(1, 0, 0)$, and the three matrices act on that one at a time, the rightmost first.

:::think
Send $(1, 0, 0)$ through the roll, then the pitch, then the yaw. How far north does the nose point when all three are done? That's the top entry of the first column.

```formula
lhs: R_{11}
answer: cos(ps) * cos(th)
vars: [ps, th, ph]
symbols: {ps: \psi, th: \theta, ph: \phi}
catch:
  - answer: cos(ps)
    say: That's right for a level nose. What has the pitch done to the part of the nose that lies along the horizon?
  - answer: sin(ps) * cos(th)
    say: That's how far east it points.
  - answer: cos(ps) * cos(th) * cos(ph)
    say: The roll is a turn about the nose. Does it move the nose?
```

---

The roll gets the nose first. It's a turn about the nose, and it leaves the nose alone. Next the pitch tips it up to $(\cos\theta, 0, -\sin\theta)$, where the "down" component is negative because nose-up is positive. Then the yaw turns that about the vertical, swinging its horizontal part from north toward east by $\psi$ and leaving its vertical part as it was:

$$\begin{bmatrix}1\\0\\0\end{bmatrix} \;\xrightarrow{\;R_x(\phi)\;}\; \begin{bmatrix}1\\0\\0\end{bmatrix} \;\xrightarrow{\;R_y(\theta)\;}\; \begin{bmatrix}\cos\theta\\0\\-\sin\theta\end{bmatrix} \;\xrightarrow{\;R_z(\psi)\;}\; \begin{bmatrix}\cos\psi\cos\theta\\\sin\psi\cos\theta\\-\sin\theta\end{bmatrix}$$

So the north component is $\cos\psi\cos\theta$.
:::

The other two columns come from sending $(0, 1, 0)$ and $(0, 0, 1)$ through the same three matrices, and side by side they make

$$R = \begin{bmatrix} c_\psi c_\theta & c_\psi s_\theta s_\phi - s_\psi c_\phi & c_\psi s_\theta c_\phi + s_\psi s_\phi \\ s_\psi c_\theta & s_\psi s_\theta s_\phi + c_\psi c_\phi & s_\psi s_\theta c_\phi - c_\psi s_\phi \\ -s_\theta & c_\theta s_\phi & c_\theta c_\phi \end{bmatrix}$$

with $c_\psi = \cos\psi$, $s_\psi = \sin\psi$ and so on. I wouldn't memorize this, and nobody multiplies it out by hand more than once.

There are two things to read in the full matrix. The first column, the nose, is $(c_\psi c_\theta,\ s_\psi c_\theta,\ -s_\theta)$. That's a direction with heading $\psi$ and elevation $\theta$, and the roll doesn't appear in it, as we just saw. The other is the bottom row, which has no $\psi$ in it anywhere. The bottom row is the "down" component of each body axis, and a turn about the vertical can't change how anything is tilted relative to down.

Those simple entries are what let us go the other way, from a matrix back to the angles. The corner entry $R_{31} = -\sin\theta$ gives the pitch at once. In the first column, $R_{21} = s_\psi c_\theta$ and $R_{11} = c_\psi c_\theta$ share the factor $\cos\theta$, so it cancels in their ratio and leaves $\tan\psi$. In the bottom row, $R_{32} = c_\theta s_\phi$ and $R_{33} = c_\theta c_\phi$ share the same factor, and their ratio is $\tan\phi$:

$$\theta = -\arcsin R_{31}, \qquad \psi = \operatorname{atan2}(R_{21}, R_{11}), \qquad \phi = \operatorname{atan2}(R_{32}, R_{33})$$

Why atan2 and not an ordinary arctangent of the ratio? Because the ratio throws away information. Change the sign of both entries and the ratio is the same, so a plain $\arctan$ can't tell $30°$ from $-150°$. The two-argument arctangent looks at the two signs separately and gets the quadrant right.

And notice the condition we slipped past. Canceling $\cos\theta$ is allowed only while it isn't zero. At $\theta = \pm 90°$ all four of those entries vanish and the ratios become $0/0$, which is the first sign of the trouble in the next section.

The figure below draws the angles the way an inertial platform of the 1960s realized them, as three nested gimbals, one for each angle: two rings, and the rocket turning inside the inner one. Move the sliders. Then keep the same angles, change the order, and watch the rocket end up somewhere else.

::widget{name="euler-angles"}

```problem
id: roll-from-dcm
level: 2
params:
  th: {range: [-60, 60], step: 5}
  ph: {range: [-160, 160], step: 10}
require: abs(ph) >= 20
derived:
  r31: -sind(th)
  r32: cosd(th) * sind(ph)
  r33: cosd(th) * cosd(ph)
  r33_shown: round(r33, 9)
  roll: deg(atan2(r32, r33))
  pitch: -asind(r31)
prompt: |
  A navigation system reports the bottom row of the attitude matrix (3-2-1 convention) as
  $$R_{31} = {{r31:4}}, \quad R_{32} = {{r32:4}}, \quad R_{33} = {{r33_shown:4}}$$
  What is the roll angle, in degrees, between $-180°$ and $180°$?
answer: roll
unit: °
abs: 0.5
hints:
  - The bottom row is $(-\sin\theta,\ \cos\theta\sin\phi,\ \cos\theta\cos\phi)$.
  - The ratio of the last two entries gives $\tan\phi$, but you need the signs of both to find the quadrant.
solution: |
  The bottom row is $(-s_\theta,\ c_\theta s_\phi,\ c_\theta c_\phi)$. Start with the pitch, because we need to know the sign of $\cos\theta$: $\theta = -\arcsin({{r31:4}}) = {{pitch:3}}^\circ$, so $\cos\theta > 0$ and it doesn't change the signs of the other two entries. Then

  $$\phi = \operatorname{atan2}(R_{32}, R_{33}) = \operatorname{atan2}({{r32:4}},\ {{r33_shown:4}}) = {{roll:3}}^\circ$$

  If $R_{33} < 0$, the vehicle is rolled more than $90°$ from upright, and a plain $\arctan(R_{32}/R_{33})$ would have put it $180°$ off.
```

```problem
id: nose-north-angle
level: 2
params:
  psi: {range: [10, 170], step: 10}
  th: {range: [10, 80], step: 5}
derived:
  c: cosd(psi) * cosd(th)
  ang: acosd(c)
  c_shown: round(c, 9)
prompt: |
  A vehicle has yaw $\psi = {{psi}}^\circ$ and pitch $\theta = {{th}}^\circ$ (3-2-1 sequence; the roll doesn't matter here). What is the angle between its nose and due north?
answer: ang
unit: °
abs: 0.5
hints:
  - The nose is the first column of $R$, and north is $(1, 0, 0)$.
solution: |
  The nose direction is the first column of $R$, $(c_\psi c_\theta,\ s_\psi c_\theta,\ -s_\theta)$. Both it and north, $(1,0,0)$, are unit vectors, so their dot product is the cosine of the angle between them, and the dot product just picks out the first entry:

  $$\cos\beta = \cos {{psi}}^\circ\,\cos {{th}}^\circ = {{c_shown:4}} \qquad\Longrightarrow\qquad \beta = {{ang:.1f}}^\circ$$

  This is a direction cosine in the literal sense. It's the $(1,1)$ entry of the DCM.
```

```problem
id: r32-expression
type: expression
level: 1
vars: {th: [-1.2, 1.2], ph: [-3, 3]}
prompt: |
  In the 3-2-1 convention, write $R_{32}$, the "down" component of the body $y$ axis (the right side), in terms of the pitch $\theta$ and the roll $\phi$. Check it against the picture: when does the right side point down?
lhs: R_{32}
answer: cos(th) * sin(ph)
answerTex: \cos\theta\,\sin\phi
symbols: {th: \theta, ph: \phi}
catch:
  - {answer: sin(ph), say: "That's right with the nose level. Now stand the rocket on its tail and roll it. Does the right side ever point down?"}
  - {answer: cos(th) * cos(ph), say: "That's the belly axis. With no roll, where does the right side point?"}
solution: |
  Before the roll, the right side lies along the yawed and pitched $y$ axis, and that axis is horizontal, because neither a yaw nor a pitch tips it. Rolling by $\phi$ tips it by $\sin\phi$ toward the pitched belly axis, whose down component is $\cos\theta$:

  $$R_{32} = \cos\theta\,\sin\phi$$

  Now the check. At $\phi = 90°$ with the nose level, the right side points straight down and $R_{32} = 1$.
```

```problem
id: sun-in-the-tracker
level: 2
params:
  psi: {range: [0, 350], step: 10}
  th: {range: [10, 40], step: 5}
  ph: {range: [-50, -20], step: 5}
  off: {range: [-40, 40], step: 5}
  el: {range: [10, 60], step: 5}
  lim: {choice: [25, 30, 35, 40]}
derived:
  az: mod(psi + 90 + off, 360)
  sN: round(cosd(el) * cosd(az), 4)
  sE: round(cosd(el) * sind(az), 4)
  sD: round(-sind(el), 4)
  yN: cosd(psi) * sind(th) * sind(ph) - sind(psi) * cosd(ph)
  yE: sind(psi) * sind(th) * sind(ph) + cosd(psi) * cosd(ph)
  yD: cosd(th) * sind(ph)
  c: sN * yN + sE * yE + sD * yD
  ang: acosd(c)
  spare: ang - lim
require: [ang > 8, abs(spare) > 1.5]
prompt: |
  This one is half done, and you finish it.

  An upper stage is coasting, and its star tracker looks straight out of its right side. The tracker is blinded if the Sun comes within ${{lim}}^\circ$ of its line of sight. The stage's attitude is yaw ${{psi}}^\circ$, pitch ${{th}}^\circ$ and roll ${{ph}}^\circ$, relative to north–east–down. The Sun is ${{el}}^\circ$ above the horizon at an azimuth of ${{az}}^\circ$, measured from north toward east. How many degrees does the tracker have to spare? Make it negative if it's blinded.

  **First,** write the Sun's direction as a unit vector. A share $\cos {{el}}^\circ$ of it lies along the horizon, and the azimuth splits that between north and east. The Sun is up, so its down component is negative:

  $$\hat{\mathbf s} = (\cos {{el}}^\circ\cos {{az}}^\circ,\ \cos {{el}}^\circ\sin {{az}}^\circ,\ -\sin {{el}}^\circ) \approx ({{sN:.4f}},\ {{sE:.4f}},\ {{sD:.4f}})$$

  **Second,** the tracker looks along the stage's $y$ axis, and the attitude matrix has the body axes in its columns.

  **Third,** work out the column you need, and find the angle between the two directions.
answer: spare
unit: °
abs: 0.5
hints:
  - The body $y$ axis is the second column of $R$, $(c_\psi s_\theta s_\phi - s_\psi c_\phi,\ s_\psi s_\theta s_\phi + c_\psi c_\phi,\ c_\theta s_\phi)$.
  - The dot product of two unit vectors is the cosine of the angle between them.
solution: |
  The body $y$ axis in north, east and down components is the second column of the yaw-pitch-roll matrix:

  $$\hat{\mathbf y}_b = (c_\psi s_\theta s_\phi - s_\psi c_\phi,\ s_\psi s_\theta s_\phi + c_\psi c_\phi,\ c_\theta s_\phi) \approx ({{yN:.4f}},\ {{yE:.4f}},\ {{yD:.4f}})$$

  Its down component is negative, so with its left side rolled down the stage has the tracker looking up, at the sky. Now dot it with the Sun's direction:

  $$\cos\beta = ({{sN:.4f}})({{yN:.4f}}) + ({{sE:.4f}})({{yE:.4f}}) + ({{sD:.4f}})({{yD:.4f}}) \approx {{c:.4f}}$$

  So the Sun is $\beta \approx {{ang:.1f}}^\circ$ from the line of sight, and with a limit of ${{lim}}^\circ$ there are ${{spare:.1f}}^\circ$ to spare. If that's negative, the cheapest cure is usually a roll, because it moves the tracker and leaves the nose where it was.
```

```problem
id: level-from-gravity
level: 3
params:
  th: {range: [12, 62], step: 1}
  ph: {range: [-170, 170], step: 5}
  tl: {range: [88, 89], step: 0.25}
  b: {choice: [0.01, 0.02, 0.03]}
derived:
  fx: round(9.81 * sind(th), 3)
  fy: round(-9.81 * cosd(th) * sind(ph), 3)
  fz: round(-9.81 * cosd(th) * cosd(ph), 3)
  my: -fy
  mz: -fz
  pitch: asind(fx / 9.81)
  roll: deg(atan2(my, mz))
  left: 9.81 * cosd(tl)
  err: deg(atan(b / left))
require: [abs(ph) >= 15, abs(abs(ph) - 90) >= 5]
prompt: |
  A small launcher lies on the arm that raises it to the vertical, and the arm has stopped partway up. The navigation unit inside has just been switched on. It has to find out how it's sitting before it can be trusted with anything else, and all it has to go on is its three accelerometers, one along each body axis.

  You know from [sensors](lesson:sensors) what an accelerometer at rest reads: the push that holds it up, which is $g$, straight up.
steps:
  - ask: |
      The rocket has yaw $\psi$, pitch $\theta$ and roll $\phi$, relative to north–east–down. What does the accelerometer along the nose read?
    lhs: f_x
    answer: g * sin(th)
    vars: {g: [9, 10], ps: [-3, 3], th: [-1.4, 1.4], ph: [-3, 3]}
    symbols: {ps: \psi, th: \theta, ph: \phi}
    catch:
      - {answer: -g * sin(th), say: "Stand the rocket on its tail. The push comes from below and goes along the nose, so which sign should this have?"}
      - {answer: g * cos(th), say: "Lay the rocket level. The push is then square to the nose, so what should this accelerometer read?"}
      - {answer: sin(th), say: "That's how much of the push lies along the nose, as a fraction. How big is the push?"}
    hints:
      - Write the push in north, east and down components first.
      - Going from reference components to body components takes $R^{\mathsf T}$, which means a dot product with each column of $R$.
    solution: |
      The push is $g$ straight up, and "down" is the third axis, so in reference components it's $(0, 0, -g)$. To get body components we dot it with each body axis, which is each column of $R$. Only the bottom row of $R$ is touched, $(-\sin\theta,\ \cos\theta\sin\phi,\ \cos\theta\cos\phi)$, so

      $$f_x = g\sin\theta, \qquad f_y = -g\cos\theta\sin\phi, \qquad f_z = -g\cos\theta\cos\phi$$

      The yaw isn't in any of them. Turning around the vertical doesn't change how you sit relative to it, so no accelerometer will ever tell this unit which way is north.
  - ask: |
      The unit reads

      $$f_x = {{fx:.3f}}, \quad f_y = {{fy:.3f}}, \quad f_z = {{fz:.3f}}\ \text{m/s}^2$$

      What's the rocket's pitch? Take $g = 9.81\,\text{m/s}^2$.
    answer: pitch
    unit: °
    abs: 0.2
    solution: |
      $$\theta = \arcsin\frac{f_x}{g} = \arcsin\frac{ {{fx:.3f}} }{9.81} \approx {{pitch:.1f}}^\circ$$
  - ask: |
      And its roll, between $-180^\circ$ and $180^\circ$?
    answer: roll
    unit: °
    abs: 0.4
    hints:
      - The other two readings are $f_y = -g\cos\theta\sin\phi$ and $f_z = -g\cos\theta\cos\phi$. What do they have in common?
      - Mind the quadrant. Both have a minus sign in front.
    solution: |
      Divide one reading by the other and $g\cos\theta$ cancels, but the ratio alone can't tell us the quadrant, so use the two-argument arctangent and feed it $\sin\phi$ and $\cos\phi$ with their own signs:

      $$\phi = \operatorname{atan2}(-f_y, -f_z) = \operatorname{atan2}({{my:.3f}},\ {{mz:.3f}}) \approx {{roll:.1f}}^\circ$$

      Forget the two minus signs and the answer is half a turn off.
  - ask: |
      The arm goes on and stops at a pitch of ${{tl}}^\circ$, and the unit works out the roll again in the same way. The accelerometers have a small error in them by now. The reading across the rocket, $f_y$ and $f_z$ taken together as one vector, is off by ${{b}}\,\text{m/s}^2$, at right angles to what it should be. By how many degrees is the roll wrong?
    answer: err
    unit: °
    tolerance: 0.05
    hints:
      - How much of the push is still across the rocket, now that it's nearly upright?
    solution: |
      The roll is the direction of the vector $(f_y, f_z)$, and its length is $g\cos\theta$. That was most of $g$ when the rocket lay flat. Now it's

      $$9.81 \times \cos {{tl}}^\circ \approx {{left:.3f}}\,\text{m/s}^2$$

      An error of ${{b}}$ at right angles to it turns its direction by $\arctan({{b}}/{{left:.3f}}) \approx {{err:.1f}}^\circ$.

      Lying flat, the same error would have been worth less than two tenths of a degree. As the rocket comes upright there's less and less gravity across it, and at exactly $90^\circ$ there's none, and the roll can't be found this way at all. So I'd take the roll while the arm is still low and let the gyros carry it from there.
```

```problem
id: camera-out-the-side
level: 3
params:
  psi: {range: [0, 350], step: 10}
  th: {range: [-40, 40], step: 5}
  ph: {range: [-65, 65], step: 5}
derived:
  yD: cosd(th) * sind(ph)
  nD: -yD
  pitch: asind(yD)
require: [abs(th) >= 20, abs(ph) >= 25]
prompt: |
  A star camera is bolted inside a stage so that it looks straight out of the stage's right side, with the bottom of its picture toward the stage's belly. It came with its own software, and that knows nothing about the stage. It treats the camera as a vehicle of its own, with $x$ along the line of sight, $y$ to the right and $z$ toward the bottom of the picture, and it reports the camera's attitude relative to north–east–down:

  yaw ${{psi}}^\circ$, pitch ${{th}}^\circ$, roll ${{ph}}^\circ$ (yaw, then pitch, then roll).

  What is the pitch of the stage?
answer: pitch
unit: °
abs: 0.4
hints:
  - Which of the camera's three axes lies along the stage's nose, and does it point the same way?
  - You need how far down the stage's nose points. The camera's matrix has the camera's axes in its columns.
solution: |
  The pitch of the stage is about where its nose points, so look for the nose among the camera's axes. The camera's $x$ is the stage's right side, and the camera's $z$ is the stage's belly. Its $y$ axis has to complete a right-handed set, $\hat{\mathbf z}\times\hat{\mathbf x}$, and the belly axis crossed with the right-side axis points to the *tail*. (Picture it: you're looking out of the right-hand window, so what's on your right is behind you.) So the nose is minus the camera's $y$ axis.

  Now, how far down does that axis point? The camera's matrix is $R_z(\psi)R_y(\theta)R_x(\phi)$, its second column is the camera's $y$ axis, and the bottom entry of that column is

  $$\cos\theta\sin\phi = \cos({{th}}^\circ)\sin({{ph}}^\circ) \approx {{yD:.4f}}$$

  The nose has the opposite, ${{nD:.4f}}$. For the stage's own matrix that entry is $R_{31} = -\sin\theta_{\text{stage}}$, so

  $$\theta_{\text{stage}} = \arcsin({{yD:.4f}}) \approx {{pitch:.1f}}^\circ$$

  The yaw isn't needed. It would be tempting to say that the camera's roll *is* the stage's pitch, since the two axes are the same line, and that's nearly right as long as the camera looks close to the horizon. At a camera pitch of ${{th}}^\circ$ it isn't.
```

## Gimbal lock

Put the figure back in the order yaw → pitch → roll, set the pitch to $90°$, and move the yaw slider, then the roll slider. Compare what the two of them do to the rocket. Then let's see what the matrix makes of it.

:::think
In the yaw-pitch-roll matrix the middle entry of the top row is

$$R_{12} = c_\psi s_\theta s_\phi - s_\psi c_\phi$$

Set the pitch to $90°$ and simplify what's left to a single sine or cosine.

```formula
lhs: R_{12}
answer: sin(ph - ps)
vars: [ph, ps]
symbols: {ph: \phi, ps: \psi}
catch:
  - answer: sin(ps - ph)
    say: Check the sign. With no yaw at all, the entry is just the sine of the roll.
  - answer: sin(ph + ps)
    say: The two terms have a minus sign between them. Which identity is that?
  - answer: cos(ph - ps)
    say: Try it with both angles zero. What does the entry come to?
```

---

With $s_\theta = 1$ the entry is $s_\phi c_\psi - c_\phi s_\psi$, and that's the sine of a difference, $\sin(\phi - \psi)$.

Now the rest of the matrix. With $c_\theta = 0$, every entry that carries a factor $c_\theta$ vanishes, which empties the first column and the bottom row except for the corner, $-s_\theta = -1$. The four entries that are left each lose their $s_\theta$, and they pair up into two identities: $R_{12} = \sin(\phi - \psi)$, as we have it, and $R_{13} = c_\psi c_\phi + s_\psi s_\phi = \cos(\phi - \psi)$, and likewise in the second row. So

$$R\big|_{\theta = 90°} = \begin{bmatrix} 0 & \sin(\phi - \psi) & \cos(\phi - \psi) \\ 0 & \cos(\phi - \psi) & -\sin(\phi - \psi) \\ -1 & 0 & 0 \end{bmatrix}$$

Only the difference $\phi - \psi$ appears. The matrix depends on the yaw and the roll through that one combination, so turning one is indistinguishable from turning the other.

The geometry says the same thing more directly. The pitch has put the nose straight up. The yaw turns the vehicle about the vertical, and the roll turns it about the nose, which is now the same line. Two of our three angles are rotations about one axis, so they merge into a single turn (by $\phi - \psi$, because the yaw axis points down and the nose points up), and one degree of freedom has gone: no small change of the three angles can turn the nose sideways in the direction that the yaw axis used to provide.
:::

Three angles are left doing the work of two. This is [[gimbal-lock]], and the name comes from hardware, where it was literal. The drawing shows how.

::figure[A three-ring gimbal, the hardware that Euler angles describe. At a pitch of 90° the roll axis falls onto the yaw axis and the outer and middle rings lie in one plane, so no ring can turn the vehicle about the remaining horizontal axis.]{src="figures/rotations-3d-gimbal-lock.svg" alt="Two drawings of a three-ring gimbal holding a rocket. Left, at a general attitude: the outer ring turns about the vertical (yaw), the middle ring about a horizontal axis (pitch), the inner ring about the rocket's nose (roll), and the three axes point in three different directions. Right, with the pitch at 90 degrees: the nose points straight up, the roll axis lies along the yaw axis, and the outer and middle rings lie in the same plane, so two rings now give the same motion and one direction of turning is lost."}

A gimbaled inertial platform is a small table that the rings are supposed to keep pointing the same way in space while the vehicle turns around it. When the outer and inner gimbal axes line up, there's a rotation of the vehicle that no ring can absorb. The rings can't follow a rotation about the missing axis, so the platform gets dragged around with the vehicle and loses its reference.

In software there are no rings to jam, but the singularity is still there. At $\theta = \pm 90°$ the angles aren't unique, as we've just seen. And close to it things are nearly as bad, because we'll find in [angular velocity](lesson:angular-velocity-kinematics) that the angle rates needed to follow a perfectly smooth motion grow as $1/\cos\theta$.

You might hope to cure this by choosing a different sequence, and you can't. The fault doesn't lie with 3-2-1 in particular. *Every* sequence of three angles has a singular attitude somewhere. That comes from the topology of the rotations themselves, and I won't try to prove it here. The most any choice of sequence can do is move the singularity to an attitude we never fly.

:::rule[What engineers do]
- Euler angles are almost never used as the internal state of an attitude estimator or controller. The state is a quaternion (next lesson) or a DCM.
- Yaw, pitch and roll are computed only for displays, logs and commands that people read.
- A rocket on the pad, described in NED, *is* at pitch $90°$. Launch-vehicle guidance either uses a reference frame in which the vertical isn't singular, or works in quaternions throughout.
:::

:::aside[A fourth gimbal for Christmas]
Apollo's inertial platform had only three gimbals, to keep it small and simple, so the guidance computer lit a warning when the middle gimbal angle passed $70°$ and froze the platform at $85°$. Crews had to fly around the forbidden attitudes and, after a lock, realign the platform on stars. During Apollo 11, Michael Collins joked about asking for a fourth gimbal for Christmas. Later inertial platforms added one, and strapdown systems using quaternions got rid of the problem altogether.
:::

```problem
id: gimbal-lock-equivalent
level: 3
params:
  psi1: {range: [-60, 60], step: 5}
  phi1: {range: [-60, 60], step: 5}
  psi2: {range: [-60, 60], step: 5}
require: abs(psi2 - psi1) >= 15
derived:
  d: phi1 - psi1
  phi2: phi1 - psi1 + psi2
prompt: |
  A vehicle points straight up: pitch $\theta = 90°$ in the 3-2-1 convention, with yaw $\psi = {{psi1}}^\circ$ and roll $\phi = {{phi1}}^\circ$. A second set of angles has the same pitch but a yaw of $\psi = {{psi2}}^\circ$. What roll angle makes it the *identical* attitude?
answer: phi2
unit: °
abs: 0.5
hints:
  - At $\theta = 90°$ the matrix depends on the yaw and the roll only through one combination.
solution: |
  At $\theta = 90°$, $R$ depends on the two angles only through $\phi - \psi$, so two sets of angles are the same attitude when that difference is the same. The first set has $\phi - \psi = {{phi1}} - ({{psi1}}) = {{d}}^\circ$, and we keep that difference with the new yaw:

  $$\phi_2 = \psi_2 + ({{d}}^\circ) = {{psi2}} + ({{d}}) = {{phi2}}^\circ$$

  We could have picked any yaw at all and found a roll to go with it, so infinitely many sets of angles describe this one attitude. An estimator that has to pick one of them, and then differentiate it, is in trouble.
```

```problem
id: launch-pad-attitude
type: self
level: 2
prompt: |
  A team writes the attitude controller of a vertically launched rocket using yaw, pitch and roll relative to local north–east–down, because "that is what the pilots' displays show". What goes wrong, and when? What would you recommend?
rubric:
  - On the pad and early in the ascent the rocket points up, which is pitch = 90° in this convention, exactly the gimbal-lock singularity
  - Yaw and roll are then not separately defined, and the Euler-angle rates needed to follow small body motions become very large, and infinite at the vertical
  - Recommend a quaternion or DCM as the controller's internal state, converting to angles only for display (or at least a sequence whose singularity lies at an attitude never flown)
solution: |
  The pitch is $90°$ when the nose points straight up, and that's exactly where 3-2-1 angles are singular. So the trouble comes at the very start. On the pad and through the vertical rise, yaw and roll turn the rocket about the same axis and the controller can't tell them apart. Near the vertical, the Euler-angle rates that go with quite modest body rates grow like $1/\cos\theta$, and the controller sees large, noisy angle errors. I'd make the state a quaternion (or a DCM), compute the attitude errors from that, and produce yaw, pitch and roll only for the displays.
```

```problem
id: phantom-roll
level: 2
params:
  psi1: {range: [-70, 70], step: 5}
  phi1: {range: [-60, 60], step: 3}
  jump: {range: [-110, 110], step: 5}
  d: {range: [-14, 14], step: 1}
derived:
  psi2: psi1 + jump
  phi2: phi1 + jump + d
  dphi: abs(phi2 - phi1)
  k1: phi1 - psi1
  k2: phi2 - psi2
  real: abs(d)
require: [abs(jump) >= 40, abs(d) >= 2, abs(psi2) <= 180, abs(phi2) <= 180]
prompt: |
  A launcher left the pad three seconds ago and is going straight up. The screen shows its attitude as yaw, pitch and roll relative to north–east–down, and two readings one second apart were

  | | Yaw | Pitch | Roll |
  |:--|:--:|:--:|:--:|
  | First | ${{psi1}}^\circ$ | $90.0^\circ$ | ${{phi1}}^\circ$ |
  | Second | ${{psi2}}^\circ$ | $90.0^\circ$ | ${{phi2}}^\circ$ |

  An alarm has gone off, because the roll changed by ${{dphi}}^\circ$ in one second. Through how many degrees did the rocket really turn in that second? (Give the size of the turn, without a sign.)
answer: real
unit: °
abs: 0.5
hints:
  - Look at the pitch. How many different ways are there of writing this attitude down?
  - Only one combination of the yaw and the roll means anything here.
solution: |
  The pitch is $90^\circ$, where the yaw and the roll turn the rocket about the same line, and the matrix depends on them only through $\phi - \psi$. So neither number means anything alone. The difference does:

  $$\phi - \psi = {{phi1}} - ({{psi1}}) = {{k1}}^\circ \quad\text{and then}\quad {{phi2}} - ({{psi2}}) = {{k2}}^\circ$$

  The rocket turned about its own upright axis by ${{real}}^\circ$, and the rest of the jump is the software changing its mind about how to share one turn between two angles.

  The alarm ought to watch something that exists at every attitude, such as the roll gyro, which measures the turning directly.
```

```problem
id: move-the-singularity
type: self
level: 3
prompt: |
  Everybody on the project agrees by now that yaw, pitch and roll relative to north–east–down are no use for a rocket on its pad. A colleague has a way out: "Then let's change the order. We'll pitch first, then yaw, then roll, each about the body's own axes. On the pad that's a pitch of 90° and a yaw of zero, and nothing goes wrong there. I've tried it. So we can keep three angles, and nobody has to learn quaternions."

  The rocket flies from Cape Canaveral, due east, into a low circular orbit.

  Write your reply. Say what your colleague has right, find the attitude at which the new angles fail, say when in this flight the rocket gets there, and recommend something.
rubric:
  - The new sequence really is fine on the pad, because now the yaw is the middle angle and it's zero there
  - It fails when the middle angle, the yaw, is ±90°, and then the nose points due east or due west, along the horizon
  - A rocket launched due east pitches over toward exactly that attitude and is close to it at orbit insertion
  - Recommends a quaternion or a matrix as the stored attitude, with angles only for people (or measuring the angles in a frame turned so that the bad attitude is out of the plane of flight)
solution: |
  You're right that it cures the pad. In any set of three body-axis angles it's the middle one that makes the trouble, and in yours the middle one is the yaw, which is zero with the rocket standing up.

  But the trouble has only moved. It now comes when the yaw is $\pm 90^\circ$, where the first and the last turn are about the same line. To see where the nose is then, take the first column of $R_y(\theta)R_z(\psi)R_x(\phi)$, which is $(\cos\theta\cos\psi,\ \sin\psi,\ -\sin\theta\cos\psi)$. With $\psi = 90^\circ$ that's $(0, 1, 0)$ whatever the pitch: level, and pointing due east.

  That's our flight. We leave the pad pointing up and spend eight minutes or so tipping over toward the east, and at insertion the nose is close to the horizon and close to due east. So the angles would go bad during the last part of the burn, at the moment when the pointing matters most. It would have passed every test on the pad.

  Every set of three angles fails somewhere. I'd store the attitude as a quaternion and turn it into angles only for the screens. If we really want angles, we can measure them from a frame of our own instead of from north–east–down, with one axis up and one along the track, and use a pitch in the plane of the flight first and a small yaw out of it second. Then the bad attitude is $90^\circ$ out of the plane, where this rocket never goes unless it's already lost.
```

:::recap
- An attitude can be written as a direction cosine matrix $R$ whose columns are the body axes in reference components: $\mathbf v_{\text{ref}} = R\,\mathbf v_b$ and $\mathbf v_b = R^{\mathsf T}\mathbf v_{\text{ref}}$.
- $R$ is orthogonal with $\det R = +1$; its nine numbers carry three degrees of freedom.
- Rotations about successive body axes multiply on the right, in the order applied, and they do not commute.
- Yaw, pitch and roll (3-2-1) give $R = R_z(\psi)R_y(\theta)R_x(\phi)$; the angles are recovered with $\theta = -\arcsin R_{31}$ and two atan2s.
- Every set of three angles has a gimbal-lock singularity ($\theta = \pm90°$ for 3-2-1), so flight software stores attitude as a matrix or quaternion and keeps the angles for people.
:::
