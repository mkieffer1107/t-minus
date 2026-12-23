---
id: momentum-impulse
title: Momentum and Impulse
summary: Impulse, the conservation of momentum and the center of mass, and how they explain a rocket's motion where there's nothing to push against.
minutes: 85
prereqs:
  - newtons-laws
exercises:
  - newtons-laws
objectives:
  - Apply the impulse-momentum theorem to forces that vary in time
  - Use conservation of momentum for recoil, explosions and collisions
  - Compute total impulse from a thrust curve
  - Track the center of mass of a system of many pieces
practice:
  - leg-load-record
  - missing-piece
  - jet-hits-panel
  - which-motor
  - how-hard-to-dock
  - separation-too-soon
  - pump-it-across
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
A lot of people picture a rocket shoving its exhaust against the air, or against the launch pad. A Merlin 1D engine gives 845 kN at sea level. If that picture were right, what would its thrust do as the rocket climbs and the air runs out? And what do you think it really does?

---

It would fade away, and in vacuum there'd be none left. The real figure goes the other way: in vacuum the same engine gives 914 kN, more than it does on the ground. What a rocket pushes on is its own exhaust. The engine throws mass out the back, and by Newton's third law the exhaust pushes the engine forward. The air takes no part in this. If anything it gets in the way, because it presses back on the end of the nozzle (that's where the missing 69 kN went, as we'll see in the [thrust](lesson:thrust) lesson) and it adds drag.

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

So how much impulse is there in a tank of propellant? Say $v_e$ stays constant, but let the engine throttle up and down any way it likes, so that $\dot m$ keeps changing through the burn.

:::think
Find the total impulse of the whole burn, $I_t = \int F\,dt$, given that it burned a mass $m_p$ of propellant in a time $t_b$. Not everything I've just mentioned has to be in the answer.

```formula
lhs: I_t
answer: mp * ve
vars: [mp, ve, tb]
symbols: {mp: m_p, ve: v_e, tb: t_b}
catch:
  - answer: mp * ve * tb
    say: Check the units. You've counted the time twice, since the flow added up over the burn is already all of the propellant.
  - answer: mp * ve / tb
    say: That's the average thrust. The impulse is the thrust added up over the burn.
```

---

At every moment the thrust is $F = \dot m\,v_e$. The exhaust speed is the same all the way through, so it comes out of the integral, and what's left is kilograms per second added up over all the seconds. That's just all the propellant it burned, $m_p$:

$$I_t = \int F\,dt = v_e \int \dot m\,dt = m_p\,v_e$$

The burn time isn't in it, and neither is the throttle setting. Burn the propellant fast or slowly, evenly or in fits and starts, and it has the same push in it.
:::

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

```problem
id: leg-load-record
level: 1
params:
  m: {range: [500, 900], step: 50}
  v: {range: [2, 3], step: 0.1}
  hold: {range: [0.18, 0.26], step: 0.02}
  up: {range: [0.7, 1.4], step: 0.1}
derived:
  T: hold + 0.1
  eff: hold + 0.05
  F: round(m * (v + up + 9.81 * T) / eff / 1000, 1)
  t2: 0.05 + hold
  J: F * 1000 * eff
  Jg: m * 9.81 * T
  dp: J - Jg
  dv: dp / m
  vb: dv - v
  wrong: J / m - v
prompt: |
  This one is half done, and you finish it.

  To test its legs, a small lander of ${{m}}\,\text{kg}$ is dropped onto a concrete pad. It touches down at ${{v}}\,\text{m/s}$. The pad records the force it pushes up with: this rises in a straight line from zero to ${{F}}\,\text{kN}$ in the first $0.05\,\text{s}$, stays there until ${{t2:.2f}}\,\text{s}$, and falls in a straight line to zero at ${{T:.2f}}\,\text{s}$. A lander at rest would press on the pad, so when the force is zero it must have left the ground again. How fast was it going upward then?

  **First,** the impulse from the pad is the area under the record. That's a rectangle with a triangle at each end:

  $$J = {{F}} \times 1{,}000 \times ({{hold:.2f}} + \tfrac12 \times 0.05 + \tfrac12 \times 0.05) = {{J:4}}\,\text{N·s}$$

  **Second,** the pad isn't the only thing that was pushing or pulling on the lander during those ${{T:.2f}}\,\text{s}$. Go on from there.
answer: vb
unit: m/s
tolerance: 0.05
hints:
  - What impulse did gravity deliver in the same time?
  - The two impulses together give the change of velocity. It came in going *down* at ${{v}}\,\text{m/s}$.
solution: |
  Gravity pulled down the whole time, and its impulse is its force times ${{T:.2f}}\,\text{s}$:

  $$m g T = {{m}} \times 9.81 \times {{T:.2f}} \approx {{Jg:4}}\,\text{N·s}$$

  What's left over, ${{J:4}} - {{Jg:4}} \approx {{dp:4}}\,\text{N·s}$ upward, is the lander's change of momentum. Divide by its mass and the velocity changed by

  $$\Delta v = \frac{ {{dp:4}} }{ {{m}} } \approx {{dv:3}}\,\text{m/s}$$

  Of that, ${{v}}\,\text{m/s}$ went into stopping the fall, and the rest sent it back up at ${{vb:.2f}}\,\text{m/s}$. Leave gravity out and you'd get ${{wrong:.1f}}\,\text{m/s}$, faster than it came down, which no leg could do by itself.
```

```problem
id: which-motor
level: 3
params:
  m: {range: [1.2, 2], step: 0.1}
  Fa: {range: [80, 115], step: 5}
  ta: {range: [0.8, 1.1], step: 0.1}
  Fb: {range: [26, 42], step: 1}
  tb: {range: [2.4, 3.2], step: 0.1}
  nmax: {choice: [5, 6, 7]}
derived:
  Ja: Fa * (ta - 0.1)
  Jb: Fb * (tb - 0.1)
  na: Fa / (m * 9.81)
  nb: Fb / (m * 9.81)
  ga: 9.81 * ta
  gb: 9.81 * tb
  va: Ja / m - ga
  vb: Jb / m - gb
  ok: if(na < nmax, 1, 0)
  ans: if(ok == 1, va, vb)
require:
  - Jb > 1.05 * Ja
  - va > vb + 4
  - vb > 15
  - nb > 1.5
  - nb < nmax - 0.5
  - abs(na - nmax) > 0.35
prompt: |
  You're choosing a motor for a small rocket that carries an electronics package straight up. With either motor in it the rocket's mass is about ${{m:.1f}}\,\text{kg}$, and it hardly changes during the burn. The maker of the electronics says they'll stand a load of ${{nmax}}\,g_0$ and no more. These are the records from the test stand. In both, the thrust rises in a straight line over the first $0.1\,\text{s}$, holds steady, and falls in a straight line to zero over the last $0.1\,\text{s}$.

  | Motor | Steady thrust | Thrust is zero again at |
  |:--:|:--:|:--:|
  | A | ${{Fa}}\,\text{N}$ | ${{ta:.1f}}\,\text{s}$ |
  | B | ${{Fb}}\,\text{N}$ | ${{tb:.1f}}\,\text{s}$ |

  You want as much speed as possible at the end of the burn, without breaking the electronics. Pick the motor, and answer with the speed the rocket has when that motor burns out. Leave out the air.
answer: ans
unit: m/s
tolerance: 0.035
hints:
  - Each record gives you an impulse. But the motor isn't the only thing acting on the rocket while it burns.
  - What the electronics feel is the thrust over the weight, the [g-load](lesson:newtons-laws).
solution: |
  Start with what each motor has to give. The area under each record is the steady thrust times the burn time less $0.1\,\text{s}$ (each of the two ramps counts for half its length):

  $$I_A = {{Fa}} \times ({{ta:.1f}} - 0.1) = {{Ja:4}}\,\text{N·s}, \qquad I_B = {{Fb}} \times ({{tb:.1f}} - 0.1) = {{Jb:4}}\,\text{N·s}$$

  B has more push in it, and it would be the better motor in empty space. But we're going straight up, and gravity takes away $9.81\,\text{m/s}$ in every second of the burn:

  $$v_A = \frac{ {{Ja:4}} }{ {{m:.1f}} } - 9.81 \times {{ta:.1f}} \approx {{va:3}}\,\text{m/s}, \qquad v_B = \frac{ {{Jb:4}} }{ {{m:.1f}} } - 9.81 \times {{tb:.1f}} \approx {{vb:3}}\,\text{m/s}$$

  So A is faster. Will the electronics stand it? They feel the thrust over the weight, which is ${{Fa}}/({{m:.1f}} \times 9.81) \approx {{na:2}}$ with A and ${{nb:2}}$ with B, and the limit is ${{nmax}}$. If A is under it, fly A. If not, it has to be B, and the speed is ${{ans:3}}\,\text{m/s}$ for the one you can fly.

  I've counted gravity for the whole burn, though for the first few hundredths of a second the pad is still holding the rocket up. That's worth a third of a meter per second at most.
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

Call the second stage's change of velocity $v_2$ (forward) and the first stage's $v_1$ (backward, so it'll come out negative). We don't know how hard the pushers push or for how long, and it doesn't matter, because whatever they do to one stage they do to the other the opposite way. So we have two facts. Momentum is conserved, and the two velocities differ by the relative speed $u$:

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

```problem
id: how-hard-to-dock
level: 2
params:
  Ms: {choice: [410, 420, 430]}
  m: {range: [7, 16], step: 0.5}
  dv: {choice: [1, 1.5, 2, 2.5]}
  vmin: {range: [40, 90], step: 5}
derived:
  Mt: Ms + m
  vmax: dv * Mt / m
  room: vmax - vmin
require: [abs(room) > 4, vmax > 35, vmax < 150]
prompt: |
  A cargo ship of ${{m}}\,\text{t}$ is going to dock with a space station of ${{Ms}}\,\text{t}$. It drifts in with its engines off, the latches in the port close, and from then on the two move as one.

  There are two demands on how fast it comes in. The makers of the port say the latches won't close reliably below ${{vmin}}\,\text{mm/s}$. And somebody on the station is growing a crystal, which will be spoiled if the station's velocity changes by more than ${{dv}}\,\text{mm/s}$.

  How much room is there between the fastest approach the crystal can take and the slowest the latches can? Make the answer negative if no speed suits both.
answer: room
unit: mm/s
abs: 0.6
hints:
  - Watch from the station as it was before the ship arrived. What's the total momentum?
  - After the latches close, that momentum belongs to the ship and the station together.
solution: |
  Watch from a frame that moves with the station before the ship arrives, so that the ship has all the momentum. Whatever the latches and springs do, they push the ship and the station equally hard, so the momentum $mv$ is still there afterward, shared by both:

  $$mv = (M + m)\,\Delta v$$

  The station was at rest in this frame, so $\Delta v$ is the change the crystal feels. Its limit sets the fastest approach:

  $$v_{\max} = \Delta v\,\frac{M + m}{m} = {{dv}} \times \frac{ {{Mt}} }{ {{m}} } \approx {{vmax:.1f}}\,\text{mm/s}$$

  The latches need at least ${{vmin}}\,\text{mm/s}$, so the room between the two is ${{vmax:.1f}} - {{vmin}} \approx {{room:.1f}}\,\text{mm/s}$.

  A negative number means that no approach suits both, and the crystal has to be finished before the ship comes or grown again after it. When it's positive it's still only a few centimeters per second at best, and the ship has to hit that window after chasing the station at nearly $8\,\text{km/s}$. Notice also what a heavier ship does. It has to come in more slowly for the same jolt, and the latches don't care how heavy it is, so the window closes.
```

```problem
id: missing-piece
level: 2
params:
  m3: {range: [200, 500], step: 20}
  m1: {range: [1100, 1900], step: 50}
  m2: {range: [500, 1000], step: 50}
  v1: {range: [3, 9], step: 0.5}
  v2: {range: [5, 14], step: 0.5}
derived:
  M: m1 + m2 + m3
  p1: m1 * v1
  p2: m2 * v2
  p: hypot(p1, p2)
  v3: p / m3
  km: v3 * 3.6
prompt: |
  A dead upper stage of ${{M}}\,\text{kg}$ has burst in orbit, probably because of propellant left in its tanks. Radar has found two large pieces. Measured from where the stage would have been, one of ${{m1}}\,\text{kg}$ is moving forward along the orbit at ${{v1}}\,\text{m/s}$, and one of ${{m2}}\,\text{kg}$ is moving straight up, away from the Earth, at ${{v2}}\,\text{m/s}$. The masses come from the drawings.

  Nothing else has been found, and the people who have to warn other satellites want to know what to look for. If the rest of the stage is in one piece, how fast is it moving, measured the same way?
answer: v3
unit: m/s
hints:
  - Before it burst, what was the stage's momentum in this frame?
  - Momentum is a vector, and the two pieces you know about are moving at right angles.
solution: |
  We don't know anything about the burst itself, but every push in it was one part of the stage on another. So the total momentum is what it was before, and in the frame that moves with the old stage that's zero. The third piece has to cancel the other two.

  Its mass is what's unaccounted for, ${{M}} - {{m1}} - {{m2}} = {{m3}}\,\text{kg}$. The other two carry ${{m1}} \times {{v1}} = {{p1:int}}\,\text{kg·m/s}$ forward and ${{m2}} \times {{v2}} = {{p2:int}}\,\text{kg·m/s}$ upward, so it must carry that much backward and that much down:

  $$v_3 = \frac{\sqrt{ {{p1:int}}^2 + {{p2:int}}^2 }}{ {{m3}} } \approx {{v3:3}}\,\text{m/s}$$

  So look behind and below, for something small going much faster than the pieces you've found. If the rest is really in several pieces, this is the velocity of their center of mass, and some of them will be faster still.
```

```problem
id: jet-hits-panel
type: self
level: 2
prompt: |
  A satellite's thruster gives $10\,\text{N}$ on the test stand. When it's mounted, its jet turns out to hit one of the satellite's own solar panels square on, a meter behind the nozzle. A colleague isn't worried: "The gas has already left the engine by then, so the thrust is the same. The panel will only get warm."

  Write the reply. What force does the satellite as a whole feel, and why? What would it feel if the gas bounced straight back off the panel? And what would you do about it?
rubric:
  - The engine does still get its 10 N forward, but the gas pushes the panel backward as the panel stops it
  - If the gas is stopped and spreads out sideways, the two cancel and the net force is about zero; if it bounces back, the net force points backward, up to about 10 N
  - The general reason is that the satellite gains only the momentum that the gas finally carries away from it
  - A sensible remedy, such as moving or tilting the thruster, or turning the panel edge-on, with the loss worked out or measured
solution: |
  The engine doesn't know the panel is there, and it's still pushed forward with $10\,\text{N}$. But the panel is part of the satellite too. The jet arrives with $10\,\text{N·s}$ of backward momentum every second, and if the panel stops it and the gas spreads out sideways, all of that momentum has gone into the panel. That's $10\,\text{N}$ backward, and the satellite feels nothing at all.

  If the gas bounced straight back at the speed it came with, the panel would have to stop it and then throw it forward again. That's $20\,\text{N}$ backward on the panel against $10\,\text{N}$ forward on the engine, so the satellite would go the wrong way.

  You can see both without thinking about the engine or the panel. Draw a line around the whole satellite and look at the gas that crosses it. Whatever momentum the gas carries off, the satellite gets the opposite. Gas that leaves sideways in all directions carries none.

  I'd move the thruster or tilt it so that the jet clears the panel. Tilting costs a little, because only the component along the direction we want counts: at $20^\circ$ we'd still have $10\cos 20^\circ \approx 9.4\,\text{N}$. I'd also remember that a jet spreads out in vacuum, so its edge may still brush the panel, and ask for that to be checked.
```

```problem
id: separation-too-soon
level: 3
params:
  F0: {range: [300, 400], step: 10}
  tau: {range: [0.24, 0.4], step: 0.02}
  m1: {range: [1.8, 3], step: 0.2}
  ts: {range: [0.6, 1.2], step: 0.1}
  u: {range: [1, 3], step: 0.5}
derived:
  J0: F0 * tau
  x: ts / tau
  J: J0 * exp(-x)
  w: J / m1
  half: u / 2
  Jmax: m1 * half
  q: J0 / Jmax
  wait: tau * ln(q)
require: [w > 1.2 * u, w < 8]
prompt: |
  When an engine is told to shut down, its thrust doesn't stop at once. The propellant already in the pipes and the chamber goes on burning, and the thrust dies away roughly as $F_0\,e^{-t/\tau}$, where $t$ is the time since the command. That matters at stage separation. If a first stage is let go while its engine is still pushing a little, it can run into the stage it has just let go of.
steps:
  - ask: |
      The stages separate at a time $t$ after the command. How much impulse does the engine still have to deliver, from then on?
    lhs: J
    answer: F0 * tau * exp(-t / tau)
    vars: {F0: [1, 5], tau: [0.5, 2], t: [0.5, 3]}
    symbols: {F0: F_0, tau: \tau}
    catch:
      - {answer: F0 * tau * (1 - exp(-t / tau)), say: "That's what it delivered before the stages parted. You want what's still to come."}
      - {answer: F0 * exp(-t / tau), say: "That's the thrust at the moment they part, in newtons. Add it up over the time that follows."}
      - {answer: F0 * tau, say: "That's everything after the command. Some of it was spent before the stages parted."}
    hints:
      - Impulse is the area under the thrust curve. From where to where?
    solution: |
      It's the area under the curve from $t$ onward. The thrust gets as small as you like, so take the integral all the way out:

      $$J = \int_t^\infty F_0\,e^{-t'/\tau}\,dt' = F_0\,\tau\,e^{-t/\tau}$$

      Look at $t = 0$. The whole tail is worth $F_0\tau$, the same as full thrust for one more time constant.
  - ask: |
      A first stage of ${{m1:.1f}}\,\text{t}$, nearly empty, has an engine with $F_0 = {{F0}}\,\text{kN}$ and $\tau = {{tau:.2f}}\,\text{s}$. The stages part ${{ts:.1f}}\,\text{s}$ after the command. How much speed does the engine give the first stage after that?
    answer: w
    unit: m/s
    tolerance: 0.03
    hints:
      - The upper stage isn't attached anymore, so all of that impulse goes into the first stage.
    solution: |
      The impulse left over is

      $$J = {{F0}} \times {{tau:.2f}} \times e^{-{{ts:.1f}}/{{tau:.2f}} } \approx {{J:4}}\,\text{kN·s}$$

      and it all goes into the first stage, ${{J:4}}/{{m1:.1f}} \approx {{w:3}}\,\text{m/s}$. (Kilonewton-seconds over metric tons are meters per second.)
  - ask: |
      The pushers drive the stages apart at ${{u}}\,\text{m/s}$, and the upper stage coasts for a while before its engine lights. So the first stage would catch up and hit it. How long after the command should the separation wait, if the leftover thrust is to be worth no more than half of what the pushers give?
    answer: wait
    unit: s
    tolerance: 0.03
    hints:
      - Turn the first formula around. What impulse is allowed?
    solution: |
      Half of what the pushers give is ${{half}}\,\text{m/s}$, so the leftover impulse may be at most ${{m1:.1f}} \times {{half}} = {{Jmax}}\,\text{kN·s}$. Set $F_0\tau\,e^{-t/\tau}$ equal to that, take the logarithm, and solve for the time:

      $$t = \tau \ln\frac{F_0\,\tau}{J} = {{tau:.2f}} \times \ln\frac{ {{J0:4}} }{ {{Jmax}} } \approx {{wait:3}}\,\text{s}$$

      It isn't much longer, because the tail dies away exponentially. This has happened for real. On the third flight of the Falcon 1, in August 2008, the first stage's new engine pushed for a little longer after shutdown than expected, and the stage ran into the second stage just after they had parted. The next flight waited longer before separating, and it reached orbit.
```

## A rocket, one throw at a time

Now let's turn the astronaut into a proper rocket. Give her a crate of identical wrenches, and have her throw them one after another, always in the same direction. Each throw makes her a little faster, and the obvious guess is that identical wrenches thrown the same way add identical amounts of speed. It's worth checking, though, because the answer leads to the [[rocket-equation|rocket equation]].

Take one throw. Say the total mass just before it is $M$, counting the wrench she's about to throw. The wrench has mass $\mu$, and it leaves at speed $u$ *relative to her*. That matters: her arm throws a wrench at the same speed compared with herself however fast she's already going, just as an engine's exhaust leaves at $v_e$ relative to the engine.

::figure[One throw, before and after. The total momentum stays zero, so the thrower's forward momentum equals the wrench's backward momentum; the wrench's speed $u$ is measured relative to the thrower.]{src="figures/momentum-impulse-one-throw.svg" alt="Two frames. Before: a thrower holding a wrench, total mass M, at rest. After: the thrower, mass M minus mu, moving forward at delta v, and the wrench, mass mu, moving backward; its speed relative to the thrower is u, so its velocity in the original frame is delta v minus u."}

:::think
Start her at rest and use conservation of momentum on that one throw. How much faster is she going afterward? Then think about the second wrench, identical to the first. Will it add more speed than the first one did, the same, or less?

```formula
lhs: \Delta v
answer: mu * u / M
vars: [mu, u, M]
symbols: {mu: \mu}
catch:
  - answer: mu * u / (M - mu)
    say: Close. That takes u as the wrench's speed seen by somebody standing still. It's measured from her, and by then she's moving.
  - answer: mu * u / (M + mu)
    say: M is the mass before the throw, and it already counts the wrench.
```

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

```problem
id: pump-it-across
level: 2
params:
  dt: {range: [100, 130], step: 5}
  ds: {range: [100, 130], step: 5}
  load: {range: [200, 500], step: 20}
  mp: {range: [60, 150], step: 10}
  L: {range: [30, 50], step: 1}
derived:
  M: dt + ds + load
  x: mp * L / M
  dry: dt + ds
  wrong: mp * L / dry
prompt: |
  A tanker and a ship are docked end to end in orbit, with nothing else touching them and all their thrusters off. Empty, the tanker is ${{dt}}\,\text{t}$ and the ship is ${{ds}}\,\text{t}$. The tanker has ${{load}}\,\text{t}$ of propellant aboard, and the ship has none. Now ${{mp}}\,\text{t}$ is pumped across, which moves it ${{L}}\,\text{m}$ along the pair, from the middle of one tank to the middle of the other.

  A small inspection craft is floating beside the docking port, with its camera pointed at the seal. How far will the port have moved from in front of the camera by the time the pumping is done?
answer: x
unit: m
hints:
  - The pumps push the propellant one way. What happens to the rest?
  - No outside force acts on the pair, so there's one point that can't move.
solution: |
  Everything that pushes here is inside the pair, so its center of mass stays where it is, just as the camera does. The propellant goes one way and the hulls must go the other, by just enough to leave the balance point alone.

  Say the hulls, and all the propellant that isn't pumped, move back by $x$. The pumped propellant moves ${{L}}\,\text{m}$ relative to the hulls, so it goes forward by only ${{L}} - x$. For the center of mass to stay put, ${{mp}}\,({{L}} - x) = ({{M}} - {{mp}})\,x$, and so

  $$x = \frac{ {{mp}} \times {{L}} }{ {{M}} } \approx {{x:3}}\,\text{m}$$

  where ${{M}}\,\text{t}$ is everything: both hulls and all of the propellant. (Leave the propellant out of that and you get ${{wrong:3}}\,\text{m}$.) The hulls stop as soon as the liquid does, so nothing is left drifting. But the inspection craft had better know that it's going to happen.
```

:::recap
- Impulse is the area under a force-time curve, and it equals the change of momentum: $\int F\,dt = \Delta p$. A motor's total impulse is the area under its thrust curve, and with a steady $v_e$, $I_t = m_p v_e$.
- With no external force, total momentum is conserved. Recoil, separation and docking all follow, and in each the lighter body gets the larger change of velocity.
- A rocket pushes on its own exhaust, not on the air. One throw of mass $\mu$ at relative speed $u$ gives $\Delta v = \mu u/M$, and each later throw is worth more because $M$ is smaller.
- Throwing the propellant in many small pieces approaches $u\ln(m_0/m_f)$, the rocket equation; one big throw gets much less.
- Internal forces never move the center of mass; only external forces do. In free space the center of mass of a rocket and its exhaust together doesn't accelerate.
:::
