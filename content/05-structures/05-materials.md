---
id: materials
title: Rocket Materials
summary: How aluminum–lithium, stainless steel, titanium, composites and superalloys compare as structural materials, how temperature changes the comparison, and why Starship is built of steel.
minutes: 85
prereqs:
  - pressure-vessels
  - buckling
exercises:
  - stress-strain
  - pressure-vessels
  - buckling
  - circular-motion
objectives:
  - Work out which property of a material sets the mass of a part, and rank materials by it
  - Explain how cryogenic and high temperatures change the ranking
  - Explain the engineering case for stainless steel on Starship, and what the steel costs in mass
  - Match materials to engine, tank and structural applications
practice:
  - finish-the-heat-shield
  - breakeven-steel
  - the-better-alloy
  - through-the-hole
  - proof-test-in-the-shop
  - rim-speed
  - one-material-rocket
terms:
  - aluminum-lithium-alloy
  - stainless-steel
  - carbon-fiber-composite
  - superalloy
  - specific-stiffness
  - cryogenic-strengthening
  - ductility
notes: "Table of ρ, E, σ_y at room/cryo/high temp for Al 2195, 301/304L, Ti-6Al-4V, CFRP, Inconel 718.
  Stainless: stronger when cold, keeps strength hot (smaller heat shield), cheap, easy to weld. Widget:
  Ashby-style scatter (strength vs density) with temperature toggle."
---

The tanks of a Falcon 9 are made of aluminum–lithium, and so, from 1998 on, was the Space Shuttle's External Tank. It's an alloy you pick for one reason, which is that it's very strong for its weight. Starship's tanks are stainless steel, and stainless weighs almost three times as much per cubic meter. So here are competent engineers in the same industry, building the same kind of object, a big thin tank for cryogenic propellant, and coming to opposite answers.

The natural rule for choosing a rocket material is to take whatever is strongest per kilogram. If that rule were the whole story, one of those two choices would just be a mistake. I don't think either of them is, so the rule must be leaving something out. Let's take it seriously first and see how far it gets us.

## Strength and stiffness per kilogram

Every kilogram of structure is a kilogram of payload that doesn't fly, so the first thing to ask of a material is how much load it carries for its mass. Strength alone doesn't tell us. A strong material lets us use a thin wall, but if the material is also dense, the thin wall can still be a heavy one. What we want is the strength divided by the density, which is called the [[specific-strength|specific strength]]:

$$\frac{\sigma_y}{\rho} \qquad\text{in } \text{kN·m/kg}$$

Here $\sigma_y$ is the yield strength, the stress at which the metal starts to deform for good. The units look odd, so let's see where they come from. A pascal is a newton per square meter, and dividing that by kg/m³ leaves N·m/kg, which is joules per kilogram. So $1\,\text{kN·m/kg} = 1\,\text{kJ/kg}$, and you can read the number either way.

We've already seen why this is the right measure for a tank. In [the pressure-vessels lesson](lesson:pressure-vessels) the [[hoop-stress|hoop stress]] in a cylinder of radius $r$ and wall thickness $t$, holding a pressure $p$, came out as $\sigma_h = pr/t$. A wall that's allowed to carry a stress $\sigma_{\text{allow}}$ therefore needs a thickness $t = pr/\sigma_{\text{allow}}$, and multiplying by the density gives the mass of each square meter of skin:

$$\rho\,t = \rho\,\frac{p\,r}{\sigma_{\text{allow}}} = \frac{p\,r}{\sigma_{\text{allow}}/\rho}$$

The pressure and the radius are fixed by the job. All the material contributes is $\sigma/\rho$, and the bigger that is, the lighter the skin.

But yielding isn't the only way a rocket structure fails. A lot of it, as we saw in [the buckling lesson](lesson:buckling), fails by [[shell-buckling|shell buckling]] long before the metal yields, and buckling doesn't care how strong the material is. It cares how stiff it is, and stiffness is Young's modulus, $E$. So we also need to know how much stiffness we get for a kilogram. The shell is the harder case, and we'll come to it after the table. The easy one is a tie rod whose job is to hold two parts at a fixed distance, so that what matters is how far it stretches.

:::think
The rod has a length $L$, it carries a tension $F$, and it mustn't stretch by more than $\delta$. Its material has a modulus $E$ and a density $\rho$. What's the least mass it can have?

```formula
lhs: m
answer: rho * F * L^2 / (E * delta)
vars: [rho, F, L, E, delta]
symbols: {rho: \rho, delta: \delta}
catch:
  - answer: F * L / (E * delta)
    say: That's the cross-section the rod needs. What does a rod of that cross-section weigh?
  - answer: rho * F * L / (E * delta)
    say: That's the mass of each meter of rod. How many meters are there?
```

---

[A bar stretches by](lesson:stress-strain) $\delta = FL/(AE)$, so to keep the stretch down to $\delta$ the rod needs a cross-section $A = FL/(E\,\delta)$. Its mass is the density times the volume $AL$:

$$m = \rho\,A\,L = \frac{F L^2}{\delta}\cdot\frac{\rho}{E}$$

The job fixes $F$, $L$ and $\delta$. All the material contributes is $\rho/E$. (The length is squared because a longer rod is more metal and also stretches more.)
:::

So for a part like that the number to look for is $E/\rho$, the [[specific-stiffness|specific stiffness]], and the bigger it is the lighter the rod.

Here are the numbers for the materials rockets are really built from.

| Material | $\rho$ (kg/m³) | $\sigma_y$ (MPa) | $E$ (GPa) | $\sigma_y/\rho$ (kN·m/kg) | $E/\rho$ (MN·m/kg) |
|---|:--:|:--:|:--:|:--:|:--:|
| Al–Li 2195 | 2,700 | 550 | 76 | 204 | 28 |
| Stainless 304L, annealed | 7,900 | 210 | 195 | 27 | 25 |
| Stainless 301, cold-rolled | 7,900 | 965 | 193 | 122 | 24 |
| Ti-6Al-4V | 4,430 | 880 | 114 | 199 | 26 |
| Carbon-fiber laminate | 1,600 | 600 (ultimate) | 55 | 375 | 34 |
| Inconel 718 | 8,200 | 1,100 | 200 | 134 | 24 |

These are typical room-temperature values, the kind you find in a handbook. The real ones depend on how the metal was heat-treated and rolled, on whether it's sheet, plate or a forging, on the grain direction and on the statistics used, so they're good to perhaps 10%. Notice the two stainless steels while you're there. They're close relatives, and nearly all of the difference between 210 and 965 MPa comes from rolling the 301 cold, which hardens it.

Now run your eye down the last two columns. Specific strength is all over the place, from 27 to 375, a factor of 14. Specific stiffness hardly moves. Every metal lands between 24 and 28 MN·m/kg, even though their densities differ by a factor of three. I don't know a deep reason for that, and it isn't a law of metals: copper comes out at about 13 and beryllium at over 150. But for the structural metals in this table the stiffness and the density happen to rise together, so the metal that's three times as heavy is also about three times as stiff.

For a tie rod, then, it hardly matters which metal we pick.

```problem
id: specific-strength
level: 1
quick: true
cases:
  - {mat: aluminum–lithium 2195, rho: 2700, sy: 550}
  - {mat: titanium Ti-6Al-4V, rho: 4430, sy: 880}
  - {mat: cold-rolled stainless 301, rho: 7900, sy: 965}
  - {mat: Inconel 718, rho: 8200, sy: 1100}
derived:
  ss: sy * 1000 / rho
  ssJ: ss * 1000
prompts:
  - |
    For {{mat}}, the density is ${{rho}}\,\text{kg/m}^3$ and the yield strength is ${{sy}}\,\text{MPa}$. What is its specific strength in kN·m/kg?
  - |
    Compute $\sigma_y/\rho$ for {{mat}} ($\rho = {{rho}}\,\text{kg/m}^3$, $\sigma_y = {{sy}}\,\text{MPa}$), in kN·m/kg.
answer: ss
unit: kN·m/kg
hints:
  - Put the strength in pascals first ($1\,\text{MPa} = 10^6\,\text{Pa}$). Dividing by the density then gives J/kg, and 1,000 J/kg is 1 kN·m/kg.
solution: |
  With the strength in pascals, dividing by the density gives joules per kilogram, and a thousand of those is one kN·m/kg:

  $$\frac{\sigma_y}{\rho} = \frac{ {{sy}}\times10^{6} }{ {{rho}} } \approx {{ssJ:4}}\ \text{J/kg} = {{ss:4}}\,\text{kN·m/kg}$$

  Is that a sensible size? Apart from annealed stainless, everything in the lesson's first table lands somewhere between 100 and 400, so it's what we'd expect.
```

```problem
id: specific-stiffness
level: 1
cases:
  - {mat: aluminum–lithium, rho: 2700, E: 76}
  - {mat: titanium, rho: 4430, E: 114}
  - {mat: stainless steel, rho: 7900, E: 195}
  - {mat: carbon-fiber laminate, rho: 1600, E: 55}
derived:
  se: E * 1000 / rho
prompt: |
  For {{mat}}, $E = {{E}}\,\text{GPa}$ and $\rho = {{rho}}\,\text{kg/m}^3$. What is its specific stiffness $E/\rho$ in MN·m/kg?
answer: se
unit: MN·m/kg
hint: A GPa divided by a $\text{kg/m}^3$ is $10^9\,\text{J/kg}$, which is 1,000 MN·m/kg, so multiply the quotient by 1,000.
solution: |
  Put the modulus in pascals and divide by the density. That gives J/kg, and a million J/kg is one MN·m/kg:

  $$\frac{E}{\rho} = \frac{ {{E}}\times10^{9} }{ {{rho}} } = {{se:4}}\times10^{6}\ \text{J/kg} = {{se:4}}\,\text{MN·m/kg}$$

  Try the other materials and you'll find the three metals within about 15% of one another. Only the composite is clearly better.
```

```problem
id: through-the-hole
level: 3
cases:
  - {c: 1}
  - {c: 2}
  - {c: 3}
params:
  F: {range: [40, 80], step: 5}
  L: {range: [2, 4], step: 0.5}
  per: {choice: [2, 2.4, 3]}
derived:
  dl: per * L
  Aa: F * 1000 / (76000 * per / 1000)
  At: F * 1000 / (114000 * per / 1000)
  As: F * 1000 / (193000 * per / 1000)
  da: sqrt(4 * Aa / pi)
  dt: sqrt(4 * At / pi)
  ds: sqrt(4 * As / pi)
  D: if(c == 1, ceil(da * 1.06), if(c == 2, round((da + dt) / 2, 1), round((dt + ds) / 2, 1)))
  ma: 2700 * Aa * L / 1e6
  mt: 4430 * At * L / 1e6
  ms: 7900 * As * L / 1e6
  m: if(c == 1, ma, if(c == 2, mt, ms))
  sa: F * 1000 / Aa
  st: F * 1000 / At
  ss: F * 1000 / As
  pick: if(c == 1, 1, 2)
prompt: |
  An instrument deck is held by solid round tie rods, each ${{L}}\,\text{m}$ long and carrying a tension of ${{F}}\,\text{kN}$. A rod mustn't stretch by more than ${{dl}}\,\text{mm}$ under that load, and the stress in it has to stay below the yield strength divided by 1.25. On its way it goes through a fitting that leaves room for a rod at most ${{D}}\,\text{mm}$ thick.

  You can have it in any of these.

  | | $\rho$ (kg/m³) | $\sigma_y$ (MPa) | $E$ (GPa) |
  |:--|:--:|:--:|:--:|
  | Aluminum–lithium 2195 | 2,700 | 550 | 76 |
  | Ti-6Al-4V | 4,430 | 880 | 114 |
  | Stainless 301, cold-rolled | 7,900 | 965 | 193 |

  What's the mass of the lightest rod that will do?
answer: m
unit: kg
hints:
  - For each metal, how much cross-section does the stretch ask for? Does the strength ask for more?
  - A cross-section makes a diameter, and the fitting has a say in that.
solution: |
  Two of the limits are about the cross-section. The stretch needs $A = FL/(E\,\delta)$, and with a stretch of ${{dl}}\,\text{mm}$ in ${{L}}\,\text{m}$ that gives the areas in the table. The stresses that go with them are all below $\sigma_y/1.25$, so strength doesn't ask for more metal in any of the three. The mass is then $\rho A L$.

  | | Area (mm²) | Diameter (mm) | Stress (MPa) | Mass (kg) |
  |:--|:--:|:--:|:--:|:--:|
  | Aluminum–lithium | ${{Aa:3}}$ | ${{da:.1f}}$ | ${{sa:3}}$ | ${{ma:.2f}}$ |
  | Titanium | ${{At:3}}$ | ${{dt:.1f}}$ | ${{st:3}}$ | ${{mt:.2f}}$ |
  | Stainless | ${{As:3}}$ | ${{ds:.1f}}$ | ${{ss:3}}$ | ${{ms:.2f}}$ |

  The aluminum rod is always the lightest, but it's also the thickest. Going down the table until the rod fits through ${{D}}\,\text{mm}$, we end at ${{m:3}}\,\text{kg}$.

  Look at how little the choice costs. The masses are within about 15% of each other, because the three metals have nearly the same $E/\rho$. For a part limited by stretch, steel isn't a heavy choice, and it's the slimmest one.
```

## A shell that buckles

A rocket's skin isn't a tie rod, though. It's a thin shell, and what limits a thin shell in compression is buckling, so does the choice of metal matter there? The buckling lesson gave us the stress at which the wall of a thin cylinder wrinkles,

$$\sigma_{cr} \approx 0.6\,\gamma\,E\,\frac{t}{r}$$

where $\gamma$ is the knockdown factor that allows for imperfections. I'll fold $0.6\,\gamma$ into a single constant $k$ and write $\sigma_{cr} \approx k\,E\,t/r$.

:::think
A thin cylindrical skin of radius $r$ buckles at a stress $\sigma_{cr} \approx k\,E\,t/r$. It has to carry a given compressive load, $N$ for each unit length of its circumference, and we'll make it just thick enough. What is its mass per unit area, if the material has density $\rho$?

```formula
lhs: \frac{m}{A}
answer: rho * sqrt(N * r / (k * E))
vars: [rho, N, r, k, E]
symbols: {rho: \rho}
catch:
  - answer: sqrt(N * r / (k * E))
    say: That's the thickness. Now weigh it.
  - answer: rho * N * r / (k * E)
    say: Watch the thickness. The load makes a stress N/t in the skin, so t turns up on both sides of the condition.
```

---

There's a tempting shortcut, which is to hold $\sigma_{cr}$ fixed and solve for $t$. But the stress in the skin is the load spread over its thickness, $N/t$, so the stress isn't something the job hands us. A thinner skin carries the same load at a higher stress. If we held $\sigma_{cr}$ fixed, we'd be comparing a thin steel skin and a thick aluminum one as though they felt the same stress, when the steel one actually feels more. The honest condition is that the stress the load produces just reaches the buckling stress:

$$\frac{N}{t} = \frac{k\,E\,t}{r} \qquad\Longrightarrow\qquad t = \sqrt{\frac{N\,r}{k\,E}}$$

(To get there, multiply both sides by $t$ and by $r/(kE)$, which leaves $t^2 = Nr/(kE)$, and take the square root.) Multiplying by the density gives the mass per unit area:

$$\frac{m}{A} = \rho\,t = \sqrt{\frac{N\,r}{k}}\cdot\frac{\rho}{\sqrt{E}}$$

Everything under the first square root is fixed by the job. The material comes in only through $\rho/\sqrt{E}$, and here smaller is better.
:::

You may recognize that thickness. It's the buckling thickness of [the buckling lesson](lesson:buckling), without its factor of safety. The square root is there because the thickness is doing two things at once: it resists the buckle, and it also decides how much stress the load produces. And the square root is bad news for steel. Steel is about 2.6 times as stiff as aluminum–lithium, but that only buys a wall 1.6 times thinner, and the steel in that wall is still 2.9 times as dense. With $E$ in GPa and $\rho$ in kg/m³, the three tank metals come out like this:

| Material | $E$ (GPa) | $\rho/\sqrt{E}$ |
|---|:--:|:--:|
| Aluminum–lithium | 76 | 310 |
| Titanium | 114 | 415 |
| Stainless steel | 195 | 566 |

So a smooth steel shell that carries the same load as an aluminum–lithium one is about 0.6 times as thick and still about 1.8 times as heavy, which is $566/310$. That's close to the 1.7 that steel pays on strength (204 against 122 in the first table, taking the cold-rolled 301). I'd half hoped buckling would rescue steel, since steel is so stiff, and it doesn't. If there's a case for steel it has to be made on other grounds, and the rest of the lesson is about what those are.

```problem
id: buckling-skin-mass
type: expression
level: 3
vars: {rho: [1500, 9000], scr: [20, 300], r: [1, 5], k: [0.1, 0.4], E: [50, 200]}
prompt: |
  A thin cylindrical skin of radius $r$ is to be made just thick enough that it buckles at a stress $\sigma_{cr}$. Its buckling stress is $\sigma_{cr} = k\,E\,t/r$, with the knockdown factor folded into the constant $k$. The material has a density $\rho$. Write the skin's mass per unit area.
symbols: {rho: \rho, scr: '\sigma_{cr}'}
lhs: \frac{m}{A}
catch:
  - {answer: scr * r / (k * E), say: "That's the thickness. Multiply by the density for the mass of each square meter."}
answer: rho * scr * r / (k * E)
answerTex: \frac{\rho\,\sigma_{cr}\,r}{k\,E}
solution: |
  This time the buckling stress is given, so the formula can be solved for the thickness directly. Multiply both sides of $\sigma_{cr} = kEt/r$ by $r/(kE)$ to get $t = \sigma_{cr}\,r/(kE)$, and then multiply by the density:

  $$\frac{m}{A} = \rho\,t = \frac{\rho\,\sigma_{cr}\,r}{k\,E}$$

  With the buckling stress fixed, the material appears only through $\rho/E$, which is the specific stiffness turned upside down. That's not the same as fixing the load. If it's the load per unit of circumference that's fixed, the stress itself depends on $t$, and the material comes in through $\rho/\sqrt{E}$, as we found in the lesson.
```

```problem
id: the-better-alloy
level: 3
cases:
  - {p: 3, N: 250}
  - {p: 3.5, N: 350}
  - {p: 4, N: 300}
  - {p: 14, N: 30}
  - {p: 16, N: 40}
  - {p: 18, N: 50}
params:
  r: {range: [1.2, 1.9], step: 0.1}
  s2: {choice: [620, 630, 640]}
  rho2: {choice: [2820, 2840, 2860]}
  E2: {choice: [71, 72, 73]}
derived:
  claim: round(100 * (1 - rho2 / s2 / (2700 / 550)))
  ty1: 1.25 * p / 10 * r * 1000 / 550
  ty2: 1.25 * p / 10 * r * 1000 / s2
  tb1: sqrt(1.4 * N * r * 1000 / (0.6 * 0.3 * 76000))
  tb2: sqrt(1.4 * N * r * 1000 / (0.6 * 0.3 * E2 * 1000))
  t1: max(ty1, tb1)
  t2: max(ty2, tb2)
  m1: 2.7 * t1
  m2: rho2 / 1000 * t2
  pct: 100 * (m2 / m1 - 1)
prompt: |
  A supplier has developed a new tank alloy and says it will take {{claim}} percent off the mass of any tank you build. These are the numbers, and you've checked that they're true.

  | | $\rho$ (kg/m³) | $\sigma_y$ (MPa) | $E$ (GPa) |
  |:--|:--:|:--:|:--:|
  | What you use now | 2,700 | 550 | 76 |
  | The new alloy | ${{rho2}}$ | ${{s2}}$ | ${{E2}}$ |

  Your tank is a smooth cylinder of radius ${{r}}\,\text{m}$ that runs at ${{p}}\,\text{bar}$ gauge. After the help from the pressure has been taken off, its wall still has to carry a compressive line load of ${{N}}\,\text{kN/m}$. You design with a factor of 1.25 on yield against the hoop stress, and a factor of 1.4 on wrinkling with a knockdown factor of 0.3.

  What would the new alloy do to the mass of this wall? Answer in percent, and make it negative if the wall gets lighter.
answer: pct
unit: "%"
abs: 0.4
hints:
  - The supplier's figure is right for a wall whose thickness is set by one particular thing. Is that what sets yours?
  - Work out the thickness each requirement asks for, in the metal you use now. The wall has to be the thicker of the two.
solution: |
  The supplier compared $\rho/\sigma_y$, which is right if it's the hoop stress that sets the wall. So before anything else, find out what sets ours. In the present alloy the pressure asks for

  $$t = \frac{1.25\,p\,r}{\sigma_y} = {{ty1:3}}\,\text{mm}$$

  and wrinkling, with $1.4\,N/t = 0.6\,\gamma E\,t/r$, asks for

  $$t = \sqrt{\frac{1.4\,N r}{0.6\,\gamma E}} = {{tb1:3}}\,\text{mm}$$

  The wall has to be the thicker one, ${{t1:3}}\,\text{mm}$, and each square meter of it has a mass of ${{m1:4}}\,\text{kg}$.

  In the new alloy the same two requirements ask for ${{ty2:3}}$ and ${{tb2:3}}\,\text{mm}$. The wall is ${{t2:3}}\,\text{mm}$ and a square meter has a mass of ${{m2:4}}\,\text{kg}$. That's a change of ${{pct:.1f}}\,\%$.

  When the pressure sets the wall, only $\rho/\sigma_y$ counts and the supplier is right. When wrinkling sets it, what counts is $\rho/\sqrt{E}$. The new alloy is denser and a little less stiff, so then it makes the tank heavier, and its extra strength is never used.
```

## How temperature changes the ranking

The first table describes a workshop at 20 °C, and a rocket doesn't do much of its work there. On the pad, with liquid oxygen inside it, a tank wall sits at about 90 K. A vehicle that comes back through the atmosphere reaches several hundred °C. Strength depends strongly on temperature, so one table isn't enough. We really need three, one cold, one at room temperature and one hot, and the chart below lets you switch between them.

::widget{name="material-chart"}

Start at the cold end, where the news is good. Most metals get stronger as they're cooled. A metal yields when its atoms slip past one another, thermal agitation helps them do it, and in the cold that help dies away. This is called [[cryogenic-strengthening|cryogenic strengthening]], and how much of it you get depends a lot on the metal. The annealed stainless in our table roughly doubles its yield strength at liquid-nitrogen temperature. Its ultimate strength goes up by even more, about a factor of 2.5 to 3 for 304-type steels, partly because some of the crystal structure transforms into a harder one as the steel is strained. Aluminum–lithium gains perhaps 20 to 30%, and titanium alloys gain more than that. So a tank that carries its big loads when it's cold and full gets this margin for nothing.

What can go wrong in the cold is toughness, which is the subject of the [fatigue and fracture](lesson:fatigue-fracture) lesson. Extra strength is no use in a metal that has also turned brittle, and ordinary carbon steel does exactly that: when it's cold it shatters. The 300-series stainless steels, aluminum and the good grades of titanium don't. They stay [[ductility|ductile]] even at liquid-hydrogen temperatures, meaning they stretch a long way before they break, and that's the property that makes a crack grow slowly and visibly when it might have run through the part all at once.

At the hot end the order changes again, and this time it's the light materials that are in trouble. Aluminum alloys start losing strength quickly above about 150 to 200 °C, and near 500 °C they have almost none left (the alloy begins to melt not far above that). A [[carbon-fiber-composite|carbon-fiber composite]] gives out sooner still, because the epoxy that binds its fibers softens at 120 to 180 °C, depending on the resin, and a carbon-fiber structure can't be used anywhere it'll get hotter than that. Titanium does better and keeps about half its strength at 500 °C. Stainless steel keeps a useful fraction of its strength to 800 °C or so, and it doesn't melt until about 1,400 °C. Then there's the [[superalloy]], a nickel-based alloy such as Inconel 718, which keeps nearly all of its room-temperature strength past 600 °C. That's why turbopumps and hot engine parts are built from superalloys, even though they're dense and they're expensive.

The figure puts all of these temperatures on one scale. The propellants sit at the far left, and the materials part company on the right, where the lightest structural materials give out first.

::figure[Where each material keeps its strength. All of them are usable at room temperature. Going hotter, the epoxy of carbon-fiber composites and aluminum give out first, and steel and the nickel superalloys last longest. The figures are approximate, as the warning below explains.]{src="figures/materials-temperature-range.svg" alt="A temperature scale from absolute zero to 1,500 °C. The propellants sit at the cold end: liquid hydrogen at minus 253 °C, liquid oxygen at minus 183 °C, methane at minus 161 °C. Bars show how far up the scale each material keeps its strength: carbon-fiber epoxy to 120 to 180 °C, aluminum–lithium to 150 to 200 °C with little left by 500 °C, titanium about half its strength at 500 °C, nickel superalloy nearly full strength past 600 °C, stainless steel useful to about 800 °C and melting near 1,400 °C."}

:::warning[Treat the 500 °C values as rough]
How strong a metal is when it's hot depends on how long it's held at that temperature and on its heat treatment. The chart's 500 °C column is a round-number illustration of the trend, and it isn't a design allowable. Cold-worked steel in particular loses part of what its work hardening gave it once it's heated.
:::

```problem
id: cryo-thickness
level: 2
params:
  p: {range: [2, 6], step: 0.5}
  r: {range: [1.0, 4.5], step: 0.5}
  sycold: {range: [350, 450], step: 10}
derived:
  troom: (p / 10) * r * 1000 * 1.25 / 210
  tcold: (p / 10) * r * 1000 * 1.25 / sycold
  saved: troom - tcold
prompt: |
  A cylindrical propellant tank of annealed stainless steel has a radius of ${{r}}\,\text{m}$ and holds a gauge pressure of ${{p}}\,\text{bar}$. Size its wall for hoop stress with a factor of safety of 1.25 on yield. The steel's yield strength is $210\,\text{MPa}$ at room temperature and ${{sycold}}\,\text{MPa}$ at propellant temperature. How many millimeters thinner can the wall be if the tank is only ever loaded when it's cold?
answer: saved
unit: mm
hints:
  - The hoop stress is $\sigma = p r/t$, and it has to stay below $\sigma_y/FS$, so the wall needs $t = p r \cdot FS/\sigma_y$.
  - Put the pressure in MPa ($1\,\text{bar} = 0.1\,\text{MPa}$) and the radius in mm, work out the thickness at each temperature, and subtract.
solution: |
  The wall has to keep the hoop stress $pr/t$ below $\sigma_y/FS$, so it needs $t = p r\,FS/\sigma_y$. Megapascals and millimeters go together, so take $p = {{p}}\,\text{bar} = {{p}}/10\,\text{MPa}$ and $r = {{r}}\,\text{m} = {{r}}\times 1{,}000\,\text{mm}$. Sized with the room-temperature strength, the wall is

  $$t_{\text{room}} = \frac{p r\,FS}{\sigma_y} = \frac{ ({{p}}/10)({{r}}\times1{,}000)(1.25) }{210} = {{troom:.3f}}\,\text{mm}$$

  and with the cold strength, which is higher, it's thinner:

  $$t_{\text{cold}} = \frac{ ({{p}}/10)({{r}}\times1{,}000)(1.25) }{ {{sycold}} } = {{tcold:.3f}}\,\text{mm}$$

  So the saving is ${{troom:.3f}} - {{tcold:.3f}} = {{saved:.2f}}\,\text{mm}$. A real tank doesn't get all of it. It's also loaded while warm, during ground handling or in flight once it's empty, and there's a minimum gauge below which the sheet can't be welded, so only part of this saving can be used.
```

```problem
id: proof-test-in-the-shop
level: 2
params:
  r: {range: [1.2, 2.5], step: 0.1}
  t: {range: [3, 6], step: 0.5}
  p: {range: [2, 6], step: 0.5}
derived:
  test: 1.1 * p
  py: 210 * t / (r * 1000) * 10
  pc: 420 * t / (r * 1000) * 10
  left: py - test
  sh: p / 10 * r * 1000 / t
  sth: test / 10 * r * 1000 / t
require: [abs(left) > 0.4, 1.25 * sh < 420, 1.25 * sh > 150]
prompt: |
  A liquid-oxygen tank is a cylinder of annealed 304L stainless, ${{r}}\,\text{m}$ in radius with a wall of ${{t}}\,\text{mm}$. It runs at ${{p}}\,\text{bar}$ gauge, and only when it's full and cold. At about $90\,\text{K}$ this steel yields at $420\,\text{MPa}$, twice the $210\,\text{MPa}$ it has at room temperature, and on that figure the wall passes with a factor of 1.25 or better.

  Every tank has to be pumped up once, before it flies, to 1.1 times the pressure it runs at. The shop would like to do that with water at room temperature.

  When they get to the test pressure, how far is the wall from yielding? Answer with the pressure still to go, in bar, and make it negative if the wall will yield before they reach the test pressure. Leave out the weight of the water.
answer: left
unit: bar
abs: 0.08
hints:
  - At what pressure does the hoop stress reach the yield strength? Which yield strength?
solution: |
  The wall yields when the hoop stress $pr/t$ reaches the yield strength the steel has at that moment, and in the shop it's warm. So it yields at

  $$p = \frac{\sigma_y\,t}{r} = \frac{210 \times {{t}}}{ {{r}} \times 1{,}000 }\,\text{MPa} \approx {{py:3}}\,\text{bar}$$

  The test goes to $1.1 \times {{p}} = {{test}}\,\text{bar}$, so there are ${{left:.2f}}\,\text{bar}$ to go. If that's negative, the test would stretch a perfectly good tank out of shape, and in service the same tank would have been fine, because at $90\,\text{K}$ it doesn't yield until ${{pc:3}}\,\text{bar}$.

  A tank that counts on its cold strength has to be tested cold. SpaceX tested its early Starship tanks that way, filled with liquid nitrogen. It's more trouble than water, and more dangerous, but it's the only way to load the metal that will really be there.
```

```problem
id: rim-speed
level: 3
cases:
  - {T: 300, ka: 130, ti0: 600, in0: 1000}
  - {T: 500, ka: 20, ti0: 420, in0: 960}
params:
  sc: {range: [640, 700], step: 10}
  dti: {range: [0, 40], step: 10}
  din: {range: [0, 30], step: 10}
derived:
  ti: ti0 + dti
  inc: in0 + din
  v1: sqrt(sc * 1e6 / (1.25 * 2700))
  va: sqrt(ka * 1e6 / (1.25 * 2700))
  vt: sqrt(ti * 1e6 / (1.25 * 4430))
  vi: sqrt(inc * 1e6 / (1.25 * 8200))
  v2: max(vt, vi)
prompt: |
  A turbopump has a pump wheel at one end of its shaft and a turbine wheel at the other, and both would like to spin fast. What stops them is the rim, which has to be held in its circle by the metal. We'll treat a rim as a thin ring and find out how fast it can go.
steps:
  - ask: |
      A thin ring of radius $R$, made of a metal of density $\rho$, spins about its axis so that the metal in it moves at speed $v$. What's the hoop stress in the ring?
    lhs: \sigma
    answer: rho * v^2
    vars: [rho, v, R]
    symbols: {rho: \rho}
    catch:
      - {answer: rho * v^2 / R, say: "That's the inward force on each cubic meter of the ring. What hoop stress supplies it?"}
      - {answer: rho * v^2 / 2, say: "That's the kinetic energy of a cubic meter. The units are right, but go through the forces."}
    hints:
      - Every piece of the ring is accelerating toward the axis at $v^2/R$. How hard must each square meter of ring, $t$ thick, be pulled inward?
      - A pressure $p$ inside a ring goes with a hoop stress $pR/t$, and it works the same in both directions.
    solution: |
      The metal goes around in a circle, so it accelerates inward at $v^2/R$, as in [circular motion](lesson:circular-motion). A square meter of a ring of thickness $t$ has a mass $\rho t$, so it has to be pulled in with a force of $\rho t\,v^2/R$. That's just what the ring would have to supply if there were a pressure of that size inside it, and a pressure $p$ goes with a hoop stress $pR/t$:

      $$\sigma = \frac{\rho\,t\,v^2}{R}\cdot\frac{R}{t} = \rho\,v^2$$

      The radius and the thickness are both gone. So $v^2$ can't be more than $\sigma/\rho$, and the specific strength, read in joules per kilogram, is the square of a speed.
  - ask: |
      The pump wheel runs in liquid oxygen. It's made of aluminum–lithium ($\rho = 2{,}700\,\text{kg/m}^3$), which yields at ${{sc}}\,\text{MPa}$ in that cold. Keep a factor of 1.25 on yield. How fast may its rim go?
    answer: v1
    unit: m/s
    solution: |
      The stress may go up to ${{sc}}/1.25\,\text{MPa}$, so

      $$v = \sqrt{\frac{\sigma_y}{1.25\,\rho}} = \sqrt{\frac{ {{sc}}\times10^6 }{1.25 \times 2{,}700}} \approx {{v1:3}}\,\text{m/s}$$
  - ask: |
      The turbine wheel sits in gas, and its rim runs at ${{T}}\,°\text{C}$. Samples pulled at that temperature gave these yield strengths.

      | | $\rho$ (kg/m³) | $\sigma_y$ at ${{T}}\,°\text{C}$ (MPa) |
      |:--|:--:|:--:|
      | Aluminum–lithium | 2,700 | ${{ka}}$ |
      | Ti-6Al-4V | 4,430 | ${{ti}}$ |
      | Inconel 718 | 8,200 | ${{inc}}$ |

      Choose the metal that lets the rim go fastest, with the same factor of 1.25. How fast is that?
    answer: v2
    unit: m/s
    tolerance: 0.015
    hints:
      - What does the formula ask of a metal, a high strength or a high strength for its density?
    solution: |
      The same formula, once for each metal: aluminum–lithium manages ${{va:3}}\,\text{m/s}$, titanium ${{vt:3}}$ and Inconel ${{vi:3}}$. So the best we can do is ${{v2:3}}\,\text{m/s}$.

      Inconel is by far the strongest of the three when it's hot, and it's also the heaviest, so it has to carry more of itself around. It takes real heat before it wins. A turbine wheel sees that heat for as long as the engine runs, over and over, so the final choice also depends on how the metal creeps and cracks. And real wheels are shaped so that the metal nearer the axis helps to hold the rim, which lets them go faster than a bare ring.
```

## Why Starship is made of stainless steel

Now we can go back to the puzzle we started with. On the room-temperature numbers, steel loses. Aluminum–lithium beats a typical cold-rolled stainless on specific strength by about 1.7 to 1 (204 against 122), and carbon fiber beats the steel by 3 to 1. If the lightest possible tank were the only goal, nobody would choose steel, and SpaceX's own early design for Starship was in fact carbon fiber, far enough along that a large carbon-fiber test tank was built. The company switched to stainless around the end of 2018, and the prototypes that flew from 2019 on were steel. Stainless wasn't new to rockets (the Atlas and Centaur balloon tanks of the buckling lesson were stainless steel), but it was a surprising thing to go back to. The case for it isn't about the tank on its own. It's about the vehicle as a whole.

:::think
Try to make that case before I do. The ship is filled with liquid oxygen and liquid methane, it comes back through the atmosphere, and it's meant to be built in large numbers and flown again and again. Where could steel win back some of the mass it loses, and where could it win on something other than mass?

---

Two of the reasons are in the last section: what steel does in the cold, and what it does in the heat. The other two aren't in a table of properties. One is what the metal costs, and the other is what it takes to join it and to mend it.
:::

Let's take the four in turn. The first is the cold. Starship's propellants are liquid oxygen and liquid methane, loaded at or below their boiling points of about 90 K and 112 K, so the tanks carry their load at just the temperature where cryogenic strengthening does its work, and that wins back part of steel's mass penalty.

The second is the heat. Reentry heats a ship's surface to many hundreds of degrees. A ship of aluminum or carbon fiber needs a full heat shield everywhere, because neither material can be allowed to get that hot. Stainless can survive on the cooler, leeward side with much less protection, and on the hot side the tiles are protecting a structure that doesn't soften beneath them. The heat-shield mass that saves cancels part of the structural penalty. ([Thermal protection](lesson:thermal-protection) and [reentry](lesson:reentry) cover the heating.)

The third is money. Stainless sheet costs on the order of a few dollars per kilogram. Aerospace aluminum–lithium costs several times as much, and carbon-fiber structure costs tens of times as much once you count the labor of laying up the plies and the autoclave. These are order-of-magnitude figures, and prices vary by year and grade. But for a vehicle that's meant to be built by the hundred, what a kilogram costs matters as much as how many kilograms there are.

The fourth is that steel is easy to build with. It welds readily in the open air, it tolerates dents, and it can be repaired with a welder. A skin that's thick enough can be handled outdoors. Aluminum–lithium is joined by friction-stir welding, which needs tooling and a clean shop, and composites need ovens.

:::rule[What a material costs]
Three things count: the material's price per kilogram, the cost of turning it into a tank, and the penalty of any extra mass. Steel wins on the first two and loses on the third. Whether that's the right choice depends on how many times the vehicle is reused and how cheaply it can be built. Starship is a wager that a fully reusable vehicle justifies heavier, cheaper hardware.
:::

I should be careful about the details here. SpaceX has described its steel as a custom grade called "30X" and hasn't published its composition, so when I say "stainless" in the rest of this lesson I mean the 300-series family, with 304L and 301 as its textbook relatives. Starship's masses are approximate and still changing, too. The ship is roughly 100 to 130 t dry, and for a vehicle about 50 m tall that's heavy by the standards of aluminum structure.

```problem
id: why-steel
type: self
level: 2
prompts:
  - |
    A colleague points at the specific-strength table and says: "Stainless steel has about half the specific strength of aluminum–lithium, so Starship's steel structure is just a mistake." In four or five sentences, give the argument against that.
  - |
    Why might a vehicle designer accept a structure made of a material with lower specific strength? Explain, using Starship's stainless steel as the example, and name at least three reasons.
rubric:
  - Cryogenic strengthening, steel gets stronger when cold, where the tanks are loaded
  - Strength retained at high temperature, so less heat shield is needed (a mass trade)
  - Low raw-material cost and easy, fast welding and repair, which matter for large, reused vehicles
  - (Bonus) The ranking depends on what limits the part, whether strength ($\sigma/\rho$), buckling of a shell ($\rho/\sqrt{E}$) or minimum gauge and manufacture; steel's case rests on temperature and cost more than on mass
solution: |
  Specific strength at 20 °C is only one of the inputs. Stainless steel gets much stronger at propellant temperatures, so its penalty shrinks exactly where the tank carries its load. It also keeps its strength at temperatures that ruin aluminum and carbon fiber, so the ship needs less heat shield, and the mass saved there pays back part of the structural penalty. It costs a small fraction as much per kilogram, it welds in the open air and it can be repaired, all of which matter for a vehicle that's meant to be built in numbers and reused. Steel doesn't win on mass under buckling either (a smooth shell carrying a given load scales with $\rho/\sqrt{E}$, which still favors aluminum), so the argument has to rest on temperature, cost and manufacture. The design is a wager that cost, speed of construction and reuse are worth the extra structural mass.
```

```problem
id: finish-the-heat-shield
level: 2
params:
  ma: {range: [8, 16], step: 1}
  bare: {choice: [35, 40, 60, 65]}
derived:
  f: bare / 100
  cov: 100 - bare
  ms: ma * 1.826
  diff: ms - ma
  s: diff / f
  th: 1000 * s / 144
prompt: |
  This one is half done, and you finish it.

  Two designs for a ship that comes back through the atmosphere have the same shape and carry the same loads. One has an aluminum–lithium skin and needs heat-shield tiles over all of it. The other has a steel skin. The steel can go without tiles on the cooler side, which is ${{bare}}\%$ of the surface, and needs the same tiles as the first ship on the rest. The tiles are made of silica fiber and are very light, $144\,\text{kg/m}^3$. How thick would they have to be for the two ships to come out equally heavy?

  **First,** the skins. The aluminum–lithium skin has a mass of ${{ma}}\,\text{kg}$ per square meter. Both skins are limited by buckling, so the steel one is heavier by the ratio of $\rho/\sqrt{E}$:

  $$ {{ma}} \times \frac{566}{310} \approx {{ms:4}}\,\text{kg/m}^2$$

  **Second,** call the tiles' mass per square meter $s$. Averaged over the whole surface, a square meter of the aluminum ship has a mass of ${{ma}} + s$.

  **Third,** write the same thing for the steel ship, set the two equal, and turn $s$ into a thickness.
answer: th
unit: mm
tolerance: 0.03
hints:
  - Only ${{cov}}\%$ of the steel ship carries tiles, so its average is ${{ms:4}} + {{cov}}\%$ of $s$.
  - A tile's mass per square meter is its density times its thickness.
solution: |
  Averaged over its surface, the steel ship has a mass of ${{ms:4}}$ plus ${{cov}}\%$ of $s$. Set that equal to the aluminum ship's ${{ma}} + s$. The tiles that both ships carry drop out, and what's left says that the tiles saved on the bare side have to pay for the heavier skin everywhere:

  $$ {{f}}\,s = {{ms:4}} - {{ma}} \qquad\Longrightarrow\qquad s \approx {{s:3}}\,\text{kg/m}^2$$

  At $144\,\text{kg/m}^3$ that's a tile about ${{th:3}}\,\text{mm}$ thick.

  The tiles of the Space Shuttle, which were made of a material like this, were from about 2.5 to 13 centimeters thick, and only the hottest places needed the thick ones. If the average tile comes out thinner than your figure, as I'd expect, then on this account alone the steel ship is still the heavier one. The saving in tiles pays back part of the penalty. The rest of the case has to come from the strength steel gains in the cold, from thinner tiles over a skin that can stand to get hot, and from what the ship costs to build.
```

## A tank skin in numbers

So far the 1.7 has been a ratio of two entries in a table. Let's see what it looks like in millimeters and kilograms, on a tank the size of a real one.

:::example[Tank skin: strength alone]
A tank of radius $r = 1.83\,\text{m}$ (the Falcon 9's 3.66 m diameter) is at $3.5\,\text{bar}$ gauge. Size the skin for hoop stress with a factor of safety of 1.25 on yield, and compare the skin mass per unit area for aluminum–lithium (550 MPa, 2,700 kg/m³) and for cold-rolled 301 (965 MPa, 7,900 kg/m³).

---

The hoop stress is $\sigma = pr/t$, and we want it no higher than $\sigma_y/FS$, so the wall needs a thickness $t = p r\,FS/\sigma_y$. I'll work in megapascals and millimeters, which go together, so $p = 0.35\,\text{MPa}$ and $r = 1{,}830\,\text{mm}$. Before we calculate, what should we expect? The skin's mass goes as $\rho/\sigma_y$, so the steel skin should come out heavier by the ratio of the specific strengths, about 1.7.

For Al–Li, $t = 0.35\times1{,}830\times1.25/550 = 1.46\,\text{mm}$. Each square meter of that has a mass of $2{,}700\times0.00146 = 3.9\,\text{kg/m}^2$.

For stainless 301, $t = 0.35\times1{,}830\times1.25/965 = 0.83\,\text{mm}$, which gives $7{,}900\times0.00083 = 6.6\,\text{kg/m}^2$.

So on strength alone the steel skin is the thinner of the two and still about 1.7 times heavier, as we expected. I should say that neither number is the real wall. The Falcon 9's tank walls are several millimeters thick, because what sets their thickness is buckling, welds, handling damage and minimum gauge (the thinnest sheet that can practically be made and welded), and not the pressure.

Do those other requirements close the gap? They don't. A smooth shell sized by buckling still costs steel about 1.8 times the mass, as we found from $\rho/\sqrt{E}$, and a minimum gauge set in millimeters penalizes the densest metal most of all. On mass, steel loses whichever way the wall is sized. Its case rests on the other grounds: temperature, cost and ease of building.
:::

Here are the two skins of the example, drawn to scale.

::figure[The two skins of the example in section, to scale. The steel skin is the thinner one, but at almost three times the density it's still the heavier.]{src="figures/materials-skin-sections.svg" alt="Two tank skins sized for the same pressure, drawn in section with their thicknesses to scale. Aluminum–lithium needs 1.46 millimeters and weighs 3.9 kilograms per square meter. Cold-rolled 301 stainless steel needs only 0.83 millimeters but weighs 6.6 kilograms per square meter."}

```problem
id: skin-mass-area
level: 2
cases:
  - {mat: aluminum–lithium, rho: 2700, sy: 550}
  - {mat: Ti-6Al-4V, rho: 4430, sy: 880}
  - {mat: cold-rolled stainless 301, rho: 7900, sy: 965}
  - {mat: annealed stainless 304L, rho: 7900, sy: 210}
params:
  p: {range: [2, 6], step: 0.5}
  r: {range: [1.0, 4.5], step: 0.5}
derived:
  t: (p / 10) * r * 1000 * 1.25 / sy
  ma: rho * t / 1000
prompt: |
  A cylindrical tank of radius ${{r}}\,\text{m}$ is pressurized to ${{p}}\,\text{bar}$ (gauge). It's made of {{mat}} ($\rho = {{rho}}\,\text{kg/m}^3$, $\sigma_y = {{sy}}\,\text{MPa}$). Size the wall for hoop stress with a factor of safety of 1.25 on yield. What is the mass per unit area of the skin, in kg/m²?
answer: ma
unit: kg/m²
hints:
  - The wall needs a thickness $t = p r\,FS/\sigma_y$. MPa and mm go together, so put the pressure in MPa and the radius in mm.
  - The mass of each square meter is the density times the thickness, with the thickness in meters.
solution: |
  First the thickness that keeps the hoop stress below $\sigma_y/FS$, working in MPa and mm:

  $$t = \frac{p r\,FS}{\sigma_y} = \frac{({{p}}/10)\times({{r}}\times1{,}000)\times1.25}{ {{sy}} } = {{t:4}}\,\text{mm}$$

  Then the mass of a square meter of it, which is the density times the thickness in meters:

  $$\frac{m}{A} = \rho\,t = {{rho}}\times {{t:4}}\times10^{-3} \approx {{ma:3}}\,\text{kg/m}^2$$

  We've only used strength here. Real walls are thicker than this because of buckling and minimum gauge, so take the answer as a lower bound.
```

```problem
id: breakeven-steel
level: 2
params:
  sy: {range: [400, 600], step: 50}
  rho: {choice: [7800, 7900, 8000]}
derived:
  need: sy * rho / 2700
prompt: |
  An aluminum–lithium tank skin ($\rho = 2{,}700\,\text{kg/m}^3$) is sized by hoop stress with a yield strength of ${{sy}}\,\text{MPa}$. Suppose a steel of density ${{rho}}\,\text{kg/m}^3$ is used in its place, with the same factor of safety. What yield strength would the steel need for its skin to have *exactly the same mass* per unit area?
answer: need
unit: MPa
hints:
  - The skin's mass per unit area is $\rho\,p r\,FS/\sigma_y$. The pressure, radius and factor of safety are the same for both, so for equal mass the two materials need the same $\rho/\sigma_y$.
solution: |
  The skin's mass per unit area is $\rho\,p r\,FS/\sigma_y$, and $p$, $r$ and $FS$ are the same for both tanks. So equal mass means $\rho_{Al}/\sigma_{Al} = \rho_{st}/\sigma_{st}$. Solve that for the steel's strength:

  $$\sigma_{st} = \sigma_{Al}\,\frac{\rho_{st}}{\rho_{Al}} = {{sy}}\times\frac{ {{rho}} }{2{,}700} = {{need:4}}\,\text{MPa}$$

  That's nearly three times the strength of the aluminum, because the steel is nearly three times as dense. It's far beyond annealed steel, and at or past the top of the range for cold-worked sheet, so when strength is all that's being compared, aluminum wins.
```

## Matching material to job

No rocket is built from a single material. Each part gets the material that suits what that part has to survive, and the usual choices look like this:

| Part | Main demand | Typical choice |
|---|---|---|
| Propellant tanks | Cryogenic, pressure, low mass or low cost | Al–Li (Falcon 9, Space Shuttle External Tank); stainless (Starship) |
| Interstages, fairings | Stiffness at low mass, no cryogens | Carbon-fiber sandwich panels (Falcon 9 fairing and interstage) |
| Hot engine parts | Strength at 600 °C+, oxidizing gas | Nickel superalloys; copper alloys for chamber walls that must conduct heat |
| Grid fins, aerodynamic control | Heat, loads, cost | Titanium (Falcon 9's grid fins) |
| High-pressure bottles | Highest strength per kg | Composite overwrapped pressure vessels ([COPVs](term:copv)) |
| Reentry shell | Strength when hot | Stainless, tiles on the hot side |

The habit to take from this is to rank materials for one job at one temperature, and to give the ranking columns for cost and for how hard the thing is to make. Asked without those, "which material is best?" has no answer, and that's how two competent teams could end up with aluminum–lithium and with stainless steel for the same kind of tank.

```problem
id: one-material-rocket
type: self
level: 2
prompt: |
  A colleague has been reading the first table of this lesson: carbon fiber has a specific strength of 375, against 204 for aluminum–lithium and 134 for Inconel. They write: "So why don't we build the whole rocket out of carbon fiber? It's nearly twice as good as anything else."

  Write your reply. Name a part of the rocket where they're right, with a figure for the mass it would save over aluminum–lithium. Then name two parts where it would fail, say what would go wrong, and say what you'd use there.

  (Carbon-fiber laminate: $\rho = 1{,}600\,\text{kg/m}^3$, $E = 55\,\text{GPa}$.)
rubric:
  - Names a cool, dry shell such as the fairing or the interstage (or a gas bottle), and backs it with a figure from the property that sets that part's mass, for example $\rho/\sqrt{E}$ of 216 against 310, about 30% lighter
  - Gives the temperature limit, with the resin softening at 120 to 180 °C, and names a hot part it rules out
  - Names a second part and a fitting material for each, such as a nickel superalloy for a turbine or titanium for grid fins
  - (Bonus) Mentions that a laminate breaks at about 1% strain without yielding first, or what it costs to make
solution: |
  You're right about some of it. The fairing and the interstage are big dry shells that never touch a cryogenic liquid, and what limits them is buckling. What counts there is $\rho/\sqrt{E}$, and carbon fiber has $1{,}600/\sqrt{55} = 216$ against 310 for aluminum–lithium. So the same smooth shell would be about 30% lighter. That's less than the table of strengths promised, because strength isn't what sizes it, but I'd take it. High-pressure gas bottles are another good place, and there it really is the strength that counts.

  It can't go anywhere hot. The resin that holds the fibers softens at 120 to 180 °C. A turbine runs in gas at many hundreds of degrees, so there I'd use a nickel superalloy such as Inconel 718, which keeps nearly all its strength past 600 °C. The grid fins of a returning booster are heated by the air, and titanium does that job. The 134 and the 375 are both numbers for a workshop at 20 °C, and in the turbine the carbon-fiber number is zero.

  I'd also be careful wherever a part has to give a little before it breaks. A laminate stretches by about 1% and then lets go with no warning, where a metal would have yielded first.
```

:::recap
- [[specific-strength|Specific strength]] ($\sigma/\rho$) sets the mass of strength-limited parts such as tank skins. [[specific-stiffness|Specific stiffness]] ($E/\rho$) is nearly the same for all the structural metals in the table ($\approx 24$–$28\,\text{MN·m/kg}$). A buckling-limited shell carrying a given load has a mass that goes as $\rho/\sqrt{E}$, which still favors the lighter metals.
- Temperature reorders the table. Many metals strengthen when cold. Aluminum loses its strength above about 150 to 200 °C and has little left by 500 °C, and the resin of a carbon-fiber composite softens at 120 to 180 °C, while stainless steel keeps a useful part of its strength and superalloys keep nearly all of theirs.
- On mass alone stainless steel is the heavier choice, but it gets stronger in the cold, stays useful in the heat, costs less and welds easily. Starship's design wagers that this outweighs the mass penalty for a reusable ship.
- Materials are chosen part by part: Al–Li tanks, composite fairings, titanium grid fins, superalloy hot sections.
- Typical property values are good to about 10%. Design uses certified allowables, not handbook typicals.
:::
