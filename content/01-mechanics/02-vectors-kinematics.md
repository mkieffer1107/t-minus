---
id: vectors-kinematics
title: Vectors and Kinematics
summary: Position, velocity and acceleration as vectors, motion under constant acceleration, projectile motion, and how fast something has to go sideways to fall without landing.
minutes: 27
prereqs:
  - units-estimation
objectives:
  - Resolve vectors into components and add them
  - Use the constant-acceleration equations in one and two dimensions
  - Analyze projectile motion as two independent one-dimensional problems
  - Compute relative velocity between frames
terms:
  - vector
  - displacement
  - velocity
  - acceleration
  - projectile-motion
  - relative-velocity
notes: "Widget projectile-coast (existing). Opening: a rocket's velocity vector tilting from vertical to horizontal. Widget: projectile with
  draggable launch angle/speed showing vx constant, vy changing (and how \"orbit\" is falling and missing,
  anticipated). Keep calculus-based."
---

Follow the velocity of any orbital launch vehicle through its ascent, a Saturn V or an Atlas V, it makes no difference which, and you'll see its direction swing around. At liftoff the velocity points straight up. At engine cutoff in orbit it points almost exactly sideways, and its magnitude is about 7.8 km/s. The rocket doesn't climb to space and then speed up. It climbs only as high as it has to, and it spends nearly all of its effort going sideways.

It does that because height is cheap and speed is expensive. A circular orbit 400 km up is only 6% of the Earth's radius above the ground, and yet anything in it is moving at 7.67 km/s. Why that much? Hold on to the question. By the end of the lesson we'll have a number very close to it, from a right triangle and the way a stone falls.

To think about a path like this we have to keep track of how fast and in which direction, separately, and that's what vectors are for. You've used them for years, so I'll go quickly through the basics and spend the time on using them in rocket problems.

## Vectors: size and direction

A [[vector]] is a magnitude with a direction. In two dimensions the practical way to write one is by its components, its shadows on two axes at right angles. Take a rocket moving at speed $v$ along a path tilted up at an angle $\gamma$ from the horizontal. That angle is the flight-path angle, and the course calls it $\gamma$ everywhere. Its [[velocity]] is

$$\mathbf{v} = (v_x,\, v_y) = (v\cos\gamma,\; v\sin\gamma)$$

with $x$ horizontal, along the ground track (downrange), and $y$ vertical. Going the other way, from components back to speed and angle, is Pythagoras and a tangent:

$$v = |\mathbf{v}| = \sqrt{v_x^2 + v_y^2}, \qquad \gamma = \arctan\frac{v_y}{v_x}$$

The figure shows the triangle these come from, at three moments of an ascent. At liftoff $\gamma = 90^\circ$, so $v_x = 0$ and all of the speed is vertical. Partway up, the velocity has some of each. At cutoff $\gamma$ is close to zero, and $v_y$ is only a small fraction of $v$.

::figure[The velocity along an ascent. Partway up, the velocity $v$ at flight-path angle $\gamma$ is the hypotenuse of a right triangle whose sides are its horizontal and vertical components.]{src="figures/vectors-kinematics-ascent-velocity.svg" alt="An ascent path that starts vertical and ends almost horizontal, with the velocity vector drawn at three points: straight up at liftoff, at 45 degrees partway up with its horizontal and vertical components v cos gamma and v sin gamma, and nearly horizontal at engine cutoff."}

Vectors add component by component, and that's all we mean when we say the forces on a rocket add up. Thrust, weight and drag each have an $x$ part and a $y$ part. Add the $x$ parts and you have the $x$ component of the net force, and the same for $y$. One more tool we'll want: the **dot product**, $\mathbf{a}\cdot\mathbf{b} = ab\cos\theta$. When $\mathbf{b}$ has length 1, it gives the component of $\mathbf{a}$ along $\mathbf{b}$. We'll use it to ask how much of the rocket's weight acts along its flight path, which is the part that slows it down.

:::note
Write your direction conventions down and stick to them. Up can be positive or negative, and either works, but if you mix the two in one solution you'll get a sign wrong. Mixed conventions are where most sign errors come from. In this course $y$ is up, $x$ is downrange, and angles are measured from the horizontal unless I say otherwise.
:::

```problem
id: velocity-components
level: 1
quick: true
params:
  v: {range: [400, 2500], step: 50}
  gam: {range: [10, 80], step: 5}
derived:
  vy: v * sind(gam)
  vx: v * cosd(gam)
prompts:
  - |
    A booster is moving at ${{v}}\,\text{m/s}$ on a path ${{gam}}^\circ$ above the horizontal. What is its vertical velocity component?
  - |
    At engine cutoff a stage has a speed of ${{v}}\,\text{m/s}$ and a flight-path angle of ${{gam}}^\circ$ above the horizon. Find the vertical component $v_y$.
answer: vy
unit: m/s
hint: With the angle measured from the horizontal, the vertical component is the side opposite it, $v\sin\gamma$.
solution: |
  The vertical component is the side of the triangle opposite the angle, so it takes the sine:

  $$v_y = v\sin\gamma = {{v}} \times \sin({{gam}}^\circ) = {{vy:4}}\,\text{m/s}$$

  The horizontal component is $v\cos\gamma = {{vx:4}}\,\text{m/s}$. You can check the pair: $v_x^2 + v_y^2$ should come back to $v^2$.
```

## Position, velocity, acceleration

The position $\mathbf{r}(t)$ says where something is. The velocity is how fast the position changes, and the [[acceleration]] is how fast the velocity changes:

$$\mathbf{v} = \frac{d\mathbf{r}}{dt}, \qquad \mathbf{a} = \frac{d\mathbf{v}}{dt}$$

In engineering we nearly always go the other way. We know the acceleration, because we know the forces, and we want the trajectory, so we integrate. If $\mathbf{a}$ is constant, it's easy. Integrate once and the velocity grows linearly from wherever it started. Integrate again and the position picks up a term in $t^2$. These hold for each component separately:

$$v = v_0 + at, \qquad x = x_0 + v_0 t + \tfrac12 a t^2, \qquad v^2 = v_0^2 + 2a\,(x - x_0)$$

The third one is the first two with the time taken out, and it's worth seeing how. From the first, the time is $t = (v - v_0)/a$. The velocity grows linearly, so its average over that time is just halfway between the ends, $(v_0 + v)/2$. Distance is average velocity times time:

$$x - x_0 = \frac{v_0 + v}{2}\cdot\frac{v - v_0}{a} = \frac{v^2 - v_0^2}{2a}$$

Multiply through by $2a$ and you have the third equation. What it says is that under constant acceleration the square of the speed grows in proportion to the distance covered. Starting from rest, go four times as far and you're going twice as fast.

:::example[The first seconds of a Falcon 9]
At liftoff the thrust is 7,607 kN and the mass 549 t, so the net upward acceleration is $a = F/m - g \approx 13.86 - 9.81 \approx 4.05\,\text{m/s}^2$ (the next lesson justifies this step). Treat the acceleration as constant. How long does the rocket take to rise 100 m, and how fast is it moving then?

---

Before calculating, guess. Four meters per second squared is less than half of $g$, so this is a leisurely start, and I'd expect it to take several seconds to clear even a hundred meters.

The rocket starts from rest, so $v_0 = 0$ and $y = \tfrac12 a t^2$. Solve for the time:

$$t = \sqrt{\frac{2y}{a}} = \sqrt{\frac{2 \times 100}{4.05}} \approx 7.0\,\text{s}$$

and the speed then is $v = at = 4.05 \times 7.0 \approx 28\,\text{m/s}$, about highway speed for a car.

Does that match what you see? Watch a launch video and the rocket does seem to hang there for the first several seconds, so yes. But I've cheated a little. The engines burn about 2.8 t of propellant every second, so the vehicle gets lighter as it goes and $a$ creeps up, by roughly 10% over these seven seconds. The real rocket is a little ahead of our model.
:::

That cheat can't last. A rocket's acceleration isn't constant, because it's throwing its mass away. So let's do it properly, for the simplest case. Say the thrust $F$ is steady, propellant leaves at a rate $\dot m$ so that the mass is $m_0 - \dot m t$, and the rocket flies straight up above the atmosphere with gravity $g$ pulling down. The acceleration is the net force, thrust minus weight, divided by the mass the rocket has at that moment ([the next lesson](lesson:newtons-laws) sets this out), so

$$a(t) = \frac{F}{m_0 - \dot m t} - g$$

:::think
Integrate $a(t)$ from $t = 0$ to get $v(t)$ for a rocket starting from rest. (The integral you need is $\int dt/(m_0 - \dot m t)$.) Do you recognize the answer?

---

The gravity term is easy: $-g$ integrates to $-gt$. For the thrust term, substitute $u = m_0 - \dot m t$, so $du = -\dot m\,dt$, and the integral of $F\,dt/u$ becomes $-(F/\dot m)\ln u$. Evaluate it between $u = m_0$ at the start and $u = m_0 - \dot m t$ now:

$$v(t) = -\frac{F}{\dot m}\,\ln\!\left(1 - \frac{\dot m t}{m_0}\right) - g\,t = \frac{F}{\dot m}\ln\frac{m_0}{m(t)} - g\,t$$

The logarithm is there because the same thrust is acting on less and less mass. The thrust term in $a(t)$ goes as $1/m$, and integrating one over a linear function of time always gives a logarithm.

Now look at $F/\dot m$. It's a force divided by a mass per second, so it has the units of a speed, and it's the exhaust speed $v_e$ from the last lesson, since $F = \dot m v_e$. So the first term is $v_e \ln(m_0/m)$: the [rocket equation](lesson:rocket-equation). The second, $-gt$, is the speed gravity takes away, 9.8 m/s for every second the burn goes on. We got both just by integrating an acceleration. The rocket equation comes out more cleanly from momentum in a later lesson, and the gravity term gets a lesson of its own, [Δv budgets, gravity loss and drag loss](lesson:delta-v-budgets).
:::

## Two independent problems

Now switch the engine off. If gravity is the only force, the acceleration is constant and points straight down, and something very convenient happens: the motion splits in two.

$$x = x_0 + v_x t \qquad\text{(no acceleration sideways)}$$

$$y = y_0 + v_{y0}\,t - \tfrac12 g t^2 \qquad\text{(constant acceleration }{-g}\text{)}$$

That's [[projectile-motion]]. The two components don't affect each other at all. Gravity has no sideways part, so it can't touch $v_x$, and the horizontal motion has no say in how fast the thing falls. The only thing they share is the clock.

So we can do the vertical problem on its own. The vertical velocity is $v_y = v_{y0} - gt$, and the highest point, the apogee, is where that reaches zero, at $t = v_{y0}/g$. For the height, use the third constant-acceleration equation with $a = -g$ and a final vertical speed of zero: the rise is $v_{y0}^2/(2g)$, so the apogee is at $y_0 + v_{y0}^2/(2g)$. The flight ends when $y$ comes back to zero, and that's a quadratic in $t$.

After the first stage of a launch vehicle shuts down, it coasts, and if there were no air it would be exactly this kind of projectile. In the figure, set the velocity at cutoff, press **Coast**, and watch what each component does.

::widget{name="projectile-coast"}

:::think
At the very top of its arc, what is the booster's velocity? Is it zero? And what's its acceleration there?

---

It isn't zero. At apogee $v_y = 0$, but $v_x$ hasn't changed, so the booster is still moving sideways at whatever $v_x$ it had at cutoff. The blue arrow in the figure never shrinks. So the speed at the top is the *smallest* speed of the whole flight, and it isn't zero. The acceleration is $g$, straight down, just as it is at every other moment. At the top the booster is still in free fall. It has only stopped rising.
:::

The dashed line in the figure is where the sea really is. Our model has a flat Earth, and over a few hundred kilometers the real surface curves away below the flat one. The faster the projectile, the more that matters, and we're about to see just how much.

First we need to know how fast the ground falls away. Stand on the surface and look out along the horizontal, as in the next figure. The radius up to your feet and the horizontal line meet at a right angle. So a point a distance $x$ out along the line is $\sqrt{R^2 + x^2}$ from the Earth's center, by Pythagoras, and it stands above the ground by $h = \sqrt{R^2 + x^2} - R$. That's exact but not very friendly. When $x$ is much less than $R$, pull out the $R$ and expand the square root to first order, $\sqrt{1 + \epsilon} \approx 1 + \epsilon/2$:

$$\sqrt{R^2 + x^2} = R\sqrt{1 + \frac{x^2}{R^2}} \approx R + \frac{x^2}{2R}$$

Subtract $R$ and we have the drop:

$$h \approx \frac{x^2}{2R}$$

The ground falls away below the horizontal as the square of the distance. Over 1 km the drop is about 8 cm. Over 8 km it's about 5 m.

::figure[The right triangle behind the curvature of the Earth, drawn with the Earth shrunk so that the drop $h$ is visible. The hypotenuse exceeds the radius by $h$.]{src="figures/vectors-kinematics-curvature.svg" alt="The geometry of the Earth's curvature. From a point on the surface, a horizontal line of length x, the radius R to the center, and the line from the center to the end of the horizontal form a right triangle. The hypotenuse is R plus h, where h is how far the ground has dropped below the horizontal line, and for small x it is about x squared over 2R."}

Five meters over eight kilometers. Hold that next to the fact that anything dropped falls about five meters in its first second, and you might already see where this is going.

:::think
A projectile fired horizontally falls $\tfrac12 g t^2 \approx 4.9\,\text{m}$ in its first second. Over a horizontal distance $x$, the Earth's surface curves away by about $x^2/(2R)$, with $R = 6{,}371\,\text{km}$. How fast must the projectile move sideways for the ground to curve away by the same 4.9 m in that one second?

---

Set $x^2/(2R) = 4.9\,\text{m}$ and solve: $x = \sqrt{2 \times 6.371\times10^6 \times 4.9} \approx 7{,}900\,\text{m}$, covered in one second, so $7.9\,\text{km/s}$. Fired at that speed, the projectile falls 4.9 m in its first second, and the ground under it drops away by 4.9 m too, so it gets no closer to the ground. It's falling around the Earth. That's what an orbit is: a projectile going sideways fast enough that it never lands.

And there's the answer to the question we started with. It's close to the 7.67 km/s of the opening. The small difference comes from the extra height of a real orbit. We'll derive it properly in [circular motion](lesson:circular-motion) and [universal gravitation](lesson:gravitation).
:::

You might worry that one second was an arbitrary choice. It was, but any other time gives the same speed, and here's why. The projectile falls as the square of the time, $\tfrac12 g t^2$. At a steady sideways speed the distance grows in proportion to time, so the ground's drop, which goes as the square of the distance, also goes as the square of the time. Two things that both grow as $t^2$ and agree after one second agree after every second. In symbols, set $(vt)^2/(2R)$ equal to $\tfrac12 g t^2$, and the $t^2$ cancels and leaves $v = \sqrt{gR}$. So the projectile keeps its height above the ground for as long as you like.

```problem
id: apogee-expression
type: expression
level: 2
vars: {h0: [1000, 100000], vy: [100, 2000], g: [1, 10]}
prompt: |
  A projectile leaves height `h0` with upward vertical speed `vy` in a uniform gravitational field `g`. Write its maximum height.
answer: h0 + vy^2 / (2 * g)
answerTex: h_0 + \frac{v_y^2}{2g}
hint: At the top the vertical speed is zero. Use $v^2 = v_0^2 + 2a\,\Delta y$ with $a = -g$.
solution: |
  At the top the vertical speed has fallen to zero. Put that, and $a = -g$, into $v^2 = v_0^2 + 2a\,\Delta y$: $0 = v_y^2 - 2g\,(h - h_0)$. Solve for $h$:

  $$h = h_0 + \frac{v_y^2}{2g}$$
```

```problem
id: coast-range
level: 2
params:
  v: {range: [700, 2200], step: 100}
  ang: {range: [20, 60], step: 5}
derived:
  vx: v * cosd(ang)
  vy: v * sind(ang)
  disc: sqrt(vy^2 + 2 * 9.81 * 70000)
  tf: (vy + disc) / 9.81
  rng: vx * tf / 1000
  rngm: vx * tf
prompt: |
  A booster cuts off at an altitude of $70\,\text{km}$ moving at ${{v}}\,\text{m/s}$, ${{ang}}^\circ$ above the horizontal. Treating the Earth as flat, with constant $g = 9.81\,\text{m/s}^2$ and no air, how far downrange (in km) does it land?
answer: rng
unit: km
hints:
  - Split the velocity into components. The vertical motion decides how long the flight lasts, and the horizontal motion decides how far the booster gets in that time.
  - Solve $0 = 70{,}000 + v_y t - \tfrac12 g t^2$ for the positive root.
solution: |
  Split the velocity first: $v_x = {{v}}\cos({{ang}}^\circ) = {{vx:5}}\,\text{m/s}$ and $v_y = {{v}}\sin({{ang}}^\circ) = {{vy:5}}\,\text{m/s}$.

  The vertical motion sets the flight time. The booster lands when its height is zero, $0 = 70{,}000 + v_y t - 4.905\,t^2$. That's a quadratic, and the root we want is the positive one:

  $$t = \frac{v_y + \sqrt{v_y^2 + 2(9.81)(70{,}000)}}{9.81} = \frac{ {{vy:5}} + {{disc:5}} }{9.81} \approx {{tf:5}}\,\text{s}$$

  The horizontal motion then just runs at constant speed for that long: $x = v_x t = {{vx:5}} \times {{tf:5}} \approx {{rngm:4}}\,\text{m}$, which is ${{rng:4}}\,\text{km}$.

  This is the flat-Earth answer, from the same model the figure uses. A real trajectory this long is bent by the Earth's curvature and by gravity weakening with height, which is one reason the ascent simulations in later lessons are done numerically.
```

```problem
id: falling-orbit
level: 3
cases:
  - {body: Earth, g: 9.81, R: 6371}
  - {body: the Moon, g: 1.62, R: 1737}
  - {body: Mars, g: 3.71, R: 3390}
derived:
  v: sqrt(g * R * 1000) / 1000
  vm: v * 1000
prompt: |
  A projectile is fired horizontally from the surface of {{body}} (surface gravity ${{g}}\,\text{m/s}^2$, radius ${{R}}\,\text{km}$). Ignore any atmosphere. The ground curves away by $x^2/(2R)$ over a horizontal distance $x$. Use this and the fall $\tfrac12 g t^2$ to find the speed, in km/s, at which the projectile never lands.
answer: v
unit: km/s
tolerance: 0.02
hints:
  - After a time $t$ the projectile has moved $x = vt$ sideways and fallen $\tfrac12 g t^2$.
  - It never lands if it falls exactly as far as the ground curves away, so set $\tfrac12 g t^2 = x^2/(2R)$.
solution: |
  After a time $t$ the projectile is $x = vt$ downrange, so the ground has dropped $\dfrac{v^2 t^2}{2R}$. Set that equal to its fall, $\tfrac12 g t^2$. The time cancels, so if the two match at one moment they match at every moment:

  $$v = \sqrt{gR} = \sqrt{ {{g}}\,\text{m/s}^2 \times {{R}}\times10^3\,\text{m} } = {{vm:4}}\,\text{m/s} = {{v:3}}\,\text{km/s}$$

  That's the speed of a circular orbit skimming the surface of {{body}}. The same reasoning works at any altitude, and you can see from the formula that a bigger planet or stronger gravity asks for more speed.
```

```problem
id: projectile-explain
type: self
level: 2
prompt: |
  Someone says: "A rocket that cuts off with horizontal speed $v_x$ and no vertical speed must come straight down, because gravity pulls down." Using the independence of the horizontal and vertical motions, explain what is wrong, and say what would have to be true for the rocket never to land.
rubric:
  - Gravity changes only the vertical velocity. The horizontal speed is unchanged, so the rocket keeps moving sideways while it falls.
  - The path is a curve (a parabola in the flat model), not a straight drop.
  - It never lands if the ground curves away as fast as it falls, which needs a horizontal speed of about $\sqrt{gR}\approx 7.9\,\text{km/s}$ at Earth's surface.
solution: |
  Gravity pulls only along the vertical, so it changes $v_y$ and leaves $v_x$ alone. The rocket goes on moving sideways at $v_x$ the whole time it's falling, so its path is a curve, a parabola in the flat-Earth model, and not a straight drop. The bigger $v_x$ is, the farther away it hits the ground.

  Make $v_x$ big enough that the Earth curves away beneath the rocket as fast as it falls, and it never lands at all. It's in orbit. At the surface that takes $v_x = \sqrt{gR} \approx 7.9\,\text{km/s}$.
```

## Relative velocity: whose frame?

Ask how fast something is going and the honest answer is always "relative to what?" If A moves at $\mathbf{v}_A$ and B at $\mathbf{v}_B$, both measured in the same frame, then A as seen from B moves at

$$\mathbf{v}_{A/B} = \mathbf{v}_A - \mathbf{v}_B$$

That's [[relative-velocity]], and in rocketry it comes up twice right away.

The first is the launch pad. The Earth turns once every 23 h 56 min, so a point on the equator is carried east at $\omega R = 7.292\times10^{-5}\,\text{rad/s} \times 6.378\times10^{6}\,\text{m} \approx 465\,\text{m/s}$. At latitude $\phi$ the ground goes around a smaller circle, of radius $R\cos\phi$, and its speed is $\omega R\cos\phi$. Orbits are described in a frame that doesn't rotate with the Earth, and in that frame a rocket sitting on the pad is already moving at this speed. Launch it eastward and it keeps all of it. At Cape Canaveral, at $\phi = 28.5^\circ$, that's $465 \times \cos 28.5^\circ \approx 409\,\text{m/s}$, around 4% of the roughly 9.4 km/s it takes to reach orbit, losses to gravity and drag included. It's free, which is why launch sites are put as close to the equator as is practical and why most launches head east.

The second is the exhaust. The $v_e$ in the rocket equation is the exhaust speed relative to the rocket. In the ground frame the gas moves at $v - v_e$. At liftoff the rocket is at rest, so the gas leaves at $-v_e$, straight back. But no chemical rocket has an exhaust as fast as 7.8 km/s, so by the time the rocket is near orbital speed $v - v_e$ is positive, and the exhaust is moving forward over the ground, following the rocket. When you meet the [sled figure](lesson:momentum-impulse) in the momentum lesson, this is why some of the pieces turn yellow late in the burn. The rocket is still pushing the gas backward, but only relative to itself, and that's the only velocity the thrust cares about.

```problem
id: earth-rotation
level: 2
cases:
  - {site: Kourou, lat: 5.2}
  - {site: Cape Canaveral, lat: 28.5}
  - {site: Starbase, lat: 26.0}
  - {site: Wallops Island, lat: 37.9}
  - {site: Baikonur, lat: 45.9}
derived:
  vrot: 7.2921e-5 * 6378137 * cosd(lat)
prompt: |
  What eastward speed does the launch pad at {{site}} (latitude ${{lat}}^\circ$ N) have because of the Earth's rotation? Use an equatorial radius of $6{,}378\,\text{km}$ and a rotation rate $\omega = 7.292\times10^{-5}\,\text{rad/s}$ (one turn per sidereal day).
answer: vrot
unit: m/s
hint: The pad moves on a circle of radius $R\cos\phi$.
solution: |
  The pad goes around a circle of radius $R\cos\phi$ once per sidereal day, so its speed is

  $$v = \omega R\cos\phi = 7.292\times10^{-5} \times 6.378\times10^{6} \times \cos({{lat}}^\circ) = {{vrot:4}}\,\text{m/s}$$

  At the equator it would be 465 m/s, so the nearer a site is to the equator, the more of an orbit's speed it starts with. A launch due east keeps all of it.
```

```problem
id: exhaust-ground-frame
level: 2
params:
  v: {range: [500, 2500], step: 100}
  ve: {range: [3000, 4000], step: 100}
derived:
  vg: v - ve
prompt: |
  A rocket is climbing vertically at ${{v}}\,\text{m/s}$ relative to the ground, and its exhaust leaves at ${{ve}}\,\text{m/s}$ relative to the rocket. Take upward as positive. What is the velocity of the exhaust relative to the ground?
answer: vg
unit: m/s
hint: $\mathbf{v}_{\text{gas/ground}} = \mathbf{v}_{\text{rocket/ground}} + \mathbf{v}_{\text{gas/rocket}}$, and the exhaust leaves *backward*.
solution: |
  In the rocket's frame the gas moves at $-{{ve}}\,\text{m/s}$, downward. To get its velocity over the ground, add the rocket's own velocity:

  $$v_{\text{gas}} = {{v}} + (-{{ve}}) = {{vg}}\,\text{m/s}$$

  The exhaust is still going down, but more slowly than ${{ve}}\,\text{m/s}$. If the rocket ever reached $v = v_e$, the exhaust would hang still in the ground frame, and beyond that speed it would follow the rocket up.
```

:::recap
- A vector has a magnitude and a direction. We work in components: $v_x = v\cos\gamma$ and $v_y = v\sin\gamma$, with $\gamma$ measured from the horizontal.
- Velocity and acceleration are derivatives of position. For constant $a$: $v = v_0 + at$, $x = x_0 + v_0 t + \tfrac12 at^2$, $v^2 = v_0^2 + 2a\,\Delta x$. A rocket's acceleration isn't constant, and integrating it gives the rocket equation plus a gravity loss.
- Projectile motion is two independent one-dimensional problems. $v_x$ never changes, and the apogee is where $v_y = 0$, at height $y_0 + v_{y0}^2/2g$.
- An orbit is a projectile going fast enough that the ground curves away as fast as it falls, which at Earth's surface means $\sqrt{gR}\approx 7.9\,\text{km/s}$.
- Velocity is relative: $\mathbf{v}_{A/B} = \mathbf{v}_A - \mathbf{v}_B$. The Earth's rotation gives a launch site $465\cos\phi$ m/s eastward for free, and the exhaust speed $v_e$ is measured relative to the rocket.
:::
