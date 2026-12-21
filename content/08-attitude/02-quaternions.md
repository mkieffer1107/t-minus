---
id: quaternions
title: Quaternions
summary: Four numbers that represent any orientation without a singularity, and the reason flight software uses them.
minutes: 40
prereqs:
  - rotations-3d
  - complex-numbers
exercises:
  - rotations-3d
objectives:
  - Convert between an axis and angle and a unit quaternion
  - Compose rotations by quaternion multiplication
  - Rotate a vector with a quaternion
  - Explain why flight software prefers quaternions to Euler angles
terms:
  - quaternion
  - axis-angle
  - unit-quaternion
  - quaternion-multiplication
  - slerp
  - double-cover
notes: 'Build from complex numbers as 2-D rotations (callback), then "three imaginary units". q = [cos(θ/2),
  sin(θ/2) n]. Normalization drift. Widget: axis-angle picker showing the quaternion and the rotated body.'
---

In 1843 William Rowan Hamilton was walking along a canal in Dublin with a problem he'd been stuck on for years. Complex numbers multiply pairs of numbers in a way that turns the plane, and he wanted to multiply triples in a way that would turn space. On that walk he saw that triples can't do it, that it takes *four* numbers, and he carved the rule into the stone of the bridge he was passing.

For a long time afterward quaternions were mostly a mathematical curiosity. Today they're the attitude state inside almost every spacecraft, launch vehicle, drone and phone.

They got that job because they get rid of both troubles we ran into in [the last lesson](lesson:rotations-3d). Euler angles have gimbal lock, and a quaternion has no attitude where it fails. A rotation matrix carries nine numbers tied together by six constraints, and a quaternion carries four numbers with one. You do pay something for this: an angle that shows up halved, and a sign that flips when the body turns all the way around. Both look arbitrary when you first meet them, and both come out of one small calculation, which we'll do.

## Three imaginary units

Start from what we already have in the plane. In [complex numbers](lesson:complex-numbers) we turned the plane by $\theta$ by multiplying by $e^{j\theta} = \cos\theta + j\sin\theta$, a number of length 1, and to do one rotation after another we just multiplied the two numbers together. Hamilton wanted exactly that for space: a kind of number you multiply by to rotate, so that composing two rotations is one multiplication.

One imaginary unit isn't enough for that. The algebra that works has three, conventionally called $i$, $j$ and $k$ (they belong to the quaternion, and this $j$ has nothing to do with the $j$ of AC circuits), and they obey

$$i^2 = j^2 = k^2 = ijk = -1$$

Don't look for a derivation of these rules. They're a definition, the one Hamilton cut into the bridge. He chose them so that, as with complex numbers, the length of a product is the product of the lengths, and that's the property we're after, because a number of length 1 can then turn things without stretching them.

A [[quaternion]] is a mixture of all four kinds of number, $q = w + xi + yj + zk$, with $w$, $x$, $y$ and $z$ real. I find it much easier to handle as a scalar and a 3-vector, $q = [\,w,\ \mathbf v\,]$ with $\mathbf v = (x, y, z)$, and that's how we'll write it from here on.

The definition tells us what each unit squares to. To multiply two quaternions we'll also need the mixed products, $ij$ and $jk$ and so on, and those are hidden inside $ijk = -1$.

:::think
Starting from $ijk = -1$, multiply on the left by $i$ to find $jk$, and work out $ij$ in the same way. Then guess: is $ji$ equal to $ij$?

---

Multiplying $ijk = -1$ on the left by $i$ gives $i(ijk) = i^2 jk = -jk$ on one side and $i(-1) = -i$ on the other, so $jk = i$. For $ij$, multiply on the right by $k$ instead: $(ijk)k = ij\,k^2 = -ij$, and that equals $-k$, so $ij = k$. A little more of the same gives $ki = j$. You've seen this pattern before. It's the cross products of $\hat{\mathbf x}, \hat{\mathbf y}, \hat{\mathbf z}$.

Now $ji$. Take $jk = i$ and multiply on the left by $j$: we get $j(jk) = j^2 k = -k$, and that's $ji$. So $ji = -k$, not $k$. The order matters, which would be a nuisance in ordinary arithmetic and is exactly what we want here, because the order of two rotations matters too.
:::

With these products in hand we can multiply any two quaternions. Write each one as a scalar plus a vector, $a + \mathbf a$ and $b + \mathbf b$, and multiply out the brackets. Anything with a scalar in it is ordinary multiplication, and those terms give $ab + a\,\mathbf b + b\,\mathbf a$. The only new thing is the vector times the vector,

$$(a_1 i + a_2 j + a_3 k)(b_1 i + b_2 j + b_3 k)$$

which has nine terms, and they come in two kinds. In three of them a unit meets itself, and since each unit squares to $-1$ they add up to

$$a_1 b_1\,i^2 + a_2 b_2\,j^2 + a_3 b_3\,k^2 = -(a_1 b_1 + a_2 b_2 + a_3 b_3) = -\mathbf a\cdot\mathbf b$$

In the other six, two different units meet, and these go in pairs. Take the two that contain $i$ and $j$: $a_1 b_2\,ij + a_2 b_1\,ji = (a_1 b_2 - a_2 b_1)\,k$, where the minus sign is the $ji = -k$ we just found. That's the $z$ component of $\mathbf a\times\mathbf b$, and the other two pairs give its $x$ and $y$ components in the same way. So a vector times a vector is $-\mathbf a\cdot\mathbf b + \mathbf a\times\mathbf b$, a scalar and a vector at once. Collect all the scalar pieces and all the vector pieces, and the whole rule fits on one line:

:::key[Quaternion multiplication]
$$[\,a,\ \mathbf a\,] \otimes [\,b,\ \mathbf b\,] = \big[\,ab - \mathbf a\cdot\mathbf b,\ \ a\,\mathbf b + b\,\mathbf a + \mathbf a\times\mathbf b\,\big]$$
:::

The dot product is there because $i^2 = -1$, and the cross product because $ij = k$. The cross product is also the only term that changes when you swap the two quaternions, so it's the one that makes the order matter. This rule is called the Hamilton product, and it's the [[quaternion-multiplication]] we'll use all through the course.

We need two more definitions, and then we can rotate something. The conjugate of a quaternion reverses its vector part, $q^* = [\,w,\ -\mathbf v\,]$. Let's see what the rule makes of a quaternion times its own conjugate:

$$q \otimes q^* = [\,w,\ \mathbf v\,]\otimes[\,w,\ -\mathbf v\,] = \big[\,w^2 + \mathbf v\cdot\mathbf v,\ \ -w\,\mathbf v + w\,\mathbf v - \mathbf v\times\mathbf v\,\big] = [\,w^2 + |\mathbf v|^2,\ \mathbf 0\,]$$

The two middle terms cancel and $\mathbf v\times\mathbf v = 0$, so what's left is a plain number, the sum of the four squares. Its square root is the norm, $|q| = \sqrt{w^2 + x^2 + y^2 + z^2}$, the length of $q$ as a vector of four components.

A quaternion with $|q| = 1$ is a [[unit-quaternion]], and for one of those the line above reads $q\otimes q^* = [1, \mathbf 0]$, which is just the number 1. So the inverse of a unit quaternion is its conjugate, and you get it by flipping three signs. The DCM gave us the same convenience, $R^{-1} = R^{\mathsf T}$.

## Axis and angle

Euler's rotation theorem says that any rotation, however many separate turns it was built from, is a single turn by some angle $\theta$ about some axis $\hat{\mathbf n}$. That pair is the [[axis-angle|axis–angle]] description. (In this lesson $\theta$ is a rotation angle, not the pitch.) What we want is the quaternion that carries out such a turn.

Complex numbers suggest how to begin. Write the vector we want to turn as a quaternion with no scalar part, $[\,0,\ \mathbf v\,]$, and multiply it by a unit quaternion. Let's try the simplest case we can, $q = [\,c,\ s\,\hat{\mathbf z}\,]$ with $c^2 + s^2 = 1$, acting on $\hat{\mathbf x}$. In the multiplication rule the scalar part is $c\cdot 0 - s\,\hat{\mathbf z}\cdot\hat{\mathbf x} = 0$, and the vector part is $c\,\hat{\mathbf x} + 0 + s\,\hat{\mathbf z}\times\hat{\mathbf x}$, where $\hat{\mathbf z}\times\hat{\mathbf x} = \hat{\mathbf y}$. So

$$q\otimes[\,0,\ \hat{\mathbf x}\,] = [\,0,\ c\,\hat{\mathbf x} + s\,\hat{\mathbf y}\,]$$

That's a vector, turned about $z$ by the angle whose cosine is $c$, and it looks as if we're done. But try the same $q$ on $\hat{\mathbf z}$. Now the dot product doesn't vanish and the cross product does, and we get $[\,-s,\ c\,\hat{\mathbf z}\,]$. That has a scalar part, so it isn't a vector at all anymore. Multiplying on one side doesn't work in general.

The repair is to multiply on both sides, by $q$ on the left and by its conjugate on the right: $q\otimes[\,0,\ \mathbf v\,]\otimes q^*$. Let's see what the second multiplication does to our two cases. For $\hat{\mathbf z}$ we have $[\,-s,\ c\,\hat{\mathbf z}\,]\otimes[\,c,\ -s\,\hat{\mathbf z}\,]$. Its scalar part is $-sc + cs = 0$, so the unwanted scalar is gone, and its vector part is $s^2\,\hat{\mathbf z} + c^2\,\hat{\mathbf z} = \hat{\mathbf z}$. The vector along the axis comes back unchanged, which is right, because a turn about $z$ shouldn't move $\hat{\mathbf z}$.

For $\hat{\mathbf x}$ the second multiplication is $[\,0,\ c\,\hat{\mathbf x} + s\,\hat{\mathbf y}\,]\otimes[\,c,\ -s\,\hat{\mathbf z}\,]$. The scalar part is zero again, and the vector part is

$$c\,(c\,\hat{\mathbf x} + s\,\hat{\mathbf y}) - s\,(c\,\hat{\mathbf x} + s\,\hat{\mathbf y})\times\hat{\mathbf z} = (c^2 - s^2)\,\hat{\mathbf x} + 2cs\,\hat{\mathbf y}$$

using $\hat{\mathbf x}\times\hat{\mathbf z} = -\hat{\mathbf y}$ and $\hat{\mathbf y}\times\hat{\mathbf z} = \hat{\mathbf x}$. So the second multiplication turned the vector again, the same way and by the same amount. Write $c = \cos\alpha$ and $s = \sin\alpha$ and you'll recognize the double-angle formulas: the result is $\cos 2\alpha\,\hat{\mathbf x} + \sin 2\alpha\,\hat{\mathbf y}$.

The sandwich turns a vector by *twice* the angle that was built into $q$. That's where the half angle comes from. The vector gets $q$ once from the left and once more, as $q^*$, from the right, and each contributes half of the turn. If we want a turn by $\theta$ we have to build $q$ on $\theta/2$. And nothing we did was special to the $z$ axis, so the same goes for any axis:

:::key[A rotation as a unit quaternion]
$$q = \big[\cos\tfrac{\theta}{2},\ \ \sin\tfrac{\theta}{2}\,\hat{\mathbf n}\,\big], \qquad \mathbf v_{\text{ref}} = q \otimes [\,0,\ \mathbf v_b\,] \otimes q^*$$
:::

The convention is the one we used for the DCM, where $\mathbf v_{\text{ref}} = R\,\mathbf v_b$: $q$ takes body components to reference components, and its rotation matrix is the $R$ of the last lesson. We store the components scalar first, $[w, x, y, z]$. Some libraries store the scalar last, and mixing the two orders is a classic bug.

```problem
id: quat-from-axis-angle
level: 1
quick: true
cases:
  - {nx: 0, ny: 0.6, nz: 0.8}
  - {nx: 0.6, ny: 0, nz: 0.8}
  - {nx: 0.8, ny: 0.6, nz: 0}
  - {nx: 0, ny: 0.8, nz: 0.6}
params:
  th: {range: [20, 340], step: 10}
derived:
  w: cosd(th / 2)
  w_shown: round(w, 9)
  s: sind(th / 2)
  qx: s * nx
  qy: s * ny
  qz: s * nz
prompts:
  - |
    A rotation of ${{th}}^\circ$ about the unit axis $\hat{\mathbf n} = ({{nx}}, {{ny}}, {{nz}})$. What is the $y$ component of its unit quaternion $q = [w, x, y, z]$?
  - |
    Write the rotation "${{th}}^\circ$ about $({{nx}}, {{ny}}, {{nz}})$" as a quaternion $[w, x, y, z]$. Give the $y$ component.
answer: qy
abs: 0.005
hint: The vector part is $\sin(\theta/2)\,\hat{\mathbf n}$. Don't forget that it's half the angle.
solution: |
  The scalar part is the cosine of half the angle, and the vector part is the sine of half the angle times the axis:

  $$q = \big[\cos\tfrac{ {{th}}^\circ }{2},\ \sin\tfrac{ {{th}}^\circ }{2}\,\hat{\mathbf n}\big] = [\,{{w_shown:3}},\ {{s:3}}\,\hat{\mathbf n}\,]$$

  Multiplying the axis through, $q = [{{w_shown:3}},\ {{qx:3}},\ {{qy:3}},\ {{qz:3}}]$, and the $y$ component is ${{qy:3}}$. It's worth checking that we have a unit quaternion: $w^2 + x^2 + y^2 + z^2 = \cos^2 + \sin^2 = 1$, because the axis has length 1.
```

```problem
id: angle-from-scalar
type: expression
level: 1
vars: {w: [0.05, 0.99]}
prompt: |
  A unit quaternion has scalar part `w`. Write the rotation angle $\theta$ it represents (radians, between 0 and $2\pi$).
answer: 2 * acos(w)
answerTex: 2\arccos w
solution: |
  The scalar part is $w = \cos(\theta/2)$. Undo the cosine to get $\theta/2 = \arccos w$, then double it:

  $$\theta = 2\arccos w$$

  If you want the axis as well, it's the vector part divided by its length, and that length is $\sin(\theta/2) = \sqrt{1 - w^2}$. As $w \to 1$ the rotation shrinks to nothing and we'd be dividing by zero, so the axis is undefined. That does no harm, because a turn by zero doesn't have an axis.
```

## Any vector, and a sign that flips

So far we've only tried the sandwich on two vectors, one along the axis and one square across it. What about a vector that's neither?

Split it into those two cases, as the figure below does. The part along the axis is $\hat{\mathbf n}(\hat{\mathbf n}\cdot\mathbf v)$, and what's left over is the part across it, $\mathbf v_\perp = \mathbf v - \hat{\mathbf n}(\hat{\mathbf n}\cdot\mathbf v)$. The sandwich is linear in $\mathbf v$, so it acts on each part separately, and our two test cases told us what it does to each. The part along the axis stays where it is. The part across the axis swings around by $\theta$ in the plane perpendicular to $\hat{\mathbf n}$.

To write that swing down we need a second direction in that plane, a quarter turn on from $\mathbf v_\perp$, and $\hat{\mathbf n}\times\mathbf v$ is exactly that: it's perpendicular to both $\hat{\mathbf n}$ and $\mathbf v_\perp$, and it has the same length as $\mathbf v_\perp$. So the part across the axis becomes $\mathbf v_\perp\cos\theta + (\hat{\mathbf n}\times\mathbf v)\sin\theta$, just as $\hat{\mathbf x}$ became $\cos\theta\,\hat{\mathbf x} + \sin\theta\,\hat{\mathbf y}$. Add the part that stayed put, put $\mathbf v - \hat{\mathbf n}(\hat{\mathbf n}\cdot\mathbf v)$ back in for $\mathbf v_\perp$, and we have Rodrigues' rotation formula,

$$\mathbf v' = \mathbf v\cos\theta + (\hat{\mathbf n}\times\mathbf v)\sin\theta + \hat{\mathbf n}\,(\hat{\mathbf n}\cdot\mathbf v)(1 - \cos\theta)$$

which says in symbols what the drawing shows.

::figure[A rotation about one axis. The part of $\mathbf v$ along $\hat{\mathbf n}$ stays put, and the part across it is the radius of a circle around the axis; the turn carries the tip of $\mathbf v$ through $\theta$ around that circle.]{src="figures/quaternions-axis-angle.svg" alt="A vertical rotation axis n and a vector v. The part of v along the axis stays fixed; the part across it is the radius of a circle about the axis, and the turn carries the tip of v around that circle through theta to v-prime."}

::widget{name="quaternion-rotation"}

Now push the angle past $360°$ in the figure and watch the numbers. The rocket comes back to where it started, as it has to, but every component of $q$ has changed sign. You can see why from the half angle. A turn by $\theta + 360°$ has scalar part $\cos(\theta/2 + 180°) = -\cos(\theta/2)$, and the sine flips in the same way.

So $q$ and $-q$ are the same attitude, and the unit quaternions cover the rotations twice over. This is called a [[double-cover]]. It costs us one rule, which is that when you compare two attitudes you have to try both $q$ and $-q$. In return there's no singular attitude anywhere, and I think that's a good trade. The drawing follows the two angles side by side: the body turns by $\theta$, while the point that stands for $q$ goes around its own circle by only $\theta/2$.

::figure[The double cover. One full turn of the rocket moves the quaternion only halfway around, from $+1$ to $-1$; it takes two full turns to bring $q$ back to where it started.]{src="figures/quaternions-double-cover.svg" alt="A rocket seen from above, turned by 0, 180, 360 and 720 degrees, and under each the quaternion as a point on a circle at half that angle. One full turn of the rocket takes the quaternion from plus one to minus one; two turns bring it back."}

```problem
id: nose-rise
level: 2
cases:
  - {ny: 0.6, nz: 0.8}
  - {ny: 0.8, nz: 0.6}
  - {ny: -0.6, nz: 0.8}
params:
  th: {range: [10, 80], step: 5}
derived:
  rise: ny * sind(th)
  east: nz * sind(th)
  north: cosd(th)
  down: -rise
  cz: -ny
prompt: |
  A rocket's nose points north, $\mathbf v_b = (1, 0, 0)$ in north–east–down axes. It is rotated by ${{th}}^\circ$ about the axis $\hat{\mathbf n} = (0, {{ny}}, {{nz}})$. How far does the nose tip *rise*, as a fraction of its length (that is, what is minus its "down" component afterward)?
answer: rise
abs: 0.005
hints:
  - The axis is perpendicular to the nose, so the $\hat{\mathbf n}(\hat{\mathbf n}\cdot\mathbf v)$ term of Rodrigues' formula is zero.
  - That leaves $\hat{\mathbf n}\times\mathbf v$ to work out, for $\mathbf v = (1, 0, 0)$.
solution: |
  The axis has no north component and the nose points north, so $\hat{\mathbf n}\cdot\mathbf v = 0$. The last term of Rodrigues' formula drops out and we're left with $\mathbf v' = \mathbf v\cos\theta + (\hat{\mathbf n}\times\mathbf v)\sin\theta$. We need the cross product:

  $$\hat{\mathbf n}\times\mathbf v = (0, {{ny}}, {{nz}})\times(1, 0, 0) = (0,\ {{nz}},\ {{cz}})$$

  Put the two pieces together, with $\theta = {{th}}^\circ$, and we get $\mathbf v' = ({{north:3}},\ {{east:3}},\ {{down:3}})$. The down component is ${{down:3}}$, and rising is the opposite of going down, so the nose rises by ${{rise:3}}$ of its length. (A negative answer means it dips.) If you expand $q\otimes[0,\mathbf v]\otimes q^*$ term by term you'll get the same three numbers, with a good deal more work.
```

## Composing rotations

Two rotations, one after the other, should be one multiplication. That's what Hamilton wanted in the first place, and here it is. A turn $q_1$ followed by a turn $q_2$ about the *body's* new axes is

$$q = q_1 \otimes q_2 \qquad\text{just as}\qquad R = R_1 R_2$$

in the same order as the matrices of the last lesson. To see why, start with a vector in body components. The second turn was made about body axes, so it acts on the vector first, and then $q_1$ carries the result out to the reference frame:

$$q_1 \otimes \big(q_2 \otimes [0, \mathbf v_b] \otimes q_2^*\big) \otimes q_1^* = (q_1\otimes q_2) \otimes [0, \mathbf v_b] \otimes (q_1 \otimes q_2)^*$$

On the left of the vector the brackets just regroup. On the right I've used $q_2^*\otimes q_1^* = (q_1\otimes q_2)^*$: the conjugate of a product is the product of the conjugates in reverse order, as with the transpose of a matrix product. You can check it against the multiplication rule, where conjugating both factors and swapping them changes the sign of every term in the vector part and leaves the scalar part alone. So the pair of sandwiches is one sandwich made with $q_1\otimes q_2$, and the yaw, pitch and roll attitude is $q = q_z(\psi)\otimes q_y(\theta)\otimes q_x(\phi)$ (with $\theta$ the pitch again, just for this line).

:::example[Yaw, then pitch, as one turn]
In the last lesson, a yaw of $+90°$ followed by a pitch of $+90°$ (about body axes) took a north-pointing rocket to nose up. We want the single axis and angle that do the same.

---

First we need the two quaternions. Both turns are $90°$, so both are built on $45°$, and I'll write $c = \cos 45° = s = \sin 45° = 0.7071$:

$$q_1 = [\,c,\ (0, 0, s)\,] \ \text{(yaw, about } z\text{)}, \qquad q_2 = [\,c,\ (0, s, 0)\,] \ \text{(pitch, about } y\text{)}$$

Now multiply them, $q_1\otimes q_2$, with the rule $[\,ab - \mathbf a\cdot\mathbf b,\ a\,\mathbf b + b\,\mathbf a + \mathbf a\times\mathbf b\,]$. The two vector parts are perpendicular, so the scalar part is $c\cdot c - (0,0,s)\cdot(0,s,0) = 0.5 - 0 = 0.5$. The vector part is

$$c\,(0, s, 0) + c\,(0, 0, s) + (0, 0, s)\times(0, s, 0) = (0, 0.5, 0) + (0, 0, 0.5) + (-0.5, 0, 0)$$

where every $cs$ and $s^2$ is $0.5$, and the cross product points along $-x$ because $\hat{\mathbf z}\times\hat{\mathbf y} = -\hat{\mathbf x}$. Adding up, $q = [\,0.5,\ (-0.5,\ 0.5,\ 0.5)\,]$.

What turn is that? The scalar part is $\cos(\theta/2) = 0.5$, so $\theta/2 = 60°$ and $\theta = 120°$. The axis is the direction of the vector part, $(-1, 1, 1)/\sqrt3$ in north–east–down components, which points south, east and down in equal measure. I wouldn't have guessed that axis from looking at the two turns, and I doubt you would have. The product found it for us.

We should check that this really puts the nose straight up. The nose is the first column of the rotation matrix, which is the sandwich $q\otimes[0, \hat{\mathbf x}]\otimes q^*$. Multiplied out in the quaternion's components, that comes to $\big(1 - 2(y^2 + z^2),\ 2(xy + wz),\ 2(xz - wy)\big)$. With our numbers that's $(1 - 1,\ -0.5 + 0.5,\ -0.5 - 0.5) = (0,\ 0,\ -1)$. Down is positive in these axes, so $-1$ is straight up.
:::

```problem
id: composite-angle
level: 2
params:
  a: {range: [20, 160], step: 10}
  b: {range: [20, 160], step: 10}
derived:
  w: cosd(a / 2) * cosd(b / 2)
  ang: 2 * acosd(w)
prompt: |
  A spacecraft yaws by ${{a}}^\circ$ about its body $z$ axis and then pitches by ${{b}}^\circ$ about its new body $y$ axis. Through what single angle, about a single axis, could it have reached the same attitude?
answer: ang
unit: °
abs: 0.5
hints:
  - The angle lives in the scalar part of $q_1 \otimes q_2$, so that's the only part you need.
  - The two vector parts are perpendicular, so their dot product is zero.
solution: |
  The angle of a rotation is in the scalar part of its quaternion, so we only need the scalar part of $q_1\otimes q_2$. From the multiplication rule that's $w = w_1w_2 - \mathbf v_1\cdot\mathbf v_2$, and each scalar part is the cosine of half a turn. The two axes ($z$ and $y$) are perpendicular, so the dot product is zero and

  $$w = \cos({{a}}^\circ/2) \times \cos({{b}}^\circ/2) = {{w:4}}$$

  Then undo the half-angle cosine:

  $$\theta = 2\arccos w = {{ang:3}}^\circ$$

  Notice that this is less than ${{a}} + {{b}}$ degrees. One turn about a well-chosen axis is a shorter way to get there than two separate turns, and attitude maneuvers called eigenaxis slews make use of exactly this.
```

## Why flight software uses them

Here are the three ways we now have of writing down an attitude, side by side.

| Representation | Numbers | Constraints | Singular? | Compose |
|---|---|---|---|---|
| Euler angles | 3 | 0 | yes (gimbal lock) | via trigonometry, awkward |
| DCM | 9 | 6 | no | 27 multiplications |
| Unit quaternion | 4 | 1 | no (double cover) | 16 multiplications |

The quaternion is the smallest thing on the list that has no singularity, and it's the cheapest to compose. But the column I'd look at is the one for constraints, because of what happens in a computer that updates the attitude hundreds of times a second. Every update adds a little rounding error, and after many steps $|q|$ has drifted away from 1. A drifting quaternion still rotates, but it also scales vectors by $|q|^2$, which is the $q\otimes q^*$ we worked out earlier. With only one constraint, the repair is a single division: divide $q$ by $|q|$, and whatever comes out is a rotation again. A DCM has six constraints to drift away from, and repairing it means re-orthogonalizing nine numbers.

## The error a controller steers on

A controller needs to know how far the vehicle is from the attitude it was told to hold, and about which axis. Say the attitude now is $q$ and the target is $q_t$. What we want is the turn $q_e$, made about the body's own axes, that would carry the one onto the other. Turns about body axes compose on the right, so $q_e$ has to satisfy $q\otimes q_e = q_t$. To get it alone, multiply both sides on the left by $q^*$, which undoes $q$ because $q^*\otimes q = [1, \mathbf 0]$. That leaves the rotation still to go:

$$q_e = q^* \otimes q_t$$

A controller that's doing its job keeps this error small, so let's see what $q_e$ looks like then. A turn by a small angle $\epsilon$ about $\hat{\mathbf n}$ is $[\cos\tfrac\epsilon2,\ \sin\tfrac\epsilon2\,\hat{\mathbf n}]$. For a small angle, $\cos\tfrac\epsilon2 \approx 1$ and $\sin\tfrac\epsilon2 \approx \tfrac\epsilon2$, so $q_e \approx [\,1,\ \tfrac12\boldsymbol\epsilon\,]$, where $\boldsymbol\epsilon = \epsilon\,\hat{\mathbf n}$ is the small rotation vector, the angle times the axis. Read that backward. If $\mathbf v_e$ is the vector part of $q_e$, then $2\,\mathbf v_e$ is the error itself, in radians, about each body axis. The controller multiplies $2\,\mathbf v_e$ by a gain and it's done, with no trigonometry and no singularity.

There's one trap in this, and it's the double cover. $q_e$ and $-q_e$ are the same error, but their vector parts point opposite ways. So the controller has to flip the sign of $q_e$ whenever its scalar part is negative. If it doesn't, the vehicle may turn $350°$ the long way around when $10°$ the short way would have done.

```problem
id: double-cover-telemetry
type: self
level: 2
prompt: |
  A ground engineer sees the attitude quaternion jump from $[0.60, 0, 0.80, 0]$ to $[-0.60, 0, -0.80, 0]$ between two telemetry frames and raises an alarm: "the spacecraft flipped". Did it? And what could go wrong if the attitude controller fed the difference straight into its error signal?
rubric:
  - The two quaternions are negatives of each other, so they represent the same attitude (double cover), and nothing physical happened
  - The jump is typically a software sign convention, such as forcing the scalar part positive, or a different branch after normalization
  - A controller that ignores ±q could command a rotation of nearly 360° the long way around (unwinding); it must take the shortest error, for example by forcing the error quaternion's scalar part ≥ 0
solution: |
  No, it didn't. Every component has changed sign and nothing else has, so the second quaternion is $-q$, and $q$ and $-q$ describe the same attitude. Their half-angles differ by $180°$, and the sandwich $q \otimes [0,\mathbf v]\otimes q^*$ contains $q$ twice, so the two minus signs cancel. The jump happened in the bookkeeping (some software keeps $w \ge 0$, some keeps the sign continuous), and the spacecraft didn't move.

  The control loop is where this could do harm. If the error is computed from a quaternion on the "wrong sheet", the controller sees a rotation of nearly $360°$ where there's nearly none, and it may start a long, pointless slew, which is called unwinding. Standard practice is to flip the sign of the error quaternion whenever its scalar part is negative.
```

## Getting smoothly from one attitude to another

A commanded slew needs a smooth path from an attitude $q_0$ to an attitude $q_1$, and so does an animation. You might try moving each Euler angle steadily from its old value to its new one, but that gives a curved, uneven path that may pass straight through gimbal lock. Quaternions do better, and the reason is geometric.

A unit quaternion is four numbers whose squares add to 1, so it's a point on the unit sphere in four dimensions. Two such points are separated, like any two unit vectors, by an angle $\Omega$ with $\cos\Omega = q_0\cdot q_1$ (the ordinary dot product, over four components). The shortest path between them on the sphere is the great-circle arc in the plane of $q_0$ and $q_1$. Let $t$ run from 0 to 1 along it. At time $t$ we want the point that's at angle $t\Omega$ from $q_0$.

On any circle, that point is $\cos(t\Omega)$ times the starting direction plus $\sin(t\Omega)$ times the unit vector a quarter turn on from it. The starting direction is $q_0$. For the other one, take $q_1$, remove its component along $q_0$, and scale what's left to length 1, which gives $(q_1 - \cos\Omega\,q_0)/\sin\Omega$. So

$$q(t) = \cos(t\Omega)\,q_0 + \sin(t\Omega)\,\frac{q_1 - \cos\Omega\,q_0}{\sin\Omega}$$

Collect the two terms in $q_0$ over the common denominator. Their numerator is $\sin\Omega\cos(t\Omega) - \cos\Omega\sin(t\Omega)$, which is the sine of a difference, $\sin\big((1-t)\Omega\big)$. The result is called [[slerp]], for spherical linear interpolation:

$$q(t) = \frac{\sin\big((1-t)\Omega\big)}{\sin\Omega}\,q_0 + \frac{\sin(t\Omega)}{\sin\Omega}\,q_1, \qquad \cos\Omega = q_0\cdot q_1$$

Try the ends. At $t = 0$ the second term is zero and the first is $q_0$, and at $t = 1$ it's the other way around and we get $q_1$. In between, the body turns at a constant rate about a fixed axis, which is the smoothest slew you could ask for.

We've now used the four-dimensional dot product of two attitudes without asking what it means for the rotation between them.

:::think
Two attitudes are given as unit quaternions $q_1$ and $q_2$. Show that the angle of the rotation between them depends only on their four-dimensional dot product.

---

The rotation between them is the error quaternion again, $q_1^* \otimes q_2$, and the angle of a rotation is in its scalar part. From the multiplication rule, with $q_1^* = [\,w_1,\ -\mathbf v_1\,]$, that scalar part is $w_1 w_2 - (-\mathbf v_1)\cdot\mathbf v_2 = w_1w_2 + \mathbf v_1\cdot\mathbf v_2$. That's the sum of the four products of matching components, which is the 4-D dot product $q_1\cdot q_2$.

So the dot product is $\cos(\theta/2)$ for the turn between the two attitudes, and the angle is $2\arccos|q_1\cdot q_2|$. The absolute value is there because $-q_2$ is the same attitude as $q_2$, and we want the shorter of the two ways around.
:::

:::rule[In practice]
- Store the attitude as a unit quaternion (scalar first, in this course), and write the convention into the interface document.
- Renormalize after every update. It costs almost nothing.
- Compute attitude errors as $q^* \otimes q_t$, force the scalar part positive, and use twice the vector part as the small-angle error.
- Convert to Euler angles only when a person has to read them.
:::

```problem
id: angle-between-attitudes
level: 3
cases:
  - {sg: 1}
  - {sg: -1}
params:
  a: {range: [20, 120], step: 10}
  b: {range: [20, 120], step: 10}
derived:
  w1: cosd(a / 2)
  z1: sind(a / 2)
  w2: sg * cosd(b / 2)
  x2: sg * 0.6 * sind(b / 2)
  z2: sg * 0.8 * sind(b / 2)
  d: w1 * w2 + z1 * z2
  ad: abs(d)
  d_shown: round(w1, 4) * round(w2, 4) + round(z1, 4) * round(z2, 4)
  ad_shown: abs(d_shown)
  ang: 2 * acosd(ad)
prompt: |
  Telemetry gives two attitudes of the same spacecraft, a few minutes apart:
  $$q_1 = [\,{{w1:4}},\ 0,\ 0,\ {{z1:4}}\,], \qquad q_2 = [\,{{w2:4}},\ {{x2:4}},\ 0,\ {{z2:4}}\,]$$
  Through what angle did it turn between them, taking the shortest way?
answer: ang
unit: °
abs: 0.5
hints:
  - The scalar part of $q_1^*\otimes q_2$ is the four-component dot product $q_1\cdot q_2$.
  - Don't forget that $q$ and $-q$ are the same attitude.
solution: |
  The turn from one attitude to the other is $q_1^*\otimes q_2$, and its scalar part is the 4-D dot product of the two quaternions. Only the first and last components are nonzero in both, so two products survive:

  $$q_1\cdot q_2 = ({{w1:4}})({{w2:4}}) + ({{z1:4}})({{z2:4}}) = {{d_shown:4}}$$

  That number is $\cos(\theta/2)$, up to its sign, so the angle is $2\arccos|q_1\cdot q_2| = 2\arccos({{ad_shown:4}}) \approx {{ang:3}}^\circ$.

  Don't drop the absolute value. If the dot product comes out negative, one of the two quaternions is on the "other sheet" of the double cover, and without the absolute value we'd get $360°$ minus the true answer.
```

:::recap
- A quaternion is $[\,w,\ \mathbf v\,]$. The Hamilton product is $[\,ab - \mathbf a\cdot\mathbf b,\ a\mathbf b + b\mathbf a + \mathbf a\times\mathbf b\,]$, and it does not commute.
- A rotation by $\theta$ about $\hat{\mathbf n}$ is $q = [\cos\tfrac\theta2,\ \sin\tfrac\theta2\hat{\mathbf n}]$, applied as $\mathbf v_{\text{ref}} = q\otimes[0,\mathbf v_b]\otimes q^*$, in the same direction as $R$.
- Rotations about body axes compose on the right: $q = q_1 \otimes q_2$.
- $q$ and $-q$ are the same attitude (the double cover), so attitudes are compared with $2\arccos|q_1\cdot q_2|$.
- Flight software uses quaternions because they're four numbers with one constraint, they have no singularity, and renormalizing costs one division.
:::
