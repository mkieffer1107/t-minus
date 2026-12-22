---
id: momentum-impulse
title: Momentum and Impulse
summary: Impulse, the conservation of momentum and the center of mass, and how they explain a rocket's motion where there's nothing to push against.
minutes: 31
prereqs:
  - newtons-laws
objectives:
  - Apply the impulse-momentum theorem to forces that vary in time
  - Use conservation of momentum for recoil, explosions and collisions
  - Compute total impulse from a thrust curve
  - Track the center of mass of a system of many pieces
terms:
  - momentum
  - impulse
  - conservation-of-momentum
  - center-of-mass
  - total-impulse
  - recoil
notes: 'Widget discrete-rocket (existing). Opening: astronaut throwing a wrench; "rockets push on their own exhaust, not on air". Do the discrete
  throw-N-balls rocket (sets up the rocket equation as the limit). Total impulse of a model rocket motor from
  its thrust curve (area under curve). Widget: throw masses off a cart and watch velocity add up with
  diminishing returns.'
---

An astronaut is floating in the middle of a cargo bay, out of reach of every wall. She can't swim through the air, there's nothing to push off from and nothing to grab. What she does have is a wrench. She throws it, and she starts drifting, slowly, the other way.

She's just built the simplest rocket there is. No air or wall did anything for her. Her hand pushed the wrench, the wrench pushed her hand back, and that little exchange is the whole answer to how a rocket can speed up in a place where there's nothing to push against.

:::think
A lot of people picture a rocket shoving its exhaust against the air, or against the launch pad. If that were how it worked, a rocket would be useless in vacuum. So what does a rocket push on?

---

Its own exhaust. The engine throws mass out the back, and by Newton's third law the exhaust pushes the engine forward. The air takes no part in this. If anything it gets in the way, because it adds drag.

People have gotten this wrong in print. In 1920 a *New York Times* editorial mocked Robert Goddard for thinking a rocket could work in space, where it would have nothing to push against. The paper printed a correction in July 1969, a few days before Apollo 11 reached the Moon.
:::

## Momentum and impulse

You know the second law as $\Sigma\mathbf{F} = m\mathbf{a}$ from [the last lesson](lesson:newtons-laws). Newton himself put it differently. Call mass times velocity the **[[momentum|momentum]]**, $\mathbf{p} = m\mathbf{v}$. Then the force is the rate at which momentum changes:

$$\mathbf{F} = \frac{d\mathbf{p}}{dt}$$

If the mass doesn't change, $d(m\mathbf{v})/dt = m\,d\mathbf{v}/dt = m\mathbf{a}$, and we're back where we were. Why bother, then? Because very often a force acts for a while, rising and falling in some complicated way, and we don't care about the motion in between. We only want to know what the force has done by the time it stops.

So multiply both sides by $dt$: the force times a short moment is the bit of momentum it adds in that moment. Add up the moments from $t_1$ to $t_2$. On the right the bits add up to the total change, $\Delta\mathbf{p}$, and on the left we get the integral of the force over time, the **[[impulse]]**:

$$\mathbf{J} = \int_{t_1}^{t_2} \mathbf{F}\,dt = \Delta\mathbf{p}$$

So the impulse a force delivers is the change of momentum it causes. What I like about this is how little it asks of us. The force can be a sharp kick or a long gentle push, and we never follow the motion through it, because only the area under the graph of force against time counts. And for a body of fixed mass, $\Delta p = m\,\Delta v$, so the velocity it gains is just $\Delta v = J/m$.

That's the question you'd ask of a rocket motor. The **[[total-impulse]]** is the area under the motor's whole thrust curve, $I_t = \int F\,dt$, in newton-seconds. It's how much push the motor has in it altogether, spent in half a second or spread over ten, and it decides how much speed the motor can give a rocket of a given mass. Model-rocket motors are sold in classes by this number. A class C motor, for example, has a total impulse between 5.01 and 10 N·s.

:::example[A model rocket motor]
A small motor has the thrust curve below. Find its total impulse and its average thrust.

| time (s) | 0 | 0.15 | 0.35 | 1.75 | 1.85 |
|:--:|:--:|:--:|:--:|:--:|:--:|
| thrust (N) | 0 | 12 | 5 | 5 | 0 |

(The curve is a straight line between these points.)

---

The curve is made of straight lines, so we don't have to integrate anything. Each stretch between two points is a shape whose area we know from school:

| interval (s) | shape | area (N·s) |
|:--:|:--:|:--:|
| 0 to 0.15 | triangle | $\tfrac12 \times 0.15 \times 12 = 0.90$ |
| 0.15 to 0.35 | trapezoid | $0.20 \times \tfrac{12 + 5}{2} = 1.70$ |
| 0.35 to 1.75 | rectangle | $1.40 \times 5 = 7.00$ |
| 1.75 to 1.85 | triangle | $\tfrac12 \times 0.10 \times 5 = 0.25$ |

The total is $I_t = 9.85\,\text{N·s}$, right at the top of class C. The average thrust is the total impulse spread over the burn time, $9.85/1.85 \approx 5.3\,\text{N}$.

The spike at the start comes from the shape of the propellant. A small hollow pressed into its end gives the flame a large surface to burn on for the first moments, and that spike is the part of the curve your eye goes to. But it's over in a third of a second, and the long, flat stretch at 5 N, which looks like nothing much, delivers most of the impulse.
:::

Momentum also tells us where a full-size engine's thrust comes from, and it does it in a few lines. Every second, the engine takes $\dot m$ kilograms of gas that were riding along with it and throws them out the back at a speed $v_e$ relative to itself. Each of those kilograms leaves with $v_e$ of backward momentum, so every second the engine hands the gas $\dot m v_e$ of momentum. A force is a rate of change of momentum, so that's the force the engine is putting on the gas. And by the third law the gas pushes the engine forward just as hard, which is the thrust:

$$F = \dot m\,v_e$$

Check the units: kilograms per second times meters per second is kg·m/s², which is a newton. (Strictly, $v_e$ here is the [[effective-exhaust-velocity|effective exhaust velocity]], and the [thrust](lesson:thrust) lesson says carefully what that means.)

With that, the total impulse of a whole burn comes almost for free, as long as $v_e$ stays constant. Over a burn of length $t_b$ the engine pushes with $\dot m v_e$ the whole time, so the impulse is that thrust times $t_b$. And $\dot m t_b$, kilograms per second times seconds, is just all the propellant it burned, $m_p$:

$$I_t = \dot m\,v_e\,t_b = m_p\,v_e$$

So the total impulse is the propellant mass times the exhaust velocity. For the Falcon 9 first stage that's roughly $411{,}000\,\text{kg} \times 3{,}000\,\text{m/s} \approx 1.2\times10^{9}\,\text{N·s}$. Take that as an estimate only, because the exhaust speed rises as the rocket climbs out of the air. And if you divide the total impulse by the weight of the propellant, $m_p g_0$, you get $I_t/(m_p g_0) = v_e/g_0$, the [specific impulse](lesson:specific-impulse).

```problem
id: constant-impulse
level: 1
quick: true
params:
  F: {range: [50, 400], step: 10}
  t: {range: [2, 20], step: 1}
  m: {range: [100, 600], step: 50}
derived:
  J: F * t
  dv: J / m
prompts:
  - |
    A thruster pushes with a constant ${{F}}\,\text{N}$ for ${{t}}\,\text{s}$ on a spacecraft of mass ${{m}}\,\text{kg}$. Ignoring the mass of propellant it uses, how much does it change the spacecraft's velocity?
  - |
    A ${{m}}\,\text{kg}$ satellite fires a ${{F}}\,\text{N}$ thruster for ${{t}}\,\text{s}$. Ignoring the mass of propellant it uses, by how much does its velocity change?
answer: dv
unit: m/s
hint: With a constant force, the impulse is just the force times the time. Then divide by the mass.
solution: |
  The force is constant, so the impulse is $J = F t = {{F}} \times {{t}} = {{J}}\,\text{N·s}$. That's the momentum the spacecraft gains, and dividing by its mass gives the change in velocity:

  $$\Delta v = \frac{J}{m} = \frac{ {{J}} }{ {{m}} } = {{dv:3}}\,\text{m/s}$$
```

```problem
id: thrust-curve
level: 2
params:
  Fp: {range: [8, 16], step: 1}
  Fc: {range: [3, 7], step: 0.5}
derived:
  a1: 0.5 * 0.15 * Fp
  a2: 0.2 * (Fp + Fc) / 2
  a3: 1.4 * Fc
  a4: 0.5 * 0.1 * Fc
  J: a1 + a2 + a3 + a4
  Iavg: J / 1.85
prompt: |
  A model-rocket motor's thrust rises linearly from $0$ to ${{Fp}}\,\text{N}$ over the first $0.15\,\text{s}$, falls linearly to ${{Fc}}\,\text{N}$ at $0.35\,\text{s}$, stays at ${{Fc}}\,\text{N}$ until $1.75\,\text{s}$, and then falls linearly to zero at $1.85\,\text{s}$. What is its total impulse?
answer: J
unit: N·s
hints:
  - The total impulse is the area under the thrust-time curve. Cut it into two triangles, a trapezoid and a rectangle.
solution: |
  The total impulse is the area under the curve. Cut it at the corners and take each piece in turn:

  - $0$ to $0.15\,\text{s}$, a triangle: $\tfrac12(0.15)({{Fp}}) = {{a1}}$
  - $0.15$ to $0.35\,\text{s}$, a trapezoid: $0.20 \times \tfrac{ {{Fp}} + {{Fc}} }{2} = {{a2:3}}$
  - $0.35$ to $1.75\,\text{s}$, a rectangle: $1.40 \times {{Fc}} = {{a3:3}}$
  - $1.75$ to $1.85\,\text{s}$, a triangle: $\tfrac12(0.10)({{Fc}}) = {{a4:3}}$

  Adding them up,

  $$I_t = {{J:.3f}}\,\text{N·s}$$

  Spread over the $1.85\,\text{s}$ burn, that's an average thrust of $I_t/1.85 = {{Iavg:3}}\,\text{N}$.
```

## Conservation of momentum

Think of the astronaut and her wrench as one group, with nothing outside it pushing on either. Her hand pushes the wrench and the wrench pushes her hand back, a third-law pair, equally strong at every instant and starting and stopping together. So their impulses are equal and opposite: whatever momentum the wrench gains, she gains the same amount the other way, and the group's total doesn't change. That's the **[[conservation-of-momentum]]**, and it holds for any group of bodies, however they push on each other, as long as nothing from outside joins in.

The simplest case is two bodies at rest together that push apart. The total momentum was zero before, so it has to be zero afterward:

$$m_1 v_1 + m_2 v_2 = 0$$

Solve for either speed and you find $v_1/v_2 = -m_2/m_1$, so the two speeds are in inverse proportion to the masses, and the lighter body goes faster. The astronaut and her wrench are like this, and so are a gun and its bullet, or an engine and its exhaust. The backward kick the thrower gets is called its [[recoil]].

An explosion is the same thing with more pieces. In the frame where the whole thing was at rest, the fragments' momenta add up to zero however violent it is. Stage separation counts as an explosion in this sense, though a very gentle one: pneumatic pushers shove the two stages apart for a very short time, and they drift apart with equal and opposite momenta.

A collision is the same idea run backward, two bodies meeting instead of parting. Momentum is conserved whatever happens, because the forces of the impact are internal to the pair. Kinetic energy is a different matter. It's conserved only if the collision is elastic, and in most real ones some of it goes into heat, noise and bent metal. When two spacecraft dock and stay joined (a perfectly inelastic collision), the momentum $m_1v_1 + m_2v_2$ they had before is carried afterward by the combined mass $m_1 + m_2$ at one velocity, so

$$v = \frac{m_1v_1 + m_2v_2}{m_1+m_2}$$

:::example[Stage separation]
Take a Falcon 9 flight on which the first stage is thrown away, so it burns nearly all its propellant. At separation that stage (about 28 t, which is its empty structure with a little propellant still aboard) and the second stage with its payload (about 126.5 t) are moving together. Suppose the pushers drive them apart at a relative speed of $1\,\text{m/s}$, a round number I've picked for illustration. Find each stage's change of velocity, measured in the frame in which they were at rest together.

---

Guess first. The second stage is more than four times as heavy, so it should hardly notice the push.

Call the second stage's change of velocity $v_2$ (forward) and the first stage's $v_1$ (backward, so it'll come out negative). We have two facts. Momentum is conserved, and the two velocities differ by the relative speed $u$:

$$m_1 v_1 + m_2 v_2 = 0, \qquad v_2 - v_1 = u = 1\,\text{m/s}$$

The first equation gives $v_1 = -(m_2/m_1)\,v_2$. Put that into the second: $v_2 + (m_2/m_1)\,v_2 = u$, so $v_2\,(1 + m_2/m_1) = u$. Divide by the bracket, then multiply top and bottom by $m_1$:

$$v_2 = \frac{m_1}{m_1 + m_2}\,u = \frac{28}{154.5} \times 1 \approx 0.18\,\text{m/s}, \qquad v_1 = -\frac{m_2}{m_1 + m_2}\,u \approx -0.82\,\text{m/s}$$

The guess holds. Both stages get the same impulse, in opposite directions, and the same impulse is a bigger change of velocity for the lighter body.
:::

```problem
id: separation-speed
level: 2
params:
  m1: {range: [20, 40], step: 2}
  m2: {range: [90, 150], step: 5}
  u: {range: [0.5, 2], step: 0.1}
derived:
  mt: m1 + m2
  v2: m1 / mt * u
  v1: m2 / mt * u
prompt: |
  Two stages of mass ${{m1}}\,\text{t}$ (first stage) and ${{m2}}\,\text{t}$ (upper stage) are pushed apart by pneumatic pushers and separate at a relative speed of ${{u}}\,\text{m/s}$. By how much does the speed of the **upper** stage change, in the frame in which they were initially at rest together?
answer: v2
unit: m/s
hints:
  - The total momentum doesn't change, so $m_1 v_1 + m_2 v_2 = 0$.
  - Taking the upper stage as moving forward, the relative speed is $v_2 - v_1 = u$.
solution: |
  We have two equations, $m_1 v_1 + m_2 v_2 = 0$ and $v_2 - v_1 = u$. Use the first to put $v_1$ in terms of $v_2$, substitute into the second, and solve:

  $$v_2 = \frac{m_1}{m_1 + m_2}\,u = \frac{ {{m1}} }{ {{mt}} } \times {{u}} = {{v2:3}}\,\text{m/s}$$

  The first stage recoils backward at ${{v1:3}}\,\text{m/s}$. As you'd expect, the heavier stage gets the smaller change in speed.
```

```problem
id: push-on-exhaust
type: self
level: 2
prompts:
  - |
    A critic says that a rocket can't work in the vacuum of space "because there is nothing to push against". Using momentum, explain how it does work, and say what, if anything, the air contributes.
  - |
    Explain, in terms of momentum and the third law, how a rocket accelerates in empty space, and why its exhaust has to leave in the opposite direction.
rubric:
  - The rocket ejects mass backward. The exhaust gains backward momentum, so by conservation the rocket gains an equal forward momentum.
  - Equivalently, the engine pushes the exhaust backward and by the third law the exhaust pushes the engine forward; the force pair acts between the rocket and its exhaust.
  - Nothing outside the rocket is needed. Air plays no part in the thrust. It only adds drag, so a rocket works better (and the engine more efficiently) in vacuum.
solution: |
  Before the burn, the rocket and its propellant are at rest together, and their total momentum is zero. The engine throws mass out the back at high speed, which gives the exhaust backward momentum. The total is still zero, so the rocket must have gained exactly as much momentum the other way, forward. Said with forces: the engine pushes the gas backward, and the gas pushes the engine forward. That third-law pair acts between the rocket and its own exhaust.

  Nothing else is needed. The air adds nothing to the thrust, only drag. That's why a rocket works in vacuum.
```

## A rocket, one throw at a time

Now let's turn the astronaut into a proper rocket. Give her a crate of identical wrenches, and have her throw them one after another, always in the same direction. Each throw makes her a little faster, and the obvious guess is that identical wrenches thrown the same way add identical amounts of speed. It's worth checking, though, because the answer leads to the [[rocket-equation|rocket equation]].

Take one throw. Say the total mass just before it is $M$, counting the wrench she's about to throw. The wrench has mass $\mu$, and it leaves at speed $u$ *relative to her*. That matters: her arm throws a wrench at the same speed compared with herself however fast she's already going, just as an engine's exhaust leaves at $v_e$ relative to the engine.

::figure[One throw, before and after. The total momentum stays zero, so the thrower's forward momentum equals the wrench's backward momentum; the wrench's speed $u$ is measured relative to the thrower.]{src="figures/momentum-impulse-one-throw.svg" alt="Two frames. Before: a thrower holding a wrench, total mass M, at rest. After: the thrower, mass M minus mu, moving forward at delta v, and the wrench, mass mu, moving backward; its speed relative to the thrower is u, so its velocity in the original frame is delta v minus u."}

:::think
Start her at rest and use conservation of momentum on that one throw. How much faster is she going afterward? Then think about the second wrench, identical to the first. Will it add more speed than the first one did, the same, or less?

---

Before the throw everything is at rest, so the total momentum is zero. After it, she has mass $M - \mu$ and moves forward at $\Delta v$. The wrench leaves at $u$ backward relative to her, so in our frame its velocity is $\Delta v - u$. The total momentum is still zero:

$$(M - \mu)\,\Delta v + \mu\,(\Delta v - u) = 0$$

Multiply out and the two $\mu\,\Delta v$ terms cancel, one with a minus sign and one with a plus:

$$M\,\Delta v - \mu\,\Delta v + \mu\,\Delta v - \mu u = 0 \quad\Longrightarrow\quad M\,\Delta v = \mu\,u \quad\Longrightarrow\quad \Delta v = \frac{\mu\,u}{M}$$

The middle form says it in words: the momentum the wrench carries off, measured relative to her, gets shared out over the whole mass $M$ that was there at the moment of the throw. The units work, kilograms times meters per second, divided by kilograms.

And that answers the second question. At the second throw she's lighter by one wrench, so $M$ is smaller, and the same wrench thrown at the same $u$ buys her **more** speed. Identical pieces of propellant are worth more the later they're thrown.
:::

You can try this in the figure below. You're on a sled on frictionless ice with a crate of propellant, and you choose how many pieces to cut it into.

::widget{name="discrete-rocket"}

:::example[Four throws]
You and the sled have a mass of 100 kg. You carry 300 kg of propellant in 4 equal pieces of 75 kg, and each one leaves at $u = 10\,\text{m/s}$ relative to you. What speed do you reach?

---

Each throw adds $\Delta v_k = \mu u/M_k$, where $M_k$ is the mass just before throw $k$. That's the 100 kg of you and the sled plus whatever pieces are still aboard, $M_k = 100 + 75(5 - k)$. The top of the fraction is the same every time, $\mu u = 75 \times 10 = 750$, so $\Delta v_k = 750/M_k$:

| throw $k$ | mass before, $M_k$ (kg) | gain, $750/M_k$ (m/s) |
|:--:|:--:|:--:|
| 1 | 400 | 1.88 |
| 2 | 325 | 2.31 |
| 3 | 250 | 3.00 |
| 4 | 175 | 4.29 |

Add them up and you're moving at $v = 11.5\,\text{m/s}$. The gains grow, as predicted.

What if we'd thrown it all at once? Then a single 300 kg throw has to push the whole 400 kg, and you get only $300 \times 10/400 = 7.5\,\text{m/s}$. Cut it into more and more pieces instead, and the total climbs toward $u\ln(m_0/m_f) = 10\ln 4 = 13.9\,\text{m/s}$, the dashed line in the figure.
:::

Where does a logarithm come from? Look at the sum. Each throw contributes $\mu u/M$, so the total is $u$ times a sum of $\mu/M$ over the throws. Now cut the propellant into very small pieces. Each $\mu$ becomes a sliver $dm$, $M$ runs smoothly from the starting mass $m_0$ down to the final mass $m_f$, and the sum turns into an integral:

$$u\sum_k \frac{\mu}{M_k} \;\longrightarrow\; u\int_{m_f}^{m_0} \frac{dm}{m} = u\ln\frac{m_0}{m_f}$$

An engine is exactly this limit. It throws its propellant out continuously, in pieces too small to count, so it reaches $v = u\ln(m_0/m_f)$. That's the [[rocket-equation|Tsiolkovsky rocket equation]], which the [Propulsion part](lesson:rocket-equation) of the course derives properly.

The sum with finite pieces always falls *short* of the integral, and you can see why from how we worked out each gain. We divided by the mass *before* the throw, which is the biggest the mass ever is while that piece is leaving. Thrown bit by bit, the same piece would push against a shrinking mass and buy a little more speed. So every finite throw gives some away, and bigger pieces give away more.

```problem
id: three-throws
level: 2
params:
  md: {range: [80, 200], step: 10}
  load: {choice: [1.5, 2, 3]}
  u: {range: [8, 15], step: 1}
derived:
  mp: load * md
  m0: md + mp
  mu: mp / 3
  ma: m0 - mu
  mb: m0 - 2 * mu
  k1: mu / m0
  k2: mu / (m0 - mu)
  k3: mu / (m0 - 2 * mu)
  v: u * (k1 + k2 + k3)
  lim: u * ln(m0 / md)
prompt: |
  You and your sled have a mass of ${{md}}\,\text{kg}$ and carry ${{mp}}\,\text{kg}$ of propellant in three equal pieces. You throw them one at a time, each leaving at ${{u}}\,\text{m/s}$ relative to you after the throw. Starting from rest, what is your final speed?
answer: v
unit: m/s
hints:
  - Each throw gives $\Delta v = \mu u / M$, where $M$ is the mass just before that throw, counting the piece you're about to throw.
  - The masses before the three throws are $m_0$, $m_0 - \mu$ and $m_0 - 2\mu$.
solution: |
  Each piece has mass $\mu = {{mp}}/3 = {{mu:4}}\,\text{kg}$, and you start with $m_0 = {{m0}}\,\text{kg}$. Each throw gives $\mu u/M$, with $M$ the mass just before it: $m_0$, then $m_0 - \mu$, then $m_0 - 2\mu$. Pull out the common factor $u\mu$ and add:

  $$v = u\,\mu\left(\frac{1}{ {{m0}} } + \frac{1}{ {{ma:4}} } + \frac{1}{ {{mb:4}} }\right) \approx {{v:3}}\,\text{m/s}$$

  Compare that with the continuous limit, $u\ln(m_0/m_f) = {{lim:3}}\,\text{m/s}$. Even three throws get you most of the way there.
```

```problem
id: one-big-throw
level: 3
params:
  L: {range: [1, 6], step: 0.5}
derived:
  single: L / (L + 1)
  limit: ln(1 + L)
  pct: 100 * single / limit
prompt: |
  You and your sled have mass $M_0$ and carry propellant of mass ${{L}}\,M_0$. If you throw all of it at once, at speed $u$ relative to you after the throw, you reach a certain speed. If you could throw it continuously, you would reach $u\ln(m_0/m_f)$. What percentage of the continuous result does the single throw achieve?
answer: pct
unit: "%"
hints:
  - For a single throw, $\Delta v = \mu u/M$ with $\mu = L M_0$ and $M = (1 + L) M_0$.
  - The continuous result is $u\ln(1 + L)$. The speed $u$ and the mass $M_0$ cancel in the ratio.
solution: |
  For the single throw, put $\mu = L M_0$ and $M = (1 + L) M_0$ into $\Delta v = \mu u/M$. The $M_0$ cancels, and $v_1 = u\,\dfrac{L}{1 + L} = u \times {{single:4}}$.

  For continuous throwing, $m_0/m_f = (1 + L)M_0/M_0 = 1 + L$, so $v_\infty = u\ln(1 + L) = u \times {{limit:4}}$.

  The $u$ cancels in the ratio:

  $$\frac{v_1}{v_\infty} = \frac{ {{single:4}} }{ {{limit:4}} } = {{pct:3}}\,\%$$

  Throwing everything at once wastes a big share of what the propellant could have given you. The trouble is that the one throw has to push the whole mass while all of the propellant is still on board. Throwing it in stages does better, and throwing it continuously does best. That's why an engine ejects mass steadily, and why a launch vehicle drops its empty tanks.
```

## The center of mass

A rocket and its exhaust, or a shell that bursts into fragments, is a lot of pieces going in a lot of directions, but one point moves simply however messy the pieces get. It's the **[[center-of-mass|center of mass]]**, the mass-weighted average position of all the pieces:

$$\mathbf{r}_{cm} = \frac{\sum m_i\,\mathbf{r}_i}{\sum m_i}$$

What makes this point worth having is how it moves. Call the total mass $M = \sum m_i$ and multiply it across:

$$M\,\mathbf{r}_{cm} = \sum m_i\,\mathbf{r}_i$$

Now differentiate with respect to time. The masses are constant, so each $\mathbf{r}$ just becomes a velocity:

$$M\,\mathbf{v}_{cm} = \sum m_i\,\mathbf{v}_i = \mathbf{P}$$

So the total momentum $\mathbf{P}$ is $M\mathbf{v}_{cm}$, as if all the mass moved along with the center of mass. Differentiate once more:

$$M\,\mathbf{a}_{cm} = \frac{d\mathbf{P}}{dt} = \sum_i \mathbf{F}_i$$

where $\mathbf{F}_i$ is the total force on piece $i$, since each piece obeys $\mathbf{F} = d\mathbf{p}/dt$ on its own. Some of those forces come from outside and some from the other pieces, and the ones from the other pieces come in third-law pairs that cancel in the sum. Only the external forces survive:

$$\Sigma\mathbf{F}_{\text{ext}} = M\mathbf{a}_{cm}$$

That's the second law for the whole system, as if it were one body sitting at its center of mass. The pieces can push and pull on each other as hard as they like, and the center of mass doesn't notice.

:::think
A firework shell is flying along a parabola. At the top of its arc it bursts into many fragments, which fly off in all directions. Ignoring the air, where is the center of mass of all the fragments a moment later?

---

Still on the original parabola, moving exactly as the shell would have moved if it hadn't burst. The explosion is internal: the pieces push on each other, and those pushes cancel in pairs. The only external force is gravity, and it pulls on the fragments with the same total $Mg$ it pulled on the shell with. So $\Sigma\mathbf{F}_{\text{ext}} = M\mathbf{a}_{cm}$ is the same equation before and after the burst, with the same solution. The fragments go every which way, and their average position carries on as though nothing had happened.

The same goes for a rocket and its exhaust. Taken together, in free space, their center of mass doesn't accelerate at all. The rocket goes one way and the exhaust the other, and the thrust is an *internal* force between the two of them.
:::

The prediction holds only until the first fragment hits the ground. From then on the ground pushes on that fragment, and that's an external force, so the center of mass leaves the parabola.

::figure[A shell bursts at the top of its arc. The fragments scatter, but their center of mass carries on along the original parabola.]{src="figures/momentum-impulse-firework.svg" alt="A dotted parabola of a firework shell. At the top the shell bursts into fragments that fly off in several directions; a moment later the fragments are spread out, and the marked center of mass of the fragments lies on the continuation of the original parabola."}

```problem
id: tether-meeting
level: 2
params:
  m1: {range: [60, 120], step: 5}
  m2: {range: [80, 150], step: 5}
  d: {range: [10, 40], step: 2}
derived:
  x: m2 * d / (m1 + m2)
  y: d - x
require: m1 != m2
prompt: |
  Two astronauts of mass ${{m1}}\,\text{kg}$ and ${{m2}}\,\text{kg}$ float at rest ${{d}}\,\text{m}$ apart. They pull on a rope between them until they meet. How far, in meters, does the first astronaut (${{m1}}\,\text{kg}$) travel?
answer: x
unit: m
hints:
  - The rope forces are internal, so the center of mass of the pair doesn't move.
  - Where is the center of mass, measured from the first astronaut?
solution: |
  Nothing outside the pair pushes on them, so their center of mass stays put, and that's where they'll meet. Put the first astronaut at $x = 0$ and the second at $x = {{d}}$. The center of mass is at

  $$x_{cm} = \frac{ {{m1}}(0) + {{m2}}({{d}}) }{ {{m1}} + {{m2}} } = {{x:3}}\,\text{m}$$

  So the first astronaut travels ${{x:3}}\,\text{m}$ and the second ${{y:3}}\,\text{m}$. The lighter one moves farther.
```

:::recap
- Impulse is the area under a force-time curve, and it equals the change of momentum: $\int F\,dt = \Delta p$. A motor's total impulse is the area under its thrust curve, and with a steady $v_e$, $I_t = m_p v_e$.
- With no external force, total momentum is conserved. Recoil, separation and docking all follow, and in each the lighter body gets the larger change of velocity.
- A rocket pushes on its own exhaust, not on the air. One throw of mass $\mu$ at relative speed $u$ gives $\Delta v = \mu u/M$, and each later throw is worth more because $M$ is smaller.
- Throwing the propellant in many small pieces approaches $u\ln(m_0/m_f)$, the rocket equation; one big throw gets much less.
- Internal forces never move the center of mass; only external forces do. In free space the center of mass of a rocket and its exhaust together doesn't accelerate.
:::
