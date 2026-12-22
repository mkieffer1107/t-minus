---
id: materials
title: Rocket Materials
summary: How aluminum–lithium, stainless steel, titanium, composites and superalloys compare as structural materials, how temperature changes the comparison, and why Starship is built of steel.
minutes: 36
prereqs:
  - pressure-vessels
objectives:
  - Compare materials by specific strength and specific stiffness
  - Explain how cryogenic and high temperatures change the ranking
  - Explain the engineering case for stainless steel on Starship
  - Match materials to engine, tank and structural applications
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

But yielding isn't the only way a rocket structure fails. A lot of it, as we saw in [the buckling lesson](lesson:buckling), fails by [[shell-buckling|shell buckling]] long before the metal yields, and buckling doesn't care how strong the material is. It cares how stiff it is, and stiffness is Young's modulus, $E$. So we need a stiffness per kilogram as well. The simplest one is the [[specific-stiffness|specific stiffness]], $E/\rho$, and it's what sets the mass of something like a tie rod that mustn't stretch by more than a given amount. A shell limited by buckling brings $E$ in less directly, and we'll work that out in a moment.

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

## A shell that buckles

A rocket's skin isn't a tie rod, though. It's a thin shell, and what limits a thin shell in compression is buckling, so does the choice of metal matter there? The buckling lesson gave us the stress at which the wall of a thin cylinder wrinkles,

$$\sigma_{cr} \approx 0.6\,\gamma\,E\,\frac{t}{r}$$

where $\gamma$ is the knockdown factor that allows for imperfections. I'll fold $0.6\,\gamma$ into a single constant $k$ and write $\sigma_{cr} \approx k\,E\,t/r$.

:::think
A thin cylindrical skin of radius $r$ buckles at a stress $\sigma_{cr} \approx k\,E\,t/r$. It has to carry a given compressive load, $N$ for each unit length of its circumference. Which combination of material properties sets the mass per unit area of the skin? There's a tempting shortcut, which is to hold $\sigma_{cr}$ fixed and solve for $t$. Why is that wrong?

---

The stress in the skin is the load spread over its thickness, $N/t$, so the stress isn't something the job hands us. A thinner skin carries the same load at a higher stress. If we held $\sigma_{cr}$ fixed, we'd be comparing a thin steel skin and a thick aluminum one as though they felt the same stress, when the steel one actually feels more. The honest condition is that the stress the load produces just reaches the buckling stress:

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
  A thin cylindrical skin of radius `r` is to be made just thick enough that it buckles at a stress `scr`. Its buckling stress is $\sigma_{cr} = k\,E\,t/r$, with the knockdown factor folded into the constant `k`. Write the skin's mass per unit area as a function of `rho`, `scr`, `r`, `k` and `E` (in any consistent units).
answer: rho * scr * r / (k * E)
answerTex: \frac{\rho\,\sigma_{cr}\,r}{k\,E}
solution: |
  This time the buckling stress is given, so the formula can be solved for the thickness directly. Multiply both sides of $\sigma_{cr} = kEt/r$ by $r/(kE)$ to get $t = \sigma_{cr}\,r/(kE)$, and then multiply by the density:

  $$\frac{m}{A} = \rho\,t = \frac{\rho\,\sigma_{cr}\,r}{k\,E}$$

  With the buckling stress fixed, the material appears only through $\rho/E$, which is the specific stiffness turned upside down. That's not the same as fixing the load. If it's the load per unit of circumference that's fixed, the stress itself depends on $t$, and the material comes in through $\rho/\sqrt{E}$, as we found in the lesson.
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

## Why Starship is made of stainless steel

Now we can go back to the puzzle we started with. On the room-temperature numbers, steel loses. Aluminum–lithium beats a typical cold-rolled stainless on specific strength by about 1.7 to 1 (204 against 122), and carbon fiber beats the steel by 3 to 1. If the lightest possible tank were the only goal, nobody would choose steel, and SpaceX's own early design for Starship was in fact carbon fiber, far enough along that a large carbon-fiber test tank was built. The company switched to stainless around the end of 2018, and the prototypes that flew from 2019 on were steel. Stainless wasn't new to rockets (the Atlas and Centaur balloon tanks of the buckling lesson were stainless steel), but it was a surprising thing to go back to. The case for it isn't about the tank on its own. It's about the vehicle as a whole, and it has four parts.

The first is the cold. Starship's propellants are liquid oxygen and liquid methane, loaded at or below their boiling points of about 90 K and 112 K, so the tanks carry their load at just the temperature where cryogenic strengthening does its work, and that wins back part of steel's mass penalty.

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

:::recap
- [[specific-strength|Specific strength]] ($\sigma/\rho$) sets the mass of strength-limited parts such as tank skins. [[specific-stiffness|Specific stiffness]] ($E/\rho$) is nearly the same for all the structural metals in the table ($\approx 24$–$28\,\text{MN·m/kg}$). A buckling-limited shell carrying a given load has a mass that goes as $\rho/\sqrt{E}$, which still favors the lighter metals.
- Temperature reorders the table. Many metals strengthen when cold. Aluminum loses its strength above about 150 to 200 °C and has little left by 500 °C, and the resin of a carbon-fiber composite softens at 120 to 180 °C, while stainless steel keeps a useful part of its strength and superalloys keep nearly all of theirs.
- On mass alone stainless steel is the heavier choice, but it gets stronger in the cold, stays useful in the heat, costs less and welds easily. Starship's design wagers that this outweighs the mass penalty for a reusable ship.
- Materials are chosen part by part: Al–Li tanks, composite fairings, titanium grid fins, superalloy hot sections.
- Typical property values are good to about 10%. Design uses certified allowables, not handbook typicals.
:::
