---
id: newtons-laws
title: Newton's Laws and Free-Body Diagrams
summary: Forces, free-body diagrams and the thrust-to-weight ratio, why a rocket's thrust must exceed its weight, and why the crew feels heavier as the propellant runs out.
minutes: 85
prereqs:
  - vectors-kinematics
exercises:
  - vectors-kinematics
objectives:
  - Draw a free-body diagram and write Newton's second law in components
  - Tell mass from weight and compute apparent weight (g-load)
  - Compute liftoff acceleration from the thrust-to-weight ratio
  - Tell inertial frames from accelerating ones, and say what an accelerometer reads in each
practice:
  - thrust-on-the-stand
  - hopper-hover
  - release-or-abort
  - when-to-throttle
  - escape-motor
  - propellant-afloat
  - axis-accelerometer
terms:
  - free-body-diagram
  - newtons-second-law
  - weight
  - thrust-to-weight-ratio
  - g-load
  - inertial-frame
  - normal-force
notes: "Widget free-body-rocket (existing). Rocket on the pad: T/W, a = g(T/W - 1). Astronaut g-load during ascent grows as propellant burns.
  Widget: free-body diagram of a rocket with thrust/weight/drag arrows and resulting acceleration. Include a
  problem on a hold-down clamp force."
---

When the engines of a Falcon 9 light, for a moment nothing moves. Clamps at the base hold the vehicle down on the pad while the computers check that all nine engines are healthy. All that time the engines are pushing up with about 7,600 kN and the weight is pulling down with about 5,400 kN, and the clamps are carrying the difference. The rocket starts to rise only when they let go.

The ratio of those two forces is the first number a launch-vehicle designer asks for, because if it's below one the rocket never leaves the pad. You've met Newton's laws before, so I'm not going to teach them again. What I want from them here is one skill: look at a rocket, write down every force acting on it, and work out from those forces what the rocket does.

## Forces on a rocket, one picture

Here are the three laws in the form we'll use them. The first says a body keeps its velocity unless a net force acts on it. The second is $\Sigma\mathbf{F} = m\mathbf{a}$: the net force equals the mass times the acceleration. It's a vector equation, so it's really one equation for each component, and that's how we'll always use it. The third says that if A pushes on B, then B pushes on A with an equal and opposite force.

The third law is where people trip. The two forces in the pair act on *different* bodies. So they can never cancel each other in one free-body diagram, because only one of them is acting on the body you've drawn.

The second law is the one that does the work, and the way to use it without fooling yourself is a [[free-body-diagram]]. It's a small routine, and it's worth going through every time. First choose the body you want to analyze, and only that body, and draw it as a simple shape. Then draw every force acting **on** it, and none of the forces it exerts on anything else, each one labeled with a name and a direction. Pick axes, usually along the direction of motion and across it. Finally write $\Sigma F = ma$ along each axis and solve.

For a rocket in flight the list of forces is short. **Thrust** $F$ acts along the axis of the body. **Weight**, $W = mg$, acts toward the center of the Earth. **Drag**, the aerodynamic force, opposes the motion through the air. On the pad there are two more: the [[normal-force]] of the ground pushing up and, if the vehicle is held by hold-down clamps, the force of the clamps.

The figure goes through the routine for a vehicle held on the pad with its engines running. On the left is the scene, with everything that touches the vehicle: the clamps, which hold it to the pad, and the exhaust. On the right we've cut the vehicle free of both and put in, for each thing it touched, the force that thing exerts on it. The exhaust becomes the thrust. The clamps become a downward pull. And the Earth, which touches nothing but pulls on every part, becomes the weight. The vehicle pushes back on the gas and pulls on the clamps, of course, but those forces act on the gas and on the clamps, so they stay out of our drawing.

::figure[To draw a free-body diagram, cut the chosen body free. Left, the vehicle on the pad; right, the same vehicle alone, with the thrust, the weight and the clamp force acting on it.]{src="figures/newtons-laws-cut-free.svg" alt="Left, a rocket standing on a launch pad, held by clamps at its base, with exhaust coming from the engine. Right, the same rocket drawn alone with three force arrows: thrust F up at the engine, weight W down from the center of mass, and the clamp force H down at the base."}

:::note
A rocket's mass changes as it burns, so you have to be a little careful with $\mathbf{F} = m\mathbf{a}$. It gives the right answer if we treat the thrust as an external force that the exhaust applies to the vehicle, and use the vehicle's *current* mass for $m$: $m(t)\,\dot{\mathbf{v}} = \mathbf{F}_{\text{thrust}} + \mathbf{F}_{\text{other}}$. Later lessons show where thrust comes from. Here we take it as a given force.
:::

There's one more condition on all of this. Newton's laws hold in an [[inertial-frame]], a frame that is neither accelerating nor rotating. Is the ground one? Not exactly, since it turns with the Earth. But how much does that matter? At the equator the ground's centripetal acceleration is $\omega^2 R \approx 0.034\,\text{m/s}^2$, about 0.35% of $g$, so for the first minutes of a launch we can treat the ground as inertial. In a frame that really is accelerating, like the cabin of a rocket, the laws only work if you add extra, fictitious forces, and [circular motion and rotating frames](lesson:circular-motion) deals with those.

```problem
id: thrust-on-the-stand
level: 1
params:
  M: {range: [60, 120], step: 5}
  tw: {range: [1.3, 1.6], step: 0.05}
  t: {range: [40, 100], step: 10}
derived:
  mdot: round(tw * M * 9.807 * 1000 / 2800, -1)
  bk: mdot * t
  burned: bk / 1000
  now: M - burned
  W: now * 9.807
  P: round(tw * M * 9.807 - W)
  F: P + W
  F0: P + M * 9.807
require: burned < 0.7 * M
prompt: |
  This one is half done, and you finish it.

  A rocket stage is bolted upright to a test stand and fired. Load cells in the bolts measure the force between the stage and the stand. With its tanks full the stage has a mass of ${{M}}\,\text{t}$, and the engine uses ${{mdot}}\,\text{kg/s}$ of propellant. The record shows that ${{t}}\,\text{s}$ after ignition the stage was pulling upward on the bolts with ${{P}}\,\text{kN}$. What was the engine's thrust at that moment?

  **First,** cut the stage free and draw the forces on it: the thrust $F$ up, the weight $W$ down, and the bolts. The stage pulls up on the bolts, so by the third law they pull down on the stage, with $P = {{P}}\,\text{kN}$.

  **Second,** the stage isn't going anywhere, so the forces balance: $F = P + W$.

  **Third,** you need $W$. The rest is yours.
answer: F
unit: kN
hints:
  - The weight you want is the one at that moment. What has the engine been doing for ${{t}}\,\text{s}$?
  - With the mass in metric tons, multiplying by $9.807\,\text{m/s}^2$ gives the weight in kN.
solution: |
  The weight isn't what it was at ignition. In ${{t}}\,\text{s}$ the engine has used ${{mdot}} \times {{t}} = {{bk:int}}\,\text{kg}$ of propellant, so the stage is down to ${{M}} - {{burned}} = {{now}}\,\text{t}$, and

  $$W = {{now}} \times 9.807 \approx {{W:4}}\,\text{kN}, \qquad F = {{P}} + {{W:4}} \approx {{F:4}}\,\text{kN}$$

  With the full tanks' weight you'd have gotten about ${{F0:4}}\,\text{kN}$, and the engine would have seemed to get stronger through the test when its thrust was steady.
```

## Thrust-to-weight: does it fly?

Look at the rocket just off the pad, pointing straight up, before there's any drag to speak of. Only two forces act on it, the thrust up and the weight down. Take up as positive and the second law says $F - W = ma$. We'd like the acceleration, and we'd like it to depend on as little as possible.

:::think
The mass and the weight aren't two separate facts about the rocket. Use that to get rid of the mass, and write the acceleration from $F$, $W$ and $g$ alone. Then look at which combination of $F$ and $W$ matters.

```formula
lhs: a
answer: g * (F / W - 1)
vars: [F, W, g]
catch:
  - answer: g * F / W
    say: That's what the engines give. The weight still has to come off.
  - answer: (F - W) / g
    say: The mass is W/g, and you're dividing by it. Where does the g end up?
  - answer: F / W - 1
    say: That's a pure number, and an acceleration isn't one.
```

---

Divide through by $m$, and remember that $W = mg$, so $W/m$ is just $g$. That leaves $a = F/m - g$. Now write $F/m$ as $g$ times $F/(mg)$, which is $g$ times $F/W$, and pull out the $g$:

$$F - W = m\,a \qquad\Longrightarrow\qquad a = \frac{F}{m} - g = g\left(\frac{F}{W} - 1\right)$$
:::

So one number matters, and it has popped out by itself. $F/W$ is the [[thrust-to-weight-ratio]], the thrust divided by the *current* weight, and the acceleration depends on nothing else. If $F/W$ is less than 1 the acceleration comes out negative, which really means the vehicle stays sitting on the pad (the pad pushes up whatever the engines don't). At $F/W = 2$ it accelerates upward at exactly $g$. Just above 1 it does lift off, but slowly, and a slow climb is wasteful: every second the rocket spends hanging there, it's burning propellant only to hold itself up against gravity. We'll put a number on that cost in the [Δv budgets lesson](lesson:delta-v-budgets).

:::example[Falcon 9 at liftoff]
The thrust is $7{,}607\,\text{kN}$ and the liftoff mass $549\,\text{t}$. Find $F/W$, the upward acceleration, and the force carried by the hold-down clamps if the engines reach full thrust before release.

---

The weight is $W = m g_0 = 549{,}000 \times 9.80665 \approx 5.384\times10^{6}\,\text{N}$, or $5{,}384\,\text{kN}$, so

$$\frac{F}{W} = \frac{7{,}607}{5{,}384} \approx 1.41$$

and the acceleration is

$$a = g_0\left(\frac{F}{W} - 1\right) = 9.80665 \times 0.413 \approx 4.05\,\text{m/s}^2$$

We can check that the other way around: $a = F/m - g = 13.86 - 9.81 = 4.05$. Good.

Now the clamps. Nobody has told us anything about them, but we know what the rocket is doing. Before release it isn't moving, so $a = 0$ and the forces on it have to balance. Call the clamp force $H$, pulling *down*:

$$F - W - H = 0 \qquad\Longrightarrow\qquad H = F - W = 7{,}607 - 5{,}384 \approx 2{,}220\,\text{kN}$$

That's the weight of roughly 226 metric tons, and the pad has to hold it. Then look at what happens at release. The same 2,220 kN that the clamps were holding back is suddenly the net force on the vehicle, and it accelerates 549 t at $4.05\,\text{m/s}^2$. (These figures are approximate. In a real launch the thrust ramps up, and the computers choose the moment of release.)
:::

A launch vehicle usually leaves the pad with $F/W$ somewhere between about 1.2 and 1.5. Why not more? A higher value gets the vehicle off the pad and out of the dense air sooner, but it needs more structure to carry the load, and it pushes the payload through higher accelerations. The same [Δv budgets lesson](lesson:delta-v-budgets) weighs one against the other.

```problem
id: liftoff-acceleration
level: 1
quick: true
params:
  F: {range: [1500, 8000], step: 100}
  m: {range: [120, 600], step: 10}
derived:
  tw: F / (m * g0)
  a: F / m - g0
require: tw > 1.1 && tw < 2.2
prompts:
  - |
    A rocket of mass ${{m}}\,\text{t}$ lights engines that give ${{F}}\,\text{kN}$ of thrust. Ignoring drag, what is its initial upward acceleration?
  - |
    At liftoff a vehicle of mass ${{m}}\,\text{t}$ is pushed by ${{F}}\,\text{kN}$. Find its upward acceleration in m/s².
answer: a
unit: m/s²
hint: With the mass in metric tons and the force in kN, $F/m$ comes out directly in m/s².
solution: |
  Thrust per unit mass, minus the $g$ that the weight takes away:

  $$a = \frac{F}{m} - g = \frac{ {{F}} }{ {{m}} } - 9.807 \approx {{a:3}}\,\text{m/s}^2$$

  The thrust-to-weight ratio is $F/(mg) = {{tw:3}}$, so you'd get the same answer from $a = g(F/W - 1)$.
```

```problem
id: hold-down-force
level: 2
params:
  F: {range: [2500, 8000], step: 100}
  m: {range: [150, 550], step: 10}
derived:
  W: m * g0
  H: F - W
require: H > 300 && F < 2 * W
prompts:
  - |
    A launch vehicle of mass ${{m}}\,\text{t}$ is held on the pad by clamps while its engines run at ${{F}}\,\text{kN}$. What downward force, in kN, do the clamps apply?
  - |
    Before release, a rocket of ${{m}}\,\text{t}$ stands motionless with its engines at a full thrust of ${{F}}\,\text{kN}$. How large is the force that the hold-down clamps exert on it?
answer: H
unit: kN
hints:
  - The rocket isn't accelerating, so the forces on it add up to zero.
  - The thrust points up. The weight and the clamp force both point down.
solution: |
  First the weight: $W = {{m}} \times 9.80665 = {{W:4}}\,\text{kN}$.

  The vehicle is standing still, so the forces on it balance, $F - W - H = 0$, and

  $$H = {{F}} - {{W:4}} = {{H:.0f}}\,\text{kN}$$

  The pad structure has to be built to carry this load. It disappears the instant the clamps let go, and the same force then accelerates the rocket.
```

```problem
id: release-or-abort
level: 2
params:
  m: {range: [280, 560], step: 10}
  a0: {range: [1.2, 4.2], step: 0.1}
  lim: {choice: [2.5, 3]}
derived:
  H: round(m * a0, -1)
  a: H / m
  plan: round(m * 4.6, -1)
  Fplan: plan + round(m * 9.807)
  go: if(a > lim, 1, 0)
  ans: go * a
  tw: 1 + a / 9.807
require: abs(a - lim) > 0.15
prompt: |
  The engines of a rocket have been lit and it's still clamped to the pad. The computers have about a second to decide whether to let go. The vehicle's mass is ${{m}}\,\text{t}$. With every engine healthy the thrust would be about ${{Fplan}}\,\text{kN}$, but the thrust isn't measured directly. What is measured is the load in the clamps: at this moment they're pulling down on the vehicle with ${{H}}\,\text{kN}$.

  The rule is that the rocket is released only if it will leave the pad with an upward acceleration of at least ${{lim}}\,\text{m/s}^2$. Otherwise the engines are shut down. What acceleration will it leave with? If the rule says to shut down, answer 0.
answer: ans
unit: m/s²
abs: 0.07
hints:
  - Draw the forces on the vehicle before the clamps open, and again just after. What has changed?
solution: |
  Before the clamps open, three forces act on the vehicle and they balance: $F - W - H = 0$. The moment they open, $H$ is gone and nothing else has changed. So the net force upward is $F - W$, which is just what the clamps were holding, and we don't need to know the thrust or the weight to say what happens:

  $$a = \frac{F - W}{m} = \frac{H}{m} = \frac{ {{H}} }{ {{m}} } \approx {{a:3}}\,\text{m/s}^2$$

  The rule asks for ${{lim}}\,\text{m/s}^2$, so if this is more, let go, and if it's less, shut down and answer 0. A healthy vehicle would have loaded the clamps with about ${{plan}}\,\text{kN}$, and what's missing from that is missing thrust. I'd want to know which engine it was, whichever way the rule came out.
```

```problem
id: escape-motor
level: 3
params:
  m: {range: [6, 12], step: 0.5}
  ab: {range: [8, 17], step: 1}
  D: {range: [80, 150], step: 10}
  T: {choice: [2, 2.25, 2.5, 2.75, 3]}
  nmax: {choice: [5, 6, 7]}
derived:
  rel: 2 * D / T^2
  a: ab + rel
  n: (a + 9.807) / 9.807
  F: m * (a + 9.807)
  ok: if(n < nmax, 1, 0)
  ans: ok * F
  f0: m * (rel + 9.807)
require: abs(n - nmax) > 0.35
prompt: |
  A capsule sits on top of a booster that is climbing straight up, gaining ${{ab}}\,\text{m/s}$ every second. If the booster fails, a motor has to pull the capsule away from it. The dangerous case is that the booster's engines keep running, so that it goes on accelerating just as before.

  The safety group wants the capsule ${{D}}\,\text{m}$ ahead of the booster ${{T}}\,\text{s}$ after the motor lights. The doctors allow the crew a load of at most ${{nmax}}\,g_0$, lying on their backs. The capsule and its motor have a mass of ${{m}}\,\text{t}$. Leave out the air, treat the motor's thrust as steady, and take $g = 9.807\,\text{m/s}^2$.

  What thrust must the motor have? If the two groups can't both be satisfied, answer 0.
answer: ans
unit: kN
tolerance: 0.025
hints:
  - Watch it from the booster. How fast must the capsule speed up, as seen from there, to be that far ahead in that time? [Vectors and kinematics](lesson:vectors-kinematics) has both the pieces.
  - The capsule has to accelerate as hard as the booster and then some. Now draw the forces on it.
solution: |
  The distance is wanted relative to the booster, so watch from there. The two start together, and the capsule has to gain ${{D}}\,\text{m}$ in ${{T}}\,\text{s}$ at a steady acceleration, so $D = \tfrac12 a_{\text{rel}} t^2$:

  $$a_{\text{rel}} = \frac{2 \times {{D}} }{ {{T}}^2} \approx {{rel}}\,\text{m/s}^2$$

  The booster itself is accelerating at ${{ab}}\,\text{m/s}^2$, so over the ground the capsule needs $a = {{ab}} + {{rel}} = {{a}}\,\text{m/s}^2$. (If you leave the booster's share out you get ${{f0:3}}\,\text{kN}$, and the capsule isn't as far ahead as it should be.)

  Two forces act on the capsule, the motor's thrust up and its weight down, so $F - mg = ma$ and

  $$F = m\,(g + a) = {{m}} \times (9.807 + {{a}}) \approx {{F:4}}\,\text{kN}$$

  That push is also what the crew feels: $n = F/(mg_0) \approx {{n:3}}$, against a limit of ${{nmax}}$. If it's over the limit, the answer is 0, and one of the two groups has to give way. A little more time helps a lot, since the acceleration goes as $1/t^2$.
```

## Weight, mass and what we feel

**Mass** is how much matter there is in a body and how hard it is to accelerate, and it's the same wherever you take the body. **[[weight|Weight]]** is the gravitational pull on it, $W = mg$, and that depends on where it is. An astronaut of mass 80 kg weighs about 785 N on Earth and about 130 N on the Moon, and her mass is the same in both places.

So far that's familiar. Now a question that sounds too simple: when you stand on the floor, what is it you actually feel? You'd say your weight. But it can't be gravity itself. Gravity pulls on every atom of you equally, and a pull that is the same on every part of you doesn't squeeze or stretch anything, so there's nothing to feel. What you feel is the push of whatever is holding you up: the floor, the seat, the structure. That push per unit mass is called the **proper acceleration**, and it's what an accelerometer measures. Written in units of $g_0$, it's the **[[g-load]]** $n$:

$$n = \frac{\text{non-gravitational force on the body}}{m\,g_0}$$

For a rocket flying straight up, the non-gravitational forces are the thrust and the drag, so $n = (F - D)/(mg_0)$, which is just the thrust-to-weight ratio when the drag is small. Let's try it on cases we know. Standing on the pad, $n = 1$. In free fall nothing pushes on you, so $n = 0$, and that's why astronauts in orbit float, even though gravity up there is still about 89% of its surface value. At the liftoff of a Falcon 9 the crew feels $n = 1.41$: the 1 g that the seat always supplies, plus the extra 0.41 g that it takes to accelerate them.

We can get the same thing by drawing a free-body diagram of the astronaut. Say she has mass $m$ and sits in a vehicle accelerating upward at $a$. Two forces act on her: gravity, $mg$ downward, and the push $N$ of the seat, upward. She moves with the vehicle, so her acceleration is $a$ too.

:::think
How hard does the seat push?

```formula
lhs: N
answer: m * (g + a)
vars: [m, g, a]
catch:
  - answer: m * a
    say: That push would speed her up, with nothing left over to hold her up against gravity.
  - answer: m * g
    say: That holds her up and no more. She has to speed up along with the vehicle.
  - answer: m * (g - a)
    say: Try it as the vehicle starts to climb. Should the seat push harder than before, or less?
```

---

With up as positive the second law reads $N - mg = ma$, so

$$N = m\,(g + a)$$
:::

So the seat is doing two jobs at once. The $mg$ part holds up her weight, and the $ma$ part accelerates her. This push is her apparent weight, and $N/(m g_0)$ is again the g-load. Now put her in free fall. She and the vehicle both accelerate at $g$ downward, so $a = -g$ and $N = 0$. The seat has nothing left to do, and she feels weightless, with gravity exactly as strong as before.

::figure[The forces on a seated astronaut. Accelerating upward, the seat pushes harder than her weight; in free fall it does not push at all, although gravity is unchanged.]{src="figures/newtons-laws-seat.svg" alt="Two free-body diagrams of a seated astronaut. Left, in a vehicle accelerating upward: the seat pushes up with N equal to m times g plus a, longer than the weight m g pulling down. Right, in free fall: only the weight m g acts, the seat force is zero, and the astronaut and vehicle fall together."}

That brings us to the effect that runs the later part of a launch. The thrust stays roughly constant through the burn, but the vehicle gets lighter every second as the propellant goes, so $F/W$ keeps rising. What do you think happens to the crew? Drag the "propellant burned" slider in the figure and watch.

::widget{name="free-body-rocket"}

:::example[The end of the first-stage burn]
Just before MECO (main engine cutoff) the first stage has burned nearly all of its 411 t of propellant, leaving about 138 t of vehicle: the empty first stage, the second stage and the payload. If the engines still gave 7,607 kN and the vehicle pointed straight up, what g-load would the crew feel?

---

Drag is small by then, so the g-load is just the thrust over the current weight:

$$n = \frac{F}{m g_0} = \frac{7{,}607}{138 \times 9.80665} = \frac{7{,}607}{1{,}353} \approx 5.6$$

The crew would be pressed into their seats with more than five times their own weight, about four times the load at liftoff. People can take that for a short time, with a good seat and lying back, but crews and payloads are designed for much less. So real vehicles limit the load by throttling down or by shutting engines off late in the burn. The Space Shuttle throttled its main engines to stay near 3 g. The figure's model holds the thrust fixed, so it shows you the whole effect.
:::

:::think
Suppose the engines couldn't be throttled at all: full thrust from the pad to burnout. The vehicle goes from 549 t to 138 t on the way, and the crew isn't to feel more than $3\,g$. What would the thrust-to-weight ratio have to be at liftoff, and would you build it?

---

The load is highest at the end, where it's the thrust over the weight of 138 t, and that may be 3 at most. At liftoff the thrust is the same and the vehicle weighs four times as much. So the ratio on the pad would be a quarter of 3, about 0.75, and a rocket like that never leaves.

No fixed thrust can do both jobs for a stage that gets four times lighter. Starting at 1.2 instead of 1.41 doesn't rescue it, because you'd still end at 4.8 g, and you'd have a slow, wasteful climb as well. So a designer has two ways out, and neither is free. Accept a heavy structure, and a crew rated for more than 5 g. Or build engines that can be throttled well down late in the burn, or shut down one by one. The Merlin throttles to about 40%. The same trade comes back in [throttling, gimbaling and restarts](lesson:throttling-gimbaling).
:::

```problem
id: apparent-weight
type: expression
level: 2
vars: {m: [50, 120], g: [9, 10], a: [0, 50]}
prompt: |
  An astronaut of mass $m$ is in a vehicle accelerating straight upward at $a$ (relative to the ground), where the local gravitational acceleration is $g$. Write the force $N$ that the seat applies to the astronaut.
answer: m * (g + a)
answerTex: m\,(g + a)
lhs: N
catch:
  - {answer: m * a, say: "That's what it takes to speed her up. The seat also holds her up against gravity."}
  - {answer: m * (g - a), say: "Check the direction. The vehicle is accelerating upward, so the seat pushes harder than her weight."}
hint: Take upward as positive. The net upward force on the astronaut is the seat force minus the weight.
solution: |
  Two forces act on the astronaut: the seat pushes up with $N$ and gravity pulls down with $mg$. Take upward as positive and write the second law:

  $$N - mg = ma \qquad\Longrightarrow\qquad N = m(g + a)$$

  Check the ends. For $a = 0$ the seat just holds up her weight. For $a = 4\,g$ it pushes with five times her weight.
```

```problem
id: g-load-limit
level: 2
params:
  F: {range: [4000, 8000], step: 250}
  m: {range: [60, 140], step: 5}
derived:
  n0: F / (m * g0)
  thr: 3 * m * g0 / F
  pct: 100 * thr
require: n0 > 3.3
prompt: |
  Late in its burn a stage has a mass of ${{m}}\,\text{t}$, and its engines give ${{F}}\,\text{kN}$ at full throttle. The crew is limited to $3\,g_0$, and the vehicle is flying straight up with negligible drag. What throttle setting, as a percentage of full thrust, holds the load at exactly $3\,g_0$?
answer: pct
unit: "%"
tolerance: 0.02
hints:
  - The g-load is $n = F/(m g_0)$. Find the thrust for which $n = 3$.
  - Express that thrust as a fraction of the full-throttle thrust.
solution: |
  At full thrust the load would be $n = {{F}}/({{m}} \times 9.807) \approx {{n0:3}}$, which is too much.

  The thrust that gives exactly $n = 3$ is $F' = 3\,m\,g_0 = 3 \times {{m}} \times 9.807\,\text{kN}$, which is about ${{thr:3}}$ of the full ${{F}}\,\text{kN}$. So the throttle setting is

  $$\frac{F'}{F} \approx {{thr:3}} = {{pct:3}}\,\%$$

  Real engines can't throttle all the way down (the Merlin's floor is about 40%). If your answer is below the engine's minimum, throttling alone can't hold the limit, and engines have to be shut down instead.
```

```problem
id: hopper-hover
level: 2
params:
  m: {range: [1300, 2000], step: 50}
derived:
  F: m * g0
  pct: 100 * F / 30000
prompt: |
  The course's test rocket, a small single-engine vehicle that takes off and lands vertically and is the example vehicle of the control lessons, has an engine rated at $30\,\text{kN}$ that throttles between 40% and 100%. At what throttle setting, as a percentage of $30\,\text{kN}$, can it hover when its mass is ${{m}}\,\text{kg}$?
answer: pct
unit: "%"
hint: A hovering vehicle has zero acceleration, so the thrust equals the weight.
solution: |
  Hovering means $a = 0$, so the thrust has to equal the weight, $F = W = m g_0 = {{m}} \times 9.807 = {{F:4}}\,\text{N}$, and

  $$\text{throttle} = \frac{ {{F:4}} }{30{,}000} = {{pct:3}}\,\%$$

  That's inside the 40–100% range. But look at what happens as the tanks empty. At the test rocket's dry mass of 1,200 kg, hovering would need only 39%, which is *below* the minimum throttle. Even its lowest thrust is then more than its weight, so when it's nearly empty it can't hover at all. It has to arrange to reach zero speed exactly at the ground, and that's the central difficulty of a landing burn.
```

```problem
id: weightless-iss
type: self
level: 2
prompt: |
  The International Space Station orbits about 400 km up, where gravity is still around 89% of its surface value, and yet the astronauts float. Explain why, using the idea of g-load or proper acceleration, and say what an accelerometer inside the station would read.
rubric:
  - Gravity still acts on the astronauts, and on the station, nearly as strongly as at the surface.
  - Both fall freely with the same acceleration, so nothing pushes on the astronaut and there is no support force to feel.
  - An accelerometer measures non-gravitational force per unit mass, so it reads (almost) zero; the g-load is about 0.
solution: |
  Gravity at 400 km is still about 89% of its surface value, so the astronauts haven't escaped it at all. They float because the station and everyone in it are in free fall together, with the same acceleration. Nothing has to push on an astronaut to make her keep up with the station, so there's no support force, and with no support force there's no feeling of weight.

  An accelerometer measures the non-gravitational force per unit mass, the proper acceleration. In free fall that's zero, so it reads about $0\,g$. Not quite zero: a small residual is left over, partly from the thin air drag at that altitude, and partly because only the station's center of mass is in exactly free fall, so an instrument a few meters from it feels a slight tidal pull.
```

```problem
id: when-to-throttle
level: 3
params:
  m0: {range: [450, 580], step: 10}
  tw: {range: [1.3, 1.5], step: 0.05}
  ve: {range: [2800, 3100], step: 50}
  n: {choice: [3, 3.5, 4]}
  mf: {range: [110, 150], step: 5}
  N: {choice: [5, 7, 9]}
  pct: {choice: [55, 60, 65, 70]}
derived:
  F: round(tw * m0 * 9.807, -2)
  mdot: round(F * 1000 / ve, -1)
  mx: F / (n * 9.807)
  t: (m0 - mx) * 1000 / mdot
  tb: (m0 - mf) * 1000 / mdot
  nend: F / (mf * 9.807)
  Fmax: n * mf * 9.807
  each: F / N
  low: each * pct / 100
  x: Fmax / low
  k: floor(x)
require:
  - tb - t > 8
  - x - k > 0.08
  - x - k < 0.92
  - k < N
  - k >= 2
prompt: |
  A first stage flies straight up at full thrust $F$, starting from a mass $m_0$ and using propellant at a steady rate $\dot m$. The people aboard mustn't feel more than $n$ times $g_0$. Leave out the drag.
steps:
  - ask: |
      How long after ignition does the load reach that limit?
    lhs: t
    answer: (m0 - F / (n * g0)) / mdot
    vars: {F: [6, 8], m0: [5, 6], n: [2, 4], g0: [1, 2], mdot: [0.1, 0.5]}
    symbols: {m0: m_0, g0: g_0, mdot: \dot m}
    catch:
      - {answer: F / (n * g0), say: "That's the mass at the moment you're after. How long does it take to get down to it?"}
      - {answer: F / (n * g0 * mdot), say: "That's how long it takes to burn off that much mass. It's the mass that's left, though, not the mass that's gone."}
      - {answer: (m0 - F / n) / mdot, say: "Check the units inside the bracket. You're taking a force from a mass."}
    hints:
      - What is the vehicle's mass when the load is exactly $n$?
      - The mass at time $t$ is $m_0 - \dot m t$.
    solution: |
      What the crew feels is the thrust per unit of present mass, $F/(m g_0)$. It reaches $n$ when the mass has come down to $m = F/(n g_0)$. The mass at time $t$ is $m_0 - \dot m t$, so set the two equal and solve for the time:

      $$m_0 - \dot m t = \frac{F}{n g_0} \qquad\Longrightarrow\qquad t = \frac{1}{\dot m}\left(m_0 - \frac{F}{n g_0}\right)$$
  - ask: |
      The stage and everything on it have a mass of ${{m0}}\,\text{t}$ at ignition. The thrust is ${{F}}\,\text{kN}$, the flow is ${{mdot}}\,\text{kg/s}$, and the limit is ${{n}}\,g_0$. When must the engines start to throttle down? Use $g_0 = 9.807\,\text{m/s}^2$.
    answer: t
    unit: s
    solution: |
      The limit is reached at a mass of ${{F}}/({{n}} \times 9.807) \approx {{mx:4}}\,\text{t}$, and the propellant burned by then is the difference:

      $$t = \frac{({{m0}} - {{mx:4}}) \times 1{,}000}{ {{mdot}} } \approx {{t:3}}\,\text{s}$$
  - ask: |
      The stage has ${{N}}$ engines that share the thrust equally, and each can be throttled down to ${{pct}}\%$ of its full thrust and no lower. When the propellant runs out the vehicle's mass is ${{mf}}\,\text{t}$. How many engines, at most, can still be running then?
    answer: k
    unit: engines
    abs: 0.4
    hints:
      - How much thrust is allowed at the end, and how little can one engine give?
    solution: |
      At the end the thrust may be no more than

      $$F = n\,m\,g_0 = {{n}} \times {{mf}} \times 9.807 \approx {{Fmax:4}}\,\text{kN}$$

      One engine at full thrust gives ${{F}}/{{N}} \approx {{each:4}}\,\text{kN}$, and throttled right down it still gives ${{pct}}\%$ of that, ${{low:4}}\,\text{kN}$. So

      $$\frac{ {{Fmax:4}} }{ {{low:4}} } \approx {{x:3}}$$

      and ${{k}}$ engines can be running, with the others shut down before then. Left alone at full thrust, the stage would have ended at ${{nend:2}}\,g_0$. The Saturn V's first stage shut its center engine down early for the same reason.
```

```problem
id: propellant-afloat
type: self
level: 2
prompt: |
  The upper stage of a rocket has been coasting in orbit for an hour, and it's time to light its engine again. The plan is to fire four small thrusters first, $400\,\text{N}$ in all, pushing the $20\,\text{t}$ stage forward. A colleague wants to leave that out: "Gravity up there is still 90% of what it is on the ground. The liquid is at the bottom of the tank already."

  Write the reply. Say where the liquid is and why, what the thrusters do for it, and how long they'd have to push if the liquid has $4\,\text{m}$ to go to reach the outlet at the bottom.
rubric:
  - Gravity is indeed about 90%, but the tank and the liquid fall together, so nothing presses the liquid against the bottom, and it can be anywhere in the tank
  - The thrusters push on the tank and not on the liquid, so the tank accelerates and its bottom comes up to meet the liquid (seen from inside, the liquid falls toward the bottom)
  - The acceleration is 400 N / 20,000 kg = 0.02 m/s², which takes $\sqrt{2 \times 4/0.02} = 20$ s to cover 4 m
  - (Bonus) Without this the pumps could swallow gas and the engine might not start, or might be wrecked
solution: |
  Your 90% is right, but it doesn't put the liquid at the bottom. On the pad the liquid sits there because the tank is held up and the liquid isn't: gravity pulls it down onto a floor that doesn't give way. In orbit nothing holds the tank up. The tank and the liquid are falling together with the same acceleration, so neither presses on the other, and an accelerometer on the stage would read zero. The liquid may be anywhere, with bubbles of gas in it, and there may well be gas at the outlet. If the pumps get gas instead of liquid, the engine may not start, or it may destroy itself.

  Now fire the thrusters. They push on the stage and not on the liquid. The stage accelerates at

  $$a = \frac{400\,\text{N}}{20{,}000\,\text{kg}} = 0.02\,\text{m/s}^2$$

  while the liquid carries on as it was, so the bottom of the tank comes up to meet it. If you were sitting in the tank, an accelerating frame, you'd say the liquid falls to the bottom at $0.02\,\text{m/s}^2$, as if there were a very weak gravity. Either way the time is the same:

  $$t = \sqrt{\frac{2 \times 4}{0.02}} = 20\,\text{s}$$

  I'd push for longer than that, because the liquid will splash when it arrives and needs time to settle, and I'd keep pushing until the main engine takes over. The third stage of the Saturn V did this with small thrusters before it relit its engine for the Moon.
```

## Along the path and across it

So far the rocket has pointed straight up, but away from the pad it doesn't stay that way for long. It leans over and follows a curved path, climbing at some flight-path angle $\gamma$ above the horizon.

The natural axes are along the velocity and across it, because the thrust and the drag both lie along the path. The weight is the awkward one, since it still points straight down, and only part of it acts along the path.

:::think
The thrust $F$ acts forward along the path and the drag $D$ backward. The path is tilted up at $\gamma$ from the horizontal. Write the rocket's acceleration along its path.

```formula
lhs: a_{\parallel}
answer: (F - D) / m - g * sin(gamma)
vars: [F, D, m, g, gamma]
symbols: {gamma: \gamma}
catch:
  - answer: (F - D) / m - g * cos(gamma)
    say: Try it for a rocket going straight up, at 90 degrees. Gravity should then take its full share.
  - answer: (F - D) / m
    say: That's right for level flight. What does gravity do when the path is tilted up?
  - answer: (F - D) / m - g
    say: That's a rocket going straight up. This one is leaning over.
```

---

The path is tilted at $\gamma$ to the horizontal, so the weight, which points straight down, makes an angle $90^\circ - \gamma$ with the backward direction along the path. Its component along the path, acting backward, is therefore $W\cos(90^\circ - \gamma) = W\sin\gamma$. Add up the three forces along the path and the second law says

$$m\,a_{\parallel} = F - D - mg\sin\gamma \qquad\Longrightarrow\qquad a_{\parallel} = \frac{F - D}{m} - g\sin\gamma$$
:::

The rest of the weight, $W\cos\gamma$, acts across the path and bends the trajectory toward the ground. So there's one equation for each axis:

$$m\,a_{\parallel} = F - D - mg\sin\gamma \qquad\qquad m\,a_{\perp} = mg\cos\gamma \;\text{(toward the ground)}$$

Try the two ends. At $\gamma = 90^\circ$, straight up, $\sin\gamma = 1$ and $\cos\gamma = 0$, so we're back to $a = F/m - g$ with no sideways acceleration at all. At $\gamma = 0$, flying level, gravity no longer slows the vehicle along its path, and all of it goes into turning the path downward. So a rocket that has leaned over loses less of its speed to gravity.

There's more in that second equation, $m\,a_{\perp} = mg\cos\gamma$, than it looks. Hold the thrust along the velocity and leave gravity to do the turning, and the vehicle curves over by itself, with no steering needed. That maneuver is the **gravity turn**, and it gets its own lesson, [ascent trajectories and the gravity turn](lesson:ascent-trajectories).

Set the flight-path angle in the figure above to 30° and see how the accelerations along and across the path change.

```problem
id: tilted-path
level: 3
params:
  F: {range: [6000, 8000], step: 250}
  m: {range: [250, 450], step: 10}
  gam: {range: [30, 80], step: 5}
  D: {range: [0, 250], step: 10}
derived:
  grav: g0 * sind(gam)
  aa: (F - D) / m - grav
prompt: |
  A first stage of mass ${{m}}\,\text{t}$ is climbing at ${{gam}}^\circ$ above the horizon. Its thrust of ${{F}}\,\text{kN}$ points along the flight path, and the drag is ${{D}}\,\text{kN}$. What is its acceleration along the flight path? Use $g = 9.807\,\text{m/s}^2$ and take the direction of the path as positive.
answer: aa
unit: m/s²
hints:
  - The component of the weight along the path is $mg\sin\gamma$, acting backward.
  - Add up the thrust, the drag and the weight component along the path, then divide by the mass.
solution: |
  Along the path the net force is $F - D - W\sin\gamma$. Divide by the mass. The weight part becomes $g\sin\gamma = 9.807 \times \sin({{gam}}^\circ) \approx {{grav:4}}\,\text{m/s}^2$, and

  $$a_\parallel = \frac{ {{F}} - {{D}} }{ {{m}} } - {{grav:4}} \approx {{aa:3}}\,\text{m/s}^2$$

  With the mass in metric tons and the force in kN, the first term comes out in m/s² directly. Notice how much the tilt helps: at $90^\circ$ the same stage would lose the full 9.81 m/s² to gravity, instead of {{grav:3}} m/s².
```

```problem
id: axis-accelerometer
level: 3
params:
  n: {range: [1.6, 3.2], step: 0.1}
  dt: {range: [10, 30], step: 2}
  gam: {choice: [25, 30, 35, 55, 60, 65]}
derived:
  felt: n * 9.807
  back: 9.807 * sind(gam)
  a: felt - back
  dv: a * dt
  naive: felt * dt
  up: (n - 1) * 9.807 * dt
prompt: |
  An accelerometer is bolted into a rocket so that it measures along the rocket's axis. For ${{dt}}\,\text{s}$ of the ascent its reading averages ${{n:.1f}}\,g_0$. All that time the rocket is climbing at close to ${{gam}}^\circ$ above the horizontal, with its nose pointed along its path.

  How much speed did it gain in those ${{dt}}\,\text{s}$? Use $g_0 = g = 9.807\,\text{m/s}^2$.
answer: dv
unit: m/s
hints:
  - What would this instrument read if the rocket were standing on its tail on the pad, gaining no speed at all?
  - It measures the push of everything except gravity. So which force has to be put in by hand, and how much of it acts along the path?
solution: |
  An accelerometer doesn't measure the acceleration we want. It measures the non-gravitational force per unit mass, here the thrust less the drag:

  $$\frac{F - D}{m} = {{n:.1f}} \times 9.807 \approx {{felt:4}}\,\text{m/s}^2$$

  Gravity never shows up in it, so we have to take it off ourselves, and only the part that acts along the path:

  $$a_\parallel = \frac{F - D}{m} - g\sin\gamma = {{felt:4}} - 9.807 \times \sin {{gam}}^\circ \approx {{a:4}}\,\text{m/s}^2$$

  Over ${{dt}}\,\text{s}$ that's ${{a:4}} \times {{dt}} \approx {{dv:3}}\,\text{m/s}$. Multiply the reading by the time and you'd have claimed ${{naive:3}}\,\text{m/s}$. Take off a whole $g$, as if it were going straight up, and you'd have said ${{up:3}}\,\text{m/s}$. A rocket's navigation computer makes this correction many times a second, and for that it has to know which way it's pointing.
```

:::recap
- A free-body diagram shows only the forces acting on the chosen body. Write $\Sigma\mathbf{F} = m\mathbf{a}$ along each axis, using the rocket's current mass.
- Straight up, $a = g(F/W - 1)$. Below $F/W = 1$ the vehicle stays on the pad. Launch vehicles leave at about 1.2–1.5, the Falcon 9 at 1.41.
- Mass is the same everywhere; weight is $mg$. What we feel, the g-load $n = (F-D)/(mg_0)$, is the support force and not gravity, and it's 0 in free fall.
- As propellant burns, $F/W$ and the g-load climb, and engines are throttled or shut down to limit them.
- On a tilted path, $a_\parallel = (F - D)/m - g\sin\gamma$, and gravity turns the path with $g\cos\gamma$.
:::
