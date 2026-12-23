---
id: anatomy-of-a-rocket
title: Anatomy of a Rocket
summary: The parts of a launch vehicle and the events of one flight, from liftoff to orbit and the return of the first stage.
minutes: 85
prereqs:
  - how-this-works
exercises:
  - {id: how-this-works, w: 0.25}
objectives:
  - Name the major subsystems of a launch vehicle and say what each one has to do
  - Describe the events of an orbital launch in order (liftoff, Max-Q, MECO, staging, SECO)
  - Estimate thrust-to-weight ratio and propellant fraction from published numbers
  - Tell from the symptoms of a fault which subsystems to look at first
practice:
  - check-the-brochure
  - narrate-flight
  - what-the-payload-feels
  - how-high-it-coasts
  - read-the-flight-log
  - slow-off-the-pad
  - fairing-stayed-on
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

```problem
id: fairing-stayed-on
type: self
level: 3
prompt: |
  A launcher leaves the pad on time. The first stage does its work, the stages separate, the next engine lights. Then the order goes out to open the fairing, and the fairing stays where it is. Every engine after that runs exactly as it should, and the satellite ends up in the ocean. (This has really happened. Two NASA satellites were lost that way, in 2009 and 2011, on the same type of launcher, a much smaller one than this.)

  Write a few sentences for the people who'll investigate.

  - Why was the flight lost, if every engine worked?
  - What would the accelerometer aboard have shown, and from when? Put a rough number on it for a last stage that should finish its burn at $19\,\text{t}$, payload included, and is still carrying a $1.9\,\text{t}$ fairing.
  - Which subsystems' records would you ask for first, which would you leave for later, and why?
rubric:
  - The propellant aboard was meant for a lighter vehicle, so with the fairing still on it ran out before the stage reached orbital speed, and a payload short of orbital speed falls back
  - The acceleration falls below the prediction from the moment the fairing should have gone, by a gap that grows as the tanks empty, to about 9% at the end
  - Asks first for the avionics (was the order given, did the current flow?) and the structure and its release devices (did the joint open?)
  - Leaves the engines for later, since their thrust was as planned
solution: |
  The satellite was lost to dead weight. The stage carries enough propellant to bring a certain mass up to orbital speed, and here it had to bring the fairing along as well. The engine burned everything it was given and the stage was still too slow. A payload that's too slow for orbit comes down again.

  The accelerometer would have followed the prediction up to the moment the fairing should have left, and then read a little low. At first the gap is small, because the tanks are still nearly full and the fairing is a small part of the total. As they empty it becomes a larger part. At the end the same thrust is pushing $19 + 1.9 = 20.9\,\text{t}$ and not 19, and $19/20.9 \approx 0.91$, so the acceleration is about 9% low.

  I'd ask first for the avionics records, to see whether the order was sent and whether current reached the release devices. If it did, the trouble is in the structure: the joint that should have broken, and the pushers that should have moved the halves apart. (In the two real cases it was traced to the joint.) In this course that's the Electronics & Avionics part and the Structures & Materials part. The engines can wait. Their thrust was what it should have been, and they'd have looked guilty only to somebody who saw the low acceleration and forgot about the mass.
```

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

```problem
id: how-high-it-coasts
level: 2
params:
  h0: {range: [65, 80], step: 1}
  v: {range: [2000, 2400], step: 50}
  th: {range: [25, 35], step: 1}
  m: {range: [45, 65], step: 5}
derived:
  vz: v * sind(th)
  up: vz^2 / (2 * 9.5) / 1000
  top: h0 + up
prompt: |
  A first stage has just let go of the second. It's ${{h0}}\,\text{km}$ up and moving at ${{v}}\,\text{m/s}$ along a path that points ${{th}}°$ above the horizontal. It has a mass of ${{m}}\,\text{t}$, and its engines will stay off until it's well on its way down again.

  The people who look after the ship it's going to land on want to set up their radar, and they ask how high it will get. Treat the ground as flat, leave out what little air there is, and use $g = 9.5\,\text{m/s}^2$, which is about the average at those heights.
answer: top
unit: km
tolerance: 0.015
hints:
  - Which part of the velocity has anything to do with the height?
  - "[How T-Minus Works](lesson:how-this-works) has the height a rocket coasts to once its engine has stopped."
solution: |
  The engines are off, so this is a coast, and we worked out how far a rocket coasts upward in [How T-Minus Works](lesson:how-this-works): $v^2/2g$. But there the rocket was going straight up. This one is mostly going sideways, and gravity doesn't touch that part of its speed. Only the upward part counts:

  $$ {{v}} \times \sin {{th}}° \approx {{vz}}\,\text{m/s}$$

  That carries it up by another

  $$\frac{ ({{vz}})^2 }{2 \times 9.5 \times 1{,}000} \approx {{up:3}}\,\text{km}$$

  and it started from ${{h0}}\,\text{km}$, so it tops out at about ${{top:3}}\,\text{km}$. The mass wasn't needed. The real stage would go a few kilometers higher than this, because the ground curves away underneath it.
```

```problem
id: read-the-flight-log
level: 3
params:
  q: {range: [270, 295], step: 5}
  mf: {range: [1500, 2900], step: 50}
  pl: {range: [5000, 14000], step: 500}
  res: {range: [18000, 24000], step: 1000}
derived:
  s2: 111500 + pl + mf
  A: s2 + 25600 + res + 26000
  A0: A + 52000
  B: s2 - 5 * q
  C: B - 10 * q
  D: C - 30 * q - mf
  E: D - 60 * q
  used: 30 * q
  drop: C - D
  last: D - E
prompt: |
  The makers of the next satellite want to know how heavy the fairing on the last flight was, and nobody can find the paperwork. What you have is a piece of the flight's log. The mass is that of everything still attached, worked out during the flight from the thrust and the accelerometer. The first stage's engines shut down at 2:30, and the second stage's engine lit at 2:45 and ran steadily from then on.

  | Time (min:s) | Height | Speed | Mass |
  |:--:|:--:|:--:|:--:|
  | 2:00 | 43 km | 1.5 km/s | {{A0}} kg |
  | 2:20 | 60 km | 1.9 km/s | {{A}} kg |
  | 2:50 | 85 km | 2.2 km/s | {{B}} kg |
  | 3:00 | 93 km | 2.3 km/s | {{C}} kg |
  | 3:30 | 115 km | 2.5 km/s | {{D}} kg |
  | 4:30 | 150 km | 3.0 km/s | {{E}} kg |

  How heavy was it?
answer: mf
unit: kg
abs: 40
hints:
  - Two things make the mass go down, and one of them goes on all the time.
  - Between which two lines did the fairing leave? If you aren't sure, work out the kilograms lost per second in each interval, and see which one doesn't fit.
solution: |
  The mass falls for two reasons. Propellant leaves steadily while an engine runs, and now and then something is dropped. So find the steady part first and see where the log loses more than that.

  In the last minute nothing is dropped, and the second stage loses

  $$\frac{ {{D}} - {{E}} }{60} = {{q}}\,\text{kg/s}$$

  The ten seconds from 2:50 to 3:00 give the same figure. The large fall between 2:20 and 2:50 is the first stage, which burned out and stayed behind. That leaves the half minute from 3:00 to 3:30, which is also about when a fairing goes. The mass falls by ${{C}} - {{D}} = {{drop}}\,\text{kg}$ there, and the engine accounts for only $30 \times {{q}} = {{used}}\,\text{kg}$ of it. The rest is the fairing:

  $$ {{drop}} - {{used}} = {{mf}}\,\text{kg}$$
```

## Two numbers that size everything

Hand me a table of masses and thrusts for any rocket and there are two ratios I'd work out before looking at anything else.

The first answers the most basic question there is: can this thing get off the ground at all? Picture the moment the clamps let go. Along the vehicle's axis there are two forces. The engines push up with their thrust, $F$. Gravity pulls down on the whole vehicle with its weight, $m_0 g_0$, where $m_0$ is the liftoff mass and $g_0 = 9.81\,\text{m/s}^2$ is standard gravity. If the push beats the pull, the vehicle rises, and if it doesn't, the vehicle sits on the pad with its engines running. So the natural thing to compute is their ratio, the [[thrust-to-weight-ratio]], and the line it has to cross is 1. Before you read on, guess what it is for a Falcon 9. Something like 3? Or barely above 1?

$$\frac{F}{m_0 g_0} = \frac{7{,}607\,\text{kN}}{549{,}000\,\text{kg} \times 9.81\,\text{m/s}^2} = \frac{7{,}607}{5{,}386} \approx 1.41$$

So the engines push only about 40% harder than the vehicle weighs. What does that mean for how fast it leaves?

:::think
Write $R$ for the ratio $F/(m_0 g_0)$. Work out the acceleration at the moment the clamps let go, and tidy it until only $R$ and $g_0$ are left in it.

```formula
lhs: a
answer: (R - 1) * g0
vars: [R, g0]
symbols: {g0: g_0}
catch:
  - answer: R * g0
    say: That's what the thrust would do if nothing else acted on the vehicle.
  - answer: R - 1
    say: Check the units. This is a pure number, and you want an acceleration.
  - answer: (1 - R) * g0
    say: Check the sign. An engine that beats the weight should send the vehicle up.
```

---

The net force is the thrust less the weight, $F - m_0 g_0$. Divide it by the mass it has to move:

$$a = \frac{F - m_0 g_0}{m_0} = \frac{F}{m_0} - g_0$$

Now $F/m_0$ is just $R\,g_0$, from the definition of the ratio, so

$$a = (R - 1)\,g_0$$

Only the part of the ratio above 1 gets the vehicle moving. The rest goes into holding it up.

For the Falcon 9 that's $0.41\,g_0$, or $4.0\,\text{m/s}^2$. We can check it with the forces themselves. The thrust beats the weight by $7{,}607 - 5{,}386 = 2{,}221\,\text{kN}$, and spread over 549 t that gives $2{,}221/549 \approx 4.0\,\text{m/s}^2$ again. (A metric ton is 1,000 kg, so a force in kN divided by a mass in metric tons gives m/s² directly, which is handy.)
:::

A rocket that leaves the pad at 0.41 g takes about six seconds to climb its own height, which is why the first moments of a launch look so unhurried.

Values between about 1.2 and 1.5 are typical for a first stage at liftoff. You might think more would always be better, and [Newton's laws](lesson:newtons-laws) shows why it isn't. The left half of the figure draws the two forces to scale.

::figure[The two forces along the axis, with the arrows to scale in each panel. At liftoff the thrust outweighs the weight and the difference accelerates the vehicle; the second stage, with its payload, has less thrust than weight.]{src="figures/anatomy-of-a-rocket-thrust-weight.svg" alt="Two force diagrams, each with its arrows to scale. Left, the whole vehicle at liftoff: thrust of 7,607 kN up is longer than the weight of 5,386 kN down, leaving a net 2,221 kN upward. Right, the second stage with its payload: thrust of 981 kN up is shorter than the weight of 1,240 kN down."}

:::example[Can the second stage lift itself?]
The second stage and a 15 t payload ride on top of the first stage. At second-stage ignition the stage has about 111.5 t of its own mass (full tanks and structure) and carries the payload, and its engine gives 981 kN. What is its thrust-to-weight ratio, with $g \approx 9.8\,\text{m/s}^2$?

---

Whether something can lift itself is a question about a push against a weight, so the first of our two ratios will settle it. The only thing to be careful about is whose weight. The engine has to push the stage and the payload, so the mass is $111.5 + 15 = 126.5$ t. Its weight is $126.5 \times 9.8 = 1{,}240$ kN, and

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
id: what-the-payload-feels
level: 2
params:
  n: {choice: [5, 7, 9]}
  F1: {range: [700, 1000], step: 20}
  rt: {range: [3.6, 6.2], step: 0.1}
  lim: {choice: [4, 4.5, 5]}
derived:
  F: n * F1
  m: round(F / (rt * 9.81))
  w: m * 9.81
  R: F / w
  allow: lim * w
  run: allow / F1
  runs: min(n, floor(run))
  off: n - runs
  Rn: runs * F1 / w
require: [abs(run - round(run)) > 0.08, off <= 3]
prompt: |
  A satellite rides on top of a rocket that's climbing straight up, and the rocket pushes on it from below. The people who built the satellite want to know how hard. Leave the air out of it.
steps:
  - ask: |
      The satellite has a mass $m_L$. The whole vehicle, satellite included, has a mass $m$, and its engines give a thrust $F$. Write the force $N$ with which the rocket pushes on the satellite.
    lhs: N
    answer: mL * F / m
    vars: {mL: [2, 20], F: [1000, 9000], m: [100, 500], g: [5, 15]}
    symbols: {mL: m_L}
    catch:
      - {answer: mL * (F / m - g), say: "That's the net force on the satellite. Its own weight is pulling it down as well, so the push has to be bigger than that."}
      - {answer: mL * (F / m + g), say: "The weight has gone in twice. What is the acceleration of the whole vehicle?"}
      - {answer: mL * g, say: "That's the push while the rocket is standing on the pad with its engines off."}
      - {answer: F, say: "That's the push on the whole vehicle. How much of it does the satellite need?"}
    hints:
      - The satellite and the vehicle have the same acceleration. Find it from the forces on the whole vehicle.
      - Then write Newton's second law for the satellite alone. Two forces act on it.
    solution: |
      The satellite moves with the vehicle, so start with the acceleration of the whole thing, $a = F/m - g$. On the satellite alone two forces act, the push $N$ upward and its weight $m_L g$ downward:

      $$N - m_L g = m_L a = m_L\left(\frac{F}{m} - g\right)$$

      The weight appears on both sides and cancels, which leaves

      $$N = m_L\,\frac{F}{m}$$

      The satellite gets a share of the thrust in proportion to its share of the mass.
  - ask: |
      At the end of the first stage's burn the vehicle is down to ${{m}}\,\text{t}$, and its ${{n}}$ engines give ${{F1}}\,\text{kN}$ each. The push on the satellite is how many times the satellite's own weight? Take $g = 9.81\,\text{m/s}^2$.
    answer: R
    hints:
      - Divide your formula by $m_L g$ and see what's left.
    solution: |
      Divide the push by the weight and the satellite's mass drops out:

      $$\frac{N}{m_L g} = \frac{F}{m g} = \frac{ {{n}} \times {{F1}} }{ {{m}} \times 9.81 } \approx {{R:3}}$$

      This is the thrust-to-weight ratio of the vehicle at that moment. At liftoff it was a little above 1, and it has climbed all through the burn because the thrust stayed and the mass went.
  - ask: |
      The satellite's builders allow no more than ${{lim}}$ times its weight. These engines can't be throttled, only shut down. How many of the ${{n}}$ have to be off by the end of the burn? Answer 0 if they can all stay on.
    answer: off
    unit: engines
    abs: 0.1
    hints:
      - What's the largest thrust that keeps to the limit? How many engines is that?
      - Only whole engines can run.
    solution: |
      The limit allows a thrust of ${{lim}} \times {{m}} \times 9.81 \approx {{allow}}\,\text{kN}$. Divided by ${{F1}}\,\text{kN}$ an engine, that's about ${{run:3}}$ engines, and since only whole ones can run, ${{runs}}$ of the ${{n}}$ may stay on and ${{off}}$ must be off. The push is then ${{Rn:3}}$ times the weight.

      You wouldn't shut down more than you must, or do it earlier than you must, because the vehicle is still climbing and needs the thrust. The Saturn V did just this. The middle one of its five first-stage engines was shut down early to hold down the acceleration.
```

```problem
id: slow-off-the-pad
level: 3
cases:
  - {heavy: 1, verdict: "The vehicle was too heavy and the engines were as good as promised. I'd go back over the loading records."}
  - {heavy: 0, verdict: "To within the accuracy of the readings that's the planned mass, so the answer is 0. The thrust is what was short, and I'd go to the engine data."}
params:
  mp: {range: [540, 560], step: 2}
  Fp: {range: [7500, 7700], step: 20}
  over: {range: [12, 20], step: 1}
  weak: {range: [0.96, 0.98], step: 0.005}
derived:
  Cp: round(Fp - mp * 9.81)
  ap: Cp / mp
  mt: mp + heavy * over
  Ft: if(heavy == 1, Fp, Fp * weak)
  C: round(Ft - mt * 9.81)
  a: round(C / mt, 2)
  mc: C / a
  extra: mc - mp
  ans: heavy * extra
  W: mc * 9.81
  Fc: C + W
prompt: |
  A launch vehicle got away safely, but it left the pad more slowly than planned. The engine people say the loading crew put too much propellant aboard. The loading crew say the engines were weak. Here's what was planned and what was recorded.

  | | Planned | Recorded |
  |:--|:--:|:--:|
  | Liftoff mass | {{mp}} t | not weighed |
  | Thrust at liftoff | {{Fp}} kN | not measured |
  | Pull on the hold-down clamps, engines at full thrust, just before release | {{Cp}} kN | {{C}} kN |
  | Acceleration just after release | {{ap:.2f}} m/s² | {{a:.2f}} m/s² |

  How many metric tons heavier than planned was the vehicle? (If you find that its mass was as planned, answer 0.) Use $g = 9.81\,\text{m/s}^2$.
answer: ans
unit: t
abs: 2
hints:
  - Draw the forces on the vehicle just before release, when it isn't moving, and again just after.
  - What does the pull on the clamps turn into once they let go?
solution: |
  Two things weren't measured, the mass and the thrust, and two were. Before release the vehicle is standing still, so the clamps must be pulling down with whatever is left of the thrust once the weight has been taken off, $F - mg$. A moment later they let go, and that same leftover force is the net force on the vehicle. So the first reading is a force, the second is the acceleration it produces, and dividing one by the other gives the mass:

  $$m = \frac{F - mg}{a} = \frac{ {{C}} }{ {{a:.2f}} } \approx {{mc:4}}\,\text{t}$$

  The plan was ${{mp}}\,\text{t}$, so the difference is about ${{extra:.1f}}\,\text{t}$. {{verdict}}

  We can get the thrust as well now, by adding the weight back to the pull on the clamps: ${{C}} + {{mc:4}} \times 9.81 \approx {{Fc:4}}\,\text{kN}$, where the plan said ${{Fp}}$. Either fault alone would lower both readings, so you can't tell them apart by looking at one of them.
```

## How lightly a stage is built

The second of the two numbers is about what a stage is made of: how much of it is propellant, and how much is the structure that holds the propellant. Every kilogram of tank, engine and plumbing has to be sped up right along with the payload, so the lighter the structure for the propellant it carries, the better the stage. We measure that by dividing the propellant mass by the mass of the full stage, and call it the propellant fraction. Stage 1 holds 411 t of propellant in a stage of $411 + 25.6 = 436.6$ t, so its propellant fraction is 94.1%. Stage 2 holds 107.5 t in $107.5 + 4 = 111.5$ t, which is 96.4%. Put the other way around, the first stage's tanks, engines and everything else come to only about 6% of it when full.

Those two percentages look nearly the same, and the stages aren't. You can see the difference better if you ask how many kilograms of propellant each kilogram of structure is holding.

:::think
Call the propellant $m_p$ and the dry mass $m_s$ (the tanks, engines and everything else that's left when the tanks are empty). Write $m_p/m_s$ in terms of the propellant fraction $f$ and nothing else.

```formula
lhs: \frac{m_p}{m_s}
answer: f / (1 - f)
vars: [f]
catch:
  - answer: (1 - f) / f
    say: That one's upside down. It's the structure for each kilogram of propellant.
  - answer: 1 / (1 - f)
    say: That's the whole full stage for each kilogram of structure. How much of it is propellant?
```

---

Take one kilogram of full stage. By the definition of the fraction, $f$ of it is propellant, and the rest, $1 - f$, is structure. So

$$\frac{m_p}{m_s} = \frac{f}{1 - f}$$

For the first stage that's $0.941/0.059 \approx 16$, and for the second it's $0.964/0.036 \approx 27$. The masses say the same: $411/25.6 \approx 16$ and $107.5/4 \approx 27$.
:::

So each kilogram of structure in the second stage holds about 1.7 times as much propellant as one in the first. The first stage has nine engines, legs and grid fins to carry, and it has to be strong enough to hold up everything that's stacked on it. And this close to 100%, going from 94% to 96% means taking out about a third of the structure. These fractions go straight into the [[rocket-equation|rocket equation]], which is derived in [its own lesson](lesson:rocket-equation), where you'll see how much they matter.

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

```problem
id: check-the-brochure
level: 2
params:
  md: {range: [30, 40], step: 0.5}
  tb: {range: [600, 800], step: 10}
  c: {choice: [94, 95, 96]}
  k: {range: [1.4, 1.8], step: 0.05}
derived:
  mp: md * tb
  fc: c / 100
  r: c / (100 - c)
  want: mp / r
  ms: round(want * k, -1)
  M: mp + ms
  lose: ms - want
prompt: |
  This one is half done, and you finish it.

  A company offers an upper stage, and its brochure says that ${{c}}\%$ of the full stage is propellant. You've been to see it tested. Full, it weighed in at ${{M}}\,\text{kg}$. Then the engine ran at a steady ${{md}}\,\text{kg/s}$ until the tanks were dry, which took ${{tb}}\,\text{s}$.

  **First,** the propellant it held:

  $${{md}} \times {{tb}} = {{mp}}\,\text{kg}$$

  **Second,** the empty stage, which is whatever was on the scale and wasn't propellant:

  $${{M}} - {{mp}} = {{ms}}\,\text{kg}$$

  **Third,** find how many kilograms the company would have to take out of the empty stage to make the brochure true, with the same propellant aboard.
answer: lose
unit: kg
abs: 12
hints:
  - If the brochure were true, how many kilograms of propellant would each kilogram of empty stage be holding?
  - Taking structure out makes the full stage lighter too, so don't take the percentage of the mass you saw on the scale.
solution: |
  Let's see what the brochure promises. With a propellant fraction of $f = {{fc}}$, each kilogram of empty stage holds

  $$\frac{f}{1 - f} = \frac{ {{fc}} }{1 - {{fc}} } \approx {{r}}\,\text{kg}$$

  of propellant. For ${{mp}}\,\text{kg}$ of propellant the empty stage could then have a mass of

  $$\frac{ {{mp}} }{ {{r}} } \approx {{want:4}}\,\text{kg}$$

  The one you saw has ${{ms}}\,\text{kg}$, so about ${{lose:3}}\,\text{kg}$ would have to go. That's a large part of the whole structure, and I wouldn't expect anybody to find it. The brochure is only a few points out on the propellant fraction, which doesn't sound like much until you turn it into kilograms.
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
