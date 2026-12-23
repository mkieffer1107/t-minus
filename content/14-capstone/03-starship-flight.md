---
id: starship-flight
title: Starship Flight Profile
summary: One test flight of Starship followed from liftoff to landing, from hot staging and the booster's return
  to the ship's belly-first descent and landing flip, with the physics of each phase taken from earlier parts of
  the course.
minutes: 95
prereqs:
  - starship-architecture
  - landing-guidance
  - thermal-protection
  - tvc-control
exercises:
  - starship-architecture
  - rocket-equation
  - landing-guidance
  - powered-descent
  - aero-forces
  - rocket-6dof
objectives:
  - Explain hot staging, estimate what it gains and what it costs, and say how heavy its hardware may be
  - Analyze the booster's return and catch as a guidance problem with tight terminal constraints, and decide when it has to divert
  - Explain why the ship comes down belly first, estimate its terminal velocity, and read its mass from the speed it falls at
  - Analyze the landing flip as rigid-body dynamics with thrust vectoring, and size the thrust and the height it needs
practice:
  - finish-the-ring
  - bellyflop-terminal
  - go-or-divert
  - hoverslam-into-the-arms
  - height-to-spare
  - thrust-for-the-flip
  - flip-with-time-to-spare
terms:
  - belly-flop-maneuver
  - flip-and-burn
  - hot-stage-ring
  - header-tank
  - terminal-velocity-descent
notes: "No new widget (batch limit of two figures): the timeline is a table with lesson links, and the belly-first
  section reuses terminal-fall (flight) with beta=300. All operational numbers are rounded broadcast-level figures
  or explicit assumptions, hedged in the text. Estimates: coast loss ≈ 40 m/s ≈ 3 t; booster reserve ≈ 2 km/s;
  β ≈ 280–300 kg/m², v_t ≈ 70–90 m/s; flip: I ≈ 2.9e7 kg·m², 2 engines at 60%, δ = 10°, l = 20 m → α ≈ 0.33
  rad/s², 90° in ≈ 4.4 s; ignition ≈ 600 m. Added aero-forces and landing-guidance to exercises. The glossary
  terms belly-flop-maneuver and flip-and-burn keep their informal names as term titles; the text uses the
  descriptive names (belly-first descent, landing flip) and mentions the informal ones once."
---

A suborbital Starship test flight, the kind flown before the first flight to orbit in September 2026, lasts about an hour. In its first seven minutes or so, a stack of about 5,000 t (the first version's figure; the third is heavier) lifts off on 33 engines, comes apart into two pieces while both of them are still firing, and sends the lower piece, the booster, back to be caught in the air by the tower it took off from. The upper piece, the ship, coasts more than halfway around the world. Then it falls back into the atmosphere at about 7 km/s, slows itself down by falling sideways, and a few hundred meters above the sea swings upright and lands on its engines.

Every one of those steps is physics we've already done somewhere in this course. What's new is seeing it all happen to one vehicle in the space of an hour, so let's follow a single flight and do the physics of each phase as we come to it. Here is the order things happen in, and where we first met each piece:

| Phase | Roughly when (test flights) | Physics | Where it was taught |
|---|---|---|---|
| Liftoff to Max-Q | first minute | thrust-to-weight 1.5, peak $q$ | [Max-Q](lesson:max-q), [ascent](lesson:ascent-trajectories) |
| Hot staging | about 2½ min, about 70 km, about 1.5 km/s | ignition before separation | [mechanisms](lesson:mechanisms), [staging](lesson:staging) |
| Boostback | about 3 min | reverse the horizontal velocity | [booster recovery](lesson:booster-recovery) |
| Booster landing burn and catch | about 7 min | landing burn with a tight end state | [powered descent](lesson:powered-descent), [landing guidance](lesson:landing-guidance) |
| Ship engine cutoff | about 8½ min | near-orbital speed | [ascent guidance](lesson:ascent-guidance) |
| Entry and peak heating | most of an hour later | low $\beta$, tiles | [reentry](lesson:reentry), [TPS](lesson:thermal-protection) |
| Belly-first descent | last few minutes | terminal velocity | [aero forces](lesson:aero-forces) |
| Flip and landing burn | last ~20 s | gimbaled torque | [rigid-body rocket](lesson:rocket-6dof), [TVC](lesson:tvc-control) |

A word about the numbers. SpaceX publishes very little detail, and the vehicle changes from one flight to the next, so nearly everything here is an estimate. Where a figure can be read off a launch broadcast I'll say it's rough, and where it can't I'll say it's an assumption. That's enough to see whether the physics of each phase hangs together.

## Hot staging: what it buys

Most launch vehicles, Falcon 9 among them, separate their stages "cold". The booster shuts its engines down, pneumatic pushers shove the two stages apart, and the upper stage coasts for several seconds before its own engine lights. For those seconds nothing at all is pushing the vehicle.

But gravity is still pulling, straight down. The vehicle is climbing along a path tilted at the flight-path angle $\gamma$ above the horizontal, and the part of gravity that points back along that path is $g\sin\gamma$. With the engines running, that's one of the things the thrust is fighting. With them off nothing fights it, and the vehicle simply loses $g\sin\gamma$ of speed for every second it coasts. This is the [[gravity-loss]] from [Δv budgets](lesson:delta-v-budgets), now with no thrust to offset it.

There's a second nuisance. With no thrust the propellant in the upper stage is weightless along with everything else, so it floats up off the bottoms of the tanks, and you can't start an engine on a mixture of bubbles and liquid. The propellant has to be settled back down before the engines can light.

Starship gets around both problems with [[hot-staging]]. The booster throttles down to a few engines, and the ship lights its own engines while it's still sitting on top. Now there's no coast at all. The ship's thrust pushes it away from the booster, and the same thrust presses its propellant down onto the bottoms of its tanks, so the settling takes care of itself. That leaves one obvious new problem: the ship's engines are firing straight down into the top of the booster, and the exhaust has to go somewhere. So the booster carries a vented [[hot-stage-ring]] on top, with openings that let the exhaust escape sideways. The drawing puts the two ways of staging side by side.

::figure[Cold and hot staging. In cold staging nothing pushes during the gap, and the upper stage's propellant floats. In hot staging the upper stage's engines settle its own propellant, and their exhaust escapes through a vented ring on the booster.]{src="figures/starship-flight-hot-staging.svg" alt="Two cross-sections side by side. Cold staging: the booster with its engines off, a gap, and above it the upper stage with its engines not yet lit and its propellant floating as blobs; gravity's component along the path, g sin gamma, slows the pair. Hot staging: the upper stage sits on a vented ring on top of the throttled-down booster with its engines lit; its propellant is settled, and its exhaust flows out sideways through openings in the ring."}

Hot staging isn't new. Soviet rockets, Soyuz among them, have long used it for their upper stages.

So what is a coast worth? Let's guess first. $g$ is about 10 m/s², the path is tilted by a few tens of degrees, so $\sin\gamma$ is around a half, and the coast lasts some seconds. A few m/s lost every second for several seconds makes tens of m/s.

Now take an 8 s gap at $\gamma = 30°$. Up at 70 km gravity has weakened a little, to $g \approx 9.6\,\text{m/s}^2$, and the loss is

$$\Delta v_{\text{coast}} = g\sin\gamma\;t = 9.6 \times 0.5 \times 8 \approx 40\,\text{m/s}$$

Forty meters per second sounds like nothing on a vehicle headed for orbit. To see what it's worth we need the exchange rate between Δv and payload, and the sensitivity table in the [architecture lesson](lesson:starship-architecture) gives it: 100 m/s of Δv is worth about 8 t of payload. So the coast alone costs about 3 t, which is roughly 3% of a payload of about 100 t. SpaceX reportedly expected a larger gain from hot staging, of order 10%, so the coast is only one part of it.

Who pays? Mostly the booster. The ring is extra mass. The ship's exhaust heats the booster's upper dome and pushes down on it. And the booster has to stay under control while it's being blasted from above. That would be a heavy bill on a stage where mass is expensive. But the same sensitivity table says a metric ton of booster mass costs only about 0.08 t of payload, and that's why the trade works.

```problem
id: coast-loss-payload
level: 2
quick: true
params:
  t: {range: [4, 12], step: 1}
  gam: {range: [20, 45], step: 5}
derived:
  dv: 9.6 * sind(gam) * t
  P: 0.079 * dv
prompt: |
  Suppose a vehicle like Starship were cold-staged, and coasted for ${{t}}\,\text{s}$ between booster cutoff and ship ignition, climbing at a flight-path angle of ${{gam}}°$ where $g = 9.6\,\text{m/s}^2$. Hot staging gets rid of the coast. Taking about $0.079\,\text{t}$ of payload for each m/s of Δv, estimate the payload it gains.
answer: P
unit: t
hint: While nothing is firing, gravity takes speed off along the path at $g\sin\gamma$ every second.
solution: |
  During the coast, gravity's component along the path takes off $g\sin\gamma$ of speed every second, and nothing puts it back:

  $$\Delta v_{\text{coast}} = g\sin\gamma\;t = 9.6 \times \sin {{gam}}° \times {{t}} = {{dv:3}}\,\text{m/s}$$

  Every one of those m/s is worth about 0.079 t of payload, so hot staging gains ${{dv:3}} \times 0.079 \approx {{P:2}}\,\text{t}$.

  That's a few percent of a payload of about 100 t, and it's bought with some metric tons of ring on the booster, where mass is nearly free.
```

```problem
id: hot-staging-tradeoff
type: self
level: 2
prompts:
  - |
    In four or five sentences, explain what hot staging gains and what it costs, and why the trade pays on Starship.
  - |
    Why might hot staging suit a vehicle whose booster is reused and whose upper stage is very sensitive to mass? Give the gains and the costs, and say which stage each one falls on.
rubric:
  - "Gains: no coast, so no gravity loss during the gap; the ship's own thrust settles its propellant (no ullage motors or settling burn)"
  - "Costs: a vented ring and protection against the exhaust on the booster, heating and loads on the booster top, a harder control problem during separation"
  - Costs fall on the booster, whose mass costs ~0.08 t of payload per metric ton; gains fall on the ship's Δv, worth ~8 t per 100 m/s
solution: |
  Hot staging gets rid of the coast between the two burns. With no coast there's no stretch of time in which gravity takes speed off the vehicle while nothing is pushing, and the ship's own engines settle its propellant, so it doesn't need any separate settling thrust. A coast of several seconds is worth a few tens of m/s, and that's a few metric tons of ship payload. The price is a vented ring on top of the booster, heating and pressure loads from the ship's exhaust on the booster's dome, and a messier separation for the control systems to handle. Nearly all of that cost lands on the booster as mass and complexity, where a metric ton costs only about 0.08 t of payload, while the benefit is Δv on the ship, where 100 m/s is worth about 8 t. It's that lopsidedness that makes the trade pay.
```

```problem
id: finish-the-ring
level: 2
params:
  t: {range: [5, 9], step: 1}
  gam: {range: [25, 40], step: 1}
derived:
  dv: 9.6 * sind(gam) * t
  gain: dv / 12.9
  E: exp(2000 / 3207) - 1
  home: 0.13 * E
  per: 0.083 + home
  ring: gain / per
prompt: |
  This one is half done, and you finish it.

  A vehicle like Starship is being drawn up, and the ring for hot staging keeps getting heavier. How heavy may it become before the vehicle would do better to stage cold?

  **First,** what hot staging saves. A cold-staged version would coast for ${{t}}\,\text{s}$ at ${{gam}}°$, where $g = 9.6\,\text{m/s}^2$, and lose ${{dv:3}}\,\text{m/s}$. A metric ton of payload costs about $12.9\,\text{m/s}$, so the coast is worth ${{gain:3}}\,\text{t}$ of payload.

  **Second,** what the ring costs on the way up. It's dry mass on the booster, and each metric ton of that costs 0.083 t of payload.

  **Third,** the ring stays on the booster and flies home with it. The trip home takes $2{,}000\,\text{m/s}$ at an exhaust velocity of $3{,}207\,\text{m/s}$, and every metric ton of propellant kept aboard at staging costs 0.13 t of payload. Put that in, and find the heaviest ring that still breaks even.
answer: ring
unit: t
tolerance: 0.03
hints:
  - How much more propellant does the booster need for the trip home if it's one metric ton heavier when it lands?
  - "Each metric ton of ring costs payload twice: once for itself, and once for the propellant that brings it back."
solution: |
  A booster that lands one metric ton heavier needs $e^{2{,}000/3{,}207} - 1 = {{E:3}}\,\text{t}$ more propellant for the trip, and that has to be aboard at staging. It costs ${{E:3}} \times 0.13 \approx {{home:3}}\,\text{t}$ of payload.

  So a metric ton of ring costs $0.083 + {{home:3}} \approx {{per:3}}\,\text{t}$ of payload in all, more than twice what the sensitivity table says. The ring breaks even at

  $$\frac{ {{gain:3}} }{ {{per:3}} } \approx {{ring:3}}\,\text{t}$$

  You could also drop the ring after staging and leave out the third step. Then it might be about twice as heavy, but you'd be throwing hardware away again, and buying a new ring for every flight.
```

## Bringing the booster home to the tower

After staging, Super Heavy is roughly 70 km up, moving at roughly 1.5 km/s, and heading away from the launch site, and it has to get back. As in [booster recovery](lesson:booster-recovery), the first job is the boostback burn, and only the horizontal part of the velocity is carrying the booster away from home. The flight-path angle at staging isn't published, so I'll take the 30° of the coast estimate above, which makes the horizontal part

$$1.5\cos 30° \approx 1.3\,\text{km/s}$$

The boostback has to cancel all of that, and then add a few hundred m/s back toward the tower so that the booster actually gets home during its coast, which comes to about 1.5 km/s in all. A landing burn of order 0.5 km/s brings the total to about 2 km/s. That's the figure the architecture lesson assumed when it sized the booster's reserve. By the [[rocket-equation|rocket equation]], giving an empty mass $m_f$ a velocity change $\Delta v$ takes $m_f\,(e^{\Delta v/v_e} - 1)$ of propellant, and for the 250 t empty booster with $v_e = 3{,}207\,\text{m/s}$ that's

$$250\left(e^{2{,}000/3{,}207} - 1\right) \approx 220\,\text{t}$$

all of which has to still be aboard at staging.

Getting back is the easy part. The hard part is the last few seconds.

A [[tower-catch]] asks for much more than a landing does. The booster has to arrive at one point in the air between the tower's two arms, to within roughly a meter (the real tolerances aren't public). It has to get there with nearly zero velocity in every direction, standing upright, not rotating, and at the moment the arms close. In guidance these requirements on the end state are called [[terminal-constraints]], and they're tighter here than for any landing pad. A pad doesn't mind a few meters of error and a little sideways speed. The arms do.

Arriving at a given point with a given velocity at a given time is exactly the problem that [landing guidance](lesson:landing-guidance) solved. The polynomial guidance law we got there was

$$\mathbf{a}_{\text{cmd}} = \frac{6(\mathbf{r}_t - \mathbf{r})}{t_{go}^2} - \frac{4\mathbf{v} + 2\mathbf{v}_t}{t_{go}} - \mathbf{g}$$

Here $\mathbf{r}$ and $\mathbf{v}$ are where the vehicle is now and how fast it's going, $\mathbf{r}_t$ and $\mathbf{v}_t$ are the position and velocity we want it to have at the end, and $t_{go}$ is the [[time-to-go]] until then. The law aims for a position *and* a velocity at once.

The gain on the position error grows as $1/t_{go}^2$, and that's what makes the end of a catch so touchy. It's worth seeing where the 6 and the square come from, in the simplest case there is. Say the vehicle is a distance $\Delta x$ to one side of where it should be, isn't moving sideways, and has to cover that distance in a time $t_{go}$ and arrive at rest. It has to accelerate toward the target and then brake, and the simplest way to do that is with an acceleration that starts at $a_0$ and falls in a straight line to $-a_0$:

$$a(t) = a_0\left(1 - \frac{2t}{t_{go}}\right)$$

Integrate once, starting from rest, for the velocity:

$$v(t) = a_0\left(t - \frac{t^2}{t_{go}}\right)$$

which is zero again at $t = t_{go}$, as we wanted. Integrate once more, starting from zero distance, and put in $t = t_{go}$ to get the distance covered:

$$x(t_{go}) = a_0\left(\frac{t_{go}^2}{2} - \frac{t_{go}^2}{3}\right) = \frac{a_0\,t_{go}^2}{6}$$

That has to equal $\Delta x$, so the acceleration we need at the start is

$$a_0 = \frac{6\,\Delta x}{t_{go}^2}$$

and that's the first term of the law.

Now look at what it says. If you halve the time left, the same error needs four times the acceleration. With 10 s to go, a meter of error asks for $6/100 = 0.06\,\text{m/s}^2$, which is nothing. With 1 s to go the same meter asks for $6\,\text{m/s}^2$, sideways, at the moment the arms are closing. So the vehicle has to get rid of its errors early, while fixing them is cheap, and arrive with almost nothing left to fix. As described publicly, the booster is careful in one more way: it comes down offshore unless the flight director gives a go before the boostback burn ends, and if an automatic check fails after that, it diverts back out to sea.

There's one more consequence. To creep up to the arms slowly, the booster has to be able to nearly hover, which means a thrust-to-weight ratio close to 1. A Falcon 9 booster can't do that. As we saw in [powered descent](lesson:powered-descent), one Merlin at its lowest throttle, about 338 kN, still pushes harder than the empty 28 t stage weighs, about 275 kN, and that's what forces it into a [[hoverslam|landing burn with no hover]], timed to end exactly at the ground. Super Heavy is reported to finish its landing burn on its three center engines, and those can be throttled down to roughly its weight.

:::think
A catch doesn't even need landing legs. So why is it harder for the guidance than a landing?

---

A landing needs zero vertical speed at zero height, and not much else. A few meters of sideways error and a little drift are survivable, because the pad is big and the legs spread the load. A catch adds three more demands. There's a sideways position to hit, to about a meter. There's a sideways velocity that has to be nearly zero, because the arms are a closing gap, not a floor. And there's a time, because the arms have to be in place when the booster arrives. Each of those is one more boundary condition in the polynomial law, and tighter ones mean the errors have to come out earlier, while the vehicle still has time and thrust to spare.
:::

```problem
id: catch-hover-tw
level: 1
params:
  thr: {range: [40, 55], step: 5}
  m: {range: [240, 300], step: 10}
derived:
  F: 3 * 2300 * thr / 100
  W: m * g0
  tw: F / W
prompts:
  - |
    Near the tower, a booster like Super Heavy, with a mass of ${{m}}\,\text{t}$, is running three engines of $2{,}300\,\text{kN}$ each at ${{thr}}\%$ throttle. What is its thrust-to-weight ratio?
  - |
    Three $2{,}300\,\text{kN}$ engines, throttled to ${{thr}}\%$, are firing under a ${{m}}\,\text{t}$ booster. Find the thrust-to-weight ratio.
answer: tw
tolerance: 0.01
solution: |
  Three engines at ${{thr}}\%$ of $2{,}300\,\text{kN}$ give a thrust of $3 \times 2{,}300 \times {{thr}}/100 = {{F:4}}\,\text{kN}$. The weight is the mass in metric tons times $g$, which comes out in kilonewtons: ${{m}} \times 9.807 = {{W:4}}\,\text{kN}$. So

  $$\frac{F}{mg} = {{tw:3}}$$

  Compare a Falcon 9 booster on one engine at its lowest throttle: about 1.2 on a 28 t stage. The closer the ratio is to 1, the more gently the booster can creep up to the arms. (I've assumed the throttle range here, because Raptor's real minimum isn't published precisely.)
```

```problem
id: catch-divert
level: 2
params:
  e: {range: [1, 5], step: 0.5}
  tgo: {range: [4, 10], step: 1}
derived:
  a: 6 * e / tgo ^ 2
  tilt: atand(a / 9.81)
prompt: |
  With ${{tgo}}\,\text{s}$ to go, a booster is ${{e}}\,\text{m}$ to one side of the catch point and has no sideways velocity. It has to reach the catch point with no sideways velocity either. What sideways acceleration does the polynomial guidance law command, and by how many degrees must the thrust tilt from vertical to supply it, if the thrust roughly balances the weight ($g = 9.81\,\text{m/s}^2$)? Give the tilt in degrees.
answer: tilt
unit: °
hints:
  - Sideways, gravity has no component, and $v = v_t = 0$, so only the first term of the law is left.
  - If the vertical part of the thrust balances the weight, $\tan\theta = a/g$.
solution: |
  Sideways there's no gravity, and both the current and the target velocity are zero, so only the first term of the law survives:

  $$a = \frac{6\,\Delta x}{t_{go}^2} = \frac{6 \times {{e}}}{ {{tgo}}^2 } = {{a}}\,\text{m/s}^2$$

  The thrust gets that acceleration by leaning over. Its vertical part still holds up the weight, $mg$, and its sideways part supplies $ma$, so the tilt from vertical has $\tan\theta = a/g$:

  $$\theta = \arctan\frac{a}{g} = \arctan\frac{ {{a}} }{9.81} \approx {{tilt:3}}°$$

  Halve $t_{go}$ and the command quadruples, which is why the errors have to be gone before the last few seconds.
```

```problem
id: go-or-divert
level: 3
params:
  th: {range: [4, 9], step: 0.5}
  e: {range: [4, 12], step: 0.5}
  T: {range: [8, 14], step: 1}
  w: {range: [0.6, 2.2], step: 0.1}
derived:
  gt: 9.81 * tand(th)
  tmin: sqrt(6 * e / gt)
  a1: 6 * e / T^2
  a2: 4 * w / T
  a: a1 + a2
  tilt: atand(a / 9.81)
  tilt0: atand(a1 / 9.81)
  left: th - tilt
require: [abs(left) > 0.35, tmin < T - 0.5]
prompt: |
  A booster is coming down beside its tower at a steady speed, so the upward part of its thrust just holds up its weight. It steers sideways by leaning, and this close to the tower the flight rules don't let it lean by more than an angle $\theta_{\max}$. If it can't get to the catch point within that limit, it has to turn away. You're writing the check that decides. Guidance flies the polynomial law, whose sideways acceleration changes at a steady rate until the catch.
steps:
  - ask: |
      The booster is a distance $\Delta x$ to one side of the catch point and isn't moving sideways. What's the least time to go with which it can still arrive there at rest?
    lhs: t_{go}
    answer: sqrt(6 * dx / (g * tan(th)))
    vars: {dx: [2, 12], g: [9, 10], th: [0.05, 0.2]}
    symbols: {dx: \Delta x, th: "\\theta_{\\max}"}
    catch:
      - {answer: 6 * dx / (g * tan(th)), say: "That's the square of it."}
      - {answer: sqrt(2 * dx / (g * tan(th))), say: "That gets it there, at full speed. It has to arrive at rest."}
      - {answer: sqrt(6 * dx / (g * sin(th))), say: "The upward part of the thrust holds up the weight. Which ratio does that make of the sideways part?"}
    hints:
      - The law asks for the most at the start. How much sideways acceleration does a lean of $\theta_{\max}$ give?
    solution: |
      The upward part of the thrust balances the weight, so a lean of $\theta$ gives a sideways acceleration $g\tan\theta$. The law asks for $6\,\Delta x/t_{go}^2$ at the start, and less after that until it brakes just as hard at the end. Set the two equal:

      $$t_{go} = \sqrt{\frac{6\,\Delta x}{g\tan\theta_{\max}}}$$
  - ask: |
      The limit is ${{th}}°$ and the booster is ${{e}}\,\text{m}$ off. Until how many seconds before the catch can the correction still wait? Use $g = 9.81\,\text{m/s}^2$.
    answer: tmin
    unit: s
    tolerance: 0.02
    solution: |
      $$t_{go} = \sqrt{\frac{6 \times {{e}} }{9.81 \times \tan {{th}}°}} \approx {{tmin:3}}\,\text{s}$$
  - ask: |
      Now the wind has got hold of it. There are ${{T}}\,\text{s}$ to go, the booster is ${{e}}\,\text{m}$ off, and it's drifting further away at ${{w}}\,\text{m/s}$. How many degrees of lean does it have to spare? Make it negative if it has to turn away.
    answer: left
    unit: °
    abs: 0.12
    hints:
      - Go back to the full law. Which term was zero before?
      - The drift points away from the target, so both terms ask for a push the same way.
    solution: |
      The velocity term, $4v/t_{go}$, was zero before. The drift is away from the catch point, so the law has to undo it as well as cover the distance, and the two terms add:

      $$a = \frac{6 \times {{e}} }{ {{T}}^2 } + \frac{4 \times {{w}} }{ {{T}} } \approx {{a1:3}} + {{a2:3}} \approx {{a:3}}\,\text{m/s}^2$$

      That takes a lean of $\arctan({{a:3}}/9.81) \approx {{tilt:.2f}}°$, against the ${{th}}°$ allowed, so there's ${{left:.2f}}°$ to spare, and a negative number means it's time to turn away.

      Without the drift it would have needed only ${{tilt0:.2f}}°$. So the check has to look at the sideways speed as well as the distance, and a real one would keep some lean in hand for the next gust.
```

```problem
id: hoverslam-into-the-arms
type: self
level: 3
prompt: |
  A colleague writes: "Falcon 9 boosters can't hover, and they've landed hundreds of times. So why does Super Heavy waste propellant hanging in front of the tower? Time the burn to end exactly at the arms, the way Falcon does, and we save all of that."

  Suppose the hanging takes 10 s. The booster weighs 250 t at the catch, its exhaust velocity is $3{,}207\,\text{m/s}$, the whole trip home is about $2{,}000\,\text{m/s}$ without the hover, and a metric ton kept aboard at staging costs about 0.13 t of payload.

  Write your reply. Put a number on what the hover costs in payload, and explain what it buys that a landing pad doesn't need.
rubric:
  - Ten seconds of hovering costs about 100 m/s of Δv, about 8 t of propellant at the catch and about 15 t at staging
  - That's about 2 t of payload, a couple of percent
  - A timed burn controls the height and the vertical speed at one instant, but the catch also fixes the sideways position, the sideways speed and the moment the arms close
  - Late corrections cost acceleration as one over the square of the time to go, so the hover's extra seconds are what make the errors cheap to remove
solution: |
  You're right that it isn't free. Holding the booster still for 10 s costs $9.81 \times 10 \approx 98\,\text{m/s}$, which at the catch is $250\,(e^{98/3{,}207} - 1) \approx 7.8\,\text{t}$ of propellant. That propellant has to be brought home first, so at staging it's $7.8 \times e^{2{,}000/3{,}207} \approx 14.5\,\text{t}$, and at 0.13 t each that's about 1.9 t of payload. Call it 2%.

  Here's what we get for it. Falcon's burn is timed so that the speed reaches zero at the deck. A meter or two to the side doesn't matter there, because the ship is wide and the legs spread the load. The arms need the booster at one point, to about a meter, hardly moving sideways, while they close on it. A sideways error of $\Delta x$ takes an acceleration of $6\,\Delta x/t_{go}^2$ to remove. With one second left, a meter takes $6\,\text{m/s}^2$ and a lean of more than 30°, beside a tower. With ten seconds left it takes $0.06\,\text{m/s}^2$ and a third of a degree.

  A timed burn has no seconds to give. If it's going wrong at the end, the engines can't hold the booster there while it's put right. Two percent of the payload seems a fair price for not hitting the tower. I would try to make the hover shorter, though, as the flights show how small the errors really are.
```

## The ship comes home belly-first

The ship comes back from nearly orbital speed, and before it's anything else that's a heating problem. Take the two results from [reentry](lesson:reentry) for a simple ballistic entry at speed $v_E$ and flight-path angle $\gamma$, in an atmosphere of scale height $H$, with $r_n$ the nose radius, $k$ a constant, and $e$ the base of natural logarithms:

$$a_{\max} = \frac{v_E^2\sin\gamma}{2\,e\,H}, \qquad \dot q_{\max} = k\,v_E^3\sqrt{\frac{\beta\sin\gamma}{3\,e\,H\,r_n}}$$

The peak deceleration has no $\beta$ in it at all: it depends on the speed and the angle, and not on the vehicle. The peak heating rate is different. It grows as the square root of the [[ballistic-coefficient]], $\beta = m/(C_D A)$, the mass behind each square meter of effective area facing the flow. So a vehicle that wants to go easy on its heat shield wants a small $\beta$.

Nose-first, Starship is a cylinder 9 m across with about 140 t behind that one circle, and its $\beta$ is several thousand kg/m². So it doesn't come in nose-first. It turns broadside to the flow and falls at a high angle of attack, steered by four flaps, with its windward side covered in tiles ([thermal protection](lesson:thermal-protection)). This is the [[belly-flop-maneuver|belly-first descent]], informally called the belly flop. The Space Shuttle orbiter also entered belly first at a high angle of attack, for the same reason, though it then flew to a runway on its wings.

How much does falling sideways help? Let's estimate $\beta$ near the end of entry. Broadside, the area facing the flow is the whole side of the ship, its planform, which is about $9 \times 50 = 450\,\text{m}^2$. For the drag coefficient of a cylinder broadside to the flow I'll assume about 1.1, and the mass is about 140 t:

$$\beta = \frac{140{,}000}{1.1 \times 450} \approx 280\,\text{kg/m}^2$$

That's close to the "about 300" in the table in [aero forces](lesson:aero-forces).

Once the ship is subsonic it's in a [[terminal-velocity-descent]], falling at the speed at which drag balances its weight. We found it in the aero forces lesson, and it's quick to get again. Set the drag equal to the weight, $\tfrac12\rho v^2 C_D A = mg$, and divide both sides by $C_D A$. The left side becomes $\tfrac12\rho v^2$, and the right side becomes $mg/(C_D A)$, which is $\beta g$:

$$\tfrac12\rho v^2 = \beta g \qquad\Longrightarrow\qquad v_t = \sqrt{\frac{2\beta g}{\rho}}$$

The terminal speed goes as the square root of $\beta$, because drag goes as the square of the speed, and it comes down as the air gets thicker. Put in the ship's $\beta$ of about 280 and the density at a few heights:

| Height | $\rho$ (kg/m³) | $v_t$ (m/s) |
|---|:--:|:--:|
| sea level | 1.225 | 67 |
| 2 km | 1.007 | 74 |
| 5 km | 0.736 | 86 |

Nose-first, the same ship's terminal velocity at sea level would be about 300 m/s, and it would reach the ground still going about twice as fast as that.

::widget{name="terminal-fall" beta=300 speed=1000}

Try $\beta = 300$, and then about 5,500, which is the same ship nose-first. Broadside, the ship reaches the low atmosphere already slow and spends its last minute or so at 70 to 90 m/s.

:::think
If falling broadside is so gentle, why turn upright at the last moment? Why not turn upright much earlier and come down on the engines, or never turn and touch down on its side?

---

Turn upright early and $\beta$ goes up about twentyfold, so the terminal velocity, which goes as $\sqrt\beta$, goes up about four and a half times. The ship would be falling at hundreds of m/s and would need a far bigger landing burn, and every kilogram of that propellant has to be carried to orbit and back, at a metric ton of payload for every metric ton of propellant. Never turning is no better. The engines are at the tail, and there are no wings or wheels, so the only way to stop is on thrust, pointing down. So the flip comes as late as the engines and the dynamics allow, and that's why it's so abrupt.
:::

```problem
id: bellyflop-terminal
level: 1
cases:
  - {alt: sea level, rho: 1.225}
  - {alt: 1 km, rho: 1.112}
  - {alt: 2 km, rho: 1.007}
  - {alt: 3 km, rho: 0.909}
params:
  m: {range: [120, 160], step: 5}
  cd: {range: [1.0, 1.3], step: 0.05}
  L: {range: [46, 54], step: 1}
derived:
  A: 9 * L
  mkg: m * 1000
  beta: m * 1000 / (cd * A)
  vt: sqrt(2 * beta * 9.81 / rho)
prompt: |
  A ${{m}}\,\text{t}$ ship, $9\,\text{m}$ wide and ${{L}}\,\text{m}$ long, is falling broadside, with a drag coefficient of ${{cd}}$ based on its planform area. What is its terminal velocity at {{alt}}, where $\rho = {{rho}}\,\text{kg/m}^3$? ($g = 9.81\,\text{m/s}^2$)
answer: vt
unit: m/s
hints:
  - The ballistic coefficient is $\beta = m/(C_D A)$, with $A$ the planform area, the ship's width times its length.
  - At terminal velocity drag equals weight, which gives $v_t = \sqrt{2\beta g/\rho}$.
solution: |
  Falling broadside, the area facing the flow is the whole side of the ship, $A = 9 \times {{L}} = {{A}}\,\text{m}^2$, so $\beta = \dfrac{ {{mkg}} }{ {{cd}} \times {{A}} } = {{beta:4}}\,\text{kg/m}^2$.

  At terminal velocity the drag balances the weight, and

  $$v_t = \sqrt{\frac{2 \times {{beta:4}} \times 9.81}{ {{rho}} }} \approx {{vt:3}}\,\text{m/s}$$
```

## The flip and the landing burn

A few hundred meters up, the ship lights its engines and swings from lying flat to standing upright in a few seconds. This is the [[flip-and-burn|landing flip]], informally called the flip-and-burn. How fast can a ship 50 m long be made to turn?

In the language of the [rigid-body rocket](lesson:rocket-6dof), the gimbaled engines supply a [[control-moment]], and the drawing shows where it comes from. The engine at the tail is tilted by the gimbal angle $\delta$ away from the ship's axis, so its thrust $F$ has two parts. The part along the axis passes straight through the center of gravity, and it turns nothing. The part across the axis, $F\sin\delta$, acts at the gimbal, a distance $l_{cg}$ from the center of gravity, and its moment about the center of gravity is

$$M_c = F\,l_{cg}\sin\delta$$

::figure[The ship partway through its flip. The gimbaled thrust passes to one side of the center of gravity, and its sideways part, acting at the lever arm $l_{cg}$, is the moment that swings the nose up.]{src="figures/starship-flight-flip-torque.svg" alt="The ship tilted 35 degrees, nose up and to the right, with its center of gravity marked. At the tail, the engine is gimbaled by a small angle delta from the ship's axis; the thrust arrow F points along the engine, slightly off the axis. A dimension line along the axis marks the lever arm, from the gimbal to the center of gravity. A curved arrow around the center of gravity, labeled with the control moment, F times the lever arm times the sine of delta, turns the nose upward."}

A gimbaled engine that turns the ship also has to stop it turning, or it'll swing straight past the vertical. The quickest way is to gimbal fully one way for the first half of the angle, and fully the other way for the second.

:::think
Say the engines can give the ship an angular acceleration $\alpha$ in either direction. It starts at rest, turns through an angle $\theta$, speeding up for the first half of it and braking for the second, and ends at rest. How long does that take?

```formula
lhs: t
answer: 2 * sqrt(theta / alpha)
vars: [theta, alpha]
symbols: {theta: \theta, alpha: \alpha}
catch:
  - answer: sqrt(2 * theta / alpha)
    say: That gets it through the angle at full speed, and it keeps on turning. Half of the angle is for stopping.
  - answer: sqrt(theta / alpha)
    say: That's the time for the first half. How long does the second half take?
```

---

It brakes exactly as hard as it sped up, so each half takes the same time, $t/2$. In the first half it starts from rest with a constant angular acceleration, so the angle it turns through is

$$\frac{\theta}{2} = \tfrac12\alpha\left(\frac{t}{2}\right)^2 = \frac{\alpha\,t^2}{8}$$

Multiply both sides by 8 and divide by $\alpha$, and $t^2 = 4\theta/\alpha$, so

$$t = 2\sqrt{\frac{\theta}{\alpha}}$$
:::

The angular acceleration $\alpha$ is $\ddot\theta$, the control moment divided by the moment of inertia. So let's find both for the ship.

:::example[How long does the flip take?]
None of these numbers is published, so treat them all as assumptions. Two engines at 60% of 2,300 kN give $F = 2{,}760\,\text{kN}$. The gimbal angle is $\delta = 10°$, the engines are $l_{cg} = 20\,\text{m}$ below the center of gravity, and the 140 t ship is treated as a uniform rod 50 m long. Estimate the time it takes to rotate through 90°, speeding up the rotation for the first half and braking it for the second.

---

The angular acceleration is the moment the engines apply divided by the ship's moment of inertia, so we need both. For a uniform rod turning about its center, $I = mL^2/12$:

$$I = \frac{140{,}000 \times 50^2}{12} = 2.9\times10^7\,\text{kg·m}^2$$

The control moment is

$$M_c = F\,l_{cg}\sin\delta = 2.76\times10^6 \times 20 \times \sin 10° = 9.6\times10^6\,\text{N·m}$$

Divide the moment by the inertia and the angular acceleration is $\ddot\theta = M_c/I = 0.33\,\text{rad/s}^2$. (In the terms of the [TVC lesson](lesson:tvc-control), the control effectiveness is $\mu_c = F l_{cg}/I \approx 1.9\,\text{s}^{-2}$ per radian of gimbal.)

Now the time. The ship speeds up its rotation through the first 45° and slows it through the other 45°, which is the case we've just worked out. A right angle is $\theta = \pi/2$, so

$$t = 2\sqrt{\frac{\theta}{\ddot\theta}} = 2\sqrt{\frac{\pi/2}{0.33}} \approx 4.4\,\text{s}$$

which is about what you see on the broadcasts. Halfway through, the ship is turning at its fastest, $\ddot\theta\,t/2 \approx 0.72\,\text{rad/s}$, or 41°/s.

I've ignored the air. To check that's fair, compare the aerodynamic moments. Near the ground at 75 m/s, where $\rho \approx 1.1\,\text{kg/m}^3$, the dynamic pressure times the planform area is

$$qS \approx 0.5 \times 1.1 \times 75^2 \times 450 \approx 1.4\times10^6\,\text{N} = 1.4\,\text{MN}$$

about the ship's weight, as it has to be when the ship is falling at its terminal velocity. If the center of pressure sat a meter away from the center of gravity, that would give a moment of only 1.4 MN·m, against the engines' 9.6. So once the engines are lit they dominate, with the flaps helping.
:::

```problem
id: flip-time
level: 2
params:
  F: {range: [2000, 4600], step: 200}
  d: {range: [6, 12], step: 1}
  l: {range: [16, 22], step: 1}
  m: {range: [130, 150], step: 5}
derived:
  I: m * 1000 * 50 ^ 2 / 12
  Mc: F * 1000 * l * sind(d)
  alpha: Mc / I
  t: 2 * sqrt((pi / 2) / alpha)
  mkg: m * 1000
  Fn: F * 1000
prompt: |
  A ${{m}}\,\text{t}$ ship, modeled as a uniform $50\,\text{m}$ rod, swings from horizontal to vertical using ${{F}}\,\text{kN}$ of thrust gimbaled by ${{d}}°$, acting ${{l}}\,\text{m}$ from the center of gravity. It speeds up its rotation through the first 45° and brakes at the same rate through the last 45°. How long does the flip take?
answer: t
unit: s
hints:
  - $I = mL^2/12$ for a uniform rod about its center.
  - $\ddot\theta = F\,l\sin\delta / I$. Each half of the turn takes half the time, so $\theta/2 = \tfrac12\ddot\theta(t/2)^2$.
solution: |
  First the moment of inertia, for a uniform rod about its center: $I = {{mkg}} \times 50^2/12 = {{I:4}}\,\text{kg·m}^2$.

  Then the moment from the gimbaled thrust, $M_c = {{Fn}} \times {{l}} \times \sin {{d}}° = {{Mc:4}}\,\text{N·m}$, and dividing it by the inertia gives the angular acceleration, $\ddot\theta = {{alpha}}\,\text{rad/s}^2$.

  Each half of the turn starts or ends at rest with that constant angular acceleration, so $\theta/2 = \tfrac12\ddot\theta(t/2)^2$, which gives $t = 2\sqrt{\theta/\ddot\theta}$ with $\theta = \pi/2$:

  $$t = 2\sqrt{\frac{\pi/2}{ {{alpha}} }} \approx {{t:3}}\,\text{s}$$

  Notice how weakly the time depends on the moment: doubling the gimbal moment cuts the time only by a factor of $\sqrt2$.
```

```problem
id: thrust-for-the-flip
level: 3
params:
  m: {range: [130, 150], step: 5}
  v: {range: [68, 84], step: 2}
  H: {range: [560, 700], step: 10}
  tf: {range: [3.9, 5.2], step: 0.1}
  l: {range: [17, 21], step: 1}
  d: {range: [8, 11], step: 1}
derived:
  I: m * 1000 * 2500 / 12
  Ft: 4 * (pi / 2) * I / (tf^2 * l * sind(d)) / 1000
  fall: v * tf
  left: H - fall
  a: v^2 / (2 * left)
  Fb: m * (a + 9.81)
  F: max(Ft, Fb)
  gap: abs(Ft / Fb - 1)
  Ishow: I / 1e7
require: [gap > 0.08, left > 150, F < 5000]
prompt: |
  How much thrust does a ship need for its landing? The engines have two jobs, one after the other. They turn the ship upright, and then they stop it.
steps:
  - ask: |
      The engines sit a distance $l$ from the center of gravity and are gimbaled by $\delta$. The ship has a moment of inertia $I$ and has to turn through an angle $\theta$ in a time $t$, speeding up through the first half and braking through the second. How much thrust does that take?
    lhs: F
    answer: 4 * theta * I / (t^2 * l * sin(d))
    vars: {theta: [1, 2], I: [1, 4], t: [3, 6], l: [15, 25], d: [0.1, 0.3]}
    symbols: {theta: \theta, d: \delta}
    catch:
      - {answer: 2 * theta * I / (t^2 * l * sin(d)), say: "That turns it through the angle and leaves it spinning. Half of the angle is for stopping."}
      - {answer: 4 * theta * I / (t^2 * l * cos(d)), say: "Which part of the thrust turns the ship, the part along the axis or the part across it?"}
      - {answer: 4 * theta * I / (t^2 * l), say: "Only a part of the thrust turns the ship. Which part?"}
    hints:
      - Solve $t = 2\sqrt{\theta/\alpha}$ for the angular acceleration, and then find the moment and the thrust.
    solution: |
      Turning $t = 2\sqrt{\theta/\alpha}$ around gives $\alpha = 4\theta/t^2$. The moment that takes is $I\alpha$, and the engines give $F\,l\sin\delta$, so

      $$F = \frac{4\,\theta\,I}{t^2\,l\sin\delta}$$

      The time is squared. Take 10% off the time and the thrust has to go up by more than 20%.
  - ask: |
      A ${{m}}\,\text{t}$ ship falls belly first at a steady ${{v}}\,\text{m/s}$ and lights its engines ${{H}}\,\text{m}$ up. It has to be vertical after ${{tf}}\,\text{s}$, and stop at the ground. It behaves as a uniform rod $50\,\text{m}$ long. The engines are ${{l}}\,\text{m}$ from its center of gravity and are gimbaled by ${{d}}°$ for the turn, and they give the same thrust from start to finish. Assume that it doesn't slow down during the flip, and use $g = 9.81\,\text{m/s}^2$. What's the least thrust that does both jobs?
    answer: F
    unit: kN
    tolerance: 0.03
    hints:
      - There's a thrust that's enough for the turn, and another that's enough for the stop. Find both.
      - How much height is left when the ship is upright?
    solution: |
      **The turn.** The moment of inertia is $I = mL^2/12 = {{m}}\times10^3 \times 50^2/12 \approx {{Ishow:4}}\times10^7\,\text{kg·m}^2$, and a right angle is $\pi/2$:

      $$F = \frac{4 \times (\pi/2) \times {{Ishow:4}}\times10^7}{ {{tf}}^2 \times {{l}} \times \sin {{d}}°} \approx {{Ft:3}}\times10^3\,\text{N}$$

      **The stop.** By the time it's upright the ship has fallen ${{v}} \times {{tf}} \approx {{fall:3}}\,\text{m}$ and has ${{left:3}}\,\text{m}$ left. Stopping in that takes $a = {{v}}^2/(2 \times {{left:3}}) \approx {{a:3}}\,\text{m/s}^2$, and the engines have to hold up the weight as well:

      $$F = m\,(a + g) = {{m}} \times ({{a:3}} + 9.81) \approx {{Fb:3}}\,\text{kN}$$

      The ship needs the larger of the two, ${{F:3}}\,\text{kN}$. Which one it is tells you what to change. If the turn decides, a bigger gimbal angle or a slower flip would help, and if the stop decides, light the engines higher up.
```

## The height budget

From the example, $t = 2\sqrt{\theta/\ddot\theta}$ with $\ddot\theta = M_c/I$, so the flip time grows only as the square root of $I/M_c$. Doubling the moment shortens the flip by a factor of $\sqrt 2$, not 2. That matters, because the flip uses up height, and the ship doesn't have much.

:::think
The ship is falling at a steady speed $v$. Its flip takes a time $t_f$, and to be safe we'll say it doesn't slow down at all while it turns. Then it's upright, and a thrust $F$ brakes its mass $m$ to a stop. How high up must the engines light?

```formula
lhs: h
answer: v * tf + v^2 / (2 * (F / m - g))
vars: {v: [60, 90], tf: [3, 6], F: [2500, 4500], m: [120, 160], g: [9, 10]}
symbols: {tf: t_f}
catch:
  - answer: v * tf + v^2 * m / (2 * F)
    say: The thrust isn't the only force on it while it brakes. What's still pulling it down?
  - answer: v^2 / (2 * (F / m - g))
    say: That's the braking. How far does it fall while it's still turning?
  - answer: v * tf + v^2 / (2 * (F / m + g))
    say: Does gravity help with the braking, or get in its way?
```

---

There are two pieces. During the flip the ship falls $v\,t_f$. At $75\,\text{m/s}$, a 4.4 s flip uses about 330 m.

Then the thrust pushes up on the ship. On its own our 2,760 kN would give 140 t an acceleration of $2{,}760/140 = 19.7\,\text{m/s}^2$ (kilonewtons over metric tons comes out in m/s²), but gravity is pulling down at the same time, so the net deceleration is

$$a = \frac{F}{m} - g = 19.7 - 9.8 \approx 9.9\,\text{m/s}^2$$

To find the distance it needs to stop, use $v^2 = 2as$ with the final speed zero:

$$s = \frac{v^2}{2a} = \frac{75^2}{2 \times 9.9} \approx 280\,\text{m}$$

Together,

$$h = v\,t_f + \frac{v^2}{2\,(F/m - g)}$$

and the engines have to light roughly 600 m up.
:::

The drawing puts the pieces to scale.

::figure[The last 600 m of the descent, with heights to scale. The flip uses about 330 m and the braking burn about 280 m, so the engines must light roughly 600 m up.]{src="figures/starship-flight-last-600-m.svg" alt="A height scale from 0 to 600 meters. At about 614 meters the ship falls belly first at 75 meters per second. Partway down it is tilted 45 degrees with its engines lit. At about 284 meters it is upright and braking, and it reaches the ground upright. A bracket marks about 330 meters for the flip and about 280 meters for the braking burn."}

So the margin is measured in seconds: at 75 m/s, lighting the engines 1 s late costs 75 m out of those 600. (I've been a little conservative, since the engines are already pushing during the flip and brake the ship somewhat, which this estimate ignores.) A [[thrust-vector-control]] loop of the kind designed in [TVC](lesson:tvc-control) has to manage all of it on a vehicle whose inertia and center of gravity are changing as it burns.

There's one more requirement, and it's about plumbing. The engines have to start in the middle of the maneuver, and by now the main tanks are nearly empty. So the landing propellant isn't drawn from them. It sits in small [[header-tank|header tanks]] that stay full and settled while the ship turns. They have to work: SpaceX attributed the hard landing of an early prototype (SN8, in 2020) to low header-tank pressure during the landing burn.

On the suborbital test flights, and on the first flight to orbit in September 2026, the landing flip ended in a splashdown at sea. In November 2026 a ship coming back from orbit was caught by the launch tower for the first time, and for a catch the ship's last few seconds have to meet the same kind of tight terminal constraints as the booster's.

```problem
id: ignition-altitude
level: 3
params:
  v: {range: [65, 90], step: 5}
  tf: {range: [3.5, 5.5], step: 0.5}
  F: {range: [2400, 4600], step: 200}
  m: {range: [130, 150], step: 5}
derived:
  a: F / m - 9.81
  hflip: v * tf
  hstop: v ^ 2 / (2 * a)
  h: hflip + hstop
  T: tf + v / a
require: a > 3
prompt: |
  A ${{m}}\,\text{t}$ ship is falling belly first at a steady ${{v}}\,\text{m/s}$. Its flip takes ${{tf}}\,\text{s}$, and to be conservative, assume it doesn't slow down at all during the flip. Once it's vertical it brakes with ${{F}}\,\text{kN}$ of thrust. How high must it be when the flip begins, to stop exactly at the ground? ($g = 9.81\,\text{m/s}^2$)
answer: h
unit: m
hints:
  - The height lost during the flip is $v\,t_{\text{flip}}$.
  - After the flip, the net deceleration is $F/m - g$, and the stopping distance is $v^2/(2a)$.
solution: |
  The height splits into two pieces. During the flip the ship keeps falling at its steady speed, so it drops ${{v}} \times {{tf}} = {{hflip}}\,\text{m}$.

  After the flip the thrust pushes up and gravity pulls down, so it brakes at $a = {{F}}/{{m}} - 9.81 = {{a}}\,\text{m/s}^2$ (kilonewtons over metric tons comes out in m/s²). Stopping from ${{v}}\,\text{m/s}$ at that rate takes a distance ${{v}}^2/(2 \times {{a}}) \approx {{hstop:3}}\,\text{m}$.

  $$h = {{hflip}} + {{hstop:3}} \approx {{h:3}}\,\text{m}$$

  Every second of delay costs ${{v}}$ m of this budget, and the whole maneuver, flip and braking together, is over in about ${{T:2}}$ s.
```

```problem
id: height-to-spare
level: 3
cases:
  - {z: 5, rho: 0.736}
  - {z: 4, rho: 0.819}
  - {z: 3, rho: 0.909}
params:
  Mp: {range: [125, 140], step: 5}
  d: {range: [10, 28], step: 1}
  F: {range: [2900, 3700], step: 100}
  tf: {range: [4, 5], step: 0.1}
  H: {range: [470, 680], step: 10}
derived:
  mt: Mp + d
  kmh: round(3.6 * sqrt(2 * mt * 1000 * 9.81 / (rho * 1.1 * 450)))
  v: kmh / 3.6
  m: rho * v^2 * 1.1 * 450 / (2 * 9.81) / 1000
  vl: v * sqrt(rho / 1.16)
  a: F / m - 9.81
  fall: vl * tf
  stop: vl^2 / (2 * a)
  need: fall + stop
  left: H - need
  ap: F / Mp - 9.81
  leftp: H - fall - vl^2 / (2 * ap)
require: [abs(left) > 25, abs(leftp - left) > 25, a > 5]
prompt: |
  A ship is coming down belly first, engines off, with its speed settled. The display says ${{kmh}}\,\text{km/h}$ at a height of ${{z}}\,\text{km}$, where the air has a density of ${{rho}}\,\text{kg/m}^3$. Broadside it shows the air $450\,\text{m}^2$, with a drag coefficient of 1.1.

  The flight plan has it at ${{Mp}}\,\text{t}$ by now, and with that in mind the engines are set to light at ${{H}}\,\text{m}$. The flip will take ${{tf}}\,\text{s}$, and then ${{F}}\,\text{kN}$ will brake it. Assume that it doesn't slow down during the flip. For the last kilometer take the density as $1.16\,\text{kg/m}^3$, and $g = 9.81\,\text{m/s}^2$.

  How much height does the ship have to spare? Make it negative if it hits the ground.
answer: left
unit: m
abs: 12
hints:
  - Is the ship falling at the speed that the plan's mass should give it?
  - It will be falling more slowly by the time the engines light. By what factor?
solution: |
  There are two things here that nobody has checked: the mass, and the speed the ship will have when it matters. The reading gives both.

  At a settled speed the drag equals the weight. ${{kmh}}\,\text{km/h}$ is ${{v:4}}\,\text{m/s}$, so

  $$m = \frac{\rho v^2 C_D A}{2g} = \frac{ {{rho}} \times {{v:4}}^2 \times 1.1 \times 450}{2 \times 9.81} \approx {{m:3}}\times10^3\,\text{kg}$$

  That's a ship of about ${{m:3}}\,\text{t}$, and not the ${{Mp}}\,\text{t}$ in the plan.

  The terminal speed goes as $1/\sqrt\rho$, so near the ground it's down to ${{v:4}} \times \sqrt{ {{rho}}/1.16} \approx {{vl:3}}\,\text{m/s}$. The flip uses ${{vl:3}} \times {{tf}} \approx {{fall:3}}\,\text{m}$. Then the ship brakes at ${{F}}/{{m:3}} - 9.81 \approx {{a:3}}\,\text{m/s}^2$, which takes ${{vl:3}}^2/(2 \times {{a:3}}) \approx {{stop:3}}\,\text{m}$. It needs ${{need:3}}\,\text{m}$, and it'll get ${{H}}$:

  $$ {{H}} - {{need:3}} \approx {{left:.0f}}\,\text{m}$$

  With the plan's mass you'd have found ${{leftp:.0f}}\,\text{m}$. The heavier ship doesn't fall much faster, but the same engines brake it much less, because so much of their thrust goes into holding it up.
```

```problem
id: flip-with-time-to-spare
level: 3
params:
  m: {range: [130, 150], step: 5}
  v0: {range: [70, 84], step: 2}
  a: {range: [8, 13], step: 0.5}
  H: {range: [1000, 2000], step: 100}
derived:
  num: H + v0^2 / (2 * 9.81)
  den: 1 / (2 * 9.81) + 1 / (2 * a)
  vp: sqrt(num / den)
  k: 1 + 9.81 / a
  dv1: vp * k
  dv0: v0 * k
  p1: m * (exp(dv1 / 3207) - 1)
  p0: m * (exp(dv0 / 3207) - 1)
  lost: p1 - p0
  tb: vp / a
prompt: |
  After a rough landing somebody proposes a safer one. "Turn upright at ${{H}}\,\text{m}$, while there's still plenty of time. Then drop tail first with the engines off, and do one clean landing burn at the end."

  At ${{H}}\,\text{m}$ the ship falls at ${{v0}}\,\text{m/s}$. In the landing burn it slows by ${{a}}\,\text{m/s}^2$, with gravity already taken off, and it weighs ${{m}}\,\text{t}$ at touchdown. The exhaust velocity is $3{,}207\,\text{m/s}$. Today's landing burn starts from the same ${{v0}}\,\text{m/s}$, close to the ground, and slows the ship at the same rate.

  The turn itself costs about the same either way. Upright, the ship has so little drag that you can leave the air out. What does the proposal cost in payload?
answer: lost
unit: t
tolerance: 0.05
hints:
  - How fast is the ship going when the burn has to start?
  - A landing burn takes off the speed, and it also holds the ship up for as long as it lasts.
  - Landing propellant is carried to orbit and back. What does a metric ton of it cost?
solution: |
  Tail first the ship has nothing to hold it back, so it picks up speed until the burn begins. Call the speed then $v$. It gets there after falling $(v^2 - {{v0}}^2)/2g$, and it needs $v^2/2a$ to stop, and the two have to add up to ${{H}}\,\text{m}$:

  $$\frac{v^2 - {{v0}}^2}{2 \times 9.81} + \frac{v^2}{2 \times {{a}} } = {{H}} \qquad\Longrightarrow\qquad v \approx {{vp:3}}\,\text{m/s}$$

  The burn has to take that off, and pay gravity for each of the $v/a$ seconds it lasts ([powered descent](lesson:powered-descent)):

  $$\Delta v = v + g\,\frac{v}{a} \approx {{dv1:3}}\,\text{m/s}, \qquad\text{against}\qquad {{v0}} \times \left(1 + \frac{9.81}{ {{a}} }\right) \approx {{dv0:3}}\,\text{m/s today}$$

  In propellant, $m\,(e^{\Delta v/v_e} - 1)$, that's ${{p1:3}}\,\text{t}$ against ${{p0:3}}\,\text{t}$. The difference of ${{lost:3}}\,\text{t}$ goes up to orbit and comes back, so it costs the same amount of payload, ton for ton, on every flight.

  Leaving out the air makes that somewhat too high, but not by enough to change the answer.
```

:::recap
- Hot staging lights the ship while it's still attached. It removes the coast (a few tens of m/s, a few metric tons of payload) and the settling burn, and it's paid for with a vented ring and exhaust loads on the booster, where mass is cheap.
- The booster's return is a boostback and landing of about 2 km/s, and the catch is landing guidance with tighter terminal constraints: position within about a meter, near-zero velocity, on time. Polynomial guidance's gain on a position error grows as $1/t_{go}^2$, so errors have to be removed early.
- Belly first, the ship's $\beta \approx 300\,\text{kg/m}^2$. It brakes high, spreads its heating over a tiled belly, and falls at 70 to 90 m/s near the ground, where $v_t = \sqrt{2\beta g/\rho}$.
- The flip is rigid-body dynamics: $I \approx 3\times10^7\,\text{kg·m}^2$, a gimbaled moment $F\,l_{cg}\sin\delta$ of order $10^7\,\text{N·m}$, about 4 s for 90°, and an ignition only about 600 m up. Header tanks keep the landing propellant ready.
- All the operational figures here are approximate public numbers or labeled assumptions, and the vehicle keeps changing.
:::
