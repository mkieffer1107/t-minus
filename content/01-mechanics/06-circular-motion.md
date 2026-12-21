---
id: circular-motion
title: Circular Motion and Rotating Frames
summary: Why anything moving on a circle is accelerating, what that gives us for the speed of an orbit, and the fictitious forces that appear when we stand on the rotating Earth.
minutes: 37
prereqs:
  - newtons-laws
objectives:
  - Relate angular velocity, period and centripetal acceleration
  - Apply Newton's second law to uniform circular motion
  - Explain the centrifugal and Coriolis effects in a rotating frame
  - Compute the eastward speed that Earth's rotation gives a launch site at a given latitude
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
Now a case with no string and no track: a satellite going around just above the ground, with no air and nothing to run into. Gravity is the only force on it, so gravity has to supply the whole centripetal force. How fast must it go, and how long does one lap take? Use $g = 9.81\,\text{m/s}^2$ and $R = 6{,}371\,\text{km}$.

---

Gravity gives an acceleration $g$ toward the center, and the circle needs $v^2/R$. Set them equal and solve for the speed:

$$v = \sqrt{gR} = \sqrt{9.81\times6.371\times10^6} \approx 7{,}900\,\text{m/s} = 7.9\,\text{km/s}$$

The satellite's mass never came into it, because the force gravity supplies, $mg$, and the force the circle demands, $mv^2/R$, are both proportional to it. One lap is the circumference over the speed:

$$T = \frac{2\pi R}{v} = 2\pi\sqrt{\frac{R}{g}} \approx 5{,}060\,\text{s} \approx 84\,\text{min}$$

That's the first number of orbital mechanics, and we got it without any orbital mechanics. A real orbit at $400\,\text{km}$ is a bit slower ($7.67\,\text{km/s}$, 92.4 min) because gravity is weaker up there, and the [gravitation](lesson:gravitation) lesson does it properly with $v = \sqrt{\mu/r}$. And notice that $7.9\,\text{km/s}$ is a sideways speed. Reaching orbit is mostly a matter of going sideways very fast, not of going up.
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

## Rotating frames: centrifugal and Coriolis

Newton's laws hold in an [[inertial-frame]], one that's neither accelerating nor rotating. The ground turns with the Earth, so strictly it isn't one, though we usually pretend it is, as in [Newton's laws](lesson:newtons-laws). When that stops being good enough there are two ways to go. We can work in an inertial frame and treat the turning ground as one more moving thing. Or we can stay on the ground, in the [[rotating-frame]], and patch Newton's second law by *adding* two terms. They're called fictitious forces, because no body exerts them. They're what inertia looks like from something that's turning.

To see where they come from, put a block on a turntable and compare what a person beside it sees with what a rider on it sees. Let the block sit still at radius $r$. The person beside it sees it going around a circle, so some real force, friction or a wall, must be pushing it inward with $m\omega^2 r$. The rider sees a block that doesn't accelerate at all, with that same inward push on it. To make the second law balance, the rider has to add $m\omega^2 r$ pointing outward, and that's the [[centrifugal-force]].

Now let the block slide outward along a radial rail fixed to the turntable, at a steady speed $v$ as the rider sees it. From outside, the block's sideways velocity grows for two reasons, each at the rate $\omega v$. First, the rail moves sideways faster the farther out you go: at radius $r$ it moves at $\omega r$, so as the block slides out at $v = dr/dt$, the sideways speed it has to keep up with grows at $\omega\,dr/dt = \omega v$. Second, the block's outward velocity is itself being swung around at $\omega$, and a vector of length $v$ turning at rate $\omega$ changes at $\omega v$, sideways, which is the same thin triangle we drew for circular motion.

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

## Spin as an engineering tool

So far rotation has been something to correct for, but engineers also spin things on purpose, and $a = \omega^2 r$ does most of the sizing.

Take artificial gravity. In a spinning station the floor pushes on the occupants' feet to keep them going around, and that push is what they feel as weight. Per kilogram it's $\omega^2 r$, so to get $1\,g_0$ at radius $r$ the station has to turn at $\omega = \sqrt{g_0/r}$. Why not make it small and spin it fast? Because a small radius causes two problems. The head, at radius $r - h$ for a person of height $h$, gets noticeably less acceleration than the feet, and anything moving along the radius, an arm or a person climbing toward the hub, gets a Coriolis acceleration $2\omega v$ that the inner ear picks up. A large radius fixes the first, and the small $\omega$ that goes with it fixes the second, so stations are designed big and slow.

Spin also steadies things. A spinning body resists having the direction of its spin axis changed, for reasons we'll get to in [rotational dynamics](lesson:rotational-dynamics). So upper stages, small satellites and spin-stabilized probes are spun up to somewhere between a few and some tens of rpm, and then they hold their [[attitude]], the way they point, with no active control at all.

And spin is how we test things under load. To test a component at, say, $20\,g_0$, you mount it at radius $r$ on a rotor and turn it until $\omega^2 r = 20 g_0$. On an $8\,\text{m}$ arm that's $\sqrt{20\times9.81/8} \approx 4.95\,\text{rad/s}$, about 47 rpm. The same formula sizes the human centrifuges used to reproduce the [g-loads](lesson:newtons-laws) of an ascent for training.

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
  A spinning station should give a floor-level acceleration `g` at radius `r`. Write the angular velocity $\omega$ it needs, in terms of `g` and `r` (use `sqrt`).
answer: sqrt(g / r)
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
