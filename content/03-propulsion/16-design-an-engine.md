---
id: design-an-engine
title: "Project: Size a Methane–Oxygen Engine"
summary: Start from one thrust requirement, choose a mixture ratio, a chamber pressure and an expansion ratio for
  a methane–oxygen engine, and work out the engine those choices give you.
kind: project
minutes: 55
prereqs:
  - nozzle-performance
  - combustion
exercises:
  - nozzle-performance
  - nozzle-flow
  - combustion
objectives:
  - Go from a thrust requirement to the mass flow, throat area and exit area
  - Predict the sea-level and vacuum $I_{sp}$ for a chosen expansion ratio
  - Check the design against flow separation and limits on size
  - Explain each design choice and what it cost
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

We go down the chain in order, and the gas comes first. Its specific gas constant is $R = 8{,}314.5/22.4 = 371.2\,\text{J/(kg·K)}$. For $\Gamma$ we need the exponent, $(\gamma+1)/(2(\gamma-1)) = 2.128/0.256 = 8.31$, and then $\Gamma = \sqrt{1.128}\,(2/2.128)^{8.31} = 1.062 \times 0.597 = 0.634$. So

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
