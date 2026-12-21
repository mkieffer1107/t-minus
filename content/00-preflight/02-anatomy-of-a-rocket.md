---
id: anatomy-of-a-rocket
title: Anatomy of a Rocket
summary: The parts of a launch vehicle and the events of one flight, from liftoff to orbit and the return of the first stage.
minutes: 28
prereqs:
  - how-this-works
objectives:
  - Name the major subsystems of a launch vehicle and say what each one has to do
  - Describe the events of an orbital launch in order (liftoff, Max-Q, MECO, staging, SECO)
  - Estimate thrust-to-weight ratio and propellant fraction from published numbers
  - Say which part of the course teaches each subsystem
terms:
  - launch-vehicle
  - payload
  - stage
  - meco
  - seco
  - propellant
  - avionics
  - payload-fairing
notes: Exemplar. Uses Falcon 9 reference numbers. Maps the subsystems to the parts of the course. Widget rocket-anatomy, static figure flight-profile.
---

A Falcon 9 standing on the pad has a mass of about 549 metric tons and is 70 meters tall. Roughly 94% of that mass is propellant. The satellite or capsule at the top, the thing the whole exercise is for, is 3–4%. What's left is tanks, engines, plumbing and skin, and most of that never gets to orbit.

Hold on to those proportions, because a lot of this course is about why a rocket has to look like that. Here I just want you to have the whole machine in your head, and none of it needs memorizing. Think of it as a map: each piece of the machine is something a later part of the course teaches you to design.

## The machine, nose to engines

A [[launch-vehicle]] has one job. It takes a [[payload]] that is sitting still on the ground and leaves it going around the Earth at about 7.8 km/s, and it has to do that reliably. Here's one lying on its transporter, which is how it's put together before a flight. Step through its eleven parts from the nose to the engines; for each one the figure gives what it's for, a number or two worth remembering, and the part of the course that teaches it. Then take the near half of the skin off and pull the vehicle apart at its joints, and you'll see how the tanks, the engines and the payload fit inside.

::widget{name="rocket-anatomy"}

Eleven parts is a lot to hold at once, but leave out the grid fins and the legs, which are only there for the landing, and the rest fall into five groups.

At the very top is the payload, and around it a two-piece shell called the [[payload-fairing]]. The fairing is there to protect the payload from wind, noise and heating while the air is still thick. Once the air is thin enough it splits in half and falls away, because every kilogram of fairing you carry to orbit is a kilogram of payload you didn't carry.

Below that, the vehicle is really two rockets, one stacked on the other, joined by a short section called the interstage. Each [[stage]] has its own tanks, its own engines and its own structure, and when a stage has finished its work it's thrown away (on Falcon 9 the first stage is flown back and recovered instead). Why build it like that? Because empty structure that you push all the way up to orbital speed is wasted effort, and dropping it partway costs less than carrying it. How much less is something we'll work out properly in the Propulsion part.

Most of what's inside the stages is [[propellant]], which means the fuel and the oxidizer together. A rocket has to carry both, since there's no air where it's going. Falcon 9 burns a refined kerosene called RP-1 with liquid oxygen. The tanks that hold them take up most of the vehicle's volume, and their walls are most of its structure.

At the bottom are the engines: nine Merlin 1D engines on the first stage, and on the second stage a single Merlin built for vacuum. An engine turns propellant into a fast jet of gas, and the reaction to that jet pushes the vehicle. Each engine can swivel through a few degrees, and that's how the vehicle steers.

And spread through the whole stack are the [[avionics]]: flight computers, inertial sensors, GPS receivers, radios and batteries. They work out where the vehicle is, compare that with where it ought to be, and tell the engines and actuators how to close the difference. Nobody flies a launch vehicle by hand; these boxes do it.

:::note
The numbers here are the public ones for a vehicle that keeps being revised, and sources disagree in the last digit. The figure's readouts and the tables in later lessons all use one consistent set, but the parts don't add up exactly to the whole. 549 t is the published liftoff mass, while the first stage, the second stage and the payload listed separately come to more than that, by anything from a few metric tons to about twenty, depending on the payload. For estimates it doesn't matter.
:::

## One launch, start to finish

Here's a whole flight on one page. It isn't to scale, and the times are only approximate, because they change from mission to mission.

::figure[A Falcon 9 mission: the ascent to orbit (solid lines) and the return of the first stage (dashed).]{src="figures/flight-profile.svg" alt="The path of a Falcon 9 flight, height against distance downrange, not to scale. The first stage burns from liftoff through Max-Q, about 70 seconds in, to main engine cutoff and separation at about two and a half minutes, 70 km up and moving at 2.2 km/s. The second stage then burns for about 6 minutes, dropping the fairing at about 3 minutes, and shuts down at about 8 minutes 40 seconds at 7.8 km/s. A dashed line shows the first stage coasting on, falling back, making an entry burn at about 6 and a half minutes and landing on a ship at sea at about 8 and a half."}

Almost every orbital launch goes through much the same events, so let's walk along the curve.

At T+0, liftoff, all nine engines are at full thrust, about 7,600 kN between them. The vehicle is held down on the pad for a moment while the computers check that every engine is healthy, and only then is it let go.

About T+1:10 comes Max-Q. This is the moment the air presses hardest on the structure, the peak of the [[dynamic-pressure]], and the engines may be throttled back for a little while to ease the load.

About T+2:30 is MECO, main engine cutoff. The first stage has used up the propellant it was given for the ascent, and the vehicle is at about 70 km altitude and moving at about 2.2 km/s. About three seconds later the stages separate, and several seconds after that, once the first stage has fallen clear, the second stage's engine lights.

About T+3 minutes, the fairing goes. The air is now too thin to hurt the payload, so the two halves are released.

About T+8:40 is SECO, second engine cutoff, at about 7.8 km/s. The payload is in orbit, which means it's falling around the Earth and continually missing it. The second stage may light again later to carry the payload higher.

Meanwhile the first stage is coming home. It turns around, relights some of its engines to slow down, steers through the lower atmosphere with lattice-shaped control surfaces called grid fins, and lights one engine for the final landing burn. It touches down on an uncrewed ship at sea about 8.5 minutes after launch, at about the time the second stage is shutting down.

:::think
Dynamic pressure is $q = \tfrac12\rho v^2$, and it peaks at about 70 seconds. It doesn't peak at MECO, when the vehicle is going several times as fast. Without calculating anything, why would the air load be at its worst so early?

---

Two things are changing at once. The speed $v$ keeps going up the whole way, but the air density $\rho$ falls off steeply with height, to roughly a tenth of its sea-level value by about 18 km. Early on the speed is growing faster than the air is thinning, so $\rho v^2$ climbs. Later the thinning wins, and it falls. The peak is where the two balance. Just when that is depends on the trajectory, and we'll calculate it in [Max-Q and the Ascent Environment](lesson:max-q).
:::

Look at the shape of the ascent curve, too. You might expect a rocket to go up and then, once it's in space, to turn sideways. That isn't what happens. It goes straight up only for the first ten seconds or so, to clear the tower, then starts to tilt over, and it spends most of the flight speeding up sideways, because what an orbit needs is horizontal speed, far more than height. By SECO it's flying almost horizontally.

```problem
id: narrate-flight
type: self
level: 2
prompts:
  - |
    Describe an orbital launch in order, from liftoff to orbit, naming at least five events (for example liftoff, Max-Q, stage separation). For each, say in one short phrase what happens and why it happens at that point.
  - |
    Someone says: "A rocket goes straight up until it reaches space, then turns sideways." Correct the statement, and list the main events of a Falcon 9 flight from ignition to orbit in order.
rubric:
  - Events in the right order, for example liftoff, Max-Q, MECO, stage separation, second-stage burn (with the fairing released), SECO.
  - A reason for each, such as Max-Q being the peak of the air load, or the fairing being dropped once the air is thin.
  - States that most of the flight is spent gaining horizontal speed, since orbit is a matter of speed sideways rather than height.
solution: |
  Liftoff: the engines come up to full thrust and the vehicle is let go, climbing straight up at first to clear the tower. Max-Q, about a minute in: the air load on the vehicle peaks, because the speed is still rising while the density falls. MECO, around 2.5 minutes: the first stage has burned its propellant and shuts down at about 70 km and 2 km/s. Stage separation: the empty stage is dropped and the second-stage engine lights. Fairing separation, about 3 minutes: the air is thin enough now to let the shell go. SECO, around 8.5 minutes: the second stage reaches roughly 7.8 km/s, flying nearly horizontally, and the payload is in orbit.

  And the flight doesn't go up and then sideways. The vehicle tilts over the whole way, and by the end almost all of its speed is horizontal. Being in orbit means moving sideways fast enough that the ground curves away beneath you as fast as you fall.
```

## Two numbers that size everything

Hand me a table of masses and thrusts for any rocket and there are two ratios I'd work out before looking at anything else.

The first answers the most basic question there is: can this thing get off the ground at all? Picture the moment the clamps let go. Along the vehicle's axis there are two forces. The engines push up with their thrust, $F$. Gravity pulls down on the whole vehicle with its weight, $m_0 g_0$, where $m_0$ is the liftoff mass and $g_0 = 9.81\,\text{m/s}^2$ is standard gravity. If the push beats the pull, the vehicle rises, and if it doesn't, the vehicle sits on the pad with its engines running. So the natural thing to compute is their ratio, the [[thrust-to-weight-ratio]], and the line it has to cross is 1. Before you read on, guess what it is for a Falcon 9. Something like 3? Or barely above 1?

$$\frac{F}{m_0 g_0} = \frac{7{,}607\,\text{kN}}{549{,}000\,\text{kg} \times 9.81\,\text{m/s}^2} = \frac{7{,}607}{5{,}386} \approx 1.41$$

So the engines push only about 40% harder than the vehicle weighs. What does that mean for how fast it leaves? The thrust beats the weight by $7{,}607 - 5{,}386 = 2{,}221\,\text{kN}$, and that excess is the net force on the vehicle. Divide it by the 549 t it has to move and you get the starting acceleration, $2{,}221/549 \approx 4.0\,\text{m/s}^2$. (A metric ton is 1,000 kg, so a force in kN divided by a mass in metric tons gives m/s² directly, which is handy.) That's $0.41\,g_0$, and notice where the 0.41 came from: it's just the part of the ratio above 1, read in units of $g_0$. A rocket with a ratio of 1.41 leaves the pad at 0.41 g, which is why the first seconds of a launch look so unhurried.

Values between about 1.2 and 1.5 are typical for a first stage at liftoff. You might think more would always be better, and [Newton's laws](lesson:newtons-laws) shows why it isn't. The left half of the figure draws the two forces to scale.

::figure[The two forces along the axis, with the arrows to scale in each panel. At liftoff the thrust outweighs the weight and the difference accelerates the vehicle; the second stage, with its payload, has less thrust than weight.]{src="figures/anatomy-of-a-rocket-thrust-weight.svg" alt="Two force diagrams, each with its arrows to scale. Left, the whole vehicle at liftoff: thrust of 7,607 kN up is longer than the weight of 5,386 kN down, leaving a net 2,221 kN upward. Right, the second stage with its payload: thrust of 981 kN up is shorter than the weight of 1,240 kN down."}

The second number is about what a stage is made of: how much of it is propellant, and how much is the structure that holds the propellant. Every kilogram of tank, engine and plumbing has to be sped up right along with the payload, so the lighter the structure for the propellant it carries, the better the stage. We measure that by dividing the propellant mass by the mass of the full stage, and call it the propellant fraction. Stage 1 holds 411 t of propellant in a stage of $411 + 25.6 = 436.6$ t, so its propellant fraction is 94.1%. Stage 2 holds 107.5 t in $107.5 + 4 = 111.5$ t, which is 96.4%. Put the other way around, the first stage's tanks, engines and everything else come to only about 6% of it when full. These fractions go straight into the [[rocket-equation|rocket equation]], which is derived in [its own lesson](lesson:rocket-equation), where you'll see how much they matter.

:::example[Can the second stage lift itself?]
The second stage and a 15 t payload ride on top of the first stage. At second-stage ignition the stage has about 111.5 t of its own mass (full tanks and structure) and carries the payload, and its engine gives 981 kN. What is its thrust-to-weight ratio, with $g \approx 9.8\,\text{m/s}^2$?

---

The engine has to push the stage and the payload, so the mass is $111.5 + 15 = 126.5$ t. Its weight is $126.5 \times 9.8 = 1{,}240$ kN, and

$$\frac{F}{W} = \frac{981}{1{,}240} \approx 0.79$$

That's below 1. Light this stage on the ground and it wouldn't move; the right half of the figure above shows the shortfall. So how does it work at all? By the time it lights, it's high above the thick air and already moving at over 2 km/s, and most of the speed it still has to add is along its direction of travel, not straight up against gravity. Its engine was designed to be efficient in vacuum, not to lift. What gravity costs you during a slow burn like this one is the subject of [Δv budgets, gravity loss and drag loss](lesson:delta-v-budgets).
:::

```problem
id: tw-liftoff
level: 1
quick: true
params:
  F: {range: [2000, 8000], step: 250}
  m: {range: [200, 600], step: 10}
derived:
  w: m * 9.81
  tw: F / w
require: tw > 1.1 && tw < 2.2
prompts:
  - |
    A launch vehicle has a liftoff mass of ${{m}}\,\text{t}$ and its engines give ${{F}}\,\text{kN}$ at sea level. What is its thrust-to-weight ratio at liftoff?
  - |
    A rocket has a mass of ${{m}}\,\text{t}$ on the pad, fully fueled, and its first stage produces ${{F}}\,\text{kN}$ of thrust at liftoff. Find $F/W$.
answer: tw
hint: Weight is mass times $g_0 = 9.81\,\text{m/s}^2$. If you keep the mass in metric tons, the weight comes out in kN.
solution: |
  First the weight. With the mass in metric tons, multiplying by $g_0$ gives kN:

  $$W = m g_0 = {{m}} \times 9.81 = {{w:5}}\,\text{kN}$$

  Then divide the thrust by it:

  $$\frac{F}{W} = \frac{ {{F}} }{ {{w:5}} } = {{tw:3}}$$

  It's above 1, so this vehicle can leave the pad.
```

```problem
id: propellant-fraction
level: 1
params:
  mp: {range: [100, 450], step: 10}
  ms: {range: [4, 30], step: 1}
derived:
  full: mp + ms
  frac: 100 * mp / full
prompt: |
  A stage holds ${{mp}}\,\text{t}$ of propellant and has a dry mass (tanks, engines, structure) of ${{ms}}\,\text{t}$. What percentage of the full stage's mass is propellant?
answer: frac
unit: "%"
hint: The full stage is the propellant plus the dry mass.
solution: |
  Full, the stage has a mass of ${{mp}} + {{ms}} = {{full}}\,\text{t}$, and the propellant's share of that is

  $$\frac{ {{mp}} }{ {{full}} } = {{frac:3}}\,\%$$

  Compare Falcon 9, whose stages are 94% propellant (first stage) and 96% (second stage).
```

```problem
id: burn-time
level: 2
params:
  F: {range: [5000, 9000], step: 100}
  isp: {range: [270, 320], step: 2}
  mp: {range: [300, 450], step: 10}
derived:
  mdot: F * 1000 / (isp * 9.81)
  tb: mp * 1000 / mdot
prompt: |
  A first stage burns ${{mp}}\,\text{t}$ of propellant. Its engines give a constant ${{F}}\,\text{kN}$ with a [[specific-impulse]] of ${{isp}}\,\text{s}$, so that the mass flow rate is $\dot m = F/(I_{sp}\,g_0)$. How long, in seconds, does the burn last?
answer: tb
unit: s
hints:
  - Find the mass flow rate in kg/s first (1 kN is 1,000 N).
  - The burn time is the propellant mass divided by the mass flow rate.
solution: |
  First, how fast the engines use propellant. Put the thrust in newtons:

  $$\dot m = \frac{F}{I_{sp}\,g_0} = \frac{ {{F}} \times 1{,}000}{ {{isp}} \times 9.81} = {{mdot:5}}\,\text{kg/s}$$

  The burn lasts as long as it takes to use up the load at that rate, with the propellant in kilograms:

  $$t_b = \frac{m_p}{\dot m} = \frac{ {{mp}} \times 1{,}000}{ {{mdot:5}} } = {{tb:3}}\,\text{s}$$

  Try it with the real Falcon 9 figures (7,607 kN, 282 s, 411 t) and you get about 150 s, close to the 2.5 minutes to MECO. The agreement is partly luck, though. Some of the propellant is held back for the landing, which shortens the real ascent burn, and the engines are throttled down for parts of it, which stretches it out again.
```

```problem
id: stage2-tw
level: 2
params:
  pl: {range: [2, 22], step: 1}
derived:
  m: 111.5 + pl
  w: m * 9.8
  tw: 981 / w
prompt: |
  The Falcon 9 second stage (111.5 t full, thrust 981 kN) carries a payload of ${{pl}}\,\text{t}$. What is the thrust-to-weight ratio at second-stage ignition? Use $g = 9.8\,\text{m/s}^2$.
answer: tw
hints:
  - The payload adds to the mass the engine has to accelerate.
solution: |
  The engine has to push the stage and the payload, $111.5 + {{pl}} = {{m}}\,\text{t}$ in all, which weighs ${{m}} \times 9.8 = {{w:4}}\,\text{kN}$. So

  $$\frac{F}{W} = \frac{981}{ {{w:4}} } = {{tw:3}}$$

  That's below 1, and it is for every realistic payload, so this stage couldn't even hover. It doesn't need to. It starts its burn high and fast, and what it needs is efficiency.
```

```problem
id: propellant-per-payload
level: 2
params:
  pl: {range: [5, 22], step: 0.5}
derived:
  ratio: 518.5 / pl
prompt: |
  Falcon 9 loads 411 t of propellant in its first stage and 107.5 t in its second. For a payload of ${{pl}}\,\text{t}$, how many kilograms of propellant are loaded for every kilogram delivered to orbit?
answer: ratio
unit: kg/kg
hint: Add the two propellant loads, then divide by the payload.
solution: |
  Both stages together carry $411 + 107.5 = 518.5\,\text{t}$ of propellant. Divide by the payload:

  $$\frac{518.5}{ {{pl}} } = {{ratio:3}}\,\text{kg of propellant per kg of payload}$$

  So it's a few dozen kilograms of propellant, and for a light payload as many as a hundred, for each kilogram that reaches orbit, and that's before you count the stages' structure. The propellant itself is cheap, well under 1% of the price of a launch. What costs so much is the machine that has to be big enough to hold it all.
```

## Where each piece is taught

The rocket we've just taken apart is also the syllabus. Each part of the course takes one side of it.

| Part | What it answers |
|---|---|
| **Mechanics & Thermodynamics** | The physics we need first: forces, momentum, energy, gases and fluids. |
| **Mathematics for Engineers** | Differential equations, matrices, transforms, probability. |
| **Propulsion** | What an engine does, how one like the Merlin works, and why a rocket is mostly propellant: see [thrust](lesson:thrust) and [the rocket equation](lesson:rocket-equation). |
| **Atmospheric Flight** | Drag, Max-Q, the climb through the air, and reentry: [Max-Q](lesson:max-q), [ascent trajectories](lesson:ascent-trajectories). |
| **Structures & Materials** | How a thin tank wall can hold up the stack: [pressure vessels](lesson:pressure-vessels), [loads](lesson:vehicle-loads). |
| **Thermal Engineering** | Liquid oxygen at −183 °C and colder, heat shields, radiators: [cryogenics](lesson:cryogenics). |
| **Electronics & Avionics** | The flight computer and its sensors: [flight computers](lesson:flight-computers). |
| **Rigid Bodies & Attitude** | Which way the vehicle points, and how it turns. |
| **Control** | Keeping it pointed there with engines that swivel: [thrust-vector control](lesson:tvc-control). |
| **Orbital Mechanics** | What happens after SECO. |
| **Guidance, Navigation & Landing** | Steering the ascent and landing the first stage: [powered descent](lesson:powered-descent). |
| **Communications & Navigation Signals** | Talking to the vehicle and its payload. |
| **Spacecraft Systems** | Power, environment and margins for the payload. |
| **Capstone** | All of it at once, applied to reusable launch vehicles. |

:::think
Pick any three of the eleven numbered parts in the figure and decide, without looking back at the table, which part of the course teaches each one. Then check. Where you and the table disagreed, was the table wrong, or was your split too neat?

---

Most components belong to more than one part, and the figure shows that on purpose. Take the liquid oxygen tank. It's a thermal problem, because it's at −183 °C or colder. It's a structural problem, because it's a pressurized thin wall carrying the weight of the stack above it. And it's a propulsion problem, because it feeds the engines. A lot of rocket design is getting the answers of different specialists to fit together in one object, and the capstone is where we do that.
:::

:::recap
- A launch vehicle is a stack of stages, each made of tanks, engines and structure, carrying a payload inside a fairing and steered by avionics. About 94% of a Falcon 9's liftoff mass is propellant and the payload is 3–4%.
- A flight runs through liftoff, Max-Q (peak air load, about T+1:10), MECO and stage separation (about T+2:30), fairing separation, and SECO (about T+8:40, at 7.8 km/s).
- The thrust-to-weight ratio at liftoff, $F/(m_0 g_0)$, is about 1.4 for Falcon 9. The second stage's ratio is below 1, and it still works because it starts high and fast.
- The propellant fraction is 94% for stage 1 and 96% for stage 2; it measures how light the structure is.
- Each subsystem is taught in some part of the course, and most belong to several.
:::
