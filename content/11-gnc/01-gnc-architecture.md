---
id: gnc-architecture
title: "GNC: Who Does What"
summary: Navigation estimates where the vehicle is, guidance decides where it should go, control makes it follow, and the three run as loops nested one inside another.
minutes: 33
prereqs:
  - feedback
  - flight-computers
  - ascent-trajectories
exercises:
  - feedback
  - frequency-domain
objectives:
  - Say what guidance, navigation and control each do, and what passes between them
  - Explain nested loops and time-scale separation, and size the separation between two loops
  - Describe how the GNC modes change through the phases of a mission
  - Trace a disturbance through the GNC loop
terms:
  - guidance
  - navigation
  - guidance-navigation-and-control
  - cascade-control
  - autopilot
  - time-scale-separation
notes: "Block diagram widget idea: nav, guidance, control, vehicle, sensors, with a selectable flight phase
  showing what each block is doing (ascent, coast, entry, landing). Inner loops about 5 to 10 times faster than outer.
  Written without a widget: the phase table does the selector's job; the computable core is the phase lag an
  inner loop costs the outer one (atan of the bandwidth ratio)."
---

The first stage of a Falcon 9 lets go of the second stage at roughly 70 km altitude, moving at about two kilometers per second, and in the wrong direction for getting home. A few minutes later it sets down on a ship a few hundred kilometers downrange, on a deck about the size of a football field, and nobody has steered it at any point.

Think about what the stage has to know and decide, over and over, to pull that off. Where am I, and how fast am I going? Given that, which way should I point and how hard should I push? And what do the engine gimbals have to do right now to point me that way? Those three questions get answered again and again, each by its own algorithms, at its own pace, and on a real program by its own group of engineers. Together they're called [[guidance-navigation-and-control]], or GNC, and they're the subject of this part of the course.

Here I want to lay out how the pieces fit together. The next three lessons fill them in: [inertial navigation](lesson:inertial-navigation), [ascent guidance](lesson:ascent-guidance) and the [landing burn](lesson:powered-descent).

## Three questions, three boxes

We built the basic [[feedback-control]] loop in [the feedback lesson](lesson:feedback). A sensor measures the output, a controller compares that with a setpoint, and the controller drives the plant. On the test rocket of that lesson, the controller had one simple job: keep the vehicle upright. A launcher or a landing booster asks much more of it, and its flight software splits the controller into three jobs, one for each of our three questions.

The first is [[navigation|navigation]], and its question is "where am I?" It takes in whatever the sensors offer: an [[inertial-measurement-unit]] of gyros and accelerometers, GPS, star trackers, a radar altimeter near the ground. Out of all that it makes an estimate of the vehicle's state, meaning its position, velocity, attitude and rates of rotation. None of the sensors is perfect, so what comes out is a best estimate, and a good navigation system also says how uncertain that estimate is.

The second is [[guidance|guidance]], which asks "what should I do next?" It takes navigation's estimate, and the target the mission is aiming for, which might be an orbit or a landing pad, and decides on a course of action: which direction to thrust, how hard, and when to cut the engine off. What it hands on is a command, usually a desired attitude, a throttle setting, and the moments to start and stop the engine.

The third is control, which makes the vehicle actually do what guidance asked. The part that does this is called the [[autopilot]]. It compares the commanded attitude with the attitude navigation says we have, and moves whatever actuators the vehicle carries to close the gap: engine gimbals, throttle valves, grid fins, small cold-gas thrusters.

I'd pay as much attention to what passes between the boxes as to the boxes themselves. Navigation hands guidance a [[state-vector]]. Guidance hands control a pointing direction and a thrust level. Control hands the hardware a set of gimbal angles. Each of these is smaller and more concrete than the one before it, and as long as everyone agrees on what crosses each boundary, each box can be designed, tested and even replaced without the others caring. The drawing puts the three boxes on a vehicle. The sensors are scattered along the airframe, the three boxes are all software on one flight computer, and the loop closes through the engine and the vehicle's own motion, which the sensors then see.

::figure[The GNC loop as hardware. Sensor data leaves the airframe for navigation, and each box hands the next something smaller and more concrete. The last handoff goes back to the engine, and the vehicle's motion shows up in the sensors again.]{src="figures/gnc-architecture-loop.svg" alt="Left: the test rocket standing upright, with a GPS antenna near the nose, an inertial measurement unit, the flight computer, a radar altimeter, the gimbal actuator and the engine. Right: the flight software as three boxes in a row. Sensor data enters navigation, which passes a state vector to guidance; guidance also receives the target and passes an attitude and throttle command to control; control sends gimbal angles and a throttle setting back down to the engine."}

Here's a small case of the guidance-to-control handoff, and it's worth doing by hand because the same translation happens on almost every rocket. Many guidance laws think in accelerations. A typical request is "give me $1.5\,\text{m/s}^2$ sideways." But the attitude autopilot doesn't know what an acceleration is. It only understands angles. So somebody has to turn the one into the other.

:::think
Take the test rocket of the control lessons, the small single-engine vehicle that takes off and lands vertically. It's hovering, so its thrust is about equal to its weight $mg$. Guidance asks for $1.5\,\text{m/s}^2$ sideways while holding altitude. What attitude should go to the autopilot, and does the throttle have to change?

---

The only way a single engine can push sideways is to tilt, so we tilt the thrust. Look at the drawing below: tilting the vehicle by $\theta$ splits its thrust $F$ into a vertical part $F\cos\theta$ and a horizontal part $F\sin\theta$. Two things have to be true at once. We mustn't sink, so the vertical part still carries the weight:

$$F\cos\theta = mg$$

And the horizontal part has to supply the sideways acceleration, by $F = ma$ along that direction:

$$F\sin\theta = ma$$

We don't know $F$ yet, and we'd rather not need $m$. Dividing the second equation by the first gets rid of both:

$$\tan\theta = \frac{a}{g} \qquad\Longrightarrow\qquad \theta = \arctan\frac{1.5}{9.81} \approx 8.7^\circ$$

For the throttle, square the two equations and add them. Since $\cos^2\theta + \sin^2\theta = 1$, the angle drops out and we get $F^2 = m^2(g^2 + a^2)$, so

$$F = m\sqrt{g^2 + a^2}$$

That's a little more than the weight, about 1.2% more here. Part of the thrust now points sideways, so the total has to grow a little for the vertical part to go on carrying the weight.
:::

Notice what the tilt depends on: only how the requested acceleration compares with gravity. The mass and the thrust both canceled, so a request for $1.5\,\text{m/s}^2$ means a tilt of $8.7^\circ$ on any vehicle hovering anywhere on Earth. And for small tilts $\tan\theta \approx \theta$ in radians, so $\theta \approx a/g$. Here that's $1.5/9.81 = 0.153\,\text{rad}$, which is $8.8^\circ$, hardly different from the exact answer. On a hovering vehicle, then, a sideways-acceleration command and an attitude command are nearly the same thing, up to a factor of $g$, so it costs almost nothing to let guidance talk in one and the autopilot in the other.

::figure[Resolving the thrust of a hovering vehicle. The vertical component must still equal the weight, the horizontal component supplies the sideways force, and the ratio of the two legs fixes the tilt.]{src="figures/gnc-architecture-tilt.svg" alt="Left: a hovering rocket tilted by an angle theta from the vertical, its thrust F along its axis. Right: the thrust resolved into a vertical component F cos theta equal to the weight mg and a horizontal component F sin theta equal to ma, so that tan theta equals a over g."}

```problem
id: tilt-for-lateral-accel
level: 1
params:
  a: {range: [0.5, 4], step: 0.25}
derived:
  theta: atand(a / 9.81)
  ratio: sqrt(1 + (a / 9.81)^2)
prompts:
  - |
    The test rocket is hovering. Its guidance asks for a horizontal acceleration of ${{a}}\,\text{m/s}^2$ while holding altitude. What tilt from vertical, in degrees, should guidance command to the attitude autopilot? Use $g = 9.81\,\text{m/s}^2$.
  - |
    A hovering vehicle has to accelerate sideways at ${{a}}\,\text{m/s}^2$ without climbing or sinking. Through what angle from vertical must it tilt its thrust? Take $g = 9.81\,\text{m/s}^2$.
answer: theta
unit: °
hint: The vertical part of the thrust still has to equal the weight, and the horizontal part has to supply $ma$.
solution: |
  Two conditions hold together. Vertically the thrust still carries the weight, $F\cos\theta = mg$, and horizontally it gives the acceleration, $F\sin\theta = ma$. Divide the second by the first, and the unknown thrust and the mass both go:

  $$\tan\theta = \frac{a}{g} = \frac{ {{a}} }{9.81} \qquad\Longrightarrow\qquad \theta = {{theta:3}}^\circ$$

  The throttle has to come up a little as well, by the factor $\sqrt{1 + (a/g)^2} = {{ratio:4}}$, so that the vertical part of the thrust doesn't drop below the weight.
```

```problem
id: sort-the-boxes
type: self
level: 1
prompt: |
  Assign each of these to navigation, guidance or control, and say in a few words why:
  (a) blending GPS fixes with accelerometer data; (b) computing the burn time remaining to reach orbit; (c) choosing the gimbal angle that will cancel a pitch error; (d) estimating gyro bias in flight; (e) deciding to shut the engine down because the target speed has been reached.
rubric:
  - (a) and (d) are navigation, because they produce or improve the state estimate
  - (b) and (e) are guidance, because they decide what the vehicle should do to reach the target
  - (c) is control, because it turns a commanded attitude into an actuator motion
solution: |
  (a) Navigation. Fusing sensors into one estimate of the state is its whole job. (b) Guidance. The time to go is part of planning the way to the target. (c) Control. The attitude autopilot turns an attitude error into a gimbal angle. (d) Navigation. A gyro's bias is one of the things the navigation filter estimates, and knowing it makes the state estimate better. (e) Guidance. Deciding to cut off is the last guidance command of the burn, and the engine controller then carries it out.
```

## Loops inside loops

So far I've drawn the three boxes in a row, as if the vehicle ran through them once: estimate, decide, act. That isn't how it works. Each box is a loop of its own, the loops sit one inside another, and each runs at its own pace. The arrangement is called [[cascade-control]], and the rule that ties it together is simple: whatever an outer loop puts out becomes the setpoint of the loop inside it. Guidance's commanded attitude is the attitude loop's setpoint, the attitude loop's commanded gimbal angle is the gimbal servo's setpoint, and so on down.

Here are the rates they typically run at, from the inside out, with navigation, which supplies the estimates, listed last.

| Loop | Typical update | What it closes on |
|---|---|---|
| Actuator (gimbal servo) | kHz | actuator position |
| Attitude autopilot | 50–100+ Hz | attitude and body rates |
| Guidance | every 0.5–2 s | position and velocity compared with the target |
| Navigation filter updates | 1–10 Hz from GPS; IMU at hundreds of Hz | sensor measurements |

Take these as representative, not as the specification of any one vehicle. To give one real case, the Saturn V's computer ran its attitude loop about 25 times a second, but recomputed its steering only about every two seconds.

Why nest the loops at all? You could imagine one big controller that goes straight from "we're 300 m off our path" to "move the gimbal 0.4 degrees." The trouble is that such a thing would be very hard to design, because everything in it affects everything else. Nesting lets each loop be designed as if the loop inside it were perfect. The guidance engineer assumes that an attitude, once commanded, simply happens. The attitude engineer assumes the gimbal goes where it's told.

## How much faster the inner loop must be

The guidance engineer's assumption, that a commanded attitude simply happens, is fine as long as it's nearly true, and it's nearly true only when the inner loop settles much faster than the outer loop asks it to change. That requirement is called [[time-scale-separation]]. But "much faster" isn't a number, and we'd like one. How much does a slow inner loop actually hurt the loop wrapped around it?

We can guess the shape of the answer before calculating anything. A slower inner loop must cost more. And nothing about the absolute speeds can matter, only how fast the inner loop is compared with the outer one, so the cost should depend on the ratio of the two [[control-bandwidth|bandwidths]] and on nothing else.

To make it exact we need a model of the inner loop. The simplest honest one is the first-order lag of the [frequency-domain lesson](lesson:frequency-domain): commanded attitude in, actual attitude out, following along with a bandwidth $\omega_i$,

$$\frac{\theta}{\theta_c} = \frac{1}{1 + s/\omega_i}$$

That's the lag $1/(\tau s + 1)$ from that lesson, with its corner frequency $1/\tau$ written as $\omega_i$. Well below $\omega_i$ it passes the command through almost untouched, and well above it the attitude can't keep up.

The outer loop, meanwhile, has its own [[crossover-frequency|crossover frequency]] $\omega_o$, where the size of its loop gain $L$ is exactly 1. That's where its stability is decided, because that's where its [[phase-margin]] is measured, as the distance of its phase from $-180^\circ$:

$$\text{PM} = 180^\circ + \angle L(j\omega_o)$$

The outer designer worked out $L$ as if the attitude did exactly what it was told. The real loop has the inner lag in it as one more factor, and when complex numbers multiply their angles add, so whatever phase the lag has at $\omega_o$ comes straight off the margin. Its size there is nearly 1 (with the inner loop five times faster, $1/\sqrt{1 + 0.2^2} = 0.98$), so the crossover hardly moves.

:::think
How much phase does the inner loop take from the outer loop's margin when $\omega_i = 5\,\omega_o$? And when the two are equally fast, $\omega_i = \omega_o$?

---

First we need the phase of the lag at a frequency $\omega$. Put $s = j\omega$, so the response is $1/(1 + j\omega/\omega_i)$. To see its angle, get the $j$ out of the denominator by multiplying top and bottom by the complex conjugate, $1 - j\omega/\omega_i$:

$$\frac{1}{1 + j\omega/\omega_i} = \frac{1 - j\omega/\omega_i}{1 + \omega^2/\omega_i^2}$$

The denominator is now a positive real number, so the angle all comes from the top. Its real part is 1 and its imaginary part is $-\omega/\omega_i$, so the angle is $-\arctan(\omega/\omega_i)$. Evaluated at the outer crossover, $\omega = \omega_o$, the margin lost is

$$\Delta\phi = \arctan\frac{\omega_o}{\omega_i}$$

For $\omega_i = 5\,\omega_o$ that's $\arctan 0.2 = 11^\circ$, which is noticeable but affordable. For $\omega_i = \omega_o$ it's $\arctan 1 = 45^\circ$, and that uses up most of a typical phase margin of 45 to 60°. The outer loop would ring badly or go unstable.
:::

Check the formula against what we expected. As $\omega_i$ grows without limit the arctangent goes to zero, and that's exactly the perfect inner loop the outer designer was assuming. Slow the inner loop down and the cost grows, and it depends only on the ratio of the two frequencies, as we guessed. Calling $\omega_i/\omega_o$ the separation, here's what a few separations cost:

| Separation $\omega_i/\omega_o$ | Phase lost, $\arctan(\omega_o/\omega_i)$ | Small-angle estimate, $\omega_o/\omega_i$ |
|:--:|:--:|:--:|
| 1 | $45^\circ$ | $1\,\text{rad} = 57^\circ$ |
| 5 | $11.3^\circ$ | $0.2\,\text{rad} = 11.5^\circ$ |
| 10 | $5.7^\circ$ | $0.1\,\text{rad} = 5.7^\circ$ |

Once the separation is more than a few, $\arctan x \approx x$ and the last two columns agree, so $\Delta\phi \approx \omega_o/\omega_i$ in radians, and each time you double the separation you halve the cost. At a separation of 1 the estimate is well off, but there the loop is in trouble anyway. And because only a ratio appears, it doesn't matter whether you give the bandwidths in hertz or radians per second, as long as both are in the same unit.

:::key[Time-scale separation]
An inner loop with bandwidth $\omega_i$ costs an outer loop crossing over at $\omega_o$ a phase of about $\arctan(\omega_o/\omega_i)$. If the inner loops are kept **5 to 10 times faster** than the loops wrapped around them, the designer of the outer loop can treat the inner loop as ideal.
:::

:::rule[The bandwidth ladder]
Start at the hardware and work outward, coming down by a factor of 5 to 10 at each rung. The test rocket's gimbal actuator has a bandwidth of about 10 Hz, so the attitude loop around it can have about 1 to 2 Hz, the position loop around that about 0.1 to 0.4 Hz, and a few guidance updates a second are plenty. If some requirement pushes two rungs closer together than that, the two loops can no longer be designed one at a time, and designing them together is much harder.
:::

```problem
id: lag-from-inner-loop
level: 1
quick: true
params:
  fo: {range: [0.1, 0.5], step: 0.05}
  k: {choice: [2, 3, 5, 8, 10]}
derived:
  fi: k * fo
  lag: atand(fo / fi)
prompts:
  - |
    An attitude loop behaves like a first-order lag with bandwidth ${{fi:3}}\,\text{Hz}$. The position loop wrapped around it crosses over at ${{fo:2}}\,\text{Hz}$. How many degrees of phase does the attitude loop cost the position loop at its crossover?
  - |
    The outer (position) loop crosses over at ${{fo:2}}\,\text{Hz}$, and the inner (attitude) loop has a bandwidth of ${{fi:3}}\,\text{Hz}$ and acts like a first-order lag. Find the phase lag the inner loop adds at the outer crossover, in degrees.
answer: lag
unit: °
hint: A first-order lag with corner $\omega_i$ has phase $-\arctan(\omega/\omega_i)$. It doesn't matter here whether you use hertz or rad/s, since only the ratio enters.
solution: |
  Evaluate the lag's phase at the outer crossover. Only the ratio of the two frequencies enters, so hertz are fine:

  $$\Delta\phi = \arctan\frac{f_o}{f_i} = \arctan\frac{ {{fo:2}} }{ {{fi:3}} } = \arctan({{k}}^{-1}) = {{lag:3}}^\circ$$

  So a separation of ${{k}}\times$ costs ${{lag:3}}^\circ$ of the outer loop's phase margin.
```

```problem
id: separation-for-lag
level: 2
params:
  wo: {range: [0.5, 2], step: 0.1}
  phi: {range: [4, 15], step: 1}
derived:
  wi: wo / tand(phi)
  ratio: wi / wo
prompt: |
  A position loop crosses over at $\omega_o = {{wo:2}}\,\text{rad/s}$. The attitude loop inside it may cost no more than ${{phi}}^\circ$ of phase at that frequency. Treating the attitude loop as a first-order lag, what is the minimum attitude-loop bandwidth, in rad/s?
answer: wi
unit: rad/s
hint: Set $\arctan(\omega_o/\omega_i) = {{phi}}^\circ$ and solve for $\omega_i$.
solution: |
  The lag at the outer crossover mustn't exceed the allowance. Take the tangent of both sides and solve for $\omega_i$:

  $$\arctan\frac{\omega_o}{\omega_i} \le {{phi}}^\circ \qquad\Longrightarrow\qquad \omega_i \ge \frac{\omega_o}{\tan {{phi}}^\circ} = \frac{ {{wo:2}} }{\tan {{phi}}^\circ} = {{wi:3}}\,\text{rad/s}$$

  That's a separation of ${{ratio:2}}\times$. For comparison, the rule of thumb of 5 to 10 times corresponds to a lag between about $6^\circ$ and $11^\circ$.
```

```problem
id: control-loop-rate
level: 2
params:
  fo: {range: [0.1, 0.4], step: 0.05}
  k: {choice: [5, 8, 10]}
  n: {choice: [10, 20]}
derived:
  fi: k * fo
  rate: n * fi
prompt: |
  A landing vehicle's position loop has a bandwidth of ${{fo:2}}\,\text{Hz}$. The attitude loop is to be ${{k}}$ times faster, and the [digital control](lesson:digital-control) rule of thumb says to sample a loop ${{n}}$ times faster than its bandwidth. At what rate, in Hz, must the attitude control software run?
answer: rate
unit: Hz
solution: |
  Climb the ladder one rung at a time. The attitude loop is ${{k}}$ times faster than the position loop, so its bandwidth is $f_i = {{k}} \times {{fo:2}} = {{fi:3}}\,\text{Hz}$.

  The software then has to sample ${{n}}$ times faster than that: ${{n}} \times {{fi:3}} = {{rate:3}}\,\text{Hz}$.

  Every rung multiplies the rate, and that's why attitude software runs at tens to hundreds of hertz while guidance gets by with a few hertz or less.
```

```problem
id: margin-after-nesting
level: 3
params:
  pm: {range: [50, 65], step: 5}
  wo: {range: [0.5, 1.5], step: 0.1}
  k: {choice: [3, 4, 5, 6]}
  td: {range: [0.05, 0.25], step: 0.05}
derived:
  wi: k * wo
  lag1: atand(wo / wi)
  lag2r: wo * td
  lag2: deg(wo * td)
  left: pm - lag1 - lag2
prompt: |
  The test rocket's position loop was designed for a phase margin of ${{pm}}^\circ$ at a crossover of $\omega_o = {{wo:2}}\,\text{rad/s}$, assuming a perfect attitude loop and no delay. In reality the attitude loop is a first-order lag with bandwidth $\omega_i = {{wi:3}}\,\text{rad/s}$, and the guidance computer adds a pure delay of ${{td:2}}\,\text{s}$. What phase margin, in degrees, is actually left?
answer: left
unit: °
hints:
  - The attitude loop costs $\arctan(\omega_o/\omega_i)$ at crossover.
  - A delay $\tau$ costs $\omega\tau$ radians of phase at frequency $\omega$ (see the [frequency-domain lesson](lesson:frequency-domain)). The delay doesn't change the gain at all and the lag changes it only slightly, so take the crossover to stay where it was.
solution: |
  The delay doesn't touch the gain at all, and the lag lowers it by only a few percent at this separation, so the crossover stays at $\omega_o$, near enough, and all we have to do is add up the phase each one takes there. The attitude loop costs $\arctan({{wo:2}}/{{wi:3}}) = {{lag1:.2f}}^\circ$.

  The delay costs $\omega_o\tau = {{wo:2}} \times {{td:2}} = {{lag2r}}\,\text{rad} = {{lag2:.2f}}^\circ$.

  Subtract both from the margin the design started with:

  $$\text{PM} = {{pm}} - {{lag1:.2f}} - {{lag2:.2f}} \approx {{left:3}}^\circ$$

  The ideal design quietly assumed an infinitely fast inner loop. Checking what the real inner loop and the computing delay cost is part of every cascade design.
```

## Modes through a mission

The three boxes are there from the pad to the landing, but what goes on inside them changes a great deal along the way. The flight software switches between modes, usually in a [[state-machine]] that moves from one mode to the next on events such as liftoff, staging, engine cutoff or reaching a target altitude. Here's what each box is doing in each phase.

| Phase | Navigation | Guidance | Control |
|---|---|---|---|
| On the pad | align the IMU: find "down" and north | none | engine gimbal checks, hold |
| Ascent in the atmosphere | IMU, usually GPS-aided | pre-planned [[pitch-program]], keep the angle of attack small | gimbal the engines to follow it, damp gusts |
| Ascent above the atmosphere | IMU + GPS | closed-loop steering to the orbit target, cutoff | gimbal, throttle, engine cutoff |
| Coast | IMU + [[star-tracker]] | wait; point for the next burn | thrusters or reaction wheels |
| Entry | IMU + GPS (when it can receive) | steer lift or drag to reach the target | grid fins, flaps, thrusters |
| Landing | IMU + GPS + radar altimeter | powered-descent guidance | gimbal + throttle |

Read down the columns and two things jump out. Navigation does the same job the whole way through, estimating the state, and the only thing that changes is which sensors it has to work with. Guidance is the one that changes most. Low down, in the thick air, it's deliberately simple, flying a fixed program, because there the structural loads on the vehicle come first, and it only starts to optimize the path once the air has thinned out. Why it's built that way is a story for [ascent guidance](lesson:ascent-guidance).

## Following a disturbance around the loop

If you want to see how a set of nested loops behaves, push on it and watch what each loop does. So let's hit a launcher with a crosswind gust near [[max-q|maximum dynamic pressure]], the point of the ascent where the air pushes hardest on the vehicle.

:::example[A gust at Max-Q]
Trace the gust through the GNC system, loop by loop, from the fastest response to the slowest.

---

Control acts first, within milliseconds to a second. The gust changes the angle of attack, and on a launcher that's aerodynamically unstable the moment this produces starts to rotate the vehicle. The rate gyros see that rotation within one sample, and the attitude autopilot gimbals the engines to stop it and bring the vehicle back to the commanded attitude. Many launchers go a step further and deliberately turn a little into the wind, which is called [[load-relief]]. They accept a small attitude error in return for a lower bending load on the structure.

Over the next few seconds, navigation notices. While the vehicle was briefly out of line its thrust pointed slightly off, and the accelerometers felt that small sideways push, so navigation's estimate of the velocity and position shifts a little. Nothing has been corrected yet. Navigation has only written down what happened.

Over tens of seconds, guidance responds, or doesn't. In the atmosphere the pitch program is open-loop, so the small error in the trajectory is simply left alone. Once closed-loop guidance takes over, it starts from the true state, as navigation estimates it, and plans a fresh path to the same orbit. So the gust ends up costing a little propellant and nothing more.

Look at how the work got divided. Each loop dealt with the part of the disturbance that lay on its own time scale, and none of them needed to know how the others worked inside.
:::

:::warning
Nothing in physics guarantees time-scale separation. It's a choice the designer makes, and it can be lost. If guidance asks for attitude changes faster than the autopilot can follow, or if the autopilot excites a slosh or bending mode that sits near its own bandwidth, the loops start to interact and the simple picture fails. A good part of the work in [TVC design](lesson:tvc-control) goes into keeping that from happening.
:::

:::recap
- Navigation estimates the state, guidance decides what to do about the target, and control makes the vehicle do it. Between them pass a state estimate, then a command (attitude and throttle), then actuator positions.
- The loops are nested ([[cascade-control]]): the output of each outer loop is the setpoint of the loop inside it.
- An inner loop with bandwidth $\omega_i$ costs an outer loop at $\omega_o$ about $\arctan(\omega_o/\omega_i)$ of phase. A separation of 5 to 10 times keeps that cost small.
- Typical rates: actuators at kHz, attitude at 50–100+ Hz, guidance once every 0.5 to 2 s.
- Modes change through the flight, and guidance changes the most, from an open-loop program in the atmosphere to closed-loop steering above it.
:::

```problem
id: trace-an-engine-out
type: self
level: 2
prompt: |
  One of nine first-stage engines shuts down cleanly 80 s after liftoff. Trace the event through control, navigation and guidance as in the gust example: what does each loop notice, on what time scale, and what does it do?
rubric:
  - Control acts first, within a fraction of a second to seconds, because the off-axis thrust produces a torque that the gimbals of the remaining engines must cancel
  - Navigation measures the lower acceleration, and its estimate stays correct
  - Guidance, once closed-loop, sees a different acceleration and replans (a longer burn, a different pitch history) to reach the same target if propellant allows
  - A mode or state-machine change may also be triggered (engine-out logic, revised cutoff targets)
solution: |
  Control responds within a second. With an outboard engine stopped, the thrust is no longer on the center line, so the vehicle starts to rotate. The autopilot sees the rate on its gyros and re-gimbals the remaining engines to cancel the torque.

  Navigation responds continuously. The accelerometers report less acceleration than planned, and the navigation estimate stays accurate, because navigation measures what happens instead of predicting it. So the state it hands to guidance is still right.

  Guidance responds over seconds to tens of seconds. In the atmosphere the open-loop program carries on, perhaps switched to an engine-out version. Once closed-loop guidance is active, it solves again from the true state with the lower thrust, which gives a longer burn and a different steering history, and it reaches the same orbit if the propellant margin allows. The state machine may also switch to an engine-out mode with revised targets. The figure in the [ascent-guidance lesson](lesson:ascent-guidance) shows the same solving again, for an upper stage that loses thrust.
```
