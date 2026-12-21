---
id: newtons-laws
title: Newton's Laws and Free-Body Diagrams
summary: Forces, free-body diagrams and the thrust-to-weight ratio, why a rocket's thrust must exceed its weight, and why the crew feels heavier as the propellant runs out.
minutes: 24
prereqs:
  - vectors-kinematics
objectives:
  - Draw a free-body diagram and write Newton's second law in components
  - Tell mass from weight and compute apparent weight (g-load)
  - Compute liftoff acceleration from the thrust-to-weight ratio
  - Tell inertial frames from accelerating ones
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

## Thrust-to-weight: does it fly?

Look at the rocket just off the pad, pointing straight up, before there's any drag to speak of. Only two forces act on it, the thrust up and the weight down. Take up as positive and the second law says $F - W = ma$. Divide through by $m$ to get the acceleration, and remember that $W = mg$, so $W/m$ is just $g$. That leaves $a = F/m - g$. Now write $F/m$ as $g$ times $F/(mg)$, which is $g$ times $F/W$, and pull out the $g$:

$$F - W = m\,a \qquad\Longrightarrow\qquad a = \frac{F}{m} - g = g\left(\frac{F}{W} - 1\right)$$

The number that matters has popped out by itself. $F/W$ is the [[thrust-to-weight-ratio]], the thrust divided by the *current* weight, and the acceleration depends on nothing else. If $F/W$ is less than 1 the acceleration comes out negative, which really means the vehicle stays sitting on the pad (the pad pushes up whatever the engines don't). At $F/W = 2$ it accelerates upward at exactly $g$. Just above 1 it does lift off, but slowly, and a slow climb is wasteful: every second the rocket spends hanging there, it's burning propellant only to hold itself up against gravity. We'll put a number on that cost in the [Δv budgets lesson](lesson:delta-v-budgets).

:::example[Falcon 9 at liftoff]
The thrust is $7{,}607\,\text{kN}$ and the liftoff mass $549\,\text{t}$. Find $F/W$, the upward acceleration, and the force carried by the hold-down clamps if the engines reach full thrust before release.

---

The weight is $W = m g_0 = 549{,}000 \times 9.80665 \approx 5.384\times10^{6}\,\text{N}$, or $5{,}384\,\text{kN}$, so

$$\frac{F}{W} = \frac{7{,}607}{5{,}384} \approx 1.41$$

and the acceleration is

$$a = g_0\left(\frac{F}{W} - 1\right) = 9.80665 \times 0.413 \approx 4.05\,\text{m/s}^2$$

We can check that the other way around: $a = F/m - g = 13.86 - 9.81 = 4.05$. Good.

Now the clamps. Before release the rocket isn't moving, so $a = 0$ and the forces on it have to balance. Call the clamp force $H$, pulling *down*:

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

## Weight, mass and what we feel

**Mass** is how much matter there is in a body and how hard it is to accelerate, and it's the same wherever you take the body. **[[weight|Weight]]** is the gravitational pull on it, $W = mg$, and that depends on where it is. An astronaut of mass 80 kg weighs about 785 N on Earth and about 130 N on the Moon, and her mass is the same in both places.

So far that's familiar. Now a question that sounds too simple: when you stand on the floor, what is it you actually feel? You'd say your weight. But it can't be gravity itself. Gravity pulls on every atom of you equally, and a pull that is the same on every part of you doesn't squeeze or stretch anything, so there's nothing to feel. What you feel is the push of whatever is holding you up: the floor, the seat, the structure. That push per unit mass is called the **proper acceleration**, and it's what an accelerometer measures. Written in units of $g_0$, it's the **[[g-load]]** $n$:

$$n = \frac{\text{non-gravitational force on the body}}{m\,g_0}$$

For a rocket flying straight up, the non-gravitational forces are the thrust and the drag, so $n = (F - D)/(mg_0)$, which is just the thrust-to-weight ratio when the drag is small. Let's try it on cases we know. Standing on the pad, $n = 1$. In free fall nothing pushes on you, so $n = 0$, and that's why astronauts in orbit float, even though gravity up there is still about 89% of its surface value. At the liftoff of a Falcon 9 the crew feels $n = 1.41$: the 1 g that the seat always supplies, plus the extra 0.41 g that it takes to accelerate them.

We can get the same thing by drawing a free-body diagram of the astronaut. Say she has mass $m$ and sits in a vehicle accelerating upward at $a$. Two forces act on her: gravity, $mg$ downward, and the push $N$ of the seat, upward. She moves with the vehicle, so her acceleration is $a$ too, and the second law reads $N - mg = ma$. So the seat has to push with

$$N = m\,(g + a)$$

and it's doing two jobs at once. The $mg$ part holds up her weight, and the $ma$ part accelerates her. This push is her apparent weight, and $N/(m g_0)$ is again the g-load. Now put her in free fall. She and the vehicle both accelerate at $g$ downward, so $a = -g$ and $N = 0$. The seat has nothing left to do, and she feels weightless, with gravity exactly as strong as before.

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
The figure shows about 5.6 g at 100% burned, and yet the thrust-to-weight ratio at liftoff was only 1.41. Same engines, same rocket. What changed? And what does that tell you about how far a good design needs to be able to throttle?

---

Only the mass changed. It fell from 549 t to 138 t, a factor of four, so $F/W$ and the g-load went up by the same factor of four.

So a designer has three ways out, and none is free. Accept a heavy structure and a crew rated for more than 5 g. Or accept a low thrust-to-weight ratio at liftoff, with the slow, wasteful climb that brings. Or build engines that can be throttled well down late in the burn. The Merlin throttles to about 40%, and a stage whose engines only run at full thrust runs straight into this problem. The same trade comes back in [throttling, gimbaling and restarts](lesson:throttling-gimbaling).
:::

```problem
id: apparent-weight
type: expression
level: 2
vars: {m: [50, 120], g: [9, 10], a: [0, 50]}
prompt: |
  An astronaut of mass `m` is in a vehicle accelerating straight upward at `a` (relative to the ground), where the local gravitational acceleration is `g`. Write the force `N` that the seat applies to the astronaut.
answer: m * (g + a)
answerTex: m\,(g + a)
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

## Along the path and across it

So far the rocket has pointed straight up, but away from the pad it doesn't stay that way for long. It leans over and follows a curved path, climbing at some flight-path angle $\gamma$ above the horizon.

The natural axes are along the velocity and across it, because the thrust and the drag both lie along the path. The weight is the awkward one, since it still points straight down. How much of it acts along the path? The path is tilted at $\gamma$ to the horizontal, so the weight makes an angle $90^\circ - \gamma$ with the backward direction along the path. Its component along the path, acting backward, is therefore $W\cos(90^\circ - \gamma) = W\sin\gamma$. The rest of it, $W\cos\gamma$, acts across the path and bends the trajectory toward the ground.

Put in the thrust along the path and a drag $D$ against it, and the second law gives one equation for each axis:

$$m\,a_{\parallel} = F - D - mg\sin\gamma \qquad\qquad m\,a_{\perp} = mg\cos\gamma \;\text{(toward the ground)}$$

Try the two ends. At $\gamma = 90^\circ$, straight up, $\sin\gamma = 1$ and $\cos\gamma = 0$, so we're back to $a = F/m - g$ with no sideways acceleration at all. At $\gamma = 0$, flying level, gravity no longer slows the vehicle along its path, and all of it goes into turning the path downward. So a rocket that has leaned over loses less of its speed to gravity.

There's more in that second equation than it looks. Hold the thrust along the velocity and leave gravity to do the turning, and the vehicle curves over by itself, with no steering needed. That maneuver is the **gravity turn**, and it gets its own lesson, [ascent trajectories and the gravity turn](lesson:ascent-trajectories).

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

:::recap
- A free-body diagram shows only the forces acting on the chosen body. Write $\Sigma\mathbf{F} = m\mathbf{a}$ along each axis, using the rocket's current mass.
- Straight up, $a = g(F/W - 1)$. Below $F/W = 1$ the vehicle stays on the pad. Launch vehicles leave at about 1.2–1.5, the Falcon 9 at 1.41.
- Mass is the same everywhere; weight is $mg$. What we feel, the g-load $n = (F-D)/(mg_0)$, is the support force and not gravity, and it's 0 in free fall.
- As propellant burns, $F/W$ and the g-load climb, and engines are throttled or shut down to limit them.
- On a tilted path, $a_\parallel = (F - D)/m - g\sin\gamma$, and gravity turns the path with $g\cos\gamma$.
:::
