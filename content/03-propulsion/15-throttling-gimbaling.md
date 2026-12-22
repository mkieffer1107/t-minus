---
id: throttling-gimbaling
title: Throttling, Gimbaling and Restarts
summary: "What a propulsive landing requires of an engine beyond what the ascent required: deep throttling, a steerable
  thrust vector and restarting in flight."
minutes: 34
prereqs:
  - turbopumps-feed
exercises:
  - rotational-dynamics
  - newtons-laws
  - turbopumps-feed
objectives:
  - Explain why deep throttling is difficult (injector pressure drop, instability, flow separation)
  - Compute the side force and torque produced by a gimbal deflection
  - Explain why a nearly empty Falcon 9 first stage cannot hover on one engine
  - Describe what a restart requires, including ullage settling, ignition and chill-down
  - Compare gimbaling with differential throttling and other methods of steering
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
An injector is designed with $\Delta p_{\text{inj}} = 20\%$ of $p_c$ at full thrust. What is $\Delta p_{\text{inj}}/p_c$ at 40% throttle? Guess first whether it goes up, stays at 20%, or goes down.

---

The flow falls to 0.4 of its full value. The injector drop goes as the flow squared, so it's multiplied by $0.4^2 = 0.16$. The chamber pressure goes as the flow, so it's multiplied by only $0.4$. The ratio of the two is then

$$\frac{\Delta p_{\text{inj}}}{p_c} = 0.20 \times \frac{0.16}{0.4} = 0.20 \times 0.4 = 8\%$$

It goes down: it's multiplied by exactly the throttle setting. That's general: the drop falls as $\dot m^2$ and the chamber pressure as $\dot m$, so their ratio falls as $\dot m$.

And 8% is well below the 15 to 20% the designers wanted. With the injector that soft, a pressure oscillation in the chamber can act back on the flow through the orifices, the changed flow feeds the oscillation, and the two can grow together into [[combustion-instability]]. The low-frequency form of it, which is the one you get this way, is known as "chugging".
:::

So the injector loses its stiffness in proportion to the throttle setting, and that's the first thing that stops us turning the engine down as far as we like. There are two more.

The pumps leave their design point. A turbopump is designed for one flow and one pressure rise, and it does its best work there. Run it far below them and its efficiency falls, and worse, the flow through it can become unsteady.

And the nozzle may separate. The exit pressure is proportional to the chamber pressure, so throttling an engine lowers $p_e$ in the same ratio as $p_c$. In vacuum that wouldn't matter, but a landing happens at sea level, with the air pressing on the exhaust at the nozzle's exit. Remember that a jet pulls away from the nozzle wall once $p_e$ falls to roughly $0.4\,p_a$ or below. A nozzle that flowed comfortably full at 100% can drop under that threshold for [[flow-separation]] at a low throttle setting.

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

## Steering with the whole engine

Most rockets steer by tilting the engine itself, on a mount called an [[engine-gimbal]]. Picture the thrust $F$ as an arrow along the vehicle's axis, and now tilt it by an angle $\delta$. It splits into two parts: one still along the axis, $F\cos\delta$, and one sideways,

$$F_{\text{side}} = F\sin\delta \approx F\delta \quad(\delta \text{ in radians})$$

The axial part acts along the vehicle's centerline, which passes through the center of mass, so it pushes the vehicle forward and turns nothing. The side part is the one that steers. The gimbal sits at the back of the vehicle, a distance $l$ behind the center of mass, so the side force has a lever arm $l$ and produces a [[torque]] about the center of mass,

$$\tau = F\,l\sin\delta \approx F\,\delta\,l$$

A torque on a body with moment of inertia $I$ gives it an angular acceleration, here in pitch, of $\ddot\theta = \tau/I$. That's all there is to it: tilt the engine, get a torque, and the vehicle starts to rotate.

I've replaced $\sin\delta$ by $\delta$ in both lines, and you should ask how much that costs. Gimbals don't swing far, so not much. At 8°, which is about as far as they go, $\sin\delta$ and $\delta$ differ by 0.3%.

The figure shows the test rocket's engine on its gimbal. Swing it and watch the side force and the torque grow almost in proportion to the angle, while the thrust along the axis hardly changes.

::widget{name="gimbal-mount"}

:::example[The test rocket at full deflection]
The test rocket is a small single-engine rocket that takes off and lands vertically, and it's the example vehicle of the control lessons. It has a 30 kN engine on a gimbal limited to ±8°, 3.0 m behind its center of mass, and its pitch moment of inertia is about 9,000 kg·m². At full thrust and full deflection, find the side force, the torque and the pitch acceleration.

---

We start with the side force. The angle is $\delta = 8° = 0.1396\,\text{rad}$, and $F_{\text{side}} = 30{,}000 \times \sin 8° = 4{,}175\,\text{N}$. That's about a seventh of the thrust, pushing sideways on the tail.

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
id: gimbal-axial-loss
type: expression
level: 1
vars: {F: [1000, 100000], d: [0.01, 0.14]}
prompt: |
  An engine of thrust `F` is gimbaled by a small angle `d` (in radians). Write the loss of thrust along the vehicle's axis.
answer: F * (1 - cos(d))
answerTex: F(1-\cos\delta) \approx F\delta^2/2
solution: |
  Before the tilt the whole of $F$ was along the axis, and afterward only $F\cos\delta$ is, so the loss is

  $$F - F\cos\delta = F(1 - \cos\delta) \approx \tfrac12 F\delta^2$$

  where the last step uses $\cos\delta \approx 1 - \delta^2/2$ for a small angle. Notice the power of $\delta$. The loss is of *second order* in $\delta$ and the side force is of first order, so for a small angle you get a useful side force and lose almost nothing. That's why steering by gimbal costs so little.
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
A vehicle has two engines, each of thrust $F$, mounted $y = 1\,\text{m}$ on either side of the centerline, with the plane of the engines $l = 10\,\text{m}$ behind the center of mass. Gimbaling both engines by 2° gives a torque $2F\delta l$. What *difference* in thrust between the engines would give the same torque by differential throttling?

---

Take the two torques one at a time. With the gimbals, each engine gets a side force $F\delta$ acting a distance $l$ behind the center of mass, and there are two engines, which is where the $2F\delta l$ comes from.

With the throttles, both thrusts stay parallel to the axis, each a distance $y$ from the centerline, and they turn the vehicle in opposite directions. If they're equal they cancel. If one is bigger by $\Delta F$, what's left over is the torque of that difference, $\tau = \Delta F\,y$.

Set the two equal, $\Delta F\,y = 2F\delta l$, and divide by $F y$:

$$\frac{\Delta F}{F} = \frac{2\delta l}{y} = \frac{2 \times 0.0349 \times 10}{1} = 0.70$$

where 0.0349 is 2° in radians. The two thrusts would have to differ by 70% of an engine's thrust just to match a gimbal angle of 2°.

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
