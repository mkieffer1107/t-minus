---
id: specific-impulse
title: Specific Impulse and Propellant Choices
summary: What specific impulse is, how it is measured, where its value comes from (the energy in each kilogram of propellant), and what each propellant family gives up for it.
minutes: 105
prereqs:
  - rocket-equation
exercises:
  - rocket-equation
  - thrust
objectives:
  - Convert specific impulse to exhaust velocity and back, and say why it is quoted in seconds
  - Explain how specific impulse is measured on a test stand, for a liquid engine and for a solid motor, and why sea-level and vacuum values differ
  - Estimate the highest specific impulse a propellant could give from the energy it releases per kilogram, and say why real engines fall short of it
  - Choose a propellant family (cold gas, monopropellant, bipropellant, solid, electric) for a given job, weighing $I_{sp}$ against density and storage
  - Explain the trade between thrust and efficiency, and work out what it costs in time
practice:
  - finish-the-thrust-curve
  - tank-volume
  - too-good-a-brochure
  - does-hydrogen-fit
  - lox-meter
  - slow-climb
  - pick-the-propellant
terms:
  - specific-impulse
  - density-impulse
  - vacuum-isp
  - propellant-combination
  - bulk-density
  - test-stand
notes: "Opens on the oddity of the unit and finds v_e as the figure of merit before the seconds. Measurement: load cell and flow meters, solids by weighing and integrating
  the thrust curve, accuracy, what a second is worth (g0 ln 5.8 = 17 m/s), sea level vs vacuum, altitude test
  facilities. Energy ceiling v = sqrt(2q): H2/O2 worked (13.4 MJ/kg, about 520 s), CH4 and RP-1 quoted, cold N2
  as a think; why real engines fall short (hot exhaust, fuel-rich, dissociation) and hot-and-light from
  c_p = gamma/(gamma-1) Ru/M. Families as things: cold gas, monoprop, biprop (cryogenic, storable hypergolic),
  solid, electric. Table (vacuum): cold gas ~70, hydrazine 200-235, solids 265-295 s, kerolox 310-350, methalox
  350-380, hydrolox 420-465, Hall and ion 1500-4000. Density impulse: hydrogen's huge tanks. Uses the Merlin numbers
  from thrust and the F9 second stage from rocket-equation. The last section answers the opening puzzle
  (why first stages burn kerosene)."
---

Look up a rocket engine and near the top of its datasheet there's a number in seconds.

| Engine | Used on | Burns | The number (in vacuum) |
|---|---|---|:--:|
| RL10 | Centaur and Delta IV upper stages | hydrogen and oxygen | about 450 s on Centaur, 465 s on Delta IV |
| RS-25 | Space Shuttle | hydrogen and oxygen | 452 s |
| RD-180 | Atlas V first stage | kerosene and oxygen | 338 s |
| Merlin 1D | Falcon 9 first stage | kerosene and oxygen | 311 s |

It isn't how long the engine runs. On a Shuttle launch the RS-25s burned for about eight and a half minutes, over 500 seconds. So what is it, and why would anyone rate an engine in seconds?

Part of the answer is history. But under the odd unit is the most useful single number you can know about an engine. It says how much the engine gets out of each kilogram of propellant, and more seconds is better. We'll work out why.

That makes the table a little strange. The two hydrogen engines are well ahead of the two kerosene ones, and yet the first stage of the Saturn V burned kerosene, and so do the first stages of the Atlas V and the Falcon 9. If hydrogen makes the more efficient engine, why would anyone build a first stage around kerosene? We'll get to that at the end of the lesson. The answer is in what this number leaves out.

## Impulse per kilogram, measured in seconds

Start with what we'd actually want to know about an engine. Most of a rocket is propellant, and every kilogram of it has to be carried up from the pad, so the question that matters is how much push we get out of each kilogram.

What we found in [where thrust comes from](lesson:thrust), that an engine's thrust is $F = \dot m\,v_e$, is all we need to answer it. The push an engine gives over a burn is the [[total-impulse]], thrust times time, and each kilogram of propellant is worth $v_e$ newton-seconds of it. It doesn't matter whether the engine spends the kilogram in one second at high thrust or over a minute at low thrust. To see why, say the engine burns $\dot m$ kilograms every second. Its thrust is $\dot m\,v_e$. One kilogram, used up at $\dot m$ kilograms a second, is gone after $1\,\text{kg}/\dot m$ seconds (at 4 kg/s, a quarter of a second). So the impulse from that kilogram is

$$\underbrace{\dot m\,v_e}_{\text{thrust}} \times \underbrace{\frac{1\,\text{kg}}{\dot m}}_{\text{how long it lasts}} = v_e \times 1\,\text{kg}$$

and the $\dot m$ has canceled. Burn the kilogram quickly and you get a big push for a short time; burn it slowly and you get a small push for longer. Either way it comes to $v_e$ newton-seconds.

So the number we want is the effective exhaust velocity, $v_e$. It's also the number the [[rocket-equation|rocket equation]] asks for. We derived that equation in [the last lesson](lesson:rocket-equation):

$$\Delta v = v_e \ln\frac{m_0}{m_f}$$

Here $v_e$ multiplies the whole right-hand side, so for a given mass ratio $m_0/m_f$ the velocity a stage gains is in direct proportion to its engine's $v_e$. The Shuttle's main engines had $v_e \approx 4.4\,\text{km/s}$ in vacuum and a Merlin has about $3.0\,\text{km/s}$ (we'll see in a moment how those follow from the seconds in the table). From the same mass ratio, then, the hydrogen engine gets $4.4/3.0 \approx 1.47$ times the $\Delta v$, which is nearly half as much again. In a sensible world we'd quote engines in meters per second and leave it there.

The seconds come from the way propellant used to be measured, which was by weight. American engineers measured it in pounds, and the pound served as a unit of force as well as of mass. So the natural way to rate an engine was by impulse per pound of propellant: pound-force seconds of impulse for each pound of propellant burned. The pounds cancel, and what's left is seconds.

The same thing happens in SI if we divide by the propellant's weight instead of its mass. A kilogram of propellant gives $v_e$ newton-seconds of impulse and weighs $g_0$ newtons, so

$$\frac{\text{impulse}}{\text{weight of propellant}} = \frac{v_e\ \text{N·s}}{g_0\ \text{N}} = \frac{v_e}{g_0}\ \text{s}$$

The newtons cancel just as the pounds did. That's the [[specific-impulse]]:

:::key[Specific impulse]
$$I_{sp} = \frac{F}{\dot m\,g_0} = \frac{v_e}{g_0} \qquad\Longleftrightarrow\qquad v_e = I_{sp}\,g_0$$

$g_0 = 9.80665\,\text{m/s}^2$ is a fixed conversion constant, not the local gravity. $I_{sp}$ is measured in **seconds**.
:::

What's good about seconds is that everybody's are the same. An engineer working in pound-force seconds per pound and one working in newton-seconds per newton of weight both get 311 s for a Merlin in vacuum, while their exhaust velocities, one in ft/s and the other in m/s, differ by a factor of 3.28. In the 1950s and 1960s, when both systems of units were in use on the same programs, a number nobody could convert wrongly was worth having.

The seconds also mean something physical, and one line of algebra finds it.

:::think
Take a tank with a mass $m$ of propellant in it, and run the engine at whatever setting gives a thrust equal to the weight of that propellant, $m g_0$ newtons. Hold it there. How long does the propellant last?

```formula
lhs: t
answer: ve / g0
vars: [m, ve, g0]
symbols: {ve: v_e, g0: g_0}
catch:
  - answer: m * g0 / ve
    say: That's how many kilograms the engine burns each second. How long does the tank last at that rate?
  - answer: g0 / ve
    say: Look at the units. Seconds are what you want, and this is the other way up.
  - answer: m * ve / g0
    say: You're close. If the thrust is the weight of all of it, a bigger tank also empties faster.
```

---

Thrust is $\dot m\,v_e$, so a thrust of $m g_0$ needs a flow $\dot m = m g_0/v_e$. At that rate the tank lasts

$$t = \frac{m}{\dot m} = \frac{v_e}{g_0}$$

and that's the specific impulse. The mass has dropped out, because twice the propellant has twice the weight to hold up. So $I_{sp}$ is how long a load of propellant can push with its own weight at the Earth's surface, 311 s for a Merlin in vacuum. We'll use this reading again for hovering, in [Δv budgets](lesson:delta-v-budgets).
:::

So the Merlin 1D's 311 s is $v_e = 311 \times 9.80665 \approx 3{,}050\,\text{m/s}$, as in the thrust lesson, and the RS-25's 452 s is $4{,}430\,\text{m/s}$. Those are the two exhaust velocities we compared a moment ago. The Merlin Vacuum's 348 s is the $3{,}413\,\text{m/s}$ of the rocket-equation example.

```problem
id: isp-to-ve
level: 1
quick: true
params:
  isp: {range: [220, 460], step: 1}
derived:
  ve: isp * g0
prompts:
  - |
    An engine has a specific impulse of ${{isp}}\,\text{s}$. What is its effective exhaust velocity?
  - |
    A datasheet quotes $I_{sp} = {{isp}}\,\text{s}$. Convert it to an effective exhaust velocity for use in the rocket equation.
  - |
    What exhaust velocity, in m/s, corresponds to a specific impulse of ${{isp}}$ seconds?
answer: ve
unit: m/s
hint: Multiply by standard gravity, $g_0 = 9.80665\,\text{m/s}^2$, whatever planet the engine is on.
solution: |
  $$v_e = I_{sp}\,g_0 = {{isp}} \times 9.80665 = {{ve}}\,\text{m/s}$$

  For a quick mental estimate, multiply by ten and take off 2%.
```

## On the test stand

So far $F$ and $\dot m$ have simply been handed to us. Somebody has to measure them, and each one is awkward in its own way.

The force first. An engine pushing with hundreds of kilonewtons has to push against something, so it's bolted to the thrust frame of a [[test-stand]], and the frame is mounted so that it can move very slightly along the engine's axis and hardly at all in any other direction. Behind the frame, between it and a block of concrete that doesn't move, sits a load cell. That's a solid piece of metal with strain gauges bonded to it: when the engine pushes, the metal squeezes by a tiny amount, and the gauges turn the squeeze into a voltage in proportion to the force. The catch is that the load cell isn't the only thing holding the engine. The propellant lines, the cables and the mounts all take a little of the force too, and none of them reports it. So before a firing the stand is calibrated where it stands: known forces are pushed through the engine mount, the crew records what the load cell reads for each, and afterward a reading during the firing can be turned back into the true thrust.

The flow is harder to get at, because it's inside a pipe. Each of the two feed lines, one for the fuel and one for the oxidizer, has a meter in it, and the usual kind is a turbine flow meter: a small rotor sitting in the stream, which the liquid spins as it goes by, faster the more of it passes. What the rotor's speed tells us is how many liters go by each second, and that isn't quite what we want, because the engine cares about kilograms. So the volume has to be multiplied by the liquid's density, and here the cryogenic propellants make trouble. Liquid oxygen and liquid hydrogen get noticeably denser or thinner as their temperature drifts by a few degrees, so the stand measures the temperature and the pressure right beside each meter and works the density out from those.

Now we have everything. With the engine running steadily at one throttle setting, we read the thrust from the load cell and the two mass flows from the meters, add the two flows to get the total $\dot m$, and divide the thrust by $\dot m\,g_0$. That quotient is the specific impulse, measured.

::figure[What a test stand measures: a load cell behind the thrust frame reads $F$, and a flow meter in each feed line gives part of $\dot m$.]{src="figures/specific-impulse-test-stand.svg" alt="An engine on a test stand: a load cell behind its thrust frame reads thrust, and flow meters in the oxidizer and fuel lines give the mass flow."}

```problem
id: isp-from-test-stand
level: 1
params:
  F: {range: [20, 2400], step: 10}
  mdot: {range: [8, 700], step: 1}
derived:
  isp: 1000 * F / (mdot * g0)
require: isp > 230 && isp < 460
prompts:
  - |
    A test-stand load cell reads ${{F}}\,\text{kN}$ while the flow meters show ${{mdot}}\,\text{kg/s}$ of propellant. What is the engine's specific impulse under these conditions?
  - |
    An engine produces ${{F}}\,\text{kN}$ of thrust from ${{mdot}}\,\text{kg/s}$ of propellant. Find its $I_{sp}$.
answer: isp
unit: s
hint: $I_{sp} = F/(\dot m\,g_0)$. Put the thrust in newtons.
solution: |
  Thrust over the weight of propellant used per second, with the thrust in newtons:

  $$I_{sp} = \frac{F}{\dot m\,g_0} = \frac{ {{F}} \times 1{,}000 }{ {{mdot}} \times 9.80665 } = {{isp:4}}\,\text{s}$$
```

A solid motor won't let us do that, because there's no flow to meter. What we can do instead is go back to the definition and measure it directly. Weigh the whole motor before the firing and again afterward, and the difference is the mass of propellant that burned, $m_p$. Meanwhile the load cell records the thrust all the way through the burn, and adding that up over time, which means integrating the thrust curve, gives the total impulse. Then divide the impulse by the weight of the propellant that produced it:

$$I_{sp} = \frac{\int F\,dt}{m_p\,g_0}$$

That's specific impulse straight from its definition, averaged over the whole burn instead of read at one moment. (Small motors are sold graded by their total impulse, and the motor codes in [solid and hybrid motors](lesson:solid-hybrid) are exactly that.)

```problem
id: isp-solid-motor
level: 1
params:
  isp0: {range: [230, 270], step: 1}
  mp: {range: [40, 2000], step: 10}
  mc: {range: [15, 600], step: 5}
derived:
  It: sig(isp0 * g0 * mp / 1000, 3)
  mb: mc + mp
  isp: 1000 * It / (mp * g0)
require: mc < mp
prompts:
  - |
    A solid motor weighs ${{mb}}\,\text{kg}$ before a static firing and ${{mc}}\,\text{kg}$ afterward. Integrating the load-cell record over the burn gives a total impulse of ${{It}}\,\text{kN·s}$. What is the motor's average specific impulse?
  - |
    On the stand, a solid motor delivers ${{It}}\,\text{kN·s}$ of total impulse, and its mass falls from ${{mb}}\,\text{kg}$ to ${{mc}}\,\text{kg}$. Find its average $I_{sp}$.
answer: isp
unit: s
hints:
  - The propellant burned is the difference between the two masses.
  - $I_{sp}$ is total impulse divided by the weight of propellant burned, $m_p\,g_0$. Put the impulse in N·s.
solution: |
  The propellant burned is $m_p = {{mb}} - {{mc}} = {{mp}}\,\text{kg}$. Then

  $$I_{sp} = \frac{\int F\,dt}{m_p\,g_0} = \frac{ {{It}} \times 1{,}000 }{ {{mp}} \times 9.80665 } = {{isp:4}}\,\text{s}$$

  A stand at sea level measures the sea-level figure; the motor would do somewhat better in vacuum.
```

```problem
id: finish-the-thrust-curve
level: 1
params:
  isp0: {range: [235, 268], step: 1}
  mp: {range: [300, 3000], step: 50}
  t1: {range: [1, 3], step: 0.5}
  hold: {range: [25, 50], step: 1}
  tail: {range: [4, 10], step: 1}
  k: {range: [0.7, 0.95], step: 0.05}
derived:
  t2: t1 + hold
  t3: t2 + tail
  shape: 0.5 * t1 + 0.5 * (1 + k) * hold + 0.5 * k * tail
  F1: sig(isp0 * g0 * mp / 1000 / shape, 3)
  F2: sig(k * F1, 3)
  a1: 0.5 * F1 * t1
  a2: 0.5 * (F1 + F2) * hold
  a3: 0.5 * F2 * tail
  It: a1 + a2 + a3
  mb: round(1.13 * mp)
  ma: mb - mp
  isp: 1000 * It / (mp * g0)
prompt: |
  This one is half done, and you finish it.

  A solid motor has been fired on a stand. Its thrust climbed steadily from nothing to ${{F1}}\,\text{kN}$ in the first ${{t1}}\,\text{s}$, sagged slowly to ${{F2}}\,\text{kN}$ by ${{t2}}\,\text{s}$, and then died away to nothing at ${{t3}}\,\text{s}$. The motor weighed ${{mb}}\,\text{kg}$ before and ${{ma}}\,\text{kg}$ after. What was its average specific impulse?

  **First,** the impulse is the area under the thrust curve, and we can cut the curve into three pieces with straight tops. The climb is a triangle:

  $$\tfrac12 \times {{F1}} \times {{t1}} \approx {{a1}}\,\text{kN·s}$$

  **Second,** the long middle is ${{hold}}\,\text{s}$ at the average of the two thrusts:

  $$\tfrac12 \times ({{F1}} + {{F2}}) \times {{hold}} \approx {{a2}}\,\text{kN·s}$$

  **Third,** add the last piece, and turn the total into a specific impulse.
answer: isp
unit: s
hints:
  - The last piece is a triangle too. How long does the thrust take to die away?
  - What produced that impulse? You have the motor's mass before and after.
solution: |
  The thrust dies away over ${{tail}}\,\text{s}$, so the last triangle is $\tfrac12 \times {{F2}} \times {{tail}} \approx {{a3}}\,\text{kN·s}$, and the three pieces add up to about ${{It}}\,\text{kN·s}$.

  What produced it is the propellant that's gone, ${{mb}} - {{ma}} = {{mp}}\,\text{kg}$. Divide the impulse, in newton-seconds, by the weight of that:

  $$I_{sp} = \frac{ {{It}} \times 1{,}000 }{ {{mp}} \times 9.80665 } \approx {{isp:3}}\,\text{s}$$

  That's where a solid of the usual kind should be at sea level. A real curve has no straight pieces, and the stand's computer adds up thousands of thin strips instead of three fat ones.
```

How good are these numbers? A good stand knows the thrust to a few tenths of a percent, and the flow to about the same. Since $I_{sp}$ is one divided by the other, the two errors can add, so 0.3% on each could become 0.6% on $I_{sp}$, and for a 311 s engine that's about two seconds.

Is a second worth caring about? Write the rocket equation as $\Delta v = I_{sp}\,g_0 \ln(m_0/m_f)$ and change only $I_{sp}$:

$$\delta(\Delta v) = \delta I_{sp}\;g_0 \ln\frac{m_0}{m_f}$$

On a kerosene upper stage with a mass ratio of 5.8 (we'll size one later in this lesson), one second gives $9.81 \times \ln 5.8 = 9.81 \times 1.76 \approx 17\,\text{m/s}$, about 0.3% of its 6 km/s.

```problem
id: isp-second-worth
level: 2
params:
  R: {range: [2, 12], step: 0.1}
  k: {int: [2, 12]}
derived:
  lnR: ln(R)
  ddv: k * g0 * lnR
prompts:
  - |
    An engine team finds ${{k}}$ more seconds of $I_{sp}$. The engine powers a stage with a mass ratio of ${{R}}$. With the stage's masses unchanged, how much more $\Delta v$ does it now give?
  - |
    A stage has a mass ratio $m_0/m_f = {{R}}$. How much $\Delta v$ is gained if its engine's specific impulse rises by ${{k}}\,\text{s}$ and nothing else changes?
answer: ddv
unit: m/s
hint: $\Delta v = I_{sp}\,g_0 \ln(m_0/m_f)$, and only $I_{sp}$ changes.
solution: |
  Only $I_{sp}$ changes, so the change in $\Delta v$ is

  $$\delta(\Delta v) = \delta I_{sp}\,g_0 \ln\frac{m_0}{m_f} = {{k}} \times 9.80665 \times \ln({{R}}) = {{ddv:3}}\,\text{m/s}$$

  Each second is worth $g_0 \ln(m_0/m_f)$: about 17 m/s on a stage with a mass ratio of 5.8, and more on a stage with a bigger one.
```

## Sea level and vacuum

A stand at sea level has air all around the engine, and the air presses on it. In [the thrust lesson](lesson:thrust) we found what that does to the thrust:

$$F = \dot m\,v_\text{exit} + (p_e - p_a)\,A_e$$

where $v_\text{exit}$ and $p_e$ are the speed and pressure of the gas at the nozzle exit, $p_a$ is the pressure of the surrounding air and $A_e$ is the area of the exit. Only $p_a$ knows about the air. Take the air away and $p_a$ goes to zero, so firing in air costs exactly $p_a A_e$ of thrust compared with firing in vacuum, while the mass flow doesn't change at all.

:::think
Say the engine's specific impulse in vacuum is $I_{sp,\text{vac}}$. What does a stand measure when the air around it has a pressure $p_a$?

```formula
lhs: I_{sp}
answer: Iv - pa * Ae / (mdot * g0)
vars: [Iv, pa, Ae, mdot, g0]
symbols: {Iv: 'I_{sp,\text{vac}}', pa: p_a, Ae: A_e, mdot: \dot m, g0: g_0}
catch:
  - answer: Iv + pa * Ae / (mdot * g0)
    say: That gives the engine more in thick air than in vacuum. Which way does the air push?
  - answer: Iv - pa * Ae / mdot
    say: You've taken a speed away from a time. What do you divide a thrust by to get seconds?
  - answer: Iv - pa * Ae
    say: That takes newtons away from seconds. Turn the lost thrust into a lost specific impulse first.
```

---

A specific impulse is a thrust divided by $\dot m\,g_0$, so do that to the lost thrust as well:

$$I_{sp}(p_a) = \frac{F_\text{vac} - p_a A_e}{\dot m\,g_0} = I_{sp,\text{vac}} - \frac{p_a A_e}{\dot m\,g_0}$$
:::

So every engine has two specific impulses, and a stand at sea level measures the lower one. That's awkward, because the one we usually want is the [[vacuum-isp]], the figure that belongs in the rocket equation for any stage that spends most of its burn above the thick part of the atmosphere. How do you measure an engine in vacuum without going to space?

The cheap answer is to calculate it. Measure at sea level, then add $p_a A_e$ back on, since we know the air pressure and the exit area. That works as long as the exhaust fills the nozzle right out to its lip. A nozzle built for vacuum, with a very wide exit, can't manage that in thick air: the flow comes away from the wall partway down, the pressures inside are no longer what the thrust equation assumes, and the correction goes wrong ([nozzle performance](lesson:nozzle-performance) explains why). For those engines the expensive answer is the only one, which is an altitude test facility. The engine fires into a sealed chamber, and the exhaust is pumped away fast enough to hold a near-vacuum around the nozzle while it runs. The Arnold Engineering Development Complex in Tennessee and DLR's site at Lampoldshausen in Germany are two places that test upper-stage engines this way.

Once the engine is flying there's no load cell at all, because there's nothing fixed for it to push against. Flight teams reconstruct the thrust afterward from how the vehicle accelerated.

For a first-stage engine the two figures are about 10% apart. The Merlin 1D is 282 s at sea level and 311 s in vacuum, and the RD-180 of the Atlas V is 311 s and 338 s. A first stage slides from one figure toward the other as it climbs, so in $\Delta v = I_{sp}\,g_0 \ln(m_0/m_f)$ we have to use something in between, nearer the vacuum figure if the stage leaves the dense air within the first minute or so.

:::warning[Read the label]
Datasheets mix the two figures freely, and setting one engine's vacuum figure against another's sea-level figure can flatter it by 10 to 20%. Upper-stage engines often have no sea-level figure at all, because their large nozzles can't run properly there ([nozzle performance](lesson:nozzle-performance)).
:::

```problem
id: sea-level-isp
level: 2
params:
  ispv: {range: [300, 360], step: 1}
  Ae: {range: [0.4, 1.2], step: 0.05}
  mdot: {range: [200, 600], step: 10}
derived:
  loss: 101325 * Ae / (mdot * g0)
  isl: ispv - loss
require: loss > 5 && loss < 60
prompt: |
  An engine has a vacuum specific impulse of ${{ispv}}\,\text{s}$, a nozzle exit area of ${{Ae}}\,\text{m}^2$ and a mass flow of ${{mdot}}\,\text{kg/s}$. What is its specific impulse at sea level ($p_a = 101{,}325\,\text{Pa}$)?
answer: isl
unit: s
hints:
  - The atmosphere removes a thrust $p_a A_e$ and leaves $\dot m$ unchanged.
  - Divide that lost thrust by $\dot m\,g_0$ to express it in seconds.
solution: |
  The air takes $p_a A_e$ off the thrust and leaves $\dot m$ alone, so in seconds it costs

  $$\Delta I_{sp} = \frac{p_a A_e}{\dot m\,g_0} = \frac{101{,}325 \times {{Ae}} }{ {{mdot}} \times 9.80665} = {{loss:3}}\,\text{s}$$

  $$I_{sp,\text{SL}} = {{ispv}} - {{loss:3}} = {{isl:4}}\,\text{s}$$

  Notice what makes the loss big: a large exit area on an engine with a small mass flow.
```

```problem
id: lox-meter
level: 3
cases:
  - {T: 80, rho: 1191, dir: "denser than the report assumed, so more kilograms went through the engine than it says"}
  - {T: 85, rho: 1167, dir: "denser than the report assumed, so more kilograms went through the engine than it says"}
  - {T: 95, rho: 1117, dir: "thinner than the report assumed, so fewer kilograms went through the engine than it says"}
params:
  D: {range: [0.88, 1], step: 0.02}
  V: {range: [170, 210], step: 5}
  mf: {range: [78, 96], step: 2}
  spec: {range: [306, 314], step: 1}
  m: {range: [-7, 7], step: 0.5}
derived:
  A: pi * D^2 / 4
  air: 101.3 * A
  mox: V * rho / 1000
  md: mox + mf
  F: round((spec + m) * g0 * md / 1000 - air)
  rep: 1000 * F / ((V * 1.142 + mf) * g0)
  Fv: F + air
  isp: 1000 * Fv / (md * g0)
  margin: isp - spec
require: abs(margin) > 2
prompt: |
  A kerosene engine has been fired on a stand at sea level ($101.3\,\text{kPa}$). The buyer's contract says "at least ${{spec}}\,\text{s}$ in vacuum". The test report says "${{rep:3}}\,\text{s}$. Fails." Here are the readings it was made from.

  | Reading | Value |
  |:--|:--:|
  | Thrust | ${{F}}\,\text{kN}$ |
  | Kerosene flow | ${{mf}}\,\text{kg/s}$ |
  | Liquid oxygen through its turbine meter | ${{V}}\,\text{liters/s}$ |
  | Temperature of the oxygen at the meter | ${{T}}\,\text{K}$ |
  | Nozzle exit, flowing full | ${{D}}\,\text{m}$ across |

  To turn the liters into kilograms the report used $1{,}142\,\text{kg/m}^3$. A table gives liquid oxygen as 1,191 at $80\,\text{K}$, 1,167 at $85\,\text{K}$, 1,142 at $90\,\text{K}$ and 1,117 at $95\,\text{K}$.

  By how many seconds does the engine really beat the contract? Make it negative if it misses.
answer: margin
unit: s
abs: 1.1
hints:
  - There are two things wrong with setting the report's number beside the contract's. One is in how it was worked out, and the other is in what it's being compared with.
  - Which density belongs to the oxygen that went through the meter? That changes the flow.
  - What would the same engine push with if there were no air around it?
solution: |
  Two numbers go into a specific impulse, and each needs putting right before we compare it with the contract.

  The flow first. The meter counts liters, and at ${{T}}\,\text{K}$ a liter of oxygen is {{dir}}. The oxygen flow was ${{V}} \times {{rho}}/1{,}000 = {{mox}}\,\text{kg/s}$, and with the kerosene that's ${{md}}\,\text{kg/s}$.

  Then the thrust. The contract speaks of vacuum, and the stand had air around it. [The thrust lesson](lesson:thrust) says the air took off $p_a A_e = 101.3 \times {{A}} \approx {{air:3}}\,\text{kN}$, so in vacuum the engine would give about ${{Fv}}\,\text{kN}$.

  $$I_{sp,\text{vac}} = \frac{ {{Fv}} \times 1{,}000 }{ {{md}} \times 9.80665 } \approx {{isp}}\,\text{s}$$

  Against ${{spec}}\,\text{s}$ that's a margin of about ${{margin:.1f}}\,\text{s}$. The report's ${{rep:3}}\,\text{s}$ was a sea-level figure with the wrong density in it, and it couldn't have settled the question either way.
```

## The energy in a kilogram

Why 311 s for a Merlin and 452 for an RS-25? Why not 1,000?

A chemical rocket turns chemical energy into kinetic energy of its exhaust. Say burning releases $q$ joules for every kilogram of propellant, fuel and oxidizer together, since the rocket carries both. At best, every joule ends up as kinetic energy of that same kilogram on its way out.

:::think
What's the highest specific impulse that allows?

```formula
lhs: I_{sp}
answer: sqrt(2 * q) / g0
vars: [q, g0]
symbols: {g0: g_0}
catch:
  - answer: sqrt(2 * q)
    say: That's the speed of the exhaust. What turns it into seconds?
  - answer: sqrt(q) / g0
    say: Check the kinetic energy of one kilogram. There's a half in it.
```

---

One kilogram moving at $v$ has a kinetic energy of $\tfrac12 v^2$, and at best that's all of $q$:

$$\tfrac12 v^2 = q \qquad\Longrightarrow\qquad v = \sqrt{2q}, \qquad I_{sp} = \frac{\sqrt{2q}}{g_0}$$
:::

No nozzle can beat that, since there's nowhere else for energy to come from. To compute the ceiling we need $q$, which is chemistry.

:::think
Hydrogen burns with oxygen as

$$\text{H}_2 + \tfrac12\text{O}_2 \to \text{H}_2\text{O}$$

and making one mole of water vapor this way releases 242 kJ. A mole of water is 18 g. What's the ceiling on a hydrogen-oxygen engine's $I_{sp}$? Real ones reach about 450 s; guess before you calculate.

---

The 18 g of water came from 18 g of propellant, 2 g of hydrogen and 16 g of oxygen, so

$$q = \frac{242{,}000\,\text{J}}{0.018\,\text{kg}} \approx 13.4\times10^6\,\text{J/kg} = 13.4\,\text{MJ/kg}$$

$$v = \sqrt{2 \times 13.4\times10^6\,\text{J/kg}} \approx 5{,}180\,\text{m/s}, \qquad I_{sp} = \frac{5{,}180}{9.81} \approx 528\,\text{s}$$

I've cheated a little. The 242 kJ is for gases at room temperature, and an engine starts from liquids at about 20 K and 90 K that first have to be boiled and warmed. That costs about 6% of the energy and brings the ceiling to roughly 510 s. Call it 510 to 520 s, which is as accurate as an argument this simple gets.
:::

So hydrogen and oxygen can never give more than about 520 s, however good the engine. The best real ones, the RL10 and the RS-25, reach 450 to 465 s. How much of the energy is that? Energy goes as speed squared, so the share of it that reaches the jet is $(455/520)^2 \approx 0.77$, roughly three quarters.

The hydrocarbons take more bookkeeping, because kerosene isn't a single molecule and both fuels make carbon dioxide as well as water, so I'll just quote the results. Methane with oxygen releases about 10 MJ/kg, which gives a ceiling of about 455 s, and real methane engines reach 350 to 380 s. Kerosene with oxygen releases a little under 10 MJ/kg, for a ceiling of about 450 s, and real kerosene engines reach 310 to 350 s. Square those ratios as we did for hydrogen, and the kerosene engines turn out to get only about half of their energy into the jet.

::figure[The energy ceiling, $\sqrt{2q}/g_0$ (outlines), against what real engines reach in vacuum (filled; the stronger band is the spread between engines).]{src="figures/specific-impulse-energy-ceiling.svg" alt="Energy ceiling against real vacuum specific impulse: cold nitrogen 80 against 70 s, kerosene 450 against 310 to 350, methane 455 against 350 to 380, hydrogen 520 against 420 to 465."}

:::think
A check on the idea: a [[cold-gas-thruster]] has no chemistry at all, only nitrogen at room temperature, a valve and a small nozzle. Where does its exhaust get its energy, and what's the ceiling on its $I_{sp}$? Nitrogen's specific heat at constant pressure is about $1{,}040\,\text{J/(kg·K)}$.

---

With no reaction, the only energy on hand is the heat the gas already holds, $c_pT$ per kilogram (the tank pressure is what lets a nozzle get at it). At 293 K,

$$c_pT \approx 1{,}040 \times 293 \approx 305{,}000\,\text{J/kg} = 0.305\,\text{MJ/kg}$$

less than a fortieth of hydrogen-oxygen. So $v \le \sqrt{2 \times 0.305\times10^6} \approx 780\,\text{m/s}$, and $I_{sp} \le 780/9.81 \approx 80\,\text{s}$. Real nitrogen thrusters give about 70 s.
:::

```problem
id: energy-ceiling
level: 2
params:
  q: {range: [1, 14], step: 0.1}
derived:
  v: sqrt(2 * q * 1000000)
  isp: v / g0
prompts:
  - |
    A propellant combination releases ${{q}}\,\text{MJ}$ of energy per kilogram of propellant (fuel and oxidizer together). If every joule became kinetic energy of the exhaust, what specific impulse would an engine burning it reach?
  - |
    What is the energy ceiling on the specific impulse of a propellant that releases ${{q}}\,\text{MJ/kg}$?
answer: isp
unit: s
hints:
  - Set the kinetic energy of one kilogram of exhaust, $\tfrac12 v^2$, equal to the energy released per kilogram.
  - Then divide $v$ by $g_0$.
solution: |
  All of the energy becomes kinetic energy, $\tfrac12 v^2 = q$, so

  $$v = \sqrt{2q} = \sqrt{2 \times {{q}} \times 10^6} = {{v:4}}\,\text{m/s}, \qquad I_{sp} = \frac{v}{g_0} \approx {{isp:3}}\,\text{s}$$

  That's a ceiling. Real chemical engines get between about half and three quarters of the energy into the jet, which is 70 to 87% of this figure.
```

```problem
id: too-good-a-brochure
level: 2
cases:
  - {lo: 0.42, hi: 0.66, verdict: "That's about what chemical engines manage, so nothing in the brochure is unreasonable. I'd still ask for the test record."}
  - {lo: 0.84, hi: 0.94, verdict: "That breaks no law, but it's better than the best hydrogen engines ever built, which get about three quarters of their energy into the jet. From a small thruster I wouldn't believe it until I'd seen it weighed on a stand."}
  - {lo: 1.12, hi: 1.5, verdict: "That's more energy than the propellant has. One of the three numbers is wrong, whatever else is true, and I'd ask which."}
params:
  u: {range: [0, 1], step: 0.1}
  q: {range: [2, 5], step: 0.1}
  F: {range: [5, 50], step: 1}
derived:
  sh: lo + (hi - lo) * u
  mg: sig(1000 * F / sqrt(2 * q * 1000000 * sh), 3)
  v: 1000 * F / mg
  ek: v^2 / 2000000
  isp: v / g0
  pct: 100 * ek / q
prompt: |
  A company wants to sell you a new propellant for small satellite thrusters. Its brochure gives three numbers. In vacuum their thruster pushes with ${{F}}\,\text{N}$, it uses ${{mg}}\,\text{grams}$ of propellant a second while it does so, and each kilogram of the propellant releases ${{q}}\,\text{MJ}$ when it reacts. Nothing else puts energy in.

  Before you order one, check whether the three numbers can all be true. What percentage of the propellant's energy would have to end up as motion of the exhaust?
answer: pct
unit: "%"
tolerance: 0.03
hints:
  - The thrust and the flow tell you how fast the exhaust must be leaving.
  - How much kinetic energy does a kilogram have at that speed? Set it beside what the kilogram released.
solution: |
  Thrust and flow give the exhaust velocity, whatever is going on inside: $v_e = F/\dot m = {{F}} \times 1{,}000/{{mg}} \approx {{v}}\,\text{m/s}$, or about ${{isp:3}}\,\text{s}$.

  A kilogram moving at that speed carries

  $$\tfrac12 v_e^2 = \tfrac12 \times {{v}}^2 \approx {{ek}} \times 10^6\,\text{J}$$

  and it had ${{q}}\,\text{MJ}$ to begin with. So the brochure is claiming ${{ek}}/{{q}} \approx {{pct:3}}\,\%$ of the energy for the jet. {{verdict}}
```

## Where the rest of the energy goes

The ceiling accounts for hydrogen's lead: a kilogram of hydrogen and oxygen holds about a third more energy than a kilogram of methane or kerosene with oxygen. But it says the hydrocarbons could get close to 450 s, and the best kerosene engines manage about 350. Where does the missing energy go?

Most of it leaves as heat. In the chamber the energy from the reaction is in the random motion of very hot molecules. The nozzle's job is to turn that into motion in one direction, and it does it by letting the gas expand: as the gas expands it cools, and the heat it gives up becomes speed along the axis. To get all the heat out you'd have to expand the gas to zero pressure and absolute zero, and that would take a nozzle of infinite size. A real nozzle has to stop somewhere, and the gas leaving it is still hot. The RS-25's exhaust left the nozzle at over a thousand kelvin, carrying heat that never became speed. How big a nozzle is worth building is a question for [nozzle performance](lesson:nozzle-performance).

Some of the energy is never released at all, and the designers arrange that on purpose, by feeding the chamber more fuel than the oxygen can burn. A hydrogen engine typically takes in about six kilograms of oxygen for every kilogram of hydrogen. Burning that kilogram of hydrogen completely would need eight, so about a quarter of the hydrogen passes through the chamber without finding any oxygen and leaves the nozzle unburned, taking with it the energy it could have released. That looks like plain waste, so why do it? Because hydrogen is the lightest gas there is, at 2 g/mol, and mixing the leftover hydrogen into the exhaust brings down the average weight of the exhaust molecules. We're about to see that a lighter exhaust comes out faster, and the gain is worth more than the energy given up. [Combustion](lesson:combustion) works out where the best balance lies.

And some energy goes into pulling molecules apart. At a few thousand kelvin the collisions in the chamber are violent enough to knock some water molecules back into fragments such as hydrogen and OH, and some carbon dioxide into carbon monoxide and oxygen. This is called dissociation. Breaking a bond takes back the energy the reaction released when it made that bond. Some of it returns as the fragments recombine in the cooling nozzle, but not all, because the gas races through too quickly for them all to find partners.

## Hot and light

Dissociation does something else, which matters more for us: it puts a lid on the temperature. Burn a propellant that releases more energy and, above roughly 3,500 K, most of the extra goes into breaking molecules apart instead of making the gas hotter. So the flames of engines that burn a fuel with oxygen all come out at about the same temperature, give or take a few hundred kelvin, whatever the fuel. "Hot" is nearly fixed. What's left to differ between propellants is how heavy the exhaust molecules are.

To see why that matters, look at how much heat a kilogram of hot gas holds. It's about $c_pT$, and for an ideal gas the specific heat per kilogram is

$$c_p = \frac{\gamma}{\gamma - 1}\,\frac{R_u}{\mathcal{M}}$$

where $R_u$ is the universal gas constant, $\mathcal{M}$ the molar mass (it was $M$ in the thermodynamics lessons, but in this part $M$ will be the Mach number), and $\gamma$ a number a little above 1 that depends on how complicated the molecules are (1.4 for nitrogen at room temperature, about 1.2 for hot rocket exhaust). Check it on nitrogen: $3.5 \times 8.314/0.028 \approx 1{,}040\,\text{J/(kg·K)}$, the value we used for the cold-gas thruster. The $1/\mathcal{M}$ is counting. A kilogram of light molecules is more molecules than a kilogram of heavy ones, and each molecule carries its share of the heat. If the nozzle turns a similar fraction of that heat into speed, then $\tfrac12 v_e^2 \propto c_p T_c$, and

$$v_e \propto \sqrt{\frac{T_c}{\mathcal{M}}}$$

with $T_c$ the combustion temperature. That's the rule you'll see quoted everywhere: hot and light. Kinetic theory gives the same scaling from the molecules' side, since their typical speed in the chamber is $\sqrt{3R_uT/\mathcal{M}}$ and the nozzle lines that motion up into a jet of the same order. I've glossed over $\gamma$, which also sets what share of the heat a nozzle of a given size recovers; the nozzle lessons do that properly.

Let's try the rule on hydrogen against kerosene. The exhaust of a hydrogen engine run rich, mostly water with some hydrogen, averages about 14 g/mol. A kerosene engine's, a mix of water, carbon dioxide and carbon monoxide, averages about 23. The temperatures are about equal, so the rule predicts

$$\frac{v_{e,\text{hydrogen}}}{v_{e,\text{kerosene}}} \approx \sqrt{\frac{23}{14}} = \sqrt{1.64} \approx 1.28$$

Real hydrogen engines get about 450 s and real kerosene engines about 345 s, a ratio of 1.30. For a rule that ignores $\gamma$ and a good deal else, that's close.

What about methane against kerosene? Like for like, methane is only a few percent better. It releases slightly more energy per kilogram, and with four hydrogen atoms for every carbon, against about two in kerosene, its exhaust carries more water (18 g/mol) and less carbon dioxide (44 g/mol), so it's a little lighter. The rest of the gap you'll see between today's methane engines and kerosene ones comes from the engines themselves, which run at higher chamber pressures with larger nozzles, and not from the propellant.

## Propellant families

The [[propellant-combination]] sets most of an engine's specific impulse, and engines come in a handful of families according to what they burn and how. The simplest is the one we've just met. A cold-gas thruster is a tank of compressed nitrogen, a valve and a small nozzle, and it gives about 70 s. That's poor, but nothing burns, nothing is toxic and each puff is the same as the last, so cold gas is used for small attitude thrusters, where a clean, precise push matters more than efficiency.

One step up is a [[monopropellant]]: a single liquid that comes apart, releasing heat, when it touches a catalyst. The usual one is hydrazine, $\text{N}_2\text{H}_4$. Fed over a bed of iridium-coated granules, it breaks down into hot nitrogen, hydrogen and ammonia, and gives about 200 to 235 s in vacuum. That's less than a fuel burning with oxygen, because a kilogram of hydrazine holds less energy. What you get for it is simplicity: one tank, nothing to mix and nothing to ignite. That's why hydrazine feeds the small thrusters of so many satellites and deep-space probes, and why the eight engines that lowered the Curiosity rover to Mars burned it. Concentrated hydrogen peroxide over a silver catalyst is the other classic monopropellant. It gives less, and it still drives the turbopumps of the Soyuz launcher.

Most engines are bipropellant: they keep a fuel and an oxidizer in separate tanks and bring them together in the chamber. Launch vehicles mostly burn the cryogenic kind, liquid oxygen with kerosene, methane or hydrogen. Liquid oxygen has to be kept at about 90 K and boils away if you leave it, which is fine for a rocket filled in the hours before launch and no good for a spacecraft that has to fire its engine years later.

For that there's the storable kind: nitrogen tetroxide with a fuel from the hydrazine family, such as monomethylhydrazine. Both stay liquid at room temperature for years, and the pair is [[hypergolic-propellant|hypergolic]], which means the two ignite the moment they touch, with no igniter to fail. They're also toxic and corrosive, and they give about 310 to 330 s in vacuum. The Apollo lunar module's ascent engine used such a pair (it had to light, since there was no other way off the Moon), and so have the Proton launcher, the Space Shuttle's orbital maneuvering engines and most spacecraft with a main engine.

A solid motor goes the other way and mixes fuel and oxidizer in advance, casting them into the case as a rubbery solid. The Space Shuttle's boosters were about 70% ammonium perchlorate, which is the oxidizer, 16% aluminum powder as the fuel, and a polymer binder that holds the mixture together and burns as well. They gave 242 s at sea level and 268 s in vacuum. Part of the shortfall is that there's less energy in each kilogram than in the liquids. Part is the aluminum: it burns to aluminum oxide, which leaves the nozzle as tiny particles instead of gas and weighs the exhaust down. What a solid gives in return is a lot of thrust from a dense, compact charge that needs no pumps. [Solid and hybrid motors](lesson:solid-hybrid) has the details.

Electric thrusters are different in kind. Their energy doesn't come from the propellant at all but from solar panels, and the propellant is only mass to be thrown. So the ceiling we worked out doesn't apply, and they reach 1,500 to 4,000 s. The price is thrust, and we'll see why at the end of the lesson.

| Family | $I_{sp}$ sea level (s) | $I_{sp}$ vacuum (s) | [Bulk density](term:bulk-density) (kg/m³) | Examples |
|---|:--:|:--:|:--:|---|
| Cold gas (nitrogen) | n/a | ≈ 70 | low (compressed gas) | attitude thrusters |
| Monopropellant (hydrazine) | n/a | 200–235 | ≈ 1,000 | satellites, Curiosity's descent stage |
| Solid (aluminized composite) | 240–270 | 265–295 | ≈ 1,800 | Shuttle SRB (242 / 268) |
| Storable hypergolic | ≈ 290 | 310–330 | ≈ 1,160 | upper stages, spacecraft |
| Kerosene / oxygen ("kerolox") | 260–310 | 310–350 | ≈ 1,020 | Merlin (282 / 311), RD-180 (311 / 338) |
| Methane / oxygen ("methalox") | ≈ 330 | 350–380 | ≈ 830 | Raptor (≈ 327 / 350) |
| Hydrogen / oxygen ("hydrolox") | 310–370 | 420–465 | ≈ 360 | RS-25 (366 / 452), RL10 (≈ 450–465) |
| Electric (ion, Hall) | n/a | 1,500–4,000 | n/a | spacecraft only |

All of these figures are approximate, and the vacuum ones depend a lot on nozzle size. The column to watch is the density.

```problem
id: pick-the-propellant
type: self
level: 2
prompt: |
  A probe will coast for seven months and then fire its engine once, for $1{,}000\,\text{m/s}$, to drop into orbit around Mars. If the engine doesn't light, the probe sails past and the mission is over. After the burn it will have a mass of $1{,}200\,\text{kg}$.

  A colleague proposes liquid hydrogen and oxygen. "It's the best there is, 450 seconds, and every kilogram counts."

  Write the reply you'd send. Say what you'd burn instead, how many more kilograms of propellant your choice costs, and why you'd pay it.
rubric:
  - Chooses a storable propellant, most likely a hypergolic pair at about 320 s (hydrazine at about 230 s is defensible if its larger bill is given)
  - Gives the price, roughly 150 kg more for the hypergolic pair (about 450 kg against 305)
  - Says why cryogenic propellants don't suit the job, because hydrogen at 20 K and oxygen at 90 K boil away over seven months
  - (Bonus) Mentions that hypergolics light on contact, or that the hydrogen would need a much larger tank
solution: |
  I'd burn a storable pair, nitrogen tetroxide with a fuel from the hydrazine family. It gives about 320 s in vacuum, so the exhaust leaves at about $3{,}140\,\text{m/s}$, and the burn needs

  $$1{,}200 \times \left(e^{1{,}000/3{,}140} - 1\right) \approx 450\,\text{kg}$$

  Hydrogen and oxygen at 450 s would need about $305\,\text{kg}$. So you're right that it costs us, and the price is around $145\,\text{kg}$.

  What we'd get for it is propellant that's still there when we arrive. Hydrogen has to be kept at 20 K and oxygen at 90 K, and seven months of sunlight will boil them away unless we carry insulation and a refrigerator, which would eat much of the $145\,\text{kg}$ anyway. The storable pair sits at room temperature for years. It also lights the moment the two liquids touch, with no igniter to fail, and we only get one try.
```

## The volume of propellant

The density column of that table is the [[bulk-density|bulk density]]: the mass of propellant that fits in a cubic meter of tank, counting both tanks together, with fuel and oxidizer in the proportions the engine burns them. Kerosene with oxygen comes out at about the density of water, and methane with oxygen about a sixth less. Hydrogen is the exception, and a big one. Liquid hydrogen weighs only about $71\,\text{kg/m}^3$, a fourteenth as much as water. A hydrolox stage carrying the same mass of propellant as a kerolox stage needs nearly three times the tank volume, and almost everything about a stage grows with its tank volume: the mass of the tank walls, the area of insulation needed to keep the hydrogen at 20 K, and the size of the vehicle, with the drag that comes with it.

::figure[The same 100 t of propellant in tanks of the same diameter, drawn to scale (oxygen and fuel at each engine's mixture ratio). Oxygen takes about the same room in every case; the hydrogen tank alone is longer than the whole kerolox stack.]{src="figures/specific-impulse-tank-volumes.svg" alt="Tanks for 100 metric tons of propellant, drawn to scale with the same 3 meter diameter. A solid motor case is about 8 meters long; kerolox tanks about 14 meters; methalox about 17 meters; hydrolox about 39 meters, most of it the liquid hydrogen tank."}

The drawing shows where the volume goes. In every liquid stack the oxygen tank is about the same size, because oxygen is most of the mass in each. The difference is all in the fuel. Only a seventh of the hydrolox mass is hydrogen, and yet at $71\,\text{kg/m}^3$ that seventh fills more than twice the volume of the oxygen.

:::example[Hydrogen or kerosene for an upper stage?]
An upper stage must give $\Delta v = 6.0\,\text{km/s}$ to a burnout mass (dry stage plus payload) of $20\,\text{t}$. Compare a kerolox engine with $I_{sp} = 348\,\text{s}$ and bulk density $1{,}020\,\text{kg/m}^3$ with a hydrolox engine with $I_{sp} = 450\,\text{s}$ and $360\,\text{kg/m}^3$. How much propellant does each need, and how much tank volume?

---

I'd expect hydrogen to need noticeably less propellant mass, since its exhaust velocity is about 30% higher, and a lot more volume, since its density is about a third. We know what has to be left at the end and how much speed it must gain, so the job is to find how much heavier the stage has to be at the start. For each engine, turn $I_{sp}$ into $v_e$, get the mass ratio from the rocket equation turned around, $m_0/m_f = e^{\Delta v/v_e}$, and subtract the 20 t that has to be left at the end.

**Kerolox.** $v_e = 348 \times 9.807 = 3{,}413\,\text{m/s}$, so

$$\frac{m_0}{m_f} = e^{6{,}000/3{,}413} = e^{1.758} = 5.80, \qquad m_p = 20 \times (5.80 - 1) = 96\,\text{t}$$

The volume is $96{,}000 / 1{,}020 \approx 94\,\text{m}^3$.

**Hydrolox.** $v_e = 450 \times 9.807 = 4{,}413\,\text{m/s}$, so

$$\frac{m_0}{m_f} = e^{6{,}000/4{,}413} = e^{1.360} \approx 3.90, \qquad m_p = 20 \times (3.90 - 1) = 58\,\text{t}$$

The volume is $58{,}000/360 \approx 160\,\text{m}^3$.

Both guesses hold: hydrogen needs 40% less propellant *mass* and 70% more *volume*. Whether that's a win depends on what the bigger, insulated tanks weigh, and I cheated by holding the burnout mass at 20 t for both, when the hydrogen stage's bigger tanks would make it heavier.
:::

There's a way to fold the density into a single figure, called the [[density-impulse]]. Multiply $I_{sp}$ by the bulk density, $I_{sp}\,\rho_\text{bulk}$, and you get impulse per cubic meter of tank instead of per kilogram of propellant. It's usually quoted with the density as a multiple of water's, the specific gravity. On this measure the table nearly turns upside down:

| Propellant | $I_{sp}$ (s) | Specific gravity | Density impulse (s) |
|---|:--:|:--:|:--:|
| Solid | 270 | 1.8 | ≈ 490 |
| Kerolox (vacuum) | 311 | 1.02 | ≈ 320 |
| Hydrolox | 450 | 0.36 | ≈ 160 |

```problem
id: compare-engines
level: 2
params:
  dv: {range: [3000, 7000], step: 250}
  mf: {range: [5, 30], step: 1}
  i1: {range: [300, 350], step: 5}
  i2: {range: [420, 460], step: 5}
derived:
  v1: i1 * g0
  v2: i2 * g0
  r1: exp(dv / v1)
  r2: exp(dv / v2)
  mp1: mf * (r1 - 1)
  mp2: mf * (r2 - 1)
  saved: mp1 - mp2
prompt: |
  A stage must deliver $\Delta v = {{dv}}\,\text{m/s}$ to a burnout mass of ${{mf}}\,\text{t}$. Engine A has $I_{sp} = {{i1}}\,\text{s}$; engine B has $I_{sp} = {{i2}}\,\text{s}$. Assuming the burnout mass is the same in both cases, how many metric tons of propellant does engine B save?
answer: saved
unit: t
hints:
  - Convert each $I_{sp}$ to $v_e$, then find each mass ratio from $e^{\Delta v/v_e}$.
  - The propellant mass is $m_f\,(m_0/m_f - 1)$.
solution: |
  Each engine's mass ratio is $e^{\Delta v/v_e}$, with $v_e = I_{sp}\,g_0$.

  **Engine A.** $m_0/m_f = e^{ {{dv}}/({{i1}} \times 9.80665) } = {{r1:5}}$, so

  $$m_p = {{mf}} \times ({{r1:5}} - 1) \approx {{mp1}}\,\text{t}$$

  **Engine B.** $m_0/m_f = e^{ {{dv}}/({{i2}} \times 9.80665) } = {{r2:5}}$, so

  $$m_p = {{mf}} \times ({{r2:5}} - 1) \approx {{mp2}}\,\text{t}$$

  So B saves ${{mp1}} - {{mp2}} \approx {{saved:3}}\,\text{t}$. Whether its bigger, lower-density tanks eat that saving is the real design question.
```

```problem
id: tank-volume
level: 2
cases:
  - {name: kerosene and oxygen, of: 2.4, rf: 810}
  - {name: methane and oxygen, of: 3.6, rf: 422}
  - {name: hydrogen and oxygen, of: 6.0, rf: 71}
params:
  mp: {range: [20, 400], step: 10}
derived:
  mox: 1000 * mp * of / (1 + of)
  mfu: 1000 * mp / (1 + of)
  vox: mox / 1141
  vfu: mfu / rf
  V: vox + vfu
  rb: 1000 * mp / V
  mpk: 1000 * mp
prompt: |
  A stage carries ${{mp}}\,\text{t}$ of {{name}} at an oxidizer-to-fuel mass ratio of ${{of}}$. Liquid oxygen has a density of $1{,}141\,\text{kg/m}^3$ and the fuel ${{rf}}\,\text{kg/m}^3$. What total tank volume does the propellant occupy? (Ignore ullage and insulation.)
answer: V
unit: m³
hints:
  - Split the propellant mass into oxidizer and fuel using the mixture ratio; the oxidizer is the fraction $\text{O/F}/(1+\text{O/F})$.
  - The volume of each is its mass divided by its density. Add the two.
solution: |
  The two liquids have very different densities, so split the propellant first. The oxidizer is ${{mpk}} \times \tfrac{ {{of}} }{1 + {{of}} } \approx {{mox:5}}\,\text{kg}$ and the fuel the rest, about ${{mfu:5}}\,\text{kg}$.

  Each volume is mass over density: the oxygen takes ${{mox:5}} / 1{,}141 \approx {{vox}}\,\text{m}^3$ and the fuel ${{mfu:5}} / {{rf}} \approx {{vfu}}\,\text{m}^3$. Together,

  $$V = {{vox}} + {{vfu}} \approx {{V}}\,\text{m}^3$$

  As a check, ${{mp}}\,\text{t}$ in ${{V}}\,\text{m}^3$ is a bulk density of about ${{rb:3}}\,\text{kg/m}^3$, which you can compare with the table.
```

```problem
id: fixed-volume
level: 3
params:
  V: {range: [40, 160], step: 10}
  ms: {range: [4, 12], step: 0.5}
  ml: {range: [2, 10], step: 0.5}
derived:
  mk: 1.02 * V
  mh: 0.36 * V
  vk: 340 * g0
  vh: 450 * g0
  dvk: vk * ln((mk + ms + ml) / (ms + ml))
  dvh: vh * ln((mh + ms + ml) / (ms + ml))
  diff: dvk - dvh
  dvk_whole: round(dvk, 0)
  dvh_whole: round(dvh, 0)
require: diff > 200
prompt: |
  A stage has tanks with a total volume of ${{V}}\,\text{m}^3$, a dry mass of ${{ms}}\,\text{t}$ and a payload of ${{ml}}\,\text{t}$. It can be filled with kerolox (bulk density $1{,}020\,\text{kg/m}^3$, $I_{sp} = 340\,\text{s}$) or with hydrolox ($360\,\text{kg/m}^3$, $I_{sp} = 450\,\text{s}$). Assume the dry mass is the same in both cases. By how much does the kerolox version's $\Delta v$ exceed the hydrolox version's?
answer: diff
unit: m/s
hints:
  - The tanks fix the *volume*, so the propellant mass is the bulk density times the volume.
  - Work out each version's mass ratio and $\Delta v$ separately.
solution: |
  This time the tanks are fixed, so the propellant mass is whatever fits: $1.02 \times {{V}} = {{mk}}\,\text{t}$ of kerolox or $0.36 \times {{V}} = {{mh}}\,\text{t}$ of hydrolox. The burnout mass is ${{ms}} + {{ml}}\,\text{t}$ either way. Now the rocket equation for each:

  **Kerolox.** $\Delta v = 340 \times 9.80665 \times \ln\dfrac{ {{mk}} + {{ms}} + {{ml}} }{ {{ms}} + {{ml}} } = {{dvk_whole}}\,\text{m/s}$

  **Hydrolox.** $\Delta v = 450 \times 9.80665 \times \ln\dfrac{ {{mh}} + {{ms}} + {{ml}} }{ {{ms}} + {{ml}} } = {{dvh_whole}}\,\text{m/s}$

  So kerolox wins by about ${{diff:3}}\,\text{m/s}$. With the *volume* fixed, hydrogen's 32% higher $I_{sp}$ can't make up for carrying barely a third of the propellant mass, which is what the density impulse measures.
```

```problem
id: does-hydrogen-fit
level: 3
params:
  mf: {range: [14, 30], step: 1}
  dv: {range: [4000, 6000], step: 250}
  D: {range: [3.8, 5], step: 0.2}
  x: {range: [-5, 5], step: 0.2}
derived:
  R: exp(dv / (450 * g0))
  Rm: R - 1
  mp: mf * Rm
  vol: mp / 0.36
  tank: vol / 0.95
  A: pi * D^2 / 4
  need: tank / A
  L: round(need + x, 1)
  spare: L - need
  mpk: mf * (exp(dv / (348 * g0)) - 1)
  needk: mpk / 1.02 / 0.95 / A
require: [abs(spare) > 0.6, L > needk + 0.3, need > 5, need < 16]
prompt: |
  You're laying out an upper stage. After its burn it must weigh ${{mf}}\,\text{t}$, stage and payload together, and the burn has to give ${{dv}}\,\text{m/s}$. The tanks can't be wider than the rocket below them, which is ${{D:.1f}}\,\text{m}$ across, and the tower at the launch site leaves ${{L:.1f}}\,\text{m}$ of height for them.

  You'd like to burn hydrogen with oxygen, at $450\,\text{s}$ and a bulk density of $360\,\text{kg/m}^3$. Tanks are never filled to the top, so allow for 5% of their volume to be gas. Treat the two tanks together as one plain cylinder of the full width.

  How much height would be left over? Make it negative if the hydrogen stage doesn't fit.
answer: spare
unit: m
abs: 0.1
hints:
  - The height comes from a volume and the volume from a mass. What decides the mass?
  - The propellant fills 95% of the tank, so the tank is a little larger than the propellant.
solution: |
  The limit is a height, and what we know is a speed and a mass. So work toward it: speed to propellant, propellant to volume, volume to height.

  The exhaust velocity is $450 \times 9.80665 \approx 4{,}413\,\text{m/s}$, so the mass ratio is $e^{ {{dv}}/4{,}413} \approx {{R}}$, and the propellant is

  $$m_p = {{mf}} \times ({{R}} - 1) \approx {{mp}}\,\text{t}$$

  At $0.36\,\text{t}$ to the cubic meter that fills ${{vol}}\,\text{m}^3$, and the tank around it has to be ${{vol}}/0.95 \approx {{tank}}\,\text{m}^3$. The cross-section is ${{A}}\,\text{m}^2$, so the tanks stand ${{need:3}}\,\text{m}$ tall.

  With ${{L:.1f}}\,\text{m}$ to stand them in, that leaves ${{spare:.2f}}\,\text{m}$. If it's negative you have to shorten the job or change the propellant. Kerosene and oxygen at $348\,\text{s}$ would weigh ${{mpk:3}}\,\text{t}$ and stand only ${{needk:3}}\,\text{m}$ tall. It's heavier for the stage below to lift, but it goes under the tower.
```

## Thrust versus efficiency

If exhaust velocity is so valuable, why not push it as far as it will go? Ion engines reach $I_{sp} \approx 3{,}000\,\text{s}$, ten times a Merlin. Yet nobody has ever launched a rocket with one, and the reason is energy again.

:::think
The exhaust carries kinetic energy away, and something has to supply it. Call the kinetic energy given to the exhaust each second the *jet power*, $P$. If an engine has a certain $P$ to spend and throws its exhaust at $v_e$, how much thrust does it get?

```formula
lhs: F
answer: 2 * P / ve
vars: [P, ve]
symbols: {ve: v_e}
catch:
  - answer: P / ve
    say: Nearly. Write down the kinetic energy that leaves each second and look for the half.
  - answer: 2 * P / ve^2
    say: That's the mass flow. One more step gives the thrust.
```

---

Each second a mass $\dot m$ leaves at $v_e$, so the jet power is

$$P_\text{jet} = \tfrac12 \dot m\,v_e^2 = \tfrac12 (\dot m\,v_e)\,v_e = \tfrac12 F\,v_e \qquad\Longrightarrow\qquad F = \frac{2P_\text{jet}}{v_e}$$

Momentum goes with the first power of $v_e$ and energy with the second, so at fixed power the thrust falls as the exhaust velocity rises. Double the $I_{sp}$ and you halve the thrust.
:::

A chemical engine carries its power in its propellant, and there's a great deal of it. A Merlin's jet power is about $\tfrac12 \times 914{,}000 \times 3{,}050 \approx 1.4\times10^9\,\text{W}$, or 1.4 GW. An ion engine has to get its power from somewhere else, usually solar panels, and a spacecraft's panels supply a few kilowatts. Put a few kilowatts into $F = 2P_\text{jet}/v_e$ with $v_e \approx 30\,\text{km/s}$ and the thrust comes out at a fraction of a newton. In orbit that's fine, because there's no weight to hold up and the engine can keep pushing for months. On the ground it's useless, because a thrust smaller than the vehicle's weight doesn't lift it in the first place. Electric propulsion has [its own lesson](lesson:electric-propulsion).

Among chemical engines the same trade shows up more gently. For the same thrust a hydrogen engine needs less propellant mass each second, since its exhaust is faster. But hydrogen is so light that the volume it has to move each second is about twice as large, so the pumps that force it into the chamber, and the engine built around them, come out bigger and heavier for a given thrust. And its tanks are bulky on top of that.

That answers the puzzle from the start of the lesson. What a designer wants is a vehicle that delivers the $\Delta v$ and still lifts off, for the least mass and cost, and specific impulse is one input to that. A first stage has to lift the whole vehicle through the thick air, where thrust and compact tanks count for more than an extra hundred seconds of $I_{sp}$, and that's why the Saturn V's first stage burned kerosene, with hydrogen saved for the stages above it. The Falcon 9 burns kerosene in its first stage for the same reason, and then keeps it for the second stage too, giving up some performance there so that both stages share one propellant and one kind of engine.

:::rule[Who uses what]
- **First stages and boosters** lift the whole vehicle, where volume, thrust and drag matter most, so they favor dense propellants: the F-1 of the Saturn V and the RD-180 of the Atlas V burn kerosene, and the Shuttle's boosters were solid.
- **Upper stages** carry less mass to a much higher speed, where each second of $I_{sp}$ is worth more, so they favor hydrogen where its tanks fit: the J-2 on the Saturn V's upper stages, the RL10 on Centaur.
- **Spacecraft** that stay in orbit for years favor storable hypergolics, which need no cooling and ignite on contact.
:::

```problem
id: jet-power
type: expression
level: 2
vars: {F: [100, 2000000], ve: [2000, 40000]}
prompt: |
  Write the jet power of an engine (the kinetic energy given to the exhaust per second) in terms of its thrust $F$ and its effective exhaust velocity $v_e$, without using the mass flow.
lhs: P_\text{jet}
symbols: {ve: v_e}
catch:
  - answer: F * ve
    say: Look again at the kinetic energy of the gas that leaves in one second. It has a half in it.
  - answer: F * ve^2 / 2
    say: One factor of the exhaust velocity is already inside the thrust.
answer: F * ve / 2
answerTex: \tfrac12 F\,v_e
solution: |
  Each second a mass $\dot m$ leaves at $v_e$, carrying kinetic energy $\tfrac12 \dot m\,v_e^2$. Group one factor of $v_e$ with $\dot m$ and you have the thrust:

  $$P_\text{jet} = \tfrac12 (\dot m\,v_e)\,v_e = \tfrac12 F\,v_e = \tfrac12 F\,I_{sp}\,g_0$$

  So for a given thrust, the power you need goes up in proportion to $I_{sp}$.
```

```problem
id: slow-climb
level: 3
params:
  mf: {range: [1500, 2500], step: 100}
  dv: {range: [2000, 2500], step: 50}
  i1: {range: [2200, 2500], step: 50}
  i2: {range: [1500, 1700], step: 50}
  P: {range: [5, 8], step: 0.5}
derived:
  v1: i1 * g0
  v2: i2 * g0
  mp1: mf * (exp(dv / v1) - 1)
  mp2: mf * (exp(dv / v2) - 1)
  T1: mp1 * v1^2 / (2 * P * 1000)
  T2: mp2 * v2^2 / (2 * P * 1000)
  d1: T1 / 86400
  d2: T2 / 86400
  sooner: d1 - d2
  extra: mp2 - mp1
  per: extra / sooner
prompt: |
  Many communications satellites are dropped off in a lopsided orbit, low at one end, and climb to their station on electric thrusters. It takes months, and a satellite earns nothing until it arrives. Say its solar panels put a steady jet power $P$ into the exhaust, after the thrusters' own losses.
steps:
  - ask: |
      The climb uses up a mass $m_p$ of propellant, thrown at $v_e$. How long do the thrusters have to run?
    lhs: T
    answer: mp * ve^2 / (2 * P)
    vars: [mp, ve, P]
    symbols: {mp: m_p, ve: v_e}
    catch:
      - {answer: mp * ve^2 / P, say: "Check the kinetic energy of the propellant. There's a half in it."}
      - {answer: mp * ve / P, say: "Look at the units. This comes out as time divided by speed."}
      - {answer: 2 * P / (mp * ve^2), say: "That's one over a time. Which way up do energy and power go?"}
    hints:
      - How much kinetic energy does all that propellant carry away in the end, and how fast is it being supplied?
    solution: |
      By the end the exhaust has carried away $\tfrac12 m_p v_e^2$, and the panels supplied it at the rate $P$. So

      $$T = \frac{m_p v_e^2}{2P}$$
  - ask: |
      The satellite must arrive with a mass of ${{mf}}\,\text{kg}$. The climb takes ${{dv}}\,\text{m/s}$, the thrusters run at $I_{sp} = {{i1}}\,\text{s}$, and the jet power is ${{P}}\,\text{kW}$. How many days does the climb take?
    answer: d1
    unit: days
    tolerance: 0.03
    hints:
      - You need the propellant first. You have the mass at the end, the $\Delta v$ and the $I_{sp}$.
    solution: |
      The formula needs the propellant, and the rocket equation gives it. With $v_e = {{i1}} \times 9.80665 \approx {{v1:5}}\,\text{m/s}$,

      $$m_p = {{mf}} \times \left(e^{ {{dv}}/{{v1:5}} } - 1\right) \approx {{mp1:4}}\,\text{kg}$$

      and then

      $$T = \frac{ {{mp1:4}} \times {{v1:5}}^2 }{2 \times {{P}} \times 1{,}000} \approx {{T1:e2}}\,\text{s}$$

      At 86,400 seconds to the day, that's about ${{d1:3}}$ days.
  - ask: |
      The same thrusters can be run at $I_{sp} = {{i2}}\,\text{s}$ on the same jet power. The satellite would arrive sooner, and it would need more propellant. How many extra kilograms does each day saved cost?
    answer: per
    unit: kg per day
    tolerance: 0.05
    hints:
      - Do the climb again at the lower setting. Compare both the propellant and the time.
    solution: |
      Do the same sum at the lower setting. The propellant comes to ${{mp2:4}}\,\text{kg}$, which is ${{extra:3}}\,\text{kg}$ more, and the climb takes ${{d2:3}}$ days, which is ${{sooner:3}}$ fewer. So each day saved costs

      $$\frac{ {{extra:3}} }{ {{sooner:3}} } \approx {{per:2}}\,\text{kg}$$

      The slower exhaust uses more propellant and gets more push out of the same panels. Whether that's a good trade depends on what a day of service earns and what a kilogram on the rocket costs, and the operator knows both.
```

```problem
id: why-not-ion
type: self
level: 1
prompts:
  - |
    An ion thruster has a specific impulse ten times that of a kerosene engine. In two or three sentences, explain why it cannot be used to launch a rocket from the Earth's surface, but is well suited to moving a spacecraft between orbits.
  - |
    A colleague proposes replacing a first stage's kerosene engines with hydrogen engines "because the $I_{sp}$ is 40% higher". Give two reasons from this lesson why that may not improve the rocket.
rubric:
  - For the ion-engine question, at fixed power thrust falls as exhaust velocity rises ($F = 2P_\text{jet}/v_e$); an ion engine's thrust is far below its vehicle's weight
  - For the ion-engine question, a launch needs thrust greater than weight; in orbit there is no such requirement and a long, gentle push is acceptable
  - For the hydrogen question, low bulk density means much larger, heavier tanks and a wider vehicle; dense propellants suit first stages
  - (Bonus, for the hydrogen question) A first stage works partly at sea level, where its $I_{sp}$ advantage is smaller than the vacuum figures suggest
solution: |
  **Ion engine.** Jet power is $\tfrac12 F v_e$, and an ion engine's power comes from solar panels, which supply kilowatts. At $v_e \approx 30\,\text{km/s}$ that gives a thrust of a fraction of a newton, far below the weight of any vehicle, so it can't leave the ground. In orbit there's no weight to hold up, and a small thrust kept up for months builds a large $\Delta v$ from very little propellant.

  **Hydrogen first stage.** The bulk density of hydrogen with oxygen is about a third of kerolox's, so the same propellant mass needs roughly three times the tank volume, with more tank mass, insulation and drag, and these eat into the gain in $\Delta v$. A first stage also needs high thrust from a compact vehicle, which dense propellants make easier.
```

:::recap
- $I_{sp} = F/(\dot m\,g_0) = v_e/g_0$, in seconds in any units: how long propellant can hold up its own weight.
- It's measured with a load cell and flow meters, or for a solid by weighing and integrating the thrust. Sea-level figures are lower than vacuum ones by $p_a A_e/(\dot m g_0)$.
- The ceiling is $v = \sqrt{2q}$, $q$ the energy per kilogram: about 520 s for hydrogen-oxygen, 450 for methane or kerosene. Real engines get half to three quarters of it into the jet; $v_e \propto \sqrt{T_c/\mathcal{M}}$ favors hot, light exhaust.
- Families: cold gas ≈ 70 s, hydrazine monopropellant ≈ 200–235, solids ≈ 265–295, storable hypergolics ≈ 320, kerolox ≈ 310–350, methalox ≈ 350–380, hydrolox ≈ 450, electric 1,500–4,000.
- Bulk density pulls the other way: hydrogen needs about three times the tank volume, so dense propellants suit first stages. At fixed power, $F = 2P_\text{jet}/v_e$.
:::
