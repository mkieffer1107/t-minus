---
id: starship-architecture
title: "Starship: the Architecture"
summary: The design logic of a fully reusable two-stage methane rocket, and why recovering the upper stage pushes it
  toward its size, its steel, its engines and its propellant.
minutes: 42
prereqs:
  - falcon9-case-study
  - engine-cycles
  - materials
exercises:
  - staging
  - engine-cycles
  - materials
  - booster-recovery
objectives:
  - Explain the system-level logic of full reusability and why it favors a very large vehicle
  - Compute the Δv split and the payload's sensitivity to the ship's dry mass
  - Explain the choices of methane and oxygen, full-flow staged combustion and stainless steel as one package
  - Estimate liftoff thrust-to-weight and compare it with Saturn V and Falcon 9
terms:
  - starship
  - super-heavy-booster
  - raptor-engine
  - methalox
  - full-reusability
  - dry-mass-sensitivity
notes: "Course baseline (approximate, stated as assumptions in the text): booster 3,400 t prop, 250 t dry,
  ~220 t return reserve (2 km/s at 327 s), avg Isp 335 s; ship 1,200 t prop, 120 t dry, 15 t landing prop,
  effective Isp 365 s (equal-thrust mix of 350 s and 380 s); ideal Δv needed 9.5 km/s (assumed). Gives ≈ 115 t,
  booster 3.21 / ship 6.29 km/s, liftoff ≈ 5,100 t, T/W 1.50. Sensitivities: ship dry −1, booster dry −0.08,
  ≈ 7.6 t per 100 m/s, ≈ 1.3 t per s of ship Isp (the derivation block reproduces these from the derivative of
  the rocket equation: 7.7, 0.083, 1.33). Widget starship-payload-sensitivity (built for this lesson).
  Added booster-recovery to exercises (reserve problem). Heights of Saturn V (≈ 111 m) and the Shuttle stack
  (≈ 56 m) in the scale figure are standard published figures not in AUTHORING §9."
---

Every Falcon 9 flight throws away a second stage. That's an engine, its tanks and its avionics, about 4 t of hardware that took months to build, used once. The Space Shuttle, the earlier attempt at reuse, got further: it recovered its solid boosters and flew its orbiter home. But it still dropped the big external tank on every flight. [[starship]], which SpaceX is developing, is an attempt at a launch system that throws nothing away. The booster flies back to the launch site, and the upper stage, which is called the ship, comes back from orbit and lands.

And it's very large. About 5,000 t sits on the pad, in a stack 121 m tall and 9 m across, and it has roughly twice the liftoff thrust of the Saturn V. The drawing puts it beside three other vehicles at the same scale.

It's easy to look at that size and see ambition for its own sake. I think the argument runs the other way. Once you insist on getting the upper stage back from orbit, the [[rocket-equation|rocket equation]] itself pushes you toward a very large vehicle, and toward a particular set of engines, propellants and materials that work as a package.

::figure[Four launch vehicles at the same scale, with their approximate heights and liftoff masses. Starship is a little taller than Saturn V and about 1.7 times as heavy at liftoff, on a body of almost the same diameter.]{src="figures/starship-architecture-to-scale.svg" alt="Four vehicles drawn to one scale with a 50 meter scale bar. Saturn V, about 111 meters and 2,970 metric tons. The Space Shuttle stack, about 56 meters and 2,030 tons, with the orbiter on the side of the external tank and a solid booster in front. Falcon 9, 70 meters and 549 tons, a thin cylinder. Starship, about 121 meters and 5,000 tons, a 9 meter cylinder with the booster below and the ship above."}

:::warning[Approximate and still changing]
Every Starship number in this lesson is an approximate public figure, and the design changes from one flight to the next. The masses especially aren't published in any detail. The round figures I use are close to the first version, which flew in 2023 and 2024. The third version, which has flown since May 2026, is about 124 m tall and carries more propellant (roughly 3,650 t in the booster and 1,600 t in the ship) on more powerful engines. Use the numbers to follow the reasoning, and don't take them for a specification.
:::

## What reuse costs the upper stage

The trouble is all in the stage that goes to orbit, so let's start there. In the [Falcon 9 case study](lesson:falcon9-case-study) we worked out how much payload an upper stage can carry. It has a propellant load $m_p$ and a dry mass $m_d$, and the Δv it has to deliver fixes its [[mass-ratio|mass ratio]] $R$ through the rocket equation, $\Delta v = v_e \ln R$. The mass ratio is the mass at ignition over the mass at burnout. At ignition the stage carries its propellant, its own dry mass and the payload $P$, and at burnout the propellant is gone, so

$$R = \frac{m_p + m_d + P}{m_d + P}$$

We want $P$, and it sits in both the top and the bottom. Multiply both sides by the bottom, $R\,(m_d + P) = m_p + (m_d + P)$, and now there's an $m_d + P$ on each side. Take the one on the right across and factor it out:

$$(R - 1)(m_d + P) = m_p$$

Then divide by $R - 1$ and move $m_d$ to the other side:

$$P = \frac{m_p}{R - 1} - m_d$$

:::think
A fully reusable upper stage has to carry, all the way to orbit, a heat shield, flaps and the actuators that move them, the plumbing of its landing engines, and the propellant it'll land with. Suppose all that adds 1 t, and the Δv it has to deliver stays the same. How much payload do you lose? Try to get it from $P = m_p/(R - 1) - m_d$ before you read on.

---

Exactly one metric ton. Look at where $m_d$ and $P$ turn up: only ever as the sum $m_d + P$, both in the stage's own mass ratio and in everything the booster lifts. If the Δv is fixed, $R$ is fixed, so $m_d + P = m_p/(R - 1)$ is fixed too, and a metric ton more of one has to be a metric ton less of the other.

It makes physical sense as well. Nothing on the stage can tell a kilogram of payload from a kilogram of heat shield. Both are accelerated through the whole of the upper stage's burn, both are part of its burnout mass, and both sit in the booster's burnout mass as part of the loaded upper stage. So the [[dry-mass-sensitivity]] of the stage that reaches orbit, the change in payload for each metric ton of dry mass added, is $-1$.
:::

That $-1$ is the whole logic of [[full-reusability|full reusability]]. A recovered *booster* is cheap to carry, because whatever it keeps for the trip home is diluted: its burnout mass also holds the entire loaded upper stage, so one more metric ton there hardly changes its mass ratio. On Falcon 9 a metric ton kept aboard at staging cost about 0.13 to 0.16 t of payload. A recovered *upper stage* gets no such help. It pays for everything it needs to come home one for one, out of the payload.

The Shuttle shows the same arithmetic on a larger scale. Its orbiter, about 78 t dry with its wings, heat shield and landing gear, went to orbit on every flight, and the payload it took along was about 24 t, roughly 1.2% of the 2,030 t that left the pad. The Saturn V, which threw everything away, put about 118 t into low orbit, 4% of its liftoff mass.

```problem
id: ship-dv
level: 1
quick: true
params:
  mp: {range: [1200, 1500], step: 50}
  md: {range: [100, 130], step: 5}
  P: {range: [0, 150], step: 10}
  isp: {range: [355, 375], step: 5}
derived:
  m0: mp + md + P
  mf: md + P
  dv: isp * g0 * ln(m0 / mf)
prompts:
  - |
    A Starship-like upper stage carries ${{mp}}\,\text{t}$ of propellant, has a dry mass of ${{md}}\,\text{t}$ and an effective $I_{sp}$ of ${{isp}}\,\text{s}$. What ideal $\Delta v$ can it give a payload of ${{P}}\,\text{t}$?
  - |
    Find the ideal $\Delta v$ of a ship with ${{mp}}\,\text{t}$ of propellant, ${{md}}\,\text{t}$ of dry mass, ${{P}}\,\text{t}$ of payload and $I_{sp} = {{isp}}\,\text{s}$.
answer: dv
unit: m/s
solution: |
  The payload rides through the whole burn, so it belongs in both masses. At ignition everything is aboard, $m_0 = {{mp}} + {{md}} + {{P}} = {{m0}}\,\text{t}$, and at burnout the propellant is gone, $m_f = {{md}} + {{P}} = {{mf}}\,\text{t}$. Then, with $v_e = I_{sp}\,g_0$,

  $$\Delta v = {{isp}} \times 9.807 \times \ln\frac{ {{m0}} }{ {{mf}} } \approx {{dv}}\,\text{m/s}$$
```

```problem
id: ship-payload-for-dv
level: 2
params:
  dv: {range: [6000, 6600], step: 50}
  md: {range: [100, 140], step: 5}
derived:
  ve: 365 * g0
  R: exp(dv / ve)
  P: 1200 / (R - 1) - md - 15
require: P > 20
prompt: |
  A ship with $1{,}200\,\text{t}$ of propellant and an effective $I_{sp}$ of $365\,\text{s}$ has to deliver ${{dv}}\,\text{m/s}$ of ideal $\Delta v$. Its dry mass is ${{md}}\,\text{t}$, and it carries $15\,\text{t}$ of landing propellant to orbit. What payload can it carry?
answer: P
unit: t
tolerance: 0.03
hints:
  - On the way up, the landing propellant behaves exactly like dry mass.
  - Use $P = m_p/(R-1) - m_d$ with the right $m_d$.
solution: |
  First the mass ratio the Δv demands. The exhaust velocity is $v_e = 365 \times 9.807 \approx {{ve:4}}\,\text{m/s}$, and the rocket equation turned around gives $R = e^{\Delta v/v_e} = e^{ {{dv}}/(365 \times 9.807)} \approx {{R:4}}$.

  Now, what counts as dry? Everything that is neither propellant burned on the way up nor payload. The landing propellant is still aboard at burnout, so it counts: ${{md}} + 15$ t.

  $$P = \frac{1{,}200}{ {{R:4}} - 1} - ({{md}} + 15) \approx {{P:3}}\,\text{t}$$

  Ten more metric tons of ship dry mass would make it exactly ten metric tons less.
```

## Why full reuse makes it big

So the upper stage pays for its trip home ton for ton. The next question is how big that bill is next to the stage itself, and the answer depends on size.

Think about how each part of a stage grows as you scale the whole thing up. Tanks, engines and structure grow roughly in proportion to the propellant they serve: twice the propellant, about twice the tank. The heat shield and the flaps are different, because they cover the outside. Make the vehicle bigger by a factor $k$ in every direction and its surface grows as $k^2$, while its volume, and with it the propellant, grows as $k^3$. So the surface goes as the propellant mass to the power $2/3$. And a few things hardly grow at all, such as the avionics and the minimum number of engines.

Now divide the reuse equipment by the propellant it rides with:

$$\frac{m_\text{kit}}{m_p} \propto \frac{m_p^{2/3}}{m_p} = m_p^{-1/3}$$

The share falls as the stage gets bigger. On a small ship the equipment for coming home is a large fraction of everything that reaches orbit, and on a big ship it's a small one. Cut the propellant to an eighth and the kit's share doubles, since the cube root of 8 is 2.

::figure[The burnout mass of a fully reusable upper stage in the scaling model, per metric ton of propellant. The mass ratio fixes the height of every bar; the reuse kit, which grows with surface area, takes a larger share of a small stage and leaves less for the payload.]{src="figures/starship-architecture-reuse-scale.svg" alt="Four bars of equal height, each the burnout mass of a reusable upper stage as a percentage of its propellant, for 150, 600, 1,200 and 2,400 metric tons of propellant. Tanks and engines take 5 percent in each. The reuse kit takes 10.0, 6.3, 5.0 and 4.0 percent. The payload takes the rest: 5.9, 9.5, 10.8 and 11.9 percent, or about 8.8, 57, 130 and 285 tons."}

The figure works this out for a simple scaling model, which comes back as a problem in the lesson's practice. A reusable ship with an eighth of Starship's propellant delivers about 9 t, where the full-size ship in the same model delivers 130 t, so an eighth of the vehicle gets you less than a tenth of the payload. (The baseline in the next section takes 15 t more of its own mass to orbit than this model does, and comes to 115 t.)

That's half the argument. The other half is demand. SpaceX's stated goals are Mars and of order a hundred metric tons per flight, which need large payloads, and a fully reusable system delivers only about 2% of its liftoff mass to orbit. A hundred metric tons at 2% is 5,000 t on the pad. Both halves point to thousands of metric tons at liftoff.

Size isn't free, though. By the same square-cube scaling the mass grows faster than the area, and that hurts on the way back down. A body's [[ballistic-coefficient]], $\beta = m/(C_D A)$, is its mass per unit of effective frontal area, and the higher it is, the harder the air finds it to slow the body down. Scale the ship up by $k$ and $m$ grows as $k^3$ while $A$ grows as $k^2$, so $\beta$ grows as $k$ and entry gets harder. We'll see how Starship gets around this in the [flight profile](lesson:starship-flight).

```problem
id: reuse-scale
level: 3
params:
  mp: {choice: [150, 300, 600, 2400]}
derived:
  R: 5.8
  base: mp / (R - 1)
  tank: 0.05 * mp
  kit: 0.53 * mp ^ (2 / 3)
  P: base - tank - kit
  frac: 100 * P / mp
prompt: |
  Here is a simple scaling model for a fully reusable upper stage. Its tanks, engines and structure weigh $5\%$ of its propellant, and its reuse kit (heat shield, flaps, landing hardware and landing propellant) weighs $0.53\,m_p^{2/3}$ metric tons, with $m_p$ in metric tons, because it scales with surface area. The stage has to reach a mass ratio of $5.8$. With ${{mp}}\,\text{t}$ of propellant, what payload does it deliver?
answer: P
unit: t
tolerance: 0.03
hints:
  - Use $P = m_p/(R-1) - m_d$, with $m_d$ the sum of the two dry-mass terms.
  - $m_p^{2/3}$ is the cube root of $m_p$, squared.
solution: |
  Everything aboard at burnout that isn't payload counts as dry mass, so this is $P = m_p/(R-1) - m_d$ with the two dry-mass terms added together. First, how much the mass ratio leaves for dry mass and payload together:

  $$\frac{m_p}{R-1} = \frac{ {{mp}} }{4.8} = {{base:4}}\,\text{t}$$

  Out of that come $0.05 \times {{mp}} = {{tank:3}}\,\text{t}$ of tanks and engines and $0.53 \times {{mp}}^{2/3} = {{kit:4}}\,\text{t}$ of reuse kit, and the payload is what's left:

  $$P = {{base:4}} - {{tank:3}} - {{kit:4}} \approx {{P:3}}\,\text{t}$$

  That's ${{frac:2}}\,\%$ of the propellant. For comparison, at 1,200 t (where the model is calibrated so that the kit is half the dry mass) it gives about 130 t, or 10.8%, and at 150 t about 9 t, or 5.9%. Make a fully reusable ship smaller and its payload shrinks faster than the ship does.
```

## The Δv split

Now let's build a Starship we can calculate with, the course's baseline. Every input is an assumption picked from the approximate public ranges, and if they move, the answers move with them.

| | Booster | Ship |
|---|:--:|:--:|
| Propellant (t) | 3,400 | 1,200 |
| Dry mass (t) | 250 | 120 |
| $I_{sp}$ (s) | ≈ 335 | ≈ 365 |

Neither $I_{sp}$ belongs to a single engine. The booster, [[super-heavy-booster|Super Heavy]], has engines that give about 327 s at sea level and 350 s in vacuum, and its burn takes it from one to the other, so I've used an average, $I_{sp} \approx 335\,\text{s}$, as we did for Falcon 9's first stage. The ship has three sea-level [[raptor-engine|Raptor engines]], at about 350 s in vacuum, and three vacuum Raptors, at about 380 s, and we'll call the mixture 365 s.

Both stages come home, so neither can burn everything on the way up. The booster has to keep propellant for a [[boostback-burn|boostback burn]] that turns it around and a landing burn at the end, and we'll take the two together as about 2 km/s (the [flight profile](lesson:starship-flight) estimates it). How much propellant is that? Run the rocket equation backward from the end, as we did for Falcon 9. The booster finishes its landing burn empty, at its dry mass, $m_d = 250\,\text{t}$. The return burns need a mass ratio of $e^{\Delta v/v_e}$, so it has to start them at $m_d\,e^{\Delta v/v_e}$, and the propellant it keeps is the difference:

$$m_r = m_d\left(e^{\Delta v/v_e} - 1\right)$$

I'll use the sea-level figure here, the lower one, which errs toward a bigger reserve: $v_e = 327 \times 9.807 = 3{,}207\,\text{m/s}$. The exponent is $2{,}000/3{,}207 = 0.624$, and $e^{0.624} = 1.866$, so $m_r = 250\,(e^{2{,}000/3{,}207} - 1) = 250 \times 0.866 \approx 216\,\text{t}$, which we'll round to 220 t. All of it is still aboard at staging. The ship keeps a smaller reserve of its own: it takes 15 t of landing propellant all the way to orbit.

Last, the requirement: 9.5 km/s of ideal Δv. This is the least certain input of all. Falcon 9 calibrated at 9.24 km/s in the last lesson. Starship's upper stage starts its burn with a thrust-to-weight near 1, against 0.74 for Falcon 9's, which by itself should lower the gravity loss. But the two vehicles stage at different speeds and fly different trajectories, so there's no reason to expect the same figure. I've allowed a little more as margin, and I couldn't defend the exact amount.

:::example[The split, with a 115 t payload]
Show that a 115 t payload uses up the 9.5 km/s.

---

Start at the top, as we did for Falcon 9, because the ship's mass ratio doesn't depend on anything below it. At ignition the ship carries its propellant, its dry mass, its landing propellant and the payload, and at burnout only the last three are left:

$$m_0 = 1{,}200 + 120 + 15 + 115 = 1{,}450\,\text{t}, \qquad m_f = 120 + 15 + 115 = 250\,\text{t}$$

That's a mass ratio of 5.80, and

$$\Delta v_{\text{ship}} = 365 \times 9.807 \times \ln 5.80 \approx 3{,}579 \times 1.758 = 6{,}292\,\text{m/s}$$

Now the booster. Its payload is the whole loaded ship, 1,450 t, so it lifts off at $3{,}400 + 250 + 1{,}450 = 5{,}100\,\text{t}$. At staging it still has its dry mass and the 220 t it's keeping for the trip home, so it weighs $250 + 220 + 1{,}450 = 1{,}920\,\text{t}$, and its mass ratio is $5{,}100/1{,}920 = 2.66$:

$$\Delta v_{\text{booster}} = 335 \times 9.807 \times \ln 2.656 = 3{,}285 \times 0.977 = 3{,}209\,\text{m/s}$$

The two add up to $9{,}501\,\text{m/s}$, and the 9.5 km/s is used up.

Look at how the work is shared. The booster burns more than two and a half times as much propellant as the ship, and it supplies only a third of the ideal Δv, less than Falcon 9's 40%. Its 220 t reserve is part of the reason. And losses take a large share of the booster's 3.2 km/s: the speeds shown on broadcasts of test flights have been roughly 1.5 km/s at staging.
:::

So the baseline puts about 115 t into orbit, the same size as SpaceX's stated goal of around 100 t with both stages recovered. That's reassuring, up to a point. Early versions are understood to fall well short of their targets, so the agreement checks our reasoning and tells us nothing about the rocket.

```problem
id: booster-return-reserve
level: 2
params:
  dv: {range: [1600, 2400], step: 100}
  md: {range: [200, 275], step: 5}
derived:
  ve: 327 * g0
  mr: md * (exp(dv / ve) - 1)
  frac: 100 * mr / 3400
prompt: |
  A booster like Super Heavy, with a dry mass of ${{md}}\,\text{t}$, needs about ${{dv}}\,\text{m/s}$ for its boostback and landing burns. Using a sea-level $I_{sp}$ of $327\,\text{s}$, how much propellant must it still hold at staging?
answer: mr
unit: t
hint: Run the rocket equation backward from the empty stage, $m_r = m_d\,(e^{\Delta v/v_e} - 1)$.
solution: |
  The return burns end with the booster empty, at its dry mass, so work backward from there. The exhaust velocity is $v_e = 327 \times 9.807 = {{ve:4}}\,\text{m/s}$. The burns need a mass ratio of $e^{\Delta v/v_e}$, so the booster has to start them at $m_d\,e^{\Delta v/v_e}$, and the reserve is the difference:

  $$m_r = {{md}}\,\left(e^{ {{dv}}/{{ve:4}} } - 1\right) \approx {{mr:3}}\,\text{t}$$

  That's about ${{frac:2}}\,\%$ of a 3,400 t load. It costs the booster some Δv, but booster mass is cheap in payload: in the baseline each metric ton kept aboard at staging costs about 0.13 t of payload, as on Falcon 9.
```

## What a metric ton is worth

A payload of 115 t answers one question. What a model like this is really good for, as we found with Falcon 9, is the next one: how far does the payload move when something changes? The figure below redoes the whole two-stage calculation at the baseline. Drag the ship's dry mass and watch the payload, then look at what a metric ton added to the booster costs.

::widget{name="starship-payload-sensitivity"}

At the baseline it gives these:

| Change | Payload effect |
|---|:--:|
| +1 t ship dry mass | −1 t |
| +1 t booster dry mass | −0.08 t |
| +1 s ship $I_{sp}$ | +1.3 t |
| +100 m/s required Δv | −7.6 t |

Every line can be had by hand, from the derivative of the rocket equation that we used for Falcon 9, and I think it's worth doing once so that the numbers aren't a mystery. Take one burn, $\Delta v = v_e(\ln m_0 - \ln m_f)$, and add a small mass $\delta m$ that rides through the whole of it, so it's added to both $m_0$ and $m_f$. For a small change, $\ln(m + \delta m) \approx \ln m + \delta m/m$, and so the burn's Δv changes by

$$\delta(\Delta v) \approx v_e\left(\frac{\delta m}{m_0} - \frac{\delta m}{m_f}\right) = -v_e\,\delta m\left(\frac{1}{m_f} - \frac{1}{m_0}\right)$$

$m_f$ is the smaller mass, so the $1/m_f$ term wins and the change is a loss, biggest on the burn where the extra mass is a large share of what's left at the end. Payload rides through both burns, so it costs Δv on both stages. Booster dry mass rides only through the booster's burn, so it costs Δv only there.

:::derivation[Where the sensitivity table comes from]
Everything gets priced against a metric ton of payload, so start there. It rides through both burns. The ship's burn runs from 1,450 t down to 250 t with $v_e = 3{,}579\,\text{m/s}$, so on the ship a metric ton of payload costs

$$3{,}579\left(\frac{1}{250} - \frac{1}{1{,}450}\right) = 11.8\,\text{m/s}$$

and the booster's burn runs from 5,100 t to 1,920 t with $v_e = 3{,}285\,\text{m/s}$, so there it costs

$$3{,}285\left(\frac{1}{1{,}920} - \frac{1}{5{,}100}\right) = 1.07\,\text{m/s}$$

With $\delta m$ and the masses all in metric tons, the tons cancel and these come out in m/s. Together, then, a metric ton of payload costs $11.8 + 1.07 = 12.9\,\text{m/s}$. Turn that around and 100 m/s of required Δv is worth $100/12.9 \approx 7.7\,\text{t}$ of payload, close to the 7.6 t in the table, which the figure gets by solving the full equations instead of using the derivative.

A metric ton of booster dry mass also rides through the booster's whole burn, so it costs the same 1.07 m/s. But the ship never carries it. To make up those 1.07 m/s we have to take payload off, and each metric ton of payload removed gives back 12.9 m/s, so the payload falls by $1.07/12.9 = 0.083\,\text{t}$.

A second of ship $I_{sp}$ works through the other factor in the rocket equation. The ship's Δv is $I_{sp}\,g_0 \ln R$, so one more second adds $g_0 \ln 5.80 = 9.807 \times 1.758 = 17.2\,\text{m/s}$, which pays for $17.2/12.9 = 1.3\,\text{t}$ more payload.

A metric ton of ship dry mass is the case we did first. It enters every mass ratio exactly where a metric ton of payload does, so it costs exactly a metric ton.
:::

I'd call that table the design philosophy of the vehicle in four lines. Mass on the booster is nearly free. Mass on the ship costs payload one for one. A few seconds of vacuum $I_{sp}$ are worth metric tons, which is why the ship carries vacuum engines with large nozzles. And the payload is still a small difference between large numbers: get the 9.5 km/s wrong by 1%, which is 95 m/s, and the payload moves by about 7 t.

## Methane, full flow and steel

Three of Starship's choices look like separate decisions: the propellant, the engine cycle and the material of the structure. I don't think they are. Each answers a problem that reuse raises, and each makes the other two work better.

Take the propellant first, [[methalox|methane and oxygen]]. In [combustion](lesson:combustion) we found methane sitting between kerosene and hydrogen in nearly every respect. It gives roughly 10 to 20 s more $I_{sp}$ than kerosene. And it doesn't [[coking|coke]]. Heated kerosene breaks down and leaves carbon behind in the cooling channels and on the turbines, and methane doesn't, so the engines and turbines stay clean between flights, which is exactly what you want in an engine that's meant to fly again.

Methane is also far denser than hydrogen, which keeps the tanks a reasonable size. Raptor runs at a mixture ratio (O/F) of about 3.6, so every kilogram of methane goes in with 3.6 kg of oxygen. Liquid methane has a density of 422 kg/m³ and liquid oxygen 1,141, so those take up 2.37 and 3.16 liters. That's 4.6 kg of propellant in 5.53 liters, and the bulk density at an O/F of 3.6 comes to about 830 kg/m³. Hydrogen and oxygen together manage only about 360, so the same mass of them would need more than twice the tank.

Methane boils at 112 K and oxygen at 90 K, close enough that the two tanks can share a common bulkhead and insulation. And both can be made on Mars from water and carbon dioxide, which is part of the stated long-term plan.

Next, the engine cycle, [[full-flow-staged-combustion|full-flow staged combustion]]. Remember from [engine cycles](lesson:engine-cycles) that a full-flow engine has two preburners. One takes nearly all of the fuel and burns it with a little of the oxygen, the other takes nearly all of the oxygen and burns it with the little fuel that's left, and each drives a turbine. So *all* the propellant passes through a turbine on its way to the chamber, and that's what makes the cycle good for reuse. A turbine gets its power from the gas cooling as it goes through: the power is $\dot m\,c_p\,\Delta T$, where $\dot m$ is the flow through the turbine, $c_p$ the gas's specific heat and $\Delta T$ how far it cools. So for the same power, the more gas you send through, the less each kilogram has to cool. With that much mass flow, each turbine can make the same power at a lower temperature, which is what a long-lived engine needs.

The same cycle reaches a chamber pressure of about 300 bar, roughly three times a Merlin's. Thrust goes as chamber pressure times throat area, $F = C_F\,p_c\,A_t$, where the [[thrust-coefficient|thrust coefficient]] $C_F$ depends on the nozzle and sits somewhere between about 1.3 and 2. So at three times the pressure, an engine with the same $C_F$ gets the same thrust from a third of the throat area. Each Raptor makes a great deal of thrust from a small throat, and that's how 33 of them fit under a base 9 m across.

There's a catch, and it ties the cycle back to the propellant. A full-flow engine needs a fuel-rich preburner that doesn't deposit soot. With kerosene that's difficult, because fuel-rich kerosene gas is sooty and would foul the turbine. With methane it isn't.

Last, the structure, [[stainless-steel|stainless steel]]. In [materials](lesson:materials) we found that at room temperature it's heavier than aluminum-lithium alloy for the same strength, by a factor of about 1.7. Away from room temperature the comparison shifts: steel gains a lot of strength when it's cryogenically cold, and it's much stronger than aluminum when it's hot. It's also cheap and easy to weld.

On a reusable ship the strength when hot matters most, because a structure that doesn't soften needs less protecting on the way back from orbit. The leeward side can fly with little or no [[heat-shield]], and on the windward side the tiles can be allowed a hotter back face, the side against the steel. Both save heat-shield mass and win back some of what the steel costs.

:::think
Steel is heavier than aluminum-lithium alloy for the same strength at room temperature. Using the sensitivity table, where on Starship does that extra mass cost the most, and where does it hardly matter?

---

On the ship it's expensive: every extra metric ton of structure there is a metric ton of payload gone. On the booster it costs only about 0.08 t of payload per metric ton. Now notice where steel's tolerance of heat pays off. That's mainly on the ship too, where it saves heat-shield mass, so the material earns its keep in exactly the place where its weight costs most. On the booster the weight hardly matters, and the argument that steel is cheap and quick to build with does most of the work.
:::

```problem
id: why-this-package
type: self
level: 2
prompts:
  - |
    In five or six sentences, explain why methane and oxygen, full-flow staged combustion and stainless steel make sense *together* for a fully reusable vehicle, and not just as three separate choices.
  - |
    A designer proposes keeping Starship's steel structure but switching to kerosene and a gas-generator engine like Falcon 9's Merlin. Explain what would be lost, with reference to reuse.
rubric:
  - Methane does not coke (clean turbines and cooling channels for reuse), is denser than hydrogen, beats kerosene in Isp, and can be made on Mars
  - Full flow sends all propellant through the turbines, so they run cooler (long life) and the engine reaches ~300 bar, with high thrust per engine so that 33 fit under 9 m; it needs a fuel-rich preburner that does not soot, which suits methane
  - Steel is strong cold and hot, cheap and weldable; hot strength cuts heat-shield mass on the ship, where dry mass costs payload one for one
  - A gas-generator cycle dumps turbine exhaust (lower Isp, worth ~1.3 t per second on the ship) and kerosene cokes, hurting reuse
solution: |
  Start from what reuse asks of the engines. They have to survive many flights with little work in between, so their turbines should run cool and their passages should stay clean. Methane doesn't coke, so nothing builds up in them. Full-flow staged combustion sends all of the propellant through its two turbines, which lets each one make its power at a modest temperature. The same cycle reaches about 300 bar, which gives high thrust from a compact engine, and that's how 33 fit under the booster. It needs a fuel-rich preburner that doesn't deposit soot, which methane allows and kerosene makes difficult. On top of all that, methane beats kerosene in $I_{sp}$, which on the ship is worth more than a metric ton of payload per second, and it can in principle be made on Mars.

  Stainless steel is the structural half of the same bet: strong when cold, strong when hot and cheap to build with. Its strength when hot cuts the heat-shield mass on the ship, which is exactly where each metric ton of dry mass costs a metric ton of payload.

  Swap in a kerosene gas-generator engine and you give a lot of that back. You lose $I_{sp}$, you dump turbine exhaust overboard, and you bring coking back into an engine that's meant to fly again and again.
```

## Liftoff thrust-to-weight

Thirty-three Raptors at about 2,300 kN each give about 75,000 kN. On the 5,100 t baseline stack, that's a liftoff [[thrust-to-weight-ratio|thrust-to-weight ratio]] of

$$\frac{F}{mg} = \frac{75{,}000\,\text{kN}}{5{,}100\,\text{t} \times 9.807\,\text{m/s}^2} \approx 1.50$$

where a metric ton times a meter per second squared is a kilonewton, so the units cancel.

What does 1.5 buy? At liftoff the vehicle is pushed up by its thrust $F$ and pulled down by its weight $mg$, so [[newtons-second-law|Newton's second law]] gives an upward acceleration

$$a = \frac{F - mg}{m} = \frac{F}{m} - g = \left(\frac{F}{mg} - 1\right)g$$

Only the thrust in excess of the weight accelerates the vehicle. Here's how that comes out for Starship and two rockets we've met before:

| Vehicle | Liftoff thrust (kN) | Liftoff mass (t) | $F/mg$ | Acceleration (m/s²) |
|---|:--:|:--:|:--:|:--:|
| Saturn V | ≈ 33,900 (5 × F-1) | ≈ 2,970 | ≈ 1.16 | ≈ 1.6 |
| Falcon 9 | 7,607 | ≈ 571 with payload | ≈ 1.36 | ≈ 3.5 |
| Starship | ≈ 75,000 | ≈ 5,100 | ≈ 1.5 | ≈ 4.9 |

Saturn V's mass varied from flight to flight, and Starship's figures are approximate and changing, so don't lean on the last digit of any of these.

A vehicle that accelerates faster spends fewer seconds holding itself up against gravity, so its [[gravity-loss]] is lower. Then why didn't Saturn V carry more engines? Because it couldn't afford them: they were heavy, expensive and thrown away on every flight. On Starship the engines sit on the booster, where mass is cheap (about 0.08 t of payload per metric ton, from our table), and they're meant to come back. Having so many of them also gives some tolerance of an engine failure, since losing one of 33 takes away only 3% of the thrust.

The price of all that thrust is paid elsewhere. A vehicle that climbs faster is moving faster through the thick lower air, so it meets a higher [[dynamic-pressure|dynamic pressure]], $q = \tfrac12\rho v^2$, at [Max-Q](lesson:max-q). And 75 MN has to be carried from the engines through a [[thrust-structure]] into the tanks, as in [vehicle loads](lesson:vehicle-loads).

```problem
id: liftoff-tw
level: 1
cases:
  - {vehicle: Starship, n: 33, Fe: 2300, mb: 5000}
  - {vehicle: Saturn V, n: 5, Fe: 6770, mb: 2970}
  - {vehicle: Falcon 9, n: 9, Fe: 845, mb: 570}
params:
  k: {range: [0.96, 1.04], step: 0.01}
derived:
  m: round(mb * k, -1)
  F: n * Fe
  W: m * g0
  tw: F / W
prompt: |
  At liftoff, {{vehicle}} has {{n}} engines of about ${{Fe}}\,\text{kN}$ each and a mass of about ${{m}}\,\text{t}$. What is its liftoff thrust-to-weight ratio?
answer: tw
tolerance: 0.01
solution: |
  Add up the engines for the thrust, ${{n}} \times {{Fe}} = {{F}}\,\text{kN}$, and multiply the mass by $g_0$ for the weight, ${{m}} \times 9.807 \approx {{W:4}}\,\text{kN}$ (metric tons times m/s² give kilonewtons). Then

  $$\frac{F}{mg} = \frac{ {{F}} }{ {{W:4}} } = {{tw:3}}$$

  Only the excess over 1 accelerates the vehicle, so it starts upward at $({{tw:3}} - 1)\,g$.
```

:::recap
- The stage that reaches orbit has a dry-mass sensitivity of exactly $-1$, because payload and dry mass enter every mass ratio only as their sum. Full reuse puts a heat shield, flaps and landing propellant on that stage, as the Shuttle put wings, a heat shield and landing gear on its orbiter.
- The overhead of reuse grows as the surface, more slowly than the propellant, and demand calls for large payloads, so a fully reusable system with a payload fraction near 2% ends up at thousands of metric tons.
- With approximate, changing public figures, the baseline gets about 3.2 km/s of ideal Δv from the booster and 6.3 km/s from the ship, and a payload of order 100 t. The derivative of the [[rocket-equation|rocket equation]] reproduces the sensitivities: booster mass costs only about 0.08 t of payload per metric ton.
- Methane (no coking, reasonable density, can be made on Mars), full-flow staged combustion (cool turbines, about 300 bar) and stainless steel (strong cold and hot, cheap) form one package for reuse.
- Liftoff thrust-to-weight is about 1.5, against about 1.16 for Saturn V and 1.4 for Falcon 9; the engines can be numerous because they ride on the cheap stage and are meant to return.
:::
