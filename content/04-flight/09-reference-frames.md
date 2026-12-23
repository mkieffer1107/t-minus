---
id: reference-frames
title: Reference Frames for Flight
summary: The inertial, Earth-fixed, local-level and body frames, what each one is for, and the rotation matrices that carry a vector from one to another.
minutes: 90
prereqs:
  - linear-algebra
  - circular-motion
exercises:
  - linear-algebra
  - circular-motion
objectives:
  - Describe the ECI, ECEF, local-level (ENU/NED) and body frames and say what each is for
  - Convert between geodetic coordinates and Earth-fixed position (spherical Earth)
  - Rotate a vector between frames with a rotation matrix
  - Account for the Earth's rotation when moving between ECI and ECEF
  - Find the inclination that a launch azimuth gives, and the inclinations a site can reach
practice:
  - where-did-it-land
  - radar-says
  - which-way-is-north
  - gps-speed
  - drifting-ground-track
  - can-we-sell-it
  - one-frame-for-everything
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

```problem
id: one-frame-for-everything
type: self
level: 2
prompt: |
  You're writing the navigation software for a launcher that takes about 500 s to reach orbit. In the design review a colleague says: "The pad, the tracking stations and the GPS receiver are all in ECEF, so let's do everything in ECEF. One frame, no conversions, and a whole class of bugs is gone. The Earth turns so slowly that nobody will notice."

  Write your reply. Put a number on "nobody will notice", say what you'd do instead, and say whether your colleague could be made right.
rubric:
  - ECEF turns with the Earth, so Newton's second law needs the Coriolis and centrifugal terms there
  - "A number: near orbital speed the Coriolis term $2\\omega_E v$ is up to about 1.1 m/s², a tenth of $g$ (or the equivalent, that the neglected speeds add up to some hundreds of m/s over the ascent)"
  - Recommends doing the dynamics in ECI, starting with the pad's eastward speed, and converting at the edges, where GPS data come in and where positions are reported
  - (Bonus) ECEF can be made to work if both terms are included, but conversions don't go away, because thrust and the inertial sensors are in the body frame
solution: |
  It would be noticed. ECEF turns with the Earth, so a vehicle obeying $F = ma$ in space doesn't obey it in ECEF. Two terms are missing, as we saw in [circular motion](lesson:circular-motion). The centrifugal one is at most $\omega_E^2 R \approx 0.034\,\text{m/s}^2$. The Coriolis one is up to $2\omega_E v$, and it grows with the speed. At $7{,}670\,\text{m/s}$ it's

  $$2 \times 7.292\times10^{-5} \times 7{,}670 \approx 1.1\,\text{m/s}^2$$

  which is more than a tenth of $g$. Take half of that as an average over the ascent, and after 500 s the computed velocity is off by something like $0.5 \times 500 = 250\,\text{m/s}$. That isn't an orbit anybody ordered.

  I'd integrate the equations of motion in ECI, where nothing has to be added, and start them with the eastward speed the pad already has, $409\,\text{m/s}$ at the Cape. GPS fixes get converted from ECEF as they come in, and positions get converted back when somebody wants a map. I'd put those conversions in one well-tested place, and I'd put the frame in the name of every vector.

  Your colleague could be made right by adding both terms to the equations in ECEF. That's legitimate, and some software does it. But it wouldn't get rid of conversions. The thrust and the accelerometer readings come in the body frame, so there's an attitude to keep track of either way.
```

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

```problem
id: where-did-it-land
level: 1
params:
  lat: {range: [24, 40], step: 1}
  lon: {range: [136, 160], step: 1}
  off: {range: [4, 9], step: 0.5}
  way: {choice: [-1, 1]}
derived:
  x: round(6371 * cosd(lat) * cosd(-lon))
  y: round(6371 * cosd(lat) * sind(-lon))
  z: round(6371 * sind(lat))
  r: sqrt(x^2 + y^2 + z^2)
  phi: asind(z / 6371)
  ship: lon + way * off
  alpha: atand(y / x)
  west: 180 - alpha
  dl: abs(ship - west)
  dlr: rad(dl)
  rho: 6371 * cosd(phi)
  D: rho * dlr
prompt: |
  This one is half done, and you finish it.

  A capsule has splashed down in the Pacific. Its beacon sends its position in ECEF coordinates, in kilometers:

  $$(x, y, z) = ({{x}},\ {{y}},\ {{z}})$$

  The recovery ship is waiting at the same latitude, at a longitude of ${{ship}}^\circ$ W. How far does it have to go, sailing along the circle of latitude?

  **First,** the length of the vector is $\sqrt{x^2 + y^2 + z^2} \approx {{r:4}}\,\text{km}$, the radius of the Earth, so the capsule really is on the surface.

  **Second,** the height above the equatorial plane is $z = R\sin\phi$, so $\sin\phi = {{z}}/6{,}371$ and the capsule is at a latitude of ${{phi:4}}^\circ$.

  **Third,** find the longitude, to a tenth of a degree or better. Check that it's in the Pacific, and then find the distance.
answer: D
unit: km
tolerance: 0.03
hints:
  - The other two components are $x = R\cos\phi\cos\lambda$ and $y = R\cos\phi\sin\lambda$. Divide one by the other.
  - Two directions, half a turn apart, have the same tangent. The signs of $x$ and $y$ say which one you want.
  - The circle of latitude is smaller than the equator.
solution: |
  Divide $y = R\cos\phi\sin\lambda$ by $x = R\cos\phi\cos\lambda$ and everything but the longitude cancels: $\tan\lambda = y/x$. A calculator's inverse tangent gives ${{alpha:4}}^\circ$, and that would be east of Greenwich, in Europe, Africa or Asia. But both $x$ and $y$ are negative, so the capsule is on the far side, half a turn away, at ${{alpha:4}}^\circ - 180^\circ = -{{west:5}}^\circ$. That's ${{west:5}}^\circ$ W, in the Pacific as it should be.

  The ship is ${{dl:3}}^\circ$ of longitude away, which is ${{dlr:4}}$ radians. The circle it sails along has a radius of $R\cos\phi = 6{,}371 \times \cos {{phi:4}}^\circ \approx {{rho:4}}\,\text{km}$, so the distance is

  $$ {{rho:4}} \times {{dlr:4}} \approx {{D:3}}\,\text{km}$$

  Software gets out of the half-turn trouble with a function of two arguments, `atan2(y, x)`, which looks at both signs. A plain inverse tangent of $y/x$ is one of the classic bugs, and it works perfectly well until somebody flies to the other side of the world.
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

The first is what we'd have guessed: the velocity relative to the ground, $\dot{\mathbf r}_{\text{ECEF}} = \mathbf v_{\text{ECEF}}$, carried over into ECI. The second is there even for something bolted to the ground, so it must be the motion the ground itself gives the point. Let's work it out.

:::think
Write the position as $\mathbf r_{\text{ECEF}} = (x, y, z)$. The first row of $R_z(\theta_E)$ is $(\cos\theta_E,\ -\sin\theta_E,\ 0)$, and $\theta_E$ grows at the rate $\omega_E$. Find the $x$-component of $\dot R_z\,\mathbf r_{\text{ECEF}}$.

```formula
lhs: \big(\dot R_z\,\mathbf r_{\text{ECEF}}\big)_x
answer: -w * (x * sin(th) + y * cos(th))
vars: [w, x, y, th]
symbols: {w: \omega_E, th: \theta_E}
catch:
  - answer: -(x * sin(th) + y * cos(th))
    say: That's the derivative with respect to the angle. How fast is the angle itself changing?
  - answer: x * cos(th) - y * sin(th)
    say: That's the position carried over into ECI. We want what comes from the matrix changing with time.
  - answer: w * (y * cos(th) - x * sin(th))
    say: Check the sign of the second term. The entry in the matrix has a minus sign already.
```

---

By the chain rule $\dot R_z$ is the derivative of $R_z$ with respect to its angle, times $\dot\theta_E = \omega_E$. Differentiate each entry of $R_z$ (the 1 in the corner is a constant and goes to zero):

$$\dot R_z = \omega_E\begin{pmatrix}-\sin\theta_E & -\cos\theta_E & 0\\ \cos\theta_E & -\sin\theta_E & 0\\ 0 & 0 & 0\end{pmatrix}$$

Multiply that into a position $\mathbf r_{\text{ECEF}} = (x, y, z)$:

$$\dot R_z\,\mathbf r_{\text{ECEF}} = \omega_E\begin{pmatrix}-x\sin\theta_E - y\cos\theta_E\\ x\cos\theta_E - y\sin\theta_E\\ 0\end{pmatrix}$$
:::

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
symbols: {phi: \phi, lam: \lambda, w: \omega}
lhs: x_{\text{ECI}}
prompt: |
  A point sits on a spherical Earth at radius $R$, latitude $\phi$ and longitude $\lambda$. The Earth turns at the rate $\omega$. Write the point's ECI $x$-coordinate at a time $t$ after the ECI and ECEF $x$-axes were lined up.
answer: R * cos(phi) * cos(lam + w * t)
catch:
  - {answer: R * cos(phi) * cos(lam - w * t), say: "Which way does the Earth turn? Longitude is measured toward the east as well."}
  - {answer: R * cos(phi) * cos(lam), say: "That's the coordinate in ECEF, which never changes."}
answerTex: R\cos\phi\cos(\lambda + \omega t)
hints:
  - The ECEF position is $R(\cos\phi\cos\lambda,\ \cos\phi\sin\lambda,\ \sin\phi)$.
  - To get from ECEF to ECI, multiply by $R_z(\omega t)$. Only its first row is needed for $x$, and that row is $(\cos\omega t, -\sin\omega t, 0)$.
solution: |
  The axes were lined up at $t = 0$, so the Earth has turned through $\omega t$ and $\mathbf r_{\text{ECI}} = R_z(\omega t)\,\mathbf r_{\text{ECEF}}$. The ECEF position is $R(\cos\phi\cos\lambda,\ \cos\phi\sin\lambda,\ \sin\phi)$. Multiply the first row of $R_z(\omega t)$, which is $(\cos\omega t, -\sin\omega t, 0)$, into it, and the bracket that comes out is the angle-addition formula for a cosine:

  $$x_{\text{ECI}} = R\cos\phi\,(\cos\omega t\cos\lambda - \sin\omega t\sin\lambda) = R\cos\phi\cos(\lambda + \omega t)$$

  So all the rotation has done is move the site's angle in space on from $\lambda$ to $\lambda + \omega t$, which is what you'd have guessed.
```

```problem
id: gps-speed
level: 3
cases:
  - {h: 200, vc: 7790}
  - {h: 300, vc: 7730}
  - {h: 400, vc: 7670}
  - {h: 500, vc: 7620}
params:
  lat: {range: [15, 45], step: 5}
  Az: {range: [35, 70], step: 5}
derived:
  r: 6371 + h
  u: 7.292e-5 * r * 1000 * cosd(lat)
  ue: u * sind(Az)
  un: u * cosd(Az)
  vI: sqrt(vc^2 + 2 * vc * ue + u^2)
  over: vI - vc
  root: sqrt(vc^2 - un^2)
  vg: root - ue
prompt: |
  A GPS receiver works in ECEF, so the speed it reports is the speed relative to the turning Earth. An orbit is a matter of the speed in ECI.

  An upper stage is flying level. Relative to the turning Earth it moves at a speed $v_g$, in a direction $A_z$ measured clockwise from north. The Earth's turning gives every point that stands still in ECEF, up where the stage is, an eastward speed $u$.
steps:
  - ask: |
      Write the stage's speed in ECI.
    lhs: v_{\text{ECI}}
    answer: sqrt(vg^2 + 2 * vg * u * sin(Az) + u^2)
    vars: {vg: [600, 2000], u: [300, 500], Az: [0.3, 1.2]}
    symbols: {vg: v_g, Az: A_z}
    catch:
      - {answer: vg + u, say: "That's right for a stage flying due east. This one might be going anywhere."}
      - {answer: vg + u * sin(Az), say: "You've added the part of u that lies along the velocity. There's a part across it as well."}
      - {answer: sqrt(vg^2 + u^2), say: "That's right only if the two are at right angles, for a stage flying due north or south."}
      - {answer: sqrt(vg^2 + 2 * vg * u * cos(Az) + u^2), say: "Try it with the stage flying due east, where the azimuth is 90°."}
    hints:
      - Split the velocity into an east part and a north part. The turning Earth adds to only one of them.
    solution: |
      Split the velocity into its east part, $v_g\sin A_z$, and its north part, $v_g\cos A_z$. The turning Earth adds $u$ to the east part and leaves the other alone. Then put the two back together:

      $$v_{\text{ECI}} = \sqrt{(v_g\sin A_z + u)^2 + (v_g\cos A_z)^2} = \sqrt{v_g^2 + 2v_g u\sin A_z + u^2}$$
  - ask: |
      The stage is ${{h}}\,\text{km}$ up at latitude ${{lat}}^\circ$, heading $A_z = {{Az}}^\circ$. The guidance program is supposed to shut the engine down when the speed in ECI reaches ${{vc}}\,\text{m/s}$. But somebody has fed it the speed from the GPS receiver, so it waits until *that* reads ${{vc}}\,\text{m/s}$. By how much will the stage overshoot? Take $R = 6{,}371\,\text{km}$ and $\omega_E = 7.292\times10^{-5}\,\text{rad/s}$.
    answer: over
    unit: m/s
    tolerance: 0.03
    hints:
      - You need $u$ first. The stage's distance from the Earth's axis isn't $R + h$.
    solution: |
      A point that turns with the Earth, ${{h}}\,\text{km}$ up at this latitude, goes around a circle of radius $(R + h)\cos\phi$, so

      $$u = 7.292\times10^{-5} \times {{r}}\times10^3 \times \cos {{lat}}^\circ \approx {{u:4}}\,\text{m/s}$$

      When the receiver reads ${{vc}}\,\text{m/s}$ the speed in ECI is

      $$\sqrt{ {{vc}}^2 + 2 \times {{vc}} \times {{u:4}} \times \sin {{Az}}^\circ + {{u:4}}^2 } \approx {{vI:int}}\,\text{m/s}$$

      which is about ${{over:3}}\,\text{m/s}$ too fast. That's enough to put the far side of the orbit many hundreds of kilometers too high, and nothing on board would look wrong.
  - ask: |
      The software can't be changed before the launch, but the cutoff value can. What GPS speed should the program wait for, so that the engine stops at the right moment? Give it to the nearest meter per second.
    answer: vg
    unit: m/s
    abs: 7
    hints:
      - Now the speed in ECI is known and $v_g$ isn't. Square your formula and you have a quadratic for $v_g$.
    solution: |
      Now $v_{\text{ECI}} = {{vc}}$ is given and $v_g$ is the unknown. Square the formula and collect it as a quadratic, $v_g^2 + (2u\sin A_z)\,v_g + u^2 - v_{\text{ECI}}^2 = 0$. The positive root is

      $$v_g = -u\sin A_z + \sqrt{v_{\text{ECI}}^2 - u^2\cos^2 A_z} \approx -{{ue:4}} + {{root:5}} \approx {{vg:int}}\,\text{m/s}$$

      (Taking the overshoot straight off the target gets you within a few meters per second of this.) The new cutoff value would work for this launch. I'd still want the software put right, because the correction depends on the latitude and the heading at cutoff, and the next mission will have different ones.
```

```problem
id: drifting-ground-track
level: 3
cases:
  - {T: 86400, dir: east, turn: "hasn't turned the Earth far enough", long: "too long", why: "That makes the code's day 86,400 s long. Somebody used the solar day, the one on the clock, where the turn relative to the stars was needed."}
  - {T: 86400, dir: east, turn: "hasn't turned the Earth far enough", long: "too long", why: "That makes the code's day 86,400 s long. Somebody used the solar day, the one on the clock, where the turn relative to the stars was needed."}
  - {T: 86071, dir: west, turn: "has turned the Earth too far", long: "too short", why: "That makes the code's day about 86,071 s long, which is a rotation rate of 7.300e-5 rad/s. Somebody rounded 7.292e-5 to two figures."}
  - {T: 86040, dir: west, turn: "has turned the Earth too far", long: "too short", why: "That makes the code's day about 86,040 s long, which is 23.9 hours. Somebody knew it was the sidereal day that was needed, and rounded it."}
params:
  hrs: {range: [24, 72], step: 6}
  lat: {range: [25, 55], step: 5}
derived:
  err: 360 * hrs * 3600 * (1 / 86164 - 1 / T)
  D: sig(6371 * cosd(lat) * rad(abs(err)), 3)
  sgn: if(err > 0, 1, -1)
  rho: 6371 * cosd(lat)
  dth: D / rho
  turned: 2 * pi * hrs * 3600 / 86164
  frac: dth / turned
  dT: sgn * frac * 86164
  mag: abs(dT)
prompt: |
  A new program draws the ground tracks of satellites. It works out each satellite's position in ECI, and that part has been checked against an independent program and is right. Then it turns the position into latitude and longitude.

  You try it on a satellite that's being tracked. The two agree exactly at the start. After ${{hrs}}\,\text{hours}$ the latitude is still right, but the program puts the satellite ${{D}}\,\text{km}$ too far {{dir}}, measured along the circle of latitude at ${{lat}}^\circ$.

  There's one number in the conversion that could do this, the time the program takes the Earth to turn once. By how many seconds is it too long? Answer with a negative number if it's too short. The right value is 86,164 s, and the Earth's radius is $6{,}371\,\text{km}$.
answer: dT
unit: s
tolerance: 0.05
hints:
  - The satellite's position in ECI is right, so the fault is in how far the program thinks the Earth has turned. How big an angle does the error on the ground stand for?
  - The satellite's longitude is its angle in ECI less the angle the Earth has turned through. If the longitude comes out too far east, has the program turned the Earth too far or not far enough?
  - Compare the error with the whole angle the Earth has turned through in that time. The day must be wrong by the same fraction.
solution: |
  Turn the error on the ground into an angle first. The circle of latitude has a radius of $6{,}371 \times \cos {{lat}}^\circ \approx {{rho:4}}\,\text{km}$, so the longitude is off by ${{D}}/{{rho:4}} \approx {{dth:4}}$ radians.

  The longitude is the satellite's angle in ECI less the angle the Earth has turned through, $\lambda = \alpha - \theta_E$. The first of those is right. A longitude too far {{dir}} means that the program {{turn}}, so its day is {{long}}.

  Now, by how much? In ${{hrs}}$ hours the Earth turns through $2\pi \times {{hrs}} \times 3{,}600/86{,}164 \approx {{turned:5}}$ radians. The error is a fraction

  $$\frac{ {{dth:4}} }{ {{turned:5}} } \approx {{frac:4}}$$

  of that, and the day is wrong by the same fraction: ${{frac:4}} \times 86{,}164 \approx {{mag:3}}\,\text{s}$, {{long}}. {{why}}
```

## The local axes, seen from ECEF

One pair of frames is still unconnected: the local-level frame at a site, and ECEF. The columns rule says the matrix from ENU to ECEF has the east, north and up directions as its columns, each written in ECEF. So where do those three point?

Up is the easy one. It's the direction straight away from the center of the Earth, which is the ECEF position divided by its length. We have the position from earlier,

$$\mathbf r_{\text{ECEF}} = (R + h)\begin{pmatrix}\cos\phi\cos\lambda\\ \cos\phi\sin\lambda\\ \sin\phi\end{pmatrix}$$

so dropping the factor $R + h$ leaves $\hat{\mathbf u} = (\cos\phi\cos\lambda,\ \cos\phi\sin\lambda,\ \sin\phi)$.

East is the direction you move in when your longitude increases and nothing else changes. So differentiate the position with respect to $\lambda$:

$$\frac{\partial\mathbf r}{\partial\lambda} = (R + h)\begin{pmatrix}-\cos\phi\sin\lambda\\ \cos\phi\cos\lambda\\ 0\end{pmatrix}$$

Its length is $(R+h)\cos\phi$, since $\sin^2\lambda + \cos^2\lambda = 1$. Divide by that and we have a unit vector, $\hat{\mathbf e} = (-\sin\lambda,\ \cos\lambda,\ 0)$. It has no $z$-component, as it shouldn't: going east never takes you any closer to the pole.

That leaves north, the direction you move in when your latitude increases and nothing else changes.

:::think
Get $\hat{\mathbf n}$ the same way. What's its $x$-component in ECEF?

```formula
lhs: n_x
answer: -sin(phi) * cos(lam)
vars: [phi, lam, R, h]
symbols: {phi: \phi, lam: \lambda}
catch:
  - answer: sin(phi) * cos(lam)
    say: Think of standing in the northern hemisphere at zero longitude. Does walking north take you away from the axis or toward it?
  - answer: -(R + h) * sin(phi) * cos(lam)
    say: That has the right direction. A unit vector has length 1.
  - answer: cos(phi) * cos(lam)
    say: That's how much of up points along x.
```

---

Differentiate the position with respect to $\phi$:

$$\frac{\partial\mathbf r}{\partial\phi} = (R + h)\begin{pmatrix}-\sin\phi\cos\lambda\\ -\sin\phi\sin\lambda\\ \cos\phi\end{pmatrix}$$

The length of the column is 1 already ($\sin^2\phi$ times one, plus $\cos^2\phi$), so $\hat{\mathbf n} = (-\sin\phi\cos\lambda,\ -\sin\phi\sin\lambda,\ \cos\phi)$. In the northern hemisphere the first two components point back toward the axis, because the ground curves in toward the pole.
:::

Stand east, north and up side by side and we have the matrix:

$$R_{\text{ECEF}\leftarrow \text{ENU}} = \begin{pmatrix}-\sin\lambda & -\sin\phi\cos\lambda & \cos\phi\cos\lambda\\ \cos\lambda & -\sin\phi\sin\lambda & \cos\phi\sin\lambda\\ 0 & \cos\phi & \sin\phi\end{pmatrix}$$

Look along the bottom row, because we're about to need it. It holds the $z$-components of the three local axes, which is how much of each points along the Earth's polar axis: none of east, $\cos\phi$ of north, $\sin\phi$ of up. At the equator north is parallel to the polar axis and up is perpendicular to it. At the pole it's the other way around.

```problem
id: radar-says
level: 2
params:
  rng: {range: [700, 1600], step: 50}
  el: {range: [6, 24], step: 2}
derived:
  up: rng * sind(el)
  hor: rng * cosd(el)
  tall: 6371 + up
  r: sqrt(tall^2 + hor^2)
  h: r - 6371
  miss: h - up
prompt: |
  A radar at sea level picks up a rocket stage at a distance of ${{rng}}\,\text{km}$, ${{el}}^\circ$ above the horizon and due east. The range safety officer wants to know how high the stage is above the ground beneath it. Treat the Earth as a sphere of radius $6{,}371\,\text{km}$ and leave out the bending of the beam by the air.
answer: h
unit: km
tolerance: 0.03
hints:
  - The radar measures in its own local frame. Where does that frame's "up" axis point, compared with "up" at the stage?
  - Measure from the center of the Earth. The radar is 6,371 km from it, along the radar's own vertical.
solution: |
  The obvious answer is ${{rng}} \times \sin {{el}}^\circ \approx {{up:4}}\,\text{km}$, and it's wrong. That's how far the stage is along the *radar's* vertical. The stage is so far away that the ground has curved down beneath it, and its own vertical points somewhere else.

  An altitude is measured from the center of the Earth, so find how far the stage is from there. In the radar's local frame it's ${{hor:4}}\,\text{km}$ east and ${{up:4}}\,\text{km}$ up. The center of the Earth is $6{,}371\,\text{km}$ straight down from the radar. So seen from the center the stage is $6{,}371 + {{up:4}}$ along the radar's vertical and ${{hor:4}}$ across it:

  $$r = \sqrt{(6{,}371 + {{up:4}})^2 + {{hor:4}}^2} \approx {{r:.1f}}\,\text{km}$$

  and the altitude is ${{r:.1f}} - 6{,}371 \approx {{h:3}}\,\text{km}$. The simple answer is ${{miss:3}}\,\text{km}$ too low. For something 20 km away nobody would mind, but it grows as the square of the distance.
```

```problem
id: which-way-is-north
level: 3
params:
  lat: {choice: [5.2, 28.6, 34.6, 39, 45.6]}
  k: {choice: [1, 2, 3, 4, 5, 7, 8, 9, 10, 11, 13, 14, 15, 16, 17, 19, 20, 21, 22, 23]}
  d: {range: [-4, 4], step: 1}
derived:
  psi: 15 * k + d
  hz: 15.041 * cosd(lat)
  f: round(hz * cosd(psi), 2)
  rt: round(-hz * sind(psi), 2)
  u: round(15.041 * sind(lat), 2)
  minus: 0 - rt
  tot: hypot(f, rt)
  raw: deg(atan2(minus, f))
  ans: if(raw < 0, raw + 360, raw)
  east: if(minus > 0, 1, 0)
require: [abs(f) > 0.8, abs(rt) > 0.8]
prompt: |
  A launcher's inertial unit has been switched on, and it's sitting perfectly level on the pad at latitude ${{lat}}^\circ$ N. Before it can navigate it has to know which way it's facing, and there's too much steel around for a compass. The rocket isn't moving, but the unit's three gyros are very good ones, and after their own errors have been taken out they show small steady readings:

  | Axis of the unit | Rotation rate (° per hour) |
  |:--|:--:|
  | Forward | {{f:.2f}} |
  | To the right | {{rt:.2f}} |
  | Up | {{u:.2f}} |

  A positive reading means a counterclockwise turn, seen by someone the axis is pointing at. Which way is the forward axis facing? Give it in degrees clockwise from north, between 0 and 360.
answer: ans
unit: degrees
abs: 0.6
hints:
  - The pad isn't standing still. What rotation is a perfect gyro on the pad bound to feel, and along which direction does it point?
  - The Earth's rotation is a vector along the polar axis. The bottom row of the matrix from ENU to ECEF says how much of it lies along east, north and up at the site.
  - So the horizontal part of the reading is an arrow pointing north. Where is that arrow, seen from the unit's own two horizontal axes?
solution: |
  The rocket is at rest in the local frame, and that frame is turning with the Earth. So the gyros are measuring the Earth's rotation, a vector along the polar axis whose size is $360^\circ$ in 86,164 s, or $15.04^\circ$ an hour. The bottom row of the ENU matrix says how much of the polar axis lies along each local axis: none along east, $\cos\phi$ along north and $\sin\phi$ along up. So the up reading should be $15.04 \times \sin {{lat}}^\circ$, and it is. And whatever is horizontal points north.

  The horizontal part has ${{f:.2f}}$ along the forward axis and ${{rt:.2f}}$ along the right one. If the unit faces an angle $\psi$ clockwise from north, then forward is $(\sin\psi, \cos\psi)$ in (east, north) and right is a quarter turn further clockwise, $(\cos\psi, -\sin\psi)$. Take the component of a northward arrow of length $\omega_N$ along each:

  $$\text{forward:}\ \ \omega_N\cos\psi = {{f:.2f}} \qquad \text{right:}\ \ {-\omega_N}\sin\psi = {{rt:.2f}}$$

  So $\cos\psi$ has the sign of the forward reading and $\sin\psi$ the opposite sign to the right one, and that fixes the quadrant. The one angle that fits both is $\psi \approx {{ans:.1f}}^\circ$.

  This is called gyrocompassing, and it's how a rocket finds north. Look at what happens at high latitudes. The horizontal part shrinks as $\cos\phi$, and at a pole there's nothing left to find north with.
```

## Frames at work: launch azimuth

Launches from Florida to the Space Station don't go east, which is the way the Earth's spin would help most. They head northeast, up the coast, and with the local axes in hand we can work out why they have to.

At liftoff the direction the vehicle flies off in is described by its *azimuth* $A_z$, the compass bearing of its velocity, measured clockwise from north in the local horizontal plane. So in the local ENU frame the unit vector along the velocity is

$$\hat{\mathbf v} = \sin A_z\,\hat{\mathbf e} + \cos A_z\,\hat{\mathbf n}$$

(try $A_z = 0$, which gives north, and $A_z = 90^\circ$, which gives east). The unit vector along the position, from the center of the Earth to the vehicle, is $\hat{\mathbf u}$.

An orbit lies in a plane, the plane containing the position and the velocity, and the way to name a plane is by the direction perpendicular to it. That's the direction of the angular momentum, $\hat{\mathbf h} = \hat{\mathbf u}\times\hat{\mathbf v}$. The orbit's *inclination* $i$ is the tilt of its plane away from the equator, and that's the same as the angle between $\hat{\mathbf h}$ and the polar axis. So $\cos i$ is just the $z$-component of $\hat{\mathbf h}$ in ECEF, $h_z$.

:::think
Work out $\hat{\mathbf h} = \hat{\mathbf u}\times\hat{\mathbf v}$ in the local frame. ENU is right-handed, so $\hat{\mathbf e}\times\hat{\mathbf n} = \hat{\mathbf u}$, $\hat{\mathbf n}\times\hat{\mathbf u} = \hat{\mathbf e}$ and $\hat{\mathbf u}\times\hat{\mathbf e} = \hat{\mathbf n}$. Then find its component along the polar axis, using the bottom row of the ENU matrix for the $z$-components of $\hat{\mathbf e}$ and $\hat{\mathbf n}$. What is $\cos i$, in terms of the latitude and the azimuth?

```formula
lhs: \cos i
answer: cos(phi) * sin(Az)
vars: [phi, Az]
symbols: {phi: \phi, Az: A_z}
catch:
  - answer: cos(phi) * cos(Az)
    say: Try a launch due east from the equator, with an azimuth of 90°. That orbit stays over the equator, so its inclination is zero.
  - answer: sin(phi) * sin(Az)
    say: Look at the bottom row of the matrix again. How much of north points along the polar axis when you're at the equator?
```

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
  A rocket leaves **{{site}}** (latitude ${{lat}}^\circ$) on an inertial azimuth of ${{az}}^\circ$, measured clockwise from north. What's the inclination of its orbit?
answer: inc
unit: degrees
hint: The inclination, the latitude and the azimuth are tied together by $\cos i = \cos\phi\sin A_z$.
solution: |
  The relation is $\cos i = \cos\phi\sin A_z$. It gives the cosine of the inclination, so we multiply the two factors and then take the inverse cosine:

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
id: can-we-sell-it
level: 3
cases:
  - {lat: 28.5, a1: 35, a2: 120, best: 90, worst: 35, inc: 20, word: "That's below the lowest one, so the satellite would have to do the rest of the work itself. I'd tell the customer to look for a site closer to the equator."}
  - {lat: 28.5, a1: 35, a2: 120, best: 90, worst: 35, inc: 30, word: "That's inside the range, so the rocket can fly straight into it and the answer is 0. You can sell the launch."}
  - {lat: 28.5, a1: 35, a2: 120, best: 90, worst: 35, inc: 38, word: "That's inside the range, so the rocket can fly straight into it and the answer is 0. You can sell the launch."}
  - {lat: 28.5, a1: 35, a2: 120, best: 90, worst: 35, inc: 51.6, word: "That's inside the range, so the rocket can fly straight into it and the answer is 0. You can sell the launch."}
  - {lat: 28.5, a1: 35, a2: 120, best: 90, worst: 35, inc: 63.4, word: "That's above the highest one, so the satellite would have to do the rest of the work itself. I'd tell the customer to look for a site that's allowed to fly closer to north or south."}
  - {lat: 34.7, a1: 150, a2: 200, best: 150, worst: 200, inc: 51.6, word: "That's below the lowest one, so the satellite would have to do the rest of the work itself. I'd tell the customer to look for a site closer to the equator."}
  - {lat: 34.7, a1: 150, a2: 200, best: 150, worst: 200, inc: 63.4, word: "That's below the lowest one, so the satellite would have to do the rest of the work itself. I'd tell the customer to look for a site closer to the equator."}
  - {lat: 34.7, a1: 150, a2: 200, best: 150, worst: 200, inc: 97.8, word: "That's inside the range, so the rocket can fly straight into it and the answer is 0. You can sell the launch."}
  - {lat: 37.9, a1: 70, a2: 160, best: 90, worst: 160, inc: 28.5, word: "That's below the lowest one, so the satellite would have to do the rest of the work itself. I'd tell the customer to look for a site closer to the equator."}
  - {lat: 37.9, a1: 70, a2: 160, best: 90, worst: 160, inc: 40, word: "That's inside the range, so the rocket can fly straight into it and the answer is 0. You can sell the launch."}
  - {lat: 37.9, a1: 70, a2: 160, best: 90, worst: 160, inc: 86.4, word: "That's above the highest one, so the satellite would have to do the rest of the work itself. I'd tell the customer to look for a site that's allowed to fly closer to north or south."}
  - {lat: 45.6, a1: 60, a2: 115, best: 90, worst: 60, inc: 28.5, word: "That's below the lowest one, so the satellite would have to do the rest of the work itself. I'd tell the customer to look for a site closer to the equator."}
  - {lat: 45.6, a1: 60, a2: 115, best: 90, worst: 60, inc: 48, word: "That's inside the range, so the rocket can fly straight into it and the answer is 0. You can sell the launch."}
  - {lat: 45.6, a1: 60, a2: 115, best: 90, worst: 60, inc: 63.4, word: "That's above the highest one, so the satellite would have to do the rest of the work itself. I'd tell the customer to look for a site that's allowed to fly closer to north or south."}
derived:
  lo: acosd(cosd(lat) * sind(best))
  hi: acosd(cosd(lat) * sind(worst))
  short: max(0, lo - inc, inc - hi)
prompt: |
  A launch site at latitude ${{lat}}^\circ$ N may only send rockets off between the azimuths ${{a1}}^\circ$ and ${{a2}}^\circ$, measured clockwise from north, so that nothing falls on people if a launch goes wrong. (Take these as directions of the velocity in ECI.) The rockets fly straight on without turning sideways.

  A customer wants a satellite in an orbit with an inclination of ${{inc}}^\circ$. Any tilt the rocket can't provide, the satellite has to make up later with its own propellant, and that's expensive. How many degrees would be left for the satellite? Answer 0 if the rocket can do the whole job.
answer: short
unit: degrees
abs: 0.25
hints:
  - What are the lowest and the highest inclinations this site can reach at all?
  - The inclination follows from $\cos i = \cos\phi\sin A_z$. Over the allowed azimuths, where is $\sin A_z$ largest, and where is it smallest?
solution: |
  Before you can answer the customer you need to know what the site can do. From $\cos i = \cos\phi\sin A_z$ the inclination is lowest where $\sin A_z$ is largest and highest where it's smallest, so look for both within the allowed azimuths.

  The sine is largest at the azimuth closest to due east, here ${{best}}^\circ$, and smallest at ${{worst}}^\circ$:

  $$\cos i = \cos {{lat}}^\circ \times \sin {{best}}^\circ \ \Longrightarrow\ i \approx {{lo:.1f}}^\circ \qquad\text{and}\qquad \cos i = \cos {{lat}}^\circ \times \sin {{worst}}^\circ \ \Longrightarrow\ i \approx {{hi:.1f}}^\circ$$

  So the site can reach everything from ${{lo:.1f}}^\circ$ to ${{hi:.1f}}^\circ$. The customer wants ${{inc}}^\circ$, and ${{short:.1f}}^\circ$ are left over for the satellite. {{word}}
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
