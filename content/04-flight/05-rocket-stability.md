---
id: rocket-stability
title: "Aerodynamic Stability: CP versus CG"
summary: Why arrows have feathers and model rockets have fins, and why a big launch vehicle can do without them and let a flight computer steer instead.
minutes: 34
prereqs:
  - aero-forces
  - rotational-dynamics
exercises:
  - rotational-dynamics
objectives:
  - Locate the center of pressure as a weighted average and compare it with the center of gravity
  - Compute the static margin in calibers and judge stability from it
  - Explain weathercocking and over-stability
  - Explain why large launch vehicles are aerodynamically unstable and rely on thrust vectoring
terms:
  - center-of-pressure
  - center-of-gravity
  - static-margin
  - weathercocking
  - caliber
  - passive-stability
notes: "Restoring or diverging aero moment = N (x_cp − x_cg) with x measured aft from the nose. CP as the C_Nα-weighted mean of component positions (Barrowman for the model-rocket figure; the figure's model is illustrative). Model rocket rule 1-2 calibers. CG moves as propellant drains (direction depends on tank layout). Falcon-class numbers are order-of-magnitude assumptions, stated as such. Widget cp-cg-stability."
---

Before a model rocket flies for the first time, its builder often does something that looks a bit silly. They tie a string around the rocket at the point where it balances, with the motor installed, and swing it in a circle over their head. If it goes around nose first, like an arrow, it's fit to fly. If it tumbles, they add weight to the nose or fit bigger fins and try again.

A Falcon 9 would fail that test on paper. It has no big fins at the tail, and for much of its climb its center of pressure lies ahead of its center of gravity, which we're about to see is exactly the condition for tumbling. It flies perfectly well all the same, and so do plenty of other large launchers. What the big rocket has and the model doesn't is a flight computer. To see why that's enough, we first have to find out what the string test is testing.

## Restoring or diverging

Take a rocket that's flying with its nose a little off the direction it's moving in, so the air arrives slightly from one side. The angle between the axis and the oncoming air is the angle of attack, $\alpha$. In the [lesson on Max-Q](lesson:max-q) we found that the air then pushes sideways on the vehicle with a force

$$N = C_{N\alpha}\,\alpha\,q\,A$$

where $q$ is the dynamic pressure, $A$ is the reference area (the body's cross-section) and $C_{N\alpha}$ is the normal-force slope, a number of order 2 per radian for a slender body.

Now, where does this force push? Strictly, everywhere. It's pressure, spread over the whole skin. But any spread of forces can be swapped for one force pushing at one place, chosen so that it turns the body just as the real spread does, and that place is called the [[center-of-pressure]] (CP). We do the same thing with weight without thinking about it: gravity pulls on every piece of the rocket, and we replace all of that with one force at the [[center-of-gravity]] (CG).

So we have a sideways force pushing at the CP, and a body that, flying free, rotates about its CG. Which way the force turns the rocket depends on which of the two points is in front.

:::think
A dart has a heavy metal tip and light feathers at the back. Picture it flying nose first, and then getting knocked a little sideways, so the air comes at it at a small angle. Which is nearer the tip, the CG or the CP? Which way does the sideways force turn the dart? Then do it again for a dart built the wrong way around, with its weight in the tail.

---

The tip is heavy, so the CG is near the front. The feathers are what catch the air, so most of the sideways force is back at the tail, and the CP is *behind* the CG.

The air pushes the tail downwind. Since that push is behind the point the dart turns about, the tail swings downwind and the nose swings the other way, back into the oncoming air. The angle of attack shrinks, and the force that was shrinking it fades as it goes. That's a **restoring moment**.

Put the weight in the tail and the CG moves behind the CP. Now the same force pushes ahead of the turning point, so it's the nose that gets shoved downwind. The angle grows, and a bigger angle means a bigger force, which pushes harder still. The dart tumbles. That's a **diverging moment**.
:::

The figure shows the two cases side by side. Notice that the force is the same size in both. All that differs is where it pushes relative to the CG.

::figure[The sideways force N on two rockets at the same angle of attack. On the left the center of pressure is behind the center of gravity, which is what fins at the tail arrange, and the force pushes the tail and swings the nose back into the wind. On the right the center of pressure is ahead, and the same force pushes the nose further out.]{src="figures/rocket-stability-cp-cg.svg" alt="Two rockets flying at the same small angle of attack, with the relative wind arriving from ahead. Left: the center of pressure is behind the center of gravity, so the sideways force pushes the tail and turns the nose back toward the wind; the moment is restoring. Right: the center of pressure is ahead of the center of gravity, so the same force pushes the nose further away from the wind; the moment is diverging."}

Let's put a number on the turning effect. A moment is a force times its lever arm, and the lever arm is the distance from the pivot, here the CG, to the line the force acts along. Our force points across the body, so that distance runs along the axis, and it's simply how far apart the CP and the CG are.

We need a way of saying where things are along the rocket, and the custom is to measure a position $x$ from the tip of the nose, growing toward the tail. Then the lever arm is $x_{cp} - x_{cg}$, and it comes out positive when the CP is the one further back, which is the restoring case. So the moment about the CG that turns the nose back into the airflow is

$$M = N\,(x_{cp} - x_{cg}) = C_{N\alpha}\,q\,A\,(x_{cp} - x_{cg})\,\alpha$$

Say it back in words. The moment is proportional to the angle, so the further the nose strays the harder it's pulled back, like a spring. How stiff the spring is depends on the dynamic pressure, the size and shape of the vehicle, and the distance between the CP and the CG. And look at what happens when $q = 0$. The moment is zero. A rocket that isn't moving through the air gets no aerodynamic moment of any kind, helpful or not, and we'll need that fact twice before the lesson is over.

One more piece of custom. Rockets are long and thin, and people who work on them quote distances along the body in units of the body's diameter $d$. One diameter is called a [[caliber]]. The distance from the CG back to the CP, counted in calibers, is the number everybody asks for first, and it's called the [[static-margin]].

:::key[Static margin]
$$\text{SM} = \frac{x_{cp} - x_{cg}}{d}$$

A positive margin means the air pushes the nose back into line, and the rocket is *statically stable*. A negative margin means the air pushes it further out, and the rocket is unstable. It's a length divided by a length, so it's a pure number.
:::

```problem
id: static-margin
level: 1
quick: true
params:
  d: {choice: [3.8, 5.0, 6.6, 10.2]}
  xcp: {range: [45, 70], step: 1}
  sm: {range: [0.5, 3], step: 0.1}
derived:
  xcg: xcp - sm * d
  margin: (xcp - xcg) / d
prompts:
  - |
    A model rocket of body diameter ${{d}}\,\text{cm}$ has its center of pressure ${{xcp}}\,\text{cm}$ from the nose tip and its center of gravity ${{xcg}}\,\text{cm}$ from the nose tip. What is its static margin in calibers?
  - |
    Find the static margin, in calibers, of a ${{d}}\,\text{cm}$-diameter rocket with $x_{cp} = {{xcp}}\,\text{cm}$ and $x_{cg} = {{xcg}}\,\text{cm}$, both measured from the nose.
answer: margin
unit: calibers
hint: The static margin is the distance from the CG back to the CP, divided by the body diameter.
solution: |
  Subtract the CG's position from the CP's to get the distance between them, and divide by the diameter to turn it into calibers:

  $$\text{SM} = \frac{x_{cp} - x_{cg}}{d} = \frac{ {{xcp}} - {{xcg}} }{ {{d}} } = {{margin}}\text{ calibers}$$

  It's positive. The CP is behind the CG, so the moment is restoring.
```

```problem
id: restoring-moment
type: expression
level: 1
vars: {Cna: [1, 12], q: [1000, 40000], A: [0.01, 12], alpha: [0.01, 0.1], xcp: [1, 60], xcg: [1, 60]}
prompt: |
  Write the restoring moment about the CG in terms of the normal-force slope `Cna`, the dynamic pressure `q`, the reference area `A`, the angle of attack `alpha` (in radians), and the positions `xcp` and `xcg`, both measured from the nose.
answer: Cna * q * A * alpha * (xcp - xcg)
answerTex: C_{N\alpha}\,q\,A\,\alpha\,(x_{cp} - x_{cg})
hint: The force is $N = C_{N\alpha}\,\alpha\,q\,A$ and it pushes at the CP. Multiply it by the lever arm to the CG.
solution: |
  The sideways force is $N = C_{N\alpha}\,\alpha\,q\,A$, and its lever arm about the CG is the distance between the two points, $x_{cp} - x_{cg}$. Force times lever arm:

  $$M = N\,(x_{cp} - x_{cg}) = C_{N\alpha}\,q\,A\,\alpha\,(x_{cp} - x_{cg})$$

  It's positive, which means restoring, when the CP is behind the CG.
```

## Where the center of pressure is

The CG is easy to find: you balance the rocket on a finger. The CP is harder. You can't read it off a drawing, so it has to be computed or measured.

The way to compute it is the way you'd compute a center of mass, and for the same reason. Split the vehicle into parts: a nose, a body, fins. Each part $i$ feels its own piece of the sideways force, $N_i = C_{N\alpha,i}\,\alpha\,q\,A$, pushing at its own position $x_i$. We want one force at one place that can stand in for all of them. To do that it has to push as hard as they do in total, so its size is $\sum N_i$. And it has to turn the vehicle as hard as they do, about any point we care to pick. Pick the nose tip, where $x = 0$ and every lever arm is just $x$:

$$x_{cp}\sum_i N_i = \sum_i N_i\,x_i$$

Divide by $\sum N_i$ to get $x_{cp}$ alone, and write each $N_i$ out. Every one of them carries the same factor $\alpha\,q\,A$, so it comes out of both sums and cancels between top and bottom. What's left is an average of the positions, each weighted by its part's normal-force slope:

$$x_{cp} = \frac{\sum_i C_{N\alpha,i}\,x_i}{\sum_i C_{N\alpha,i}}$$

That cancellation is worth a second look, because it says the CP doesn't depend on how fast the rocket is going or how big the angle is, only on its shape. That's only roughly true, and I'll come back to it, but it's why a hobbyist can work the CP out at a desk.

Then all we need is each part's $C_{N\alpha}$ and where it pushes. For hobby rockets the standard recipe is due to James Barrowman, and it treats the vehicle as a nose cone, a body tube and a set of fins.

The nose cone has $C_{N\alpha} = 2$ per radian (referred to the body cross-section), whatever its shape. Its own CP is about 0.47 of its length back from the tip if it's an ogive, and 0.67 if it's a plain cone. That 2 comes from slender-body theory, which this book doesn't develop. What the theory says is that the sideways force on any slice of the body depends on how fast the cross-sectional area is growing along the axis at that slice. A nose always grows from a point to the full body area, so the total always comes to the same thing, whether it gets there quickly or slowly.

The same idea tells you what a plain body tube does. Its area isn't changing, so in this simple method it contributes nothing.

The fins are the interesting part. Their $C_{N\alpha}$ grows quickly with their span, and they sit a long way back. So even a small set of fins has a big say in the weighted average, and drags it toward the tail. That's what fins are for: they move the CP aft.

You can see it in the figure. Drag the center of gravity forward and back along the body, then shrink the fins and watch the center of pressure creep forward until it crosses the CG and the moment changes sign.

::widget{name="cp-cg-stability"}

:::example[A small rocket on the bench]
A rocket has a diameter of 5.0 cm. Its nose has $C_{N\alpha} = 2$ at $x = 7\,\text{cm}$ from the tip, and its fins have $C_{N\alpha} = 9$ at $x = 62\,\text{cm}$. Balancing the loaded rocket on a finger puts the CG at 43 cm. Is it stable?

---

Before calculating, guess where the CP will be. The fins have 9 of the 11 units of normal-force slope, so it should be most of the way from the nose's 7 cm to the fins' 62 cm. Now the weighted average:

$$x_{cp} = \frac{2 \times 7 + 9 \times 62}{2 + 9} = \frac{14 + 558}{11} = 52\,\text{cm}$$

That's 10 cm ahead of where the fins push and 45 cm behind where the nose does, so the nose has pulled it forward only a little.

The CG is at 43 cm, which is ahead of 52, so we already know the rocket is stable. The margin tells us by how much. Take the distance between the two and divide by the diameter:

$$\text{SM} = \frac{52 - 43}{5.0} = 1.8\ \text{calibers}$$

We'll see a little later that hobbyists like to have between 1 and 2, so this one is comfortable.
:::

```problem
id: cp-weighted
level: 2
params:
  Cf: {range: [4, 12], step: 1}
  xn: {range: [5, 10], step: 1}
  xf: {range: [55, 70], step: 1}
derived:
  xcp: (2 * xn + Cf * xf) / (2 + Cf)
prompt: |
  A rocket has a nose cone with $C_{N\alpha} = 2$ per radian whose center of pressure is ${{xn}}\,\text{cm}$ from the tip, and a set of fins with $C_{N\alpha} = {{Cf}}$ per radian at ${{xf}}\,\text{cm}$. The body tube contributes nothing. Where is the vehicle's center of pressure, measured from the nose tip?
answer: xcp
unit: cm
hint: Take the average of the two positions, weighted by their normal-force slopes.
solution: |
  The CP is the average of the two positions, each weighted by its part's $C_{N\alpha}$. The body tube has no weight in it at all.

  $$x_{cp} = \frac{\sum C_{N\alpha,i}\,x_i}{\sum C_{N\alpha,i}} = \frac{2 \times {{xn}} + {{Cf}} \times {{xf}}}{2 + {{Cf}}} = {{xcp}}\,\text{cm}$$

  The fins carry most of the normal force, so the CP ends up nearer to them than to the nose.
```

## A center of gravity that moves

The other half of the comparison is the CG, and it won't stay put. It shifts all through the burn as propellant leaves, and which way depends on where the propellant was.

In a model rocket the solid motor is at the tail. Burning it takes mass off the back, so the CG moves *forward* and the margin grows during the burn, which is the safe direction. A launcher whose first-stage tanks sit underneath a heavy upper stage does the same thing as the lower tanks drain. But a vehicle with a heavy payload at the tail, or a tank back there that stays full, can go the other way. So a designer can't check the margin once and be done. They check it at liftoff, at burnout, and at several points in between.

And now I have to take back a little of what I said about the CP depending only on shape. On a real vehicle it moves with the Mach number and with the angle of attack. That's why real programs put models in wind tunnels and run computational fluid dynamics (CFD), and don't stop at a weighted average. The weighted average is the right idea. The tunnel gives you better numbers to put into it.

```problem
id: ballast
level: 2
params:
  M: {range: [300, 600], step: 50}
  sm0: {range: [0.2, 1.0], step: 0.1}
derived:
  d: 5
  xcp: 52
  xcg: xcp - sm0 * d
  xt: xcp - 1.5 * d
  mb: M * (xcg - xt) / (xt - 5)
prompt: |
  A model rocket of mass ${{M}}\,\text{g}$ has a diameter of $5\,\text{cm}$, a center of pressure $52\,\text{cm}$ from the nose and a center of gravity ${{xcg}}\,\text{cm}$ from the nose, so its static margin is only ${{sm0}}$ caliber. You want 1.5 calibers. How much ballast do you have to add, if it goes in the nose at $5\,\text{cm}$ from the tip? Give the answer in grams. (Ignore the small change in the CP.)
answer: mb
unit: g
hints:
  - First find the CG position that gives a margin of 1.5 calibers.
  - The new CG is the mass-weighted average of two things, the old rocket at its old CG and the ballast at 5 cm.
solution: |
  Start from where the CG has to end up. A margin of 1.5 calibers on a 5 cm body is 7.5 cm, so the CG has to sit that far ahead of the CP, at $x_t = 52 - 1.5 \times 5 = {{xt}}\,\text{cm}$.

  Now add a ballast mass $m_b$ at $5\,\text{cm}$. The new CG is the mass-weighted average of the old rocket, of mass $m$, at $x_{cg}$ and the ballast at 5 cm, and we want it to equal $x_t$. Multiply both sides by $m + m_b$, collect the terms in $m_b$ on one side, and solve:

  $$x_t = \frac{m\,x_{cg} + m_b \times 5}{m + m_b} \quad\Longrightarrow\quad m_b = m\,\frac{x_{cg} - x_t}{x_t - 5} = {{M}}\times\frac{ {{xcg}} - {{xt}} }{ {{xt}} - 5 } = {{mb:3}}\,\text{g}$$
```

## Too much stability, and weathercocking

If a positive margin is good, is a bigger one better? Up to a point, and the point comes sooner than you'd think.

A rocket with a big margin answers strongly to any air coming at it from the side. Think about the first moments of flight. The rocket has just left the pad and it's still slow, so if there's a crosswind, that wind is a large part of the air the rocket feels. The air seems to come from somewhere well off the nose, toward the side the wind is blowing from. A stable rocket does what stable rockets do and turns its nose into that air. This is called [[weathercocking]], after the weathervane.

The trouble is that the engine is still firing. With the nose tipped into the wind, the thrust is pushing the rocket upwind, and it climbs away at a slant instead of going straight up. The bigger the margin, the more firmly it does this. And the big fins that bought the margin have to be carried, and dragged through the air, all the way up.

:::rule[Guidance for model rockets]
Hobbyists aim for a static margin of roughly 1 to 2 calibers at launch. Under 1 is marginal, because the CP shifts with speed and angle. Margins of several calibers weathercock strongly and cost altitude. This is a convention for small, unguided vehicles with fins at the tail. It isn't a law.
:::

I should also say what "static" is hiding. A positive margin tells us the rocket turns back toward the airflow. It doesn't tell us that it stops when it gets there. Like a pendulum let go from one side, it can swing through and out the other side, and go on oscillating. Whether the swinging dies away depends on damping, which comes from the fins moving sideways through the air as the rocket turns. That's the business of control theory, and we take it up in [a later part of the course](lesson:tvc-control).

## Why a large launcher can be unstable

Now for the big rocket that fails the string test. A tall, thin launcher gets most of its sideways force from the nose region, so its CP is well forward. Its CG is pulled the other way, toward the heavy engines and propellant at the back. For much of the ascent, then, the CP is ahead of the CG and the static margin is *negative*.

Some rockets fix this with fins. The first stage of the Saturn V carried four. The Falcon 9 has none at its tail (the grid fins near the top of its first stage stay folded on the way up, and are there for the trip back).

So how does it fly? I'd ask two things about it. How big is the moment trying to turn it over, compared with what the engines can do about it? And if nobody did anything, how fast would it go over?

:::example[How unstable is a Falcon-class launcher?]
At Max-Q a launcher of 3.66 m diameter flies at $q = 30\,\text{kPa}$ and meets a 3° angle of attack. Suppose, as an illustrative assumption, that its CP is 15 m ahead of the CG. What gimbal angle cancels the aerodynamic moment, and how fast does the instability grow if the controller does nothing?

We'll need a few more numbers, and I'll say plainly that these are order-of-magnitude assumptions, not published figures.

| Quantity | Assumed value |
|---|---|
| Engine thrust at this moment (throttled) | 6 MN |
| Lever arm from the gimbal to the CG | 30 m |
| Pitch moment of inertia | $1.5\times10^8\,\text{kg·m}^2$ |

---

Start with the size of the sideways force, $N = C_{N\alpha}\,\alpha\,q\,A$. A 3.66 m circle has an area $A = 10.5\,\text{m}^2$. Take $C_{N\alpha} = 2.5$, and put the angle in radians, $\alpha = 3^\circ = 0.052\,\text{rad}$:

$$N = 2.5 \times 0.052 \times 30{,}000 \times 10.5 \approx 41{,}000\,\text{N} = 41\,\text{kN}$$

It pushes 15 m ahead of the CG, so the moment trying to turn the vehicle over is $41\,\text{kN} \times 15\,\text{m} = 615\,\text{kN·m}$, about $0.62\,\text{MN·m}$.

Now, what can the engines do about that? The engines are on a gimbal, a mount that lets them swivel. If the thrust $F$ is swung through a small angle $\delta$, a piece of it, $F\sin\delta \approx F\,\delta$, points across the vehicle, and it pushes at a distance $\ell$ behind the CG. That's a moment $F\,\ell\,\delta$. Set it equal to the aerodynamic moment and solve for $\delta$:

$$\delta = \frac{0.62\times10^6}{6\times10^6 \times 30} = 3.4\times10^{-3}\,\text{rad} \approx 0.20^\circ$$

A fifth of a degree. Engine gimbals can swing through several degrees, so this is a small part of what's available. The reason is in the two forces: 6 MN of thrust against 41 kN of air, a ratio of about 150, and the thrust has the longer lever arm as well.

So the engines can easily hold it. The other question is how much time they have. Suppose the controller did nothing. Per radian of angle, the overturning moment is

$$\begin{aligned} k &= C_{N\alpha}\,q\,A\,\Delta x \\ &= 2.5 \times 30{,}000 \times 10.5 \times 15 \\ &= 1.2\times10^7\,\text{N·m/rad} \end{aligned}$$

where $\Delta x$ is the 15 m between the CP and the CG. Call the vehicle's pitch angle $\theta$. Over a few seconds a fast vehicle's velocity hardly changes direction, so if the body pitches by some amount, the angle of attack changes by the same amount, and $\ddot\theta = \ddot\alpha$. Newton's second law for rotation says torque is moment of inertia times angular acceleration (it's $\tau = I\alpha$ in the [lesson on rotation](lesson:rotational-dynamics), but $\alpha$ is taken here, so I'll write the angular acceleration as $\ddot\theta$). The torque is $k\,\alpha$, and so

$$I\,\ddot\theta = k\,\alpha \qquad\Longrightarrow\qquad \ddot\alpha = \frac{k}{I}\,\alpha$$

Look at the sign. The angular acceleration is proportional to the angle and in the *same* direction. With a minus sign this would be a pendulum, swinging back and forth. With a plus sign it's a pendulum balanced upside down, falling away from the upright faster the further it has fallen.

To solve it, try $\alpha = e^{\lambda t}$. Differentiating twice brings down $\lambda^2$, so the equation becomes $\lambda^2 = k/I$, and

$$\lambda = \sqrt{\frac{k}{I}} = \sqrt{\frac{1.2\times10^7}{1.5\times10^8}} = 0.28\,\text{s}^{-1}$$

(The negative root, $e^{-\lambda t}$, is a solution too, but it dies away, and the growing one is what's left.) An angle growing as $e^{\lambda t}$ doubles when $e^{\lambda t} = 2$, which is after $t = \ln 2/\lambda \approx 2.5\,\text{s}$.

So the instability is real, and it's slow. A flight computer goes around its control loop dozens of times a second. It sees the angle start to grow and answers with a fifth of a degree of gimbal, long before anything has had time to happen. I wouldn't want a human pilot to do that by hand for the whole ascent, but for a computer it's light work.
:::

```problem
id: gimbal-angle
level: 2
quick: true
params:
  q: {range: [15, 35], step: 1}
  alpha: {range: [2, 6], step: 0.5}
  d: {choice: [3.66, 5.2, 9]}
  dx: {range: [4, 12], step: 1}
  F: {range: [4, 8], step: 0.5}
  l: {range: [18, 40], step: 2}
derived:
  A: pi * d^2 / 4
  N: 2 * rad(alpha) * q * 1000 * A
  Mom: N * dx / 1e6
  arad: rad(alpha)
  NkN: N / 1000
  Mnm: N * dx
  drad: N * dx / (F * 1e6 * l)
  delta: deg(drad)
require: delta < 1
prompt: |
  At a dynamic pressure of ${{q}}\,\text{kPa}$ a launcher of diameter ${{d}}\,\text{m}$ is at an angle of attack of ${{alpha}}^\circ$. Its center of pressure is ${{dx}}\,\text{m}$ ahead of its center of gravity. Take $C_{N\alpha} = 2$ per radian. The thrust is ${{F}}\,\text{MN}$ and the lever arm from the gimbal to the CG is ${{l}}\,\text{m}$. What gimbal angle cancels the aerodynamic moment?
answer: delta
unit: degrees
hints:
  - The aerodynamic moment is $N\,\Delta x$, with $N = C_{N\alpha}\,\alpha\,q\,A$. Put $\alpha$ in radians.
  - For a small gimbal angle $\delta$, the thrust gives a moment $F\,\ell\,\delta$.
solution: |
  First the aerodynamic moment. The angle has to go in as radians, $\alpha = {{alpha}}^\circ = {{arad:5}}\,\text{rad}$, and the reference area is the body's cross-section, $A = \pi \times {{d}}^2/4 = {{A:5}}\,\text{m}^2$. The sideways force $N = 2\,\alpha\,q\,A$ pushes $\Delta x = {{dx}}\,\text{m}$ from the CG, so with $q$ in pascals the moment is

  $$\begin{aligned} M_{\text{aero}} &= N\,\Delta x = 2\,\alpha\,q\,A\,\Delta x \\ &= 2 \times {{arad:5}} \times {{q}}{,}000 \\ &\quad \times {{A:5}} \times {{dx}} \\ &\approx {{Mnm:4}}\,\text{N·m} \end{aligned}$$

  The gimbaled thrust has to supply an equal moment the other way, $F\,\ell\,\delta = M_{\text{aero}}$. Solve for $\delta$, which comes out in radians, and multiply by $180^\circ/\pi$ to turn it into degrees:

  $$\begin{aligned} \delta &= \frac{M_{\text{aero}}}{F\,\ell} = \frac{ {{Mnm:4}} }{ {{F}}\times10^6 \times {{l}} } \times \frac{180^\circ}{\pi} \\[4pt] &\approx {{delta:3}}^\circ \end{aligned}$$

  It's a fraction of a degree, because the thrust is so much bigger than the aerodynamic force, which is about ${{NkN:2}}\,\text{kN}$ here.
```

```problem
id: divergence-time
level: 3
params:
  q: {range: [15, 35], step: 1}
  d: {choice: [3.66, 5.2, 9]}
  dx: {range: [4, 12], step: 1}
  I8: {range: [0.8, 4], step: 0.2}
derived:
  A: pi * d^2 / 4
  k: 2 * q * 1000 * A * dx
  lam: sqrt(k / (I8 * 1e8))
  t2: ln(2) / lam
prompt: |
  An uncontrolled launcher with $C_{N\alpha} = 2$, diameter ${{d}}\,\text{m}$ and moment of inertia ${{I8}}\times10^{8}\,\text{kg·m}^2$ flies at $q = {{q}}\,\text{kPa}$ with its center of pressure ${{dx}}\,\text{m}$ ahead of the CG. For small angles the angle of attack obeys $I\ddot\alpha = k\,\alpha$, where $k$ is the destabilizing moment per radian of angle of attack. How long does it take for a small deviation to double?
answer: t2
unit: s
hints:
  - Find $k = C_{N\alpha}\,q\,A\,\Delta x$.
  - Try $e^{\lambda t}$ in $\ddot\alpha = (k/I)\,\alpha$. It works if $\lambda = \sqrt{k/I}$, and that's the growing solution.
solution: |
  The overturning moment per radian is the normal-force slope times $q\,A$ times the distance between the CP and the CG. The cross-section is $A = \pi d^2/4$, so

  $$k = C_{N\alpha}\,q\,A\,\Delta x = 2 \times {{q}}{,}000 \times \frac{\pi \times {{d}}^2}{4} \times {{dx}} = {{k:e4}}\,\text{N·m/rad}$$

  Putting $e^{\lambda t}$ into $I\ddot\alpha = k\,\alpha$ gives $\lambda^2 = k/I$. The angle then doubles when $e^{\lambda t} = 2$, that is after $\ln 2/\lambda$:

  $$\lambda = \sqrt{\frac{k}{I}} = \sqrt{\frac{ {{k:e4}} }{ {{I8}}\times10^8 }} \approx {{lam:4}}\,\text{s}^{-1}, \qquad t_{\text{double}} = \frac{\ln 2}{\lambda} \approx {{t2:3}}\,\text{s}$$

  That's slow for a flight computer, which goes around its control loop dozens of times a second.
```

## Fins or a computer

So there are two ways to make a rocket fly straight.

Fins give [[passive-stability]]. They need no power and no computer. What they cost is mass, drag and weathercocking, and their margin only counts once the vehicle is moving.

Gimbaled thrust with feedback gives active stability. It costs a sensor, a computer and an engine that can swivel. But a launch vehicle carries all three anyway, because it has to steer to orbit.

It's at liftoff that the case for fins is weakest. We saw that the aerodynamic moment is zero when $q = 0$. So on the pad fins do nothing at all, and a big rocket, which leaves the pad slowly, has to be held upright by thrust vectoring whatever its shape. Once it has that control for the first seconds, it has it for the whole flight, and the extra mass of fins gets hard to justify.

That frees the designer to shape the vehicle for low drag and low structural load, and to ask the controller for something more useful than just pointing straight: steer so that $q\alpha$ stays small, which is the [load relief](lesson:max-q) we met with Max-Q. A stable vehicle turns into a gust without being asked. An unstable one has to be steered into it. Large launchers accept that job in exchange for flying without fins.

```problem
id: fins-self
type: self
level: 2
prompts:
  - |
    A model rocket has large fins at its tail; a Falcon 9 has none there. In four or five sentences, say why each choice makes sense.
  - |
    A friend says: "An orbital rocket that is aerodynamically unstable is badly designed." Reply in four or five sentences.
rubric:
  - Static stability needs the CP behind the CG, which fins achieve passively; a model rocket has no sensors or steering, so it needs it
  - A large launcher has gimbaled engines and a flight computer; the thrust is about two orders of magnitude larger than the aerodynamic force, so a fraction of a degree of gimbal cancels the aerodynamic moment
  - The instability grows slowly (over seconds), so a control loop handles it easily; fins add mass, drag and weathercocking, and give nothing at zero speed on the pad
solution: |
  A model rocket has no sensors, no computer and no steering, so it has to be stable all by itself. Its fins move the CP behind the CG, and that gives it a restoring moment. It also has a launch rail to guide it and a motor that gets it up to speed quickly.

  A large launcher has a flight computer and gimbaled engines. The aerodynamic force is small next to the thrust, so a fraction of a degree of gimbal overcomes the aerodynamic moment. The instability also takes seconds to grow, and a control loop handles that easily. Fins would add mass and drag, and they'd still do nothing at liftoff, when the vehicle isn't yet moving through the air. So the instability isn't a design error. It's a choice, made on purpose, to trade a passive property for an active one.
```

:::recap
- The sideways aerodynamic force pushes at the center of pressure, and the vehicle turns about its center of gravity. With $x$ measured aft from the nose, the restoring moment is $N(x_{cp} - x_{cg})$.
- The static margin is $(x_{cp} - x_{cg})/d$, in calibers. Positive is stable, and model rockets aim for about 1 to 2.
- The CP is the $C_{N\alpha}$-weighted average of where the parts are, so fins move it aft. The CG moves as propellant burns.
- Too big a margin means strong weathercocking into a crosswind.
- Large launchers are usually unstable. Thrust vectoring is far stronger than the aerodynamic moment and the divergence takes seconds, so active control takes the place of fins.
:::
