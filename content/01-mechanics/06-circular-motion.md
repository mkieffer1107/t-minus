---
id: circular-motion
title: Circular Motion and Rotating Frames
summary: Why anything moving on a circle is accelerating, what that gives us for the speed of an orbit, and the fictitious forces that appear when we stand on the rotating Earth.
minutes: 75
prereqs:
  - newtons-laws
  - momentum-impulse
exercises:
  - vectors-kinematics
  - newtons-laws
  - momentum-impulse
objectives:
  - Relate angular velocity, period and centripetal acceleration
  - Apply Newton's second law to uniform circular motion
  - Explain the centrifugal and Coriolis effects in a rotating frame, and work out how far the Coriolis effect carries a climbing rocket
  - Compute the eastward speed that Earth's rotation gives a launch site at a given latitude, and what it's worth to a launch
practice:
  - finish-the-battery-bracket
  - balance-check
  - pad-that-faces-west
  - drift-without-wind
  - shortest-arm
  - gravity-on-a-cable
  - twice-the-load
terms:
  - centripetal-acceleration
  - angular-velocity
  - rotating-frame
  - coriolis-effect
  - centrifugal-force
  - period
notes: "Earth rotation: 465 m/s cos(latitude), and why Cape Canaveral and Kourou. Orbit as circular motion
  where gravity is the centripetal force (derive v = sqrt(g R) ~ 7.9 km/s at surface, ahead of the gravitation lesson). Coriolis:
  qualitative plus a = 2 omega x v magnitude."
---

If you stand on the equator, you're moving east at $465\,\text{m/s}$, faster than sound travels through the air around you, and you don't feel a thing. The number comes straight from the size of the Earth and the length of its day. The equator is about $40{,}075\,\text{km}$ around, and the Earth turns once, measured against the stars, every 23 hours, 56 minutes and 4 seconds, which is $86{,}164\,\text{s}$. So a point on the equator covers

$$v = \frac{40{,}075{,}000\,\text{m}}{86{,}164\,\text{s}} \approx 465\,\text{m/s}$$

Move north or south and you go slower. You're still carried around once per turn, but on a smaller circle, whose radius is your distance from the axis, $R\cos\phi$ at latitude $\phi$, as the figure shows. The circle is smaller by a factor $\cos\phi$ and it's gone around in the same time, so the speed is $465\cos\phi\,\text{m/s}$.

::figure[The Earth, turning at a rate $\Omega$, cut through its poles. A site at latitude $\phi$ circles the axis at radius $R\cos\phi$, so it moves east at $\Omega R\cos\phi$.]{src="figures/circular-motion-latitude.svg" alt="A circle representing the Earth cut through its poles, with the rotation axis vertical. A point on the surface at latitude phi is joined to the center by a radius R; a horizontal line from the point to the axis has length R cos phi, the radius of the circle the point travels around. The point moves east, into the page, at Omega R cos phi; a point on the equator moves at Omega R, 465 m/s."}

Here it is for two launch sites:

| Site | Latitude | Eastward speed of the ground |
|---|:--:|:--:|
| The equator | $0^\circ$ | $465\,\text{m/s}$ |
| Kourou, French Guiana | $5.2^\circ$ | about $463\,\text{m/s}$ |
| Cape Canaveral, Florida | $28.5^\circ$ | about $409\,\text{m/s}$ |

Why would a rocket engineer care? Because a rocket on the pad is already moving with the ground, and the planet supplied that speed for nothing. A rocket launched east from Kourou starts with roughly $55\,\text{m/s}$ more than one from Cape Canaveral, worth a few seconds of burning on a large stage, and that's one reason launch sites go as close to the equator as is practical. We'll come back to them once we have the mechanics of circles, and on the way those will give us the speed of an orbit.

## Uniform circular motion

Something going around a circle at a steady speed is accelerating, even though its speedometer never moves, because its velocity keeps changing direction. You've seen this before, so I'll do the shortest version of the argument, but every step of it.

Take a body going at speed $v$ around a circle of radius $r$. In a short time $dt$ it moves around the circle through a small angle $d\theta$, and its velocity, which always points along the tangent, turns through the same angle $d\theta$ without getting any longer. Draw the old velocity and the new one tail to tail, and they make a thin isosceles triangle, two sides of length $v$ with the angle $d\theta$ between them. The third side is the change in velocity, $d\mathbf v$, and for a small angle its length is just the arc, $v\,d\theta$. It runs across the narrow end of the triangle, at right angles to the velocity, and if you sketch it on the circle you'll see it points at the center.

So the size of the acceleration is $|d\mathbf v|/dt = v\,d\theta/dt$. The rate at which the angle goes around, $\omega = d\theta/dt$ in radians per second, is the [[angular-velocity]], and the acceleration is $v\omega$. In the same time the body travels an arc $r\,d\theta$, so its speed is $v = r\,d\theta/dt = \omega r$, and we can use that to swap out either $\omega$ or $v$:

$$a_c = v\,\omega \quad\Longrightarrow\quad \boxed{a_c = \frac{v^2}{r} = \omega^2 r}\qquad v = \omega r$$

This is the [[centripetal-acceleration]] ("centripetal" means center-seeking). Try it on a car taking a bend of $50\,\text{m}$ radius at $20\,\text{m/s}$, which is $72\,\text{km/h}$: $v^2/r = 400/50 = 8\,\text{m/s}^2$, most of a $g$.

Now bring in [[newtons-second-law|Newton's second law]], $F = ma$. If a body of mass $m$ is accelerating at $v^2/r$ toward the center, something has to be pushing or pulling it there with a force $mv^2/r$. It might be the tension in a string whirling a stone, the track pushing on a car, or the wall of a spinning centrifuge. People call it the "centripetal force", which makes it sound like a new kind of force, but it's only a name for whichever real force points at the center, and you never draw it as an extra arrow.

The time for one trip around is the [[period]] $T$. In that time the angle goes through $2\pi$, so $\omega = 2\pi/T$, or $2\pi f$ with the frequency $f$ in Hz. Engineers usually quote rotation rates in revolutions per minute, and to turn $N$ rpm into rad/s you multiply by $2\pi$ radians per revolution and divide by 60 seconds per minute, $\omega = 2\pi N/60$. The Earth's period is the $86{,}164\,\text{s}$ from the opening, so it turns at $2\pi/86{,}164 = 7.292\times10^{-5}\,\text{rad/s}$. I'll call that $\Omega$, capital, to keep it apart from the $\omega$ of anything else, and then a site at latitude $\phi$ moves east at $\Omega R\cos\phi$.

:::think
Now a case with no string and no track: a satellite going around just above the ground, with no air and nothing to run into. Gravity is the only force on it, so gravity has to supply the whole centripetal force. How long does one lap take? Write it with the strength of gravity $g$ and the planet's radius $R$, and then put in the Earth's numbers, $9.81\,\text{m/s}^2$ and $6{,}371\,\text{km}$.

```formula
lhs: T
answer: 2 * pi * sqrt(R / g)
vars: [g, R]
catch:
  - answer: sqrt(g * R)
    say: That's the speed it has to go at, and you'll need it. How long is a lap at that speed?
  - answer: sqrt(R / g)
    say: The units are right, but a lap is longer than one radius.
  - answer: 2 * pi * sqrt(g / R)
    say: Check the units. This comes out in one over seconds.
```

---

Gravity gives an acceleration $g$ toward the center, and the circle needs $v^2/R$. Set them equal and solve for the speed:

$$v = \sqrt{gR} = \sqrt{9.81\times6.371\times10^6} \approx 7{,}900\,\text{m/s} = 7.9\,\text{km/s}$$

The satellite's mass never came into it, because the force gravity supplies, $mg$, and the force the circle demands, $mv^2/R$, are both proportional to it. One lap is the circumference over the speed:

$$T = \frac{2\pi R}{v} = 2\pi\sqrt{\frac{R}{g}} \approx 5{,}060\,\text{s} \approx 84\,\text{min}$$

That's the first number of orbital mechanics, and we got it without any orbital mechanics. A real orbit at $400\,\text{km}$ is a bit slower ($7.67\,\text{km/s}$, 92.4 min) because gravity is weaker up there, and the [gravitation](lesson:gravitation) lesson does it properly. And notice that $7.9\,\text{km/s}$ is a sideways speed. Reaching orbit is mostly a matter of going sideways very fast, not of going up.
:::

```problem
id: centripetal-from-rpm
level: 1
quick: true
params:
  r: {range: [3, 12], step: 1}
  n: {range: [10, 24], step: 2}
derived:
  w: 2 * pi * n / 60
  a: w ^ 2 * r
  gs: a / g0
prompts:
  - |
    A centrifuge arm of radius ${{r}}\,\text{m}$ spins at ${{n}}\,\text{rpm}$. What is the centripetal acceleration at its end, in units of $g_0$?
  - |
    A rider sits ${{r}}\,\text{m}$ from the axis of a centrifuge turning at ${{n}}\,\text{rpm}$. How large is the rider's centripetal acceleration, in units of $g_0$?
answer: gs
unit: g
hint: Turn rpm into rad/s with $\omega = 2\pi N/60$, then use $a = \omega^2 r$.
solution: |
  First turn the rotation rate into radians per second, multiplying by $2\pi$ radians per revolution and dividing by 60 seconds per minute: $\omega = 2\pi({{n}})/60 = {{w:5}}\,\text{rad/s}$. Then the acceleration at radius $r$ is $\omega^2 r$, and dividing by $g_0 = 9.807\,\text{m/s}^2$ puts it in units of $g_0$:

  $$a = \omega^2 r = ({{w:5}})^2({{r}}) \approx {{a:4}}\,\text{m/s}^2 \approx {{gs:3}}\,g_0$$
```

```problem
id: surface-orbit
level: 2
cases:
  - {body: Earth, g: 9.81, R: 6371}
  - {body: Mars, g: 3.71, R: 3390}
  - {body: the Moon, g: 1.62, R: 1737}
derived:
  v: sqrt(g * R * 1000) / 1000
  vm: v * 1000
  T: 2 * pi * sqrt(R * 1000 / g) / 60
prompt: |
  A craft skims the surface of {{body}} ($g = {{g}}\,\text{m/s}^2$, $R = {{R}}\,\text{km}$), ignoring any atmosphere or mountains. What speed gives a circular path, in km/s?
answer: v
unit: km/s
hint: |
  Gravity supplies the centripetal force, so set $g = v^2/R$.
solution: |
  Gravity is the only force, so it has to provide the whole centripetal acceleration: $g = v^2/R$, and $v = \sqrt{gR}$. Put the radius in meters so the speed comes out in meters per second, then divide by a thousand:

  $$v = \sqrt{gR} = \sqrt{({{g}})({{R}}\times10^3)} = {{vm:4}}\,\text{m/s} = {{v:3}}\,\text{km/s}$$

  One lap takes $T = 2\pi R/v \approx {{T:3}}\,\text{min}$. The craft's mass never entered, so this speed is the same for anything skimming that surface, and a smaller body with weaker gravity is a good deal easier to orbit.
```

```problem
id: finish-the-battery-bracket
level: 1
params:
  m: {range: [8, 30], step: 2}
  r: {range: [0.4, 1.2], step: 0.1}
  n: {range: [30, 70], step: 5}
  a: {range: [20, 60], step: 5}
derived:
  w: 2 * pi * n / 60
  Fi: m * w^2 * r
  Fa: m * a
  F: sqrt(Fi^2 + Fa^2)
  sum: Fi + Fa
require: [Fi > 0.4 * Fa, Fa > 0.4 * Fi]
prompt: |
  This one is half done, and you finish it.

  An upper stage is spun up so that it holds its direction while its solid motor burns. Inside, a battery of ${{m}}\,\text{kg}$ is bolted to a bracket ${{r}}\,\text{m}$ from the spin axis. The stage turns at ${{n}}\,\text{rpm}$, and the motor is accelerating it at ${{a}}\,\text{m/s}^2$ along that axis. With what force does the bracket hold the battery? (There's no weight to count out here.)

  **First,** the spin rate in radians per second:

  $$\omega = \frac{2\pi\times{{n}}}{60} = {{w}}\,\text{rad/s}$$

  **Second,** to go around its circle the battery needs a force toward the axis:

  $$m\omega^2 r = ({{m}})({{w}})^2({{r}}) \approx {{Fi}}\,\text{N}$$

  **Third,** the battery also has to keep up with the stage, and the bracket is the only thing touching it.
answer: F
unit: N
hints:
  - Newton's second law along the axis gives the other force the bracket has to supply.
  - The bracket supplies one force, and these are two components of it. What's the angle between them?
solution: |
  The battery speeds up along the axis with everything else, at ${{a}}\,\text{m/s}^2$, and nothing but the bracket can push it. So the bracket also has to supply

  $$m a = ({{m}})({{a}}) = {{Fa}}\,\text{N}$$

  along the axis. The other force points in toward the axis, so the two are at right angles, and they add like the sides of a right triangle:

  $$F = \sqrt{ {{Fi}}^2 + {{Fa}}^2 } \approx {{F:3}}\,\text{N}$$

  Adding the two numbers directly gives ${{sum:3}}\,\text{N}$, which is more than the bracket ever feels.
```

```problem
id: balance-check
level: 2
params:
  d: {range: [1.6, 3], step: 0.2}
  n: {range: [30, 60], step: 5}
  off: {choice: [-8, -7, -6, -5, -4, -3, 3, 4, 5, 6, 7, 8]}
derived:
  w0: 2 * pi * n / 60
  aA: round(w0^2 * (d / 2 + off / 100), 2)
  aB: round(w0^2 * (d / 2 - off / 100), 2)
  sum: aA + aB
  w2: sum / d
  rA: aA / w2
  half: d / 2
  x: 100 * abs(rA - half)
  w: sqrt(w2)
  rpm: w * 60 / (2 * pi)
prompt: |
  A satellite is spinning in orbit with its engines off. Two accelerometers are fixed to opposite walls, ${{d}}\,\text{m}$ apart, and the middle of the line between them is the middle of the satellite. The satellite was balanced on the ground so that it would turn about that middle.

  The two should agree, then, and they don't. A reads ${{aA:.2f}}\,\text{m/s}^2$ and B reads ${{aB:.2f}}\,\text{m/s}^2$, both along the line between them. Nobody wrote down the spin rate.

  How far from the middle is the axis it's really turning about? (It crosses the line between the two sensors. In free fall they read only what the spin gives them.)
answer: x
unit: cm
tolerance: 0.03
hints:
  - Each reading is the same $\omega^2$ times a different distance. You don't know either distance, but you know something about the two of them together.
  - Add the readings.
solution: |
  There are two unknown distances and an unknown spin rate, and we have two readings, so we need a third fact. It's the size of the satellite: the two distances from the axis have to add up to ${{d}}\,\text{m}$.

  Both sensors go around at the same $\omega$, so A reads $\omega^2 r_A$ and B reads $\omega^2 r_B$. Add them:

  $$\omega^2 (r_A + r_B) = {{aA:.2f}} + {{aB:.2f}} = {{sum:.2f}}\,\text{m/s}^2 \qquad\Longrightarrow\qquad \omega^2 = \frac{ {{sum:.2f}} }{ {{d}} } \approx {{w2:5}}\,\text{s}^{-2}$$

  That gives the distance from the axis to A,

  $$r_A = \frac{ {{aA:.2f}} }{ {{w2:5}} } \approx {{rA:4}}\,\text{m}$$

  and the middle is ${{half}}\,\text{m}$ from A. So the axis is about ${{x:3}}\,\text{cm}$ off, on the side of the sensor with the smaller reading. The spin rate comes out too, ${{w:3}}\,\text{rad/s}$ or about ${{rpm:3}}\,\text{rpm}$.
```

## Rotating frames: centrifugal and Coriolis

Newton's laws hold in an [[inertial-frame]], one that's neither accelerating nor rotating. The ground turns with the Earth, so strictly it isn't one, though we usually pretend it is, as in [Newton's laws](lesson:newtons-laws). When that stops being good enough there are two ways to go. We can work in an inertial frame and treat the turning ground as one more moving thing. Or we can stay on the ground, in the [[rotating-frame]], and patch Newton's second law by *adding* two terms. They're called fictitious forces, because no body exerts them. They're what inertia looks like from something that's turning.

To see where they come from, put a block on a turntable and compare what a person beside it sees with what a rider on it sees. Let the block sit still at radius $r$. The person beside it sees it going around a circle, so some real force, friction or a wall, must be pushing it inward with $m\omega^2 r$. The rider sees a block that doesn't accelerate at all, with that same inward push on it. To make the second law balance, the rider has to add $m\omega^2 r$ pointing outward, and that's the [[centrifugal-force]].

Now let the block slide outward along a radial rail fixed to the turntable, at a steady speed $v$ as the rider sees it. To the rider nothing about the block's motion is changing. The person standing beside the turntable sees something else: the block's velocity keeps changing sideways, square to the rail, and it does so for two separate reasons.

:::think
Find the two reasons and add them up. One has to do with where the block is, because the rail moves sideways at $\omega r$ and $r$ is growing. The other has to do with where the block is heading, because the rail it's sliding along keeps swinging around. How fast is the velocity changing sideways, altogether?

```formula
lhs: a
answer: 2 * omega * v
vars: [omega, v]
catch:
  - answer: omega * v
    say: That's one of the two. Which one did you count, the rail getting faster farther out or the block's own velocity being turned?
```

---

Each of them changes it at the rate $\omega v$. First, the rail moves sideways faster the farther out you go: at radius $r$ it moves at $\omega r$, so as the block slides out at $v = dr/dt$, the sideways speed it has to keep up with grows at $\omega\,dr/dt = \omega v$. Second, the block's outward velocity is itself being swung around at $\omega$, and a vector of length $v$ turning at rate $\omega$ changes at $\omega v$, sideways, which is the same thin triangle we drew for circular motion. The two point the same way, so together they make $2\omega v$.
:::

So the rail has to push the block sideways, in the direction of rotation, with $2m\omega v$. The rider sees the block moving steadily while the rail pushes on it, and to balance the books needs one more term, $2m\omega v$ against the rotation. That's the [[coriolis-effect|Coriolis]] term. Take the rail away and nothing pushes the block sideways, so to the rider it drifts backward, as the figure shows.

::figure[A ball rolls freely outward from the center of a turntable turning counterclockwise. From outside its path is straight; on the turntable its track curves back against the rotation.]{src="figures/circular-motion-turntable.svg" alt="Two views of a turntable seen from above, turning counterclockwise. Left, seen from outside: a ball released at the center moves in a straight line at constant speed, while the mark on the turntable that it started along rotates ahead of it. Right, seen on the turntable: the same ball's track is a curve that bends clockwise, away from the mark, against the rotation."}

In symbols, then: in a frame rotating at constant $\boldsymbol\omega$, a body of mass $m$ at distance $r$ from the axis, moving at $\mathbf v$ in that frame, gets two terms on top of the real forces, the centrifugal force $m\,\omega^2 r$ straight out from the axis, and the Coriolis force, which is $m$ times the acceleration

$$\mathbf a_\text{Cor} = -2\,\boldsymbol\omega\times\mathbf v, \qquad |\mathbf a_\text{Cor}| = 2\,\omega v\sin\theta$$

perpendicular to both the axis and the motion, with $\theta$ the angle between them. The sine is there because only the velocity at right angles to the axis gets swung around. On the turntable that was all of it, and we got $2\omega v$.

## Centrifugal and Coriolis on the Earth

How big are these on the Earth? The centrifugal term at the equator is

$$\Omega^2 R = (7.292\times10^{-5})^2(6.378\times10^6) \approx 0.034\,\text{m/s}^2$$

about $0.35\%$ of $g$. A scale on the equator reads that much less, and this and the Earth's slight oblateness are why $g$ is about $9.78\,\text{m/s}^2$ at the equator and $9.83$ at the poles. The Coriolis term only appears when a body *moves* in the rotating frame, and two cases matter for rockets.

The first is a vehicle climbing straight up, say at $v = 1{,}000\,\text{m/s}$ from the equator. Its velocity is at right angles to the axis, so it feels a westward Coriolis acceleration of $2\Omega v = 2(7.292\times10^{-5})(1{,}000) \approx 0.15\,\text{m/s}^2$. The inertial frame needs nothing fictitious. There the vehicle starts with its pad's eastward speed $\Omega R$, and a thrust straight up adds nothing eastward. As it climbs it's on a bigger circle, so the same eastward speed takes it around the axis more slowly. And that speed even falls a little, because nothing pushes the vehicle east, so its angular momentum about the axis stays fixed as it moves outward. Both make its angular rate drop below $\Omega$, so the ground turns east out from under it, and these are the rail's two halves. We can watch the 2 come out. The angular momentum per kilogram, $r^2\omega$, stays at its starting value $R^2\Omega$, so the vehicle's angular rate is $\omega = \Omega R^2/r^2$. Differentiate it, using $dr/dt = v$:

$$\frac{d\omega}{dt} = -2\,\Omega\frac{R^2}{r^3}\,\frac{dr}{dt} \approx -\frac{2\Omega v}{r}\qquad(\text{just after launch, } r \approx R)$$

The factor 2 is the exponent in $1/r^2$: one power of $r$ because the circle is bigger, one because the eastward speed falls. Multiply that rate of change by the radius and you get a sideways acceleration, $2\Omega v$ westward relative to the ground, the Coriolis term again. (Real rockets pitch over eastward deliberately, and the guidance accounts for this effect.)

The second is long horizontal ranges, and the weather. For motion across the ground at latitude $\phi$ the sideways Coriolis acceleration is $2\Omega v\sin\phi$, since only the vertical part of the Earth's spin, $\Omega\sin\phi$, swings a horizontal motion around. Over hundreds of kilometers it bends a trajectory noticeably, and it's why cyclones rotate. Over a laboratory bench it's far too small to see.

We'll come back to these in [reference frames](lesson:reference-frames), where frames need more care.

```problem
id: rotation-bonus
level: 1
cases:
  - {site: Kourou, lat: 5.2}
  - {site: Cape Canaveral, lat: 28.5}
  - {site: Starbase, lat: 26.0}
  - {site: Vandenberg, lat: 34.7}
  - {site: Baikonur, lat: 45.9}
derived:
  v: 7.2921e-5 * 6378137 * cosd(lat)
prompts:
  - |
    How fast is the ground at {{site}} (latitude ${{lat}}^\circ$) moving eastward because of Earth's rotation? Use $\Omega = 7.292\times10^{-5}\,\text{rad/s}$ and $R = 6{,}378\,\text{km}$. Answer in m/s.
  - |
    A rocket stands on the pad at {{site}}, at latitude ${{lat}}^\circ$. What eastward speed does the Earth's rotation already give it, in m/s?
answer: v
unit: m/s
hint: The pad goes around a circle of radius $R\cos\phi$, not $R$.
solution: |
  The pad goes around its circle of latitude, whose radius is its distance from the axis, $R\cos\phi$, so its speed is $\Omega$ times that:

  $$v = \Omega R \cos\phi = (7.292\times10^{-5})(6.378\times10^6)\cos({{lat}}^\circ) = {{v:4}}\,\text{m/s}$$

  The most it can be is $465\,\text{m/s}$, at the equator.
```

```problem
id: ground-speed-needed
level: 2
cases:
  - {site: Kourou, lat: 5.2}
  - {site: Cape Canaveral, lat: 28.5}
  - {site: Vandenberg, lat: 34.7}
  - {site: Baikonur, lat: 45.9}
derived:
  bonus: 7.2921e-5 * 6378137 * cosd(lat)
  need: 7670 - bonus
prompt: |
  A vehicle must reach the $7{,}670\,\text{m/s}$ speed of a $400\,\text{km}$ circular orbit, flying due east from the latitude of {{site}} (${{lat}}^\circ$). Ignoring gravity and drag losses, how much speed must the rocket add relative to the ground it stood on? Answer in m/s.
answer: need
unit: m/s
tolerance: 0.01
solution: |
  The rocket already has the ground's $\Omega R\cos\phi = {{bonus:4}}\,\text{m/s}$ eastward before it leaves the pad, so the engines only make up the rest:

  $$\Delta v = 7{,}670 - {{bonus:4}} = {{need:4}}\,\text{m/s}.$$

  A real launch needs about $9.4\,\text{km/s}$ once the losses are included, and the rotation comes off *that* budget, so the choice of site changes it by a percent or two.
```

:::rule[Where launch sites are placed]
A launch due east from latitude $\phi$ gains $465\cos\phi\,\text{m/s}$ from the rotation and reaches an orbit inclined at $\phi$ to the equator. A lower inclination needs a costly change of orbital plane afterward, so sites near the equator are best for geostationary satellites (Ariane flies from Kourou), while mid-latitude sites serve well for the $51.6^\circ$ orbit of the International Space Station. Launching *west* turns the gain into a penalty, a difference of $2\times465\cos\phi$ in the speed needed, so almost nothing goes west.
:::

```problem
id: centrifugal-at-pad
level: 2
params:
  lat: {range: [0, 60], step: 5}
derived:
  w: 7.2921e-5
  aR: w ^ 2 * 6378137 * cosd(lat) ^ 2 * 1000
  am: aR / 1000
  pct: 100 * aR / 1000 / 9.80665
prompt: |
  The part of Earth's centrifugal acceleration that points directly *away from the center* at latitude ${{lat}}^\circ$ is $\Omega^2 R\cos^2\phi$. Evaluate it in $\text{mm/s}^2$ (use $\Omega = 7.2921\times10^{-5}\,\text{rad/s}$ and $R = 6{,}378\,\text{km}$).
answer: aR
unit: mm/s²
solution: |
  The pad is a distance $R\cos\phi$ from the axis, so the centrifugal acceleration there is $\Omega^2 R\cos\phi$, pointing straight out from the axis. But away from the axis is only the same as up at the equator. What reduces the apparent weight is the component along the local vertical, and taking that component brings in a further factor of $\cos\phi$:

  $$\Omega^2 R\cos^2\phi = ({{w:5}})^2 (6.378\times10^6)\cos^2({{lat}}^\circ) = {{am:3}}\,\text{m/s}^2 = {{aR:3}}\,\text{mm/s}^2$$

  That's {{pct:2}}% of $g_0$. It's small, as we expected, but it's one of the reasons the $g$ measured at the surface depends on latitude.
```

```problem
id: launch-east-explain
type: self
level: 2
prompt: |
  In four or five sentences, explain why rockets launch eastward, and why this helps more from Kourou ($5^\circ$ N) than from a site at $35^\circ$ N. Say what would be lost by launching westward.
rubric:
  - The ground speed due to rotation is $\Omega R\cos\phi$, directed east, and the rocket inherits it
  - The factor $\cos\phi$ is larger near the equator (about 463 versus about 380 m/s)
  - Launching west means giving that speed up, adding about twice the bonus to the required $\Delta v$ relative to launching east
solution: |
  Because the Earth turns, the pad is moving east at $\Omega R\cos\phi$, and the rocket has that velocity before it lights its engines. Launching east adds to it, so the engines have less of the orbital speed to supply. The factor $\cos\phi$ is nearly 1 at Kourou (about $463\,\text{m/s}$) and about $0.82$ at $35^\circ$ N (about $380\,\text{m/s}$), so the site near the equator gets roughly $80\,\text{m/s}$ more for free. A launch westward would first have to cancel that eastward velocity before building up speed in the other direction, which raises the required $\Delta v$ by about $2\Omega R\cos\phi$ compared with a launch to the east.
```

```problem
id: pad-that-faces-west
level: 2
params:
  la: {range: [28, 40], step: 1}
  lb: {range: [3, 12], step: 1}
  P: {range: [200, 350], step: 10}
  k: {range: [0.3, 0.6], step: 0.05}
  f: {choice: [0.7, 0.8, 0.88, 1.12, 1.2, 1.3]}
derived:
  ua: 7.292e-5 * 6378000 * cosd(la)
  ub: 7.292e-5 * 6378000 * cosd(lb)
  du: ua + ub
  extra: k * du
  S: round(P + f * extra, -1)
  can: P + extra
  left: can - S
  gap: abs(left)
require: gap > 15
prompt: |
  A country's only launch pad is at latitude ${{la}}^\circ$, and its open sea is to the west. So its rockets fly due west, and the one they have puts ${{P}}\,\text{kg}$ into a low orbit that way. Their next satellite is ${{S}}\,\text{kg}$.

  Somebody suggests renting a pad at latitude ${{lb}}^\circ$, where the sea is to the east, and flying the same rocket to the same height from there. For this rocket, every meter per second that it doesn't have to supply itself is worth ${{k}}\,\text{kg}$ more payload.

  Would the satellite fly? Answer with the payload to spare from the rented pad, and make it negative if the satellite is still too heavy. ($\Omega = 7.292\times10^{-5}\,\text{rad/s}$, $R = 6{,}378\,\text{km}$.)
answer: left
unit: kg
abs: 4
hints:
  - The orbit needs the same speed either way, measured in a frame that doesn't turn with the Earth. What does the rocket already have in that frame at each pad?
  - Flying west, the ground's speed counts against the rocket. Flying east, it counts for it.
solution: |
  The payload depends on how much speed the rocket has to supply, so compare that for the two pads. In a frame that doesn't turn with the Earth, both pads are moving east, at $\Omega R\cos\phi$:

  $$\text{home: } (7.292\times10^{-5})(6.378\times10^6)\cos {{la}}^\circ \approx {{ua:4}}\,\text{m/s} \qquad \text{rented: } (7.292\times10^{-5})(6.378\times10^6)\cos {{lb}}^\circ \approx {{ub:4}}\,\text{m/s}$$

  At home the rocket flies west, so before it can build up any orbital speed it has to cancel its ${{ua:4}}\,\text{m/s}$. From the rented pad it flies east and gets ${{ub:4}}\,\text{m/s}$ for nothing. The rocket is spared both:

  $${{ua:4}} + {{ub:4}} \approx {{du:4}}\,\text{m/s}, \qquad {{k}} \times {{du:4}} \approx {{extra:3}}\,\text{kg}$$

  So from the rented pad it can carry about ${{P}} + {{extra:3}} \approx {{can:.0f}}\,\text{kg}$, against a satellite of ${{S}}\,\text{kg}$. That leaves ${{left:.0f}}\,\text{kg}$. Most of the gain comes from turning around, and only a little from being nearer the equator.
```

```problem
id: drift-without-wind
level: 3
params:
  v: {range: [600, 1000], step: 50}
  t: {choice: [40, 50, 60, 70]}
  la: {range: [0, 40], step: 5}
  f: {choice: [0.6, 0.7, 1.3, 1.5, 1.8]}
derived:
  H: v * t / 1000
  a: 2 * 7.292e-5 * v * cosd(la)
  x: 0.5 * a * t^2
  D: round(f * x)
  wind: D - x
prompt: |
  A sounding rocket climbed at a steady ${{v}}\,\text{m/s}$ from a pad at latitude ${{la}}^\circ$, with its autopilot holding the thrust along the vertical the whole way. By the time it was ${{H}}\,\text{km}$ up, radar had it ${{D}}\,\text{m}$ west of the pad.

  The range safety officer puts all of that down to the wind. You're asked to check. How much of the ${{D}}\,\text{m}$ was the wind's doing? Count it negative if the wind must have pushed the rocket east, and leave out any other sideways push from the air. ($\Omega = 7.292\times10^{-5}\,\text{rad/s}$.)
answer: wind
unit: m
abs: 4
hints:
  - Would a rocket going straight up on a day with no wind at all come out exactly over its pad?
  - The rocket is moving in a rotating frame, so it has a sideways acceleration, and at a steady climb that acceleration is constant.
  - "The vertical isn't at right angles to the Earth's axis unless you're on the equator. Only the part of the velocity that is counts: $v\\cos\\phi$."
solution: |
  Even with no wind the ground turns out from under a climbing rocket, so work out that drift first and see what's left over for the wind.

  Seen from the ground, the rocket has the sideways Coriolis acceleration $2\Omega v\sin\theta$, where $\theta$ is the angle between its velocity and the Earth's axis. At latitude $\phi$ the vertical makes an angle $90^\circ - \phi$ with the axis, so that's $2\Omega v\cos\phi$, toward the west:

  $$a = 2(7.292\times10^{-5})({{v}})\cos {{la}}^\circ \approx {{a:4}}\,\text{m/s}^2$$

  It's constant, so the drift grows like any fall from rest, as $\tfrac12 a t^2$. The climb took $t = {{H}}\times10^3/{{v}} = {{t}}\,\text{s}$, which gives

  $$\tfrac12({{a:4}})({{t}})^2 \approx {{x:3}}\,\text{m}$$

  to the west with no wind at all. Radar saw ${{D}}\,\text{m}$, so the wind's share is ${{D}} - {{x:3}} \approx {{wind:.0f}}\,\text{m}$, with a minus sign if it blew the rocket back toward the east. It's a tiny acceleration, but it had about a minute to work.
```

## Spin as an engineering tool

So far rotation has been something to correct for, but engineers also spin things on purpose, and $a = \omega^2 r$ does most of the sizing.

Take artificial gravity. In a spinning station the floor pushes on the occupants' feet to keep them going around, and that push is what they feel as weight. Per kilogram it's $\omega^2 r$, so to get $1\,g_0$ at radius $r$ the station has to turn at $\omega = \sqrt{g_0/r}$.

:::think
A small station would be a lot cheaper to launch, and it would give the same $1\,g_0$ at the floor if you spun it faster. So why not make it small? Look for two things that would bother the people inside, one when they stand still and one when they move.

---

The head, at radius $r - h$ for a person of height $h$, gets noticeably less acceleration than the feet, and anything moving along the radius, an arm or a person climbing toward the hub, gets a Coriolis acceleration $2\omega v$ that the inner ear picks up. A large radius fixes the first, and the small $\omega$ that goes with it fixes the second, so stations are designed big and slow.
:::

Spin also steadies things. A spinning body resists having the direction of its spin axis changed, for reasons we'll get to in [rotational dynamics](lesson:rotational-dynamics). So upper stages, small satellites and spin-stabilized probes are spun up to somewhere between a few and some tens of rpm, and then they hold their [[attitude]], the way they point, with no active control at all.

And spin is how we test things under load. To test a component at, say, $20\,g_0$, you mount it at radius $r$ on a rotor and turn it until $\omega^2 r = 20 g_0$. On an $8\,\text{m}$ arm that's $\sqrt{20\times9.81/8} \approx 4.95\,\text{rad/s}$, about 47 rpm. The same formula sizes the human centrifuges used to reproduce the [g-loads](lesson:newtons-laws) of an ascent for training.

```problem
id: shortest-arm
level: 2
params:
  A: {range: [15, 40], step: 5}
  p: {choice: [5, 10, 15, 20]}
  D: {range: [0.3, 0.8], step: 0.1}
derived:
  ri: D * 100 / p
  ro: ri + D
  kk: 1 + p / 100
  a: A * g0
  w: sqrt(a / ri)
  rpm: w * 60 / (2 * pi)
require: [ro > 2, ro < 9]
prompt: |
  A box of electronics has to be tested on a centrifuge. Everything in it must get at least ${{A}}\,g_0$, and nothing in it may get more than ${{p}}\%$ above that, or you'd be breaking parts that would have been fine in flight. The box is ${{D}}\,\text{m}$ deep, and it's mounted with its depth along the arm.

  The lab would like to use the shortest arm that can do this. How fast should it turn?
answer: rpm
unit: rpm
hints:
  - All of the box goes around at the same rate. So which side of it gets the most, and by what factor?
  - The ratio of the two accelerations is the ratio of the two radii, and the radii differ by the depth of the box.
solution: |
  Everything in the box turns at the same $\omega$, so the acceleration $\omega^2 r$ goes up with the distance from the axis. The near side gets the least and the far side the most, and the spin rate drops out of their ratio. So the spread fixes the arm, and after that the level fixes the spin.

  Say the near side is at radius $r$. The far side is at $r + {{D}}$, and it may have at most ${{kk}}$ times as much:

  $$\frac{r + {{D}} }{r} = {{kk}} \qquad\Longrightarrow\qquad r = \frac{ {{D}} }{ {{kk}} - 1 } \approx {{ri:4}}\,\text{m}$$

  A longer arm would even things out more, and a shorter one would break the rule. Now the near side has to get ${{A}}\,g_0$:

  $$\omega = \sqrt{\frac{ {{A}}\times9.807 }{ {{ri:4}} }} \approx {{w:4}}\,\text{rad/s}$$

  which is about ${{rpm:3}}\,\text{rpm}$, on an arm that reaches ${{ro:3}}\,\text{m}$ to the far side of the box.
```

```problem
id: gravity-on-a-cable
level: 3
params:
  m1: {range: [20, 40], step: 2}
  m2: {range: [8, 20], step: 2}
  n: {choice: [2, 2.5, 3, 3.5, 4]}
  f: {choice: [0.5, 0.6, 0.7, 0.8]}
derived:
  mt: m1 + m2
  a: 3.71
  w: 2 * pi * n / 60
  r: a / w^2
  L: r * mt / m2
  Lb: round(f * L)
  rb: Lb * m2 / mt
  ab: w^2 * rb
  gs: ab / 9.80665
prompt: |
  The crew of a ship on its way to Mars could have some weight on the trip. Tie the crew cabin to the spent stage that sent them off, let out a long cable, and set the pair turning about each other. The question is how much cable to pack.

  Treat the cabin and the stage as two points, and leave out the mass of the cable.
steps:
  - ask: |
      The cabin has a mass $m_1$ and the spent stage a mass $m_2$. They turn at an angular velocity $\omega$, and the crew should feel an acceleration $a$. How long must the cable be?
    lhs: L
    answer: a / omega^2 * (1 + m1 / m2)
    vars: [a, omega, m1, m2]
    symbols: {m1: m_1, m2: m_2}
    catch:
      - {answer: a / omega^2, say: "That's how far the cabin is from the point it circles. The stage isn't at that point."}
      - {answer: 2 * a / omega^2, say: "That's right when the two ends weigh the same. Which end is closer to the middle if they don't?"}
      - {answer: a / omega^2 * (1 + m2 / m1), say: "The masses are the wrong way around. The heavier end makes the smaller circle."}
    hints:
      - First find how far the cabin has to be from the point it's circling.
      - Nothing outside pushes on the pair, so that point is their center of mass. [Momentum and impulse](lesson:momentum-impulse) finds it.
    solution: |
      To feel $a$, the cabin has to be going around a circle of radius $r_1 = a/\omega^2$. The center of that circle is the point that doesn't accelerate, the center of mass of the pair, which divides the cable so that $m_1 r_1 = m_2 r_2$. So the stage is $r_2 = r_1 m_1/m_2$ from it on the other side, and

      $$L = r_1 + r_2 = \frac{a}{\omega^2}\left(1 + \frac{m_1}{m_2}\right)$$

      A light counterweight means a long cable.
  - ask: |
      The cabin is ${{m1}}\,\text{t}$ and the spent stage ${{m2}}\,\text{t}$. The crew is to feel the gravity of Mars, $3.71\,\text{m/s}^2$, and the doctors won't allow more than ${{n}}\,\text{rpm}$, because people get sick. What's the shortest cable that will do?
    answer: L
    unit: m
    hints:
      - The faster they turn, the shorter the cable, so turn as fast as the doctors allow.
    solution: |
      The cable gets shorter as $1/\omega^2$, so use all of the ${{n}}\,\text{rpm}$, which is $2\pi({{n}})/60 = {{w}}\,\text{rad/s}$. The cabin's circle then has a radius of $3.71/{{w}}^2 \approx {{r}}\,\text{m}$, and the cable is

      $$L = {{r}} \times \left(1 + \frac{ {{m1}} }{ {{m2}} }\right) \approx {{L:3}}\,\text{m}$$
  - ask: |
      The cable that fits on the ship's reel is ${{Lb}}\,\text{m}$ long, and the doctors haven't changed their minds. How much gravity can the crew have, in units of $g_0$?
    answer: gs
    unit: g
    hints:
      - How much of the ${{Lb}}\,\text{m}$ is on the cabin's side of the center of mass?
    solution: |
      The center of mass divides the shorter cable in the same proportion, so the cabin is at

      $$r_1 = {{Lb}} \times \frac{ {{m2}} }{ {{mt}} } \approx {{rb}}\,\text{m}$$

      and at ${{n}}\,\text{rpm}$ the crew feel $\omega^2 r_1 = ({{w}})^2({{rb}}) \approx {{ab:3}}\,\text{m/s}^2$, about ${{gs:3}}\,g_0$. The gravity goes in proportion to the cable. To get the rest back you'd have to turn faster, or keep more mass on the far end.
```

```problem
id: twice-the-load
type: self
level: 2
prompt: |
  A valve has passed its test at $20\,g_0$ on a centrifuge with an $8\,\text{m}$ arm, turning at 47 rpm. Now the launch vehicle has changed and the valve has to be tested at $40\,g_0$. A colleague has written the new procedure: "Same arm, same fixture. The load doubles, so run it at 94 rpm."

  You're asked to sign it. Write back. Say what would happen at 94 rpm, what the rate should be, and name one other thing you'd want checked before anybody turns the arm at the higher load.
rubric:
  - The acceleration goes as the square of the spin rate, so 94 rpm would give four times the load, about 80 g₀
  - The right rate is √2 times the old one, about 66 to 67 rpm
  - At 80 g₀ the valve could be broken by the test, and nobody would learn anything about it at 40
  - Names a sensible check, such as whether the arm, the fixture's bolts and the counterweight are rated for twice the force
solution: |
  Don't run it at 94. The load is $\omega^2 r$, so with the same arm it goes up as the square of the rate, and twice the rate would put the valve at $80\,g_0$. If it broke we'd have learned nothing about $40$, and we'd need another valve.

  To double the load, multiply the rate by $\sqrt2$: $47\times1.41 \approx 66\,\text{rpm}$. From scratch it's the same, $\sqrt{40\times9.81/8} \approx 7.0\,\text{rad/s}$, which is about 67 rpm.

  Before running it I'd check what holds the valve. Its fixture, the bolts and the arm all have to supply twice the inward force they did last time, and the counterweight on the other end pulls twice as hard too. I'd want to see their rated load, and I'd come up to speed in steps, reading the accelerometer at each one.
```

:::note
Why call centrifugal force fictitious? Because in an inertial frame it isn't there. Think of a stone in a spinning bucket. Seen from outside, the stone would fly off in a straight line if the bucket stopped holding it, and it's the *wall of the bucket* pushing inward that keeps bending it onto a circle. Seen from inside the bucket, the stone seems to be pressed outward against the wall. Both descriptions are right, and we use whichever makes the arithmetic easier.
:::

:::recap
- Uniform circular motion has an acceleration $v^2/r = \omega^2 r$ toward the center, and some real force has to supply $m v^2/r$.
- $\omega = 2\pi/T$, and multiplying rpm by $2\pi/60$ gives rad/s.
- Setting $g = v^2/R$ at a planet's surface gives $\sqrt{gR} \approx 7.9\,\text{km/s}$ for Earth: an orbit is circular motion under gravity.
- In a rotating frame we add centrifugal ($\omega^2 r$) and Coriolis ($2\omega v$) terms. Both describe inertia, and neither is a new force.
- Earth's rotation gives a launch site $465\cos\phi\,\text{m/s}$ eastward, which is why launches go east and sites are placed near the equator.
:::

```problem
id: artificial-g
type: expression
level: 2
vars: {g: [1, 12], r: [20, 400]}
prompt: |
  A spinning station should give its crew an acceleration $g$ at the floor, a distance $r$ from the axis. Write the angular velocity it needs.
lhs: \omega
answer: sqrt(g / r)
catch:
  - {answer: g / r, say: "Check the units. That's the square of what you want."}
  - {answer: sqrt(r / g), say: "With this one a bigger station would have to turn faster. Is that right?"}
answerTex: \sqrt{g/r}
solution: |
  The floor has to supply the centripetal acceleration, so set $\omega^2 r = g$, divide by $r$ and take the square root: $\omega = \sqrt{g/r}$.

  For $r = 100\,\text{m}$ and $g_0$ this is $0.31\,\text{rad/s}$, about 3 rpm.
```

```problem
id: station-feet-head
level: 3
params:
  r: {range: [40, 200], step: 10}
  h: {choice: [1.7, 1.8, 1.9]}
derived:
  rf: (r - h) / r
  pct: 100 * (1 - rf)
prompt: |
  A rotating station gives $1\,g_0$ at the floor, ${{r}}\,\text{m}$ from the axis. An astronaut stands up, with the head ${{h}}\,\text{m}$ closer to the axis than the feet. By what percentage is the acceleration at the head lower than at the feet?
answer: pct
unit: "%"
hints:
  - The acceleration is proportional to the distance from the axis, $a = \omega^2 r$.
solution: |
  Head and feet go around at the same $\omega$, so the acceleration $\omega^2 r$ is simply proportional to the distance from the axis. The head is at $r' = {{r}} - {{h}}$, so

  $$\frac{a_\text{head}}{a_\text{feet}} = \frac{r - h}{r} = {{rf:5}}$$

  The head gets ${{pct:3}}\,\%$ less acceleration than the feet. On a small station that gradient is noticeable, and together with the Coriolis effect on moving arms and legs it's why designers prefer big stations that turn slowly.
```
