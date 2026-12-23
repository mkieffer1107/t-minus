---
id: rendezvous
title: Rendezvous, Phasing and Proximity Operations
summary: How one spacecraft catches another by dropping for a while into a lower orbit, and how two spacecraft close together move relative to each other.
minutes: 105
prereqs:
  - orbital-maneuvers
  - keplers-equation
  - state-space
exercises:
  - orbital-maneuvers
  - vis-viva
  - rocket-equation
objectives:
  - Design a phasing orbit that closes a given angular gap in a given number of laps
  - Explain why a forward burn makes a chaser drop back and a radial burn does not
  - Use the Clohessy–Wiltshire equations to predict relative motion near a target
  - Choose between a V-bar and an R-bar approach, and say where the chaser goes on each if its thrusters quit
practice:
  - finish-the-hop
  - catch-up-time
  - fewest-laps
  - burn-from-below
  - tool-adrift
  - if-it-quits
  - which-way-in
terms:
  - orbital-rendezvous
  - phasing-orbit
  - clohessy-wiltshire-equations
  - lvlh-frame
  - synodic-period
  - proximity-operations
  - v-bar-approach
notes: "Gemini 4's failed station-keeping as the hook (\"thrust toward it and it gets away\"). CW equations
  stated, free-drift solutions explored: 2:1 ellipse, along-track drift of 3π·Δx per orbit. Widget:
  cw-relative-motion (LVLH sandbox). Reference orbit 400 km (R = 6378 km): T = 92.6 min, n = 1.131e-3 rad/s."
---

In June 1965, in the first hours of Gemini 4, America's second crewed Gemini flight, Jim McDivitt tried to fly his capsule over to the spent upper stage of the rocket that had launched him. The stage was a few hundred meters away and in plain sight. He pointed the nose at it and thrust toward it, and it drifted away and below. He thrust harder, and it moved further off. After a large part of the maneuvering propellant had gone, the attempt was called off.

Nothing on the spacecraft was broken. McDivitt was flying by the intuition every pilot has, that to reach something ahead of you, you move toward it, and in orbit that intuition is wrong. Six months later Gemini 6A and Gemini 7 came within a few meters of each other. What had been learned in between, and what should McDivitt have done?

## Catching up by slowing down

An [[orbital-rendezvous]] usually begins with the two spacecraft far apart, often thousands of kilometers apart around the same orbit. The first job is to close the angle between them, and the obvious way to do it runs backward.

:::think
A target is in the same circular orbit as the chaser, 12° ahead of it, and the chaser slows down to catch it. How can that work? Follow the chaser through one lap after a retrograde burn and say why it's closer to the target when it comes back to the place where it burned. Then say what a prograde burn would have done. All you need is [[keplers-third-law|Kepler's third law]], $T = 2\pi\sqrt{a^3/\mu}$.

---

A retrograde burn lowers the opposite side of the orbit, as we saw in [orbital maneuvers](lesson:orbital-maneuvers), so the new orbit is smaller, and since $T \propto a^{3/2}$ its period is shorter. The chaser is slower for a moment, but then it falls inward and picks up speed, and over a whole lap it goes around faster. Each of its laps takes a little less time than one of the target's, and so it gains on it.

A prograde burn does the reverse: a moment of extra speed, then a bigger orbit with a longer period, and the chaser falls further behind every lap.
:::

So to catch something ahead of you, you drop for a while into a lower orbit, which goes around faster. A [[phasing-orbit]] turns that into a design.

Suppose the target is an angle $\theta$ ahead and we're willing to spend $k$ laps catching up. The chaser burns retrograde at what I'll call the burn point, flies $k$ laps of the phasing orbit and comes back there, and the target has to arrive at the same moment.

:::think
How far does the target travel in that time, counted in laps of its own orbit? Write that down as an equation between the two times, and solve it for the period the phasing orbit must have. The shared circular orbit has period $T$, and $\theta$ is in radians.

```formula
lhs: T_\text{ph}
answer: T * (1 - theta / (2 * pi * k))
vars: [T, theta, k]
symbols: {theta: \theta}
catch:
  - answer: T * (1 + theta / (2 * pi * k))
    say: That period is longer than the target's, so the chaser would fall further behind. The target starts ahead of the burn point. Does it have to fly more than k laps to get back there, or fewer?
  - answer: T * (1 - theta / (2 * pi))
    say: That closes the whole gap in one lap. There are k of them to share it.
  - answer: T * (k - theta / (2 * pi))
    say: That's the time for the whole chase. How long is one lap of it?
```

---

The target starts $\theta$ ahead of the burn point, so it has to fly $k$ laps less the angle $\theta$, which is the fraction $\theta/2\pi$ of a lap. So in the time the chaser flies $k$ laps of period $T_\text{ph}$, the target flies $k - \theta/2\pi$ laps of its own period $T$:

$$k\,T_\text{ph} = k\,T - \frac{\theta}{2\pi}\,T$$

Divide both sides by $k$ and take out the common factor $T$:

$$T_\text{ph} = T\left(1 - \frac{\theta}{2\pi k}\right)$$
:::

The period is short by the fraction $\theta/2\pi k$, the gap shared out over $k$ laps. Kepler's third law turns it into a size: square $T = 2\pi\sqrt{a^3/\mu}$, multiply through by $\mu/4\pi^2$, and take the cube root.

$$a_\text{ph} = \left(\frac{\mu\,T_\text{ph}^2}{4\pi^2}\right)^{1/3}$$

One retrograde burn puts the chaser into the phasing orbit, and an equal prograde burn at the same point, $k$ laps later, takes it out again. (Equal, because both times it goes between the same two speeds at the same place.)

:::example[Closing 12° in two laps]
Chaser and target share a 400 km circular orbit ($r = 6{,}778\,\text{km}$, $T = 92.56\,\text{min}$, $v = 7.669\,\text{km/s}$). The target is 12° ahead. Design a two-lap phasing orbit: how low does it go, and what do the burns cost?

---

The angle and the laps fix a period, the period fixes a size, and the size fixes the speed at the burn point, so we'll take them in that order.

A rough idea first. A gap of 12°, a thirtieth of a lap, shared over two laps means a period shorter by about one part in sixty, a minute and a half. Since $T \propto a^{3/2}$, the orbit shrinks by two thirds of that, about 1%, or 75 km.

Now properly. In seconds the shared period is $T = 5{,}553.5\,\text{s}$, so $T_\text{ph} = 5{,}553.5\left(1 - \dfrac{12}{720}\right) = 5{,}460.9\,\text{s}$, or 91.02 min, shorter by the minute and a half we expected. Then the size, from Kepler's third law, with $\mu = 398{,}600\,\text{km}^3/\text{s}^2$ so that the answer comes out in kilometers:

$$a_\text{ph} = \left(\frac{398{,}600 \times 5{,}460.9^2}{4\pi^2}\right)^{1/3} = 6{,}702.5\,\text{km}$$

That's the 75 km we guessed. The chaser slowed down at the burn point, so that's the phasing orbit's highest point, its apoapsis, at 6,778 km. The two apsides span the major axis, $2a_\text{ph}$, so the periapsis is at $2 \times 6{,}702.5 - 6{,}778 = 6{,}627\,\text{km}$, which is 249 km up. That's low, but tolerable for two laps.

Last, the burns. The speed at apoapsis comes from the [[vis-viva-equation|vis-viva equation]], $v^2 = \mu\,(2/r - 1/a)$ ([derived here](lesson:vis-viva)):

$$v_a = \sqrt{398{,}600\left(\frac{2}{6{,}778} - \frac{1}{6{,}702.5}\right)} = 7.6253\,\text{km/s}$$

I've kept an extra digit because we're about to subtract two nearly equal numbers. On the circle the chaser was doing 7.6686 km/s (the 7.669 above, to the same extra digit), so each burn is $7.6686 - 7.6253 = 0.0433\,\text{km/s}$, or $43\,\text{m/s}$, and the pair costs $87\,\text{m/s}$.

If we allow more laps, the phasing orbit lies closer to the original circle, so the burns are cheaper and the periapsis safer, and we pay in time. Real missions take between a few hours and two days over this phase.
:::

```problem
id: phasing-dv
level: 2
params:
  th: {range: [4, 20], step: 1}
  k: {int: [2, 6]}
derived:
  mu: 398600
  r: 6778
  T: 2 * pi * sqrt(r^3 / mu)
  Tp: T * (1 - th / (360 * k))
  a: (mu * (Tp / (2 * pi))^2)^(1/3)
  zp: 2 * a - r - 6378
  v: sqrt(mu / r)
  va: sqrt(mu * (2 / r - 1 / a))
  dv: 2000 * (v - va)
require: zp > 200
prompts:
  - |
    A chaser and its target share a 400 km circular Earth orbit ($r = 6{,}778\,\text{km}$, $\mu = 398{,}600\,\text{km}^3/\text{s}^2$); the target is ${{th}}°$ ahead. The chaser will close the gap in ${{k}}$ laps of a phasing orbit. What is the total $\Delta v$ for entering and leaving that orbit, in m/s?
  - |
    The target is ${{th}}°$ ahead of the chaser in the same 400 km circular orbit ($r = 6{,}778\,\text{km}$, $\mu = 398{,}600\,\text{km}^3/\text{s}^2$). Plan a ${{k}}$-revolution phasing maneuver that starts and ends at the same point. What is the total $\Delta v$, in m/s?
answer: dv
unit: m/s
hints:
  - |
    In $k$ laps of the phasing orbit the target has to fly $k$ laps less ${{th}}°$, so $T_\text{ph} = T\,(1 - \theta/(360°\,k))$.
  - Get $a$ from Kepler's third law. The burn point is the apoapsis of the phasing orbit, so use vis-viva there.
solution: |
  Start with the period of the circle the two share, $T = 2\pi\sqrt{r^3/\mu} = {{T:5}}\,\text{s}$. In ${{k}}$ laps of the phasing orbit the target has to fly ${{k}}$ laps less ${{th}}°$, so the phasing orbit's period is short by the fraction $\theta/(360° \times k)$:

  $$T_\text{ph} = {{T:5}}\left(1 - \frac{ {{th}} }{360 \times {{k}} }\right) \approx {{Tp:5}}\,\text{s}$$

  Kepler's third law turns that period into a semi-major axis:

  $$a = \left(\frac{\mu T_\text{ph}^2}{4\pi^2}\right)^{1/3} \approx {{a:5}}\,\text{km}$$

  The burn point is the highest point of the phasing orbit, so the lowest is at the radius $2a - r$, an altitude of ${{zp:3}}\,\text{km}$, safely above the dense atmosphere. Back at the burn point, vis-viva gives the speed on the phasing orbit:

  $$v_a = \sqrt{\mu\left(\frac{2}{r} - \frac1a\right)} \approx {{va:5}}\,\text{km/s}$$

  On the circle the chaser has $v = \sqrt{\mu/r} = {{v:5}}\,\text{km/s}$. The two speeds are nearly equal, so keep all the digits your calculator has until you've subtracted them. Each burn is $v - v_a$, and it's paid twice, retrograde going in and prograde coming out, so the two together cost ${{dv:3}}\,\text{m/s}$.
```

```problem
id: fewest-laps
level: 3
params:
  th: {range: [16, 60], step: 1}
  z: {range: [180, 260], step: 10}
  m: {range: [9, 14], step: 0.5}
  p: {range: [200, 600], step: 20}
derived:
  mu: 398600
  r: 6778
  v: 1000 * sqrt(mu / r)
  a1: (r + 6378 + z) / 2
  q1: (a1 / r)^1.5
  g1: 360 * (1 - q1)
  mkg: 1000 * m
  mend: mkg - p
  dv: 2900 * ln(mkg / mend)
  half: dv / 2
  va: v - half
  vak: va / 1000
  a2: 1 / (2 / r - vak^2 / mu)
  q2: (a2 / r)^1.5
  g2: 360 * (1 - q2)
  g: min(g1, g2)
  x: th / g
  k1: ceil(th / g1)
  k2: ceil(th / g2)
  k: ceil(x)
  rem: x - floor(x)
require: [rem > 0.08, rem < 0.92, k1 != k2, k > 1]
prompt: |
  A cargo ship and the space station are in the same 400 km circular orbit ($r = 6{,}778\,\text{km}$, Earth's radius $6{,}378\,\text{km}$, $\mu = 398{,}600\,\text{km}^3/\text{s}^2$), and the station is ${{th}}°$ ahead. The ship's mass is ${{m}}\,\text{t}$, its thrusters have $v_e = 2{,}900\,\text{m/s}$, and ${{p}}\,\text{kg}$ of its propellant is set aside for catching up. Because of the drag, it's never allowed below an altitude of ${{z}}\,\text{km}$.

  It will make one burn to start the chase and one, at the same place, to end it, a whole number of laps later. The crew would like their cargo soon. What's the smallest number of laps that works?
answer: k
abs: 0.2
hints:
  - Two things limit how much the ship can gain on the station in one lap. Work out each of them by itself.
  - Both limits fix the size of the lower orbit. One does it through the lowest point, and the other through the speed right after the first burn, which vis-viva turns into a semi-major axis.
  - "The propellant becomes a $\\Delta v$ through [the rocket equation](lesson:rocket-equation), and it has to pay for two equal burns."
solution: |
  The lower the ship drops, the more it gains per lap, so the question is how far it may drop. Two things stop it, the air and the propellant, and we need the degrees per lap that each allows.

  **The air.** The burn point is the top of the lower orbit, at $6{,}778\,\text{km}$, and the bottom may be no lower than $6{,}378 + {{z}}\,\text{km}$. Half the sum is the semi-major axis, $a = {{a1:.1f}}\,\text{km}$. Its period is $(a/r)^{3/2} = {{q1:.5f}}$ of the station's, so the ship gains $360° \times (1 - {{q1:.5f}}) \approx {{g1:3}}°$ in a lap.

  **The propellant.** It's worth $\Delta v = 2{,}900 \times \ln({{mkg}}/{{mend}}) \approx {{dv:.1f}}\,\text{m/s}$, and half of that, ${{half:.1f}}\,\text{m/s}$, is all the first burn may use. That slows the ship from ${{v:.1f}}$ to ${{va:.1f}}\,\text{m/s}$, and vis-viva gives

  $$\frac1a = \frac2r - \frac{v^2}{\mu} \quad\Longrightarrow\quad a \approx {{a2:.1f}}\,\text{km}$$

  Now $(a/r)^{3/2} = {{q2:.5f}}$, a gain of about ${{g2:3}}°$ in a lap.

  The ship has to respect both, so it can gain at most ${{g:3}}°$ a lap, and ${{th}}°$ takes ${{th}}/{{g:3}} \approx {{x:3}}$ laps. It has to be a whole number, and rounding down would break the limit, so it's ${{k}}$. With ${{k}}$ laps the ship doesn't have to drop quite as far as the limit allows.
```

## When the chaser starts in a lower orbit

A phasing orbit is for two spacecraft sharing an orbit. If the chaser is instead in a *different* circular orbit, a little lower than the target's, it needs no phasing orbit at all, because it gains on the target steadily. Each spacecraft sweeps out angle at its own [[mean-motion|mean motion]], $n = 2\pi/T = \sqrt{\mu/r^3}$, the lower one faster, so the angle between them changes at the difference, $n_1 - n_2$. The chaser has lapped the target once when that difference has added up to a full turn, $2\pi$, and the time this takes is the [[synodic-period]]:

$$T_\text{syn} = \frac{2\pi}{|n_1 - n_2|}$$

Try it on a crew vehicle 50 km below the space station. Since $n \propto r^{-3/2}$, a small fractional drop in radius raises the mean motion by one and a half times that fraction, here $1.5 \times 50/6{,}778$, about 1.1%. So each orbit the vehicle goes 1.1% of a turn, about 4°, further than the station, and it laps the station after some 90 orbits, in under six days. The same relation, applied to the Earth and Mars going around the Sun, sets the 26-month interval between [Mars launch windows](lesson:interplanetary).

```problem
id: catch-up-time
level: 1
cases:
  - {body: Earth, mu: 398600, R: 6378}
  - {body: Mars, mu: 42830, R: 3390}
params:
  z2: {range: [350, 500], step: 10}
  dz: {range: [10, 60], step: 5}
  th: {range: [5, 40], step: 5}
derived:
  z1: z2 - dz
  n1: sqrt(mu / (R + z1)^3)
  n2: sqrt(mu / (R + z2)^3)
  dn: n1 - n2
  t: rad(th) / dn
  th_h: t / 3600
prompts:
  - |
    Around {{body}} ($R = {{R}}\,\text{km}$, $\mu = {{mu}}\,\text{km}^3/\text{s}^2$), a chaser is in a circular orbit at ${{z1}}\,\text{km}$ and its target is in a circular orbit at ${{z2}}\,\text{km}$, ${{th}}°$ ahead. How many hours pass before the chaser has caught up in angle?
  - |
    A spacecraft orbits {{body}} ($R = {{R}}\,\text{km}$, $\mu = {{mu}}\,\text{km}^3/\text{s}^2$) in a circular orbit ${{dz}}\,\text{km}$ below a target at ${{z2}}\,\text{km}$. The target leads by ${{th}}°$. How long, in hours, does the lower spacecraft take to close the gap?
answer: th_h
unit: h
hints:
  - The lower orbit goes around faster. Its mean motion, $n = \sqrt{\mu/r^3}$, is the larger of the two.
  - The gap in angle closes at the rate $n_1 - n_2$, in radians per second.
solution: |
  The lower orbit goes around faster, so find both mean motions, measuring each radius from the center of {{body}}:

  $$n_1 = \sqrt{\frac{\mu}{({{R}} + {{z1}})^3}} = {{n1:e4}}\,\text{rad/s}, \qquad n_2 = \sqrt{\frac{\mu}{({{R}} + {{z2}})^3}} = {{n2:e4}}\,\text{rad/s}$$

  The chaser gains on the target at the difference, $n_1 - n_2 = {{dn:e4}}\,\text{rad/s}$. (The two are nearly equal, so subtract before you round.) The gap is in degrees, so turn it into radians to match, and divide:

  $$t = \frac{\theta}{n_1 - n_2} = \frac{ {{th}}° \times \pi/180}{ {{dn:e4}} } \approx {{t:4}}\,\text{s} = {{th_h:3}}\,\text{h}$$
```

## A frame that moves with the target

Once the chaser is within a few tens of kilometers, angles and periods stop being the handy way to describe things. What the crew and the people planning the approach want is the view from the target: where the chaser is relative to it, and how that's changing.

So we put ourselves on the target. The [[lvlh-frame]] (local vertical, local horizontal) is centered on a target in a circular orbit and turns with it, once per orbit. In it, $x$ points straight up, away from the planet; $y$ points along the direction of flight; and $z$ completes the right-handed set, along the orbit normal. The $y$ axis is called the **V-bar** (for velocity) and the $x$ axis the **R-bar** (for radius). I should warn you that different agencies order and sign these axes differently, so check the labels on any diagram from somewhere else.

::figure[The target's local frame rides along with it and turns once per orbit, so $x$ always points up and $y$ always along the flight. A chaser in a slightly lower circular orbit is seen in this frame to slide steadily ahead.]{src="figures/rendezvous-lvlh-frame.svg" alt="A target in a circular orbit above the Earth, with its local frame attached: x points straight up, away from the Earth, along the R-bar; y points along the direction of flight, along the V-bar; z points into the page, along the orbit normal. A few minutes later the target has moved on and the frame has turned with it. A chaser in a slightly lower circular orbit, behind the target, moves a little faster and slides ahead."}

## The equations of relative motion

We want the chaser's equations of motion in this frame. The frame turns at the target's mean motion $n$, so, as in [the circular-motion lesson](lesson:circular-motion), Newton's second law needs two extra terms: the [[centrifugal-force]], $\omega^2$ times the distance from the axis, pointing straight out from it, and the [[coriolis-effect|Coriolis acceleration]] $-2\boldsymbol\omega\times\mathbf v$, which acts only on something moving in the frame.

We can guess the form before doing any algebra. At the target, gravity and the centrifugal force cancel exactly; that's what a circular orbit is. A little way off they fail to cancel, by an amount proportional to the displacement, with a coefficient of order $n^2$, since $n$ is the only rate in the problem. A chaser that moves picks up the Coriolis term too, proportional to its velocity, with a coefficient of order $n$.

We'll take the three directions in turn, with $r$ the target's radius. In a circular orbit gravity supplies the centripetal acceleration and $v = nr$, so $\mu/r^2 = v^2/r = n^2r$, or $\mu/r^3 = n^2$, which lets us write everything in terms of $n$.

*Up.* Put the chaser a height $x$ above the target, at rest in our turning frame. At the target's own height the pull of gravity and the centrifugal acceleration are both $n^2r$, and they cancel. Up here both have changed a little.

:::think
Find what's left over: the net acceleration of the chaser along $x$, counting up as positive, to first order in $x$. You'll want the [[binomial-approximation|binomial approximation]], $(1 + x/r)^{-2} \approx 1 - 2x/r$.

```formula
lhs: \ddot x
answer: 3 * n^2 * x
vars: [n, x]
catch:
  - answer: 2 * n^2 * x
    say: That's the change in gravity. The centrifugal acceleration depends on the distance from the axis, and that has changed too.
  - answer: n^2 * x
    say: Both changes push the same way. Check the sign of the one from gravity, or whether you've left it out.
  - answer: -3 * n^2 * x
    say: The size is right. Is gravity stronger or weaker up there?
```

---

Gravity at that height is weaker, $\mu/(r+x)^2$, and for $x$ much smaller than $r$ the binomial approximation tells us by how much:

$$\frac{\mu}{(r+x)^2} = \frac{\mu}{r^2}\left(1 + \frac{x}{r}\right)^{-2} \approx n^2r\left(1 - \frac{2x}{r}\right) = n^2r - 2n^2x$$

So the downward pull has fallen by $2n^2x$. Meanwhile the centrifugal acceleration, $n^2$ times the distance from the axis, has grown from $n^2r$ to $n^2(r + x)$, which is up by $n^2x$. Both changes push the chaser up, by $3n^2x$ in all.
:::

*Along the track.* Now put the chaser a distance $y$ ahead. It's at nearly the same distance from the center, so gravity is nearly as strong, but its direction has changed: the line to the center is tilted back toward the target by the small angle $y/r$. So gravity, $n^2r$ along that line, has a component $n^2r \times y/r = n^2y$ back toward the target, $-n^2y$ in our coordinates. The centrifugal force points outward along the same tilted line and has the opposite component, $+n^2y$. They cancel, as they must, since a point a little ahead on the same circular orbit is as good a place to be as the target's own.

*Out of the plane.* Last, a distance $z$ off to the side. The planet's center lies in the target's orbit plane, so gravity pulls the chaser back toward the plane with $-n^2z$, by the same small-angle argument. The centrifugal force can't oppose it: it points straight out from the rotation axis, which is along $z$, so it lies entirely in the plane of rotation.

Those are the forces on a chaser at rest. If it moves, the Coriolis term joins in. Write $\boldsymbol\rho = (x, y, z)$ for its position, so that its velocity is $\dot{\boldsymbol\rho} = (\dot x, \dot y, \dot z)$. With $\boldsymbol\omega = n\hat{\mathbf z}$ the cross product is $\hat{\mathbf z}\times\dot{\boldsymbol\rho} = (-\dot y,\, \dot x,\, 0)$, so

$$-2\boldsymbol\omega\times\dot{\boldsymbol\rho} = (2n\dot y,\ -2n\dot x,\ 0)$$

which adds $+2n\dot y$ along $x$ and $-2n\dot x$ along $y$.

Collect the pieces, $3n^2x + 2n\dot y$ up, $-2n\dot x$ along the track and $-n^2z$ to the side, set each equal to the chaser's acceleration, and move everything to the left. For separations much smaller than the orbit's radius, that's the [[clohessy-wiltshire-equations]]:

:::key[The Clohessy–Wiltshire equations]
$$\begin{aligned} \ddot x - 2n\dot y - 3n^2 x &= 0 \\ \ddot y + 2n\dot x &= 0 \\ \ddot z + n^2 z &= 0 \end{aligned}$$

Here $n = \sqrt{\mu/r^3}$ is the target's mean motion. The equations hold for separations small compared with $r$, a circular target orbit, and no thrust between burns.
:::

## Reading the equations

Let's read them back, a term at a time. The terms with $2n$ in them are the Coriolis effect. A chaser moving upward, $\dot x > 0$, is deflected backward, because $\ddot y = -2n\dot x$; one moving forward is deflected upward. The term $3n^2x$ is the mismatch between gravity and the centrifugal force at a radius other than the target's, and it has no partner in $y$, because along the track the two balance. The out-of-plane equation is a simple oscillation at the orbital rate, and we could have guessed it: two orbits in slightly different planes cross twice every lap, so the distance between them swings from one side to the other and back once per orbit.

We got these equations by linearizing, and it's worth knowing what that cost. The gravity terms we dropped are smaller by a further factor of $\rho/r$, about 0.15% ten kilometers from a target at $6{,}778\,\text{km}$, which is nothing. The more serious trouble is that the axes are straight and the orbit is curved. A chaser 100 km behind the target *on the same circular orbit* is really below the straight V-bar, by the sag of a circle below its tangent, $y^2/2r \approx 0.7\,\text{km}$, and the equations, reading that as a real difference in height, predict a drift that doesn't exist. They also assume a circular target orbit. Within a few tens of kilometers the errors are small, and that's where proximity operations use the equations; for larger separations, practice uses curved coordinates that follow the orbit, or integrates the full equations numerically.

:::derivation[Where the CW equations come from]
Here's the same thing with vectors. Each spacecraft obeys $\ddot{\mathbf r} = -\mu\mathbf r/r^3$. Subtract the target's equation from the chaser's, and what's left is the acceleration of the separation, driven by the difference in gravity between the two places. For a small separation $\boldsymbol\rho$ we [[linearization|linearize]] that difference about the target's position $\mathbf R$, keeping only first-order terms:

$$-\frac{\mu(\mathbf R + \boldsymbol\rho)}{|\mathbf R + \boldsymbol\rho|^3} + \frac{\mu\mathbf R}{R^3} \approx -\frac{\mu}{R^3}\left[\boldsymbol\rho - 3(\hat{\mathbf R}\cdot\boldsymbol\rho)\hat{\mathbf R}\right] = n^2(2x,\, -y,\, -z)$$

The dot product picks out $x$, the part of the separation along the radius, so the bracket is $(-2x,\ y,\ z)$, and with $\mu/R^3 = n^2$ that's the gravity part of the three cases above. In the frame rotating at $\boldsymbol\omega = n\hat{\mathbf z}$ we add the Coriolis term $(2n\dot y,\, -2n\dot x,\, 0)$ and the centrifugal term $(n^2 x,\, n^2 y,\, 0)$, and the sum is the CW equations.

Written as a [state-space](lesson:state-space) system $\dot{\mathbf s} = A\mathbf s$, with $\mathbf s = (x, y, \dot x, \dot y)$, the in-plane part has eigenvalues $0, 0, \pm jn$: the double zero gives a constant offset and a steady drift, and the pair $\pm jn$ an oscillation at the orbital frequency. Every solution below is built from those two pieces.
:::

:::think
Which positions are equilibria, places where a chaser sitting still in this frame stays still? Is a chaser held 1 km directly above the target, then let go, one of them?

---

At rest, every velocity and acceleration is zero, and the first and last equations are left saying $-3n^2x = 0$ and $n^2z = 0$. So $x$ and $z$ are zero, while $y$ can be anything. **Every point on the V-bar is an equilibrium.** To the accuracy of these equations such a point is on the target's own circular orbit, a little ahead or behind, so of course it stays put.

A point above the target isn't one. A chaser let go at rest there is going around at the target's angular rate but at a larger radius, which is too fast for a circular orbit at that height. It climbs, and as it climbs it falls behind.
:::

## Free drift and the one number that decides it

Between burns the chaser coasts, and with no thrust the in-plane equations can be solved exactly. From position $(x_0, y_0)$ and velocity $(\dot x_0, \dot y_0)$,

$$\begin{aligned} x(t) &= (4 - 3\cos nt)\,x_0 + \frac{\sin nt}{n}\,\dot x_0 \\ &\quad + \frac{2}{n}(1 - \cos nt)\,\dot y_0 \\[8pt] y(t) &= y_0 + 6(\sin nt - nt)\,x_0 \\ &\quad - \frac{2}{n}(1 - \cos nt)\,\dot x_0 + \frac{4\sin nt - 3nt}{n}\,\dot y_0 \end{aligned}$$

At $t = 0$ the sines vanish and the cosines are one, which leaves $x_0$ and $y_0$, as it should. The terms with a bare $nt$ grow without limit, and they're the drift; everything else oscillates once per orbit. Whether the chaser drifts comes down to a single number, and we can find it from the equations without these formulas.

The along-track equation, $\ddot y + 2n\dot x = 0$, is the derivative of something: it says $\frac{d}{dt}(\dot y + 2nx) = 0$. So $\dot y + 2nx$ never changes, and we'll call its value $C = \dot y_0 + 2nx_0$. (This is the conservation of angular momentum, linearized: a chaser higher up has to move more slowly along the track to keep $r^2\dot\theta$ fixed, slower by $2nx$.) Put $\dot y = C - 2nx$ into the radial equation, $\ddot x = 3n^2x + 2n\dot y$:

$$\begin{aligned} \ddot x &= 3n^2 x + 2n(C - 2nx) \\ \Longrightarrow\quad \ddot x + n^2 x &= 2nC \end{aligned}$$

That's a harmonic oscillator at the orbital rate, with a constant push on the right, and the constant only moves the center of the swing to where $n^2x = 2nC$. So the height swings once per orbit about $\bar x = 2C/n$. And all the while the chaser is moving along the track at $\dot y = C - 2nx$.

:::think
What does that along-track speed come to on average, over a whole number of orbits?

```formula
lhs: \overline{\dot y}
answer: -3 * C
vars: [C, n]
catch:
  - answer: C
    say: That's the speed at the moments when the chaser is level with the target. How high is it on average?
  - answer: 3 * C
    say: The size is right. Do the subtraction again and watch the sign.
  - answer: -C
    say: Check the mean height. The swing is centered on 2C/n.
  - answer: -4 * C
    say: That's the part that comes from the height. There's another term.
```

---

The swing spends as much time above its center as below it, so on average the height is just $\bar x = 2C/n$. Put that into $\dot y = C - 2nx$:

$$\overline{\dot y} = C - 2n\cdot\frac{2C}{n} = -3C$$
:::

So the chaser drifts only if $C \neq 0$, at the steady rate $-3C$. The closed-form solution agrees: its terms in $nt$ in $y$ are $-6nx_0t - 3\dot y_0t = -3Ct$.

Three cases, drawn together in a figure further on, cover nearly everything we need. First, a chaser in a circular orbit of its own a distance $\Delta x$ below the target. That's $x_0 = -\Delta x$, and since a lower orbit goes around faster, it moves forward relative to the target, at $\dot y_0 = \tfrac32 n\Delta x$ (the $\tfrac32$ is explained in a moment). Then $C = \tfrac32 n\Delta x - 2n\Delta x = -\tfrac12 n\Delta x$, so the mean height $2C/n = -\Delta x$ is right where the chaser already is, and its height doesn't swing at all. It slides forward at $-3C = \tfrac32 n\Delta x$, gaining $3\pi\,\Delta x$ every orbit: 9.4 km per lap for a chaser one kilometer lower.

This is phasing seen from close up, and Kepler's third law checks it. Since $n = \sqrt{\mu/r^3} \propto r^{-3/2}$, dropping the radius by a small fraction $\Delta x/r$ raises the mean motion by $\tfrac32 n\,\Delta x/r$. Over one period, $2\pi/n$, that gains an angle $3\pi\,\Delta x/r$, an arc of $3\pi\,\Delta x$. And the extra rate times $r$ is the $\tfrac32 n\Delta x$ we started with.

```problem
id: lower-orbit-drift
level: 1
quick: true
params:
  dx: {range: [100, 2000], step: 50}
  laps: {int: [1, 5]}
derived:
  drift: 3 * pi * dx / 1000 * laps
  dxkm: dx / 1000
prompts:
  - |
    A chaser is in a circular orbit ${{dx}}\,\text{m}$ below its target's circular orbit. Using the Clohessy–Wiltshire result, how far along-track, in km, does it gain on the target in ${{laps}}$ orbit(s)?
  - |
    Two spacecraft are in circular orbits ${{dx}}\,\text{m}$ apart in altitude. By how many kilometers does the lower one pull ahead of the upper one in ${{laps}}$ orbit(s)?
answer: drift
unit: km
hint: A circular orbit $\Delta x$ lower drifts ahead by $3\pi\Delta x$ every orbit.
solution: |
  A circular orbit $\Delta x$ lower gains $3\pi\,\Delta x$ along the track every orbit, so

  $$\Delta y = 3\pi\,\Delta x \times \text{orbits} = 3\pi \times {{dxkm}}\,\text{km} \times {{laps}} = {{drift:3}}\,\text{km}$$

  Kepler's third law gives the same thing: lowering the radius by the fraction $\Delta x/r$ raises the mean motion by the fraction $\tfrac32\,\Delta x/r$, and over one orbit that adds up to $3\pi\,\Delta x$ of arc.
```

```problem
id: burn-from-below
level: 3
params:
  dx: {range: [4, 15], step: 1}
  k: {range: [6, 12], step: 0.5}
  miss: {range: [0.4, 1.2], step: 0.1}
derived:
  D: round(k * dx)
  n: 0.001131
  lead: 3 * pi * dx / 4
  rate: 1.5 * n * dx
  rem: D - lead
  wait: rem / rate
  waitm: wait / 60
  slack: miss / rate
prompt: |
  The last big burn of many a rendezvous is made from below. The chaser is in a circular orbit a height $\Delta x$ below the target's, and it's sliding forward underneath. At the right moment it burns forward, once, just hard enough to be level with the target half an orbit later. If the moment was right, the target is there.
steps:
  - ask: |
      How far does the chaser gain on the target, along the track, during that half orbit?
    lhs: \text{gain}
    answer: 3 * pi * dx / 4
    vars: [dx]
    symbols: {dx: \Delta x}
    catch:
      - {answer: 3 * pi * dx, say: "That's a whole orbit spent on the lower circle. The coast lasts half an orbit, and the chaser is climbing all the way."}
      - {answer: 3 * pi * dx / 2, say: "That's half an orbit at the full depth. The chaser is climbing all the way. How far below the target is it on average?"}
    hints:
      - The height swings from $-\Delta x$ to $0$ and would go on swinging between them. So what's its mean, and what does that make $C$?
      - The mean height is $2C/n$ and the drift is $-3C$.
    solution: |
      The burn is the lowest point of the swing and the arrival is the highest, so the height swings between $-\Delta x$ and $0$ about a mean of $-\tfrac12\Delta x$. The mean is $2C/n$, so $C = -\tfrac14 n\,\Delta x$, and the drift is

      $$-3C = \tfrac34\,n\,\Delta x$$

      Half an orbit lasts $\pi/n$. In half a swing, from bottom to top, the height is below its mean for as long as it's above it, so the average speed is just the drift, and the gain is

      $$\tfrac34\,n\,\Delta x \times \frac{\pi}{n} = \frac{3\pi}{4}\,\Delta x$$

      That's a quarter of what a whole orbit on the lower circle would gain: half the time, at half the depth.
  - ask: |
      The chaser is ${{dx}}\,\text{km}$ below and ${{D}}\,\text{km}$ behind, measured along the orbit, and $n = 1.131\times10^{-3}\,\text{rad/s}$. In how many minutes should it burn?
    answer: waitm
    unit: min
    tolerance: 0.03
    hints:
      - How far behind should it be at the moment of the burn?
      - Until then it's on the lower circle, moving forward at $\tfrac32 n\,\Delta x$.
    solution: |
      At the burn the target should be ahead by exactly what the coast will gain, $\tfrac34\pi \times {{dx}} \approx {{lead:.1f}}\,\text{km}$. Right now it's ${{D}}\,\text{km}$ ahead, so there are ${{rem:.1f}}\,\text{km}$ to use up first, on the lower circle, at

      $$\tfrac32\,n\,\Delta x = 1.5 \times 1.131\times10^{-3} \times {{dx}} \approx {{rate:4}}\,\text{km/s}$$

      That takes ${{wait:4}}\,\text{s}$, or about ${{waitm:3}}$ minutes.
  - ask: |
      The crew can deal with an arrival up to ${{miss}}\,\text{km}$ ahead of the target or behind it, and no more. By how many seconds can the burn be early or late?
    answer: slack
    unit: s
    tolerance: 0.03
    hints:
      - If the burn is late, the chaser has gone on sliding forward in the meantime. The coast is the same as before.
    solution: |
      The coast gains the same distance whenever it starts. So a late burn puts the arrival ahead by however far the chaser slid while it waited, at ${{rate:4}}\,\text{km/s}$:

      $$\frac{ {{miss}} }{ {{rate:4}} } \approx {{slack:3}}\,\text{s}$$

      That's a comfortable margin for a computer, and not for somebody looking for a checklist. Starting from half the depth would double it, because the chaser would be sliding half as fast.
```

## Pushing off from the target

The second case is the one that caught out Gemini 4. Everything hangs on the constant $C = \dot y_0 + 2nx_0$ from the last page: the height swings about $\bar x = 2C/n$, and the chaser drifts along the track at $-3C$. Now let the chaser start at the target, at rest relative to it, and fire a small burn forward, so $\dot y_0 = \Delta v$, $x_0 = 0$ and $C = \Delta v$. Your hands say it should move ahead.

:::think
Where is it along the track one full orbit after the burn? Count ahead of the target as positive.

```formula
lhs: y
answer: -6 * pi * dv / n
vars: [dv, n]
symbols: {dv: \Delta v}
catch:
  - answer: 6 * pi * dv / n
    say: The distance is right. Which way does a chaser with a positive C drift?
  - answer: -3 * dv
    say: That's how fast it drifts. How long does an orbit last, in terms of n?
  - answer: 2 * pi * dv / n
    say: That's the push carried on for a whole orbit, as if nothing else acted. The average speed isn't the speed it started with.
```

---

The drift is $-3C = -3\Delta v$, which is *backward*, and an orbit lasts $2\pi/n$. So

$$y = -3\Delta v \times \frac{2\pi}{n} = -\frac{6\pi\,\Delta v}{n}$$

Meanwhile the height swings about $\bar x = 2\Delta v/n$, starting from zero, so half an orbit after the burn the chaser is $4\Delta v/n$ above the target. Each orbit it comes back down to the target's height, $6\pi\Delta v/n$ further *behind* it.
:::

That's what happened on Gemini 4. Thrusting toward the stage raised the capsule's orbit and lengthened its period, so the capsule climbed above the stage and fell behind it, and from the cockpit the stage seemed to sink and pull away. Pushing harder only made the drift bigger, since it grows in proportion to $\Delta v$.

The last case is the same push pointed straight up, $\dot x_0 = \Delta v$, with everything else zero. Now $C = 0$, and there's no drift at all. The height oscillates about zero, $x = (\Delta v/n)\sin nt$, and the along-track speed is $\dot y = -2nx = -2\Delta v\sin nt$, which integrates from $y = 0$ to $y = -(2\Delta v/n)(1 - \cos nt)$. So the chaser goes up and back, then down and forward, around a closed ellipse that reaches $\Delta v/n$ above and below the target's orbit and is twice as long as it is tall, and after exactly one orbit it's back where it started.

Kepler checks this one too. A push at right angles to the velocity changes the speed only by a term in $\Delta v^2$ (the new speed is $\sqrt{v^2 + \Delta v^2}$), so to first order the energy is unchanged, and with it the semi-major axis and the period, and a chaser with the target's period can't drift away from it. Because this 2:1 ellipse doesn't drift, radial burns are the safe way to move around a target: left alone, the chaser comes back an orbit later instead of wandering off.

::figure[The three free drifts, drawn to one scale. Only the combination $C = \dot y_0 + 2nx_0$ decides the drift: it's negative for the lower orbit, which slides ahead, positive for the forward push, which falls behind, and zero for the radial push, whose ellipse closes.]{src="figures/rendezvous-free-drift.svg" alt="Three paths in the target's rotating frame, drawn to one scale, with the direction of flight to the right and up away from the Earth. A chaser in a circular orbit a distance delta-x below the target slides steadily ahead, by 3 pi delta-x each orbit. A chaser pushed forward from the target climbs to 4 delta-v over n above it and, one orbit later, is back at the target's height but 6 pi delta-v over n behind. A chaser pushed radially upward traces a closed ellipse twice as long as it is high and returns to the target after one orbit."}

Try it in the sandbox below. Start 2 km behind the station and try to reach it, first McDivitt's way, with prograde burns, and then using what these cases suggest.

::widget{name="cw-relative-motion"}

:::example[One meter per second near the ISS]
An astronaut's propulsion pack gives her a $1\,\text{m/s}$ push, starting at the ISS, where $n = 1.131\times10^{-3}\,\text{rad/s}$ and $T = 92.6\,\text{min}$. Where is she after half an orbit and after one orbit if the push is (a) prograde, (b) radially upward?

---

Every distance in the answer is a multiple of one length, so work that out first: $\Delta v/n = 0.001\,\text{km/s} \,/\, (1.131\times10^{-3}\,\text{s}^{-1}) = 0.884\,\text{km}$.

Take the prograde push first. Half an orbit later, at $nt = \pi$, she's at the top of her swing, $x = 4\Delta v/n = 3.54\,\text{km}$ *above* the station. Along the track, the closed-form $y$ with only $\dot y_0 = \Delta v$ is $(\Delta v/n)(4\sin nt - 3nt)$, which at $nt = \pi$ is $-3\pi\Delta v/n = -8.3\,\text{km}$, behind it. After one orbit she's back at the station's altitude but $6\pi\Delta v/n = 16.7\,\text{km}$ behind, and the next orbit will take her as far again.

Now the radial push. Half an orbit later she's at $x = 0$, level with the station, and at $y = -4\Delta v/n = -3.5\,\text{km}$, behind it at the far end of her ellipse. After one orbit she's back where she started.

So a push forward leaves her nearly 17 km further behind with each orbit, while a push upward costs nothing in the long run. Both results are the opposite of what a person's hands expect.
:::

```problem
id: prograde-push
level: 2
params:
  dv: {range: [0.1, 2], step: 0.1}
  z: {range: [350, 600], step: 50}
  laps: {int: [1, 4]}
derived:
  mu: 398600
  r: 6378 + z
  n: sqrt(mu / r^3)
  back: 6 * pi * dv / 1000 / n * laps
  up: 4 * dv / 1000 / n
prompts:
  - |
    A spacecraft station-keeping at the same point as a target in a ${{z}}\,\text{km}$ circular Earth orbit ($\mu = 398{,}600\,\text{km}^3/\text{s}^2$, $R = 6{,}378\,\text{km}$) fires a ${{dv}}\,\text{m/s}$ prograde burn "toward" a point ahead. How far behind the target, in km, is it after ${{laps}}$ full orbit(s)?
  - |
    A pilot repeats the Gemini 4 mistake: from beside the target in a ${{z}}\,\text{km}$ circular orbit ($\mu = 398{,}600\,\text{km}^3/\text{s}^2$, $R = 6{,}378\,\text{km}$), she thrusts ${{dv}}\,\text{m/s}$ forward. After ${{laps}}$ orbit(s), how many km behind the target is the spacecraft?
answer: back
unit: km
hints:
  - Find the mean motion, $n = \sqrt{\mu/r^3}$, with $r$ measured from the Earth's center.
  - A forward impulse $\Delta v$ makes the chaser drift backward by $6\pi\Delta v/n$ every orbit.
solution: |
  First the mean motion, which sets the scale: $n = \sqrt{ {{mu}}/{{r}}^3} = {{n:e4}}\,\text{rad/s}$, so $\Delta v/n = {{dv}} \times 10^{-3}/({{n:e4}})\,\text{km}$. A forward push gives $C = \Delta v$, and the chaser drifts back $6\pi\,\Delta v/n$ every orbit:

  $$\Delta y = 6\pi\frac{\Delta v}{n}\times {{laps}} = {{back:3}}\,\text{km behind}$$

  On the way it rises as high as ${{up:3}}\,\text{km}$ above the target's orbit, half an orbit after the burn. The forward thrust raised the orbit and lengthened its period, and that's why the spacecraft fell back.
```

```problem
id: drift-per-orbit-formula
type: expression
level: 2
vars: {T: [5000, 7000], dv: [0.0001, 0.002]}
prompt: |
  A small prograde impulse $\Delta v$ makes a spacecraft fall behind its target in every orbit. Write the distance it loses along the track per orbit in terms of $\Delta v$ and the orbital period $T$ alone.
lhs: \text{distance per orbit}
symbols: {dv: \Delta v}
catch:
  - answer: T * dv
    say: That's the push carried on for a whole orbit. The average drift is faster than the push.
  - answer: 3 * T * dv / (2 * pi)
    say: Check the step from n to T. The factors of pi should cancel.
answer: 3 * T * dv
answerTex: 3\,T\,\Delta v
solution: |
  Start from the CW result, a drift of $6\pi\,\Delta v/n$ per orbit, and write the mean motion in terms of the period, $n = 2\pi/T$. Dividing by $2\pi/T$ is multiplying by $T/2\pi$, and the $\pi$s cancel:

  $$\Delta y = \frac{6\pi\,\Delta v}{2\pi/T} = 3\,T\,\Delta v$$

  At the ISS ($T \approx 5{,}550\,\text{s}$), each 1 m/s of prograde push costs about 16.7 km of along-track position per orbit.
```

```problem
id: radial-loop
level: 2
params:
  dv: {range: [0.2, 3], step: 0.1}
  z: {range: [350, 800], step: 50}
derived:
  r: 6378 + z
  n: sqrt(398600 / r^3)
  amp: dv / 1000 / n
  len: 4 * amp
prompts:
  - |
    Next to a target in a ${{z}}\,\text{km}$ circular Earth orbit ($\mu = 398{,}600\,\text{km}^3/\text{s}^2$, $R = 6{,}378\,\text{km}$), a chaser fires ${{dv}}\,\text{m/s}$ radially upward. How far behind its starting point, along-track in km, is it half an orbit later?
  - |
    A ${{dv}}\,\text{m/s}$ radial-up burn is made from a target's position in a ${{z}}\,\text{km}$ circular orbit ($\mu = 398{,}600\,\text{km}^3/\text{s}^2$, $R = 6{,}378\,\text{km}$). What is the along-track length, in km, of the closed ellipse the chaser then flies?
answer: len
unit: km
hint: For a radial impulse, $y(t) = -\dfrac{2\Delta v}{n}(1 - \cos nt)$, and it's farthest back at $nt = \pi$.
solution: |
  The mean motion is $n = {{n:e4}}\,\text{rad/s}$, so the length that sets the scale is $\Delta v/n = {{amp:4}}\,\text{km}$.

  A radial push starts with $x_0 = y_0 = \dot y_0 = 0$ and $\dot x_0 = \Delta v$, so $C = 0$ and nothing drifts. The solution is $x = (\Delta v/n)\sin nt$, $y = -(2\Delta v/n)(1 - \cos nt)$. The chaser is farthest back half an orbit later, where $\cos nt = -1$ and $y = -4\Delta v/n = -{{len:3}}\,\text{km}$, and since it started at $y = 0$, that's also the full along-track length of the ellipse. Its radial half-height is ${{amp:4}}\,\text{km}$, so the ellipse is twice as long as it is tall, and it closes after one orbit.
```

```problem
id: gemini-explained
type: self
level: 1
prompts:
  - |
    Explain, as you would to the Gemini 4 crew, why thrusting directly toward a target a few hundred meters ahead made it move further away. What should they have done instead?
  - |
    A spacecraft is 2 km behind a station on the V-bar. Describe what happens if it thrusts straight toward the station, and describe a better way to close the distance.
rubric:
  - A prograde burn raises the orbit, mostly on the far side, and lengthens the period, so the chaser climbs and then drops behind by about 6π Δv/n per orbit
  - To move forward the chaser lowers its orbit with a retrograde burn, drifts ahead in the shorter-period orbit, then burns prograde to stop; alternatively, radial burns move it along-track without a net drift
  - Notes that thrusting at the target works only at very close range, where the time to arrive is much shorter than an orbit
solution: |
  Thrusting forward is a prograde burn. It adds energy, raises the orbit and lengthens the period. Over the next half-orbit the spacecraft climbs above the target, and then, in a higher and slower orbit, it falls behind, ending each orbit about $6\pi\Delta v/n$ further back. From the cockpit the target seems to sink and pull away, and the harder the pilot pushes, the worse it gets.

  To catch something ahead, the chaser first burns **retrograde**. That drops it into a slightly lower orbit, which goes around faster, and the shorter period carries it forward; when it arrives, it burns prograde to stop. Close in, radial burns move it along the track without leaving a drift. Pointing at the target and thrusting works only when the time to get there is short compared with an orbit, which in practice means the last hundred meters or so, with small corrections all the way in.
```

```problem
id: finish-the-hop
level: 1
params:
  D: {range: [1200, 2800], step: 100}
  E: {range: [200, 600], step: 50}
derived:
  L: D - E
  n: 0.001131
  dv: L * n / 4
  tot: 2 * dv
prompt: |
  This one is half done, and you finish it.

  A cargo ship is holding on the V-bar ${{D}}\,\text{m}$ behind the space station, where $n = 1.131\times10^{-3}\,\text{rad/s}$. It has been told to move up to a hold point ${{E}}\,\text{m}$ behind the station and stop there. Radial burns leave no drift, so the plan is to hop: one radial burn to leave and one more, half an orbit later, to stop.

  **First,** the direction. A push up sends the ship around an ellipse that lies behind its starting point. A push down does the same thing in the mirror, and the ellipse lies ahead. So it pushes down.

  **Second,** the size. Half an orbit after a radial push $\Delta v$ the ship is at the far end of its ellipse, $4\Delta v/n$ along the track, and that has to be ${{D}} - {{E}} = {{L}}\,\text{m}$:

  $$\Delta v = \frac{n \times {{L}}}{4} \approx {{dv:3}}\,\text{m/s}$$

  **Third,** at that moment the ship is at the hold point. How fast is it moving there, and in which direction? Work that out, and then say what the whole hop costs.
answer: tot
unit: m/s
hints:
  - After a push down, the height is $x = -(\Delta v/n)\sin nt$ and the along-track speed is $\dot y = -2nx$. Find both velocities at $nt = \pi$.
solution: |
  Take the along-track speed first. It's $-2nx$, and half an orbit after the push the ship is level with the station again, $x = 0$, so it isn't moving along the track at all.

  The vertical speed is the derivative of $x = -(\Delta v/n)\sin nt$, which is $\dot x = -\Delta v\cos nt$. At the start that's the push down, $-\Delta v$. At $nt = \pi$ it's $+\Delta v$: the ship comes up through the hold point just as fast as it went down.

  To stop there it needs a second burn of the same size, downward again, and the hop costs $2 \times {{dv:3}} \approx {{tot:3}}\,\text{m/s}$.

  If that second burn never comes, the ship goes on around its ellipse and is back where it started half an orbit later. That's worth a good deal to the people on the station.
```

```problem
id: tool-adrift
level: 2
cases:
  - {way: toward the rear, s: 1, side: ahead of, drift: forward, push: backward}
  - {way: "forward, along the direction of flight", s: -1, side: behind, drift: back, push: forward}
params:
  u: {range: [0.1, 0.5], step: 0.05}
  al: {range: [2, 14], step: 1}
  m: {range: [1.5, 4], step: 0.5}
derived:
  n: 0.001131
  w: u * sind(al)
  size: 6 * pi * w / n
  y: s * size
prompt: |
  During a spacewalk a ${{m}}\,\text{kg}$ tool gets loose beside the space station, where $n = 1.131\times10^{-3}\,\text{rad/s}$. The helmet camera shows it leaving at ${{u}}\,\text{m/s}$, almost straight up, away from the Earth. Its path is tilted ${{al}}°$ from the vertical, {{way}}.

  The flight director remembers that whatever leaves the station tends to come back, and wants to know where the tool will be one orbit from now. How far from the station will it be along the track, in meters? Make it positive if it's ahead of the station and negative if it's behind.
answer: y
unit: m
tolerance: 0.03
hints:
  - Split the velocity into a radial part and an along-track part. What does each of them do in one orbit?
solution: |
  Split the velocity. Most of it is radial, and a radial push goes around its closed ellipse and is back at the station after one orbit, whatever its size. So it doesn't matter here.

  The rest is along the track, ${{u}} \times \sin {{al}}° \approx {{w:3}}\,\text{m/s}$ {{push}}. It's a small part of the speed, but it's the part that drifts, by $6\pi\,\Delta v/n$ in each orbit and the opposite way to the push:

  $$\frac{6\pi \times {{w:3}} }{1.131\times10^{-3}} \approx {{size:3}}\,\text{m}$$

  A {{push}} push drifts {{drift}}, so after one orbit the tool is back at the station's height and ${{size:3}}\,\text{m}$ {{side}} it. The mass doesn't come into it.

  A tool that left exactly straight up would arrive back at the station in 92.6 minutes, at the speed it left with. I'd want the camera's angle measured carefully.
```

## Approaching: V-bar and R-bar

The last few kilometers are [[proximity-operations]], flown slowly and under safety rules: approach corridors, hold points at which the crew and the ground check every system before going on, and trajectories chosen so that if the chaser lost its thrusters it would drift harmlessly away rather than into the target. There are two standard ways in, and the free-drift cases say why each works.

A [[v-bar-approach]] comes in along the target's direction of flight. Every point on the V-bar is an equilibrium, so the chaser can hold at any distance without spending propellant, and then close with small along-track pushes. But we've seen what an along-track push does: it takes the chaser off the line, a forward push lifting it, so each one has to be trimmed with small radial burns. Vehicles that dock at the station's forward- or aft-facing ports finish their approach along the V-bar.

An **R-bar approach** rises toward the target from directly below. Holding position there isn't free. Below the target $x$ is negative, so the $3n^2x$ term in the radial equation, $\ddot x = 2n\dot y + 3n^2x$, pulls the chaser down, and it takes continuous small thrust to stay put. But that term is also why people like the approach.

:::think
A cargo ship is holding still 200 m directly below the station when all its thrusters quit. Where does it go over the next orbit? Find $C = \dot y_0 + 2nx_0$ first.

---

It has no velocity and $x_0 = -200\,\text{m}$, so $C = 2nx_0$, which is negative. Its height swings about $2C/n = 4x_0$, which is 800 m below the station, and since it starts 200 m below, it swings between 200 m and 1,400 m below and never comes any higher than it was. The drift is $-3C = -6nx_0$, forward, and over an orbit of $2\pi/n$ that's $-12\pi x_0$, about 7.5 km ahead. So it drops, runs ahead and is gone, without anybody having to do anything.
:::

It helps on the way in, too. As the ship climbs, the same downward pull brakes it, so it hardly needs to fire its thrusters at the station to slow down. Cargo vehicles that are captured by the station's robotic arm, such as Cygnus, have used this approach.

```problem
id: if-it-quits
level: 3
params:
  d: {range: [120, 300], step: 10}
  s: {range: [20, 60], step: 5}
derived:
  n: 0.001131
  room: d - s
  th: acos(0.75)
  sn: sin(th)
  c: 4 * sn - 3 * th
  u: room * n / c
  t: th / n / 60
prompt: |
  A crew vehicle is coming in along the V-bar from behind the station, dead level with the docking port. Its computer trims it with small burns the whole way, so that it moves straight along the line at a steady speed. Here $n = 1.131\times10^{-3}\,\text{rad/s}$.

  The safety people have one rule. If every thruster stopped working, at any moment, the vehicle must turn back by itself before it's within ${{s}}\,\text{m}$ of the port, measured along the track. What's the fastest it may be going when it's ${{d}}\,\text{m}$ out?
answer: u
unit: m/s
tolerance: 0.03
hints:
  - From the moment the thrusters stop it's in free drift, with a forward velocity and nothing else. Use the closed-form solution for $y$.
  - It gets closest along the track at the moment its forward speed has dropped to zero.
solution: |
  When the thrusters stop, the vehicle is on the V-bar moving forward at some speed $u$, which is the forward push all over again. In the long run it falls behind, so it's safe in the end. But it does go forward first, and the question is how far. The closed-form solution with only $\dot y_0 = u$, measured from where it was, is

  $$y = \frac{u}{n}\,(4\sin nt - 3nt)$$

  It's farthest forward when $\dot y = u\,(4\cos nt - 3) = 0$, so $\cos nt = \tfrac34$ and $nt = {{th:4}}\,\text{rad}$, about ${{t:3}}$ minutes after the failure. There $\sin nt = {{sn:4}}$, and

  $$y_{\max} = \frac un\,(4 \times {{sn:4}} - 3 \times {{th:4}}) \approx {{c:4}}\,\frac un$$

  It has ${{d}} - {{s}} = {{room}}\,\text{m}$ to turn around in, so

  $$u = \frac{ {{room}} \times 1.131\times10^{-3} }{ {{c:4}} } \approx {{u:3}}\,\text{m/s}$$

  The limit shrinks in proportion to the room that's left, so the vehicle has to keep slowing down as it comes in. For the last stretch, inside ${{s}}\,\text{m}$, this rule can't be kept at all, and there the vehicle needs thrusters that can't all fail at once.
```

```problem
id: which-way-in
type: self
level: 2
prompt: |
  A new cargo ship will be caught by the space station's robotic arm. On the way in it has to stop $250\,\text{m}$ out for 45 minutes while the ground checks it over. Close to the station it mustn't fire its main thrusters toward the station, because the exhaust would strike the solar panels.

  A colleague writes: "Bring it in along the V-bar from behind. Holding there is free, and holding underneath burns propellant all the time."

  Write your reply. Say which way you'd bring it in, how many meters per second the hold underneath would really cost ($n = 1.131\times10^{-3}\,\text{rad/s}$), and where the ship goes if its thrusters quit during the hold, for each of the two ways.
rubric:
  - Gets the cost of holding below from $3n^2x$ over 45 minutes, about $2.6\,\text{m/s}$, and says whether that's a lot
  - Says that a ship holding on the V-bar stays where it is, plus any drift from the speed it had left, and that one holding below drops and runs ahead
  - Uses the exhaust rule. Coming along the V-bar the ship has to brake by firing toward the station, and from below the downward pull does the braking
  - Picks one and gives the reason
solution: |
  "You're right that holding underneath isn't free, so I worked it out. At $250\,\text{m}$ below, the pull away from the station is $3n^2x = 3 \times (1.131\times10^{-3})^2 \times 250 \approx 9.6\times10^{-4}\,\text{m/s}^2$. Over 45 minutes that's about $2.6\,\text{m/s}$, which is small next to the $80$ or $90\,\text{m/s}$ a ship can spend on phasing.

  "I'd bring it in from below. On the V-bar it has to stop itself by firing toward the station, and that's the one thing it mustn't do. From below, the same pull that costs us the $2.6\,\text{m/s}$ slows the ship as it climbs, and the thrust that holds it there points its exhaust at the Earth.

  "If the thrusters quit during the hold underneath, the ship drops and runs ahead, kilometers away within an orbit. On the V-bar it would sit where it is, or creep one way or the other on whatever small speed it had left, and we'd have a dead ship $250\,\text{m}$ away and no way to move it."

  I'd accept the V-bar from somebody who had an answer to the exhaust, such as thrusters canted to the side. Crew vehicles do come in that way.
```

:::aside[Dr. Rendezvous]
Buzz Aldrin's 1963 doctoral thesis at MIT was on piloting an orbital rendezvous by line of sight. On Gemini 12, when the radar failed, he worked the final approach with a sextant, charts and the methods he had written down.
:::

:::recap
- A lower orbit has a shorter period, so a chaser catches up by first slowing down. A phasing orbit with $T_\text{ph} = T(1 - \theta/2\pi k)$ closes an angle $\theta$ in $k$ laps.
- The synodic period $2\pi/|n_1 - n_2|$ is the time one circular orbit takes to lap another.
- In the target's LVLH frame, the Clohessy–Wiltshire equations $\ddot x - 2n\dot y - 3n^2x = 0$, $\ddot y + 2n\dot x = 0$ describe nearby motion. Every point on the V-bar is an equilibrium.
- In free drift, a circular orbit $\Delta x$ lower gains $3\pi\Delta x$ per orbit; a prograde push makes the chaser rise and fall back $6\pi\Delta v/n$ per orbit; a radial push produces a closed 2:1 ellipse.
- Final approaches run along the V-bar, where the chaser can hold without thrust, or up the R-bar from below, where the motion is braked and passively safe.
:::
