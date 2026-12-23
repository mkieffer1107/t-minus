---
id: rotational-dynamics
title: Torque, Inertia and Angular Momentum
summary: Newton's laws for things that turn, applied to what makes a rocket pitch, spin and tumble.
minutes: 95
prereqs:
  - momentum-impulse
  - circular-motion
  - gravitation
exercises:
  - work-energy
  - gravitation
objectives:
  - Compute torque as force times lever arm, and the torque a gimbaled engine exerts about the center of gravity
  - Apply $\tau = I\alpha$ about a fixed axis, using standard moments of inertia and the parallel-axis theorem
  - Use conservation of angular momentum for spinning bodies and for orbits and flybys
  - Compute rotational kinetic energy, and say when it is lost while the angular momentum is not
practice:
  - finish-the-mass-properties
  - creeping-nose
  - flip-the-booster
  - aim-for-mars
  - resize-the-despin
  - toppling-lander
  - spin-window
terms:
  - torque
  - moment-of-inertia
  - angular-momentum
  - parallel-axis-theorem
  - angular-acceleration
  - rotational-kinetic-energy
notes: "Hook: a gimbaled engine produces torque = thrust × sin(delta) × lever arm about the CG. Use the test
  rocket's numbers. Moment of inertia of a slender rod as a rocket model. Spin-up/despin (yo-yo despin as
  angular-momentum example)."
---

Here's the book's test rocket, the small single-engine vehicle we'll use later for problems in control and landing. It takes off and lands standing up, it's 8 meters tall, and in mid-flight it has a mass of about 1.6 metric tons. All of that rests on one engine at the bottom, so it's in the position of a broom balanced upright on a fingertip.

Say the engine is holding the vehicle up, its thrust just equal to the weight, and we tilt the engine by one degree and hold it there for one second. One degree is nothing; you'd hardly see it from the ground. Yet at the end of that second the whole rocket leans over by 2.6°, it's turning at 5° per second, and it's turning faster every moment. That's how touchy a rocket is to steer, and we'll get those numbers ourselves a little later, from one equation, $\tau = I\alpha$.

That equation is [[newtons-second-law|Newton's second law]], $F = ma$, rewritten for things that turn, and almost everything in this lesson is like it: a law you know from straight-line motion, with a twin for rotation. The twins don't all behave like the originals, though, and the one place they part company is why the first American satellite ended up tumbling.

## Torque

Push a door near its hinges and it hardly moves. Push just as hard at the handle and it swings open. So how well a force turns something depends on where it acts, and in which direction, as well as on how big it is.

Let's work out exactly how. Put the axis at the hinge, and let $\mathbf r$ be the arrow from the axis out to the point where the force is applied. Now split the force into two parts. The part along $\mathbf r$ pulls straight out from the hinge or pushes straight into it, and it can't turn anything; all it does is load the hinge. The part across $\mathbf r$ is the one that turns the door. If $\phi$ is the angle between $\mathbf r$ and $\mathbf F$, that part has size $F\sin\phi$, and the door has already told us that it turns more strongly the farther out it acts. Make the turning effect proportional to both and we have

$$\tau = r\,F\sin\phi$$

That's the [[torque]]. Written as a vector it's the cross product $\boldsymbol\tau = \mathbf r\times\mathbf F$, whose size is exactly this and whose direction lies along the axis. The unit is the newton-meter.

Now group the same product differently, as $F\,(r\sin\phi)$. The factor in parentheses is a distance, and it's one you can see on a drawing. Extend the force into a line, its line of action, and $r\sin\phi$ is how far that line misses the axis. That distance is the lever arm, $d_\perp$:

$$\boldsymbol{\tau} = \mathbf{r} \times \mathbf{F} \quad\text{with magnitude}\quad \tau = F\,d_\perp$$

I find the second form the more useful, because it lets you read a torque off a sketch: find the line the force acts along, see how far it passes from the axis, and multiply by the force.

Which axis, though? A rocket in flight has no hinge, and a free body pushed off-center turns about its [[center-of-mass|center of mass]], which rocket engineers call the center of gravity, or CG. So for a vehicle in flight, the torques we care about are torques about the CG.

Now the engine. Its thrust $F$ acts along the engine's own axis, through the gimbal, the pivot the engine swings on, which sits a distance $\ell$ behind the CG. With the engine pointing straight back, the line of thrust runs right through the CG. The lever arm is zero, so the torque is zero, and that's true however large the thrust is. Swing the engine through a gimbal angle $\delta$ and the line of action swings with it, so now it misses the CG.

:::think
By how much does it miss, and what torque does that make about the CG? A sketch is the way to do this one. Mark the pivot and the CG, a distance $\ell$ apart, and draw the thrust line through the pivot at an angle $\delta$ to the line that joins them.

```formula
lhs: \tau
answer: F * l * sin(delta)
vars: [F, l, delta]
symbols: {l: \ell}
catch:
  - answer: F * l * cos(delta)
    say: Try it with the engine pointing straight back. The torque should be zero there.
  - answer: F * l * tan(delta)
    say: The lever arm meets the thrust line at a right angle. Where does that put the right angle in your triangle?
  - answer: F * l * delta
    say: That's very nearly right when the angle is small, and we'll use it. What's the exact form?
```

---

Drop a perpendicular from the CG onto the thrust line. The pivot, the CG and the foot of that perpendicular make a right triangle. Its hypotenuse is $\ell$, its angle at the pivot is $\delta$, and the lever arm is the side opposite that angle, $\ell\sin\delta$. The torque is the thrust times that, $\tau = F\,\ell\,\sin\delta$.
:::

The figure has the triangle in it.

::figure[A gimbaled engine steers by moving its thrust line off the center of gravity.]{src="figures/gimbal-torque.svg" alt="A rocket with its engine swung sideways through an angle delta. The thrust line passes the center of gravity at a perpendicular distance l sin delta."}

:::key[Gimbal torque]
$$\tau = F\,\ell\,\sin\delta \;\approx\; F\,\ell\,\delta \quad (\delta \text{ in radians})$$
:::

Components give the same answer, and they also show what else the gimbal does. The part of the thrust along the body, $F\cos\delta$, still points through the CG, so it pushes the rocket forward and turns nothing. The part across the body, $F\sin\delta$, is a sideways shove on the tail, acting with the full lever arm $\ell$, and that's $F\ell\sin\delta$ again.

Engines gimbal by only a few degrees (the test rocket's limit is ±8°), and for angles that small the [[small-angle-approximation]] $\sin\delta \approx \delta$ is very good. Even at the full 8° it's off by less than half a percent, which is why the key equation carries the simpler form too.

:::think
With its engine exactly straight, the test rocket's full 30 kN of thrust makes no torque at all. But no engine is mounted perfectly. Suppose this one sits 1 cm off-center, so that its thrust line misses the CG by a centimeter. What torque does that make? Compare it with the torque from 1° of gimbal, with $\ell = 3.0\,\text{m}$.

---

A centimeter is a lever arm of 0.01 m, so

$$\tau = F\,d_\perp = 30{,}000 \times 0.01 = 300\,\text{N·m}$$

One degree of gimbal gives $30{,}000 \times 3.0 \times \sin 1^\circ = 1{,}570\,\text{N·m}$. The centimeter is worth about a fifth of that, so the badly mounted engine acts as if it were stuck at a gimbal angle of about 0.2°.

That's more than you'd guess from one centimeter on an 8-meter rocket, and no rocket is built perfectly. Thrust misalignment is one of the steady disturbances the flight control system has to cancel, and it does it by holding the engine at a small constant angle, called the trim angle.
:::

```problem
id: gimbal-torque
level: 1
quick: true
params:
  F: {range: [20, 900], step: 20}
  l: {range: [2, 20], step: 0.5}
  d: {range: [0.5, 6], step: 0.5}
derived:
  tau: F * l * sind(d)
  drad: rad(d)
  approx: F * l * drad
prompts:
  - |
    An engine making ${{F}}\,\text{kN}$ of thrust is gimbaled ${{d}}^\circ$ away from the vehicle's axis. The gimbal pivot is ${{l}}\,\text{m}$ behind the center of gravity. What torque does the engine exert about the CG?
  - |
    A rocket's gimbal pivot is ${{l}}\,\text{m}$ below its center of gravity. The engine is making ${{F}}\,\text{kN}$ of thrust and is swung ${{d}}^\circ$ off the vehicle's axis. Find the torque about the CG.
answer: tau
unit: kN·m
hints:
  - The thrust line misses the CG by $\ell\sin\delta$. Either set your calculator to degrees or convert the angle to radians.
solution: |
  The thrust's line of action misses the CG by the lever arm $\ell\sin\delta$, so the torque is the thrust times that:

  $$\tau = F\,\ell\,\sin\delta = {{F}} \times {{l}} \times \sin({{d}}^\circ) = {{tau:4}}\,\text{kN·m}$$

  As a check, put the angle in radians and use the small-angle form instead: $F\,\ell\,\delta = {{F}} \times {{l}} \times {{d}} \times \pi/180 = {{approx:4}}\,\text{kN·m}$, the same to well within 1%.
```

```problem
id: steering-with-thrust
type: self
level: 2
prompts:
  - |
    Someone objects: "The engine's thrust points straight through the center of gravity, so the main engine can't steer the rocket." In three or four sentences, explain how gimbaling gets around this, and name one side effect of doing it.
  - |
    In three or four sentences, explain why swinging an engine a few degrees turns a whole rocket, and what else the swing does to the vehicle besides turning it.
rubric:
  - With the engine straight, the thrust's line of action passes through the CG, so the lever arm and the torque are zero
  - Gimbaling by $\delta$ tilts the line of action so that it misses the CG by $\ell\sin\delta$, giving a torque $F\ell\sin\delta$ (equivalently, the sideways component $F\sin\delta$ acts at lever arm $\ell$)
  - As a side effect, the sideways component also pushes the whole vehicle sideways, and the thrust along the body drops slightly to $F\cos\delta$
  - (Bonus) Torque sets the angular *acceleration*, so the engine must be swung back the other way to stop the rotation it started
solution: |
  With the engine straight, the thrust's line of action passes through the CG, so the lever arm is zero and there's no torque, however large the thrust. Gimbaling the engine by an angle $\delta$ tilts that line so it misses the CG by $\ell\sin\delta$, and that gives a torque $\tau = F\ell\sin\delta$. Another way to see it: the engine now pushes sideways on the tail with a force $F\sin\delta$, a distance $\ell$ from the CG.

  There are side effects. That sideways force also pushes the whole vehicle sideways, and the thrust along the body falls to $F\cos\delta$ (a loss of under 1% at 8°).

  And a torque produces an angular *acceleration*, not a fixed tilt. To stop the rotation it started, the engine has to swing the other way, which is why steering needs a control system.
```

## Moment of inertia

Newton's second law, $F = ma$, tells you how hard you have to push to get a given acceleration, and the mass is what fights you. For turning we want the same kind of statement: how hard you have to twist to get a given [[angular-acceleration]]. That's $\alpha = d\omega/dt$, the rate at which the spin rate $\omega$ changes, in rad/s². The twist is the torque. What takes the place of the mass?

Let's find out on the smallest body there is: one small lump of mass $m$, held at a distance $r$ from a fixed axis (on a light rod, say), so that all it can do is go around a circle. Push it along the circle with a force $F_t$. On a circle its speed is $v = r\omega$, as in [the circular-motion lesson](lesson:circular-motion), so as $\omega$ grows the speed grows $r$ times as fast, and the lump's acceleration along the circle is $a_t = r\alpha$. Newton's second law along the circle is then

$$F_t = m\,a_t = m r\alpha$$

That's a force, and we want a torque. The force acts at distance $r$, square to the radius, so its lever arm is $r$ and $\tau = rF_t$. Multiply both sides by $r$:

$$\tau = rF_t = mr^2\alpha$$

So for one lump, the thing in the place of mass is $mr^2$: one $r$ because a lump farther out has to move faster for the same turn, and one for the lever arm. A real body is a great many lumps, all turning with the same $\alpha$, and their torques add, so for rotation about a fixed axis

$$\tau = I\alpha, \qquad I = \sum m_i r_i^2 = \int r^2\,dm$$

$I$ is the [[moment-of-inertia]], in kg·m², and it's the twin of the mass.

The square is the thing to notice. Mass far from the axis counts for far more than mass near it: a kilogram twice as far out counts four times as much. A kilogram in the nose of a rocket resists pitching far more than a kilogram at the CG, which barely counts at all. It also means $I$ isn't a property of the body alone, the way mass is. It depends on which axis you turn the body about.

For the common shapes the integrals have been done once and for all:

| Shape and axis | $I$ |
|---|:--:|
| Point mass at distance $r$ | $mr^2$ |
| Thin rod, length $L$, about its center | $\tfrac{1}{12}mL^2$ |
| Thin rod about one end | $\tfrac{1}{3}mL^2$ |
| Solid cylinder or disk, radius $R$, about its own axis | $\tfrac{1}{2}mR^2$ |
| Thin-walled tube or hoop about its own axis | $mR^2$ |
| Solid sphere about a diameter | $\tfrac{2}{5}mR^2$ |

## A rocket as a rod

Seen from the side, a rocket is long and thin, and if you forget the engine at one end and the payload at the other, it's a uniform slender rod. So the rod's line of the table is worth deriving.

Take a uniform rod of mass $m$ and length $L$, with the axis through its middle and square to it, as in the figure. Measure position along the rod by $x$, from $-L/2$ at one end to $L/2$ at the other, and cut it into thin slices. A slice of thickness $dx$ holds a fraction $dx/L$ of the rod, so its mass is $dm = (m/L)\,dx$. Every bit of it sits at distance $|x|$ from the axis, so it contributes $x^2\,dm$. Adding up the slices from one end to the other,

$$I = \int_{-L/2}^{L/2} x^2\,\frac{m}{L}\,dx$$

The $m/L$ is a constant and comes outside. The integral of $x^2$ is $x^3/3$, and between the two ends that's $\tfrac13\big[(L/2)^3 - (-L/2)^3\big] = \tfrac23(L/2)^3$, the two halves of the rod contributing equally. So

$$I = \frac{m}{L}\cdot\frac{2}{3}\left(\frac{L}{2}\right)^3 = \frac{m}{L}\cdot\frac{2}{3}\cdot\frac{L^3}{8} = \frac{1}{12}mL^2$$

What does the $\tfrac{1}{12}$ say? Write the answer as $m\,(L/\sqrt{12})^2$. The rod resists turning as if all its mass sat at a distance $L/\sqrt{12} \approx 0.29L$ from the middle, more than halfway out to the end. The ends count heavily and the middle hardly at all.

::figure[A rocket seen side-on as a slender rod pitching about its center of gravity. Each slice contributes its mass times the square of its distance $x$ from the axis. The second axis, a distance $d$ away, is for the next section.]{src="figures/rotational-dynamics-rod-inertia.svg" alt="A rocket drawn side-on as a long thin body of length L. The pitch axis passes through the center of gravity, perpendicular to the page. A thin slice of mass dm at distance x from the axis is highlighted. A second, parallel axis is marked a distance d from the center of gravity."}

Try it on the test rocket (1,600 kg, 8 m long): the rod formula gives $\tfrac{1}{12}\times1{,}600\times8^2 \approx 8{,}500\,\text{kg·m}^2$ in pitch, and its data sheet says 9,000, so a crude model gets within about 5%. Now turn the same rocket about its long axis. Every part of it is within 0.6 m of that axis, and as a cylinder of radius 0.6 m its $I$ is only a few hundred kg·m². So a rocket is easy to roll and hard to pitch, and no single number can describe how it resists turning. That's why the attitude part replaces $I$ by a 3×3 [inertia tensor](lesson:inertia-tensor).

## Moving the axis

Every row of the table is for one particular axis, and often it's not the one you need: a rocket in its transporter cradle is swung upright about a hinge nowhere near its middle. About a parallel axis a distance $d$ away, like the second axis in the figure, we'd expect $I$ to be larger, since on average the mass is now farther from the axis. How much larger?

Work in the plane square to the two axes. Measure each lump's position $\mathbf r_i$ from the center of mass, and let $\mathbf d$ be the arrow from the new axis to the center of mass. Then the lump's position measured from the new axis is $\mathbf r_i + \mathbf d$: first go from the new axis to the center of mass, then from there out to the lump. Its squared distance is $|\mathbf r_i + \mathbf d|^2 = r_i^2 + 2\,\mathbf d\cdot\mathbf r_i + d^2$, and summing over all the lumps,

$$I = \sum m_i\,|\mathbf{r}_i + \mathbf{d}|^2 = \sum m_i r_i^2 + 2\,\mathbf{d}\cdot\sum m_i\mathbf{r}_i + d^2\sum m_i$$

The $\mathbf d$ could come outside the middle sum because it's the same for every lump.

:::think
Look at the three sums one at a time, and remember where each $\mathbf r_i$ is measured from. What's left? Write it with the moment of inertia about the center of mass, $I_\text{cm}$, the total mass $m$ and the distance $d$.

```formula
lhs: I
answer: Icm + m * d^2
vars: [Icm, m, d]
symbols: {Icm: 'I_\text{cm}'}
catch:
  - answer: Icm
    say: One of the three sums is zero, but only one.
  - answer: Icm - m * d^2
    say: This says the body is easier to turn about the new axis. The mass is farther from it, on average.
  - answer: Icm + m * d
    say: Check the units of the second term.
```

---

The first is the moment of inertia about the center of mass, $I_\text{cm}$. The last is $d^2$ times the total mass, $md^2$. And the middle one is zero, by the very definition of the center of mass. In [the momentum lesson](lesson:momentum-impulse) that was the mass-weighted average position,

$$\mathbf r_\text{cm} = \frac{\sum m_i\mathbf r_i}{\sum m_i}$$

and we've measured every $\mathbf r_i$ from the center of mass, so in these coordinates $\mathbf r_\text{cm} = 0$, and the sum on top must be zero too. That leaves

$$I = I_\text{cm} + m d^2$$
:::

That's the [[parallel-axis-theorem]]. We can check it on the rod. About one end the axis is $d = L/2$ from the middle, so

$$I = \tfrac{1}{12}mL^2 + m\left(\tfrac{L}{2}\right)^2 = \tfrac{1}{12}mL^2 + \tfrac{3}{12}mL^2 = \tfrac{1}{3}mL^2$$

which is the table's entry for a rod about one end. And since $md^2$ can't be negative, the theorem says something general as well: of all the parallel axes, the one through the center of mass is the easiest one to turn about.

:::example[Pitching the test rocket]
The test rocket is climbing with 20 kN of thrust when its engine gimbals to 3° and stays there. The pivot is 3.0 m below the CG and the pitch moment of inertia is 9,000 kg·m². Starting from no rotation, how long does the vehicle take to pitch over by 5°, and how fast is it turning at that moment?

---

We're given a force and asked about an angle and a time, so the chain is torque, then angular acceleration, then angle. The torque comes from the gimbal:

$$\tau = F\,\ell\,\sin\delta = 20{,}000 \times 3.0 \times \sin 3^\circ = 3{,}140\,\text{N·m}$$

Dividing by the moment of inertia gives the angular acceleration:

$$\alpha = \frac{\tau}{I} = \frac{3{,}140}{9{,}000} = 0.349\,\text{rad/s}^2 \quad (20^\circ/\text{s}^2)$$

The engine is held still, so the torque and $\alpha$ stay constant, and constant angular acceleration from rest works just like constant acceleration in a straight line. There, starting from rest, $x = \tfrac12 at^2$ ([kinematics](lesson:vectors-kinematics)). Here, with the angle in place of $x$ and $\alpha$ in place of $a$, it's $\theta = \tfrac12\alpha t^2$. The angle has to be in radians to match $\alpha$, so $\theta = 5^\circ = 0.0873\,\text{rad}$, and solving for $t$,

$$t = \sqrt{\frac{2\theta}{\alpha}} = \sqrt{\frac{2 \times 0.0873}{0.349}} = 0.71\,\text{s}$$

The rate at that moment is $\omega = \alpha t$, the twin of $v = at$: $\omega = 0.349 \times 0.71 = 0.25\,\text{rad/s}$, about $14^\circ$ per second.

That last number is the one to look at. The rocket has reached 5°, but it's turning at 14°/s, and putting the engine back to center won't stop it. Zero torque means zero angular acceleration, which means a *constant* rate of rotation, just as a body with no force on it keeps moving. To end at 5° and stay there, the engine has to swing the other way when the rocket is halfway there, at 2.5°, and push back for as long as it pushed. Doing that correctly, many times a second, is the job of [thrust vector control](lesson:tvc-control).
:::

The opening's numbers come from the same three steps. The engine carries the weight, $1{,}600 \times 9.81 \approx 15{,}700\,\text{N}$, tilted 1°: $\tau \approx 820\,\text{N·m}$ and $\alpha = 820/9{,}000 = 0.091\,\text{rad/s}^2$, or 5.2°/s². After one second the rocket turns at 5.2°/s and has leaned $\tfrac12 \times 5.2 \times 1^2 = 2.6^\circ$.

```problem
id: hinge-inertia
level: 1
params:
  m: {range: [10, 60], step: 5}
  L: {range: [30, 70], step: 5}
  d: {range: [5, 15], step: 1}
derived:
  mkg: m * 1000
  Icm: mkg * L^2 / 12
  shift: mkg * d^2
  I: Icm + shift
prompts:
  - |
    An empty rocket of mass ${{m}}\,\text{t}$ and length ${{L}}\,\text{m}$ lies on its side in its transporter cradle. Treat it as a uniform rod. The cradle pivots about a hinge ${{d}}\,\text{m}$ from the rocket's center. What is the rocket's moment of inertia about the hinge?
  - |
    A ${{m}}\,\text{t}$ rocket stage, ${{L}}\,\text{m}$ long, is modeled as a uniform rod. Find its moment of inertia about a pivot ${{d}}\,\text{m}$ from its center.
answer: I
unit: kg·m²
hints:
  - Start from the rod's moment of inertia about its own center, $\tfrac{1}{12}mL^2$, with the mass in kilograms.
  - Then move the axis with the parallel-axis theorem.
solution: |
  About its own center a uniform rod has

  $$I_\text{cm} = \tfrac{1}{12}mL^2 = \tfrac{1}{12} \times {{mkg}} \times {{L}}^2 = {{Icm:e3}}\,\text{kg·m}^2$$

  The pivot is ${{d}}\,\text{m}$ from the center of mass, so the parallel-axis theorem adds

  $$m d^2 = {{mkg}} \times {{d}}^2 = {{shift:e3}}\,\text{kg·m}^2$$

  and the total about the pivot is

  $$I = I_\text{cm} + m d^2 = {{I:e3}}\,\text{kg·m}^2$$
```

```problem
id: pitch-time
level: 2
params:
  F: {range: [12, 30], step: 2}
  d: {range: [1, 6], step: 0.5}
  th: {range: [2, 10], step: 1}
derived:
  FN: F * 1000
  tau: FN * 3 * sind(d)
  alpha: tau / 9000
  alphadeg: deg(alpha)
  thrad: rad(th)
  t: sqrt(2 * thrad / alpha)
  wdeg: deg(alpha * t)
prompt: |
  The test rocket has a pitch moment of inertia of $9{,}000\,\text{kg·m}^2$, and its gimbal pivot is $3.0\,\text{m}$ below the CG. It's flying straight with ${{F}}\,\text{kN}$ of thrust when the engine is suddenly gimbaled to ${{d}}^\circ$ and held there. Starting with no rotation, how long does the vehicle take to pitch over by ${{th}}^\circ$?
answer: t
unit: s
hints:
  - Find the torque, then the angular acceleration from $\tau = I\alpha$.
  - With constant $\alpha$ from rest, $\theta = \tfrac12\alpha t^2$, with $\theta$ in radians.
solution: |
  First the torque, from the thrust and the lever arm $\ell\sin\delta$:

  $$\tau = F\,\ell\,\sin\delta = {{FN}} \times 3.0 \times \sin({{d}}^\circ) = {{tau:5}}\,\text{N·m}$$

  Dividing by the moment of inertia gives the angular acceleration:

  $$\alpha = \frac{\tau}{I} = \frac{ {{tau:5}} }{9{,}000} = {{alpha:4}}\,\text{rad/s}^2 \quad ({{alphadeg:3}}^\circ/\text{s}^2)$$

  The torque is constant, so starting from rest the angle grows as $\theta = \tfrac12\alpha t^2$. Put the angle in radians, $\theta = {{th}}^\circ = {{thrad:4}}\,\text{rad}$, and solve for $t$:

  $$t = \sqrt{\frac{2\theta}{\alpha}} = \sqrt{\frac{2 \times {{thrad:4}}}{ {{alpha:4}} }} \approx {{t:3}}\,\text{s}$$

  At that moment the vehicle is still turning at ${{wdeg:3}}^\circ/\text{s}$, and it'll keep turning until the engine is swung the other way.
```

```problem
id: hinge-release
type: expression
level: 3
vars: {g: [1, 20], d: [0.5, 5], L: [2, 20]}
prompt: |
  A strongback, the frame that cradles a rocket on the pad, is modeled as a uniform rod of length $L$. It's hinged a distance $d$ from its center and held horizontal by a latch. If the latch releases, what is the strongback's angular acceleration at that instant?
lhs: \alpha
catch:
  - {answer: g / d, say: "That would be right for all the mass sitting at the center. The rod is spread out."}
  - {answer: 12 * g * d / L^2, say: "That's the moment of inertia about the rod's own center. What is it turning about?"}
answer: g*d/(L^2/12 + d^2)
answerTex: \frac{g\,d}{\tfrac{1}{12}L^2 + d^2}
hints:
  - Gravity acts at the center of mass, a horizontal distance $d$ from the hinge, and that gives the torque.
  - Use the parallel-axis theorem for the moment of inertia about the hinge, then $\alpha = \tau/I$. The mass should cancel.
solution: |
  The weight $mg$ acts at the center of mass, which is a horizontal distance $d$ from the hinge, so the torque about the hinge is $\tau = mgd$.

  The strongback turns about the hinge, so the parallel-axis theorem gives its moment of inertia, $I = \tfrac{1}{12}mL^2 + md^2$.

  Then the angular acceleration is

  $$\alpha = \frac{\tau}{I} = \frac{mgd}{\tfrac{1}{12}mL^2 + md^2} = \frac{g\,d}{\tfrac{1}{12}L^2 + d^2}$$

  The mass canceled, just as it does in free fall. Two limits are worth trying. With the hinge at the center ($d = 0$) the strongback is balanced and $\alpha = 0$. With the hinge at one end ($d = L/2$) we get $\alpha = 3g/2L$, so the far tip starts off accelerating at $\alpha L = 1.5\,g$, faster than a dropped stone.
```

```problem
id: finish-the-mass-properties
level: 1
params:
  me: {range: [0.4, 1], step: 0.1}
  mt: {range: [6, 12], step: 1}
  ml: {range: [4, 8], step: 0.5}
  L: {range: [8, 14], step: 1}
derived:
  M: me + mt + ml
  half: L / 2
  x: half * (ml - me) / M
  I0: 1000 * mt * L^2 / 12
  I1: 1000 * mt * x^2
  de: half + x
  dl: half - x
  Ie: 1000 * me * de^2
  Il: 1000 * ml * dl^2
  I: I0 + I1 + Ie + Il
  mek: me * 1000
  mtk: mt * 1000
  mlk: ml * 1000
prompt: |
  This one is half done, and you finish it.

  The autopilot people need the pitch moment of inertia of an upper stage about its center of gravity. You model it as three pieces: a full tank, ${{mtk}}\,\text{kg}$ and ${{L}}\,\text{m}$ long, which you treat as a uniform rod, with an engine of ${{mek}}\,\text{kg}$ at its bottom end and a payload of ${{mlk}}\,\text{kg}$ at its top end. The engine and the payload are small enough to count as points.

  **First,** the center of gravity. The payload is heavier than the engine, so it sits above the middle of the tank, and it comes out ${{x}}\,\text{m}$ above.

  **Second,** the tank. About its own middle it has $\tfrac{1}{12}({{mtk}})({{L}})^2 \approx {{I0:e3}}\,\text{kg·m}^2$. But the stage doesn't turn about the middle of the tank, so move the axis: that adds $({{mtk}})({{x}})^2 \approx {{I1:e3}}\,\text{kg·m}^2$.

  **Third,** the engine and the payload. How far is each of them from the center of gravity? Put them in and give the total.
answer: I
unit: kg·m²
hints:
  - The two ends are ${{half}}\,\text{m}$ from the middle of the tank, but the distances you want start at the center of gravity.
  - A point mass at a distance $r$ from the axis has $mr^2$.
solution: |
  The center of gravity is ${{x}}\,\text{m}$ above the middle of the tank, so the engine is farther from it than half a tank and the payload is closer:

  $$r_\text{engine} = {{half}} + {{x}} \approx {{de}}\,\text{m}, \qquad r_\text{payload} = {{half}} - {{x}} \approx {{dl}}\,\text{m}$$

  As points they have $mr^2$ each:

  $$({{mek}})({{de}})^2 \approx {{Ie:e3}}\,\text{kg·m}^2, \qquad ({{mlk}})({{dl}})^2 \approx {{Il:e3}}\,\text{kg·m}^2$$

  All four parts are now about the same axis, so they add:

  $$I \approx {{I0:e3}} + {{I1:e3}} + {{Ie:e3}} + {{Il:e3}} \approx {{I:e2}}\,\text{kg·m}^2$$

  If the distances had been taken from the middle of the tank, the answer would have been too large. The axis through the center of gravity is the one with the smallest moment of inertia.
```

```problem
id: creeping-nose
level: 2
params:
  F: {range: [600, 1000], step: 50}
  l: {range: [8, 14], step: 1}
  I: {range: [2, 6], step: 0.5}
  m: {range: [60, 100], step: 5}
  t: {choice: [2, 2.5, 3, 4]}
  d0: {range: [0.15, 0.5], step: 0.05}
derived:
  w: round(deg(F * 1000 * l * sind(d0) / (I * 1e6)) * t, 2)
  wr: rad(w)
  al: wr / t
  tau: I * 1e6 * al
  taukN: tau / 1000
  arm: tau / (F * 1000)
  cm: 100 * arm
  d: asind(arm / l)
prompt: |
  An upper stage lit its engine in space, and for the first ${{t}}$ seconds the engine was held pointing exactly along the stage. The recorder shows the pitch rate climbing steadily the whole time, from zero to ${{w}}^\circ$ per second. It should have stayed at zero. There's no air up there to blame, so something in the stage is crooked, and it'll take weeks to find out what.

  | | |
  |:--|:--:|
  | Thrust | ${{F}}\,\text{kN}$ |
  | Mass | ${{m}}\,\text{t}$ |
  | Moment of inertia in pitch | ${{I}}\times10^6\,\text{kg·m}^2$ |
  | Gimbal pivot to center of gravity | ${{l}}\,\text{m}$ |

  Another one, built the same way, flies on Friday. What steady engine angle would have kept the nose still?
answer: d
unit: "°"
tolerance: 0.03
hints:
  - The recorder tells you an angular acceleration. What does it take to cause one that size?
  - The engine has to make an equal torque the other way.
solution: |
  A rate that climbs steadily means a constant angular acceleration, and that means a constant torque. So find out how big it is, and then ask what engine angle makes one of the same size.

  In radians, ${{w}}^\circ$ is ${{wr:4}}\,\text{rad}$, so

  $$\alpha = \frac{ {{wr:4}} }{ {{t}} } \approx {{al:4}}\,\text{rad/s}^2, \qquad \tau = I\alpha = ({{I}}\times10^6)({{al:4}}) \approx {{taukN:4}}\times10^3\,\text{N·m}$$

  To cancel it the engine has to swing the other way until $F\,\ell\,\sin\delta$ is the same:

  $$\sin\delta = \frac{\tau}{F\,\ell} = \frac{ {{taukN:4}} }{ {{F}}\times{{l}} } \qquad\Longrightarrow\qquad \delta \approx {{d:3}}^\circ$$

  You can also read the torque as a lever arm, $\tau/F$, which is ${{cm:2}}\,\text{cm}$. That's how far the thrust line misses the center of gravity, and it's what I'd send people to look for: an engine mounted a little off, or a payload that isn't where the drawing says. The mass of the stage doesn't come into it.
```

```problem
id: flip-the-booster
level: 2
params:
  m: {range: [40, 70], step: 5}
  L: {range: [36, 44], step: 2}
  a: {range: [14, 17], step: 1}
  T: {range: [20, 40], step: 5}
derived:
  I: m * 1000 * L^2 / 12
  th: T / 2
  al: pi / th^2
  tau: I * al
  F: tau / a / 1000
  once: F / 2
  w: deg(al * th)
prompt: |
  A booster has just let go of the upper stage, and to fly back it has to turn end for end, so that its engines point the way it's going. It has ${{T}}$ seconds to turn through $180^\circ$, and at the end it has to be still again, because the engines are about to light.

  Gas thrusters near the top do the turning. They push sideways on the booster, one way or the other, ${{a}}\,\text{m}$ from its center of gravity, and they're either on or off. The booster has a mass of ${{m}}\,\text{t}$ and is ${{L}}\,\text{m}$ long, and you can treat it as the same all along its length. How much thrust do they need, at least?
answer: F
unit: kN
hints:
  - A torque that's taken away leaves the booster turning. So how much of the time can be spent speeding up?
  - It speeds up through the first $90^\circ$ and slows down through the second.
solution: |
  The catch is that it has to stop. Turning off the thrusters only leaves it turning at a constant rate, so it takes as long to slow down as it did to speed up. The least thrust that will do is one that's on the whole time: ${{th}}\,\text{s}$ one way, through the first $90^\circ$, and ${{th}}\,\text{s}$ the other way, through the second.

  Starting from rest, $\theta = \tfrac12\alpha t^2$, and $90^\circ$ is $\pi/2$:

  $$\alpha = \frac{2\theta}{t^2} = \frac{\pi}{ {{th}}^2 } \approx {{al:4}}\,\text{rad/s}^2$$

  As a uniform rod the booster has $I = \tfrac{1}{12}mL^2 = \tfrac{1}{12}({{m}}\times10^3)({{L}})^2 \approx {{I:e3}}\,\text{kg·m}^2$. So the torque is $I\alpha \approx {{tau:e3}}\,\text{N·m}$, and at ${{a}}\,\text{m}$ from the center of gravity that takes

  $$F = \frac{ {{tau:e3}} }{ {{a}} }\,\text{N} \approx {{F:3}}\,\text{kN}$$

  Forget about stopping and you'd ask for half as much, ${{once:3}}\,\text{kN}$, and the booster would go past $180^\circ$ at its fastest. Halfway through this one it's turning at ${{w:2}}^\circ$ per second.
```

## Angular momentum

In straight-line motion the second law has a second form: force is the rate of change of momentum, $F = dp/dt$ with $p = mv$, and when no force acts, the momentum stays the same. Rotation has the same pair. For a body turning about a fixed axis, the twin of momentum is the [[angular-momentum]] (a new use of $L$: we're finished with the rod's length)

$$L = I\omega$$

and the twin of $F = dp/dt$ is $\tau = dL/dt$: torque is the rate of change of angular momentum. For a single particle the angular momentum is $\mathbf{L} = \mathbf{r}\times\mathbf{p}$, with magnitude $L = m\,r\,v_\perp$, where $v_\perp$ is the part of its velocity square to $\mathbf{r}$.

So when no outside torque acts, $L$ can't change. That's the conservation of angular momentum, and spacecraft engineering uses it in several ways.

The first is a change of shape. When a spinning spacecraft pushes out booms, its mass moves farther from the axis and $I$ goes up, and since $I\omega$ has to stay the same, $\omega$ comes down by the same factor. Double $I$ and the spin halves. A figure skater who spreads her arms slows down for the same reason.

The second is a way to get rid of spin altogether, and it makes a good puzzle, so try it before you open the answer.

:::think
A probe and its spent upper stage, 1.4 metric tons together, are spinning at 36 rpm to keep them stable. The spin has to go before the solar arrays unfold, and the mission would rather not spend propellant on it. The whole despin system is 3 kg of weights on two cables. How can 3 kg stop 1.4 metric tons from spinning?

---

Through the factor $r^2$ in $I = mr^2$.

The weights start out wrapped around the spacecraft's rim, where they count for very little. When they're released they move outward and unwind 12 m of cable. Out there, 3 kg has a moment of inertia of $3 \times 12^2 = 432\,\text{kg·m}^2$, comparable to that of the whole compact spacecraft about its spin axis. As the cables pay out, the angular momentum flows out along them into the weights, and the spacecraft slows. Then the cables are let go, and the spin leaves with the weights.

This is a yo-yo despin. NASA's Dawn probe did it this way in 2007, with weights and cables of about this size, starting from a somewhat faster spin of a little under 50 rpm.
:::

The figure follows it frame by frame. When the cables are fully unwound the hub has stopped, and releasing them sends the spin away with the weights.

::figure[A yo-yo despin, seen along the spin axis. As the cables unwind, angular momentum moves out into the weights; when they are fully out the spacecraft has stopped, and releasing the cables takes the spin away for good.]{src="figures/rotational-dynamics-yoyo-despin.svg" alt="Four frames of a spinning spacecraft seen end-on. First, two small weights are wrapped on its rim and it spins at 36 rpm. Second, the cables unwind and the spin slows. Third, the cables of length l stretch out tangent to the hub, the weights move sideways, and the spacecraft has stopped. Fourth, the cables are let go and the weights fly off."}

How long do the cables have to be? You'd think it depends on how fast the spacecraft is spinning, so let's find out. Call its spin inertia $I$ and its radius $R$, let the weights have a total mass $m$, and let each cable have a length $\ell$. With the weights still on the rim, the whole assembly has a moment of inertia $J = I + mR^2$ and spins at $\omega_0$. Nothing outside acts on it and nothing rubs, so both the angular momentum $J\omega_0$ and the kinetic energy $\tfrac12 J\omega_0^2$ are conserved. (That's $\tfrac12 mv^2$ added up over a turning body. We'll come to it properly in the next section.)

Now jump to the instant the spacecraft stops, the third frame. Each cable leaves the rim tangentially, at a point on the rim that's now at rest, so each weight swings about that point with its velocity $v$ square to the cable, that is, along the radius. The weight's position from the center is $R$ along the radius plus the cable length $\ell$ along the tangent, and only $\ell$ is a lever arm for a velocity along the radius. The hub isn't moving, so the weights hold all the angular momentum and all the energy:

$$J\omega_0 = m\,\ell\,v \qquad\qquad \tfrac12 J\omega_0^2 = \tfrac12 m v^2$$

:::think
That's two equations, and the two things we don't know in them are $v$ and $\ell$. Get rid of $v$. What cable length stops the spacecraft, in terms of $I$, $m$ and $R$?

```formula
lhs: \ell
answer: sqrt(I / m + R^2)
vars: [I, m, R]
catch:
  - answer: sqrt(I / m)
    say: The weights were turning too, back when they sat on the rim. Look at what J is made of.
  - answer: I / m + R^2
    say: That's the square of it.
```

---

The first equation gives $v = J\omega_0/(m\ell)$. Put that into the second:

$$\tfrac12 J\omega_0^2 = \tfrac12 m\left(\frac{J\omega_0}{m\ell}\right)^2 = \frac{J^2\omega_0^2}{2m\ell^2}$$

Cancel $\tfrac12\omega_0^2$ and one factor of $J$ from both sides, which leaves $1 = J/(m\ell^2)$, so

$$\ell^2 = \frac{J}{m} = \frac{I}{m} + R^2 \qquad\Longrightarrow\qquad \ell = \sqrt{\frac{I}{m} + R^2}$$
:::

The starting spin rate isn't in it. The same cables stop the spacecraft whether it was spinning quickly or slowly, which I wouldn't have guessed. With 3 kg of weights, a radius of about 1 m and 12 m of cable, $I = m(\ell^2 - R^2) \approx 3\times(144 - 1) \approx 430\,\text{kg·m}^2$, the size we found in the puzzle.

The third is the orbit. Gravity pulls a satellite straight toward the center of its planet, along $\mathbf r$. A force along $\mathbf r$ has no lever arm about that center, so it exerts no torque, and $m\,r\,v_\perp$ stays the same all the way around. Where $r$ is small, $v_\perp$ has to be large, and where $r$ is large it has to be small, so the satellite moves fast close to the planet and slowly far from it. That's [[keplers-second-law|Kepler's second law]], and it's the starting point of [the two-body problem](lesson:two-body-problem).

```problem
id: spin-after-deploy
level: 1
quick: true
params:
  I1: {range: [200, 800], step: 50}
  n1: {range: [20, 60], step: 5}
  k: {range: [1.5, 4], step: 0.5}
derived:
  I2: I1 * k
  n2: n1 * I1 / I2
prompts:
  - |
    A spin-stabilized probe with a moment of inertia of ${{I1}}\,\text{kg·m}^2$ about its spin axis is turning at ${{n1}}\,\text{rpm}$. It deploys two instrument booms, which raises its moment of inertia to ${{I2}}\,\text{kg·m}^2$. No external torque acts. What's its new spin rate?
  - |
    A satellite spinning at ${{n1}}\,\text{rpm}$ unfolds its solar arrays, and its moment of inertia about the spin axis rises from ${{I1}}\,\text{kg·m}^2$ to ${{I2}}\,\text{kg·m}^2$. With no external torque, how fast does it spin afterward?
answer: n2
unit: rpm
hints:
  - The angular momentum $I\omega$ is the same before and after. You only need a ratio, so the spin rate can stay in rpm.
solution: |
  With no external torque, $L = I\omega$ doesn't change, so the spin rate falls by the same factor the moment of inertia rises:

  $$I_1\omega_1 = I_2\omega_2 \qquad\Longrightarrow\qquad \omega_2 = \omega_1\,\frac{I_1}{I_2} = {{n1}} \times \frac{ {{I1}} }{ {{I2}} } = {{n2:3}}\,\text{rpm}$$
```

```problem
id: apogee-speed
level: 2
params:
  hp: {range: [200, 600], step: 50}
  ha: {choice: [2000, 5000, 10000, 20200, 35786]}
derived:
  rp: 6371 + hp
  ra: 6371 + ha
  a: (rp + ra) / 2
  vp: sqrt(3.986e14 * (2 / (rp * 1000) - 1 / (a * 1000))) / 1000
  vpr: round(vp, 3)
  va: vpr * rp / ra
prompt: |
  A satellite on an elliptical orbit passes its lowest point, ${{hp}}\,\text{km}$ above the Earth, moving at ${{vpr:.3f}}\,\text{km/s}$. Its highest point is ${{ha}}\,\text{km}$ above the Earth. Gravity is the only force acting. Use conservation of angular momentum to find its speed at the highest point. (The Earth's radius is $6{,}371\,\text{km}$.)
answer: va
unit: km/s
hints:
  - Gravity points at the Earth's center, so it exerts no torque about that center, and $m\,r\,v_\perp$ is conserved.
  - At the lowest and highest points the velocity is perpendicular to the radius. Measure both radii from the Earth's center.
solution: |
  Gravity acts along the line to the Earth's center, so it has no torque about that point and $L = m\,r\,v_\perp$ stays the same. At the lowest and highest points the velocity is square to the radius, so there $v_\perp$ is the whole speed and $L = mrv$.

  The radii have to be measured from the center, not the surface:

  $$r_\text{low} = 6{,}371 + {{hp}} = {{rp}}\,\text{km} \qquad r_\text{high} = 6{,}371 + {{ha}} = {{ra}}\,\text{km}$$

  $$r_\text{low}\,v_\text{low} = r_\text{high}\,v_\text{high} \qquad\Longrightarrow\qquad v_\text{high} = {{vpr:.3f}} \times \frac{ {{rp}} }{ {{ra}} } = {{va:3}}\,\text{km/s}$$

  The satellite is slowest where it's farthest out. And notice that we needed nothing about the shape of the orbit beyond the two radii.
```

```problem
id: aim-for-mars
level: 3
params:
  v: {range: [2.6, 3.6], step: 0.1}
  hp: {choice: [50, 60, 75, 90, 150, 170, 200, 240]}
derived:
  mu: 42830
  k: mu / v^2
  r0: 3390 + hp
  b: round(sqrt(r0^2 + 2 * k * r0))
  hyp: sqrt(k^2 + b^2)
  r: hyp - k
  h: r - 3390
  over: h - 120
  vp: b * v / r
prompt: |
  A spacecraft is coasting toward Mars. It's still so far out that the planet's pull hardly matters, and it's moving at ${{v}}\,\text{km/s}$ relative to Mars. If Mars had no gravity the spacecraft would go by on a straight line and miss the planet's center by ${{b}}\,\text{km}$. Mars does have gravity, of course, and will pull it in closer than that.

  The flight rule says that if it's going to pass within $120\,\text{km}$ of the ground, where the air starts to be a danger to it, you fire the thrusters today. How far above that $120\,\text{km}$ line will it pass? Make it negative if it will go below. ($\mu = 4.283\times10^{13}\,\text{m}^3/\text{s}^2$, $R = 3{,}390\,\text{km}$.)
answer: over
unit: km
abs: 8
hints:
  - Mars pulls along the line to its center. So which two quantities keep their value all the way in?
  - "At the closest point the velocity is square to the radius. Far out, the lever arm of the velocity about the center of Mars is the ${{b}}\\,\\text{km}$."
  - The energy per kilogram, $v^2/2 - \mu/r$, is in [gravitation](lesson:gravitation). You'll end up with a quadratic for the closest distance.
solution: |
  We know about the flight far out and want to know about it at the closest point, and only gravity acts in between. Gravity has no torque about the center of Mars, so the angular momentum keeps its value, and so does the energy. That's two equations for the two things we don't know, the closest distance $r$ and the speed there, $v_r$.

  Far out, the line of flight misses the center by $b = {{b}}\,\text{km}$, so the angular momentum per kilogram is $b\,v$. At the closest point the velocity is square to the radius, so it's $r\,v_r$. And far out the energy per kilogram is all kinetic:

  $$b\,v = r\,v_r \qquad\qquad \frac{v^2}{2} = \frac{v_r^2}{2} - \frac{\mu}{r}$$

  Put $v_r = b v/r$ into the second, then multiply by $2r^2/v^2$ and collect everything on one side:

  $$r^2 + 2\,\frac{\mu}{v^2}\,r - b^2 = 0$$

  With kilometers and seconds, $\mu/v^2 = 42{,}830/{{v}}^2 \approx {{k:5}}\,\text{km}$, and the positive root is

  $$r = \sqrt{ {{k:5}}^2 + {{b}}^2 } - {{k:5}} \approx {{r:.0f}}\,\text{km}$$

  That's from the center. Take off $3{,}390$ and it will pass about ${{h:.0f}}\,\text{km}$ above the ground, which is ${{over:.0f}}\,\text{km}$ from the line, below it if that's negative. In 1999 the Mars Climate Orbiter came in at about $57\,\text{km}$, because one team's software had been reporting impulse in pound-seconds and the other's was reading newton-seconds, and it was never heard from again.
```

```problem
id: resize-the-despin
type: self
level: 2
prompt: |
  You're looking after the yo-yo despin on a probe like the one above: $I = 430\,\text{kg·m}^2$, a radius of $1\,\text{m}$, and $3\,\text{kg}$ of weights on $12\,\text{m}$ cables, meant to stop it from 36 rpm.

  Two things have changed. Extra batteries have added $70\,\text{kg·m}^2$ to its spin inertia, and a bigger spin motor will now bring it to 50 rpm. A colleague has written: "It'll be spinning 50/36 times as fast, so I've ordered cables 50/36 times as long. The batteries are a small change. We can ignore them."

  Write back before the order goes out. Say which of the two changes matters and why, give the length you'd order, and say what the probe would do if it flew with the old $12\,\text{m}$ cables.
rubric:
  - The spin rate doesn't matter, because it cancels when angular momentum and energy are both conserved
  - The batteries do matter, and with 500 kg·m² the cables should be about 13 m (12.9 to 13.0)
  - The colleague's cables would be about 16.7 m, much too long, and would leave the probe turning backward
  - With the old cables the weights carry off too little, so the probe is left turning slowly the way it was before
solution: |
  Please stop the order. It's the batteries that matter here, and the spin rate doesn't. The length that stops the probe is $\ell = \sqrt{I/m + R^2}$, and the starting rate isn't in it. A faster probe has more spin to get rid of, but its weights also fly out faster and carry off more, in the same proportion.

  The spin inertia is in it. With the batteries it's $430 + 70 = 500\,\text{kg·m}^2$, so

  $$\ell = \sqrt{\frac{500}{3} + 1^2} \approx 12.9\,\text{m}$$

  I'd order that, about a meter more than we had. The cables in your order would be $16.7\,\text{m}$. That's far too long, so the hub would come to a stop before they'd run out, and the weights would then start it turning backward.

  If we flew the old $12\,\text{m}$ cables, they'd run out a little too soon, while the hub still had some spin left, and the probe would go on turning slowly in the same direction. (If you do the two balances again without assuming that the hub has stopped, you get about 4 rpm left out of 50.) If we'd rather keep the cables, slightly heavier weights would do the job too.
```

## Energy of rotation

A spinning body has kinetic energy even when it isn't going anywhere, because every piece of it is moving. To find how much, add up $\tfrac12 mv^2$ over the pieces. Each moves at $v = r\omega$, so each contributes $\tfrac12 m r^2\omega^2$, and $\omega$ is the same for all of them, so it comes outside the sum and the same $\sum mr^2$ turns up again:

$$K_\text{rot} = \sum \tfrac12 m_i r_i^2\omega^2 = \tfrac12\Big(\sum m_i r_i^2\Big)\omega^2 = \tfrac12 I\omega^2$$

That's the [[rotational-kinetic-energy]]. A body that's also moving as a whole, like a stage tumbling as it falls away, has both kinds, $\tfrac12 mv_\text{cm}^2 + \tfrac12 I\omega^2$.

That fills in the last line of the correspondence between the two kinds of motion:

| Straight-line motion | Rotation about a fixed axis |
|---|---|
| position $x$, velocity $v$, acceleration $a$ | angle $\theta$, angular velocity $\omega$, angular acceleration $\alpha$ |
| mass $m$ | moment of inertia $I$ |
| force $F = ma$ | torque $\tau = I\alpha$ |
| momentum $p = mv$, with $F = dp/dt$ | angular momentum $L = I\omega$, with $\tau = dL/dt$ |
| kinetic energy $\tfrac12 mv^2$ | kinetic energy $\tfrac12 I\omega^2$ |

The correspondence breaks in one place. A body's mass is fixed, but its moment of inertia isn't, because the body can change shape.

:::think
A spinning spacecraft pushes out its booms. No torque acts on it, so $L$ stays what it was, and $I$ goes up. Write the kinetic energy with $L$ and $I$ only. Which way does it go? And what has become of the difference?

```formula
lhs: K_\text{rot}
answer: L^2 / (2 * I)
vars: [L, I]
catch:
  - answer: L^2 / I
    say: Where's the ½ of the kinetic energy?
  - answer: I * L^2 / 2
    say: You put L in the place of the spin rate. L is I times the spin rate.
```

---

Since $L = I\omega$, we can write $\omega = L/I$ and put it into the energy:

$$K_\text{rot} = \tfrac12 I\left(\frac{L}{I}\right)^2 = \frac{L^2}{2I}$$

Now hold $L$ fixed, as it is when no torque acts, and make $I$ bigger. The kinetic energy goes *down*. So when a spinning spacecraft deploys its booms, its angular momentum is conserved but its kinetic energy isn't, and the difference ends up as heat in the hinges and dampers that let the booms out.
:::

```problem
id: toppling-lander
level: 3
cases:
  - {body: the Moon, g: 1.62}
  - {body: Mars, g: 3.71}
params:
  m: {range: [800, 2000], step: 100}
  h: {range: [1.6, 2.6], step: 0.2}
  b: {range: [1.4, 2.2], step: 0.2}
  rg: {choice: [0.9, 1, 1.1, 1.2]}
  f: {choice: [0.6, 0.7, 0.8, 1.2, 1.35, 1.5]}
derived:
  I0: round(m * rg^2, -2)
  s2: h^2 + b^2
  s: sqrt(s2)
  d: s - h
  shift: m * s2
  I: I0 + shift
  vm: sqrt(2 * I * g * d / m) / h
  w: round(f * vm, 1)
  left: vm - w
  gap: abs(left)
require: gap > 0.2
prompt: |
  A lander is about to touch down, and it's still drifting sideways. One foot catches on a rock and stops dead, and the rest of the lander keeps going and starts to turn over that foot. Landers have ended up on their sides this way. We'll find out how much drift one can stand.

  Take the lander as rigid and upright, with its engine off, and count only the sideways motion.
steps:
  - ask: |
      The lander has a mass $m$ and its center of gravity is a height $h$ above the ground. About the foot that catches, its moment of inertia is $I$. It was drifting at a speed $v$. How fast is it turning just after the foot has caught?
    lhs: \omega
    answer: m * v * h / I
    vars: [m, v, h, I]
    catch:
      - {answer: v * sqrt(m / I), say: "That keeps the kinetic energy the same, and a foot slamming into a rock doesn't. What can't the force at the foot change?"}
      - {answer: v / h, say: "That's for a lander whose whole mass is straight above the foot. Look for something that stays the same through the catch."}
      - {answer: m * v / I, say: "Check the units. The momentum needs its lever arm."}
    hints:
      - The rock pushes on the foot with a force nobody knows. About which point does that force have no torque?
    solution: |
      The rock's force acts at the foot, so it has no torque about the foot, and the catch is over too quickly for the weight to do much. So the angular momentum about the foot is the same before and after. Before, it's $m\,v$ times the lever arm, and the line the center of gravity moves along passes a height $h$ above the foot. After, it's $I\omega$:

      $$m v h = I\omega \qquad\Longrightarrow\qquad \omega = \frac{m v h}{I}$$
  - ask: |
      It falls over if its center of gravity gets past the point straight above the foot. To get there, the center of gravity has to rise by some height $d$. What's the fastest drift that doesn't tip it over?
    lhs: v
    answer: sqrt(2 * I * g * d / m) / h
    vars: [I, g, d, m, h]
    catch:
      - {answer: sqrt(2 * g * d), say: "That uses all the kinetic energy it had before the catch. How much is left just after?"}
      - {answer: sqrt(2 * m * g * d / I), say: "That's the fastest it may be turning. Now go back to the drift."}
    hints:
      - From here on nothing is lost, so the kinetic energy of the rotation turns into height.
    solution: |
      After the catch it turns about the foot with kinetic energy $\tfrac12 I\omega^2$, and to reach the top that has to pay for a rise $d$. In the limiting case it only just gets there:

      $$\tfrac12 I\omega^2 = m g d$$

      Put in $\omega = m v h/I$, so that the left side is $m^2v^2h^2/2I$, and solve for the speed:

      $$v = \frac1h\sqrt{\frac{2 I g d}{m}}$$
  - ask: |
      Now the lander is ${{m}}\,\text{kg}$ and is going to {{body}}, where $g = {{g}}\,\text{m/s}^2$. Its center of gravity is ${{h}}\,\text{m}$ above the ground, and each foot is ${{b}}\,\text{m}$ out to the side of it. About its center of gravity its moment of inertia is ${{I0}}\,\text{kg·m}^2$.

      The guidance people promise that the drift at touchdown will never be more than ${{w}}\,\text{m/s}$. How much margin does that leave? Make it negative if the lander could tip over.
    answer: left
    unit: m/s
    abs: 0.05
    hints:
      - The formula wants the moment of inertia about the foot, and you've been given it about the center of gravity. How far apart are the two?
      - At the top of the swing the center of gravity is straight above the foot, at the full distance between them.
    solution: |
      The formula needs $I$ about the foot and the rise $d$, and both come from the distance between the foot and the center of gravity:

      $$\sqrt{ {{h}}^2 + {{b}}^2 } \approx {{s}}\,\text{m}, \qquad d = {{s}} - {{h}} \approx {{d:4}}\,\text{m}$$

      The parallel-axis theorem moves the axis to the foot:

      $$I = {{I0}} + ({{m}})({{h}}^2 + {{b}}^2) = {{I:5}}\,\text{kg·m}^2$$

      and then

      $$v = \frac{1}{ {{h}} }\sqrt{\frac{2({{I:5}})({{g}})({{d:4}})}{ {{m}} }} \approx {{vm:3}}\,\text{m/s}$$

      Against ${{w}}\,\text{m/s}$ that leaves ${{left:.2f}}\,\text{m/s}$. If it's negative, set the feet wider or bring the center of gravity down. The speed goes as $\sqrt g$, so the same lander on the Earth could stand a good deal more, and a drift test done here would flatter it.
```

```problem
id: spin-window
level: 3
params:
  I1: {range: [200, 600], step: 50}
  k: {choice: [1.5, 2, 2.5, 3]}
  n: {range: [8, 16], step: 1}
  f: {choice: [0.75, 0.82, 0.88, 1.12, 1.2, 1.3]}
derived:
  I2: I1 * k
  lo: n * I2 / I1
  E: round(0.5 * I1 * (f * lo * 2 * pi / 60)^2 * (1 - 1 / k), -1)
  share: 1 - I1 / I2
  w: sqrt(2 * E / (I1 * share))
  hi: w * 60 / (2 * pi)
  wide: hi - lo
  gap: abs(wide)
require: gap > 1.2
prompt: |
  A probe gets spun up before it's let go, and a little later it swings out its booms, which raises its moment of inertia about the spin axis from ${{I1}}$ to ${{I2}}\,\text{kg·m}^2$.

  With the booms out it must still be turning at ${{n}}\,\text{rpm}$ or more, or it won't hold its direction. And as the booms swing out, the dampers in their hinges get hot. They can take ${{E}}\,\text{J}$ altogether, and nothing else will soak up the energy the spin loses.

  The launch crew ask you for the range of spin rates to aim for before the booms go out. How wide is it? Make it negative if no rate will do.
answer: wide
unit: rpm
abs: 0.3
hints:
  - One requirement sets the slowest rate you can start with, and the other sets the fastest.
  - When the booms go out the angular momentum stays the same. Does the kinetic energy?
solution: |
  Each requirement gives one end of the range. Turn both into a spin rate *before* the booms go out, since that's what the crew can set.

  The slow end comes from the angular momentum, which doesn't change. To be left with ${{n}}\,\text{rpm}$ the probe has to start with

  $${{n}}\times\frac{ {{I2}} }{ {{I1}} } = {{lo}}\,\text{rpm}$$

  The fast end comes from the energy. Since $K = L^2/2I$ and $L$ is fixed, the energy falls to $I_1/I_2$ of what it was, and the dampers get the rest, a fraction $1 - {{I1}}/{{I2}} \approx {{share:4}}$ of it. So

  $$\tfrac12({{I1}})\,\omega^2 \times {{share:4}} = {{E}} \qquad\Longrightarrow\qquad \omega \approx {{w:4}}\,\text{rad/s}$$

  which is ${{hi:4}}\,\text{rpm}$. The range runs from ${{lo}}$ up to ${{hi:4}}\,\text{rpm}$, so it's ${{wide:.1f}}\,\text{rpm}$ wide. If that's negative, the two requirements can't both be met, and you'd have to ask for bigger dampers, or for thrusters to put some spin back after the booms are out.
```

:::aside[Explorer 1 falls over]
The first American satellite, Explorer 1 (1958), was a pencil-shaped craft set spinning about its long axis, the axis of *smallest* $I$. Soon after launch it was tumbling end over end. Its flexible whip antennas had been flexing and turning a little of the rotational energy into heat, and for a fixed $L$ the state with the least energy is rotation about the axis of *largest* $I$, as $K_\text{rot} = L^2/2I$ shows. The same behavior comes back in [Euler's equations](lesson:eulers-equations).
:::

:::recap
- Torque is force times lever arm, $\tau = F d_\perp$. A gimbaled engine gives $\tau = F\ell\sin\delta$ about the CG.
- $\tau = I\alpha$, with $I = \sum mr^2$. A rocket in pitch is roughly a rod of length $L$, $\tfrac{1}{12}mL^2$. Move the axis with $I = I_\text{cm} + md^2$.
- Torque sets the angular *acceleration*. When the torque is removed, the rotation carries on at a constant rate.
- Angular momentum $L = I\omega$ (or $m\,r\,v_\perp$ for a particle) is conserved when no outside torque acts, which explains yo-yo despin, the slowdown when booms deploy, and the change of speed around every orbit.
- $K_\text{rot} = \tfrac12 I\omega^2 = L^2/2I$. Angular momentum can be conserved while kinetic energy is lost.
:::

```problem
id: deployment-energy
level: 2
params:
  I1: {range: [200, 800], step: 50}
  n1: {range: [20, 60], step: 5}
  k: {range: [1.5, 4], step: 0.5}
derived:
  I2: I1 * k
  w1: n1 * 2 * pi / 60
  w2: w1 * I1 / I2
  K1: 0.5 * I1 * w1^2
  K2: 0.5 * I2 * w2^2
  lost: K1 - K2
  pct: 100 * lost / K1
prompt: |
  A probe with a moment of inertia of ${{I1}}\,\text{kg·m}^2$ spins at ${{n1}}\,\text{rpm}$. Deploying its booms raises the moment of inertia to ${{I2}}\,\text{kg·m}^2$, with no external torque. How much rotational kinetic energy does the probe lose in the process?
answer: lost
unit: J
hints:
  - Convert the spin rate to rad/s first, using $1\,\text{rpm} = 2\pi/60\,\text{rad/s}$.
  - Angular momentum is conserved, which gives the new spin rate. Then compare $\tfrac12 I\omega^2$ before and after.
solution: |
  The energy needs the spin rate in rad/s, so convert first: $\omega_1 = {{n1}} \times 2\pi/60 = {{w1:5}}\,\text{rad/s}$. Before deployment the energy is

  $$K_1 = \tfrac12 I_1\omega_1^2 = \tfrac12 \times {{I1}} \times {{w1:5}}^2 \approx {{K1:4}}\,\text{J}$$

  Angular momentum is conserved, so the spin rate falls in proportion, $\omega_2 = \omega_1 I_1/I_2 = {{w2:5}}\,\text{rad/s}$, and afterward the energy is

  $$K_2 = \tfrac12 I_2\omega_2^2 = \tfrac12 \times {{I2}} \times {{w2:5}}^2 \approx {{K2:4}}\,\text{J}$$

  The difference, $K_1 - K_2 \approx {{lost:3}}\,\text{J}$, is what was lost, ${{pct:3}}\%$ of the energy we started with.

  Since $K = L^2/2I$ and $L$ didn't change, the energy goes as $1/I$. The missing energy went into the deployment hinges and dampers as heat.
```
