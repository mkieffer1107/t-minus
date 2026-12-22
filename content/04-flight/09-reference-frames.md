---
id: reference-frames
title: Reference Frames for Flight
summary: The inertial, Earth-fixed, local-level and body frames, what each one is for, and the rotation matrices that carry a vector from one to another.
minutes: 38
prereqs:
  - linear-algebra
  - circular-motion
exercises:
  - linear-algebra
objectives:
  - Describe the ECI, ECEF, local-level (ENU/NED) and body frames and say what each is for
  - Convert between geodetic coordinates and Earth-fixed position (spherical Earth)
  - Rotate a vector between frames with a rotation matrix
  - Account for the Earth's rotation when moving between ECI and ECEF
terms:
  - eci-frame
  - ecef-frame
  - body-frame
  - local-level-frame
  - latitude-longitude
  - frame-transformation
notes: "Spherical Earth throughout; WGS-84 mentioned. 2-D rotation worked fully with the columns-are-the-new-axes rule; R_z for ECI/ECEF; ENU-to-ECEF matrix from the unit vectors e, n, u; inclination formula cos i = cos φ sin Az derived with the ENU unit vectors as the payoff. 3-D attitude is left to the attitude part. Earth rotation rate 7.2921e-5 rad/s (sidereal day 86,164 s). No widget: the figure budget went to the stability, ascent and entry figures."
---

A launch vehicle on its pad at Cape Canaveral is standing still. Or is it? Measured against the concrete it certainly is. But the concrete, the rocket and the whole of Florida are being carried east by the turning of the Earth at about $409\,\text{m/s}$, which is roughly Mach 1.2. Measured against the stars, the rocket is going faster than sound before its engines have lit.

Both statements are right. They describe the same rocket in two different **frames of reference**, and the computer on board a launch vehicle works in at least four frames at once. The GPS receiver reports position in one of them. The gyroscopes measure rotation in another, and the thrust points along one of that frame's axes. The tracking radar on the ground works in a third, and Newton's laws only hold in a fourth.

A great many bugs in navigation software come down to the same mistake: somebody took a vector written in one frame and used it as if it were written in another. So the habit I'd like you to take from this lesson, before any of the mathematics, is that every vector you write down gets a frame attached to it.

## Four frames, four purposes

Why not pick one frame and stay in it? Because each of the four makes something easy that's awkward in the others, and what we need is a way of moving a vector from one to the next, a [[frame-transformation]]. Let's meet the frames first.

The first is **ECI**, Earth-centered inertial. Its origin is the center of the Earth and its $z$-axis points north along the Earth's rotation axis. The $x$-axis points at a fixed direction in space called the *vernal equinox* (in practice a standard catalog of stars pins it down, and the current standard is called "J2000"), and $y$ completes the right-handed set. This frame doesn't turn relative to the stars, and that's the whole point of it: the [[eci-frame]] is where Newton's laws and orbital motion take their simplest form. I should admit it isn't perfectly inertial. The Earth is going around the Sun, which means it's accelerating toward the Sun at about $6\,\text{mm/s}^2$. For a vehicle near the Earth that's a small effect, and it gets taken care of in the gravity model.

The second is **ECEF**, Earth-centered, Earth-fixed. It has the same origin and the same $z$-axis, but this frame turns with the Earth. Its $x$-axis points at the spot where the equator meets the Greenwich meridian, and $y$ completes the set. A point on the ground has coordinates here that never change, so the [[ecef-frame]] is the one for maps, launch sites and GPS.

How fast does ECEF turn relative to ECI? Once a day, but we have to be careful about which day. The Earth turns once *relative to the stars* in a **sidereal day** of 86,164 s. That's a little shorter than the 86,400 s solar day, because while the Earth turns it also moves along its orbit, and it has to turn a bit extra to bring the Sun back overhead. So the Earth's rotation rate is

$$\omega_E = \frac{2\pi}{86{,}164\,\text{s}} = 7.292\times10^{-5}\,\text{rad/s}$$

and we'll use that number all the way through the lesson.

The third is the **local-level** frame. Its origin sits at some chosen point, the launch pad or the vehicle itself, and its axes are tied to the ground there: **East, North, Up (ENU)**, or in aircraft and navigation practice **North, East, Down (NED)**. These are the directions somebody standing at that spot would call north and up, and they're what radars, range safety and pilots work in. Notice that the [[local-level-frame]] is a different frame at every place. "Up" at the Cape and "up" at Vandenberg point in different directions in space, so the frame at one is rotated relative to the frame at the other.

The fourth is the **body** frame, fixed to the vehicle with its origin at the center of mass. The aerospace convention is $x$ forward along the vehicle's axis, $y$ to the right and $z$ down. In the [[body-frame]] the vehicle itself is at rest, and the things bolted to it are easy to describe: thrust acts along the body $x$-axis, gimbal angles are defined here, and the accelerometers and gyroscopes measure here. The angle of attack $\alpha$ from the earlier lessons is the angle between the body $x$-axis and the vehicle's velocity relative to the air.

| Frame | Origin | Fixed to | Used for |
|---|---|---|---|
| ECI | Earth's center | the stars | orbits, equations of motion |
| ECEF | Earth's center | the rotating Earth | GPS, maps, ground tracks |
| Local-level (ENU/NED) | a site or the vehicle | the local horizon | radar, winds, "up" |
| Body | vehicle's CG | the vehicle | thrust, sensors, attitude |

:::think
Which of the four frames are inertial? One of them is the frame we all use when we're standing on the ground, and it isn't. What would you have to add to Newton's second law to work in it?

---

Only ECI is inertial, and that only approximately. ECEF turns at $\omega_E$. The local-level frame is attached to the ground, so it turns and accelerates along with the ground, and the body frame turns whenever the vehicle does.

To use Newton's second law in any of those three we'd have to add fictitious forces, the centrifugal and Coriolis accelerations of a rotating frame. That's the price of a frame in which the ground stands still. They're small: the centrifugal one at the equator is $\omega_E^2 R = 0.034\,\text{m/s}^2$, a third of a percent of $g$. But they're big enough to matter for guidance. So the clean way to work is to do the dynamics in ECI, where there's nothing to add, and then convert the answers into whichever frame people want to read them in.
:::

## Where on the Earth: latitude and longitude

Nobody gives the position of a launch pad as three distances from the center of the Earth. They give two angles and a height, and we need to turn those into ECEF coordinates.

Take the Earth to be a sphere of radius $R$, and put a point at altitude $h$ above it. Its [[latitude-longitude]] are the latitude $\phi$, which is the angle north of the equator, and the longitude $\lambda$, the angle east of the Greenwich meridian. We'll deal with the two angles one at a time.

First cut the Earth along the point's meridian, as in the figure. The point is a distance $R + h$ from the center, on a line tilted up by $\phi$ from the equatorial plane. So its height above that plane, which is its $z$-coordinate, is $(R + h)\sin\phi$, and its distance out from the rotation axis is $(R + h)\cos\phi$.

::figure[The Earth cut along a site's meridian. The latitude splits the distance from the center into a height above the equatorial plane and a distance out from the rotation axis. That second piece is the radius of the circle the Earth's rotation carries the site around.]{src="figures/reference-frames-meridian.svg" alt="A slice through the Earth along the meridian of a site at latitude phi. The site lies at distance R plus h from the center, at angle phi above the equatorial plane. Its distance from the rotation axis is (R + h) cos phi and its height above the equatorial plane is (R + h) sin phi."}

Now look straight down on the equatorial plane from above the north pole. The distance from the axis, $(R + h)\cos\phi$, lies in this plane along a direction at angle $\lambda$ from the ECEF $x$-axis. So it splits again, into $(R+h)\cos\phi\cos\lambda$ along $x$ and $(R+h)\cos\phi\sin\lambda$ along $y$. Put the three components together:

$$\mathbf r_{\text{ECEF}} = (R + h)\begin{pmatrix}\cos\phi\cos\lambda\\ \cos\phi\sin\lambda\\ \sin\phi\end{pmatrix}$$

Let's try it on two places where we know the answer. On the equator at the Greenwich meridian, $\phi = \lambda = 0$, and it gives $(R, 0, 0)$, a point on the ECEF $x$-axis, which is how we defined that axis. At the north pole, $\phi = 90^\circ$, it gives $(0, 0, R)$, on the $z$-axis. Good. And the part lying in the equatorial plane always has length $(R+h)\cos\phi$, the distance from the rotation axis, whatever the longitude is.

I've cheated by calling the Earth a sphere. It's really an oblate ellipsoid, whose radius at the equator is about 21 km longer than its radius at the poles. The standard model of it is called **WGS-84**, and it's the one GPS uses. On the ellipsoid there are two different latitudes: the one a plumb line gives you (geodetic) and the angle measured at the center (geocentric). They differ by up to about $0.2^\circ$, which is 20 km on the ground, so this isn't a correction you can skip in real software. We'll use the sphere in this course because it keeps the geometry in view, and production code uses WGS-84.

:::example[Where is the pad in space?]
Take Cape Canaveral launch complex 40, at $\phi = 28.56^\circ\,\text{N}$, $\lambda = 80.58^\circ\,\text{W}$, at sea level. Find its ECEF position and the speed at which the ground there moves through space.

---

For the position we need $R = 6{,}371\,\text{km}$, and we need to remember that longitude is measured eastward, so a west longitude goes in as $\lambda = -80.58^\circ$. Then the three components are

$$x = 6{,}371\cos28.56^\circ\cos(-80.58^\circ) = 916\,\text{km}$$
$$y = 6{,}371\cos28.56^\circ\sin(-80.58^\circ) = -5{,}520\,\text{km}$$
$$z = 6{,}371\sin28.56^\circ = 3{,}046\,\text{km}$$

The large negative $y$ makes sense: Florida is nearly a quarter of the way around the world to the west of Greenwich. And the three should still add up to a point on the surface, so check the length: $\sqrt{916^2 + 5{,}520^2 + 3{,}046^2} = 6{,}371\,\text{km}$.

Now the speed. The rotation carries the pad around a circle, and the radius of that circle is the pad's distance from the axis, $\rho = R\cos\phi$. Something going around a circle of radius $\rho$ at angular rate $\omega$ has speed $v = \omega\rho$ (from [circular motion](lesson:circular-motion)), so

$$
\begin{aligned}
v = \omega_E\,R\cos\phi &= 7.292\times10^{-5} \times 6.371\times10^6 \times \cos28.56^\circ \\[8pt]
&= 408\,\text{m/s}
\end{aligned}
$$

pointing due east. On the real, slightly flattened Earth the Cape is about 10 km farther from the axis than on our sphere, which adds 1 m/s and gives the $409\,\text{m/s}$ we started the lesson with. For comparison:

| Site | Speed of the ground (m/s) |
|---|:--:|
| the equator | 465 |
| Kourou, $5^\circ$ from the equator | 463 |
| Cape Canaveral | 409 |
| a pole | 0 |

This is the head start that gets credited in [the Δv budget](lesson:delta-v-budgets).
:::

```problem
id: surface-speed
level: 1
quick: true
cases:
  - {site: "Kourou", lat: 5.24}
  - {site: "Starbase, Texas", lat: 25.99}
  - {site: "Cape Canaveral", lat: 28.56}
  - {site: "Vandenberg", lat: 34.74}
  - {site: "Baikonur", lat: 45.96}
  - {site: "Plesetsk", lat: 62.9}
derived:
  v: 7.2921e-5 * 6371000 * cosd(lat)
prompt: |
  The Earth's rotation carries the ground at **{{site}}** (latitude ${{lat}}^\circ$) toward the east. How fast is it going? Take the rotation rate as $7.292\times10^{-5}\,\text{rad/s}$ and the Earth's radius as $6{,}371\,\text{km}$.
answer: v
unit: m/s
hint: The ground goes around a circle, and the radius of that circle isn't $R$. It's the site's distance from the rotation axis, $R\cos\phi$.
solution: |
  The site goes around a circle whose radius is its distance from the rotation axis, $R\cos\phi$, and something on a circle of radius $\rho$ turning at $\omega$ moves at $\omega\rho$. With the radius in meters,

  $$v = \omega_E\,R\cos\phi = 7.292\times10^{-5} \times 6.371\times10^6 \times \cos {{lat}}^\circ = {{v:3}}\,\text{m/s}$$

  It's fastest at the equator, $465\,\text{m/s}$, and falls off with the cosine of the latitude from there.
```

```problem
id: ecef-x
level: 1
cases:
  - {site: "Cape Canaveral", lat: 28.56, lon: -80.58}
  - {site: "Starbase, Texas", lat: 25.99, lon: -97.15}
  - {site: "Kourou", lat: 5.24, lon: -52.77}
  - {site: "Wallops Island", lat: 37.94, lon: -75.46}
params:
  h: {choice: [0, 10, 50, 100]}
derived:
  x: (6371 + h) * cosd(lat) * cosd(lon)
prompt: |
  A vehicle is over **{{site}}** (latitude ${{lat}}^\circ$, longitude ${{lon}}^\circ$) at an altitude of ${{h}}\,\text{km}$. Treat the Earth as a sphere of radius $6{,}371\,\text{km}$. What's the $x$-component of the vehicle's position in ECEF coordinates?
answer: x
unit: km
hints:
  - The $x$-component is $(R + h)\cos\phi\cos\lambda$. A west longitude goes in as a negative angle.
solution: |
  The vehicle is $R + h$ from the center. The factor $\cos\phi$ takes the part of that distance lying in the equatorial plane, and $\cos\lambda$ takes the part of *that* lying along the ECEF $x$-axis:

  $$x = (R + h)\cos\phi\cos\lambda = (6{,}371 + {{h}})\cos {{lat}}^\circ\cos({{lon}}^\circ) = {{x:4}}\,\text{km}$$
```

## Rotation matrices

Suppose we know a vector's components in one frame, and we want its components in a second frame that's turned relative to the first. The tool for that is the [[rotation-matrix]], which you met in [linear algebra](lesson:linear-algebra). There it turned a vector. Here the vector stays where it is and we change the axes we describe it with, and I want to go through that carefully in two dimensions, where we can see everything.

Frame $A$ has axes $\hat{\mathbf a}_1, \hat{\mathbf a}_2$. Frame $B$ has the same origin but is turned counterclockwise by an angle $\theta$. If we write the $B$ axes out in frame $A$, the first one is tipped up by $\theta$ and the second is a quarter turn ahead of it:

$$\hat{\mathbf b}_1 = (\cos\theta, \sin\theta), \qquad \hat{\mathbf b}_2 = (-\sin\theta, \cos\theta)$$

Now take a vector $\mathbf v$ whose components in frame $B$ are $(v_{B1}, v_{B2})$. What that means is that $\mathbf v$ is made of $v_{B1}$ of the first $B$ axis and $v_{B2}$ of the second,

$$\mathbf v = v_{B1}\hat{\mathbf b}_1 + v_{B2}\hat{\mathbf b}_2$$

and we've just written both of those axes in $A$ coordinates. Put them in:

$$\mathbf v = v_{B1}\begin{pmatrix}\cos\theta\\ \sin\theta\end{pmatrix} + v_{B2}\begin{pmatrix}-\sin\theta\\ \cos\theta\end{pmatrix} = \begin{pmatrix}v_{B1}\cos\theta - v_{B2}\sin\theta\\ v_{B1}\sin\theta + v_{B2}\cos\theta\end{pmatrix}$$

The right-hand side is $\mathbf v$ in $A$ coordinates, and it's a matrix multiplying the $B$ components:

$$\begin{pmatrix}v_{A1}\\ v_{A2}\end{pmatrix} = \underbrace{\begin{pmatrix}\cos\theta & -\sin\theta\\ \sin\theta & \cos\theta\end{pmatrix}}_{R(\theta)}\begin{pmatrix}v_{B1}\\ v_{B2}\end{pmatrix}$$

Look at where the columns of that matrix came from. The first column is $\hat{\mathbf b}_1$ and the second is $\hat{\mathbf b}_2$. We never needed the angle as such, only where the new axes point.

:::key[The columns rule]
The columns of the matrix that converts $B$-components into $A$-components are the axes of $B$ written in $A$.

The matrix is orthogonal, so its inverse is its transpose: $\mathbf v_B = R^{T}\mathbf v_A$.
:::

If you remember one thing from this lesson, I'd make it this rule. With it you can write down the matrix between any two frames, in any number of dimensions, as soon as you can say where the new axes point. You write each of them in the old frame and stand them side by side as columns.

And going back the other way costs nothing. The new axes are perpendicular unit vectors, so each column dotted with itself gives 1 and dotted with a different column gives 0, and those dot products are exactly the entries of $R^TR$. That's what "orthogonal" says, $R^TR = I$: rotate, then multiply by the transpose, and you're back where you started.

:::example[Thrust in the local frame]
A rocket's body $x$-axis points $20^\circ$ above due east, in the vertical plane containing east and up. The engines produce $F = 7{,}607\,\text{kN}$ along the body axis, the liftoff thrust of a Falcon 9. What are the components of the thrust in the local (east, up) frame?

---

In the body frame the thrust is all along the first axis, $(F, 0)$. We want it in (east, up), so by the columns rule we need the body axes written in (east, up). The nose is tipped up $20^\circ$ from east, so $\hat{\mathbf b}_1 = (\cos20^\circ, \sin20^\circ)$. For the second axis I'll take the direction a quarter turn counterclockwise from the nose, in the same plane, $\hat{\mathbf b}_2 = (-\sin20^\circ, \cos20^\circ)$. (That's "up" as seen from the nose, the opposite of the body $z$-axis, which points down. It makes no difference here, because the thrust has no component along it.) Those two are the columns:

$$\begin{pmatrix}F_E\\ F_U\end{pmatrix} = \begin{pmatrix}\cos20^\circ & -\sin20^\circ\\ \sin20^\circ & \cos20^\circ\end{pmatrix}\begin{pmatrix}7{,}607\\ 0\end{pmatrix} = \begin{pmatrix}7{,}148\\ 2{,}602\end{pmatrix}\,\text{kN}$$

So 7,148 kN of the thrust pushes east and 2,602 kN pushes up. Compare that upward part with the vehicle's weight at liftoff, which is roughly 5,400 kN. It's less than half. A rocket tipped this far over on the pad wouldn't climb at all. It only flies at an attitude like this much later, when it's a lot lighter and already moving fast.
:::

```problem
id: rotate-2d
level: 2
quick: true
params:
  theta: {range: [10, 80], step: 5}
  ve: {range: [100, 1500], step: 50}
  vu: {range: [100, 1500], step: 50}
derived:
  vb: ve * cosd(theta) + vu * sind(theta)
prompt: |
  In the local frame a vehicle's velocity is ${{ve}}\,\text{m/s}$ east and ${{vu}}\,\text{m/s}$ up. Its nose points ${{theta}}^\circ$ above the horizontal, in the east-up plane. What's the component of the velocity along the nose (the body $x$-axis)?
answer: vb
unit: m/s
hints:
  - The body frame is the local frame turned through $\theta$. We're going from local components to body components, so it's the transpose that's wanted, $\mathbf v_B = R^T\mathbf v_A$, where the columns of $R$ are the body axes written in the local frame.
  - The first row of $R^T$ is the first column of $R$, which is the body $x$-axis in local components, $(\cos\theta, \sin\theta)$.
solution: |
  We only need one row of $R^T$. Its first row is the body $x$-axis written in (east, up) components, $(\cos\theta, \sin\theta)$, so multiplying it into the velocity is just taking the dot product of the velocity with the nose direction:

  $$v_{Bx} = v_E\cos\theta + v_U\sin\theta = {{ve}}\cos {{theta}}^\circ + {{vu}}\sin {{theta}}^\circ = {{vb:4}}\,\text{m/s}$$
```

Three dimensions work the same way. Turn a frame about its $z$-axis by an angle $\theta$, and the new $x$ and $y$ axes are the two we had in the plane, with a zero added for their $z$-component, while the $z$-axis hasn't moved and is still $(0, 0, 1)$. Stand those three up as columns:

$$R_z(\theta) = \begin{pmatrix}\cos\theta & -\sin\theta & 0\\ \sin\theta & \cos\theta & 0\\ 0 & 0 & 1\end{pmatrix}$$

The rotations $R_x$ and $R_y$ about the other two axes look much the same. A general change of frame is a product of several of these, and now the order matters, because rotations in three dimensions don't commute. Turn something $90^\circ$ about $x$ and then $90^\circ$ about $z$, and it ends up facing a different way than if you'd done the two turns in the other order. (Try it with a book.) The full story of three-dimensional attitude, with Euler angles and quaternions, comes in [the attitude part of the course](lesson:rotations-3d).

## A turning Earth

Now we can connect the first two frames. ECI and ECEF share an origin and a $z$-axis. The only difference between them is that ECEF has turned about $z$ through some angle, and that angle keeps growing at the Earth's rotation rate:

$$\theta_E(t) = \theta_0 + \omega_E\,t$$

Here $\theta_0$ is the angle from the ECI $x$-axis to the Greenwich meridian at $t = 0$. The figure shows it from above the north pole.

This is exactly the situation the columns rule was made for. The ECEF axes are the ECI axes turned about $z$ by $\theta_E$, so written in ECI they're the columns of $R_z(\theta_E)$, and that matrix converts ECEF components into ECI components:

$$\mathbf r_{\text{ECI}} = R_z(\theta_E)\,\mathbf r_{\text{ECEF}}$$

A site on the ground has ECEF coordinates that never change, and an ECI position that swings around once every sidereal day. Its angle from the ECI $x$-axis, which astronomers call its right ascension, is $\lambda + \theta_E$.

::figure[The Earth seen from above the north pole. The inertial x-axis stays fixed among the stars while the Earth-fixed one turns with the Greenwich meridian. A launch site is carried around the circle of its latitude at speed $\omega_E R\cos\phi$.]{src="figures/reference-frames-eci-ecef.svg" alt="The Earth seen from above the north pole. The ECI x-axis points to a fixed direction among the stars. The ECEF x-axis, through the Greenwich meridian, has turned from it by the angle theta E, which grows at the Earth's rotation rate. A launch site at longitude lambda sits at angle lambda + theta E from the ECI x-axis, on a circle of radius R cos phi, and is carried eastward along that circle at speed omega E R cos phi."}

Positions were easy. Velocities take more care, and this is where people go wrong: you can't just rotate the ground-relative velocity into ECI, because the matrix doing the rotating is itself changing with time. To see what that does, differentiate $\mathbf r_{\text{ECI}} = R_z(\theta_E)\,\mathbf r_{\text{ECEF}}$ with the product rule. There are two terms,

$$\mathbf v_{\text{ECI}} = R_z\,\dot{\mathbf r}_{\text{ECEF}} + \dot R_z\,\mathbf r_{\text{ECEF}}$$

The first is what we'd have guessed: the velocity relative to the ground, $\dot{\mathbf r}_{\text{ECEF}} = \mathbf v_{\text{ECEF}}$, carried over into ECI. The second is there even for something bolted to the ground, so it must be the motion the ground itself gives the point. Let's work it out. By the chain rule $\dot R_z$ is the derivative of $R_z$ with respect to its angle, times $\dot\theta_E = \omega_E$. Differentiate each entry of $R_z$ (the 1 in the corner is a constant and goes to zero):

$$\dot R_z = \omega_E\begin{pmatrix}-\sin\theta_E & -\cos\theta_E & 0\\ \cos\theta_E & -\sin\theta_E & 0\\ 0 & 0 & 0\end{pmatrix}$$

Multiply that into a position $\mathbf r_{\text{ECEF}} = (x, y, z)$:

$$\dot R_z\,\mathbf r_{\text{ECEF}} = \omega_E\begin{pmatrix}-x\sin\theta_E - y\cos\theta_E\\ x\cos\theta_E - y\sin\theta_E\\ 0\end{pmatrix}$$

I claim this is a familiar thing in disguise. Write the Earth's rotation as a vector along the polar axis, $\boldsymbol\omega_E = \omega_E\,\hat{\mathbf z}$, and take its cross product with the position: $\boldsymbol\omega_E\times\mathbf r_{\text{ECEF}} = \omega_E\,(-y, x, 0)$. Now rotate that into ECI with $R_z(\theta_E)$. The first row gives $\omega_E(-y\cos\theta_E - x\sin\theta_E)$ and the second gives $\omega_E(-y\sin\theta_E + x\cos\theta_E)$, which are the two entries we just found. So $\dot R_z\,\mathbf r = R_z(\boldsymbol\omega_E\times\mathbf r)$, and the velocity is

$$\mathbf v_{\text{ECI}} = R_z(\theta_E)\left[\mathbf v_{\text{ECEF}} + \boldsymbol\omega_E\times\mathbf r_{\text{ECEF}}\right], \qquad \boldsymbol\omega_E = \omega_E\,\hat{\mathbf z}$$

In words: take the velocity relative to the ground, add the velocity of the ground underneath, and then rotate the sum into ECI. The extra term $\omega_E(-y, x, 0)$ has size $\omega_E\sqrt{x^2 + y^2}$, which is $\omega_E$ times the distance from the axis, $\omega_E R\cos\phi$ for a point on the surface, and it points east. For a rocket sitting on the pad $\mathbf v_{\text{ECEF}} = 0$, and what's left is the $409\,\text{m/s}$ eastward that we found for the Cape.

```problem
id: spin-angle
level: 1
params:
  mins: {range: [10, 180], step: 10}
derived:
  ang: 7.2921e-5 * mins * 60 * 180 / pi
prompt: |
  A launch window opens ${{mins}}\,\text{minutes}$ after a reference time. Through what angle, in degrees, has the Earth turned relative to the stars in between? ($\omega_E = 7.292\times10^{-5}\,\text{rad/s}$.)
answer: ang
unit: degrees
hint: The rate is in radians per second, so put the time in seconds, multiply, and then turn the radians into degrees.
solution: |
  The angle is the rate times the time. The time has to be in seconds, which is the factor of 60, and the answer comes out in radians, so the last factor converts to degrees:

  $$\theta = \omega_E\,t = 7.292\times10^{-5} \times {{mins}} \times 60 \times \frac{180^\circ}{\pi} = {{ang:3}}^\circ$$

  That's about a quarter of a degree a minute, or $15.04^\circ$ an hour. The $15^\circ$ an hour you'd get from 360° in 24 hours is slightly less, because the turn relative to the stars takes a sidereal day, which is a little short of 24 hours.
```

```problem
id: eci-expression
type: expression
level: 2
vars: {R: [6.2e6, 6.5e6], phi: [0, 1.2], lam: [-3, 0], w: [7.2e-5, 7.4e-5], t: [0, 80000]}
prompt: |
  A point sits on a spherical Earth at radius `R`, latitude `phi` and longitude `lam` (both in radians). The Earth turns at the rate `w`. Write the point's ECI $x$-coordinate at a time `t` seconds after the ECI and ECEF $x$-axes were lined up.
answer: R * cos(phi) * cos(lam + w * t)
answerTex: R\cos\phi\cos(\lambda + \omega t)
hints:
  - The ECEF position is $R(\cos\phi\cos\lambda,\ \cos\phi\sin\lambda,\ \sin\phi)$.
  - To get from ECEF to ECI, multiply by $R_z(\omega t)$. Only its first row is needed for $x$, and that row is $(\cos\omega t, -\sin\omega t, 0)$.
solution: |
  The axes were lined up at $t = 0$, so the Earth has turned through $\omega t$ and $\mathbf r_{\text{ECI}} = R_z(\omega t)\,\mathbf r_{\text{ECEF}}$. The ECEF position is $R(\cos\phi\cos\lambda,\ \cos\phi\sin\lambda,\ \sin\phi)$. Multiply the first row of $R_z(\omega t)$, which is $(\cos\omega t, -\sin\omega t, 0)$, into it, and the bracket that comes out is the angle-addition formula for a cosine:

  $$x_{\text{ECI}} = R\cos\phi\,(\cos\omega t\cos\lambda - \sin\omega t\sin\lambda) = R\cos\phi\cos(\lambda + \omega t)$$

  So all the rotation has done is move the site's angle in space on from $\lambda$ to $\lambda + \omega t$, which is what you'd have guessed.
```

## The local axes, seen from ECEF

One pair of frames is still unconnected: the local-level frame at a site, and ECEF. The columns rule says the matrix from ENU to ECEF has the east, north and up directions as its columns, each written in ECEF. So where do those three point?

Up is the easy one. It's the direction straight away from the center of the Earth, which is the ECEF position divided by its length. We have the position from earlier,

$$\mathbf r_{\text{ECEF}} = (R + h)\begin{pmatrix}\cos\phi\cos\lambda\\ \cos\phi\sin\lambda\\ \sin\phi\end{pmatrix}$$

so dropping the factor $R + h$ leaves $\hat{\mathbf u} = (\cos\phi\cos\lambda,\ \cos\phi\sin\lambda,\ \sin\phi)$.

East is the direction you move in when your longitude increases and nothing else changes. So differentiate the position with respect to $\lambda$:

$$\frac{\partial\mathbf r}{\partial\lambda} = (R + h)\begin{pmatrix}-\cos\phi\sin\lambda\\ \cos\phi\cos\lambda\\ 0\end{pmatrix}$$

Its length is $(R+h)\cos\phi$, since $\sin^2\lambda + \cos^2\lambda = 1$. Divide by that and we have a unit vector, $\hat{\mathbf e} = (-\sin\lambda,\ \cos\lambda,\ 0)$. It has no $z$-component, as it shouldn't: going east never takes you any closer to the pole.

North is the direction you move in when your latitude increases, so this time differentiate with respect to $\phi$:

$$\frac{\partial\mathbf r}{\partial\phi} = (R + h)\begin{pmatrix}-\sin\phi\cos\lambda\\ -\sin\phi\sin\lambda\\ \cos\phi\end{pmatrix}$$

The length of the column is 1 already ($\sin^2\phi$ times one, plus $\cos^2\phi$), so $\hat{\mathbf n} = (-\sin\phi\cos\lambda,\ -\sin\phi\sin\lambda,\ \cos\phi)$. Stand east, north and up side by side and we have the matrix:

$$R_{\text{ECEF}\leftarrow \text{ENU}} = \begin{pmatrix}-\sin\lambda & -\sin\phi\cos\lambda & \cos\phi\cos\lambda\\ \cos\lambda & -\sin\phi\sin\lambda & \cos\phi\sin\lambda\\ 0 & \cos\phi & \sin\phi\end{pmatrix}$$

Look along the bottom row, because we're about to need it. It holds the $z$-components of the three local axes, which is how much of each points along the Earth's polar axis: none of east, $\cos\phi$ of north, $\sin\phi$ of up. At the equator north is parallel to the polar axis and up is perpendicular to it. At the pole it's the other way around.

## Frames at work: launch azimuth

Launches from Florida to the Space Station don't go east, which is the way the Earth's spin would help most. They head northeast, up the coast, and with the local axes in hand we can work out why they have to.

At liftoff the direction the vehicle flies off in is described by its *azimuth* $A_z$, the compass bearing of its velocity, measured clockwise from north in the local horizontal plane. So in the local ENU frame the unit vector along the velocity is

$$\hat{\mathbf v} = \sin A_z\,\hat{\mathbf e} + \cos A_z\,\hat{\mathbf n}$$

(try $A_z = 0$, which gives north, and $A_z = 90^\circ$, which gives east). The unit vector along the position, from the center of the Earth to the vehicle, is $\hat{\mathbf u}$.

An orbit lies in a plane, the plane containing the position and the velocity, and the way to name a plane is by the direction perpendicular to it. That's the direction of the angular momentum, $\hat{\mathbf h} = \hat{\mathbf u}\times\hat{\mathbf v}$. The orbit's *inclination* $i$ is the tilt of its plane away from the equator, and that's the same as the angle between $\hat{\mathbf h}$ and the polar axis. So $\cos i$ is just the $z$-component of $\hat{\mathbf h}$ in ECEF, $h_z$.

:::think
Work out $\hat{\mathbf h} = \hat{\mathbf u}\times\hat{\mathbf v}$ in the local frame. ENU is right-handed, so $\hat{\mathbf e}\times\hat{\mathbf n} = \hat{\mathbf u}$, $\hat{\mathbf n}\times\hat{\mathbf u} = \hat{\mathbf e}$ and $\hat{\mathbf u}\times\hat{\mathbf e} = \hat{\mathbf n}$. Then find its component along the polar axis, using the bottom row of the ENU matrix for the $z$-components of $\hat{\mathbf e}$ and $\hat{\mathbf n}$. What is $\cos i$?

---

Cross $\hat{\mathbf u}$ into the two parts of the velocity one at a time. The third relation says $\hat{\mathbf u}\times\hat{\mathbf e} = \hat{\mathbf n}$, so the east part turns into north. The second says $\hat{\mathbf n}\times\hat{\mathbf u} = \hat{\mathbf e}$, and swapping the order of a cross product flips its sign, so $\hat{\mathbf u}\times\hat{\mathbf n} = -\hat{\mathbf e}$ and the north part turns into minus east:

$$
\begin{aligned}
\hat{\mathbf h} &= \hat{\mathbf u}\times(\sin A_z\,\hat{\mathbf e} + \cos A_z\,\hat{\mathbf n}) \\[8pt]
&= \sin A_z\,\hat{\mathbf n} - \cos A_z\,\hat{\mathbf e}
\end{aligned}
$$

Now the $z$-component. East lies in the equatorial plane and has none. North has $\cos\phi$. So $h_z = \sin A_z\cos\phi$, and

$$\cos i = \cos\phi\,\sin A_z$$
:::

That one line, $\cos i = \cos\phi\sin A_z$, answers the question. A sine is never more than 1, so $\cos i \leq \cos\phi$, which says the inclination can never be less than the latitude of the launch site. You get the lowest one, $i = \phi$, by launching due east $(A_z = 90^\circ)$, and every other azimuth gives something larger. Here's the geometry behind it: the orbit's plane has to pass through the center of the Earth and through the launch site, and a plane through a point at latitude $\phi$ can't be tilted less than $\phi$ from the equator.

The Space Station's orbit has $i = 51.6^\circ$, and the Cape is at $\phi = 28.56^\circ$. Solve for the azimuth:

$$\sin A_z = \frac{\cos 51.6^\circ}{\cos 28.56^\circ} = \frac{0.621}{0.878} = 0.707$$

That's $A_z = 45^\circ$, due northeast. I should say that this is the azimuth of the velocity as seen from ECI. The azimuth relative to the ground is a degree or two different, because the Earth's rotation has already given the vehicle some eastward velocity, and [the launch-window lesson](lesson:launch-windows) makes that correction.

```problem
id: inclination-from-azimuth
level: 2
cases:
  - {site: "Cape Canaveral", lat: 28.56}
  - {site: "Starbase, Texas", lat: 25.99}
  - {site: "Kourou", lat: 5.24}
params:
  az: {range: [45, 90], step: 5}
derived:
  inc: acosd(cosd(lat) * sind(az))
prompt: |
  A rocket leaves **{{site}}** (latitude ${{lat}}^\circ$) on an inertial azimuth of ${{az}}^\circ$, measured clockwise from north. What's the inclination of its orbit? Use $\cos i = \cos\phi\sin A_z$.
answer: inc
unit: degrees
hint: Work out $\cos\phi\sin A_z$, which is the cosine of the inclination, and take its inverse cosine.
solution: |
  The formula gives the cosine of the inclination, so we multiply the two factors and then take the inverse cosine:

  $$\cos i = \cos {{lat}}^\circ \times \sin {{az}}^\circ \quad\Longrightarrow\quad i = {{inc:4}}^\circ$$

  Check it against the limit: due east ($90^\circ$) gives $i = \phi$, and that's the lowest inclination the site can reach without a plane change.
```

```problem
id: azimuth-for-inclination
level: 3
cases:
  - {site: "Cape Canaveral", lat: 28.56}
  - {site: "Starbase, Texas", lat: 25.99}
  - {site: "Kourou", lat: 5.24}
params:
  inc: {range: [35, 65], step: 2.5}
derived:
  az: asind(cosd(inc) / cosd(lat))
prompt: |
  A satellite is to go from **{{site}}** (latitude ${{lat}}^\circ$) into an orbit of inclination ${{inc}}^\circ$. What launch azimuth does that take? Give the one on the northeast branch, between $0^\circ$ and $90^\circ$, measured clockwise from north.
answer: az
unit: degrees
hints:
  - It's $\cos i = \cos\phi\sin A_z$ again, and this time the unknown is $A_z$. Divide by $\cos\phi$ first.
solution: |
  Start from $\cos i = \cos\phi\sin A_z$ and divide both sides by $\cos\phi$ to get the azimuth on its own:

  $$\sin A_z = \frac{\cos i}{\cos\phi} = \frac{\cos {{inc}}^\circ}{\cos {{lat}}^\circ}$$

  Taking the inverse sine gives $A_z = {{az:4}}^\circ$ on the northeast branch. The inverse sine has a second answer, the mirror-image southeast azimuth $180^\circ - A_z$, and it gives the same inclination. Which of the two a site can actually use depends on what lies downrange.
```

```problem
id: frames-self
type: self
level: 2
prompts:
  - |
    An inertial measurement unit bolted to a rocket reports the acceleration it senses, in the body frame. In four or five sentences, say which frames and which transformations it takes to turn that into the vehicle's position relative to the launch pad.
  - |
    A colleague says "the rocket is standing still on the pad, so its velocity is zero". In four or five sentences, say which frame that's true in, and what the velocity is in the frame where Newton's laws hold.
rubric:
  - Every vector needs a frame. Newton's laws hold in ECI, while ECEF and the local frame turn with the Earth and the body frame turns with the vehicle
  - On the pad the velocity is zero in ECEF and in the local frame, but about 400 m/s eastward in ECI at Florida's latitude, the rotation rate times the distance from the axis
  - Inertial navigation works in ECI and starts from that velocity. It rotates the body-frame acceleration into ECI with the attitude, adds gravity, integrates twice, and then rotates the position into ECEF with the Earth rotation angle and into the local frame at the pad
solution: |
  Start with the rocket on the pad. There it's at rest in ECEF and in the local frame, so in those frames its velocity really is zero. But Newton's laws hold in ECI, and in ECI the ground is carrying the rocket east at $\omega_E R\cos\phi$, about $409\,\text{m/s}$ at the Cape. That's the velocity that counts for the orbit, and it's the one inertial navigation has to start from.

  The navigation itself uses every frame in the lesson. The accelerometers measure in the body frame, so the first thing we need is the attitude, the rotation from body axes to inertial axes, and that's tracked by integrating the gyroscope outputs. Multiply the body-frame acceleration by that rotation matrix and we have it in ECI. Then we add the gravitational acceleration, which the accelerometers can't feel, and integrate twice, starting from the pad's position and that eastward velocity, to get the inertial velocity and position. To say where that is relative to the pad, we rotate the position into ECEF with $R_z(\theta_E)^T$, subtract the pad's own ECEF position, and rotate the difference into the local ENU frame at the pad with the transpose of the ENU matrix.
```

:::recap
- Every vector needs a frame. The four standard frames are ECI (inertial, for dynamics), ECEF (rotating with the Earth, for maps and GPS), local-level ENU/NED (for the horizon) and body (for thrust and sensors).
- The Earth turns at $\omega_E = 7.292\times10^{-5}\,\text{rad/s}$ (one sidereal day, 86,164 s). The ground at latitude $\phi$ moves east at $\omega_E R\cos\phi$, which is about 409 m/s at the Cape.
- On a spherical Earth $\mathbf r_{\text{ECEF}} = (R+h)(\cos\phi\cos\lambda,\ \cos\phi\sin\lambda,\ \sin\phi)$. WGS-84 describes the real ellipsoid.
- The columns of the rotation matrix from $B$ to $A$ are the axes of $B$ written in $A$, and the inverse is the transpose. ECI and ECEF differ by $R_z(\omega_E t + \theta_0)$.
- Velocities pick up the motion of the ground: $\mathbf v_{\text{ECI}} = R_z(\theta_E)\,[\mathbf v_{\text{ECEF}} + \boldsymbol\omega_E\times\mathbf r_{\text{ECEF}}]$.
- With the ENU axes, $\cos i = \cos\phi\sin A_z$, so the inclination can't be less than the latitude of the launch site.
:::
