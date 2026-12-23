---
id: design-an-engine
title: "Project: Size a Methane–Oxygen Engine"
summary: Start from one thrust requirement, choose a mixture ratio, a chamber pressure and an expansion ratio for
  a methane–oxygen engine, and work out the engine those choices give you.
kind: project
minutes: 105
prereqs:
  - nozzle-performance
  - combustion
  - engine-cycles
exercises:
  - nozzle-performance
  - combustion
  - engine-cycles
  - newtons-laws
objectives:
  - Go from a thrust requirement to the mass flow, throat area and exit area, and back again
  - Predict the sea-level and vacuum $I_{sp}$ for a chosen expansion ratio
  - Choose a chamber pressure and an expansion ratio that respect flow separation, the room there is and the power of the pumps
  - Refit a chamber for vacuum, and work out what the upper stage then asks of the engine
  - Explain each design choice and what it cost
practice:
  - finish-the-chain
  - room-for-seven
  - what-the-pumps-allow
  - pick-the-bell
  - same-chamber-upstairs
  - design-review
terms:
  - design-point
  - sea-level-isp
  - nozzle-exit-area
  - parametric-design
notes: "Guided project with ::::step blocks and the engine-workbook widget (inputs: thrust and where it is
  quoted, p_c, O/F, ε; ambient fixed at sea level; outputs: T_c/M/γ, c*, C_F SL/vac, Isp SL/vac, mdot, D_t, D_e,
  p_e, separation check). Step 4 auto-ticks on engine-sl-attached (SL, p_e ≥ 0.4 p_a, ideal SL Isp ≥ 330 s).
  Problems exercise the same relations with parameters."
---

An engine design starts from very little. Somebody hands you a requirement, which is a thrust and the place where that thrust is wanted, and that's all you get. How hot the chamber runs, how fast the exhaust leaves, how big the throat has to be and how wide the bell ends up all follow from a handful of choices that you make, fed through relations we've already derived.

In this project you make those choices for an engine that burns methane and oxygen. You'll pick a mixture ratio, a chamber pressure and an expansion ratio, and out of one thrust requirement will come a mass flow, a throat that a dinner plate would cover and a nozzle exit about as wide as a doorway. Then you'll check that the thing works at sea level, make a second version for vacuum, and say why you chose what you chose.

There's no single right answer here. Raptor, the BE-4 and every other methane engine are different answers to roughly this exercise, reached under many more constraints than I'm going to put on you.

## The chain of relations

Nothing in this project is new physics. Every relation comes from [nozzle performance](lesson:nozzle-performance) or [combustion](lesson:combustion). What we haven't done yet is line them up so that each one feeds the next, and the drawing shows the order. I'll go through it box by box and say where each relation comes from, so you don't have to go back and look.

::figure[The design chain. You make your choices in the first two boxes, and the thrust you were asked for comes in at the third. The check at the end sends you around again if the nozzle would separate or wouldn't fit.]{src="figures/design-an-engine-chain.svg" alt="The design chain as four boxes connected left to right. 1, the gas: you choose the mixture ratio O/F, and it gives the chamber temperature, the molar mass, gamma and c-star. 2, the nozzle: you choose the expansion ratio and the chamber pressure, and with gamma they give the ratio of exit pressure to chamber pressure and the thrust coefficient, in vacuum and at the ambient pressure. 3, performance and size: the requirement comes in, which is the thrust, and with c-star, the thrust coefficient and the chamber pressure it gives the specific impulse, the throat area, the mass flow and the exit area. 4, the check: is the exit pressure at least 0.4 times the ambient pressure, and does the exit fit? If not, go back to the nozzle, change the expansion ratio or the chamber pressure, and go around again."}

We start with the gas, in box 1. The propellants are settled, so the only thing left to choose about the combustion is the [[mixture-ratio]], the kilograms of oxygen that go in for each kilogram of methane. That one number fixes the chamber temperature $T_c$, the mean molar mass $\mathcal{M}$ of what comes out of the flame and, in our model, an effective $\gamma$. (It's a little below the gas's own $\gamma$, which is about 1.15 to 1.25 for hot exhaust, because it also counts the heat the products give back as they recombine in the nozzle.) Those three together set the [[characteristic-velocity]]:

$$c^* = \frac{\sqrt{R\,T_c}}{\Gamma}, \qquad R = \frac{8{,}314.5}{\mathcal{M}}\ \text{J/(kg·K)}, \qquad \Gamma = \sqrt{\gamma}\left(\frac{2}{\gamma+1}\right)^{\frac{\gamma+1}{2(\gamma-1)}}$$

Remember what $c^*$ is for. It's defined by the flow a chamber pushes through its throat, $\dot m = p_c A_t/c^*$, so a chamber with a high $c^*$ holds its pressure on fewer kilograms a second. The gas comes into the formula in two places. One is $\sqrt{R\,T_c}$, which sets the speed of the molecules. The other is $\Gamma$, a function of $\gamma$ and nothing else, which comes from the choked flow at the throat. A hot gas of light molecules has a high $c^*$, and that's the whole argument of the combustion lesson packed into one symbol.

Box 2 is the nozzle. The first thing to choose here is the [[expansion-ratio]] $\varepsilon = A_e/A_t$, and with $\gamma$ it fixes two things: the exit pressure ratio $p_e/p_c$ and the vacuum [[thrust-coefficient]] $C_{F,\text{vac}}$. Both come out of the [area–Mach relation](lesson:nozzle-flow), which has to be solved numerically for the exit Mach number. The workbook below does that for you, and wherever a problem needs these two numbers I'll hand them to you.

Those are figures for a nozzle firing into nothing. On the pad there's air, at a pressure $p_a$, and it pushes back on the exit with a force $p_a A_e$. How much does that take off the thrust coefficient? The coefficient is the thrust divided by $p_c A_t$, so we divide the lost force by the same thing, and get $p_a A_e/(p_c A_t) = \varepsilon\,p_a/p_c$. So

$$C_F = C_{F,\text{vac}} - \varepsilon\,\frac{p_a}{p_c}$$

That brings in the other choice you make in this box, the [[chamber-pressure]] $p_c$. Look at the penalty for a moment, because most of the project turns on it. It grows with the size of the bell and shrinks as the chamber pressure goes up.

Box 3 turns all this into an engine. The thrust $F$ that was asked for goes in, and four things come out:

$$I_{sp} = \frac{c^*\,C_F}{g_0}, \qquad A_t = \frac{F}{C_F\,p_c}, \qquad \dot m = \frac{p_c A_t}{c^*}, \qquad A_e = \varepsilon A_t$$

There's less here than it looks. All four follow from the two definitions, $F = C_F\,p_c A_t$ and $\dot m = p_c A_t/c^*$. The second one is the mass flow as it stands. Turn the first around, dividing both sides by $C_F\,p_c$, and you have the throat area. And if you divide the first by the second, the $p_c A_t$ cancels and you're left with the effective exhaust velocity, $F/\dot m = c^* C_F$. That's the chamber's contribution times the nozzle's, and dividing it by $g_0$ gives the $I_{sp}$. The exit area is just the definition of $\varepsilon$.

:::think
What has to fit on the vehicle is the exit's diameter. Write $D_e$ in terms of the thrust you were asked for and the choices you've made.

```formula
lhs: D_e
answer: sqrt(4 * eps * F / (pi * CF * pc))
vars: [eps, F, CF, pc]
symbols: {eps: \varepsilon, CF: C_F, pc: p_c}
catch:
  - answer: sqrt(4 * F / (pi * CF * pc))
    say: That's the throat. How much more area does the exit have?
  - answer: eps * sqrt(4 * F / (pi * CF * pc))
    say: The expansion ratio compares areas. What does that do to the diameters?
  - answer: eps * F / (CF * pc)
    say: That's the area of the exit. What diameter does a circle of that area have?
```

---

The throat area is $F/(C_F\,p_c)$, the exit area is $\varepsilon$ times that, and a circle of area $A_e$ has a diameter $\sqrt{4A_e/\pi}$:

$$D_e = \sqrt{\frac{4\,\varepsilon F}{\pi\,C_F\,p_c}}$$

Everything is under the square root, so sizes move slowly. An engine with four times the thrust has an exit twice as wide.
:::

Box 4 is the check, and it's what stops us from making the bell as big as we like. A nozzle that over-expands too far at sea level suffers [[flow-separation]]: the exhaust comes away from the wall inside the bell. A common rule of thumb, due to Summerfield, puts the onset at roughly $p_e \approx 0.25$ to $0.4\,p_a$. I'll take the cautious end and use $p_e \geq 0.4\,p_a$ as our design limit.

:::think
Look at boxes 2 and 3. Suppose we double $p_c$ but keep $F$, $\varepsilon$ and the propellants the same. What happens, roughly, to the throat area, the mass flow and the vacuum $I_{sp}$?

---

The throat is the easy one. $A_t = F/(C_F p_c)$, so doubling $p_c$ about halves the throat area, and the engine gets a good deal smaller for the same thrust.

The vacuum $I_{sp}$ doesn't move. In our model $c^*$ hardly depends on pressure, and $C_{F,\text{vac}}$ depends only on $\varepsilon$ (and $\gamma$), so their product stays where it was. The mass flow is $\dot m = F/(I_{sp}\,g_0)$, so it doesn't move either if the thrust is quoted in vacuum, and it falls a little if the thrust is quoted at sea level.

What does get better is the performance at sea level. The penalty $\varepsilon p_a/p_c$ halves. And $p_e$ doubles along with $p_c$, so the nozzle can carry a larger $\varepsilon$ before the flow separates. This is the main reason the designers of first-stage engines go after high chamber pressures.
:::

## The chain, once through by hand

Before you touch the workbook I want to run the whole chain once on paper, so that you know what's behind every number it shows you.

:::example[A 1 MN sea-level engine]
Size a methane–oxygen engine for $1{,}000\,\text{kN}$ at sea level, with $p_c = 200\,\text{bar}$, O/F $= 3.6$ and $\varepsilon = 25$. At O/F 3.6 the model gives $T_c = 3{,}678\,\text{K}$, $\mathcal{M} = 22.4\,\text{g/mol}$ and $\gamma = 1.128$. For $\varepsilon = 25$ and this $\gamma$, the area–Mach relation gives $p_e/p_c = 4.91\times10^{-3}$ and $C_{F,\text{vac}} = 1.915$.

---

The thrust sets the size, but we can't use it until we know $C_F$ and $c^*$, and those come from the nozzle and the gas. So we go down the chain in order, and the gas comes first. Its specific gas constant is $R = 8{,}314.5/22.4 = 371.2\,\text{J/(kg·K)}$. For $\Gamma$ we need the exponent, $(\gamma+1)/(2(\gamma-1)) = 2.128/0.256 = 8.31$, and then $\Gamma = \sqrt{1.128}\,(2/2.128)^{8.31} = 1.062 \times 0.597 = 0.634$. So

$$c^* = \frac{\sqrt{371.2 \times 3{,}678}}{0.634} \approx \frac{1{,}168}{0.634} \approx 1{,}842\,\text{m/s}$$

Next the nozzle. In vacuum its thrust coefficient is 1.915, and at sea level the air takes off $\varepsilon\,p_a/p_c$, with $p_a = 1.013\,\text{bar}$:

$$C_F = 1.915 - 25 \times \frac{1.013}{200} = 1.915 - 0.127 = 1.788$$

Now we can have the specific impulse, $I_{sp} = c^* C_F/g_0$, once with each coefficient. At sea level it's $1{,}842 \times 1.788/9.807 = 336\,\text{s}$, and in vacuum $1{,}842 \times 1.915/9.807 = 360\,\text{s}$.

None of that has used the thrust yet. The thrust sets the size, through the throat. We want 1,000 kN on the pad, so it's the sea-level coefficient that goes in, and the pressure has to be in pascals, $200\,\text{bar} = 2\times10^7\,\text{Pa}$:

$$A_t = \frac{F}{C_F\,p_c} = \frac{10^6}{1.788 \times 2\times10^7} = 0.0280\,\text{m}^2$$

A circle of that area has a diameter $D_t = \sqrt{4A_t/\pi} = 18.9\,\text{cm}$. A dinner plate would cover it.

The mass flow is what the chamber pushes through that throat, $\dot m = p_c A_t/c^* = 2\times10^7 \times 0.0280/1{,}842 = 304\,\text{kg/s}$, about a third of a metric ton every second.

For the exit, $\varepsilon$ is a ratio of areas, so the diameters go as its square root: $D_e = D_t\sqrt{\varepsilon} = 18.9 \times 5 \approx 94\,\text{cm}$. And that's the doorway.

Last, the check. The exit pressure is $p_e = 4.91\times10^{-3} \times 200 = 0.98\,\text{bar}$. That's very nearly matched to sea level, far above our limit of $0.4\,p_a$, so the flow doesn't separate.

I should say that these are *ideal* figures. A real engine loses a few percent to friction, to the divergence of the flow leaving the nozzle and to incomplete combustion. Raptor's quoted sea-level $I_{sp}$ of about 327 s, at roughly 300 bar, is about 95% of what this model gives at that pressure.
:::

```problem
id: finish-the-chain
level: 1
cases:
  - {eps: 20, cfv: 1.887}
  - {eps: 25, cfv: 1.915}
  - {eps: 30, cfv: 1.937}
  - {eps: 35, cfv: 1.955}
params:
  md: {range: [200, 600], step: 20}
  pc: {range: [140, 280], step: 10}
derived:
  At: md * 1842 / (pc * 1e5)
  Dt: 100 * sqrt(4 * At / pi)
  pen: eps * 1.013 / pc
  cfs: cfv - pen
  F: cfs * pc * 1e5 * At / 1000
  ve: 1842 * cfs
prompt: |
  This one is half done, and you finish it.

  In the example the thrust was given and the flow came out. Here it's the other way around. Another team has a finished set of pumps that delivers ${{md}}\,\text{kg/s}$ of methane and oxygen and can hold a chamber at ${{pc}}\,\text{bar}$. The gas has $c^* = 1{,}842\,\text{m/s}$, and you'd like to use a nozzle with $\varepsilon = {{eps}}$, whose vacuum thrust coefficient is ${{cfv}}$.

  **First,** the throat has to be the size that holds the chamber at that pressure with that flow:

  $$A_t = \frac{\dot m\,c^*}{p_c} = \frac{ {{md}} \times 1{,}842 }{ {{pc}}\times10^5 } \approx {{At:4}}\,\text{m}^2$$

  which is a circle ${{Dt:3}}\,\text{cm}$ across.

  **Second,** the air on the pad takes $\varepsilon\,p_a/p_c = {{eps}} \times 1.013/{{pc}} \approx {{pen:3}}$ off the thrust coefficient.

  **Third,** what thrust would this engine give on the pad, in kilonewtons?
answer: F
unit: kN
hints:
  - Take the penalty off the vacuum coefficient first. Then go back to what a thrust coefficient is.
solution: |
  On the pad the thrust coefficient is ${{cfv}} - {{pen:3}} \approx {{cfs:4}}$, and the thrust is that times $p_c A_t$:

  $$F = C_F\,p_c A_t = {{cfs:4}} \times {{pc}}\times10^5 \times {{At:4}} \approx {{F:3}}\times10^3\,\text{N}$$

  or ${{F:3}}\,\text{kN}$.

  You didn't have to go through the throat at all. Since $p_c A_t = \dot m\,c^*$, the thrust is $\dot m\,c^*C_F$, and $c^*C_F = {{ve:4}}\,\text{m/s}$ is the exhaust velocity on the pad. The pumps' flow and that one number fix the thrust. The chamber pressure only came in through the penalty.
```

```problem
id: cstar-from-gas
level: 2
cases:
  - {of: 3.2, T: 3626, Mw: 21.27, g: 1.15}
  - {of: 3.6, T: 3678, Mw: 22.40, g: 1.128}
  - {of: 4.0, T: 3675, Mw: 23.31, g: 1.121}
derived:
  R: 8314.5 / Mw
  ex: (g + 1) / (2 * (g - 1))
  Gam: sqrt(g) * (2 / (g + 1)) ^ ex
  cs: sqrt(R * T) / Gam
prompt: |
  At O/F $= {{of}}$ the methane–oxygen model gives $T_c = {{T}}\,\text{K}$, $\mathcal{M} = {{Mw}}\,\text{g/mol}$ and $\gamma = {{g}}$. What is the characteristic velocity $c^*$?
answer: cs
unit: m/s
hints:
  - Start with the specific gas constant, $R = 8{,}314.5/\mathcal{M}$.
  - $\Gamma = \sqrt{\gamma}\,\big(2/(\gamma+1)\big)^{(\gamma+1)/(2(\gamma-1))}$. Keep four significant figures, because the exponent is large.
solution: |
  We need $c^* = \sqrt{R\,T_c}/\Gamma$, so we get $R$ first and then $\Gamma$. The specific gas constant is $R = 8{,}314.5/{{Mw}} = {{R:4}}\,\text{J/(kg·K)}$.

  For $\Gamma$, work out the exponent on its own. It's $(\gamma+1)/(2(\gamma-1)) = {{ex:4}}$, which is large, so keep four figures in what follows:

  $$\Gamma = \sqrt{ {{g}} } \times \left(\frac{2}{ {{g}} + 1}\right)^{ {{ex:4}} } \approx {{Gam:4}}$$

  Now put the two together:

  $$c^* = \frac{\sqrt{ {{R:4}} \times {{T}} }}{ {{Gam:4}} } = {{cs:4}}\,\text{m/s}$$
```

```problem
id: isp-from-cstar-cf
level: 1
quick: true
params:
  cs: {range: [1780, 1880], step: 10}
  cf: {range: [1.6, 2.05], step: 0.01}
derived:
  isp: cs * cf / g0
prompts:
  - |
    An engine has $c^* = {{cs}}\,\text{m/s}$ and, at its operating condition, $C_F = {{cf}}$. What is its specific impulse?
  - |
    The chamber delivers $c^* = {{cs}}\,\text{m/s}$ and the nozzle $C_F = {{cf}}$. What is $I_{sp}$, in seconds?
answer: isp
unit: s
solution: |
  The effective exhaust velocity is the chamber's $c^*$ times the nozzle's $C_F$, and dividing it by $g_0$ turns it into seconds:

  $$I_{sp} = \frac{c^* C_F}{g_0} = \frac{ {{cs}} \times {{cf}} }{9.807} \approx {{isp:4}}\,\text{s}$$
```

```problem
id: exit-diameter
level: 1
params:
  Dt: {range: [10, 40], step: 1}
  eps: {range: [10, 150], step: 5}
derived:
  De: Dt / 100 * sqrt(eps)
  Decm: Dt * sqrt(eps)
prompt: |
  A nozzle has a throat diameter of ${{Dt}}\,\text{cm}$ and an expansion ratio of ${{eps}}$. What is its exit diameter, in meters?
answer: De
unit: m
hint: $\varepsilon$ is a ratio of *areas*, so the diameters go as its square root.
solution: |
  The expansion ratio compares areas, $A_e = \varepsilon A_t$, and an area goes as the square of its diameter. So the diameter grows by only the square root of $\varepsilon$:

  $$D_e = D_t\sqrt{\varepsilon} = {{Dt}}\,\text{cm} \times \sqrt{ {{eps}} } = {{Decm:3}}\,\text{cm} = {{De:3}}\,\text{m}$$
```

```problem
id: throat-size
level: 2
params:
  F: {range: [200, 2500], step: 50}
  pc: {range: [80, 300], step: 10}
  cf: {range: [1.65, 1.85], step: 0.01}
  cs: {range: [1800, 1860], step: 10}
derived:
  At: F * 1000 / (cf * pc * 1e5)
  Dt: sqrt(4 * At / pi)
  Dtcm: 100 * Dt
  mdot: pc * 1e5 * At / cs
prompt: |
  An engine must give ${{F}}\,\text{kN}$ at sea level with $p_c = {{pc}}\,\text{bar}$. At sea level its $C_F = {{cf}}$, and $c^* = {{cs}}\,\text{m/s}$. What throat diameter does it need, in centimeters?
answer: Dtcm
unit: cm
hints:
  - $F = C_F\,p_c\,A_t$, with $p_c$ in pascals ($1\,\text{bar} = 10^5\,\text{Pa}$).
  - Then $D_t = \sqrt{4A_t/\pi}$.
solution: |
  The thrust is $F = C_F\,p_c\,A_t$, so we turn that around for the throat area. The thrust goes in as newtons and the pressure as pascals:

  $$A_t = \frac{F}{C_F\,p_c} = \frac{ {{F}}\times10^3 }{ {{cf}} \times {{pc}}\times10^5 } = {{At:4}}\,\text{m}^2$$

  A circle of that area has the diameter

  $$D_t = \sqrt{\frac{4 A_t}{\pi}} = {{Dt:3}}\,\text{m} = {{Dtcm:3}}\,\text{cm}$$

  We didn't need $c^*$ for the throat. It's what gives the mass flow through it, $\dot m = p_c A_t / c^* \approx {{mdot:3}}\,\text{kg/s}$.
```

```problem
id: sea-level-isp-calc
level: 2
cases:
  - {eps: 15, cfv: 1.848}
  - {eps: 20, cfv: 1.887}
  - {eps: 25, cfv: 1.915}
  - {eps: 30, cfv: 1.937}
  - {eps: 40, cfv: 1.969}
params:
  pc: {range: [120, 300], step: 10}
  cs: 1842
derived:
  pen: eps * 1.01325 / pc
  cfs: cfv - pen
  isps: cs * cfs / g0
  ispv: cs * cfv / g0
require: eps < 40 || pc >= 150
prompt: |
  A methane–oxygen engine with $c^* = {{cs}}\,\text{m/s}$ has a nozzle with $\varepsilon = {{eps}}$, whose vacuum thrust coefficient is ${{cfv}}$. It runs at $p_c = {{pc}}\,\text{bar}$. What is its sea-level [[sea-level-isp|specific impulse]]?
answer: isps
unit: s
hint: $C_{F,SL} = C_{F,\text{vac}} - \varepsilon\,p_a/p_c$, with $p_a = 1.013\,\text{bar}$.
solution: |
  First find what the air takes off the thrust coefficient. The penalty is $\varepsilon\,p_a/p_c = {{eps}} \times 1.013/{{pc}} \approx {{pen:3}}$, so at sea level

  $$C_{F,SL} = {{cfv}} - {{pen:3}} = {{cfs:4}}$$

  and the specific impulse is $c^*$ times that, over $g_0$:

  $$I_{sp,SL} = \frac{ {{cs}} \times {{cfs:4}} }{9.807} \approx {{isps:3}}\,\text{s}$$

  In vacuum the same engine gives ${{ispv:3}}\,\text{s}$. The difference is what it costs to have the atmosphere pressing on the exit area.
```

## Your sea-level engine

Here's the requirement. We want a first-stage engine that gives **1,000 kN at sea level**, for a booster that clusters nine of them inside a diameter of roughly 4.5 m. Nine engines in that circle, with room left between them for gimbaling and plumbing, means the exit of each one can be about **1.1 m** across and no more. (Change the requirement if you'd like a different engine, but write down what you chose.)

::widget{name="engine-workbook"}

::::step[Write down the requirement]
Set the workbook's thrust to your requirement, and make sure it's quoted at **sea level**. The condition an engine is designed for is called its [[design-point]], and for a first-stage engine that's the launch pad. The engine has to work there, and it spends its whole working life climbing out of the dense lower atmosphere.

::measure{id="thrust" label="Design thrust (sea level)" unit="kN"}
::::

::::step[Choose the mixture ratio]
Move O/F between 2.8 and 4.2 and watch what $c^*$ and the vacuum $I_{sp}$ do. They don't peak in the same place. In this model $c^*$ is highest near O/F 3.0 and the $I_{sp}$ near 3.4 to 3.5, because the nozzle's $C_F$ depends on the gas too, and both peaks sit well short of the stoichiometric ratio, which is about 4.0.

Now choose a value, and notice that you're pulled two ways. A higher O/F means denser propellant and smaller tanks. A lower one means a cooler, more fuel-rich chamber that's easier on hot metal. Real methane engines run at around 3.5 to 3.8.

Before you move on, check one value by hand. Take the $T_c$, $\mathcal{M}$ and $\gamma$ the workbook shows at your O/F, work out $c^*$ from them the way the example did, and see that it comes out within a few meters per second of the workbook's (the workbook shows rounded values).

::measure{id="of" label="Chosen O/F" unit=""}
::measure{id="cstar" label="c* at your O/F" unit="m/s"}
::::

::::step[Choose the chamber pressure]
Raise $p_c$ from 100 to 300 bar and leave everything else alone. The throat shrinks and the sea-level $I_{sp}$ climbs, while the vacuum $I_{sp}$ hardly changes, just as we worked out earlier. On this screen pressure looks free, and it isn't. What the workbook does *not* show you is the cost. The pump power grows with $\dot m\,\Delta p$ ([engine cycles](lesson:engine-cycles)), and the heat flux into the throat wall grows nearly as fast as $p_c$ does, as $p_c^{0.8}$ ([cooling](lesson:engine-cooling)).

So how much pressure you can have depends on the machinery that feeds the chamber:

| Engine | Cycle | Chamber pressure |
|---|---|---|
| Merlin | gas generator | about 100 bar |
| RS-25, RD-180 | staged combustion | about 200 to 260 bar |
| Raptor | full-flow staged combustion | around 300 bar |

Choose a pressure you think your engine cycle could deliver.

::measure{id="pc" label="Chosen chamber pressure" unit="bar"}
::::

::::step[Choose the expansion ratio]{auto="engine-sl-attached"}
Now size the nozzle for the pad. Increase $\varepsilon$ slowly and watch the sea-level $I_{sp}$. It climbs, reaches its best where the exit pressure equals the air's, $p_e = p_a$, and then falls again, because past that point the bell is expanding the gas below the pressure outside and the extra area is pushed on from the wrong side. Keep going and the separation check turns amber. The vacuum $I_{sp}$ rises the whole way. A booster engine spends most of its burn in thinning air, so real first-stage nozzles are usually made somewhat larger than the sea-level best, giving up a few seconds on the pad for more higher up, and the separation limit is how far they can go. Choose a value between the two. What you're after is an **attached** sea-level design with an ideal sea-level $I_{sp}$ of at least **330 s**. The workbook checks this step off by itself when it sees one.

If you can't get to 330 s, look at what's stopping you. At 100 bar the best attached nozzle has $\varepsilon$ of about 14 and gives about 319 s. Which control takes that limit away?

::measure{id="eps" label="Chosen expansion ratio" unit=""}
::measure{id="isp-sl" label="Ideal sea-level Isp" unit="s"}
::measure{id="isp-vac" label="Ideal vacuum Isp" unit="s"}
::::

```problem
id: min-pc-for-attached
level: 2
cases:
  - {eps: 15, pr: 0.009212}
  - {eps: 20, pr: 0.006456}
  - {eps: 25, pr: 0.004911}
  - {eps: 30, pr: 0.003932}
  - {eps: 40, pr: 0.002773}
derived:
  pmin: 0.4 * 1.01325 / pr
prompt: |
  For your gas ($\gamma = 1.128$), a nozzle with $\varepsilon = {{eps}}$ expands to $p_e/p_c = {{pr}}$. Using the design rule $p_e \geq 0.4\,p_a$ with $p_a = 1.013\,\text{bar}$, what is the lowest chamber pressure, in bar, at which this nozzle can fire at sea level without the flow separating?
answer: pmin
unit: bar
hint: The nozzle makes $p_e$ a fixed fraction of $p_c$, so the rule sets a lowest $p_c$.
solution: |
  The nozzle fixes the ratio $p_e/p_c$, so the exit pressure is $p_e = {{pr}}\,p_c$, and the rule says this can't be less than $0.4 \times 1.013\,\text{bar}$. Divide both sides by the ratio:

  $$p_c \geq \frac{0.4 \times 1.013}{ {{pr}} } = {{pmin:3}}\,\text{bar}$$

  The larger the nozzle, the higher the chamber pressure it demands. It's also why a sea-level engine can't be throttled too deeply ([throttling](lesson:throttling-gimbaling)): throttling down lowers $p_c$, and $p_e$ goes down with it.
```

::::step[Size the hardware]
Read off the mass flow and the throat and exit diameters, and see whether the exit fits inside the 1.1 m limit. If it doesn't, you have two ways to shrink it, a smaller $\varepsilon$ or a higher $p_c$. Which is the better remedy? Try both, and compare the $I_{sp}$ each one costs you.

Then check the workbook by hand. Compute $A_t = F/(C_F p_c)$ and $D_t$ from your own numbers, and make sure they agree with what it shows.

::measure{id="mdot" label="Mass flow" unit="kg/s"}
::measure{id="dt" label="Throat diameter" unit="cm"}
::measure{id="de" label="Exit diameter" unit="m"}
::::

```problem
id: room-for-seven
level: 3
cases:
  - {eps: 25, cfv: 1.915, pr: 0.004911}
  - {eps: 30, cfv: 1.937, pr: 0.003932}
  - {eps: 35, cfv: 1.955, pr: 0.003260}
params:
  B: {range: [3.8, 5], step: 0.1}
  T: {range: [5, 11], step: 0.5}
derived:
  D: B / 3.4
  Ae: pi * D ^ 2 / 4
  At: Ae / eps
  F: T / 7
  push: F / At
  air: eps * 0.1013
  pc: (push + air) / cfv
  bar: 10 * pc
  pe: bar * pr
require: bar > 125 && bar < 300
prompt: |
  A booster will have seven engines at its base, one in the middle and six in a ring around it. The base is ${{B:.1f}}\,\text{m}$ across, and no part of a nozzle may stick out beyond it. Each engine has to be able to swing on its gimbal, so the centers of neighboring engines must be at least 1.2 exit diameters apart.

  Together the seven have to give ${{T:.1f}}\,\text{MN}$ at sea level ($p_a = 1.013\,\text{bar}$). You've settled on $\varepsilon = {{eps}}$, which has a vacuum thrust coefficient of ${{cfv}}$.

  What's the lowest chamber pressure, in bar, that will do it?
answer: bar
unit: bar
tolerance: 0.03
hints:
  - How wide can one nozzle be? In a ring of six around one, each engine is as far from its neighbors in the ring as it is from the middle.
  - You have the exit area now, and so the throat. What pressure makes that throat give the thrust you need, on the pad?
solution: |
  The thrust can be had from a big engine at a low pressure or a small one at a high pressure, and what stops the engine from being big is the room. So start with the room.

  Six around one is a neat case, because the ring's radius is the same as the spacing of the engines in it, which is $1.2\,D_e$. From the middle of the base out to the far edge of a nozzle is $1.2\,D_e + 0.5\,D_e = 1.7\,D_e$, and that has to fit in half of ${{B:.1f}}\,\text{m}$:

  $$D_e = \frac{ {{B:.1f}} }{2 \times 1.7} = {{D}}\,\text{m}$$

  The exit area is then ${{Ae}}\,\text{m}^2$, and the throat is a ${{eps}}$th of it, $A_t \approx {{At}}\,\text{m}^2$.

  Each engine has to give ${{T:.1f}}/7 = {{F}}\,\text{MN}$ on the pad. Write the sea-level thrust with the air's share in it, $F = C_{F,\text{vac}}\,p_c A_t - p_a\,\varepsilon A_t$, and solve for the pressure:

  $$p_c = \frac{F/A_t + \varepsilon p_a}{C_{F,\text{vac}} } = \frac{ {{push}} + {{air}} }{ {{cfv}} } \approx {{pc:3}}\,\text{MPa}$$

  which is ${{bar:3}}\,\text{bar}$. The exhaust leaves at about ${{pe:.2f}}\,\text{bar}$, so it stays on the wall.

  A pressure like that has consequences. A gas generator engine runs at around 100 bar, so that cycle is probably out already, and all we were told was how wide the booster is.
```

```problem
id: what-the-pumps-allow
level: 3
params:
  F: {range: [800, 1500], step: 50}
  isp: {range: [325, 340], step: 1}
  of: {range: [3.4, 3.8], step: 0.1}
  pc: {range: [220, 300], step: 10}
  k: {range: [0.65, 0.85], step: 0.05}
derived:
  ve: isp * 9.807
  rho: (1 + of) / (of / 1141 + 1 / 422)
  sum: 1 + of
  dp: 1.6 * pc / 10
  md: F * 1000 / ve
  Pw: F * 1000 * dp * 1e6 / (ve * rho * 0.7)
  MW: Pw / 1e6
  T: round(MW * k, 1)
  dpm: T * 1e6 * ve * rho * 0.7 / (F * 1000) / 1e6
  pmax: dpm * 10 / 1.6
prompt: |
  The workbook lets you have any chamber pressure you like. The pumps don't. Let's find out what a chamber pressure costs in pump power, and then what a given engine can afford.
steps:
  - ask: |
      An engine has a thrust $F$ and an effective exhaust velocity $v_e$. Its pumps, with efficiency $\eta$, raise all of the propellant through a pressure rise $\Delta p$, and the propellant's average density is $\rho$. Write the power the pumps need.
    lhs: P
    answer: F * dp / (ve * rho * eta)
    vars: [F, dp, ve, rho, eta]
    symbols: {dp: \Delta p, ve: v_e, rho: \rho, eta: \eta}
    catch:
      - {answer: F * dp / (ve * rho), say: "That's what perfect pumps would need."}
      - {answer: F * dp * eta / (ve * rho), say: "Does a poor pump need more power than a perfect one, or less?"}
      - {answer: F * dp / (ve * eta), say: "Check the units. The work of pumping goes by volume, and you have kilograms."}
    hints:
      - Pushing a volume $V$ up through a pressure rise $\Delta p$ takes work $V\,\Delta p$. How many cubic meters go through each second?
    solution: |
      The flow is $\dot m = F/v_e$ kilograms a second, which is $F/(v_e\,\rho)$ cubic meters. Each cubic meter takes work $\Delta p$, and the shaft has to supply more than that because only a fraction $\eta$ of its work goes into the pressure:

      $$P = \frac{F\,\Delta p}{v_e\,\rho\,\eta}$$
  - ask: |
      Your engine is to give ${{F}}\,\text{kN}$ at sea level with an $I_{sp}$ of ${{isp}}\,\text{s}$, at a chamber pressure of ${{pc}}\,\text{bar}$. It burns ${{of:.1f}}\,\text{kg}$ of oxygen ($1{,}141\,\text{kg/m}^3$) for every kilogram of methane ($422\,\text{kg/m}^3$). The lines, the cooling channels and the injector all take their share of the pressure, so the pumps have to give 1.6 times the chamber pressure. Their efficiency is 0.7. How many megawatts do they need?
    answer: MW
    unit: MW
    tolerance: 0.03
    hints:
      - The density is that of the two liquids together. What volume do ${{of:.1f}}\,\text{kg}$ of oxygen and 1 kg of methane take up?
    solution: |
      The density comes first. ${{of:.1f}}\,\text{kg}$ of oxygen and $1\,\text{kg}$ of methane take up ${{of:.1f}}/1{,}141 + 1/422$ cubic meters between them, so

      $$\rho = \frac{ {{sum:.1f}} }{ {{of:.1f}}/1{,}141 + 1/422 } \approx {{rho:4}}\,\text{kg/m}^3$$

      The pressure rise is $1.6 \times {{pc}}\,\text{bar}$, or ${{dp:3}}\,\text{MPa}$, and $v_e = {{isp}} \times 9.807 \approx {{ve:4}}\,\text{m/s}$. So

      $$P = \frac{ {{F}}\times10^3 \times {{dp:3}}\times10^6 }{ {{ve:4}} \times {{rho:4}} \times 0.7 } \approx {{Pw:e2}}\,\text{W}$$

      which is ${{MW:3}}\,\text{MW}$, for a machine that has to fit beside the chamber.
  - ask: |
      The turbine people come back and say that the cycle you've chosen can give the pumps ${{T}}\,\text{MW}$ and no more. The thrust stays as it is. What's the highest chamber pressure you can have, in bar? (The $I_{sp}$ falls a little too, but leave it at ${{isp}}\,\text{s}$.)
    answer: pmax
    unit: bar
    tolerance: 0.03
    hints:
      - In your formula, what does the power do when only the pressure changes?
    solution: |
      With everything else fixed the power is proportional to the pressure rise, and so to the chamber pressure:

      $$p_c = {{pc}} \times \frac{ {{T}} }{ {{MW:4}} } \approx {{pmax:3}}\,\text{bar}$$

      So the pressure you wanted isn't there to be had. At this lower one the throat has to be larger for the same thrust, and the bell has to be shorter if the flow is to stay on its wall. That sends you back to the expansion ratio, and around the chain again.
```

```problem
id: pick-the-bell
level: 3
params:
  F: {range: [700, 1400], step: 50}
  pc: {range: [140, 300], step: 10}
  Dm: {range: [1, 1.75], step: 0.05}
derived:
  pl: 0.4 * 1.013
  p1: pc * 0.004911
  p2: pc * 0.003260
  p3: pc * 0.002119
  p4: pc * 0.001415
  d1: sqrt(4 * 25 * F / (pi * (1.915 - 25 * 1.013 / pc) * pc * 100))
  d2: sqrt(4 * 35 * F / (pi * (1.955 - 35 * 1.013 / pc) * pc * 100))
  d3: sqrt(4 * 50 * F / (pi * (1.994 - 50 * 1.013 / pc) * pc * 100))
  d4: sqrt(4 * 70 * F / (pi * (2.028 - 70 * 1.013 / pc) * pc * 100))
  ok2: if(p2 >= pl && d2 <= Dm, 1, 0)
  ok3: if(p3 >= pl && d3 <= Dm, 1, 0)
  ok4: if(p4 >= pl && d4 <= Dm, 1, 0)
  eps: if(ok4 == 1, 70, if(ok3 == 1, 50, if(ok2 == 1, 35, 25)))
  cfv: if(ok4 == 1, 2.028, if(ok3 == 1, 1.994, if(ok2 == 1, 1.955, 1.915)))
  isp: 1842 * cfv / 9.807
  m1: abs(d1 - Dm)
  m2: abs(d2 - Dm)
  m3: abs(d3 - Dm)
  m4: abs(d4 - Dm)
  g3: abs(p3 - pl)
  g4: abs(p4 - pl)
  np: if(p4 >= pl, 4, if(p3 >= pl, 3, 2))
  nw: if(d4 <= Dm, 4, if(d3 <= Dm, 3, if(d2 <= Dm, 2, 1)))
  split: abs(np - nw)
require: [d1 < Dm, m1 > 0.02, m2 > 0.02, m3 > 0.02, m4 > 0.02, g3 > 0.012, g4 > 0.012, split > 0.5]
prompt: |
  A booster engine must give ${{F}}\,\text{kN}$ on the pad ($p_a = 1.013\,\text{bar}$). Its chamber runs at ${{pc}}\,\text{bar}$ with $c^* = 1{,}842\,\text{m/s}$, and there's room on the vehicle for a nozzle up to ${{Dm:.2f}}\,\text{m}$ wide. Four bells have been worked out for this gas:

  | $\varepsilon$ | $C_{F,\text{vac}}$ | $p_e/p_c$ |
  |:--:|:--:|:--:|
  | 25 | 1.915 | 0.00491 |
  | 35 | 1.955 | 0.00326 |
  | 50 | 1.994 | 0.00212 |
  | 70 | 2.028 | 0.00142 |

  The booster does most of its burning high up, where the air is thin, so you'd like all the vacuum performance you can have without risking the engine on the pad. Which bell would you build? Answer with the vacuum $I_{sp}$ that your engine will have.
answer: isp
unit: s
abs: 2
hints:
  - Two things can rule a bell out. One depends on the pressure at its exit, and the other on its width.
  - The width comes from the thrust on the pad, so the sea-level thrust coefficient is the one that sizes the throat.
solution: |
  The vacuum $I_{sp}$ rises with $\varepsilon$, so we want the largest bell that passes two tests on the pad. The exhaust has to stay on the wall, $p_e \geq 0.4\,p_a = {{pl:3}}\,\text{bar}$, and the exit has to fit, $D_e \leq {{Dm:.2f}}\,\text{m}$.

  For the first, multiply $p_e/p_c$ by ${{pc}}\,\text{bar}$. For the second, take $\varepsilon\,p_a/p_c$ off the vacuum coefficient, find the throat from $A_t = F/(C_F\,p_c)$, and then $D_e = \sqrt{4\,\varepsilon A_t/\pi}$:

  | $\varepsilon$ | $p_e$ (bar) | $D_e$ (m) |
  |:--:|:--:|:--:|
  | 25 | ${{p1:.2f}}$ | ${{d1:.2f}}$ |
  | 35 | ${{p2:.2f}}$ | ${{d2:.2f}}$ |
  | 50 | ${{p3:.2f}}$ | ${{d3:.2f}}$ |
  | 70 | ${{p4:.2f}}$ | ${{d4:.2f}}$ |

  The largest that passes both is $\varepsilon = {{eps}}$, and in vacuum it gives

  $$I_{sp} = \frac{c^*C_{F,\text{vac}} }{g_0} = \frac{1{,}842 \times {{cfv}} }{9.807} \approx {{isp:4}}\,\text{s}$$

  Look at which test stopped the next bell up. If it was the pressure, a higher $p_c$ would let you have it. If it was only the width, you could also talk to whoever laid out the base of the vehicle.
```

## From numbers to a part

The workbook has given us the numbers that describe the nozzle: a throat diameter, an expansion ratio and, through them, an exit diameter. But a machinist can't make a part from three numbers. Somebody has to say what the wall does in between, all the way from the throat to the exit.

This is where a design moves into computer-aided design, and I want to show you how a CAD model of a part like this is organized, because it's built the way our chain was. The model isn't a drawing. It's a short list of **driving dimensions**, together with the rules that produce everything else from them, and when you change one driving dimension the whole part is rebuilt. Engineers call this [[parametric-design]].

For a bell nozzle the list is short. It has the throat diameter, the expansion ratio and the length of the bell, which is usually quoted as a percentage of the length of a 15° cone with the same expansion ratio. The rule is the contour. A widely used one, due to G. V. R. Rao, leaves the throat on a short circular arc and continues as a parabola that turns the flow back toward the axis, so that the gas leaves more nearly parallel to it. The length matters because a shorter bell has less room to do the turning. It has to turn the flow more sharply and it lets it go at a larger angle, and some of the thrust is wasted in sideways motion.

The figure is a small parametric model of this kind. It shows a thrust chamber and bell, cut along the axis so that you can see the contour, with a caliper on the exit rim and a rule under the axis.

::widget{name="nozzle-bench"}

Set the expansion ratio to the value from your workbook. I should warn you that the two won't agree exactly. The figure treats the exhaust as a generic gas with $\gamma = 1.2$, as the nozzle lessons did, so its thrust coefficient differs a little from the workbook's value for methane and oxygen. And its divergence loss is a rough estimate.

Now try the bell length. A bell of about 80% is the usual compromise. It's a fifth shorter than the cone, and lighter, and it loses no more thrust to divergence than the cone does.

Then double the expansion ratio, and compare what the thrust coefficient gains with what the part becomes. You'll meet the same trade in every component of a vehicle, and a parametric model is the tool that lets a designer make it quickly: change one number, and read the consequences off the rebuilt part.

## A vacuum version, and your design review

An upper stage needs the same engine with a much bigger nozzle. Think about what was holding $\varepsilon$ down on the pad. It was the separation limit, and behind that the $\varepsilon p_a/p_c$ penalty, and in vacuum $p_a$ is zero, so both are gone. What limits $\varepsilon$ now is the hardware: the length and mass of the nozzle, the cooling of that big extension and the space inside the interstage. That's why the nozzle of the Merlin Vacuum engine on Falcon 9's second stage has $\varepsilon \approx 165$, and why the bell of the vacuum version of Raptor is far larger than that of the sea-level version.

:::think
Keep your chamber (the same $p_c$, O/F and throat) and raise $\varepsilon$ from your sea-level value to 120. What happens to the vacuum $I_{sp}$, and what does the workbook say about sea level? Why couldn't this engine be test-fired on an ordinary test stand at sea level?

---

The vacuum $I_{sp}$ goes up by several percent. If your sea-level $\varepsilon$ was somewhere between 25 and 35, the gain is roughly 20 to 30 s. It comes from $C_{F,\text{vac}}$, which keeps growing with $\varepsilon$, though only slowly.

At sea level it's another story. $p_e$ is now a small fraction of an atmosphere, far below our $0.4\,p_a$, so the flow separates violently inside the bell, and the side loads that come with that can damage the nozzle. So vacuum engines are test-fired in vacuum chambers or with diffusers, or the nozzle extension is tested separately.
:::

::::step[Make a vacuum version]
Switch "thrust is quoted at" to **vacuum**, keep your chamber pressure and O/F, and raise $\varepsilon$ to somewhere between 80 and 150. Record the vacuum $I_{sp}$ and the exit diameter, and put them next to the ones for your sea-level engine. Would this nozzle fit inside a 3.7 m interstage with room to spare?

::measure{id="vac-eps" label="Vacuum-engine expansion ratio" unit=""}
::measure{id="vac-isp" label="Vacuum-engine ideal Isp" unit="s"}
::measure{id="vac-de" label="Vacuum-engine exit diameter" unit="m"}
::::

::::step[Defend your design]
Write three or four sentences that explain your choices of $p_c$, O/F and $\varepsilon$ for the sea-level engine, and what each one cost you. Then compare what you wrote with the model answer to a problem in this lesson's practice that asks for the same summary.
::::

```problem
id: same-chamber-upstairs
level: 3
cases:
  - {e1: 25, c1: 1.915}
  - {e1: 30, c1: 1.937}
  - {e1: 35, c1: 1.955}
params:
  F: {range: [600, 1200], step: 50}
  pc: {range: [140, 280], step: 10}
  mf: {range: [8, 18], step: 0.5}
  k: {range: [3.5, 5], step: 0.5}
derived:
  pen: e1 * 1.013 / pc
  cs: c1 - pen
  Fv: F * 2.079 / cs
  Fm: k * mf * 9.807
  thr: 100 * Fm / Fv
  wrong: 100 * Fm / F
require: thr < 90 && thr > 20
prompt: |
  The booster engine is finished. It gives ${{F}}\,\text{kN}$ on the pad at ${{pc}}\,\text{bar}$, with a bell of $\varepsilon = {{e1}}$ whose vacuum thrust coefficient is ${{c1}}$. To save the cost of a second engine, you'd like to put the same chamber and throat on the upper stage, with a bell of $\varepsilon = 120$ that has a vacuum thrust coefficient of 2.079.

  Upper stage and payload together will weigh ${{mf}}\,\text{t}$ when the last of the propellant goes. The people who built the payload won't have it feel more than ${{k}}\,g_0$.

  How far down will the engine have to throttle by the end of the burn? Answer in percent of its full thrust in space.
answer: thr
unit: "%"
tolerance: 0.03
hints:
  - The engine won't give ${{F}}\,\text{kN}$ up there. What stays the same when the bell is changed and the air is gone?
  - The payload feels thrust divided by mass, and the mass is smallest at the end.
solution: |
  First find what this engine does in space. The bell and the air are different, but the chamber isn't, so $p_c A_t$ is the same in both places, and the thrust goes as $C_F$. On the pad the coefficient was

  $$C_F = {{c1}} - {{e1}} \times \frac{1.013}{ {{pc}} } \approx {{cs:5}}$$

  and in space, with the new bell, it's 2.079. So the thrust there is ${{F}} \times 2.079/{{cs:5}} \approx {{Fv:4}}\,\text{kN}$.

  In free space the payload feels the thrust divided by the mass, and that's worst just before the tanks run dry. The most the engine may push with then is

  $$F = {{k}} \times 9.807 \times {{mf}} \approx {{Fm:4}}\,\text{kN}$$

  which is ${{Fm:4}}/{{Fv:4}} \approx {{thr:3}}\%$ of full thrust. Working from the thrust on the pad would have given ${{wrong:3}}\%$, and the payload would have felt more than it can take.

  Whether the engine can go that low is a question about its injector ([throttling](lesson:throttling-gimbaling)). In space there's no air to pull the flow off the wall, so at least the nozzle won't mind.
```

```problem
id: design-review
type: self
level: 3
prompt: |
  Summarize your sea-level engine: give its $p_c$, O/F and $\varepsilon$, its ideal sea-level and vacuum $I_{sp}$, and its exit diameter. Then explain, in three or four sentences, what limited each choice and what you would need to know to improve it.
rubric:
  - States the design numbers and checks them against the 1.1 m exit and $p_e \geq 0.4\,p_a$ constraints
  - Justifies $p_c$ by sea-level performance and compactness, and names its cost (pump power, cooling)
  - Justifies $\varepsilon$ by sea-level performance (best where $p_e = p_a$) and the separation limit (and size), not by vacuum $I_{sp}$ alone
  - Justifies O/F by $c^*$ against density and hardware temperature, and notes that the model is ideal
solution: |
  Here's one sound answer. Take $p_c = 250\,\text{bar}$, O/F $3.6$ and $\varepsilon = 29$. That gives about 341 s at sea level and 363 s in vacuum (ideal), with a throat of about 17 cm and an exit of about 0.9 m, and $p_e \approx p_a$, so the exit fits and the flow is nowhere near separating.

  The high $p_c$ makes the engine smaller and raises the sea-level $I_{sp}$, because a larger nozzle can be used before its exit pressure falls to the air's. Its cost is pump power and a much harder cooling problem at the throat. The expansion ratio is the one that matches the exit pressure to sea level, which is where the sea-level $I_{sp}$ is highest. The vacuum $I_{sp}$ would keep rising with a larger bell, and an engine meant to burn all the way up through the atmosphere could reasonably go larger. The separation rule would allow about $\varepsilon = 60$ at this pressure, at a cost of about 9 s on the pad, but the 1.1 m exit stops us sooner, at about $\varepsilon = 43$, where the cost is only about 2 s. O/F 3.6 is fuel-rich of stoichiometric but just beyond the $I_{sp}$ peak (about 3.4 to 3.5 here). It gives up less than 1 s of $I_{sp}$ in exchange for denser propellant and smaller tanks, and the chamber gas is still less oxidizing than it would be with a stoichiometric mixture.

  To do better we'd need a real engine cycle (to know how much pressure the pumps can deliver), a cooling analysis and the real losses. Expect 92 to 98% of these ideal values of $I_{sp}$.
```

:::recap
- The design chain: O/F → $T_c$, $\mathcal{M}$, $\gamma$ → $c^*$; $\varepsilon$ → $C_{F,\text{vac}}$, $p_e/p_c$; then $C_F = C_{F,\text{vac}} - \varepsilon p_a/p_c$ and $I_{sp} = c^* C_F/g_0$.
- Sizing from the thrust: $A_t = F/(C_F p_c)$, $\dot m = p_c A_t/c^*$, $A_e = \varepsilon A_t$, $D_e = D_t\sqrt{\varepsilon}$.
- A high chamber pressure gives a smaller engine and better sea-level performance, and it's paid for in pump power and cooling.
- The $\varepsilon$ of a sea-level nozzle is limited by separation ($p_e \gtrsim 0.4\,p_a$), and that of a vacuum nozzle by size and mass.
- These are ideal figures. Real engines deliver a few percent less.
:::
