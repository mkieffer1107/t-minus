---
id: inertia-tensor
title: The Inertia Tensor
summary: Why the angular momentum of a body need not point along its spin axis, and how moments, products of inertia and principal axes describe it.
minutes: 35
prereqs:
  - rotational-dynamics
  - eigenvalues
exercises:
  - rotational-dynamics
  - eigenvalues
objectives:
  - Write L = Iω with a 3×3 inertia tensor
  - Compute the inertia tensor of simple bodies and combine them with the parallel-axis theorem
  - Find principal axes and moments as an eigenvalue problem
  - Estimate how a rocket's inertia changes as its propellant drains
terms:
  - inertia-tensor
  - principal-axes
  - products-of-inertia
  - principal-moments
  - mass-properties
notes: "Rocket as a slender cylinder: I_transverse ≈ m L²/12 ≫ I_axial = m r²/2. Test-rocket numbers. Principal
  axes = eigenvectors (callback). Widget: box/cylinder with dimension sliders showing the inertia ellipsoid."
---

The book's test rocket, which we'll fly in the control lessons, is a single-engine vehicle 8 m long and 1.2 m across that takes off and lands standing up. To pitch it over, the engine has to swing as much as two metric tons of metal and propellant end over end. Rolling it only means turning it about its own centerline, and nothing in it is more than 0.6 m from that line. Pitching it is about thirty times harder than rolling it. In [rotational dynamics](lesson:rotational-dynamics) a body's resistance to turning was one number, its [[moment-of-inertia|moment of inertia]] $I$, and one number can't hold both.

Two numbers wouldn't be enough either. Bolt a heavy avionics box to the side of the vehicle, somewhere above or below its middle, and spin the vehicle about its long axis. The angular momentum no longer points along the spin axis, and the vehicle wobbles. Describing that takes a $3\times3$ matrix, the [[inertia-tensor]]. And then something pleasant turns up: every rigid body, however lopsided, has three perpendicular axes about which it turns as simply as the one-number picture promised.

## From a number to a matrix

The way in is through the angular momentum. Take a rigid body turning at $\boldsymbol\omega$ about its center of mass, and cut it into small lumps. A lump of mass $m_i$ at $\mathbf r_i$ from the center of mass moves at $\mathbf v_i = \boldsymbol\omega\times\mathbf r_i$, the rule from [the last lesson](lesson:angular-velocity-kinematics) for any vector fixed in a turning body. Its [[angular-momentum]] about the center of mass is $\mathbf r_i\times m_i\mathbf v_i$, and the body's is the sum (for a continuous body, an integral over $dm$):

$$\mathbf L = \sum m_i\,\mathbf r_i\times(\boldsymbol\omega\times\mathbf r_i)$$

With one number we had $L = I\omega$, so the natural guess is that $\mathbf L$ still lies along $\boldsymbol\omega$. Try it on the avionics box alone. Put the vehicle's long axis along $x$, spin about it, and say the box sits $d_y$ out to the side and $d_x$ up from the center of mass (I'll ignore the small shift it makes in the center of mass). The box goes around a circle of radius $d_y$ at speed $\omega d_y$. If it sat level with the center of mass, its arm $\mathbf r$ would point straight out sideways, and $\mathbf r\times\mathbf v$ would point straight along the axis. But the box is $d_x$ up the axis, so its arm leans, and $\mathbf r\times\mathbf v$ leans with it. Besides its part along the axis, the box's angular momentum now has a sideways part, of size $m\,\omega\,d_xd_y$, which goes around with the box. The guess fails, and the algebra shows how it fails for any body.

:::think
Expand $\mathbf r_i\times(\boldsymbol\omega\times\mathbf r_i)$ with the vector identity $\mathbf a\times(\mathbf b\times\mathbf c) = \mathbf b(\mathbf a\cdot\mathbf c) - \mathbf c(\mathbf a\cdot\mathbf b)$, and write $\mathbf L$ as a matrix times $\boldsymbol\omega$. When is $\mathbf L$ parallel to $\boldsymbol\omega$?

---

With $\mathbf a = \mathbf r_i$, $\mathbf b = \boldsymbol\omega$ and $\mathbf c = \mathbf r_i$, the identity gives $\boldsymbol\omega\,(\mathbf r_i\cdot\mathbf r_i) - \mathbf r_i\,(\mathbf r_i\cdot\boldsymbol\omega)$. The second term is a matrix acting on $\boldsymbol\omega$, since $\mathbf r_i(\mathbf r_i\cdot\boldsymbol\omega) = (\mathbf r_i\mathbf r_i^{\mathsf T})\,\boldsymbol\omega$, where $\mathbf r_i\mathbf r_i^{\mathsf T}$ is the $3\times3$ table of products of components. With $\mathbb 1$ for the identity,

$$\mathbf L = \sum m_i\big(r_i^2\,\boldsymbol\omega - \mathbf r_i\,(\mathbf r_i\cdot\boldsymbol\omega)\big) = \Big[\sum m_i\big(r_i^2\,\mathbb 1 - \mathbf r_i\mathbf r_i^{\mathsf T}\big)\Big]\boldsymbol\omega$$

The first term lies along $\boldsymbol\omega$, the second along each $\mathbf r_i$. So $\mathbf L$ is parallel to $\boldsymbol\omega$ only if the $\mathbf r_i(\mathbf r_i\cdot\boldsymbol\omega)$ happen to add up to something along $\boldsymbol\omega$, and for a lopsided body they don't.
:::

To see what the entries are, take one lump at $(x, y, z)$. Its contribution to $L_x$ is $m$ times the $x$ component of $r^2\boldsymbol\omega - \mathbf r\,(\mathbf r\cdot\boldsymbol\omega)$, which is

$$(x^2 + y^2 + z^2)\,\omega_x - x\,(x\omega_x + y\omega_y + z\omega_z) = (y^2 + z^2)\,\omega_x - xy\,\omega_y - xz\,\omega_z$$

The $x^2\omega_x$ cancels, and what's left multiplying $\omega_x$ is $y^2 + z^2$, the lump's squared distance from the $x$ axis. Summed over the body, that's the first diagonal entry of the matrix, and the coefficients of $\omega_y$ and $\omega_z$ fill in the rest of the first row. The other rows follow by moving the letters around:

:::key[The inertia tensor]
$$\mathbf L = \mathbf I\,\boldsymbol\omega, \qquad \mathbf I = \begin{bmatrix} I_{xx} & I_{xy} & I_{xz} \\ I_{xy} & I_{yy} & I_{yz} \\ I_{xz} & I_{yz} & I_{zz} \end{bmatrix}$$

$$I_{xx} = \sum m\,(y^2 + z^2), \qquad I_{xy} = -\sum m\,xy, \quad\text{and so on, cyclically.}$$
:::

The diagonal holds the moments of inertia we already know: $I_{xx}$ is mass times squared distance *from the $x$ axis*, the $I$ of rotational dynamics for turning about $x$. The off-diagonal entries are the [[products-of-inertia]], and they measure how lopsided the body is. A lump at $(x, y)$ adds $m\,xy$ to $\sum m\,xy$, and a mirror partner at $(-x, y)$ or at $(x, -y)$ cancels it, so if all the mass pairs up like that, the sum is zero. The avionics box has no partner, and its $I_{xy} = -m\,d_xd_y$ is the sideways angular momentum we found for it, per unit of $\omega$.

:::warning[A sign convention to check]
Some books call $\sum m\,xy$ itself the product of inertia and put the minus sign in front of it in the matrix. Others, like this one, put the minus sign into the definition. The matrix is the same either way, but the numbers in a table aren't, so find out which convention a mass-properties report uses before you copy anything out of it.
:::

Two properties of $\mathbf I$ will matter later. It's symmetric, which you can see from the definition, since $\mathbf r\mathbf r^{\mathsf T}$ has $xy$ in both its $xy$ and its $yx$ entry. And it's positive definite, which comes from the kinetic energy. A lump moving at $\boldsymbol\omega\times\mathbf r$ has kinetic energy $\tfrac12 m\,(\boldsymbol\omega\times\mathbf r)\cdot(\boldsymbol\omega\times\mathbf r)$, and the scalar triple product, $\mathbf a\cdot(\mathbf b\times\mathbf c) = \mathbf b\cdot(\mathbf c\times\mathbf a)$, with $\mathbf a = \boldsymbol\omega\times\mathbf r$, $\mathbf b = \boldsymbol\omega$ and $\mathbf c = \mathbf r$, rewrites the squared speed:

$$(\boldsymbol\omega\times\mathbf r)\cdot(\boldsymbol\omega\times\mathbf r) = \boldsymbol\omega\cdot\big(\mathbf r\times(\boldsymbol\omega\times\mathbf r)\big)$$

$\boldsymbol\omega$ is the same for every lump, so it comes outside the sum, and what's left inside, $\sum m\,\mathbf r\times(\boldsymbol\omega\times\mathbf r)$, is just $\mathbf L$:

$$T = \tfrac12\,\boldsymbol\omega\cdot\mathbf L = \tfrac12\,\boldsymbol\omega^{\mathsf T}\mathbf I\,\boldsymbol\omega$$

A real body turning at any rate at all has some kinetic energy, so this quadratic form is positive for every nonzero $\boldsymbol\omega$, and that's what positive definite means.

```problem
id: l-off-axis
level: 2
params:
  ixx: {range: [200, 600], step: 20}
  ixy: {range: [-80, -10], step: 5}
  w: {range: [1, 5], step: 0.5}
derived:
  lx: ixx * w
  ly: ixy * w
  aly: abs(ly)
  ang: atand(abs(ixy) / ixx)
prompt: |
  A spinning upper stage has, in its body axes, $I_{xx} = {{ixx}}\,\text{kg·m}^2$ and a product of inertia $I_{xy} = {{ixy}}\,\text{kg·m}^2$, and all the other off-diagonal entries are zero. It's spinning at ${{w}}\,\text{rad/s}$ exactly about its body $x$ axis. By what angle does its angular momentum point away from the spin axis?
answer: ang
unit: °
abs: 0.1
hints:
  - With $\boldsymbol\omega = (\omega, 0, 0)$, the product $\mathbf L = \mathbf I\boldsymbol\omega$ is just $\omega$ times the first column of $\mathbf I$.
solution: |
  Only $\omega_x$ is nonzero, so multiplying by $\mathbf I$ picks out the tensor's first column and scales it by $\omega$:

  $\mathbf L = \mathbf I\,(\omega, 0, 0)^{\mathsf T} = \omega\,(I_{xx},\ I_{xy},\ 0) = ({{lx}},\ {{ly}},\ 0)\,\text{kg·m}^2/\text{s}$.

  The spin axis is $x$, so the angle between $\mathbf L$ and the spin axis comes from the sideways part over the part along $x$:

  $$\tan\beta = \frac{|L_y|}{L_x} = \frac{ {{aly}} }{ {{lx}} } \quad\Longrightarrow\quad \beta = {{ang:3}}^\circ$$

  Notice that the spin rate canceled. The misalignment belongs to the mass distribution alone, and spinning faster won't change it. With no torque acting, $\mathbf L$ stays fixed in space, and since $\boldsymbol\omega$ doesn't lie along it, this body can't keep spinning steadily about $x$. It will wobble.
```

## Simple bodies and the parallel-axis theorem

Nobody works out a whole vehicle's tensor by integrating over it. A vehicle is built of parts, and most parts are close to one of a few standard shapes whose tensors are known. About the shape's own center of mass, with the axes along its symmetry axes, the products of inertia vanish and only the diagonal is left:

| Body (mass $m$) | About its symmetry axis | About a transverse axis through the CM |
|---|---|---|
| Solid cylinder, radius $r$, length $L$ | $\tfrac12 m r^2$ | $\tfrac1{12}m(3r^2 + L^2)$ |
| Thin-walled tube, radius $r$, length $L$ | $m r^2$ | $\tfrac12 m r^2 + \tfrac1{12} m L^2$ |
| Box, sides $a, b, c$ | (not round; see the next column) | $\tfrac1{12}m(b^2 + c^2)$ about the axis parallel to side $a$ |
| Solid sphere, radius $r$ | $\tfrac25 m r^2$ | $\tfrac25 m r^2$ |

A rocket is close to a slender cylinder. Take the test rocket in mid-flight, about 1,600 kg with $L = 8\,\text{m}$ and $r = 0.6\,\text{m}$, and treat it as solid and uniform:

$$\begin{aligned} I_{\text{pitch}} &\approx \tfrac1{12}\times1{,}600\times(3\times0.36 + 64) \approx 8{,}700\,\text{kg·m}^2 \\ I_{\text{roll}} &\approx \tfrac12\times1{,}600\times0.36 \approx 290\,\text{kg·m}^2 \end{aligned}$$

Its data sheet says about 9,000 in pitch, so the crude cylinder is within 4%. Pitch and yaw are equal by symmetry, and each is about thirty times the roll. Look inside the bracket: $3r^2$ is 1.08 and $L^2$ is 64, so in pitch the length is nearly everything. Each kilogram counts by the square of its distance from the axis, and about the pitch axis some of the mass sits $4\,\text{m}$ away, while about the roll axis none of it is more than $0.6\,\text{m}$ out. That's why the ratio grows as the square of the slenderness, $L/r$.

::figure[The test rocket drawn to scale, $8\,\text{m}$ by $1.2\,\text{m}$, with its roll and pitch axes crossing at the center of mass.]{src="figures/inertia-tensor-slender-rocket.svg" alt="A scale side view of a rocket 8 meters long and 1.2 meters in diameter, lying horizontally, with its center of mass marked. The roll axis runs along its length and the pitch axis crosses it at the center of mass. Dimension lines show that the farthest mass is 4 meters from the pitch axis but only 0.6 meters from the roll axis. Labels give a pitch inertia of about 8,700 and a roll inertia of about 290 kilogram square meters."}

To put parts together, each part's tensor has to be moved to the vehicle's center of mass, with the [[parallel-axis-theorem]] in tensor form. The scalar version from rotational dynamics was $I = I_\text{cm} + md^2$, and the tensor version is derived the same way, with more bookkeeping.

Say a part of mass $m$ has its center of mass at $\mathbf d = (d_x, d_y, d_z)$ from the vehicle's. Write the position of each of its lumps as $\mathbf r = \mathbf d + \boldsymbol\rho$: first out to the part's center of mass, then on to the lump. Because $\boldsymbol\rho$ is measured from the part's own center of mass, $\sum m\,\boldsymbol\rho = 0$, and that's the fact that makes it all work. Put $\mathbf r$ into the two pieces of $\sum m\,(r^2\mathbb 1 - \mathbf r\mathbf r^{\mathsf T})$ and multiply out:

$$r^2 = d^2 + 2\,\mathbf d\cdot\boldsymbol\rho + \rho^2, \qquad \mathbf r\mathbf r^{\mathsf T} = \mathbf d\mathbf d^{\mathsf T} + \mathbf d\boldsymbol\rho^{\mathsf T} + \boldsymbol\rho\mathbf d^{\mathsf T} + \boldsymbol\rho\boldsymbol\rho^{\mathsf T}$$

Now sum over the part. The terms with only $\boldsymbol\rho$ in them give the part's own tensor about its own center of mass. The terms with only $\mathbf d$ are the same for every lump, so they sum to $m(d^2\mathbb 1 - \mathbf d\mathbf d^{\mathsf T})$, the tensor of a point of mass $m$ at $\mathbf d$. And each cross term has $\boldsymbol\rho$ in it once, so $\mathbf d$ comes out of the sum and leaves $\sum m\,\boldsymbol\rho$, which is zero. What survives is

$$\mathbf I_{\text{about CM}} = \mathbf I_{\text{own CM}} + m\big(d^2\,\mathbb 1 - \mathbf d\,\mathbf d^{\mathsf T}\big)$$

On the diagonal, $d^2 - d_x^2 = d_y^2 + d_z^2$, so $I_{xx}$ gains $m(d_y^2 + d_z^2)$, the mass times its squared distance from the $x$ axis, as in the scalar theorem. Off the diagonal it gains $-m\,d_xd_y$ and so on. So a part mounted off center gives the vehicle products of inertia even if the part itself is perfectly symmetric, and the avionics box was exactly that.

```problem
id: cylinder-transverse
level: 1
quick: true
params:
  m: {range: [500, 5000], step: 100}
  L: {range: [4, 20], step: 1}
  r: {range: [0.3, 1.5], step: 0.1}
derived:
  it: m * (3 * r ^ 2 + L ^ 2) / 12
  ia: m * r ^ 2 / 2
  ratio: it / ia
prompts:
  - |
    Model a small rocket stage as a uniform solid cylinder of mass ${{m}}\,\text{kg}$, length ${{L}}\,\text{m}$ and radius ${{r}}\,\text{m}$. What's its pitch moment of inertia about its center of mass?
  - |
    A uniform cylinder, ${{m}}\,\text{kg}$ and ${{L}}\,\text{m}$ long with a radius of ${{r}}\,\text{m}$, stands in for a rocket. Find its moment of inertia about a transverse axis through its center.
answer: it
unit: kg·m²
hint: The transverse formula has a radius term and a length term, and for a slender body the length term is most of it.
solution: |
  Pitch is a turn about a transverse axis through the center, so use the transverse entry for a solid cylinder:

  $$I_{\text{pitch}} = \tfrac1{12}m(3r^2 + L^2) = \tfrac1{12}\times{{m}}\times(3\times{{r}}^2 + {{L}}^2) = {{it:3}}\,\text{kg·m}^2$$

  Compare the roll inertia, $\tfrac12 m r^2 = {{ia:3}}\,\text{kg·m}^2$, which is about ${{ratio:2}}$ times smaller.
```

```problem
id: slenderness-ratio
type: expression
level: 1
vars: {L: [3, 30], r: [0.2, 2]}
prompt: |
  For a uniform solid cylinder of length `L` and radius `r`, write the ratio of its transverse (pitch) moment of inertia to its axial (roll) moment of inertia.
answer: (3 * r^2 + L^2) / (6 * r^2)
answerTex: \dfrac{3r^2 + L^2}{6r^2} = \dfrac12 + \dfrac{L^2}{6r^2}
solution: |
  Divide the transverse entry of the table by the axial one. The mass cancels, and splitting the fraction in two shows how the ratio depends on the shape:

  $$\frac{\tfrac1{12}m(3r^2 + L^2)}{\tfrac12 m r^2} = \frac{3r^2 + L^2}{6r^2} = \frac12 + \frac{L^2}{6r^2}$$

  So for a slender vehicle the ratio grows as the square of length over radius. A Falcon 9 has $L/r \approx 38$, and modeled as a uniform cylinder it's about 240 times harder to pitch than to roll.
```

## Principal axes

$\mathbf I$ is real and symmetric, and in [eigenvalues](lesson:eigenvalues) we saw that such a matrix always has real eigenvalues and mutually perpendicular eigenvectors, three of each for a $3\times3$. What's an eigenvector of $\mathbf I$, physically? It's a direction $\mathbf e$ with $\mathbf I\,\mathbf e = \lambda\,\mathbf e$, so if the body spins about it, $\mathbf L = \mathbf I\boldsymbol\omega$ comes out along $\boldsymbol\omega$, which is exactly what we lost. These three directions are the body's [[principal-axes]], and in a frame lined up with them the tensor is diagonal:

$$\mathbf I = \begin{bmatrix} I_1 & 0 & 0 \\ 0 & I_2 & 0 \\ 0 & 0 & I_3 \end{bmatrix}, \qquad \mathbf L = (I_1\omega_1,\ I_2\omega_2,\ I_3\omega_3)$$

The eigenvalues $I_1, I_2, I_3$ are the [[principal-moments]], and they're all positive, because $\mathbf I$ is positive definite. Turn a body about a principal axis and $\mathbf L$ is parallel to $\boldsymbol\omega$, as in the one-number picture, and about any other axis it isn't.

Often you can spot the principal axes without calculating, because every axis of symmetry is one. If a body looks the same after a half turn about $z$, a lump at $(x, y, z)$ has a partner at $(-x, -y, z)$, so $\sum m\,xz$ and $\sum m\,yz$ cancel in pairs and the $z$ column keeps only its diagonal entry. That's one reason vehicles are built axisymmetric and kept balanced. Their principal axes are then the geometric axes you can see, and the body axes of the flight software can be chosen to match.

There's a picture that shows what makes these axes special. Collect every $\boldsymbol\omega$ that gives the body the same kinetic energy, $\tfrac12\boldsymbol\omega^{\mathsf T}\mathbf I\boldsymbol\omega = T$. Since $\mathbf I$ is positive definite, their tips fill the surface of an ellipsoid, the *inertia ellipsoid*, whose axes are the principal axes. Along axis $k$ the energy is $\tfrac12 I_k\omega^2$, so the semi-axis there is $\sqrt{2T/I_k}$, longest in the direction of least inertia. Now take the gradient of $\tfrac12\boldsymbol\omega^{\mathsf T}\mathbf I\boldsymbol\omega$ with respect to $\boldsymbol\omega$. Because $\mathbf I$ is symmetric, it's $\mathbf I\boldsymbol\omega$, which is $\mathbf L$, and a gradient is perpendicular to the surface on which its function is constant. So $\mathbf L$ is perpendicular to the ellipsoid at the tip of $\boldsymbol\omega$. Almost everywhere the surface is slanted to $\boldsymbol\omega$, and $\mathbf L$ points off somewhere else. Only at the ends of the axes does the surface meet $\boldsymbol\omega$ square-on, and only there are the two parallel.

::figure[A slice through the inertia ellipsoid. $\mathbf L$ is perpendicular to the surface at the tip of $\boldsymbol\omega$, so the two are parallel only along the principal axes.]{src="figures/inertia-tensor-ellipsoid.svg" alt="An ellipse whose long axis is the principal axis of least inertia and whose short axis is the axis of greatest inertia. An angular velocity vector omega runs from the center to a point on the ellipse, and the angular momentum L at that point is drawn perpendicular to the ellipse, pointing in a different direction from omega. At the end of the long axis, omega and L point the same way."}

## Finding the principal axes in a plane

For a body that isn't symmetric, the axes have to be calculated. A common case is one product of inertia, say $I_{xy}$, spoiling an otherwise symmetric body, so that $z$ stays a principal axis and all the work happens in the $x$–$y$ plane.

:::think
In the $x$–$y$ plane the block of the tensor is $\begin{bmatrix} I_{xx} & I_{xy} \\ I_{xy} & I_{yy}\end{bmatrix}$. Find its eigenvalues. What happens when $I_{xy} = 0$?

---

The eigenvalues make $\det(\mathbf I - \lambda\mathbb 1)$ zero, so the characteristic polynomial is

$$(I_{xx} - \lambda)(I_{yy} - \lambda) - I_{xy}^2 = 0$$

Multiplied out, that's $\lambda^2 - (I_{xx} + I_{yy})\lambda + I_{xx}I_{yy} - I_{xy}^2 = 0$, and the quadratic formula gives half the trace plus or minus a square root. Under the root is $\big(\tfrac{I_{xx} + I_{yy}}{2}\big)^2 - I_{xx}I_{yy} + I_{xy}^2$, and the first two terms tidy up into $\big(\tfrac{I_{xx} - I_{yy}}{2}\big)^2$ if you multiply them out. So

$$\lambda = \frac{I_{xx} + I_{yy}}{2} \pm \sqrt{\Big(\frac{I_{xx} - I_{yy}}{2}\Big)^2 + I_{xy}^2}$$

When $I_{xy} = 0$ the root is just $|I_{xx} - I_{yy}|/2$, the eigenvalues are $I_{xx}$ and $I_{yy}$, and the axes were principal already.
:::

The answer is the mean of the diagonal entries plus or minus a radius, and the $I_{xy}^2$ under the root can only make the radius bigger than $|I_{xx} - I_{yy}|/2$. So a product of inertia always pushes the two principal moments apart, one above both diagonal entries and one below. The bracket in the eigenvalues lesson did exactly this: diagonal entries of 8 and 5, principal moments of 9 and 4.

For the direction, ask which turn of the axes makes the product of inertia vanish. Turn $x$ and $y$ together by an angle $\varphi$, so that the new axes are $\hat{\mathbf x}' = (\cos\varphi, \sin\varphi)$ and $\hat{\mathbf y}' = (-\sin\varphi, \cos\varphi)$. The new product of inertia is the matrix's entry between those two directions, $\hat{\mathbf x}'^{\mathsf T}\,\mathbf I\,\hat{\mathbf y}'$. Multiply it out, and in the last step use the double-angle formulas $\cos^2\varphi - \sin^2\varphi = \cos 2\varphi$ and $2\sin\varphi\cos\varphi = \sin 2\varphi$:

$$\begin{aligned} I_{x'y'} &= -(I_{xx} - I_{yy})\sin\varphi\cos\varphi + I_{xy}(\cos^2\varphi - \sin^2\varphi) \\ &= I_{xy}\cos 2\varphi - \tfrac12(I_{xx} - I_{yy})\sin 2\varphi \end{aligned}$$

Set it to zero and divide by $\cos 2\varphi$:

$$\tan 2\varphi = \frac{2I_{xy}}{I_{xx} - I_{yy}}$$

The angle comes out doubled because the entries are quadratic in position, sums of products like $xy$. Turning the axes turns both factors of each product, and what comes out is $\cos^2\varphi$, $\sin^2\varphi$ and $\sin\varphi\cos\varphi$, which are all functions of $2\varphi$.

:::example[An off-center avionics box]
A spin-stabilized upper stage is axisymmetric about $x$, with $I_{xx} = 400\,\text{kg·m}^2$ and $I_{yy} = I_{zz} = 1{,}500\,\text{kg·m}^2$. A $20\,\text{kg}$ box is added at $\mathbf d = (1.0, 0.5, 0)\,\text{m}$ from the center of mass. Ignoring the small shift of the center of mass and the box's own inertia, how far does the axis of least inertia tilt away from $x$?

---

A guess first: twenty kilograms on a stage whose moments run to hundreds of kg·m² should tilt the axis by a degree or less.

We're treating the box as a point mass, so the parallel-axis theorem leaves only its $m(d^2\mathbb 1 - \mathbf d\mathbf d^{\mathsf T})$ part. With $d_x = 1.0$, $d_y = 0.5$ and $d_z = 0$,

$$\begin{aligned} \Delta I_{xx} &= m(d_y^2 + d_z^2) = 20\times0.25 = 5 \\ \Delta I_{yy} &= m(d_x^2 + d_z^2) = 20 \\ \Delta I_{xy} &= -m\,d_x d_y = -10 \end{aligned}$$

all in $\text{kg·m}^2$. So $I_{xx} = 405$, $I_{yy} = 1{,}520$ and $I_{xy} = -10$. Since $d_z = 0$, the products involving $z$ stay zero, so $z$ is still a principal axis and the tilt is in the $x$–$y$ plane:

$$\tan 2\varphi = \frac{2I_{xy}}{I_{xx} - I_{yy}} = \frac{-20}{-1{,}115} = 0.0179 \quad\Longrightarrow\quad \varphi \approx 0.51°$$

Half a degree, inside the guess, and it sounds like nothing. But a body spinning freely and steadily has to spin about a principal axis, so the stage now spins about an axis half a degree off its geometric one. The motor is lined up with the geometric axis, so its thrust sweeps a half-degree cone around the spin axis every revolution, and that's enough to spoil the pointing of a solid-motor burn. (Forcing the spin to be exactly about $x$ would be worse: as one of this lesson's practice problems shows, $\mathbf L$ would sit $\arctan(10/405) \approx 1.4°$ from $x$, and the stage would wobble.) So spinning stages are balanced on a spin table, with trim masses added until their products of inertia are negligible.
:::

```problem
id: principal-moments
level: 2
params:
  ixx: {range: [800, 1500], step: 50}
  iyy: {range: [300, 700], step: 50}
  ixy: {range: [-200, -40], step: 20}
derived:
  mean: (ixx + iyy) / 2
  root: sqrt(((ixx - iyy) / 2) ^ 2 + ixy ^ 2)
  imax: mean + root
  imin: mean - root
  phi: 0.5 * atand(2 * ixy / (ixx - iyy))
prompt: |
  A satellite's mass-properties report gives, in body axes, $I_{xx} = {{ixx}}$, $I_{yy} = {{iyy}}$ and $I_{xy} = {{ixy}}\,\text{kg·m}^2$, with $I_{xz} = I_{yz} = 0$. What's the largest principal moment of inertia in the $x$–$y$ plane?
answer: imax
unit: kg·m²
hints:
  - The principal moments are the eigenvalues of the $2\times2$ block.
  - $\lambda = \tfrac{I_{xx} + I_{yy}}{2} \pm \sqrt{\big(\tfrac{I_{xx} - I_{yy}}{2}\big)^2 + I_{xy}^2}$
solution: |
  With $I_{xz}$ and $I_{yz}$ zero, the principal moments in the plane are the eigenvalues of the $2\times2$ block, the mean of the diagonal plus or minus a radius:

  $$\lambda = \frac{ {{ixx}} + {{iyy}} }{2} \pm \sqrt{\Big(\frac{ {{ixx}} - {{iyy}} }{2}\Big)^2 + ({{ixy}})^2} = {{mean}} \pm {{root:4}}$$

  So the principal moments are ${{imax:4}}$ and ${{imin:4}}\,\text{kg·m}^2$. The larger, ${{imax:4}}\,\text{kg·m}^2$, is bigger than $I_{xx}$, as it has to be, because a product of inertia always pushes the eigenvalues apart. Its axis is turned from $x$ by $\varphi = \tfrac12\arctan\frac{2I_{xy}}{I_{xx}-I_{yy}} = {{phi:2}}^\circ$.
```

## Mass properties in flight

So far the tensor has been a fixed property of the body. For a rocket it isn't. A rocket's [[mass-properties]], meaning its mass, its center of mass and its inertia tensor, change all through a burn, because so much of the vehicle is propellant and the propellant is leaving.

:::rule[How mass properties change as propellant drains]
- The mass falls by whatever has been burned: the test rocket goes from $2{,}000$ to $1{,}200\,\text{kg}$, a Falcon 9 first stage from about $437$ to $26\,\text{t}$.
- The pitch inertia falls roughly in proportion to the mass, faster or slower depending on where the remaining propellant sits relative to the CG.
- The CG moves, by an amount and in a direction that depend on how the tanks are laid out, and that changes every lever arm in [the rocket as a rigid body](lesson:rocket-6dof).
- Liquids don't spin with the tank. When a smooth tank rolls, the propellant barely turns, so the effective roll inertia is close to that of the dry structure. In pitch the tank's walls have to shove the liquid sideways, so it moves with the tank, apart from [slosh](lesson:tvc-control).
:::

A controller's gains are worked out with $I$ in them, and the same gimbal torque turns a nearly empty rocket faster than a full one (one of this lesson's practice problems says by how much). So flight software carries tables of mass properties against propellant remaining, and engineers keep a mass-properties budget all through the design. Real hardware is measured before flight as well, on a spin table and by timing how it swings, because the predicted tensor is never quite right.

```problem
id: hopper-wet-dry
level: 2
params:
  F: {range: [15, 30], step: 1}
  d: {range: [1, 4], step: 0.5}
derived:
  iw: 2000 * 64 / 12
  idr: 1200 * 64 / 12
  Fn: F * 1000
  tau: Fn * 3.0 * sind(d)
  aw: deg(tau / iw)
  alr: tau / idr
  ad: deg(tau / idr)
prompt: |
  Treat the test rocket of this lesson as a uniform slender rod $8\,\text{m}$ long. Its gimbal pivot is $3.0\,\text{m}$ from the CG, and assume that doesn't change. With ${{F}}\,\text{kN}$ of thrust and the engine gimbaled ${{d}}^\circ$, what pitch angular acceleration does it reach when it's *dry* ($1{,}200\,\text{kg}$), in degrees per second squared?
answer: ad
unit: °/s²
hints:
  - A slender rod has $I = \tfrac1{12} m L^2$ about its center.
  - The gimbal torque is $F\,\ell\sin\delta$, from [rotational dynamics](lesson:rotational-dynamics).
solution: |
  First the moment of inertia. Dry, the rod formula gives $I = \tfrac1{12}\times1{,}200\times8^2 = {{idr}}\,\text{kg·m}^2$. (Full, it would be ${{iw:4}}\,\text{kg·m}^2$.)

  Next the torque. The thrust line misses the CG by the lever arm $\ell\sin\delta$, so $\tau = F\ell\sin\delta = {{Fn}}\times3.0\times\sin{{d}}^\circ = {{tau:5}}\,\text{N·m}$, and the angular acceleration is the torque over the moment of inertia:

  $$\ddot\theta = \frac{\tau}{I} = \frac{ {{tau:5}} }{ {{idr}} } = {{alr:3}}\,\text{rad/s}^2 \approx {{ad:3}}\,°/\text{s}^2$$

  Fully fueled, the same gimbal angle gives only ${{aw:3}}\,°/\text{s}^2$. The vehicle gets about $1.7$ times more responsive as it burns, which is just the ratio of the masses, $2{,}000/1{,}200$. A controller tuned for the full vehicle on the pad would be too aggressive near empty, and that's one reason gains are scheduled against the propellant remaining.
```

```problem
id: mass-properties-budget
type: self
level: 2
prompt: |
  A small-satellite team plans to point its camera with reaction wheels, and assumes that the spacecraft's body axes, the edges of its box-shaped structure, are its principal axes. A late design change moves a 6 kg battery from the center to one corner. Name two things that change in the attitude problem, and say what the team should do about it.
rubric:
  - The CM shifts, and the battery adds products of inertia ($-m\,d_xd_y$ and so on), so the geometric axes are no longer principal axes
  - Angular momentum is then not parallel to body rates about the geometric axes; torques about one axis couple into the others, and the moments about the axes change
  - Update the mass-properties model (recompute the tensor with the parallel-axis theorem and find the new principal axes as eigenvectors), recheck the controller gains and wheel sizing, and measure the flight unit
solution: |
  Moving the battery shifts the center of mass, and by the parallel-axis theorem it changes the diagonal moments and adds products of inertia, $-m\,d_xd_y$ and so on. With products of inertia in the tensor, the edges of the box are no longer principal axes. So a rotation commanded about one of them drags the angular momentum, and with it the response, partly onto the other axes, and the controller sees a cross-coupling it was never designed for.

  The team should update the mass-properties model, diagonalize the new tensor to find the new principal axes and moments, and recheck the controller gains and the wheel sizing against them. And they should plan to measure the real spacecraft's mass properties before flight, because the model will never be quite right.
```

:::recap
- $\mathbf L = \mathbf I\,\boldsymbol\omega$ with $\mathbf I = \sum m(r^2\mathbb 1 - \mathbf r\mathbf r^{\mathsf T})$: moments of inertia on the diagonal, products of inertia $-\sum m\,xy$ off it. $\mathbf L$ need not be parallel to $\boldsymbol\omega$.
- A vehicle's tensor is built up from standard shapes, each moved to the vehicle's center of mass with $\mathbf I + m(d^2\mathbb 1 - \mathbf d\mathbf d^{\mathsf T})$. Parts mounted off center create products of inertia.
- A slender rocket has a pitch inertia of about $\tfrac1{12}mL^2$, tens to hundreds of times its roll inertia.
- The principal axes are the eigenvectors of $\mathbf I$. In them the tensor is diagonal and $\mathbf L = (I_1\omega_1, I_2\omega_2, I_3\omega_3)$.
- Mass properties change as propellant drains, so controllers schedule their gains with them.
:::
