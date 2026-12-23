---
id: thermal-protection
title: Thermal Protection Systems
summary: How hot a surface gets under reentry heating, the three ways of protecting a vehicle from it (ablators, ceramic tiles and hot structures), and how thick an ablator or a tile has to be.
minutes: 95
prereqs:
  - reentry
  - radiation-space
  - thermal-circuits
exercises:
  - reentry
  - thermal-circuits
objectives:
  - Compute the radiative-equilibrium temperature of a surface under a given heat flux
  - Explain how an ablator carries heat away, and work out how much of it an entry uses up
  - Explain how a ceramic tile protects the structure behind it, how thick it has to be and what damage does to it
  - Choose a TPS for a given entry, and compare the choices made for capsules, the Shuttle and Starship
practice:
  - smallest-nose
  - is-the-margin-enough
  - ablator-mass
  - how-thick-a-tile
  - fly-it-again
  - thicker-tiles
  - gouged-tile
terms:
  - thermal-protection-system
  - ablation
  - ceramic-tile
  - heat-shield
  - hot-structure
  - transpiration-cooling
  - heat-soak
notes: "q = ε σ T⁴ → T_wall for 100-1500 kW/m². PICA on Dragon; Shuttle tiles (94% air); Starship hex tiles on
  steel with a higher allowable back-face temperature. Total heat load vs peak flux (insulator sizing).
  Widget: heat flux → equilibrium wall temperature with material limit bands."
---

In [Reentry and Aerodynamic Heating](lesson:reentry) we found that a vehicle coming home from orbit carries tens of megajoules of kinetic energy in every kilogram, enough to vaporize it about twice over, and that a blunt shape sends most of that energy into the air and leaves it behind in the wake. But most isn't all. The share that does reach the surface arrives as a heat flux of hundreds of kilowatts to a few megawatts on each square meter, and it keeps arriving for minutes.

Something has to stand between that flux and the aluminum, the steel or the crew. It's called the [[thermal-protection-system]], or TPS, and on a capsule the part of it that faces the flow is the [[heat-shield|heat shield]]. Engineers have found three ways to build one. The material can be allowed to burn away, it can glow and throw the heat back out as radiation, or the structure itself can be made of something that's able to run hot. To choose between them we need one number first, which is how hot the surface gets.

## How hot does a surface get?

Take one square meter of surface with a heat flux $q$ arriving on it, in watts per square meter. (The reentry lesson wrote it $\dot q$, because in that part $q$ is the dynamic pressure; in this part $q$ is always a flux.) Suppose for now that the surface is a good insulator, so almost none of that heat can get inward, and that nothing burns or melts off it. Where can the heat go?

There's only one way out, which is to radiate it. A cold surface radiates very little, so at first more heat arrives than leaves, and the surface warms up. But radiation climbs steeply with temperature. The [[stefan-boltzmann-law|Stefan–Boltzmann law]] that we used in [Radiative Balance in Space](lesson:radiation-space) says a surface at temperature $T_w$ with [[emissivity]] $\varepsilon$ sends out $\varepsilon\sigma T_w^4$ watts from each square meter, where $\sigma = 5.67\times10^{-8}\,\text{W/(m}^2\text{K}^4)$. So the surface goes on warming until it radiates exactly as much as it receives, and there it stays. This is called radiative equilibrium, and it's the balance that set a satellite's temperature in sunlight, with hot air doing the heating in place of the Sun.

:::think
What temperature does the wall settle at?

```formula
lhs: T_w
answer: (q / (eps * sigma))^(1/4)
vars: [q, eps, sigma]
symbols: {eps: \varepsilon, sigma: \sigma}
catch:
  - answer: q / (eps * sigma)
    say: That's the fourth power of the temperature. One step to go.
  - answer: (eps * q / sigma)^(1/4)
    say: Here a better emitter runs hotter. Does that seem right?
  - answer: (q / sigma)^(1/4)
    say: That's a perfectly black wall. This one has an emissivity.
```

---

The wall stops warming when what it radiates matches what arrives. Write that down, divide both sides by $\varepsilon\sigma$ and take the fourth root:

$$q = \varepsilon\,\sigma\,T_w^4 \qquad\Longrightarrow\qquad T_w = \left(\frac{q}{\varepsilon\,\sigma}\right)^{1/4}$$
:::

I've made two quiet choices. The $q$ stands for everything the hot gas delivers to the wall, and I've dropped the radiation the wall gets back from its surroundings, the $T_{\text{sink}}^4$ term of the radiator lesson, because next to the fourth power of a wall at well over a thousand kelvin it's negligible.

Now some numbers. Take $\varepsilon = 0.85$, which is typical of a high-emissivity ceramic or carbon surface, and a flux of $100\,\text{kW/m}^2$, which is $10^5\,\text{W/m}^2$. Then $q/\varepsilon\sigma = 10^5/(0.85 \times 5.67\times10^{-8}) = 2.1\times10^{12}\,\text{K}^4$, and the fourth root of that (take the square root twice) is about $1{,}200\,\text{K}$. Larger fluxes give the rest of the table.

| Heat flux $q$ | Wall temperature $T_w$ |
|:--:|:--:|
| 100 kW/m² | ≈ 1,200 K |
| 500 kW/m² | ≈ 1,800 K |
| 1 MW/m² | ≈ 2,130 K |
| 1.5 MW/m² | ≈ 2,360 K |

We've met one of these already. The capsule example in the reentry lesson took $310\,\text{kW/m}^2$ at this emissivity and settled at about $1{,}600\,\text{K}$, which sits between the first two rows.

An engineer reads this table from left to right, as a demand. The flux is whatever the entry makes it, the flux sets the temperature, and the material has to survive that temperature. The fourth root helps us and hurts us. It helps because temperature moves so much less than flux. From the top row to the bottom the flux goes up by a factor of 15, and the temperature only by $15^{1/4} \approx 2$, so a modest overshoot in flux doesn't melt the surface. It hurts because even the smallest flux in the table already means $1{,}200\,\text{K}$, and materials give out quickly up there. Silica tiles are good to roughly $1{,}500\,\text{K}$ at the surface (about $1{,}260\,^\circ\text{C}$ for the Shuttle's black tiles), and reinforced carbon-carbon to something like $1{,}900\,\text{K}$ in air. Look where those fall in the table. The tile limit comes somewhere between the first and second rows, and carbon-carbon gives out just past the second. Above those temperatures no material in regular use can sit in equilibrium and just glow, and the surface has to do something else to survive.

:::think
Why would you want a reusable surface to have a high emissivity, close to $0.9$? Suppose a coating lowered $\varepsilon$ from $0.9$ to $0.45$ at the same flux. What happens to $T_w$?

---
In $T_w = (q/\varepsilon\sigma)^{1/4}$ the emissivity sits underneath, so $T_w \propto \varepsilon^{-1/4}$, and halving $\varepsilon$ raises the temperature by a factor of $2^{1/4} = 1.19$. A surface that was at $1{,}500\,\text{K}$ goes to nearly $1{,}800\,\text{K}$, almost $300\,\text{K}$ hotter, with no more heat arriving than before. The reason is that radiating is the surface's only way of getting rid of heat, so a poor emitter has to run hotter to push the same flux out.

This is the trade we met in [Radiators](lesson:radiators-heat-rejection), seen from the other side. There we wanted a good emitter so that a radiator could reject a heat load we had chosen. Here the vehicle itself is the radiator, and it doesn't get to choose the load.
:::

How far can we trust this? A real surface departs from the idealization in three ways. Some heat does get conducted inward, which is the [[heat-soak]] we'll come to with the tiles. The flux that a hot wall receives is lower than the cold-wall flux that handbooks tabulate, because the heating is driven by how much hotter the gas is than the wall. And at the highest speeds the hot shock layer itself radiates onto the surface and adds to the load. So radiative equilibrium is a good first estimate for a reusable surface, which really does work by glowing, and a poor one for an ablator.

```problem
id: wall-temperature
level: 1
quick: true
params:
  q: {range: [100, 1500], step: 50}
  eps: {range: [0.5, 0.95], step: 0.05}
derived:
  T: (q * 1000 / (eps * sigma_sb))^0.25
prompts:
  - |
    A surface that doesn't ablate has emissivity ${{eps}}$. It receives a heat flux of ${{q}}\,\text{kW/m}^2$ and re-radiates all of it. What is its equilibrium temperature?
  - |
    Find the radiative-equilibrium wall temperature for a heat flux of ${{q}}\,\text{kW/m}^2$ on a surface with $\varepsilon = {{eps}}$.
answer: T
unit: K
tolerance: 0.01
hint: The wall warms until it radiates what it receives, so $T = (q/\varepsilon\sigma)^{1/4}$. Put $q$ in W/m², not kW/m².
solution: |
  The wall warms until it radiates as much as arrives, $q = \varepsilon\sigma T_w^4$. Turn the flux into watts per square meter, divide by $\varepsilon\sigma$ and take the fourth root:

  $$\begin{aligned} T_w &= \left(\frac{q}{\varepsilon\sigma}\right)^{1/4} \\ &= \left(\frac{ {{q}}\times10^3 }{ {{eps}} \times 5.67\times10^{-8} }\right)^{1/4} \\ &\approx {{T:4}}\,\text{K} \end{aligned}$$
```

```problem
id: wall-temperature-expr
type: expression
level: 2
vars: {q: [1e5, 1.5e6], eps: [0.5, 0.95], sigma: [5.6e-8, 5.8e-8]}
symbols: {eps: \varepsilon, sigma: \sigma}
lhs: T_w
prompt: |
  Write the radiative-equilibrium wall temperature in terms of the flux $q$, the emissivity $\varepsilon$ and the Stefan–Boltzmann constant $\sigma$.
answer: (q / (eps * sigma))^0.25
catch:
  - {answer: q / (eps * sigma), say: "That's the fourth power of the temperature."}
  - {answer: (eps * q / sigma)^0.25, say: "Here a better emitter runs hotter. Which side of the balance is the emissivity on?"}
answerTex: \left(\frac{q}{\varepsilon\sigma}\right)^{1/4}
solution: |
  In equilibrium the flux coming in equals the flux radiated away, $q = \varepsilon\sigma T_w^4$. Divide both sides by $\varepsilon\sigma$ and take the fourth root.
```

```problem
id: flux-for-limit
level: 2
cases:
  - {mat: "Silica tile", T: 1500}
  - {mat: "Carbon-carbon", T: 1900}
  - {mat: "A stainless-steel skin", T: 1100}
params:
  eps: {range: [0.7, 0.95], step: 0.05}
derived:
  q: eps * sigma_sb * T^4 / 1000
  qW: q * 1000
prompt: |
  {{mat}} ($\varepsilon = {{eps}}$) can tolerate a surface temperature of about ${{T}}\,\text{K}$ (a rounded, illustrative limit). What is the highest heat flux it can re-radiate in equilibrium?
answer: q
unit: kW/m²
tolerance: 0.02
solution: |
  This is the equilibrium balance read the other way. The most the surface can radiate at its limit is the most it can take:

  $$q = \varepsilon\sigma T^4 = {{eps}} \times 5.67\times10^{-8} \times {{T}}^4 \approx {{qW:3}}\,\text{W/m}^2 = {{q:3}}\,\text{kW/m}^2$$

  A faster or steeper entry goes past a limit like this one. A surface that can't radiate the flux away then has to be cooled, consumed or replaced.
```

```problem
id: flux-scaling
level: 2
params:
  T1: {range: [1000, 1600], step: 100}
  f: {choice: [1.5, 2, 3, 5]}
derived:
  T2: T1 * f^0.25
prompt: |
  The surface of a heat shield is at ${{T1}}\,\text{K}$ in radiative equilibrium. A steeper entry raises the heat flux by a factor of ${{f}}$, with the emissivity unchanged. What is the new surface temperature?
answer: T2
unit: K
tolerance: 0.01
hint: In equilibrium $q = \varepsilon\sigma T^4$, so $T \propto q^{1/4}$.
solution: |
  In equilibrium $q = \varepsilon\sigma T^4$, and the emissivity hasn't changed, so the temperature goes as the fourth root of the flux:

  $$T_2 = T_1\,f^{1/4} = {{T1}} \times {{f}}^{1/4} = {{T2:4}}\,\text{K}$$

  The fourth root squeezes the change down, but a rise of a couple of hundred kelvin can still take a material past its limit.
```

```problem
id: smallest-nose
level: 1
cases:
  - {mat: "silica tiles", Tl: 1500, h: 70, rho: 8.3e-5, rs: 8.3}
  - {mat: "silica tiles", Tl: 1500, h: 75, rho: 4.0e-5, rs: 4}
  - {mat: "carbon-carbon", Tl: 1900, h: 70, rho: 8.3e-5, rs: 8.3}
  - {mat: "carbon-carbon", Tl: 1900, h: 75, rho: 4.0e-5, rs: 4}
params:
  v: {range: [7200, 7600], step: 50}
derived:
  q: 0.85 * sigma_sb * Tl^4
  qk: q / 1000
  B: 1.74e-4 * v^3
  root: q / B
  r: rho * (B / q)^2
prompt: |
  This one is half done, and you finish it.

  You're shaping the nose of a winged vehicle that has to fly many times, so nothing on it may burn away. At the worst moment of its entry it's ${{h}}\,\text{km}$ up, where the air has a density of ${{rs}}\times10^{-5}\,\text{kg/m}^3$, and it's moving at ${{v}}\,\text{m/s}$. The nose will be covered in {{mat}} ($\varepsilon = 0.85$), which mustn't get hotter than about ${{Tl}}\,\text{K}$. What's the smallest nose radius you can allow?

  **First,** the limit on temperature is a limit on flux. At ${{Tl}}\,\text{K}$ the surface can radiate

  $$q = 0.85 \times 5.67\times10^{-8} \times {{Tl}}^4 \approx {{qk:4}}\,\text{kW/m}^2$$

  and no more than that may arrive.

  **Second,** the flux that does arrive depends on the nose radius $r_n$, the density and the speed. Work out how, and the limit on the flux becomes a limit on the radius.
answer: r
unit: m
tolerance: 0.04
hints:
  - |
    You want the Sutton–Graves law from [Reentry and Aerodynamic Heating](lesson:reentry): $q = 1.74\times10^{-4}\sqrt{\rho/r_n}\;v^3$, in SI units.
  - Set that equal to the most the surface can radiate, in W/m² and not kW/m², and solve for $r_n$.
solution: |
  The Sutton–Graves law gives the flux at the nose, $q = 1.74\times10^{-4}\sqrt{\rho/r_n}\;v^3$. A blunter nose is heated less, so the smallest radius allowed is the one that brings the flux exactly to the limit. Divide by everything but the root,

  $$\sqrt{\frac{\rho}{r_n}} = \frac{ {{qk:4}}\times10^3}{1.74\times10^{-4} \times {{v}}^3} \approx {{root:4}}$$

  then square both sides and solve for the radius:

  $$r_n = \frac{ {{rs}}\times10^{-5}}{({{root:4}})^2} \approx {{r:3}}\,\text{m}$$

  Try it for both materials and you'll see why the Shuttle's nose wasn't tiled. With tiles it would have had to be several meters in radius. Carbon-carbon lets it be about a meter or less.
```

```problem
id: is-the-margin-enough
level: 2
params:
  T1: {range: [1330, 1430], step: 10}
  x: {range: [15, 40], step: 5}
  e1: {choice: [0.7, 0.75, 0.8]}
derived:
  up: 1 + x / 100
  fac: up * 0.85 / e1
  fr: fac^0.25
  T2: T1 * fr
  spare: 1500 - T2
  naive: 1500 - T1
  size: abs(spare)
require: [size > 8]
prompt: |
  The tiles on the belly of a reusable vehicle are good to $1{,}500\,\text{K}$ at the surface. The analysis for the next flight predicts ${{T1}}\,\text{K}$, using an emissivity of $0.85$, and the report calls the ${{naive}}\,\text{K}$ in between "a comfortable margin".

  You've been asked to approve it. You look into two things. When the method that predicts the heat flux was checked against earlier flights, the real flux was as much as ${{x}}\%$ higher than it had predicted. And tiles taken off after a number of flights had an emissivity as low as ${{e1}}$, because their coating had worn.

  Suppose both of these go against you at once. How many kelvin are left before the limit? Make it negative if the surface goes past it.
answer: spare
unit: K
tolerance: 0.02
abs: 3
hints:
  - You haven't been given the flux. Do you need it, or only how it changes?
  - The temperature goes as the fourth root of $q/\varepsilon$.
solution: |
  The flux isn't given, but we know the temperature it leads to and by what factor things could get worse, and $T_w = (q/\varepsilon\sigma)^{1/4}$ tells us how the temperature follows. More flux raises it, and so does a lower emissivity:

  $$T_w = {{T1}} \times \left(\frac{ {{up}} \times 0.85}{ {{e1}} }\right)^{1/4} = {{T1}} \times {{fac:4}}^{1/4} \approx {{T2:4}}\,\text{K}$$

  Against the limit of $1{,}500\,\text{K}$ that leaves $1{,}500 - {{T2:4}} \approx {{spare:.0f}}\,\text{K}$.

  If that's negative I wouldn't approve it as it stands. I'd ask for a better heating estimate or a gentler entry, or have the worn tiles recoated. If it's positive but small I'd still want to know what else could go wrong. The ${{naive}}\,\text{K}$ sounded comfortable because nobody had said what it had to cover.
```

## Ablators: protection by consumption

A capsule coming back from the Moon takes a megawatt or more on each square meter. Look at the bottom rows of the table. The equilibrium temperature there is beyond what even carbon-carbon can stand, so there's no point asking the wall to reach equilibrium. We let it be consumed, and arrange for it to be consumed slowly.

An ablator is a material made to decompose and erode under the heat, and the process is called [[ablation]]. It protects the vehicle in several ways, one leading to the next. The material is a fiber or carbon skeleton filled with a resin. When the resin gets hot enough it pyrolyzes, which means it breaks down chemically into gas, and breaking it down soaks up a great deal of energy for every kilogram. The gas then has to get out, and the only way out is through the surface, into the boundary layer. There it thickens the layer of gas that the heat has to cross and pushes the hot flow a little away from the wall, so less heat arrives in the first place. This effect is called blowing. What the resin leaves behind is char, a porous crust of carbon, which is a good insulator and which glows and radiates heat away the way a tile does. And finally the char itself is slowly oxidized or shed, and whatever leaves takes its heat with it.

::figure[An ablating heat shield in section, partway through an entry. The resin decomposes in a thin pyrolysis zone. Its gases seep out through the porous char and thicken the boundary layer, while the char surface glows and slowly recedes.]{src="figures/thermal-protection-ablator.svg" alt="Cross-section of an ablative heat shield. From the hot gas downward: the boundary layer, into which pyrolysis gases are blown; the receding char surface, with the original surface shown dashed above it; a porous char layer that radiates from its surface; a thin pyrolysis zone where the resin decomposes; the untouched virgin material; and the bonded structure beneath."}

That's a lot of chemistry and gas dynamics, but because material leaves, we can do the bookkeeping as a simple exchange. Lump all four effects into one number, the effective heat of ablation $H_{\text{eff}}$, which is how much incoming heat one kilogram of ablator disposes of by the time it's gone. For good ablators it's very roughly tens of $\text{MJ/kg}$, and it's sensitive to the conditions.

Now, how much heat is there to dispose of? Over the whole entry, each square meter of shield receives a total that we'll call $Q''$. That's the flux added up over time, $Q'' = \int q\,dt$, in joules per square meter, and it's the [[heat-load]] of the reentry lesson.

:::think
The ablator has density $\rho$. How thick a layer of it is gone by the end of the entry?

```formula
lhs: \text{recession}
answer: Q / (H * rho)
vars: [Q, H, rho]
symbols: {Q: "Q''", H: "H_{\\text{eff}}", rho: \rho}
catch:
  - answer: Q / H
    say: That's how many kilograms each square meter loses. How thick a layer is that?
  - answer: Q * rho / H
    say: Check the units. They should come out as meters.
```

---

If each kilogram takes care of $H_{\text{eff}}$ joules, the square meter has to give up $Q''/H_{\text{eff}}$ kilograms. Check the units: $(\text{J/m}^2)/(\text{J/kg}) = \text{kg/m}^2$, a mass for each square meter, as it should be. And how thick a layer is that? Those kilograms are spread over one square meter of a material with density $\rho$, so divide by $\rho$, and $(\text{kg/m}^2)/(\text{kg/m}^3)$ leaves meters:

$$\frac{m_{\text{lost}}}{A} \approx \frac{Q''}{H_{\text{eff}}}, \qquad \text{recession} \approx \frac{m_{\text{lost}}/A}{\rho} = \frac{Q''}{H_{\text{eff}}\,\rho}$$
:::

:::example[How much ablator?]
A capsule's heat shield receives a total heat load of $200\,\text{MJ/m}^2$ in the stagnation region. Take an effective heat of ablation of $25\,\text{MJ/kg}$ and a density of $270\,\text{kg/m}^3$ (a light, PICA-like value). Estimate the mass and the thickness that are consumed.

---
What we're given is a total amount of heat and not a flux, and an ablator doesn't sit at a temperature we could solve for. So this is a job for the bookkeeping: joules to kilograms, and kilograms to millimeters. Each kilogram disposes of $25\,\text{MJ}$ and there are $200\,\text{MJ}$ to dispose of on each square meter, so the mass lost per unit area is $Q''/H_{\text{eff}} = 200/25 = 8\,\text{kg/m}^2$. Dividing by the density turns that into a thickness, and the recession is $8/270 = 0.030\,\text{m}$, about $30\,\text{mm}$.

A real shield is thicker than this. Under the part that's consumed it needs an insulating layer to keep the structure within its limits, it carries a margin on the heat load, and some char is always left over at the end. Both of our figures are illustrative, since $H_{\text{eff}}$ varies widely with conditions, but this is how a first sizing goes.
:::

Ablators are the dependable standard for capsules. Apollo used a phenolic-epoxy ablator in a honeycomb matrix (Avcoat), and Orion went back to an Avcoat design. The Dragon capsule's heat shield is made of PICA-X, SpaceX's own version of PICA (phenolic-impregnated carbon ablator, originally developed at NASA Ames). An ablator has no moving parts, it tolerates a very high flux, and a small nick or gouge in it doesn't matter much. What you pay is that it gets used up, so the shield has to be replaced or rebuilt after a flight, and the surface recedes unevenly as it goes, which changes the shape the air sees and with it the aerodynamics.

```problem
id: ablator-thickness
level: 2
params:
  Q: {range: [50, 400], step: 25}
  H: {range: [10, 50], step: 5}
  rho: {choice: [270, 500, 1000]}
derived:
  ml: Q / H
  th: ml / rho * 1000
prompt: |
  A heat shield absorbs a total heat load of ${{Q}}\,\text{MJ/m}^2$. Its ablator has an effective heat of ablation of ${{H}}\,\text{MJ/kg}$ and a density of ${{rho}}\,\text{kg/m}^3$. How many millimeters of material recede?
answer: th
unit: mm
tolerance: 0.03
solution: |
  First find how many kilograms each square meter has to give up. Each kilogram disposes of ${{H}}\,\text{MJ}$ and there are ${{Q}}\,\text{MJ}$ on each square meter, so the mass lost is ${{Q}}/{{H}} = {{ml}}\,\text{kg/m}^2$.

  Then divide by the density to turn that mass into a depth of material: ${{ml}}/{{rho}} = {{th:3}}\times10^{-3}\,\text{m}$, which is ${{th:3}}\,\text{mm}$.
```

```problem
id: ablator-mass
level: 3
params:
  qp: {range: [200, 1000], step: 100}
  t: {range: [60, 300], step: 20}
  H: {range: [15, 40], step: 5}
  m: {choice: [1, 1.5, 2]}
derived:
  Qpp: 0.5 * qp * 1000 * t / 1e6
  ml: Qpp / H
  mass: ml * m
prompt: |
  The heat flux on a capsule heat shield rises and falls roughly as a triangle, peaking at ${{qp}}\,\text{kW/m}^2$ over a total duration of ${{t}}\,\text{s}$. The ablator has $H_{\text{eff}} = {{H}}\,\text{MJ/kg}$, and the design applies a margin factor of ${{m}}$ to the load. What mass of ablated material per square meter should be allowed for? (Count only the material consumed, not the insulating layer or the structure behind it.)
answer: mass
unit: kg/m²
tolerance: 0.03
hints:
  - The heat load is the area under the flux curve. A triangle's area is $\tfrac12 \times \text{base} \times \text{height}$, so $Q'' = \tfrac12 q_p t$.
  - Divide by $H_{\text{eff}}$ to get the mass consumed, then multiply by the margin.
solution: |
  The heat load is the area under the flux curve, here a triangle, so $Q'' = \tfrac12 q_p t = \tfrac12 \times {{qp}}\times10^3 \times {{t}} = {{Qpp}}\times10^6\,\text{J/m}^2$, which is ${{Qpp}}\,\text{MJ/m}^2$.

  Each kilogram disposes of $H_{\text{eff}}$, so the mass consumed is $Q''/H_{\text{eff}} = {{Qpp}}/{{H}} = {{ml}}\,\text{kg/m}^2$, and with the margin applied it's ${{m}} \times {{ml}} = {{mass:3}}\,\text{kg/m}^2$.

  The peak flux alone couldn't have given us this. A short pulse and a long one with the same peak need very different amounts of material.
```

```problem
id: fly-it-again
level: 3
params:
  th: {range: [40, 60], step: 5}
  q1: {range: [400, 700], step: 50}
  t1: {range: [160, 300], step: 20}
  H: {range: [20, 32], step: 2}
  q2: {range: [1000, 1600], step: 100}
  t2: {range: [160, 240], step: 20}
  y: {choice: [10, 12, 15]}
derived:
  Q1: q1 * t1 / 2000
  Q2: q2 * t2 / 2000
  s1: round(Q1 / (H * 270) * 1000, 1)
  s2: s1 * Q2 / Q1
  s2m: 1.25 * s2
  left1: th - s1
  spare: left1 - s2m - y
  size: abs(spare)
  Hm: Q1 / (s1 / 1000 * 270)
  dur: abs(t2 / t1 - 1)
require: [size > 2, s2m > 10, dur > 0.15]
prompt: |
  A capsule has come back from low orbit, and its heat shield has been measured. The ablator was ${{th}}\,\text{mm}$ thick before the flight, and ${{s1:.1f}}\,\text{mm}$ of it is gone. Its density is $270\,\text{kg/m}^3$. Gauges in the shield show that the heat flux rose to ${{q1}}\,\text{kW/m}^2$ and fell again over ${{t1}}\,\text{s}$, roughly as a triangle.

  The program would like to fly that same shield again, just as it is, on a trip around the Moon. The flux on the way home will peak at ${{q2}}\,\text{kW/m}^2$, again roughly as a triangle, over ${{t2}}\,\text{s}$. The rules ask for a margin of 25% on the heat load, and at the end ${{y}}\,\text{mm}$ of ablator must be left to keep the structure cool.

  Can it go? Answer with the millimeters to spare, and make it negative if the shield is too thin. Assume that a kilogram of this ablator disposes of as much heat on the second flight as it did on the first.
answer: spare
unit: mm
tolerance: 0.03
abs: 0.7
hints:
  - Nobody has told you the heat of ablation. What does the first flight tell you about it?
  - The recession goes as the heat load, which is the area under the flux curve, and not as the peak flux.
  - Count what's left after the first flight, and take off the second flight with its margin and the layer that has to remain.
solution: |
  We need the second flight's recession, and for that we'd want $H_{\text{eff}}$. It isn't given, but the first flight measured it for us. The heat loads are the areas of the two triangles,

  $$Q''_1 = \tfrac12 \times {{q1}} \times {{t1}}/1{,}000 = {{Q1}}\,\text{MJ/m}^2, \qquad Q''_2 = \tfrac12 \times {{q2}} \times {{t2}}/1{,}000 = {{Q2}}\,\text{MJ/m}^2$$

  and with the same material the recession is in proportion to them. (If you'd rather go by way of $H_{\text{eff}}$, it's about ${{Hm:3}}\,\text{MJ/kg}$, and the density then drops out again.) So the second flight takes ${{s1:.1f}} \times {{Q2}}/{{Q1}} \approx {{s2:4}}\,\text{mm}$, and with the margin $1.25 \times {{s2:4}} \approx {{s2m:4}}\,\text{mm}$.

  After the first flight there are ${{th}} - {{s1:.1f}} = {{left1:.1f}}\,\text{mm}$. Take off the second flight and the layer that must remain:

  $$ {{left1:.1f}} - {{s2m:4}} - {{y}} \approx {{spare:3}}\,\text{mm}$$

  If that's negative the shield stays at home. Even if it's positive I'd be careful. $H_{\text{eff}}$ depends on the conditions, and the second flight is far hotter than the one it was measured on.
```

## Ceramic tiles: protection by radiation

A capsule can afford a shield that's consumed, because the shield is small and can be replaced after each flight. A winged orbiter has its whole airframe to cover and is meant to fly again and again, so it needs a surface that doesn't erode. The Space Shuttle's answer was the [[ceramic-tile]]. Some $24{,}000$ of them, made of silica fiber, were bonded to its aluminum airframe.

You might expect the important property of a tile to be strength, and it isn't. What matters is a very low thermal conductivity. Shuttle tiles were about $94\%$ air by volume, a rigid foam of silica fibers with almost nothing in it for heat to travel along. So during entry the tile's surface did what the first section described. It couldn't pass the heat inward, it warmed until it glowed at roughly $1{,}500\,\text{K}$, and it radiated most of the heat straight back out, in radiative equilibrium, while the inside of the tile stayed cool enough to protect the aluminum behind it. Famously, a tile fresh from a furnace could be held by its edges.

The weakness of tiles is mechanical. The ceramic is brittle and can take very little strain, and the aluminum airframe under it flexes, so a tile glued straight to the skin would crack. Each tile was bonded through a felt strain-isolation pad instead, and separated from its neighbors by gaps, as the drawing shows.

::figure[Shuttle-style tiles in section. The coated surface glows near 1,500 K and radiates most of the heat away. The low-conductivity silica beneath lets only a little soak inward, and a felt pad isolates the brittle tile from the flexing aluminum skin.]{src="figures/thermal-protection-tile.svg" alt="Cross-section of two ceramic tiles bonded to an aluminum skin. Each tile has a thin dark coating on its hot surface, a thick body of silica fiber below, and a felt strain-isolation pad between the tile and the skin. A gap with filler separates the two tiles. Wavy arrows show radiation leaving the hot surface; a smaller arrow shows heat soaking inward toward the aluminum."}

That makes the tiles survivable, but it doesn't make them robust. They're easily damaged by an impact, each one has to be inspected individually, and the whole system takes a great deal of labor between flights. And tiles couldn't go everywhere. The most exposed places, the nose cap and the leading edges of the wings, got hotter than a tile could take, and they were made of reinforced carbon-carbon instead. In 2003 the loss of Columbia followed damage to one of those leading-edge panels by debris during launch.

## How far the heat gets in

Very low conductivity isn't zero conductivity. Heat still diffuses into the tile, and an entry lasts a long time. So how deep does the heat get in a time $t$? The answer will tell us how thick a tile has to be.

The thermal circuits of [Thermal Circuits and Transients](lesson:thermal-circuits) are enough to get it in outline. Take a layer of the tile of depth $\delta$, and one square meter of it. For that layer to warm up, two things have to happen. Heat has to cross it by conduction, against a [[thermal-resistance|thermal resistance]] of $\delta/k$ (the $L/kA$ of that lesson, with $A = 1$). And the heat has to fill it, because the layer has a [[thermal-capacitance|thermal capacitance]], its mass times its specific heat, which for one square meter is $\rho c\,\delta$. A resistance feeding a capacitance warms up with the time constant $\tau = R_{th}C_{th}$.

So every depth has a time constant of its own. After a time $t$, a layer whose time constant is much shorter than $t$ has had plenty of time to warm through, and one whose time constant is much longer has hardly noticed. So the heat has reached about the depth whose time constant equals the time that's gone by.

:::think
How deep has the heat gotten after a time $t$?

```formula
lhs: \delta
answer: sqrt(k * t / (rho * c))
vars: [k, t, rho, c]
symbols: {rho: \rho}
catch:
  - answer: k * t / (rho * c)
    say: That's an area. The depth went into the time constant twice.
  - answer: sqrt(rho * c * t / k)
    say: Here a better conductor lets the heat in less far. Which way up should it be?
```

---

Multiply the resistance by the capacitance to get the layer's time constant:

$$\tau = \frac{\delta}{k}\times\rho c\,\delta = \frac{\rho c\,\delta^2}{k}$$

Set $\tau = t$, solve for $\delta^2 = kt/(\rho c)$, and take the square root:

$$\delta \approx \sqrt{\kappa\,t}, \qquad \kappa = \frac{k}{\rho c}$$
:::

Where did the square root come from? The depth went in twice. A layer twice as deep has twice the resistance and twice the capacitance, so it takes four times as long to warm, and going the other way, four times the time only gets you twice as deep. The combination $\kappa$ is called the thermal diffusivity. It's the coefficient in the heat-diffusion equation of physics, its units are $\text{m}^2/\text{s}$, and an exact solution of that equation gives the same form as ours with a factor of order one in front.

Let's try it on a tile, with these values for illustration.

| Property | Value |
|:--|:--:|
| Conductivity $k$ | ≈ 0.07 W/(m·K) |
| Density $\rho$ | ≈ 144 kg/m³ |
| Specific heat $c$ | ≈ 1,000 J/(kg·K) |

Then $\kappa = 0.07/(144 \times 1{,}000) \approx 5\times10^{-7}\,\text{m}^2/\text{s}$, and in $1{,}000\,\text{s}$ of heating the depth is $\sqrt{5\times10^{-7} \times 1{,}000} = \sqrt{5\times10^{-4}}\,\text{m}$, about $2\,\text{cm}$. I wouldn't trust that beyond an order of magnitude, because the real conductivity of a tile changes a lot with temperature and pressure. But it does explain why tiles are a few centimeters thick.

It explains heat soak too. At the end of peak heating the outer layer of the tile is hot and the inner part isn't yet, and the energy stored in that outer layer doesn't stop moving just because the flux has dropped. It keeps flowing inward. So the structure behind the tile can go on warming for some time after the glow has faded.

There's one more thing in $\delta \approx \sqrt{\kappa t}$. The depth depends on how long the heating lasts. How fierce it was at its worst doesn't come into it. So a long, gentle entry, which has the large total heat load $\int q\,dt$, needs thicker insulation than a short, fierce one, while the peak flux sets the surface temperature, and with it which material you can use at all.

```problem
id: heat-soak-depth
level: 2
params:
  k: {range: [0.05, 0.15], step: 0.01}
  t: {range: [300, 2000], step: 100}
derived:
  rho: 144
  c: 1000
  kappa: k / (rho * c)
  d: sqrt(kappa * t) * 1000
  dm: d / 1000
prompt: |
  A silica tile has $k = {{k}}\,\text{W/(m·K)}$, $\rho = 144\,\text{kg/m}^3$ and $c = 1{,}000\,\text{J/(kg·K)}$. Estimate the depth, in millimeters, to which heat penetrates in ${{t}}\,\text{s}$ of heating.
answer: d
unit: mm
tolerance: 0.03
hint: First find the diffusivity $\kappa = k/(\rho c)$, then use $\delta \approx \sqrt{\kappa t}$. That gives meters.
solution: |
  Work out the diffusivity first:

  $$\kappa = \frac{k}{\rho c} = \frac{ {{k}} }{144 \times 1{,}000} = {{kappa}}\,\text{m}^2/\text{s}$$

  The heat has reached the depth whose time constant equals the heating time:

  $$\delta \approx \sqrt{\kappa t} = \sqrt{ {{kappa}} \times {{t}} } \approx {{dm:3}}\,\text{m} = {{d:3}}\,\text{mm}$$

  The depth grows only as $\sqrt{t}$, and that's why a few centimeters of insulation are enough to protect a structure through the many minutes of an entry.
```

```problem
id: how-thick-a-tile
level: 3
params:
  k: {choice: [0.06, 0.07]}
  Tw: {range: [1300, 1400], step: 50}
  t: {range: [800, 1200], step: 100}
  ma: {range: [6, 9], step: 1}
  ms: {range: [10, 24], step: 2}
derived:
  fa: 150 / (Tw - 300)
  fs: 400 / (Tw - 300)
  lna: ln(1 - fa)
  lns: ln(1 - fs)
  Ca: ma * 900
  Cs: ms * 500
  La: -k * t / (Ca * lna)
  Ls: -k * t / (Cs * lns)
  Lamm: 1000 * La
  Lsmm: 1000 * Ls
  wa: 144 * La
  ws: 144 * Ls
  tota: ma + wa
  tots: ms + ws
  gain: tota - tots
  size: abs(gain)
require: [size > 1, ms > ma]
prompt: |
  You have to choose the thickness of a tile. Its surface glows at a temperature $T_w$ for as long as the heating lasts, and behind it there's a metal skin that starts out cool. Heat leaks through the tile and warms the skin.

  We'll make it simple, and err on the safe side. Treat the tile as a plain thermal resistance and the skin as one lump. Leave out the heat that gets stored in the tile, and suppose the skin can't pass its heat on to anything.
steps:
  - ask: |
      The tile has thickness $L$ and conductivity $k$. Each square meter of skin takes $C$ joules to warm by one kelvin. The skin starts some way below $T_w$, and it's allowed to close a fraction $f$ of that gap, no more, in a time $t$. How thick must the tile be?
    lhs: L
    answer: -k * t / (C * ln(1 - f))
    vars: {k: [0.05, 0.15], t: [500, 1500], C: [4000, 12000], f: [0.1, 0.5]}
    catch:
      - {answer: k * t / (C * f), say: "That keeps the heat coming in at the rate it started with. It slows down as the skin warms. You're close when f is small."}
      - {answer: -k * t / (C * ln(f)), say: "The exponential gives the part of the gap that's still open. Which part is f?"}
      - {answer: -t / (C * ln(1 - f)), say: "Check the units. Where does the conductivity come in?"}
    hints:
      - The resistance of one square meter of tile is $L/k$, and it feeds a capacitance $C$. What's the time constant?
      - After a time $t$ the gap has shrunk to $e^{-t/\tau}$ of what it was, and that has to be $1 - f$.
    solution: |
      One square meter of tile has the resistance $L/k$, and it feeds the capacitance $C$, so the skin warms toward $T_w$ with the time constant $\tau = LC/k$. The part of the gap still open after a time $t$ is $e^{-t/\tau}$, and it has to be $1 - f$:

      $$e^{-kt/(LC)} = 1 - f \qquad\Longrightarrow\qquad L = \frac{-k\,t}{C\,\ln(1 - f)}$$

      The logarithm is of a number below 1, so it's negative, and $L$ comes out positive.
  - ask: |
      The surface is at ${{Tw}}\,\text{K}$ for ${{t}}\,\text{s}$, and the tile has $k = {{k}}\,\text{W/(m·K)}$. The skin is aluminum, ${{ma}}\,\text{kg}$ of it on each square meter ($c = 900\,\text{J/(kg·K)}$). It starts at $300\,\text{K}$ and mustn't go above $450\,\text{K}$. How many millimeters of tile does it need?
    answer: Lamm
    unit: mm
    tolerance: 0.03
    hints:
      - The gap at the start is ${{Tw}} - 300$ kelvin. What fraction of it may the skin close?
    solution: |
      The skin may close $150$ of the ${{Tw}} - 300$ kelvin, so $f = 150/({{Tw}} - 300) \approx {{fa:4}}$. A square meter of it stores $C = {{ma}} \times 900 = {{Ca}}\,\text{J/K}$. So

      $$L = \frac{-{{k}} \times {{t}} }{ {{Ca}} \times \ln(1 - {{fa:4}})} \approx {{La:3}}\,\text{m}$$

      or about ${{Lamm:3}}\,\text{mm}$. The heat stored in the tile would let you trim that.
  - ask: |
      Somebody proposes a steel skin instead. To be strong enough it would have to be ${{ms}}\,\text{kg/m}^2$ ($c = 500\,\text{J/(kg·K)}$), but it may go up to $700\,\text{K}$. The tile material has a density of $144\,\text{kg/m}^3$. Count skin and tile together, and say how many kilograms a square meter you save by changing to steel. Make it negative if aluminum is lighter.
    answer: gain
    unit: kg/m²
    tolerance: 0.03
    abs: 0.3
    hints:
      - Use your formula again for the steel, with its own $C$ and its own $f$.
      - Each square meter of tile weighs $144$ times its thickness in meters.
    solution: |
      The steel may close $400$ of the ${{Tw}} - 300$ kelvin, $f \approx {{fs:4}}$, and stores $C = {{ms}} \times 500 = {{Cs}}\,\text{J/K}$. The same formula gives a tile of only ${{Lsmm:3}}\,\text{mm}$.

      Now add up a square meter of each. The aluminum with its tile is ${{ma}} + 144 \times {{La:4}} \approx {{tota:4}}\,\text{kg}$. The steel with its tile is ${{ms}} + 144 \times {{Ls:4}} \approx {{tots:4}}\,\text{kg}$. Changing to steel saves

      $$ {{tota:4}} - {{tots:4}} \approx {{gain:3}}\,\text{kg/m}^2$$

      The thin tile is a real advantage, and it's worth ${{wa:3}} - {{ws:3}}$ kilograms a square meter here. If the steel skin is heavier than the aluminum by more than that, the advantage is gone.
```

```problem
id: gouged-tile
level: 3
params:
  L: {range: [40, 80], step: 5}
  Tn: {range: [355, 385], step: 5}
  up: {range: [25, 60], step: 5}
derived:
  Td: Tn + up
  an: ln(1100 / (1400 - Tn))
  ad: ln(1100 / (1400 - Td))
  rat: an / ad
  Lr: L * rat
  g: L - Lr
require: [rat < 0.75]
prompt: |
  During launch a piece of foam hit the belly of a winged vehicle. It has landed safely, and before the tiles come off you look at the thermocouples bonded to the aluminum skin behind them.

  Everywhere in that area the tiles are ${{L}}\,\text{mm}$ thick, and the skin was at $300\,\text{K}$ when the heating began. Behind the sound tiles it had reached ${{Tn}}\,\text{K}$ when the heating ended. Behind one tile it had reached ${{Td}}\,\text{K}$. The surface of the tiles glowed at about $1{,}400\,\text{K}$ all the while.

  How deep is the gouge you expect to find in that tile, in millimeters? Treat a tile as a plain resistance that feeds the skin behind it, and leave out the heat that's stored in the tile or that spreads sideways through the skin.
answer: g
unit: mm
tolerance: 0.1
abs: 1
hints:
  - You don't know the conductivity, the heat capacity of the skin or how long the heating lasted. But they're the same for both tiles.
  - The skin warms toward the surface temperature with a time constant that's proportional to the thickness of the tile. Write that for both, and compare.
solution: |
  Three things you'd like to know are missing: the conductivity, the heat capacity of the skin and the duration. All three are the same for the sound tiles and the damaged one, so compare the two.

  The skin closes its gap to the hot surface exponentially, with $\tau = LC/k$, so $t/\tau = \ln(\text{gap at the start}/\text{gap at the end})$. The gap starts at $1{,}400 - 300 = 1{,}100\,\text{K}$ behind both:

  $$\text{sound: } \ln\frac{1{,}100}{1{,}400 - {{Tn}}} \approx {{an:4}} \qquad\qquad \text{damaged: } \ln\frac{1{,}100}{1{,}400 - {{Td}}} \approx {{ad:4}}$$

  The time was the same, so the time constants are in the inverse ratio of these numbers, and the thicknesses go with the time constants. What's left of the damaged tile is ${{L}} \times {{an:4}}/{{ad:4}} \approx {{Lr:3}}\,\text{mm}$, which makes the gouge about ${{g:2}}\,\text{mm}$ deep.

  I'd expect to find it deeper than that. Aluminum is a good conductor, and the skin behind the gouge has been passing heat to its cooler neighbors, so the thermocouple reads low.
```

## Hot structures, hybrids, and a comparison

The third way does without a separate shield. A [[hot-structure|hot structure]] is a skin that carries the vehicle's loads and is itself made of something that can run hot, such as a refractory metal, carbon-carbon or a ceramic composite. It radiates the heat away in equilibrium as a tile does, there's no layer of tiles to fall off, and nothing is consumed. The trouble is the material. Something that can carry load at $1{,}500\,\text{K}$ in air is expensive and hard to make in large panels. And the skin doesn't insulate the way a tile does, so whatever sits behind it either has to be insulated or has to put up with the temperature too.

Between these three there's a range of hybrids. In [[transpiration-cooling|transpiration cooling]] a coolant, water or a gas, is forced out through a porous wall so that it forms a protective film over the surface. It's a relative of the [[film-cooling|film cooling]] used in engines. Early concepts for the windward side of Starship proposed something like it, but the vehicle as flown has used ceramic tiles instead.

The Starship shield, as far as public information goes (and it's still being revised), is made of hexagonal ceramic tiles, an approach inherited from the Shuttle, attached to a stainless-steel skin. Two choices are different from the Shuttle's. The first is the metal underneath. Steel tolerates a much higher temperature behind the tiles than the Shuttle's aluminum did, a few hundred degrees Celsius against roughly $175\,^\circ\text{C}$ (the figures vary with the design and the source).

:::think
Steel is nearly three times as dense as aluminum. What might make it worth having under the tiles all the same?

---

The tile's thickness is there for the sake of the structure behind it. If the structure is allowed to get hotter, more heat is allowed to reach it, so thinner tiles will do. The mass that saves is spread over the whole windward side.

Steel has other things going for it. It's stronger than aluminum, so the skin needn't be three times as heavy, and it keeps its strength when it's warm, so a gap or a lost tile is less likely to be the end of the vehicle. Whether skin and tiles together come out lighter depends on the numbers.
:::

The second is the hexagonal shape, which is meant to ease the problems of thermal expansion and gaps. Starship also comes in belly first at a high angle of attack (see [Starship Flight Profile](lesson:starship-flight)), which spreads the heating over a large, high-drag area, and the aim of that is a lower peak flux than a capsule's.

Here are the three together.

| | Ablator | Ceramic tile | Hot structure |
|:--|:--|:--|:--|
| Heat is handled by | consuming material | radiating, with insulation | radiating from the structure |
| Example | Apollo, Orion, Dragon (variants) | Shuttle, Starship | Shuttle leading edges (carbon-carbon) |
| Peak flux it tolerates | highest (MW/m² class) | up to a few hundred kW/m² | high, material-limited |
| Reusable? | no (or only by replacement) | yes, with inspection | yes |
| Main weakness | single use; surface recession | brittle, damage-prone, labor-intensive | cost, large-panel manufacture |

:::rule[Choosing a TPS]
- High flux, short entry, single mission: an ablator.
- Moderate flux, long entry, reuse required: tiles or a hot structure, accepting inspection and a lower allowable peak flux.
- The peak flux selects the material and the time-integrated heat load sets the thickness. A blunt entry shape with a large nose radius reduces both.
:::

```problem
id: thicker-tiles
type: self
level: 2
prompt: |
  A program wants a capsule that can go to the Moon and back again and again. On the way home the heat flux at the middle of its heat shield will peak at about $1.5\,\text{MW/m}^2$. Somebody on the team suggests: "Shuttle tiles are reusable, and they stood up to low-orbit entries at a couple of hundred kilowatts per square meter. Let's use those, and make them thicker to deal with the extra heat."

  Write your reply. Say with a number whether thicker tiles would work, and what you'd recommend. Then say what your recommendation does to the wish to fly again and again.
rubric:
  - A thicker tile slows the heat on its way in and does nothing for the temperature of the surface, which the flux sets
  - Gives the surface temperature at 1.5 MW/m² (about 2,300 to 2,400 K) and compares it with a tile's limit near 1,500 K, or finds that a tile can radiate only about 250 kW/m²
  - Recommends an ablator for this flux, because nothing in regular use can sit there and glow
  - Faces the cost, such as a shield that's replaced after a flight, or one thick enough for a known number of flights with inspection in between
solution: |
  Thickness won't help. What limits a tile here is its surface, and the surface settles at the temperature where it radiates away what arrives, however much tile there is behind it. At $1.5\,\text{MW/m}^2$ and an emissivity of $0.85$ that's

  $$T_w = \left(\frac{1.5\times10^6}{0.85 \times 5.67\times10^{-8}}\right)^{1/4} \approx 2{,}360\,\text{K}$$

  and a silica tile is good to about $1{,}500\,\text{K}$. Turned around, a tile at its limit can radiate about $240\,\text{kW/m}^2$, a sixth of what it would be asked to. Carbon-carbon wouldn't survive either. Extra thickness is for long heating, which soaks further in, and the trouble with this entry is how fierce it is.

  So I'd use an ablator. It's the one kind of shield that doesn't have to reach equilibrium. The price is that some of it is gone after every flight. If the capsule has to fly again soon, I'd design the shield as a part that's unbolted and replaced, or make it thick enough for two or three flights and measure what's left after each. The back of the capsule sees far less heating, and there reusable tiles might do very well.
```

```problem
id: tps-self
type: self
level: 2
prompts:
  - |
    A capsule returning from the Moon and a reusable winged vehicle returning from low orbit use different thermal protection. For each, say which approach (ablator, tile, hot structure) suits it, and what flux, duration and reuse requirement drive the choice. Then explain why the surface of a Shuttle-style tile can glow at around $1{,}500\,\text{K}$ while the aluminum behind it stays below about $175\,^\circ\text{C}$, and why a cracked or missing tile is still dangerous.
  - |
    Explain why the surface of a Shuttle-style tile can glow at around $1{,}500\,\text{K}$ while the aluminum behind it stays below about $175\,^\circ\text{C}$, and why a cracked or missing tile is still dangerous. Then say which approach (ablator, tile, hot structure) suits a capsule returning from the Moon and which suits a reusable winged vehicle returning from low orbit, and what flux, duration and reuse requirement drive each choice.
rubric:
  - A lunar-return capsule sees very high flux for a short time, and its shield has to work only once, so an ablator suits it
  - A winged or belly-first vehicle from LEO sees lower peak flux for longer and must be reused, so tiles or a hot structure suit it
  - Tiles are very low-conductivity and radiate the heat away, so little reaches the structure in the time available
  - A missing tile exposes the structure to the full flux, and a crack or gouge thins the insulation or lets hot gas in, so the structure can fail locally
solution: |
  A capsule coming back from the Moon meets a very high flux for a short time, and its shield has to work only once. An ablator survives by being consumed, so it's the natural choice. A winged or belly-first vehicle coming back from low orbit sees a lower peak flux over a longer entry and has to fly again, so tiles (or a hot structure) that radiate the heat away suit it better. In both cases the peak flux selects the material and the total heat load sets the thickness.

  A tile glows because it's radiating at around $1{,}500\,\text{K}$, but its fibrous silica conducts so little heat that a few centimeters of it keep the structure cool through the whole entry. Where a tile is missing there's no insulation at all, so the airframe meets the full flux there and can fail locally. A crack or a gouge does the same on a smaller scale, by thinning the insulation or letting hot gas in toward the structure.
```

:::recap
- In radiative equilibrium $T_w = (q/\varepsilon\sigma)^{1/4}$. From $100$ to $1{,}500\,\text{kW/m}^2$ the wall temperature only doubles, but once the flux reaches the MW/m² class it's more than any non-ablating material in regular use tolerates.
- Ablators (Apollo, Orion, Dragon variants) carry heat away by pyrolysis, blowing and a radiating char, losing about $Q''/H_{\text{eff}}$ of mass per unit area. They're robust and tolerate high flux, but serve once.
- Ceramic tiles (Shuttle, Starship) conduct little and radiate the heat. Heat reaches a depth $\delta \approx \sqrt{\kappa t}$, so heat soak and the total heat load set their thickness. They're reusable but brittle and labor-intensive.
- Hot structures run hot with no separate shield. Hybrids such as transpiration cooling remain mostly concepts.
- The peak flux selects the material and the total heat load sets the thickness. The details of the Starship system are still changing.
:::
