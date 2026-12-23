---
id: turbopumps-feed
title: Turbopumps, Tanks and Feed Systems
summary: How tons of propellant per second get from a tank at a few bar into a chamber at hundreds of bar without the
  pumps cavitating, the lines surging or the combustion going unstable.
minutes: 100
prereqs:
  - engine-cycles
exercises:
  - fluids
  - compressible-flow
objectives:
  - Relate pump head, flow and shaft power, and say what a pump will do at another speed or with another liquid
  - Explain cavitation, compute the available NPSH and find the moment in a burn when it's smallest
  - Say why tanks are pressurized, and choose between helium and the propellant's own vapor for the job
  - Size the holes of an injector against its pressure drop, and explain how combustion instability arises
practice:
  - spin-it-faster
  - water-test
  - late-in-the-burn
  - gas-for-the-tanks
  - drill-it-out
  - tangential-mode
  - thin-walls-reply
terms:
  - cavitation
  - net-positive-suction-head
  - injector
  - autogenous-pressurization
  - combustion-instability
  - ullage
  - pump-head
  - pintle-injector
notes: NPSH from tank pressure + acceleration head − vapor pressure. Why tanks are pressurized to a few bar.
  Injector Δp ~15-20% of p_c for stability. Startup sequence sketch. Water hammer mention.
---

The high-pressure fuel pump of the RS-25 turns at around 35,000 rpm and absorbs tens of megawatts, and it fits into a space not much larger than a car engine. You'd think the hard part of a machine like that would be the outlet, where the pressure is hundreds of bar. A lot of the trouble is at the inlet, and it's a kind of trouble no household pump has: the liquid arriving there is within a few degrees of boiling.

That's true of all the [[cryogenic-propellant|cryogenic propellants]], because they're stored at or near their boiling points.

| Propellant | Stored at about |
|:--|:--:|
| liquid hydrogen | 20 K |
| liquid oxygen | 90 K |
| liquid methane | 112 K |

A liquid that close to boiling doesn't need to be heated to turn into vapor. It only needs the pressure on it to drop a little, and wherever the pressure dips on the way from the tank to the engine, it will try.

So let's follow the propellant from the tank to the flame and see what has to be done at each place to keep it liquid and moving steadily. Here's something to keep in the back of your mind on the way. The pumps of a big engine raise the pressure by hundreds of bar. Why, then, does every pump-fed rocket still bother to pressurize its tanks to two or three bar?

## Head, flow and power

Ask a pump engineer how much a pump raises the pressure and you'll probably get the answer in meters. The quantity is called [[pump-head]], and it's the height of a column of the liquid that the pressure rise could hold up:

$$H = \frac{\Delta p}{\rho\,g_0}$$

This is the [[hydrostatic-pressure|hydrostatic law]] read backward. A column of liquid of height $H$ presses on its base with a pressure $\rho g_0 H$, so a pump that raises the pressure by $\Delta p$ has done the same job as lifting the liquid through a height $\Delta p/(\rho g_0)$. The density sits underneath, so the same pressure rise is a short column of dense oxygen and a tall one of light hydrogen.

Meters, for a pump on a rocket? There's a good reason for it, and it comes from how a centrifugal pump does its work. The pump has a spinning wheel with blades on it, the impeller, which takes liquid in near its axis and flings it outward. What I want to show you is that the energy the impeller gives to each kilogram depends on how fast its rim is moving and on nothing else. It doesn't matter what the liquid is.

Follow one kilogram through. It comes in near the axis with hardly any swirl. It leaves at the rim, at radius $r_t$, and by then the blades are carrying it around at up to the speed of the rim itself, the tip speed $u = \omega r_t$, where $\omega$ is the angular speed of the shaft. So the impeller has given that kilogram some angular momentum. Giving angular momentum to a stream takes torque, and the power a shaft delivers is its torque times $\omega$.

:::think
How much work does the shaft do on each kilogram, at most? You have $\omega$ and $r_t$ to say it with.

```formula
lhs: \text{work per kilogram}
answer: (w * rt)^2
vars: [w, rt]
symbols: {w: \omega, rt: r_t}
catch:
  - answer: w * rt^2
    say: That's the angular momentum the kilogram leaves with. The shaft gives that much to every kilogram, so what torque is that, and what power?
  - answer: (w * rt)^2 / 2
    say: That's the kinetic energy it leaves with, and there's more to the work than that. Go by way of the torque.
```

---

At the rim the kilogram is moving at $u$ at a distance $r_t$ from the axis, so it carries an angular momentum $u\,r_t$, and it came in with almost none. If $\dot m$ kilograms go through each second, the stream gains angular momentum at the rate $\dot m\,u\,r_t$, and that rate is the torque. The shaft's power is $\omega$ times it, $\omega\,\dot m\,u\,r_t$. Divide by $\dot m$ to get the work on one kilogram:

$$\omega \cdot u\,r_t = u \cdot \omega r_t = u^2$$
:::

Look for the density in that. It isn't there. An impeller with a given tip speed puts the same energy into a kilogram of hydrogen as into a kilogram of oxygen, and energy per kilogram, divided by $g_0$, is a height. So one impeller at one speed lifts every liquid through the same head, though it gives each of them a different pressure. That's why pump engineers think in heads.

The $u^2$ is an ideal, and a real impeller gets about half of it. Roughly half of the ideal energy shows up as pressure straight away, from the centrifugal field the spinning liquid sets up. The other half is the speed of the liquid leaving the rim, and a diffuser downstream turns that into pressure only in part. The blades also never quite carry the liquid around at the full tip speed. What's left as useful head is described by a head coefficient $\psi$:

$$g_0 H \approx \psi\,u^2$$

with $\psi \approx 0.5$ for a typical design. So the head you can get from one stage is fixed by the tip speed, and the tip speed is limited by what the spinning metal can stand before it pulls itself apart, which is a few hundred meters per second.

The pump power from [the previous lesson](lesson:engine-cycles) was $P = \dot m\,\Delta p/(\rho\,\eta)$, with $\eta$ the pump's efficiency. Put $\Delta p = \rho g_0 H$ into it and the density cancels:

$$P = \frac{\dot m\,\rho g_0 H}{\rho\,\eta} = \frac{\dot m\,g_0 H}{\eta}$$

Nothing new has gone in, but in this form you can read it directly: kilograms per second, times joules per kilogram, divided by the efficiency.

:::think
Compare the head needed to raise liquid oxygen ($1{,}141\,\text{kg/m}^3$) by $300\,\text{bar}$ with the head needed to raise liquid hydrogen ($71\,\text{kg/m}^3$) by $400\,\text{bar}$. With $\psi = 0.5$, what tip speed would a single stage need in each case?

---

For oxygen, $H = 3\times10^7/(1{,}141 \times 9.81) = 2{,}680\,\text{m}$. Turn $g_0 H = \psi u^2$ around to get the tip speed, $u = \sqrt{g_0 H/\psi} = \sqrt{9.81 \times 2{,}680/0.5} \approx 230\,\text{m/s}$. That's comfortably inside what an impeller can stand, so one stage does it.

For hydrogen, $H = 4\times10^7/(71 \times 9.81) = 57{,}000\,\text{m}$, a column six times the height of Everest. A single stage would need $u \approx 1{,}060\,\text{m/s}$, and no impeller would survive that. But the heads of stages in series add, and each stage's head goes as $u^2$. So if we share the head among three stages, each one needs $1{,}060/\sqrt3 \approx 610\,\text{m/s}$, which is just possible. The RS-25's high-pressure fuel pump has three stages.
:::

```problem
id: pump-head
level: 1
quick: true
cases:
  - {liq: liquid oxygen, rho: 1141}
  - {liq: RP-1, rho: 810}
  - {liq: liquid methane, rho: 422}
  - {liq: liquid hydrogen, rho: 71}
params:
  dp: {range: [100, 450], step: 25}
derived:
  H: dp * 1e5 / (rho * g0)
prompts:
  - |
    A pump raises the pressure of {{liq}} ($\rho = {{rho}}\,\text{kg/m}^3$) by ${{dp}}\,\text{bar}$. What head does it develop, in meters?
  - |
    Write a pressure rise of ${{dp}}\,\text{bar}$ in {{liq}} ($\rho = {{rho}}\,\text{kg/m}^3$) as a pump head.
answer: H
unit: m
solution: |
  Head is the pressure rise divided by $\rho g_0$, with the pressure in pascals ($1\,\text{bar} = 10^5\,\text{Pa}$):

  $$H = \frac{\Delta p}{\rho g_0} = \frac{ {{dp}}\times10^5}{ {{rho}} \times 9.807} \approx {{H:3}}\,\text{m}$$
```

```problem
id: pump-stages
level: 2
params:
  dp: {range: [250, 450], step: 25}
  u: {range: [450, 650], step: 25}
derived:
  H: dp * 1e5 / (71 * g0)
  Hs: 0.5 * u ^ 2 / g0
  ratio: H / Hs
  n: ceil(ratio)
require: abs(ratio - round(ratio)) > 0.05
prompt: |
  A hydrogen pump ($\rho = 71\,\text{kg/m}^3$) has to deliver a pressure rise of ${{dp}}\,\text{bar}$. Each impeller stage has a head coefficient $\psi = 0.5$, and its tip speed can't go above ${{u}}\,\text{m/s}$. How many stages does the pump need?
answer: n
abs: 0.5
hints:
  - Find the total head first, then the head one stage can give, $H_s = \psi u^2/g_0$.
solution: |
  The whole pump has to supply a head of $H = {{dp}}\times10^5/(71 \times 9.807) = {{H:3}}\,\text{m}$.

  One stage at its limiting tip speed gives $H_s = 0.5 \times {{u}}^2/9.807 = {{Hs:3}}\,\text{m}$.

  Dividing, $H/H_s \approx {{ratio:2}}$, and you can't build a fraction of a stage, so it takes ${{n}}$ stages. An oxygen pump for the same pressure rise would need a sixteenth of the head, and one stage would do.
```

## The same pump at another speed

What happens to one pump when its shaft speed $N$ is changed? Say the liquid still meets and leaves the blades at the same angles. Then the liquid's speed through the impeller's passages keeps step with the speed of the blades, so the volume flow is proportional to $N$. The tip speed $u$ is proportional to $N$ too, and since the head is $g_0 H \approx \psi u^2$, it goes as $N^2$. The power, $P = \dot m\,g_0 H/\eta$, is flow times head, so if the efficiency stays about the same it goes as $N^3$. These are called the pump *affinity laws*. Try them on a pump run 10% faster:

| Quantity | Scales as | At 10% more speed |
|:--|:--:|:--:|
| flow | $N$ | 10% more |
| head | $N^2$ | 21% more |
| power | $N^3$ | 33% more |

A little more speed costs a lot more power, and the turbine has to find it.

```problem
id: water-test
level: 2
params:
  N: {range: [24000, 30000], step: 1000}
  Nw: {range: [12000, 17000], step: 1000}
  need: {range: [200, 300], step: 10}
  k: {range: [0.88, 1.12], step: 0.02}
  Pw: {range: [400, 900], step: 50}
derived:
  dpw: round(need * k * 998 / 1141 * (Nw / N)^2, 1)
  fd: 1141 / 998
  fn: (N / Nw)^2
  dpo: dpw * fd * fn
  marg: dpo - need
  Hw: dpw * 1e5 / (998 * 9.807)
  f3: (N / Nw)^3
  Pox: Pw / 1000 * fd * f3
require: abs(marg) > 7
prompt: |
  A new oxygen pump is run on water before it ever sees oxygen, because water is cheap and doesn't set things on fire. The rig can't turn it at full speed, so it ran at ${{Nw}}\,\text{rpm}$, with the flow turned down in the same proportion as the speed. It raised the pressure of the water ($998\,\text{kg/m}^3$) by ${{dpw}}\,\text{bar}$ and took ${{Pw}}\,\text{kW}$ to do it.

  In the engine it will turn at ${{N}}\,\text{rpm}$, on liquid oxygen ($1{,}141\,\text{kg/m}^3$).
steps:
  - ask: |
      The engine needs the pump to raise the oxygen by ${{need}}\,\text{bar}$. How many bar above the requirement will it be? Make the answer negative if it falls short.
    answer: marg
    unit: bar
    abs: 3
    hints:
      - Two things change between the rig and the engine, the liquid and the speed. What does the pump give that doesn't care about the liquid?
      - Take the head from the water test, scale it to the new speed, and turn it back into a pressure for oxygen.
    solution: |
      The pressure rise belongs to the liquid as much as to the pump. What belongs to the pump is its head, so that's what to carry over. On water it was

      $$H = \frac{ {{dpw}}\times10^5}{998 \times 9.807} \approx {{Hw:4}}\,\text{m}$$

      At the same speed it would lift oxygen just as high, and that's a bigger pressure, by the ratio of the densities. The head also goes as the square of the speed, as long as the flow keeps in step. So

      $$\Delta p = {{dpw}} \times \frac{1{,}141}{998} \times \left(\frac{ {{N}} }{ {{Nw}} }\right)^2 \approx {{dpo:4}}\,\text{bar}$$

      against a requirement of ${{need}}$, a margin of about ${{marg:.1f}}\,\text{bar}$. If it's short, you've found out for the price of some water.
  - ask: |
      The turbine has to be sized before anybody runs the pump on oxygen. How many megawatts will the pump take from the shaft in the engine, if its efficiency is what it was on the rig?
    answer: Pox
    unit: MW
    tolerance: 0.03
    hints:
      - The power is $\dot m\,g_0H/\eta$. Which of those change between the rig and the engine, and by how much?
    solution: |
      The power is $P = \dot m\,g_0H/\eta$. The efficiency is the same and the head goes as $N^2$. The mass flow changes twice: the volume flow goes as $N$, and each cubic meter of oxygen has more kilograms in it than one of water. Together that's $N^3$ and the ratio of the densities:

      $$P = {{Pw}}\,\text{kW} \times \frac{1{,}141}{998} \times \left(\frac{ {{N}} }{ {{Nw}} }\right)^3 \approx {{Pox:3}}\,\text{MW}$$

      The rig got by on a motor of less than a megawatt. That's the other reason to test at low speed.
```

## Cavitation and NPSH

Now for the inlet. The liquid has to speed up to get onto the leading edges of the impeller blades, and when a liquid speeds up its pressure falls. That's [[bernoulli-equation|Bernoulli's equation]], $p + \tfrac12\rho v^2 = \text{constant}$ along the flow: what the liquid gains in $\tfrac12\rho v^2$ it loses in $p$. For water in a garden pump that dip is harmless. For a liquid that arrived a few degrees from boiling it may not be.

If the local pressure falls below the liquid's vapor pressure $p_v$, bubbles of vapor form in it. A moment later the flow carries them into a region of higher pressure, and there they collapse violently. This is [[cavitation]]. The collapsing bubbles eat away at the metal, which is bad, but there's something worse. A pump that's full of vapor stops pumping. Its head collapses, the engine is starved of propellant, and the turbine, which suddenly has nothing to push against, overspeeds.

So what we need to know is how far above its vapor pressure the liquid is when it reaches the pump. That margin has a name, the [[net-positive-suction-head]], or NPSH: the amount by which the total pressure of the liquid at the pump inlet exceeds its vapor pressure, written as a head.

Let's build it up one piece at a time. Take a tank whose liquid surface is a height $h$ above the pump, on a vehicle whose thrust acceleration, its thrust divided by its mass, is $a$. Above the liquid there's a pocket of gas, the [[ullage]], at a pressure $p_{\text{ull}}$, and that presses on the surface. Below the surface there's the column of liquid itself, of density $\rho$, and it presses down on the inlet because the thrust is pushing the tank up underneath it. Then the feed line takes a little away in friction, $\Delta p_{\text{loss}}$.

:::think
What's the pressure of the liquid when it arrives at the pump? The engines are running and the vehicle is on its way up.

```formula
lhs: p_{\text{in}}
answer: pu + rho * a * h - dl
vars: [pu, rho, a, h, dl, g0]
symbols: {pu: 'p_{\text{ull}}', rho: \rho, dl: '\Delta p_{\text{loss}}', g0: g_0}
catch:
  - answer: pu + rho * g0 * h - dl
    say: That's a tank standing still on the ground. What does a scale under this one feel?
  - answer: pu + rho * (a + g0) * h - dl
    say: Gravity pulls on the tank and the liquid alike, so it can't press one against the other. Check what the acceleration a was defined to be.
  - answer: pu + rho * a * h
    say: The pipe takes something too.
```

---

The gas pushes with $p_{\text{ull}}$ and the line takes off $\Delta p_{\text{loss}}$. In between, the column adds its hydrostatic pressure, $\rho g h$ with the thrust acceleration in place of $g$, which people call the "acceleration head":

$$p_{\text{in}} = p_{\text{ull}} + \rho\,a\,h - \Delta p_{\text{loss}}$$

It's easy to put the wrong acceleration in here. [The fluids lesson](lesson:fluids) had $g + a$, with $a$ the acceleration somebody on the ground would measure. Ours is the thrust divided by the mass, and that's already the sum of the two.
:::

The margin is what's left when we subtract $p_v$ from that. The drawing shows the same stack.

::figure[What presses the liquid into the pump. The ullage gas and the accelerated column of liquid add up, the line takes a little away, and whatever is left above the vapor pressure is the available NPSH, shown here as a pressure.]{src="figures/turbopumps-feed-npsh.svg" alt="Left: a propellant tank with gas at the ullage pressure above the liquid, whose surface is a height h above the pump inlet; the engines push the vehicle with thrust acceleration a (thrust divided by mass), pressing the liquid down, and the feed line loses some pressure to friction. Right: the pressure at the pump inlet built up as a stack, the ullage pressure plus rho a h, less the line loss. The vapor pressure is marked, and the margin between it and the inlet pressure is rho g zero times the available NPSH."}

The last step is to divide by $\rho g_0$, which turns the margin from a pressure into a height of liquid, the same way we turned the pump's pressure rise into a head.

:::key[Available NPSH]
$$\text{NPSH}_a = \frac{p_{\text{ull}} + \rho\,a\,h - \Delta p_{\text{loss}} - p_v}{\rho\,g_0}$$

Here $p_{\text{ull}}$ is the pressure of the ullage gas above the liquid, $\rho a h$ is the acceleration head of the liquid column, and $\Delta p_{\text{loss}}$ is the friction loss in the feed line. Each pump design has a *required* NPSH, and the available NPSH must exceed it with a margin.
:::

Let's try it with numbers. Say an oxygen tank ($\rho = 1{,}141\,\text{kg/m}^3$) has $3\,\text{bar}$ in its ullage and $10\,\text{m}$ of liquid above the pump, the thrust acceleration is $1.3\,g_0$, the line loses $0.3\,\text{bar}$, and the oxygen's vapor pressure is $1.0\,\text{bar}$. The acceleration head is $1{,}141 \times 1.3 \times 9.81 \times 10 \approx 1.46\times10^5\,\text{Pa}$, about $1.5\,\text{bar}$. The margin is $3 + 1.46 - 0.3 - 1.0 = 3.16\,\text{bar}$, and dividing by $\rho g_0$ gives $3.16\times10^5/(1{,}141 \times 9.81) \approx 28\,\text{m}$. Most of the pressure at the inlet was the ullage gas.

That was a stage early in its burn. The thrust acceleration is about $1.3\,g_0$ at liftoff, and it climbs to perhaps $3$ to $4\,g_0$ near burnout. You might think that makes the end of the burn the safe part. But near burnout the tank is almost empty and $h$ is small, so the acceleration head is shrinking even as $a$ grows, and the most dangerous moment is often late in the burn.

Then there's $p_v$, and it hides a trap. Suppose the liquid has sat in its tank long enough to warm up until it's just boiling at the ullage pressure. Then $p_v = p_{\text{ull}}$, the two cancel in the formula, and only the acceleration head is left. So the propellant is loaded cold, and the tank is then pressurized *above* the liquid's vapor pressure before the liquid has time to catch up. Falcon 9 goes further. It loads oxygen chilled to around 66 K, far below its boiling point, so its vapor pressure is a small fraction of a bar.

```problem
id: npsh-available
level: 2
params:
  pu: {range: [2, 4], step: 0.25}
  h: {range: [2, 30], step: 1}
  n: {range: [1.2, 3.5], step: 0.1}
  loss: {range: [0.2, 0.6], step: 0.1}
derived:
  acc: 1141 * n * g0 * h / 1e5
  npsp: pu + acc - loss - 1.0
  H: npsp * 1e5 / (1141 * g0)
prompt: |
  The surface of the liquid oxygen ($\rho = 1{,}141\,\text{kg/m}^3$, vapor pressure $1.0\,\text{bar}$) is ${{h}}\,\text{m}$ above the pump inlet. The ullage pressure is ${{pu}}\,\text{bar}$, the vehicle's thrust acceleration (thrust divided by mass) is ${{n}}\,g_0$, and the feed line loses ${{loss}}\,\text{bar}$. What is the available NPSH, in meters?
answer: H
unit: m
hints:
  - Add the ullage pressure and the acceleration head $\rho a h$, then take off the line loss and the vapor pressure. Divide what's left by $\rho g_0$.
solution: |
  Start with the column of liquid. Its acceleration head is $\rho a h = 1{,}141 \times {{n}} \times 9.807 \times {{h}}$ pascals, or about ${{acc:4}}\,\text{bar}$.

  Now stack up the pressures at the inlet and take off the vapor pressure. The margin, as a pressure, is ${{pu}} + {{acc:4}} - {{loss}} - 1.0 = {{npsp:4}}\,\text{bar}$.

  Divide by $\rho g_0$ to write it as a head:

  $$\text{NPSH}_a = \frac{ {{npsp:4}}\times10^5}{1{,}141 \times 9.807} \approx {{H:3}}\,\text{m}$$
```

```problem
id: min-ullage
level: 3
params:
  h: {range: [0.5, 3], step: 0.5}
  n: {range: [2.5, 4], step: 0.25}
  Hreq: {range: [12, 30], step: 2}
  loss: {range: [0.2, 0.5], step: 0.1}
derived:
  need: 1141 * g0 * Hreq / 1e5
  acc: 1141 * n * g0 * h / 1e5
  pu: need + 1.0 + loss - acc
prompt: |
  Near burnout only ${{h}}\,\text{m}$ of liquid oxygen ($\rho = 1{,}141\,\text{kg/m}^3$, vapor pressure $1.0\,\text{bar}$) is left above the pump, and the vehicle's thrust acceleration (thrust divided by mass) is ${{n}}\,g_0$. The feed line loses ${{loss}}\,\text{bar}$, and the pump requires ${{Hreq}}\,\text{m}$ of NPSH. What is the lowest ullage pressure that will do, in bar?
answer: pu
unit: bar
hints:
  - Turn the required NPSH into a pressure margin, $\rho g_0 H$.
  - Then rearrange the NPSH equation for $p_{\text{ull}}$.
solution: |
  The pump needs a margin above the vapor pressure of $\rho g_0 H = 1{,}141 \times 9.807 \times {{Hreq}}$ pascals, which is about ${{need:4}}\,\text{bar}$.

  The short column of liquid helps. Its acceleration head at this moment is $1{,}141 \times {{n}} \times 9.807 \times {{h}}$ pascals, or about ${{acc:4}}\,\text{bar}$.

  Set the margin $p_{\text{ull}} + \rho a h - \Delta p_{\text{loss}} - p_v$ equal to what the pump needs and solve for the ullage pressure:

  $$p_{\text{ull}} = \rho g_0 H + p_v + \Delta p_{\text{loss}} - \rho a h = {{need:4}} + 1.0 + {{loss}} - {{acc:4}} \approx {{pu:3}}\,\text{bar}$$

  As the column gets shorter the tank pressure has to make up for it. That's one reason real stages raise their ullage pressure during the burn, or follow a planned schedule for it.
```

```problem
id: late-in-the-burn
level: 3
params:
  F: {range: [800, 1200], step: 50}
  A: {range: [2.5, 4], step: 0.25}
  m1: {range: [24, 36], step: 2}
  h: {range: [1, 2], step: 0.25}
  pu: {range: [2, 3], step: 0.25}
  loss: {range: [0.2, 0.4], step: 0.1}
  Hreq: {range: [12, 24], step: 2}
derived:
  mox: 1141 * A * h / 1000
  mt: m1 + mox
  acc: F / mt
  col: round(1141 * acc * h / 1e5, 3)
  net: pu + col - loss - 1.0
  H: net * 1e5 / (1141 * 9.807)
  col2: 0.6 * col
  need: 1141 * 9.807 * Hreq / 1e5
  pnew: need + 1.0 + loss - col2
prompt: |
  The engines of a stage push with a steady force $F$. Its liquid oxygen, of density $\rho$, stands $h$ deep in a tank of cross-section $A$, right above the pump. Call the mass of everything else on the vehicle $m_1$. The oxygen is draining, so the vehicle gets lighter and accelerates harder, and the column over the pump gets shorter. Which of the two wins?
steps:
  - ask: |
      How much pressure does the column of oxygen add at the pump inlet?
    lhs: \Delta p_{\text{col}}
    answer: rho * F * h / (m1 + rho * A * h)
    vars: {rho: [800, 1200], F: [500, 1500], h: [0.5, 10], m1: [20000, 40000], A: [2, 5]}
    symbols: {rho: \rho, m1: m_1}
    catch:
      - {answer: rho * F * h / m1, say: "The oxygen has to be accelerated too. What's the mass of the whole vehicle?"}
      - {answer: F / A, say: "That would be right if there were nothing on the vehicle but the oxygen."}
    hints:
      - The column adds $\rho a h$. What's $a$ for this vehicle, at this moment?
    solution: |
      The column adds $\rho a h$, and the thrust acceleration $a$ is the thrust divided by everything it has to push, oxygen included. The oxygen in the tank has a mass $\rho A h$, so

      $$\Delta p_{\text{col}} = \rho\,h\,\frac{F}{m_1 + \rho A h}$$

      Divide top and bottom by $\rho h$ and it's $F/(A + m_1/\rho h)$. As $h$ shrinks, that can only go down, and it goes to zero with $h$, unless everything else on the vehicle empties with it. So the short column wins, however hard the vehicle is accelerating.
  - ask: |
      Near the end of the burn the oxygen is ${{h}}\,\text{m}$ deep in a tank of ${{A}}\,\text{m}^2$, everything else has a mass of ${{m1}}\,\text{t}$, and the thrust is ${{F}}\,\text{kN}$. The ullage is at ${{pu}}\,\text{bar}$, the line loses ${{loss}}\,\text{bar}$, and the oxygen ($1{,}141\,\text{kg/m}^3$) has a vapor pressure of $1.0\,\text{bar}$. What NPSH does the pump get, in meters?
    answer: H
    unit: m
    tolerance: 0.03
    solution: |
      There are $1.141 \times {{A}} \times {{h}} \approx {{mox:3}}\,\text{t}$ of oxygen left, so the vehicle's mass is ${{mt:4}}\,\text{t}$ and its thrust acceleration is ${{F}}/{{mt:4}} \approx {{acc:4}}\,\text{m/s}^2$. The column adds

      $$1{,}141 \times {{acc:4}} \times {{h}} \approx {{col}}\times10^5\,\text{Pa} = {{col}}\,\text{bar}$$

      The margin over the vapor pressure is ${{pu}} + {{col}} - {{loss}} - 1.0 = {{net}}\,\text{bar}$, and as a head that's

      $$\frac{ {{net}}\times10^5}{1{,}141 \times 9.807} \approx {{H:3}}\,\text{m}$$
  - ask: |
      To go easier on the payload, someone wants the last few seconds flown at 60% thrust. The pump needs ${{Hreq}}\,\text{m}$ of NPSH, and to be safe you don't count on it needing less when it slows down. What's the lowest ullage pressure you'd accept for those seconds, in bar?
    answer: pnew
    unit: bar
    abs: 0.04
    hints:
      - Which term in the stack does the thrust change?
    solution: |
      Only the column depends on the thrust, and it's proportional to it, so it drops to $0.6 \times {{col}} \approx {{col2:3}}\,\text{bar}$. The pump wants a margin of $1{,}141 \times 9.807 \times {{Hreq}}$ pascals, or ${{need:3}}\,\text{bar}$. Everything else has to come from the gas:

      $$p_{\text{ull}} = {{need:3}} + 1.0 + {{loss}} - {{col2:3}} \approx {{pnew:3}}\,\text{bar}$$

      So the gentler ending costs the pump some of its margin, and the tank has to pay it back.
```

## Inducers and boost pumps

Tank pressure isn't the only defense, because the engine does some of the work itself. At the inlet of the pump there's an **inducer**, an axial stage shaped like a screw, which is designed to put up with some cavitation and to raise the pressure enough for the main impeller behind it. It has its limits, though, because speed works against the inlet too. The liquid meets the leading edges of the blades at a speed proportional to $N$, so by Bernoulli the pressure dip there grows roughly as $N^2$. That means the suction head a pump or an inducer requires goes up with its speed in about the same proportion as the head it delivers. You can't simply spin faster and come out ahead. Engines such as the RS-25 add separate low-pressure boost pumps, turning more slowly, ahead of the main ones.

The figure below is a turbopump with an inducer at its inlet, cut open along its shaft. Raise the speed and watch the pressure rise climb with its square and the power with its cube. Then lower the inlet pressure until the inducer starts to cavitate.

::widget{name="turbopump-cutaway"}

```problem
id: spin-it-faster
level: 1
params:
  mb: {range: [2.6, 4], step: 0.2}
  Hr: {range: [12, 18], step: 1}
  dp0: {range: [150, 250], step: 10}
derived:
  Ha: round(mb * 1e5 / (1141 * 9.807), 1)
  Hu: round(0.8 * Ha, 1)
  k: Hu / Hr
  dp: dp0 * k
  s: sqrt(k)
  pw: k^1.5
  spct: 100 * (s - 1)
  ppct: 100 * (pw - 1)
require: k > 1.1 && k < 1.7
prompt: |
  This one is half done, and you finish it.

  An oxygen pump raises the pressure by ${{dp0}}\,\text{bar}$ at its design speed, and at that speed it requires ${{Hr}}\,\text{m}$ of NPSH. The engine people want more pressure. How much could they have by turning the same pump faster, before the inlet runs short of margin?

  **First,** at the worst moment of the flight the liquid reaches the pump ${{mb}}\,\text{bar}$ above its vapor pressure. As a head, that's

  $$\frac{ {{mb}}\times10^5}{1{,}141 \times 9.807} \approx {{Ha}}\,\text{m}$$

  **Second,** nobody runs a pump right at its limit. Keep a fifth of that in hand, and the pump may require $0.8 \times {{Ha}} \approx {{Hu}}\,\text{m}$.

  **Third,** ask how the head a pump requires and the head it delivers each change with its speed, and find the largest pressure rise.
answer: dp
unit: bar
tolerance: 0.03
hints:
  - Both heads grow as the square of the speed, so you may not need the speed at all.
solution: |
  The required head and the delivered head both go as $N^2$, so they grow together. The required one may grow from ${{Hr}}$ to ${{Hu}}\,\text{m}$, a factor of ${{Hu}}/{{Hr}} \approx {{k:4}}$, and the pressure rise grows by the same factor:

  $${{dp0}} \times {{k:4}} \approx {{dp:3}}\,\text{bar}$$

  The speed only goes up by $\sqrt{ {{k:3}} }$, about ${{spct:2}}\%$, but the power goes as its cube, so the turbine has to find ${{ppct:2}}\%$ more. To go beyond this you'd have to help the inlet, with a better inducer, a boost pump or more pressure in the tank.
```

## Tanks and pressurization

We now have most of the answer to the question from the start. The tanks of a pump-fed stage are pressurized, to roughly 2 to 4 bar, and there are three separate reasons for it.

1. **NPSH.** The pressure gives the pump inlet its margin above the vapor pressure.
2. **Stiffness.** Internal pressure puts the thin tank walls in tension, and a wall in tension resists buckling under thrust and bending loads. A sealed soda can is hard to crush for the same reason, and an open one is easy.
3. **Replacing the propellant.** The liquid is draining out at hundreds of liters per second, and the ullage is growing by the same volume. If gas didn't flow in to fill it, the pressure would collapse.

Where does all that gas come from? There are two sources in use.

The first is **stored helium**. It's inert and it's light, and it's carried at high pressure in composite-overwrapped pressure vessels (COPVs), which are often put inside the cryogenic propellant itself, because cold gas is denser and more of it fits in a bottle. The drawbacks are that helium is expensive and scarce, and that the bottles are a known hazard. The failure of a COPV inside the oxygen tank was blamed for the loss of a Falcon 9 on the pad in 2016.

The second is **[[autogenous-pressurization]]**, which means the propellant pressurizes its own tank. A little of it is tapped off after the pump, warmed to a gas in a heat exchanger on the engine, and sent back up to the tank it came from, oxygen into the oxygen tank and methane into the methane tank. The Space Shuttle's external tank worked this way, and so does Starship. There's no helium to carry or to buy, and on Mars, where there isn't any to be had, that matters a great deal.

How much gas does it take? At the end of the burn the liquid is gone and the whole tank is ullage, so we want the mass of gas that fills a volume $V$ at pressure $p$ and temperature $T$. The [[ideal-gas-law]] is $pV = nR_uT$, with $n$ the number of moles, and the mass is $n$ times the molar mass $\mathcal{M}$. So

$$m = \frac{p\,V\,\mathcal{M}}{R_u\,T}$$

Read what it says about the choice of gas. The mass goes up with $\mathcal{M}$ and down with $T$, so a light gas and a hot gas both save mass. Helium, with $\mathcal{M} = 4\,\text{g/mol}$, is far ahead of oxygen at 32 or methane at 16 in mass for a given volume. Warming the autogenous gas narrows the difference, but it doesn't close it.

```problem
id: pressurant-mass
level: 2
cases:
  - {gas: helium, Mg: 4}
  - {gas: gaseous oxygen, Mg: 32}
  - {gas: gaseous methane, Mg: 16}
params:
  V: {range: [100, 800], step: 50}
  p: {range: [2, 4], step: 0.5}
  T: {range: [200, 450], step: 25}
derived:
  m: p * 1e5 * V * Mg / 1000 / (Ru * T)
prompt: |
  At the end of a burn, a tank of ${{V}}\,\text{m}^3$ is filled entirely with {{gas}} at ${{p}}\,\text{bar}$ and an average temperature of ${{T}}\,\text{K}$. What mass of pressurant is in the tank, in kg?
answer: m
unit: kg
solution: |
  Use the ideal gas law for the mass, with the pressure in pascals and the molar mass in kilograms per mole:

  $$m = \frac{pV\mathcal{M}}{R_u T} = \frac{ {{p}}\times10^5 \times {{V}} \times {{Mg}}\times10^{-3}}{8.314 \times {{T}}} \approx {{m:3}}\,\text{kg}$$

  The stage carries this gas all the way to burnout, so it counts against $\Delta v$ just as dry mass does.
```

```problem
id: why-pressurize
type: self
level: 1
prompt: |
  A pump-fed stage still pressurizes its tanks to a few bar. Give three reasons why.
rubric:
  - Keeps the liquid at the pump inlet above its vapor pressure (NPSH), preventing cavitation
  - Stiffens thin tank walls against buckling under thrust and bending loads
  - Replaces the volume of propellant drained, so that the tank pressure does not collapse during the burn
solution: |
  The first reason is NPSH. Pressure on the liquid keeps the pump inlet above the vapor pressure, so the pump doesn't cavitate. The second is structural. Internal pressure puts the thin walls in tension, and that lets them carry compressive and bending loads they'd otherwise buckle under. The third is that the volume the liquid leaves behind has to be refilled with gas all the time, or the ullage pressure would fall as fast as the liquid drains.
```

```problem
id: gas-for-the-tanks
level: 3
params:
  Vo: {range: [60, 140], step: 10}
  Vf: {range: [40, 100], step: 10}
  p: {choice: [2.5, 3, 3.5]}
  b: {range: [2, 4.5], step: 0.5}
  To: {range: [350, 450], step: 25}
  Tf: {range: [300, 400], step: 25}
  hx: {range: [40, 100], step: 10}
derived:
  Vt: Vo + Vf
  mhe: p * 1e5 * Vt * 0.004 / (8.314 * 220)
  mb: 1 + b
  he: mhe * mb
  mo: p * 1e5 * Vo * 0.032 / (8.314 * To)
  mm: p * 1e5 * Vf * 0.016 / (8.314 * Tf)
  au: mo + mm + hx
  gain: he - au
require: [abs(gain) > 25, Vf < Vo, Vf > 0.6 * Vo]
prompt: |
  At the end of its burn a methane stage has ${{Vo}}\,\text{m}^3$ of empty oxygen tank and ${{Vf}}\,\text{m}^3$ of empty methane tank, all of it full of gas at ${{p}}\,\text{bar}$. There are two proposals for where the gas comes from.

  Helium would end up at about $220\,\text{K}$ in both tanks. It has to be carried in bottles, and those weigh ${{b}}\,\text{kg}$ for every kilogram of helium.

  Or each tank could be filled with the vapor of its own propellant, oxygen at ${{To}}\,\text{K}$ in one ($32\,\text{g/mol}$) and methane at ${{Tf}}\,\text{K}$ in the other ($16\,\text{g/mol}$). The heat exchangers and pipes for that weigh ${{hx}}\,\text{kg}$.

  How many kilograms lighter is the stage at burnout if it uses its own propellants? Make the answer negative if helium is lighter.
answer: gain
unit: kg
abs: 8
hints:
  - For each proposal, add up everything that's still aboard when the propellant is gone.
  - $m = pV\mathcal{M}/(R_uT)$ for each gas, with $\mathcal{M}$ in kg/mol.
solution: |
  What counts is what's aboard at burnout: the gas, and whatever it took to supply it. Start with the helium. It fills both tanks, ${{Vt}}\,\text{m}^3$:

  $$m = \frac{pV\mathcal{M}}{R_uT} = \frac{ {{p}}\times10^5 \times {{Vt}} \times 0.004}{8.314 \times 220} \approx {{mhe:4}}\,\text{kg}$$

  With its bottles that's ${{mhe:4}} \times {{mb}} \approx {{he:3}}\,\text{kg}$. (The bottles are empty by then, and still there.)

  The other way, the oxygen tank holds

  $$\frac{ {{p}}\times10^5 \times {{Vo}} \times 0.032}{8.314 \times {{To}} } \approx {{mo:4}}\,\text{kg}$$

  of oxygen, and the same sum for the methane tank gives ${{mm:4}}\,\text{kg}$. With the hardware it comes to ${{au:4}}\,\text{kg}$.

  So the stage with its own propellants' vapor is lighter by about ${{gain:.0f}}\,\text{kg}$ (if that's negative, you'd carry helium). The two are often close, because helium is a very light gas in a heavy bottle. That's why the choice usually turns on something else, such as what helium costs, whether it can be bought where you're going, and how much you trust the bottles.
```

```problem
id: thin-walls-reply
type: self
level: 3
prompt: |
  A colleague writes: "Our oxygen pump puts out 300 bar. Next to that, the 3 bar in the tank is nothing. Let's drop the tank to 1 bar, make the walls a third as thick, and save half a ton."

  Late in the burn there's $1\,\text{m}$ of oxygen ($1{,}141\,\text{kg/m}^3$) above the pump, the thrust acceleration is $3.5\,g_0$, the line loses $0.3\,\text{bar}$ and the oxygen's vapor pressure is $1.0\,\text{bar}$. The pump requires $12\,\text{m}$ of NPSH.

  Write the reply you'd send. Give the number that settles it, say what else the pressure in the tank is doing, and name a change that really could bring the tank pressure down.
rubric:
  - At 1 bar the available NPSH is under 1 m against the 12 m required, so the pump cavitates (at 3 bar it's about 19 m)
  - The 300 bar at the outlet is made by the pump, and it can't make it if the liquid boils at the inlet
  - The pressure also stiffens the thin walls against buckling, so thinner walls at a lower pressure lose twice over
  - Names a real way down, such as colder oxygen with a lower vapor pressure, a better inducer or a boost pump
solution: |
  The 300 bar is what the pump gives the oxygen, and it can only do that to a liquid. What the tank has to guarantee is that a liquid arrives. Late in the burn the column adds $1{,}141 \times 3.5 \times 9.807 \times 1 \approx 0.39\times10^5\,\text{Pa}$, or 0.39 bar. With the tank at 1 bar the margin over the vapor pressure is $1 + 0.39 - 0.3 - 1.0 = 0.09\,\text{bar}$, which is $0.8\,\text{m}$ of oxygen. The pump requires 12. It would fill with vapor, and the engine would go with it. At 3 bar we have $2.09\,\text{bar}$, or 19 m. The least we could run at that moment is $1.34 + 1.0 + 0.3 - 0.39 = 2.25\,\text{bar}$ (the 1.34 is 12 m of oxygen written as a pressure), with no margin at all.

  The walls need the pressure too. It holds them in tension, so they don't buckle under the thrust, and a wall a third as thick needs that help more.

  If we want the tank pressure down, we have to bring the other terms down with it. Colder oxygen would do the most: chill it well below its boiling point and the 1.0 bar of vapor pressure nearly disappears, which is worth almost a bar in the tank. A boost pump or a better inducer would cut the 12 m. After that we'd still have to ask the structures people how little the walls can live with.
```

## Injectors

The propellant has left the pump at high pressure, and the last thing in its way is the [[injector]], the plate at the head of the chamber. The injector has three jobs. It meters each propellant through hundreds or thousands of small orifices, it breaks the liquid up into fine droplets, and it mixes the fuel with the oxidizer in the right proportion.

There's more than one way to do that. The F-1 used impinging jets, streams aimed to collide just off the face. The RS-25 uses coaxial elements, with the oxidizer in the center and the fuel around it, and in Raptor both propellants reach the injector already as gas. The [[pintle-injector]] is a different idea altogether. It has a single central post, the pintle, which sprays one propellant radially outward through a sheet of the other. It flew on the Apollo lunar descent engine and it's used on Merlin, and people like it because it's stable and because it can be throttled a long way down. The next lesson, [injection and ignition](lesson:injection-ignition), takes these elements apart properly.

The drawing shows a coaxial injector. Each propellant has its own manifold behind the face, and each element joins the two manifolds to the chamber, with oxygen coming down the hollow post in the middle and fuel through the narrow ring around it.

::figure[A coaxial injector. Every element on the face is an oxidizer post with a fuel gap around it. In section, the two manifolds sit one behind the other and each feeds its own passage, so the propellants don't meet until they're in the chamber.]{src="figures/turbopumps-feed-injector.svg" alt="Left: the face of a coaxial injector seen from the chamber, a disk carrying 61 elements in concentric rings, each a small oxidizer orifice surrounded by a ring-shaped fuel gap. Right: one element in section. Oxidizer flows from its manifold down a hollow post; fuel flows from a second manifold into the gap around the post; both leave through the face plate and mix in the chamber."}

Let's work out how much goes through one orifice. In the manifold the liquid is nearly at rest. Across the orifice its pressure falls by $\Delta p_{\text{inj}}$, which is the drop from the manifold to the chamber, and Bernoulli's equation says that the lost pressure turns up as kinetic energy:

$$\tfrac12\rho v^2 = \Delta p_{\text{inj}} \qquad\text{so}\qquad v = \sqrt{\frac{2\,\Delta p_{\text{inj}}}{\rho}}$$

That's the speed of the jet. The mass flow through a hole of area $A$ is the density times the area times the speed, $\rho A v$, which is $\rho A\sqrt{2\Delta p_{\text{inj}}/\rho} = A\sqrt{2\rho\,\Delta p_{\text{inj}}}$.

I've cheated a little, because a real jet doesn't fill the hole. It narrows just past the sharp edge, and it loses a bit to friction on the way through. Both effects are swept into one measured number, the discharge coefficient $C_d$, which is typically somewhere between about 0.6 and 0.9:

$$\dot m = C_d A\sqrt{2\rho\,\Delta p_{\text{inj}}}$$

The part of this that matters for what comes next is the square root. To double the flow through a given injector you have to quadruple the drop across it.

:::think
The pumps hold the pressure in the manifold steady, and the chamber pressure rises by a small amount $\delta p_c$. By what fraction does the flow change? Once you have it, ask what it says about how to choose $\Delta p_{\text{inj}}$.

```formula
lhs: \frac{\delta\dot m}{\dot m}
answer: -dpc / (2 * dpi)
vars: [dpc, dpi]
symbols: {dpc: \delta p_c, dpi: '\Delta p_{\text{inj}}'}
catch:
  - answer: dpc / (2 * dpi)
    say: The size is right. The chamber is pushing back harder now, so does more come through or less?
  - answer: -dpc / dpi
    say: That's the fractional change in the pressure drop. The flow goes as its square root.
  - answer: -sqrt(dpc / dpi)
    say: The flow goes as the root of the whole drop. You want the small change in it, so differentiate.
```

---

The drop is $\Delta p_{\text{inj}} = p_{\text{man}} - p_c$, and the pumps are holding $p_{\text{man}}$, so if the chamber pressure rises by $\delta p_c$ the drop falls by exactly that much: $\delta(\Delta p_{\text{inj}}) = -\delta p_c$.

Now for the flow. When something goes as a square root, a small fractional change in what's under the root gives half that fractional change outside it. (Differentiate $\dot m = k\,\Delta p^{1/2}$ to get $\delta\dot m = \tfrac12 k\,\Delta p^{-1/2}\,\delta(\Delta p)$, and divide by $\dot m$.) So $\delta\dot m/\dot m = \tfrac12\,\delta(\Delta p_{\text{inj}})/\Delta p_{\text{inj}}$, and putting in the change in the drop,

$$\frac{\delta \dot m}{\dot m} = -\frac{\delta p_c}{2\,\Delta p_{\text{inj}}}$$

The minus sign says that a rise in chamber pressure *reduces* the flow, and on its own that's harmless. What matters is the $\Delta p_{\text{inj}}$ underneath. If the injector drop is small, a modest wobble in the chamber makes a large change in the flow. A change in flow changes the rate of heat release, which changes the chamber pressure again, and now we have a feedback loop. The way to weaken it is a large $\Delta p_{\text{inj}}$.
:::

```problem
id: injector-stiffness
type: expression
level: 2
vars: {dpc: [1, 10], dpi: [5, 40]}
symbols: {dpc: \delta p_c, dpi: '\Delta p_{\text{inj}}'}
lhs: \left|\frac{\delta\dot m}{\dot m}\right|
catch:
  - {answer: dpc / dpi, say: "That's how much the drop changes. The flow follows its square root."}
prompt: |
  The chamber pressure rises by a small amount $\delta p_c$ while the pressure in the injector manifold stays fixed. The injector pressure drop is $\Delta p_{\text{inj}}$. Write the *magnitude* of the fractional change in propellant flow, $|\delta\dot m/\dot m|$.
answer: dpc / (2 * dpi)
answerTex: \frac{\delta p_c}{2\,\Delta p_{\text{inj}}}
solution: |
  The flow goes as $\sqrt{\Delta p_{\text{inj}}}$, so a small fractional change in the drop gives half that fractional change in the flow. The manifold is held fixed, so the drop falls by just what the chamber rises, and $\delta\dot m/\dot m = \tfrac12\,\delta(\Delta p_{\text{inj}})/\Delta p_{\text{inj}} = -\delta p_c/(2\Delta p_{\text{inj}})$. Its magnitude is

  $$\left|\frac{\delta\dot m}{\dot m}\right| = \frac{\delta p_c}{2\,\Delta p_{\text{inj}}}$$

  Double the injector drop and the flow responds half as much. You pay for it with a higher pump pressure and more pump power.
```

```problem
id: drill-it-out
level: 3
params:
  pc: {range: [80, 120], step: 5}
  s: {range: [22, 34], step: 2}
  d1: {range: [1.5, 3], step: 0.1}
  n: {range: [400, 900], step: 50}
derived:
  dp1: round(pc * s / 100)
  dp2: 0.15 * pc
  q: dp1 / dp2
  d2: d1 * q^0.25
  save: dp1 - dp2
prompt: |
  An engine runs at a chamber pressure of ${{pc}}\,\text{bar}$, and its oxygen goes in through ${{n}}$ identical holes, each ${{d1}}\,\text{mm}$ across, with a drop of ${{dp1}}\,\text{bar}$ across them. The oxygen pump is at its limit. Someone suggests drilling the holes out, so that the same flow gets through with less pressure behind it.

  You're willing to let the injector get softer, but not softer than the usual lower limit of 15% of the chamber pressure. What's the largest hole you'd allow, in millimeters? Give it to a hundredth.
answer: d2
unit: mm
tolerance: 0.008
hints:
  - The flow through each hole has to stay what it was, and so does the chamber pressure. What does that say about $A\sqrt{\Delta p_{\text{inj}}}$?
  - The area goes as the square of the diameter.
solution: |
  The limit fixes the new drop, at $0.15 \times {{pc}} = {{dp2}}\,\text{bar}$. The flow has to stay the same, and $\dot m = C_dA\sqrt{2\rho\,\Delta p_{\text{inj}}}$, so $A\sqrt{\Delta p_{\text{inj}}}$ can't change. The area is proportional to $d^2$, so $d^2\sqrt{\Delta p_{\text{inj}}}$ can't either:

  $$d = {{d1}} \times \left(\frac{ {{dp1}} }{ {{dp2}} }\right)^{1/4} \approx {{d2:.2f}}\,\text{mm}$$

  It doesn't take much of a drill. The pump gets ${{save}}\,\text{bar}$ back for a few tenths of a millimeter, and by the same rule a hole drilled slightly too big takes the stiffness down much faster than you'd think: 5% on the diameter is about 18% off the drop. The number of holes doesn't matter, as long as you drill them all.
```

## Instability and other hazards

We just found that the flow through the injector answers a disturbance in the chamber by

$$\frac{\delta \dot m}{\dot m} = -\frac{\delta p_c}{2\,\Delta p_{\text{inj}}}$$

and that the flow then changes the chamber pressure in its turn. [[combustion-instability]] is a loop like that one growing without limit. It comes in two kinds, and they're very different in how fast they are and in how much damage they do.

The *low-frequency* kind is called "chugging". It runs at tens to hundreds of hertz, and it's the chamber and the feed lines pushing on each other through the injector, which is the loop we've been describing. The cure is the one the formula suggests, a large injector drop, which engineers call a stiff injector. Designers typically choose $\Delta p_{\text{inj}} \approx 15$ to $20\%$ of $p_c$. It has to be paid for at the pump, so nobody makes it bigger than they need to.

The *high-frequency* kind doesn't involve the feed system at all. The combustion couples with the acoustic modes of the chamber itself, at frequencies in the kilohertz. This one is the engine-killer. The oscillating gas scours away the cool boundary layer that protects the wall, and it can melt an injector in a fraction of a second.

What sets the frequency? The mode that usually gives trouble is the first tangential one, in which a pressure crest swings around and around the chamber. We can get most of the answer without solving anything. The crest travels at about the speed of sound in the hot gas, $a$, and one trip around a chamber of diameter $D$ is a circumference, $\pi D$. So the period should be of the order of $\pi D/a$ and the frequency of the order of $a/(\pi D)$. The exact result is

$$f \approx 1.84\,\frac{a}{\pi D}$$

The factor 1.84 comes from solving the wave equation in a circular cylinder, and I won't do that here (it's the first zero of the derivative of the Bessel function $J_1$). For a chamber half a meter across with $a \approx 1{,}200\,\text{m/s}$, that's $1.84 \times 1{,}200/(\pi \times 0.5) \approx 1{,}400\,\text{Hz}$, or about 1.4 kHz.

Nobody has a reliable way to predict from the drawings whether an engine will do this, and the history shows it. The F-1 needed on the order of two thousand full-scale tests, with small bombs set off in the chamber to provoke an instability on purpose, before baffles on its injector face made it reliably stable. Why burning can feed a wave at all, and how the F-1 was cured, are in [injection and ignition](lesson:injection-ignition).

The feed system has two more hazards of its own. The first is **water hammer**, the pressure spike you get when a valve stops a moving column of liquid. The liquid can't all stop at once. The news that the valve has closed travels back up the line as a pressure wave at the speed of sound in the liquid, which I'll call $a$ again, and the liquid stops as the wave reaches it.

:::think
The liquid has density $\rho$ and was moving at $v$. How far does the pressure at the valve jump? Think about how much liquid the wave stops in one second, and what force it takes to stop it.

```formula
lhs: \Delta p
answer: rho * a * v
vars: [rho, a, v]
symbols: {rho: \rho}
catch:
  - answer: rho * v^2 / 2
    say: That's Bernoulli, for a stream that flows steadily up to an obstacle. Here the flow isn't steady. A whole column is being stopped, one slice after another.
  - answer: rho * v^2
    say: That counts the liquid that would have gone through the valve in a second. The wave runs back up the pipe much faster than that.
  - answer: rho * a^2
    say: That stops the liquid from the speed of sound. It was only moving at v.
```

---

In each second the wave brings to rest a length $a$ of the column. Per unit area of pipe that length holds a mass $\rho a$, and since it was moving at $v$ it loses a momentum $\rho a\,v$. Momentum lost per second per unit area is a pressure, so

$$\Delta p \approx \rho\,a\,v$$

(The wave is much faster than the liquid, so I've ignored the distance the liquid itself moves in that second.)
:::

For liquid oxygen stopped from a few meters per second that comes to tens of bar, so the valves are made to close slowly.

The second is **pogo**. The vehicle's structure vibrates along its length, the vibration makes the pressure at the pump inlet rise and fall, and the thrust follows the pressure and shakes the structure again.

And there's starting the engine at all, which is a carefully ordered sequence of its own. The pumps are chilled down first, so the propellant doesn't boil when it meets warm metal. Then the turbine is spun up, the propellants are lit, and the thrust is raised, with every valve timed so that neither propellant collects in the chamber before there's a flame to burn it.

```problem
id: tangential-mode
level: 2
params:
  D: {range: [0.3, 1.0], step: 0.05}
  T: {range: [3200, 3600], step: 50}
  gam: {choice: [1.15, 1.2, 1.25]}
  M: {range: [13, 24], step: 1}
derived:
  a: sqrt(gam * Ru * T / (M / 1000))
  f: 1.841 * a / (pi * D)
prompt: |
  An engine is about to have its first long firing, and the test crew wants to know what to listen for. If the chamber starts to scream, it will most likely be in the mode where a pressure crest swings around it. The chamber is ${{D}}\,\text{m}$ across and holds gas at ${{T}}\,\text{K}$ with $\gamma = {{gam}}$ and a molar mass of ${{M}}\,\text{g/mol}$. At what frequency should they expect it, in hertz?
answer: f
unit: Hz
hints:
  - The crest travels at the speed of sound in the hot gas, and [compressible flow](lesson:compressible-flow) has the formula for that, $a = \sqrt{\gamma R_u T/\mathcal{M}}$, with $\mathcal{M}$ in kg/mol.
solution: |
  First the speed of sound in the hot gas, with the molar mass turned into kilograms per mole:

  $$a = \sqrt{\frac{ {{gam}} \times 8.314 \times {{T}} }{ {{M}}\times10^{-3} }} \approx {{a:4}}\,\text{m/s}$$

  Then the mode, which is roughly one trip around the circumference at that speed. With the factor to one more figure, 1.841, it's

  $$f \approx \frac{1.841 \times {{a:4}} }{\pi \times {{D}} } \approx {{f:3}}\,\text{Hz}$$

  A mode near a kilohertz means hundreds or thousands of pressure cycles every second, each one driving heat into the wall, and that's why high-frequency instability does its damage so quickly.
```


:::recap
- Pumps are sized by head, $H = \Delta p/(\rho g_0)$, and the head per stage is set by the tip speed ($g_0H \approx \psi u^2$). Low-density hydrogen needs a very large head, so it needs fast pumps with several stages.
- Cavitation begins where the local pressure falls below the vapor pressure. The available NPSH, $(p_{\text{ull}} + \rho a h - \Delta p_{\text{loss}} - p_v)/(\rho g_0)$, must exceed what the pump requires, and this is often hardest late in the burn.
- Tanks run at a few bar to provide NPSH, to stiffen the walls and to refill the drained volume. The gas is stored helium or autogenous gas, with mass $m = pV\mathcal{M}/(R_uT)$.
- The injector meters, atomizes and mixes the propellants, with $\dot m = C_d A\sqrt{2\rho\,\Delta p_{\text{inj}}}$. An injector drop of 15 to 20% of $p_c$ keeps the coupling with the feed system weak, since $\delta\dot m/\dot m = -\delta p_c/(2\Delta p_{\text{inj}})$.
- High-frequency instability couples combustion to the acoustics of the chamber at kilohertz frequencies and can destroy an engine in under a second.
:::
