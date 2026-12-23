---
id: throttling-gimbaling
title: Throttling, Gimbaling and Restarts
summary: "What a propulsive landing requires of an engine beyond what the ascent required: deep throttling, a steerable
  thrust vector and restarting in flight."
minutes: 80
prereqs:
  - turbopumps-feed
  - rotational-dynamics
  - rocket-equation
exercises:
  - newtons-laws
  - nozzle-performance
  - rotational-dynamics
  - rocket-equation
objectives:
  - Find how far down an engine can be throttled, and say what stops it (injector pressure drop, instability, flow separation)
  - Compute the side force and torque produced by a gimbal deflection
  - Work out whether a landing stage can hover, and explain why a nearly empty Falcon 9 first stage cannot
  - Say what a restart requires (settled propellant, chilled hardware, ignition) and what it costs
  - Compare gimbaling with differential throttling and other methods of steering
practice:
  - finish-the-throttle-range
  - enough-engines-to-hover
  - read-it-from-the-gimbal
  - thrust-through-the-middle
  - steer-by-throttle
  - is-the-third-burn-worth-it
  - just-close-the-valves
terms:
  - throttle-range
  - engine-gimbal
  - engine-restart
  - differential-throttling
  - ullage-settling
  - minimum-throttle
notes: F_side = F sin δ ≈ F δ; torque = F δ l. Merlin throttles to ~40%, Raptor deeper; a nearly empty Falcon
  9 stage cannot hover on one engine (set up hoverslam). TEA-TEB vs spark/torch ignition. the test rocket numbers
  for problems. No figure.
---

A Falcon 9 first stage coming back to land has burned almost all of its propellant. What's left is the empty structure with its nine engines, the landing legs, the grid fins and a few metric tons of propellant. That comes to roughly 28 metric tons, which weighs about 275 kN.

It lands on a single Merlin engine. A Merlin gives 845 kN at sea level, and it can be turned down to about 40% of that and no further. Forty percent of 845 kN is 338 kN. So the smallest thrust the stage can make is *bigger than its weight*, and that means it can't hover. Whenever the engine is lit, the stage is being pushed up harder than gravity is pulling it down.

Think about what that does to a landing. If the engine lights too early, the stage comes to a stop while it's still above the platform, and then it starts to climb again. If it lights too late, the stage is still moving when it reaches the platform. The only thing that works is to light the engine at exactly the moment that brings the speed to zero just as the height comes to zero. A landing like this is informally called a "hoverslam".

How the guidance computer times that burn is worked out in [powered descent](lesson:powered-descent). Here I want to stay with the engine, because the obvious question is why nobody just builds a Merlin that turns down further. And a landing asks two more things of an engine that the ascent never asked so finely or so often: it has to steer the stage, and it has to start again in flight.

## Turning the engine down

To throttle a liquid engine you cut the flow of propellant, and the first thing to find out is what the chamber does about that. The throat is choked, and with a choked throat the chamber pressure and the mass flow are tied together through the characteristic velocity $c^*$. That was its definition, back in [nozzle performance](lesson:nozzle-performance):

$$p_c = \frac{\dot m\,c^*}{A_t}$$

The throat area $A_t$ is a hole in a piece of metal and doesn't change, and $c^*$ depends on the propellants and not on how much of them is flowing. So $p_c$ simply follows $\dot m$, and at 40% flow the chamber runs at about 40% of its full pressure.

That sounds harmless enough. What makes trouble is that other things in the engine depend on the flow too, and they don't all fall in the same proportion.

Start with the injector. The propellant gets into the chamber through small orifices, and the flow through an orifice of area $A$, with a pressure drop $\Delta p_{\text{inj}}$ across it, is

$$\dot m = C_d A\sqrt{2\rho\,\Delta p_{\text{inj}}}$$

where $\rho$ is the liquid's density and $C_d$ is the orifice's discharge coefficient. We want this the other way around, the drop that goes with a given flow. Square both sides to get rid of the root, then divide by $2\rho\,C_d^2A^2$:

$$\Delta p_{\text{inj}} = \frac{\dot m^2}{2\rho\,C_d^2A^2}$$

If the holes are a fixed size, everything underneath is a constant, and the drop goes as the square of the flow, $\Delta p_{\text{inj}} \propto \dot m^2$.

Why should we care about this pressure drop? As we saw in [turbopumps and feed systems](lesson:turbopumps-feed), it's what isolates the feed system from pressure oscillations in the chamber. When the drop is large, a small wobble in $p_c$ hardly changes the flow coming in through the orifices. Designers like it to be 15 to 20% of $p_c$, and an injector with that much drop is said to be stiff.

:::think
An injector is designed so that at full thrust its drop is a fraction $s$ of the chamber pressure. Now turn the flow down to a fraction $x$ of full. What fraction of the chamber pressure is the drop now? Guess first whether it goes up, stays the same, or goes down.

```formula
lhs: \frac{\Delta p_{\text{inj}}}{p_c}
answer: s * x
vars: [s, x]
catch:
  - answer: s * x ^ 2
    say: That's how the drop itself falls. What did the chamber pressure do in the meantime?
  - answer: s / x
    say: This one goes up as you throttle down. Which of the two pressures falls faster?
```

---

It goes down. The injector drop goes as the flow squared, so it's multiplied by $x^2$. The chamber pressure goes as the flow, so it's multiplied by only $x$. The ratio of the two is then

$$\frac{\Delta p_{\text{inj}}}{p_c} = s \times \frac{x^2}{x} = s\,x$$

so it's multiplied by exactly the throttle setting. Take an injector with a drop of 20% of $p_c$ at full thrust and throttle it to 40%. Now the drop is $0.20 \times 0.4 = 8\%$ of $p_c$.

And 8% is well below the 15 to 20% the designers wanted. With the injector that soft, a pressure oscillation in the chamber can act back on the flow through the orifices, the changed flow feeds the oscillation, and the two can grow together into [[combustion-instability]]. The low-frequency form of it, which is the one you get this way, is known as "chugging".
:::

So the injector loses its stiffness in proportion to the throttle setting, and that's the first thing that stops us turning the engine down as far as we like. There are two more.

The pumps leave their design point. A turbopump is designed for one flow and one pressure rise, and it does its best work there. Run it far below them and its efficiency falls, and worse, the flow through it can become unsteady.

And the nozzle may separate. The exit pressure is proportional to the chamber pressure, so throttling an engine lowers $p_e$ in the same ratio as $p_c$. In vacuum that wouldn't matter, but a landing happens at sea level, with the air pressing on the exhaust at the nozzle's exit. Remember that a jet pulls away from the nozzle wall once $p_e$ falls to roughly $0.4\,p_a$ or below. A nozzle that flowed comfortably full at 100% can drop under that threshold for [[flow-separation]] at a low throttle setting.

```problem
id: finish-the-throttle-range
level: 1
params:
  s: {range: [15, 26], step: 1}
  smin: {choice: [9, 10, 11]}
  pe: {range: [0.6, 1.1], step: 0.05}
derived:
  x1: 100 * smin / s
  lim: 0.4 * 1.013
  x2: 100 * lim / pe
  x: max(x1, x2)
  apart: abs(x1 - x2)
require: apart > 4
prompt: |
  This one is half done, and you finish it.

  A booster engine is going to be used for landings at sea level. At full thrust its injector drop is ${{s}}\%$ of the chamber pressure, and its exhaust leaves the nozzle at a pressure of ${{pe:.2f}}\,\text{bar}$. The holes in the injector are a fixed size. In tests, engines of this family started to chug when the injector drop was below ${{smin}}\%$ of the chamber pressure. The chief engineer wants to know the lowest throttle setting that can be allowed.

  **First,** the injector. The ratio of the drop to the chamber pressure falls in proportion to the flow, so at a throttle setting $x$ it's ${{s}}\% \times x$. That has to be at least ${{smin}}\%$, which gives

  $$x \geq \frac{ {{smin}} }{ {{s}} } = {{x1:3}}\%$$

  **Second,** the nozzle. Its exit pressure is proportional to the chamber pressure, so at a throttle setting $x$ it's ${{pe:.2f}}\,\text{bar} \times x$.

  **Third,** find what the nozzle will stand at sea level ($p_a = 1.013\,\text{bar}$, and we'll keep $p_e$ at $0.4\,p_a$ or above), and give the chief engineer one number, in percent.
answer: x
unit: "%"
hints:
  - The exhaust comes off the wall when $p_e$ falls below $0.4 \times 1.013\,\text{bar}$. At what setting does that happen?
  - You have two lowest settings now. Which one does the engine meet first on the way down?
solution: |
  The exhaust stays on the wall as long as $p_e$ is at least $0.4 \times 1.013 = {{lim:3}}\,\text{bar}$, so

  $$x \geq \frac{ {{lim:3}} }{ {{pe:.2f}} } \approx {{x2:3}}\%$$

  The injector allows ${{x1:3}}\%$ and the nozzle allows ${{x2:3}}\%$. The engine has to respect both, and coming down from full thrust it meets the higher one first. So the lowest setting is ${{x:3}}\%$.

  It matters which of the two it was, because the cures are different. If the injector stops you, you want one with a movable sleeve. If it's the nozzle, a better injector buys nothing, and you'd have to shorten the bell.
```

```problem
id: injector-stiffness
level: 2
params:
  dp0: {range: [12, 25], step: 1}
  thr: {range: [30, 80], step: 5}
derived:
  ratio: dp0 * thr / 100
prompts:
  - |
    An injector is designed with a pressure drop of ${{dp0}}\%$ of the chamber pressure at full thrust. The engine is throttled to ${{thr}}\%$ of full flow. What is the injector pressure drop now, as a percentage of the new chamber pressure?
  - |
    At 100% thrust an engine's injector drop is ${{dp0}}\%$ of $p_c$. Find $\Delta p_{\text{inj}}/p_c$, in percent, at ${{thr}}\%$ flow.
answer: ratio
unit: "%"
hint: $\Delta p_{\text{inj}} \propto \dot m^2$, while $p_c \propto \dot m$.
solution: |
  Call the flow fraction $x = {{thr}}/100$. The injector drop goes as $x^2$ and the chamber pressure as $x$, so their ratio goes as $x$, and all we have to do is multiply the full-thrust figure by it:

  $$\frac{\Delta p_{\text{inj}}}{p_c} = {{dp0}}\% \times \frac{ {{thr}} }{100} = {{ratio:3}}\%$$
```

## How far down an engine goes

What do engineers do about all this? The main answer is an injector whose holes aren't a fixed size. If the orifice area $A$ shrinks as the flow falls, the pressure drop across it can be kept up, and the $\dot m^2$ argument no longer applies. The usual way to do it is the [[pintle-injector]], which has a movable sleeve that closes down the opening as the engine is throttled (it's described in [injection and ignition](lesson:injection-ignition)).

The descent engine of the Apollo lunar module used one, and it could be throttled down to about 10% of full thrust. Merlin uses a pintle injector as well.

So an engine's [[throttle-range]] isn't something you find out after it's built. It's decided in the design and paid for in hardware, and different engines have made very different choices:

| Engine | Lowest throttle setting |
|---|---|
| Apollo lunar module descent engine | about 10% |
| Merlin 1D | about 40% |
| Shuttle RS-25 | about 67% |

(The RS-25's range ran from about 67% up to 109% of its rated thrust.) That lowest setting is the engine's [[minimum-throttle|minimum throttle]], and for the Merlin that 40% is the number the landing has to live with.

:::note
I cheated a little in the opening when I took 40% of the sea-level thrust. At sea level the throttled thrust is a bit lower than the simple percentage suggests, because the ambient-pressure penalty $p_a A_e$ doesn't shrink with the throttle setting. It's the vacuum thrust that scales. For Merlin, $F_{SL} \approx 0.4 F_{\text{vac}} - p_a A_e \approx 0.4 \times 914 - 69 \approx 300\,\text{kN}$, somewhat less than 338. Either is more than the 275 kN the landing stage weighs, so the conclusion stands, and later lessons keep the round 338 kN.
:::

```problem
id: hover-check
level: 2
cases:
  - {veh: a returning Falcon 9 first stage, Fmax: 845, unit: t, scale: 1000, mlo: 26, mhi: 34}
  - {veh: a nearly empty test rocket, Fmax: 30, unit: kg, scale: 1, mlo: 1200, mhi: 1320}
params:
  thr: 40
  f: {range: [0, 1], step: 0.1}
derived:
  m: round(mlo + f * (mhi - mlo), 0)
  mkg: m * scale
  Fmin: Fmax * 1000 * thr / 100
  FkN: Fmax * thr / 100
  W: mkg * g0
  acc: (Fmin - W) / mkg
require: abs(acc) > 0.05
prompts:
  - |
    A vehicle is coming in to land on one engine, and its mass is ${{m}}$ {{unit}}. The engine gives ${{Fmax}}\,\text{kN}$ at full thrust and can be throttled down to ${{thr}}\%$. With the engine at minimum throttle and pointing straight down, what is the vehicle's vertical acceleration, in m/s², taking upward as positive?
answer: acc
unit: m/s²
abs: 0.05
hints:
  - The minimum thrust is the throttle fraction times the full thrust.
  - The net force is the thrust minus the weight $m g_0$.
solution: |
  First find the least thrust the engine can give, $F_{\min} = {{thr}}\% \times {{Fmax}}\,\text{kN} = {{FkN}}\,\text{kN} = {{Fmin}}\,\text{N}$.

  Against that we have the weight, $W = {{mkg}} \times 9.807 \approx {{W:4}}\,\text{N}$.

  The net upward force is the difference, and dividing it by the mass gives the acceleration:

  $$a = \frac{F_{\min} - W}{m} = \frac{ {{Fmin}} - {{W:4}} }{ {{mkg}} } \approx {{acc:.2f}}\,\text{m/s}^2$$

  If the answer is positive, even the lowest thrust *accelerates the vehicle upward*. It can't hover, and it has to time its burn so that it reaches zero speed exactly at the ground. If the answer is negative, the vehicle can throttle down to a hover.
```

```problem
id: enough-engines-to-hover
level: 2
params:
  M: {range: [250, 1500], step: 50}
  pc: {range: [4, 7], step: 0.5}
  tw: {range: [1.25, 1.45], step: 0.05}
  x: {range: [30, 60], step: 5}
derived:
  m: round(M * pc / 100)
  W: M * 9.807
  tot: tw * W
  w: m * 9.807
  most: 100 * w / x
  ratio: tot / most
  n: ceil(ratio)
  part: ratio - floor(ratio)
require: [part > 0.08, part < 0.92, ratio > 3]
prompt: |
  You're laying out a new launch vehicle. It'll weigh ${{M}}\,\text{t}$ on the pad, and to get away smartly its first stage needs a thrust of ${{tw}}$ times that weight. When the first stage comes back to land it's nearly empty, at ${{m}}\,\text{t}$. It will land on one engine, and the customer wants it to be able to hover just above the platform.

  All the engines will be alike, and the engine team can promise that they'll throttle down to ${{x}}\%$ of their sea-level thrust. What's the smallest number of engines the first stage can have?
answer: n
abs: 0.1
hints:
  - To hover, one engine at its lowest setting must push no harder than the empty stage weighs.
  - That limits how strong one engine can be. How many of those does the launch take?
solution: |
  Two moments in the flight pull in opposite directions. The launch wants a lot of thrust and the landing wants very little. At the landing the stage weighs ${{m}} \times 9.807 = {{w:5}}\,\text{kN}$, and one engine at ${{x}}\%$ mustn't push harder than that. So at full thrust an engine can give at most

  $$F = \frac{ {{w:5}} }{ {{x}}\% } \approx {{most:4}}\,\text{kN}$$

  At launch we need ${{tw}} \times {{M}} \times 9.807 \approx {{tot:5}}\,\text{kN}$ in all, and that takes

  $$\frac{ {{tot:5}} }{ {{most:4}} } \approx {{ratio:3}}$$

  engines of that size. You can't have part of an engine, and rounding down would make each one too strong to hover, so it's ${{n}}$.

  Do the same sum for a Falcon 9, with 549 t on the pad, a thrust of 1.41 times its weight, 28 t at landing and engines that go down to 40%, and it asks for 12 engines. It has nine, so it can't hover. A cluster of small engines is easier to land on, and you pay for it in plumbing and in the number of things that can fail.
```

## Steering with the whole engine

Most rockets steer by tilting the engine itself, on a mount called an [[engine-gimbal]]. Picture the thrust $F$ as an arrow along the vehicle's axis, and now tilt it by an angle $\delta$. It splits into two parts, one still along the axis and one sideways. The gimbal sits at the back of the vehicle, on the centerline, a distance $l$ behind the center of mass.

:::think
What [[torque]] does the tilted engine produce about the center of mass?

```formula
lhs: \tau
answer: F * l * sin(delta)
vars: [F, l, delta]
symbols: {delta: \delta}
catch:
  - answer: F * l * cos(delta)
    say: That part of the thrust still points along the centerline, straight through the center of mass. Can it turn anything?
  - answer: F * sin(delta)
    say: That's the sideways force. A torque needs a lever arm.
  - answer: F * l * delta
    say: That's what it comes to when the angle is small, and we'll use it. What is it exactly?
```

---

The part along the axis is $F\cos\delta$. It acts along the vehicle's centerline, which passes through the center of mass, so it pushes the vehicle forward and turns nothing. The sideways part is the one that steers:

$$F_{\text{side}} = F\sin\delta \approx F\delta \quad(\delta \text{ in radians})$$

It acts a distance $l$ from the center of mass, so the torque is

$$\tau = F\,l\sin\delta \approx F\,\delta\,l$$
:::

A torque on a body with moment of inertia $I$ gives it an angular acceleration, here in pitch, of $\ddot\theta = \tau/I$. That's all there is to it: tilt the engine, get a torque, and the vehicle starts to rotate.

I've replaced $\sin\delta$ by $\delta$ in both the force and the torque, and you should ask how much that costs. Gimbals don't swing far, so not much. At 8°, which is about as far as they go, $\sin\delta$ and $\delta$ differ by 0.3%.

The figure shows the test rocket's engine on its gimbal. Swing it and watch the side force and the torque grow almost in proportion to the angle, while the thrust along the axis hardly changes.

::widget{name="gimbal-mount"}

:::example[The test rocket at full deflection]
The test rocket is a small single-engine rocket that takes off and lands vertically, and it's the example vehicle of the control lessons. It has a 30 kN engine on a gimbal limited to ±8°, 3.0 m behind its center of mass, and its pitch moment of inertia is about 9,000 kg·m². At full thrust and full deflection, find the side force, the torque and the pitch acceleration.

---

We want an angular acceleration, and that's a torque over a moment of inertia, so work toward the torque. We start with the side force. The angle is $\delta = 8° = 0.1396\,\text{rad}$, and $F_{\text{side}} = 30{,}000 \times \sin 8° = 4{,}175\,\text{N}$. That's about a seventh of the thrust, pushing sideways on the tail.

It acts 3.0 m from the center of mass, so the torque is $\tau = F_{\text{side}}\,l = 4{,}175 \times 3.0 \approx 12{,}500\,\text{N·m}$.

Divide by the moment of inertia for the pitch acceleration, $\ddot\theta = 12{,}500 / 9{,}000 = 1.39\,\text{rad/s}^2$, or about $80°/\text{s}^2$. That's a lot. Held for one second it would have the rocket turning at 80° per second.

What did it cost along the axis? The axial thrust is down to $30{,}000\cos 8° = 29{,}708\,\text{N}$, a loss of 1%. So steering is cheap, and since full deflection gives far more pitch acceleration than a rocket wants, the control system will rarely need more than a couple of degrees.
:::

:::rule[Gimbal numbers]
Gimbal limits are typically a few degrees, up to about ±8°. The engine is moved by hydraulic or electromechanical actuators that respond within tens of milliseconds (bandwidths of roughly 5 to 20 Hz). The available torque is proportional to the thrust, so it shrinks as the engine is throttled down, and that's just when a landing vehicle needs fine control.
:::

```problem
id: gimbal-torque
level: 1
quick: true
params:
  thr: {range: [40, 100], step: 10}
  d: {range: [1, 8], step: 0.5}
  F0: 30000
  l: 3.0
derived:
  F: F0 * thr / 100
  FkN: F / 1000
  Fs: F * sind(d)
  tau: Fs * l
prompts:
  - |
    The test rocket is running at ${{thr}}\%$ of its 30 kN maximum thrust, with its engine gimbaled by ${{d}}°$. The gimbal is ${{l}}\,\text{m}$ from the center of mass. What torque does the engine exert about the center of mass?
  - |
    The test rocket's engine is at ${{thr}}\%$ throttle (30 kN maximum) with a gimbal angle of ${{d}}°$. Find the pitch torque about the center of mass, which is 3.0 m ahead of the gimbal.
answer: tau
unit: N·m
solution: |
  The engine is throttled, so first get the thrust it's actually making, $F = {{thr}}\% \times 30\,\text{kN} = {{FkN}}\,\text{kN} = {{F}}\,\text{N}$.

  Tilting that by the gimbal angle gives a side force $F\sin\delta = {{F}} \times \sin {{d}}° = {{Fs:4}}\,\text{N}$.

  The side force acts ${{l}}\,\text{m}$ from the center of mass, so the torque is

  $$\tau = F\,l\sin\delta = {{Fs:4}} \times {{l}} \approx {{tau:3}}\,\text{N·m}$$
```

```problem
id: gimbal-pitch-accel
level: 2
params:
  thr: {range: [40, 100], step: 10}
  d: {range: [0.5, 4], step: 0.5}
  I: {range: [7000, 11000], step: 500}
derived:
  F: 30000 * thr / 100
  tau: F * 3.0 * sind(d)
  alpha: tau / I
  adeg: deg(alpha)
prompt: |
  In flight the test rocket runs at ${{thr}}\%$ throttle (30 kN maximum) with its engine deflected by ${{d}}°$. The gimbal is 3.0 m behind the center of mass, and the pitch moment of inertia is ${{I}}\,\text{kg·m}^2$. What pitch angular acceleration results, in degrees per second squared?
answer: adeg
unit: °/s²
hint: Find the torque $F l \sin\delta$, then $\ddot\theta = \tau / I$, and convert from radians to degrees at the end.
solution: |
  The thrust at this throttle setting is ${{F}}\,\text{N}$, and its side component, acting 3.0 m from the center of mass, gives the torque:

  $$\tau = F\,l\sin\delta = {{F}} \times 3.0 \times \sin {{d}}° = {{tau:5}}\,\text{N·m}$$

  Divide by the moment of inertia to get the angular acceleration. It comes out in radians, so convert to degrees at the end:

  $$\ddot\theta = \frac{\tau}{I} = \frac{ {{tau:5}} }{ {{I}} } \approx {{alpha:4}}\,\text{rad/s}^2 \approx {{adeg:3}}\,°/\text{s}^2$$
```

```problem
id: read-it-from-the-gimbal
level: 2
params:
  x: {range: [45, 80], step: 1}
  gap: {range: [8, 20], step: 2}
  d: {range: [1, 3], step: 0.5}
  T: {range: [0.5, 1], step: 0.1}
  w0: {range: [0.5, 3], step: 0.5}
  I: {range: [7500, 10000], step: 500}
derived:
  set: x + gap
  w1: round(w0 + deg(30000 * x / 100 * 3 * sind(d) / I) * T, 2)
  dw: w1 - w0
  al: rad(dw / T)
  tau: I * al
  F: tau / (3 * sind(d))
  FkN: F / 1000
  thr: 100 * F / 30000
prompt: |
  The test rocket has come down harder than it should have. Its engine had been told to run at ${{set}}\%$ of full thrust for the landing burn, and you'd like to know whether it did, but the sensor that reads the chamber pressure had failed. The recorder does have this, from a part of the burn when the gimbal was held still:

  | | |
  |:--|:--:|
  | Gimbal angle | ${{d:.1f}}°$ |
  | Time it was held | ${{T:.1f}}\,\text{s}$ |
  | Pitch rate at the start | ${{w0:.1f}}\,°/\text{s}$ |
  | Pitch rate at the end, in the same direction | ${{w1:.2f}}\,°/\text{s}$ |

  The engine gives 30 kN at full thrust. Its gimbal is 3.0 m behind the center of mass, and the pitch moment of inertia was ${{I}}\,\text{kg·m}^2$. Leave out the push of the air. What was the engine really giving, in percent of full thrust?
answer: thr
unit: "%"
tolerance: 0.03
hints:
  - The pitch rate changed because of a torque. How big was it?
  - The rates are in degrees per second, and a torque needs radians.
solution: |
  Nothing on the recorder reads thrust, but the thrust is what turned the rocket, so we can work back from how fast the turning changed. The pitch rate went up by ${{w1:.2f}} - {{w0:.1f}} = {{dw:.2f}}\,°/\text{s}$ in ${{T:.1f}}\,\text{s}$. In radians that's an angular acceleration of

  $$\ddot\theta = \frac{ {{dw:.2f}} }{ {{T:.1f}} } \times \frac{\pi}{180} \approx {{al:4}}\,\text{rad/s}^2$$

  The torque behind it was $I\ddot\theta = {{I}} \times {{al:4}} \approx {{tau:4}}\,\text{N·m}$. The gimbal makes a torque $F\,l\sin\delta$, so

  $$F = \frac{ {{tau:4}} }{3.0 \times \sin {{d:.1f}}°} \approx {{F:3}}\,\text{N}$$

  which is ${{thr:3}}\%$ of 30 kN. The engine had been told ${{set}}\%$, so it was giving too little, and that would explain the hard landing.
```

```problem
id: gimbal-axial-loss
type: expression
level: 1
vars: {F: [1000, 100000], d: [0.01, 0.14]}
symbols: {d: \delta}
prompt: |
  An engine of thrust $F$ is gimbaled by an angle $\delta$. Write the loss of thrust along the vehicle's axis, exactly.
answer: F * (1 - cos(d))
catch:
  - {answer: F * cos(d), say: "That's what is left along the axis. How much was lost?"}
  - {answer: F * sin(d), say: "That's the sideways part. What happened to the part along the axis?"}
answerTex: F(1-\cos\delta) \approx F\delta^2/2
solution: |
  Before the tilt the whole of $F$ was along the axis, and afterward only $F\cos\delta$ is, so the loss is

  $$F - F\cos\delta = F(1 - \cos\delta) \approx \tfrac12 F\delta^2$$

  where the last step uses $\cos\delta \approx 1 - \delta^2/2$ for a small angle. Notice the power of $\delta$. The loss is of *second order* in $\delta$ and the side force is of first order, so for a small angle you get a useful side force and lose almost nothing. That's why steering by gimbal costs so little.
```

```problem
id: thrust-through-the-middle
level: 3
params:
  y: {range: [1, 1.6], step: 0.1}
  l1: {range: [14, 20], step: 1}
  l2: {range: [8, 12], step: 0.5}
  F: {range: [600, 1000], step: 50}
  dm: {choice: [6, 7, 8]}
derived:
  tl: y / l2
  big: atand(tl)
  small: atand(y / l1)
  s: F * l2 * sind(dm)
  c: F * y * cosd(dm)
  net: s - c
  far: abs(net)
require: far > 30
prompt: |
  A stage has two engines side by side, each a distance $y$ from the centerline, and each on its own gimbal. In flight one of them shuts down. The other keeps running, and now it's pushing from one side. We'd like to know whether the flight can go on.
steps:
  - ask: |
      The center of mass is on the centerline, a distance $l$ ahead of the engines. How far does the good engine have to be tilted so that the stage doesn't start to turn? Give the tangent of the angle.
    lhs: \tan\delta
    answer: y / l
    vars: [y, l]
    catch:
      - {answer: l / y, say: "The engine is close to the centerline and far behind the center of mass. Should the tilt be large or small?"}
      - {answer: y / sqrt(y ^ 2 + l ^ 2), say: "That's the sine of the angle you want. What's its tangent?"}
    hints:
      - A force makes no torque about a point if its line passes through that point.
    solution: |
      The thrust makes no torque about the center of mass if its line passes through it. Seen from the engine, the center of mass is $l$ ahead and $y$ to the side, so

      $$\tan\delta = \frac{y}{l}$$

      You get the same from the torques. The part along the axis has the lever arm $y$ and the side part has $l$, and they balance when $F\cos\delta\,y = F\sin\delta\,l$.
  - ask: |
      The engines are ${{y}}\,\text{m}$ from the centerline. When the engine fails, the center of mass is ${{l1}}\,\text{m}$ ahead of them. As the tanks drain it moves back toward the heavy engines, and at the end of the burn it's ${{l2}}\,\text{m}$ ahead. What's the largest angle the gimbal will have to hold, in degrees?
    answer: big
    unit: °
    solution: |
      The nearer the center of mass is to the engines, the more the engine has to lean to point at it, so the end of the burn is the worst moment:

      $$\delta = \arctan\frac{ {{y}} }{ {{l2}} } \approx {{big:3}}°$$

      At the moment of the failure it's only ${{small:3}}°$. A check made there would have looked a good deal better than things really are.
  - ask: |
      The gimbal can't tilt further than ${{dm}}°$, and the engine gives ${{F}}\,\text{kN}$. At the end of the burn, with the engine leaning toward the center of mass as far as it'll go, what net torque does it make about the center of mass, in kN·m? Count it positive if the lean more than makes up for the engine being off to one side, and negative if it falls short.
    answer: net
    unit: kN·m
    abs: 9
    hints:
      - The side part of the thrust acts at the lever arm $l$ and the part along the axis at the lever arm $y$. They work against each other.
    solution: |
      The side part of the thrust turns the stage one way and the axial part, which is off to one side, turns it the other:

      $$F\,l\sin\delta = {{F}} \times {{l2}} \times \sin {{dm}}° \approx {{s:4}}\,\text{kN·m}, \qquad F\,y\cos\delta = {{F}} \times {{y}} \times \cos {{dm}}° \approx {{c:4}}\,\text{kN·m}$$

      The difference is ${{net:3}}\,\text{kN·m}$. If it's positive, that's what is left over for steering, and the flight can go on, with the stage flying a little sideways. If it's negative, the control system has nothing left and the stage will tumble before the tanks are empty. You'd have to shut down early, or mount the engines closer together in the first place.
```

## Other ways to steer

A gimbal isn't the only way to turn a rocket, and some vehicles can't use one. Anything that puts a force off to one side of the center of mass will do, and over the years people have tried most of the possibilities.

| Method | How it makes a torque | Seen on |
|---|---|---|
| Gimbal | tilt the whole engine | most liquid engines; Shuttle boosters (flexible nozzle bearing) |
| [Differential throttling](term:differential-throttling) | more thrust on one side | N1 (partly); multi-engine landers |
| Vernier thrusters | small extra gimbaled chambers | Soyuz, early Atlas |
| Jet vanes | deflectors in the exhaust | V-2 |
| Secondary injection | inject fluid into one side of the nozzle | Titan III boosters |
| Reaction control | separate small thrusters | upper stages, landers in coast |

The one to look at closely is [[differential-throttling|differential throttling]], because any vehicle with more than one engine gets it for free: run the engines on one side a little harder and the vehicle turns. So why does anyone bother with gimbals? Let's put numbers on a case and see.

:::think
A vehicle has two engines, each of thrust $F$, mounted a distance $y$ on either side of the centerline, with the plane of the engines $l$ behind the center of mass. We could gimbal both engines by a small angle $\delta$. What *difference* in thrust $\Delta F$ between the engines would give the same torque with no gimbals at all? Write it as a fraction of $F$.

```formula
lhs: \frac{\Delta F}{F}
answer: 2 * delta * l / y
vars: [delta, l, y]
symbols: {delta: \delta}
catch:
  - answer: delta * l / y
    say: How many engines are being gimbaled?
  - answer: 2 * delta * y / l
    say: Check the lever arms. Which one goes with the gimbals, and which with the throttles?
  - answer: 4 * delta * l / y
    say: If one engine goes up by half the difference and the other down by half, what torque do the two halves add up to?
```

---

Take the two torques one at a time. With the gimbals, each engine gets a side force $F\delta$ acting a distance $l$ behind the center of mass, and there are two engines, so the torque is $2F\delta l$.

With the throttles, both thrusts stay parallel to the axis, each a distance $y$ from the centerline, and they turn the vehicle in opposite directions. If they're equal they cancel. If one is bigger by $\Delta F$, what's left over is the torque of that difference, $\tau = \Delta F\,y$.

Set the two equal, $\Delta F\,y = 2F\delta l$, and divide by $F y$:

$$\frac{\Delta F}{F} = \frac{2\delta l}{y}$$

Try it on a stage whose engines are $y = 1\,\text{m}$ off the centerline and $l = 10\,\text{m}$ behind the center of mass, gimbaled by 2°, which is 0.0349 radians. Then $\Delta F/F = 2 \times 0.0349 \times 10/1 = 0.70$. The two thrusts would have to differ by 70% of an engine's thrust just to match a gimbal angle of 2°.

You can see in the formula why it's so lopsided. The small angle $\delta$ is multiplied by $l/y$, which here is 10. The gimbal's lever arm is the length of the vehicle, and the throttle's lever arm is only the spacing of the engines, which is usually much smaller.

There's a second thing against it. An engine's thrust changes slowly compared with the stroke of an actuator, so even where the torque is there, it arrives late. Differential throttling is useful mainly as a backup, or on wide, squat vehicles where $y$ isn't so small.
:::

The drawing puts the two lever arms side by side, to the proportions of that example.

::figure[Two ways to make the same pitching torque on a two-engine stage, drawn to the proportions of the example. Gimbaling works through the long lever arm $l$, and differential throttling only through the short one, $y$.]{src="figures/throttling-gimbaling-lever-arms.svg" alt="Two outlines of the same two-engine stage, with the center of mass marked 10 meters ahead of the engines. Left: both thrust lines are tilted by a small angle delta, and their side forces act at the engines, a lever arm l of 10 meters from the center of mass. Right: the thrusts stay parallel to the axis but one is larger than the other by delta F, and the difference acts at the engine offset y of 1 meter from the centerline."}

```problem
id: differential-equivalent
level: 3
params:
  l: {range: [8, 30], step: 1}
  y: {range: [0.8, 3], step: 0.2}
  d: {range: [0.25, 1.5], step: 0.25}
derived:
  dr: rad(d)
  frac: 2 * dr * l / y
  pct: 100 * frac
require: frac < 0.9 && frac > 0.1
prompt: |
  A two-engine stage has its engines ${{y}}\,\text{m}$ on either side of the centerline and ${{l}}\,\text{m}$ behind the center of mass. The control system demands the torque that gimbaling both engines by ${{d}}°$ would produce. If the gimbals are locked instead and the engines are throttled differentially, what difference in thrust is needed, as a percentage of one engine's thrust?
answer: pct
unit: "%"
hints:
  - Two engines each gimbaled by $\delta$ give $\tau = 2F l\sin\delta \approx 2F\delta l$.
  - A thrust difference $\Delta F$ between engines at $\pm y$ gives $\tau = \Delta F\,y$.
solution: |
  The throttles have to supply the torque the gimbals would have, so set the two equal, $\Delta F\,y = 2F\delta l$. The angle has to be in radians, $\delta = {{d}}° = {{dr:4}}\,\text{rad}$. Then divide by $Fy$:

  $$\frac{\Delta F}{F} = \frac{2\delta l}{y} = \frac{2 \times {{dr:4}} \times {{l}} }{ {{y}} } \approx {{frac:3}}$$

  That's ${{pct:3}}\%$ of one engine's thrust. The ratio $l/y$, one lever arm divided by the other, is why a small gimbal angle does as much as a large difference in throttle.
```

```problem
id: steer-by-throttle
level: 3
params:
  m: {range: [5.5, 9], step: 0.5}
  Fm: {range: [48, 56], step: 2}
  y: {range: [1.6, 2.2], step: 0.1}
  I: {range: [16000, 24000], step: 1000}
derived:
  W: m * 9.81
  h: W / 2
  lo: 0.4 * Fm
  up: Fm - h
  dn: h - lo
  k: min(up, dn)
  dF: 2 * k
  tau: dF * y
  acc: deg(tau * 1000 / I)
  tg: W * 1.5 * sind(5)
require: k > 3
prompt: |
  A wide, squat lander is coming straight down, slowly and at a steady speed, on two engines, ${{y}}\,\text{m}$ on either side of its centerline. Its mass is ${{m}}\,\text{t}$ and its moment of inertia in pitch is ${{I}}\,\text{kg·m}^2$. Each engine can give anything from 40% to 100% of ${{Fm}}\,\text{kN}$.

  Then the gimbals freeze, with both engines pointing straight down. The flight computer can still set the two throttles separately, but the steady descent has to go on. What's the largest angular acceleration it can still give the lander, in degrees per second squared? Take $g = 9.81\,\text{m/s}^2$.
answer: acc
unit: °/s²
tolerance: 0.03
hints:
  - A steady speed fixes the sum of the two thrusts. What's each one before you start to steer?
  - Move one engine up and the other down by the same amount. Which of them runs out of room first?
solution: |
  A steady descent means that the two thrusts add up to the weight, ${{m}} \times 9.81 = {{W}}\,\text{kN}$, so each engine starts from ${{h}}\,\text{kN}$. To steer without changing the descent, one goes up by some amount and the other comes down by the same.

  The one going up has ${{Fm}} - {{h}} \approx {{up:3}}\,\text{kN}$ of room. The one coming down can't go below 40%, which is ${{lo}}\,\text{kN}$, so it has ${{h}} - {{lo}} \approx {{dn:3}}\,\text{kN}$. The smaller of the two is the limit, and the thrusts can differ by twice that, ${{dF}}\,\text{kN}$.

  $$\tau = \Delta F\,y = {{dF}} \times {{y}} \approx {{tau:3}}\,\text{kN·m}, \qquad \ddot\theta = \frac{\tau}{I} \approx {{acc:3}}\,°/\text{s}^2$$

  That's plenty, and it's because of the shape. Suppose the gimbals had been working, with a swing of 5° and a lever arm of only $1.5\,\text{m}$. They'd have given about ${{tg:3}}\,\text{kN·m}$. On a long, thin stage it's the other way around. What I'd still worry about is time, since an engine is slow to change its thrust.
```

## Restarting in flight

A Falcon 9 first stage lights its engines three or four times in a flight: at liftoff, for a boostback burn when it's returning to the launch site, for an entry burn, and for the landing burn. On the pad the first of those has every kind of help from the ground. The others happen in flight, and each [[engine-restart]] has three problems to get past.

The first is finding the propellant. While the stage coasts it's in free fall, and so is the liquid in its tanks, which means the liquid floats. It may cling to the walls and leave gas sitting over the outlet at the bottom. That's dangerous, because a turbopump that swallows gas when it was expecting liquid has almost nothing to push against, and it can overspeed and destroy itself.

So before a start the vehicle fires small thrusters to give itself a gentle forward acceleration $a$, which pushes the liquid to the back of the tank. This is [[ullage-settling]]. (On a returning first stage, aerodynamic drag and the attitude thrusters help with the job.) How long does it take? Sit in the frame of the tank. There the settling thrust looks like a weak gravity of strength $a$, pointing aft, and the liquid falls through the tank under it. Something that falls from rest covers $L = \tfrac12 a t^2$, so to fall a distance $L$ takes

$$t = \sqrt{\frac{2L}{a}}$$

The drawing shows the sequence.

::figure[Settling the propellant before a restart. In free fall the liquid wanders and gas can cover the outlet. A small forward acceleration from the settling thrusters makes the liquid fall to the aft end of the tank and cover the outlet before the engine starts.]{src="figures/throttling-gimbaling-ullage-settling.svg" alt="Three frames of a propellant tank with its outlet at the bottom. First, coasting: the liquid floats in blobs and clings to the walls, and a gas bubble sits over the outlet. Second, small thrusters accelerate the stage forward and the liquid moves toward the aft end. Third, the liquid has collected at the aft end and covers the outlet, and the engine can start."}

The second problem is that the hardware has to be cold. Cryogenic propellant that meets warm pumps and lines boils, and a pump full of vapor stops pumping. So before a start the engine bleeds some propellant through the hardware, for no purpose except to *chill it down*.

The third is what lights the fire, and [injection and ignition](lesson:injection-ignition) has the details. Merlin uses TEA-TEB, a mixture of triethylaluminum and triethylborane that ignites on contact with oxygen, with a characteristic green flash. It's simple, but each start uses up a charge from a limited supply, so the number of starts is limited too. The other common way is a torch igniter driven by a spark, which is used on engines such as the RL10 and, according to SpaceX, on Raptor. That needs only electricity, and it allows many restarts. And hypergolic propellants, which ignite when they touch each other, need no igniter at all.

```problem
id: ullage-settling-time
level: 2
params:
  m: {range: [8, 30], step: 1}
  n: {int: [2, 4]}
  Ft: {range: [100, 500], step: 50}
  L: {range: [2, 8], step: 0.5}
derived:
  a: n * Ft / (m * 1000)
  t: sqrt(2 * L / a)
prompt: |
  Before restarting its engine, an upper stage of ${{m}}\,\text{t}$ fires ${{n}}$ settling thrusters of ${{Ft}}\,\text{N}$ each. The liquid has to move about ${{L}}\,\text{m}$ to collect over the tank outlet. Roughly how long must the thrusters fire? Treat the liquid as starting at rest relative to the tank.
answer: t
unit: s
hint: In the frame of the tank, the liquid "falls" backward with the stage's acceleration $a = F/m$.
solution: |
  The thrusters together push the whole stage, so it accelerates at

  $$a = \frac{ {{n}} \times {{Ft}} }{ {{m}}\times10^3 } = {{a:4}}\,\text{m/s}^2$$

  In the frame of the tank that's an effective gravity, and the liquid falls through ${{L}}\,\text{m}$ under it. From $L = \tfrac12 a t^2$,

  $$t = \sqrt{\frac{2L}{a}} = \sqrt{\frac{2 \times {{L}} }{ {{a:4}} }} \approx {{t:3}}\,\text{s}$$

  Real settling is less tidy than this. The liquid sloshes and arrives in separate masses, so designers add a margin. But the order of magnitude is right.
```

```problem
id: is-the-third-burn-worth-it
level: 3
params:
  m0: {range: [14, 24], step: 1}
  ve: {range: [3300, 3500], step: 50}
  S: {range: [8, 40], step: 2}
  Fs: {range: [200, 500], step: 50}
  L: {range: [2, 5], step: 0.5}
  c: {range: [1, 2], step: 0.25}
  tc: {range: [40, 80], step: 10}
derived:
  a: Fs / (m0 * 1000)
  tf: sqrt(2 * L / a)
  ts: 3 * tf
  vs: 220 * 9.807
  ms: Fs * ts / vs
  mc: c * tc
  dm: ms + mc
  loss: ve * ln(m0 * 1000 / (m0 * 1000 - dm))
  gain: S - loss
  far: abs(gain)
require: far > 2.5
prompt: |
  An upper stage is coasting in orbit, with its payload and the rest of its propellant, ${{m0}}\,\text{t}$ in all. The plan is to finish the mission with one burn that empties the tanks, at an exhaust velocity of ${{ve}}\,\text{m/s}$.

  A mission planner has found that waiting and making a small correction first, as a burn of its own, would bring down the $\Delta v$ the mission needs by ${{S}}\,\text{m/s}$. But that takes one more start of the engine, and before every start:

  - the settling thrusters fire, ${{Fs}}\,\text{N}$ in all at an $I_{sp}$ of 220 s. The liquid has ${{L}}\,\text{m}$ to fall to the outlet, and the rule is to keep them on for three times as long as a clean fall would take
  - liquid oxygen is run through the pump to chill it, at ${{c}}\,\text{kg/s}$ for ${{tc}}\,\text{s}$, and goes overboard

  How many meters per second does the mission gain by adding the burn? Make it negative if it loses. (Count the extra start's propellant as gone before either burn, and leave out the slight push that the settling thrusters give.)
answer: gain
unit: m/s
abs: 0.8
hints:
  - How many kilograms does one more start use up, all told?
  - Those kilograms were going to be thrown out of the main engine. What $\Delta v$ would the stage have had with them, and what does it have without?
solution: |
  The saving is in meters per second and the cost is in kilograms, so turn the cost into meters per second.

  The settling comes first. The thrusters give the stage ${{Fs}}/({{m0}}\times10^3) = {{a}}\,\text{m/s}^2$, so a clean fall takes $\sqrt{2L/a} = {{tf:3}}\,\text{s}$ and they stay on for ${{ts}}\,\text{s}$. Their flow is the thrust over the exhaust velocity, so they use

  $$\frac{ {{Fs}} \times {{ts}} }{220 \times 9.807} \approx {{ms:3}}\,\text{kg}$$

  The chill-down uses ${{c}} \times {{tc}} = {{mc}}\,\text{kg}$, a good deal more. Together that's ${{dm:.1f}}\,\text{kg}$ that won't go through the main engine.

  The tanks end up empty either way, so the final mass is the same, and in the [rocket equation](lesson:rocket-equation) only the starting mass changes. The loss is

  $$v_e\ln\frac{m_0}{m_0 - \Delta m} \approx {{loss:3}}\,\text{m/s}$$

  against the ${{S}}\,\text{m/s}$ saved, so the extra burn changes things by ${{gain:.1f}}\,\text{m/s}$. If that's only a few meters per second to the good I'd leave it out, because there's a cost that isn't in the sum. Every start is one more chance for the engine not to light, and on some engines it uses up a charge of igniter that can't be replaced.
```

```problem
id: just-close-the-valves
type: self
level: 2
prompt: |
  A booster engine is cleared to run between 60% and 100% of full flow. At full flow its chamber is at 100 bar, the pressure drop across its injector is 20 bar, and the exhaust leaves the nozzle at 0.9 bar. The holes in the injector are a fixed size.

  The booster has turned out light, and to land gently the engine would have to go down to 35%. A colleague writes: "The valves can do that already. Let's just close them further and change one line in the software."

  Write the reply. Say what would happen inside the engine at 35% at sea level, with at least two numbers, and say what you'd do instead.
rubric:
  - The injector drop falls to about 2.5 bar, 7% of the chamber pressure, well below the 15 to 20% that's wanted, so the engine may chug
  - The exit pressure falls to about 0.3 bar, below 0.4 of sea-level pressure, so the flow can separate inside the bell and shake it
  - Proposes something real, such as an injector with a movable sleeve, a shorter bell, several smaller engines, or a landing burn timed to need no hover, and wants it tested on a stand before it flies
solution: |
  The valves can do it, but I don't think the engine can.

  At 35% flow the chamber drops to 35 bar. The drop across the injector goes as the square of the flow, so it falls to $20 \times 0.35^2 = 2.45\,\text{bar}$, and that's only 7% of the chamber pressure, where it was 20%. Even at the 60% we're cleared for it's down to 12%. With so little drop, a wobble in the chamber pressure changes the flow that comes in, and the two can feed each other until the engine chugs.

  The nozzle is in trouble too. Its exit pressure follows the chamber, so it falls to $0.9 \times 0.35 \approx 0.32\,\text{bar}$, about 0.31 of the pressure outside. We like to stay above 0.4. Below that the exhaust can come away from the wall, unevenly, and push the bell sideways.

  The cheapest way out is not to throttle that far. We can keep the engine at 60% and time the landing burn so that the speed reaches zero at the ground. If we must have a gentle landing, we need an injector whose openings close down with the flow, and a shorter bell, and then a set of firings on the stand that work down to 35% in small steps while we watch the chamber pressure for oscillations.
```

```problem
id: landing-engine-demands
type: self
level: 2
prompts:
  - |
    List what a first stage's engine must do for a propulsive landing that it never had to do during the ascent, and say briefly why each is difficult.
  - |
    An engine designed only for ascent is to be reused for a propulsive landing. Name three new requirements on the engine and one engineering difficulty behind each.
rubric:
  - Restart in flight; this needs settled propellant, chill-down and an ignition source (the TEA-TEB charges are limited)
  - Deep throttling; the injector stiffness falls with the throttle setting, with risks of instability and flow separation
  - Fine steering at low thrust; the gimbal torque is proportional to thrust
  - (Bonus) Even the minimum thrust may exceed the weight of the nearly empty stage, which forces a precisely timed landing burn with no hover
solution: |
  **Restart in flight.** The propellant has to be settled over the outlets, the cryogenic pumps chilled down, and something has to light the engine. Merlin's TEA-TEB charges are limited in number.

  **Throttle deeply.** The injector pressure drop, as a fraction of $p_c$, falls in proportion to the throttle setting, and that invites combustion instability. The pumps run far from their design point, and the nozzle may separate at low $p_c$.

  **Steer precisely at low thrust.** The gimbal torque $F\delta l$ shrinks with the throttle setting, just when the vehicle has to make fine corrections near the ground.

  And even with all that, a nearly empty Falcon 9 first stage weighs less than one Merlin's minimum thrust. It can't hover, so the landing burn has to be timed to reach zero velocity at zero height.
```

:::recap
- Throttling lowers the flow and $p_c$ together. The injector's $\Delta p/p_c$ falls in proportion, inviting instability, and $p_e$ falls, inviting flow separation. Injectors of variable area (pintle injectors) help.
- If the minimum thrust exceeds the weight, as for a nearly empty Falcon 9 first stage on one Merlin at ≈ 40%, the vehicle can't hover, and its landing burn must be timed to end exactly at the ground.
- A gimbal deflection gives a side force $F\sin\delta \approx F\delta$ and a torque $F\delta l$, with an axial loss of only $\approx F\delta^2/2$.
- Differential throttling works, but its lever arm is the spacing of the engines and not the length of the vehicle.
- A restart needs settled propellant (ullage settling), chilled hardware and an ignition source.
:::
