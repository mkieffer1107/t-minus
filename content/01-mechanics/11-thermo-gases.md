---
id: thermo-gases
title: Heat, Gases and the First Law
summary: Ideal gases per kilogram, internal energy and enthalpy, and why a hot, light exhaust carries the most energy into a rocket nozzle.
minutes: 32
prereqs:
  - work-energy
objectives:
  - Use the ideal gas law in molar and specific (per-kilogram) forms
  - Apply the first law of thermodynamics to a gas
  - Relate $c_p$, $c_v$, the gas constant and $\gamma$
  - Explain why enthalpy is the natural measure of energy for a flowing gas
terms:
  - ideal-gas-law
  - first-law-of-thermodynamics
  - internal-energy
  - enthalpy
  - specific-heat
  - heat-capacity-ratio
  - specific-gas-constant
notes: Stress the specific gas constant R = R_u / M (per kg); molecular weight will matter enormously for
  exhaust velocity. Tank pressurant example (helium bottle blowdown). Enthalpy h = cp T as "energy carried by
  flowing gas".
---

Here are two rocket engines whose combustion chambers run at about the same temperature.

| Burns | Chamber | Exhaust speed (vacuum) |
|:--|:--:|:--:|
| kerosene and oxygen | about $3{,}500\,\text{K}$ | about $3.4\,\text{km/s}$ |
| hydrogen and oxygen | about $3{,}500\,\text{K}$ | about $4.4\,\text{km/s}$ |

Same temperature, and yet the second throws its exhaust out nearly 30 percent faster. So the temperature isn't what decides it. What's different is what comes out of the chamber: the exhaust of the hydrogen engine is made of much lighter molecules.

Why would the weight of a molecule matter? A rocket engine heats a gas and lets it expand through a nozzle, and how fast the gas comes out depends on how much energy each kilogram of it carries. So the question is how that energy depends on what the gas is made of. You've met the pieces in physics; engineers set them up per kilogram rather than per mole, and for gas that flows. The [next lesson](lesson:thermo-processes) ends with a formula for the exhaust speed, and here we build what it's written in: the specific gas constant, the enthalpy and the heat-capacity ratio $\gamma$.

## The ideal gas, per mole and per kilogram

You know the [[ideal-gas-law]] from chemistry in this form:

$$pV = n\,R_u\,T$$

Here $n$ is the number of moles and $R_u = 8.314\,\text{J/(mol·K)}$ is the universal gas constant. The law holds well for a gas at moderate pressure, far from condensing, which covers most of the gases in this course. Two cautions: the temperature has to be absolute, in kelvin, and so does the pressure, absolute and not gauge, as [the fluids lesson](lesson:fluids) warned.

Engineers count kilograms, though, not moles, so let's rewrite the law in kilograms. The mass of $n$ moles is $m = nM$, where $M$ is the molar mass in kg/mol. (Tables give it in g/mol, so nitrogen's $28.01\,\text{g/mol}$ is $0.02801\,\text{kg/mol}$, and that factor of a thousand is easy to forget.) Put $n = m/M$ into the law:

$$pV = \frac{m}{M}\,R_u\,T = m\,\frac{R_u}{M}\,T$$

The two constants $R_u/M$ belong together: between them they're a property of the gas itself, whatever its amount or state. So give them one name:

$$pV = m R T \qquad\text{where}\qquad \boxed{R = \frac{R_u}{M}}$$

One more step. Divide both sides by $V$, and $m/V$ is the density $\rho$:

$$p = \rho R T$$

This is the form we'll use for the rest of the course, and the reason is that it doesn't mention a container. It ties together the pressure, density and temperature at one point in the gas, which is what we need for gas rushing through a nozzle.

The quantity $R$ is the [[specific-gas-constant]], in J/(kg·K). Unlike $R_u$, it's different for every gas, and since $M$ sits in the denominator, light gases get a big $R$:

| Gas | $M$ (g/mol) | $R$ (J/(kg·K)) |
|:--|:--:|:--:|
| Hydrogen, H₂ | 2.016 | 4,124 |
| Helium | 4.003 | 2,077 |
| Methane | 16.04 | 518 |
| Water vapor | 18.02 | 461 |
| Nitrogen | 28.01 | 297 |
| Air | 28.96 | 287 |
| Oxygen | 32.00 | 260 |
| Carbon dioxide | 44.01 | 189 |

Check one line: for nitrogen, $8.314/0.02801 = 296.8$, which rounds to the 297 in the table.

Turn $p = \rho R T$ around to $\rho = p/(RT)$ and you can see what a big $R$ means: at the same pressure and temperature, the gas is thin. A kilogram of hydrogen takes up $4{,}124/297 \approx 14$ times the room of a kilogram of nitrogen.

Rocket exhaust is a mixture of gases, and for a mixture what counts is the *average* molar mass. For hydrocarbon fuels burned with oxygen it's roughly 20–25 g/mol, and for hydrogen with oxygen roughly 10–14 g/mol. They shift with the mixture ratio and the temperature, so I'd take them only as indications. In the table, kerosene exhaust lands near water vapor and nitrogen, and hydrogen exhaust lands between helium and methane, with an $R$ about twice as big. By the end of the lesson we'll see that this accounts for the advantage of hydrogen engines.

:::example[A helium pressurant bottle]
Propellant tanks are commonly pressurized with helium, which is stored at a few hundred bar in a separate bottle and let into the tanks as the propellant drains. How much helium does a $0.10\,\text{m}^3$ bottle hold at $300\,\text{bar}$ and $300\,\text{K}$?

---

We want a mass, so solve $pV = mRT$ for $m$, with everything in SI: $300\,\text{bar}$ is $3.0\times10^7\,\text{Pa}$, and helium's $R$ from the table is $2{,}077\,\text{J/(kg·K)}$. So

$$m = \frac{pV}{RT} = \frac{(3.0\times10^7)(0.10)}{(2{,}077)(300)} = 4.8\,\text{kg}$$

Under five kilograms in a hundred-liter bottle. That lightness (small $M$, large $R$, so each kilogram fills a lot of tank) is the first reason helium makes a good pressurant. The second is that it hardly dissolves in cryogenic propellants and doesn't react with them.

I should admit that at $300\,\text{bar}$ the ideal gas law is good only to roughly $15\%$, because the molecules are squeezed close enough to take up a noticeable fraction of the volume. And as the bottle empties, the gas left inside *cools* as it expands; we'll see why with [adiabatic processes](lesson:thermo-processes).
:::

```problem
id: specific-r
level: 1
quick: true
cases:
  - {gas: hydrogen, M: 2.016}
  - {gas: helium, M: 4.003}
  - {gas: methane, M: 16.04}
  - {gas: nitrogen, M: 28.01}
  - {gas: carbon dioxide, M: 44.01}
derived:
  R: Ru / (M / 1000)
prompt: |
  What is the specific gas constant of {{gas}}, whose molar mass is ${{M}}\,\text{g/mol}$? Answer in J/(kg·K).
answer: R
unit: J/(kg K)
hint: The molar mass has to be in kilograms per mole, so divide the grams by a thousand first.
solution: |
  Divide the universal gas constant by the molar mass, with the molar mass in kg/mol:

  $$R = \frac{R_u}{M} = \frac{8.314}{ {{M}}\times10^{-3} } \approx {{R:4}}\,\text{J/(kg·K)}$$
```

```problem
id: tank-gas-mass
level: 2
cases:
  - {gas: helium, M: 4.003}
  - {gas: nitrogen, M: 28.01}
  - {gas: hydrogen, M: 2.016}
params:
  p: {range: [20, 300], step: 20}
  V: {range: [0.05, 2.0], step: 0.05}
  T: {range: [250, 320], step: 10}
derived:
  R: Ru / (M / 1000)
  m: p * 1e5 * V / (R * T)
prompt: |
  A bottle of volume ${{V}}\,\text{m}^3$ holds {{gas}} at ${{p}}\,\text{bar}$ (absolute) and ${{T}}\,\text{K}$. Treating it as an ideal gas, how many kilograms does the bottle contain?
answer: m
unit: kg
solution: |
  First the gas's own constant: $R = R_u/M = {{R:4}}\,\text{J/(kg·K)}$. Then solve $pV = mRT$ for the mass, with the pressure in pascals (bar times $10^5$):

  $$m = \frac{pV}{RT} = \frac{({{p}}\times10^5)({{V}})}{({{R:4}})({{T}})} \approx {{m:3}}\,\text{kg}$$
```

## Heat, work and the first law

Now let's put energy into a gas and see where it goes. The [[first-law-of-thermodynamics]] is just conservation of energy, applied to a gas we've drawn a boundary around.

Picture the gas in a cylinder closed by a piston of area $A$, as in the figure. The gas presses on the piston with a force $pA$. If the piston moves out a small distance $dx$, the gas has pushed with that force through that distance, so it has done work $pA\,dx$ on whatever is holding the piston. And $A\,dx$ is the volume swept out, $dV$, so the work is $p\,dV$ whatever shape the container is. Meanwhile heat $\delta Q$ may be flowing in through the walls.

So energy arrives as heat and leaves as work. Whatever the gas keeps, it stores in the motion of its molecules, and that store is its [[internal-energy]] $U$:

::figure[A gas in a cylinder. Heat enters through the wall; the gas pushes the piston out by $dx$ and does work $pA\,dx = p\,dV$; what remains raises its internal energy.]{src="figures/thermo-gases-piston-first-law.svg" alt="A cylinder of gas closed by a piston of area A. Heat delta Q flows in through the bottom. The gas pushes the piston with force p A, and the piston moves out a distance dx, sweeping a thin extra volume dV equal to A dx."}

:::key[First law]
$$dU = \delta Q - \delta W,\qquad \delta W = p\,dV$$

$Q$ is the heat flowing *into* the gas and $W$ the work the gas does *on its surroundings*. (Chemists sometimes use the opposite sign for work; engineers, and this course, use the form above.)
:::

$U$ is the energy of the molecules' random motion: their flying about, their rotation and their vibration. For an ideal gas it depends on the temperature alone. Its molecules don't attract or repel each other between collisions, so no energy is stored in how far apart they are, only in how they move, and temperature measures that motion. That's a fair approximation for the gases in this course, and per kilogram it gives

$$u = c_v\,T$$

where $c_v$ is the [[specific-heat]] at constant volume: the energy it takes to warm one kilogram by one kelvin when the gas isn't allowed to expand. Heat a gas in a rigid container and $dV = 0$, so the gas does no work, and the first law says every joule of heat goes into internal energy: $Q = m\,c_v\,\Delta T$.

Now let the gas expand instead, at constant pressure, the piston rising as the gas warms. Will it take more heat or less to raise the temperature by the same $dT$? More, because some of the heat now leaves again as work on the piston. How much work? Take the gas law $pV = mRT$ and change $T$ by $dT$ while $p$ stays fixed. The only other thing that can change is $V$, so

$$p\,dV = mR\,dT$$

The heat we have to supply is the rise in internal energy plus this work, $m\,c_v\,dT + mR\,dT$, or per kilogram $(c_v + R)\,dT$. That's the specific heat at constant pressure:

$$c_p = c_v + R$$

So $R$, which came into the gas law as a constant of proportionality, is also the extra heat per kilogram per kelvin that goes into pushing the piston.

The ratio of the two specific heats gets its own name, the [[heat-capacity-ratio]], $\gamma = c_p/c_v$. (The same letter is used elsewhere for the flight-path angle, and the context always shows which is meant.) Now we have two relations, $c_p - c_v = R$ and $c_p = \gamma c_v$, for two unknowns, so we can get each specific heat from $R$ and $\gamma$. Put the second into the first:

$$\gamma c_v - c_v = R \quad\Longrightarrow\quad (\gamma - 1)\,c_v = R$$

Divide by $\gamma - 1$ to get $c_v$, then multiply by $\gamma$ to get $c_p$:

:::key[The specific heats from R and γ]
$$c_v = \frac{R}{\gamma - 1},\qquad c_p = \frac{\gamma\,R}{\gamma - 1}$$
:::

```problem
id: heat-rigid-tank
level: 2
cases:
  - {gas: nitrogen, M: 28.01, gam: 1.40}
  - {gas: helium, M: 4.003, gam: 1.667}
  - {gas: hydrogen, M: 2.016, gam: 1.41}
  - {gas: methane, M: 16.04, gam: 1.31}
params:
  m: {range: [1, 20], step: 1}
  T1: {range: [250, 320], step: 10}
  dT: {range: [50, 300], step: 25}
derived:
  R: Ru / (M / 1000)
  cv: R / (gam - 1)
  Q: m * cv * dT / 1000
prompt: |
  ${{m}}\,\text{kg}$ of {{gas}} ($M = {{M}}\,\text{g/mol}$, $\gamma = {{gam}}$) in a rigid vessel, initially at ${{T1}}\,\text{K}$, is heated by ${{dT}}\,\text{K}$. How much heat is needed, in kJ?
answer: Q
unit: kJ
hints:
  - |
    The walls of a rigid vessel don't move, so the gas does no work and all the heat goes into internal energy: $Q = m c_v \Delta T$.
  - Get $c_v$ from $R/(\gamma-1)$, with $R = R_u/M$.
solution: |
  No work is done in a rigid vessel, so $Q = m\,c_v\,\Delta T$, and we get $c_v$ from the gas constant and $\gamma$: $R = R_u/M = {{R:4}}\,\text{J/(kg·K)}$, so $c_v = R/(\gamma-1) \approx {{cv:4}}\,\text{J/(kg·K)}$. Then

  $$Q = m\,c_v\,\Delta T = ({{m}})({{cv:4}})({{dT}})\,\text{J} \approx {{Q:4}}\,\text{kJ}$$
```

```problem
id: cv-expression
type: expression
level: 1
vars: {R: [100, 5000], gamma: [1.1, 1.67]}
prompt: |
  Write the specific heat at constant volume in terms of the specific gas constant `R` and the heat-capacity ratio `gamma`.
answer: R / (gamma - 1)
answerTex: \frac{R}{\gamma - 1}
solution: |
  Start from the two facts $c_p - c_v = R$ and $c_p = \gamma c_v$. Put the second into the first and $(\gamma - 1)c_v = R$, so $c_v = R/(\gamma - 1)$.
```

## Counting the ways a molecule holds energy

What sets $\gamma$? You can get typical values by counting, using the equipartition of energy from statistical mechanics. Each independent way a molecule can hold energy, each of the three directions it can fly in and each axis it can spin about, takes up $\tfrac12 k_B$ per kelvin on average. So a molecule with $f$ such ways has

$$c_v = \tfrac{f}{2}\,k_B \quad\text{per molecule}$$

The per-molecule version of $c_p = c_v + R$ has $k_B$ in place of $R$ (they're the same constant, one counted per molecule and the other per kilogram), so $c_p = (\tfrac{f}{2} + 1)\,k_B$. Divide:

$$\gamma = \frac{c_p}{c_v} = \frac{\tfrac{f}{2} + 1}{\tfrac{f}{2}} = 1 + \frac{2}{f}$$

Now count. A single atom, like helium, can only fly about, so $f = 3$. A two-atom molecule like nitrogen can also tumble end over end about two axes (spinning about the line joining its atoms doesn't count, because quantum mechanics keeps that motion from taking up energy at these temperatures), so $f = 5$. Hot combustion products have several atoms per molecule, rotating and vibrating in many ways, so their $f$ is large. Put those into $\gamma = 1 + 2/f$:

| Molecule | Example | $f$ | $\gamma = 1 + 2/f$ |
|:--|:--|:--:|:--:|
| one atom | helium | 3 | $5/3 \approx 1.67$ |
| two atoms, moderate temperature | nitrogen, oxygen, hydrogen, air | 5 | $7/5 = 1.4$ |
| several atoms, very hot | combustion products | large | about 1.15 to 1.25 |

The more ways a molecule has of storing energy, the larger its $c_v$ and the closer $\gamma$ comes to 1. The specific heats also rise with temperature, as the vibrations take up more energy, and treating $\gamma$ as a constant is the standard first approximation.

:::think
Helium has $\gamma = 5/3$ and $R = 2{,}077\,\text{J/(kg·K)}$. What is its $c_p$? Roughly how much energy per kilogram does it take to heat helium by $100\,\text{K}$ at constant pressure, compared with air ($c_p \approx 1{,}005$)? Guess before you calculate.

---

From $c_p = \gamma R/(\gamma-1) = (5/3)(2{,}077)/(2/3) = 5{,}193\,\text{J/(kg·K)}$, a rise of $100\,\text{K}$ takes about $0.52\,\text{MJ/kg}$, roughly five times what air needs ($0.10\,\text{MJ/kg}$).

Most of that is just counting particles. A kilogram of helium has about seven times as many particles in it as a kilogram of air ($28.96/4.003 \approx 7.2$). Each helium atom actually takes *less* energy per kelvin at constant pressure than a molecule of air does, $\tfrac52 k_B$ against $\tfrac72 k_B$, which pulls the factor of seven down to about five. Per mole, the two differ only by that factor of $7/5$. Per kilogram, light gases soak up far more energy for each kelvin.
:::

## Enthalpy: the energy of a flowing gas

In a closed vessel the energy per kilogram of gas is $u = c_v T$. A rocket engine isn't a closed vessel, though: gas pours in at one end and out of the other. So what energy does a kilogram of gas carry with it as it moves along?

Draw a fixed boundary around part of the flow, a [[control-volume|control volume]], and follow one kilogram as it crosses into it. It brings its internal energy $u$. But it doesn't drift in on its own: the gas behind it has to push it in, at pressure $p$. How much work is that? A kilogram of gas has a volume of $1/\rho$ cubic meters, so the pressure behind it has to sweep out a volume $1/\rho$ to shove it across the boundary, and pressure times swept volume is work, just as with the piston:

$$\text{work to push it in} = p \times \frac{1}{\rho} = \frac{p}{\rho}$$

This is the [flow work](lesson:fluids), the same pressure-times-volume work that pushed the slugs along in the derivation of Bernoulli's equation. So the energy that really crosses the boundary with each kilogram is its internal energy plus the work done getting it there, $u + p/\rho$. The figure shows the bookkeeping.

::figure[A nozzle as a control volume. Each kilogram that crosses the boundary brings its internal energy $u$ and is pushed in by the gas behind it, which does work $p/\rho$ on it; the sum $h = u + p/\rho$ is the energy it carries across.]{src="figures/thermo-gases-control-volume.svg" alt="The end of a combustion chamber and a nozzle, enclosed by a dashed control-volume boundary. A one-kilogram parcel of gas is pushed across the boundary by the gas behind it at pressure p, which sweeps a volume 1 over rho and does work p over rho. The parcel brings in u plus p over rho, the enthalpy h; gas leaves the exit with h plus v squared over 2 per kilogram."}

For an ideal gas this sum comes out neatly. The internal energy is $c_v T$, and the gas law $p = \rho R T$ says $p/\rho$ is just $RT$. So

$$h = u + \frac{p}{\rho} = c_v T + R T = (c_v + R)T = c_p T$$

using $c_p = c_v + R$, which we got from the piston. That's the [[enthalpy]] per unit mass (strictly the *specific* enthalpy, in J/kg). It's the energy to keep track of whenever gas crosses a boundary, whether it's going through a turbine, a combustion chamber or a nozzle. And now you can see what the extra $R$ in $c_p$ was doing all along: it's the push.

Enthalpy earns its place with one property. For a steady flow that exchanges no heat with its surroundings and has no work done on it by a shaft or a turbine, the first law says that each kilogram's enthalpy plus its kinetic energy stays the same as it moves along:

$$h + \tfrac12 v^2 = \text{constant}$$

(Strictly there's a gravity term as well, but over the length of an engine it's far too small to matter.) So as the gas speeds up through the nozzle, its enthalpy has to fall to pay for it. The [next lesson](lesson:thermo-processes) turns that into a formula for the exhaust speed. The picture I'd carry forward is that **$c_p T$ is the energy per kilogram that the hot gas has available to turn into directed motion**.

Let's put in numbers that look like a real engine. Take combustion gas with $M = 22\,\text{g/mol}$ and $\gamma = 1.2$ at $3{,}500\,\text{K}$. Its gas constant is $R = 8.314/0.022 = 378\,\text{J/(kg·K)}$, which makes $c_p = \gamma R/(\gamma - 1) = 1.2 \times 378/0.2 = 2{,}268\,\text{J/(kg·K)}$, and so $h = c_p T = 2{,}268 \times 3{,}500\,\text{J/kg} = 7.9\,\text{MJ/kg}$.

For comparison, burning kerosene or methane with oxygen releases about $10\,\text{MJ/kg}$ (the [specific impulse](lesson:specific-impulse) lesson quotes that figure), so most of that energy sits in the gas in this form. How fast could it go? If every bit of $h$ became kinetic energy, then $\tfrac12 v^2 = h$, and

$$v = \sqrt{2h} = \sqrt{2 \times 7.9\times10^6}\,\text{m/s} \approx 4\,\text{km/s}$$

That's an upper bound, and real engines fall somewhat short of it, for reasons the next lesson explains. The kerosene engine at the top managed 3.4 km/s, under the bound, as it has to be.

:::rule[The importance of molar mass]
Put $c_p = \gamma R/(\gamma - 1)$ and $R = R_u/M$ together:

$$h = c_p T = \frac{\gamma}{\gamma-1}\,\frac{R_u}{M}\,T$$

At the same temperature and $\gamma$, halving the molar mass doubles the energy carried by each kilogram. The exhaust speed goes as $\sqrt{h}$, and so as $\sqrt{T/M}$. That's why rocket engineers want the **hottest** and **lightest** exhaust they can get, and why liquid hydrogen gives the highest [[specific-impulse|specific impulse]] of the common propellants, in spite of its low density and the trouble of handling it.
:::

That answers the question we started with. The two engines run at the same temperature, but the hydrogen engine's exhaust has roughly half the molar mass, so each kilogram leaves the chamber carrying far more energy and comes out faster. The problem below puts a number on it.

```problem
id: enthalpy-of-exhaust
level: 2
params:
  M: {range: [18, 26], step: 1}
  gam: {choice: [1.15, 1.2, 1.25]}
  T: {range: [3000, 3600], step: 100}
derived:
  R: Ru / (M / 1000)
  cp: gam * R / (gam - 1)
  h: cp * T / 1e6
  vmax: sqrt(2 * h * 1e6) / 1000
prompt: |
  Combustion products have a mean molar mass of ${{M}}\,\text{g/mol}$, $\gamma = {{gam}}$ and a temperature of ${{T}}\,\text{K}$. What specific enthalpy $h = c_p T$ does the gas carry, in MJ/kg?
answer: h
unit: MJ/kg
solution: |
  We need $c_p$, and we build it from the molar mass and $\gamma$. First $R = R_u/M = {{R:4}}\,\text{J/(kg·K)}$, then $c_p = \gamma R/(\gamma - 1) \approx {{cp:4}}\,\text{J/(kg·K)}$, so

  $$h = c_p T = ({{cp:4}})({{T}})\,\text{J/kg} \approx {{h:3}}\,\text{MJ/kg}$$

  If all of it became kinetic energy, $\tfrac12 v^2 = h$, the exhaust would leave at $\sqrt{2h} \approx {{vmax:2}}\,\text{km/s}$. No real engine gets all of it, so that's an upper limit on the exhaust speed.
```

```problem
id: find-molar-mass
level: 3
params:
  cp: {range: [2000, 3600], step: 100}
  gam: {choice: [1.15, 1.2, 1.25]}
derived:
  R: cp * (gam - 1) / gam
  M: Ru / R * 1000
prompt: |
  An analysis of a combustion gas gives $c_p = {{cp}}\,\text{J/(kg·K)}$ and $\gamma = {{gam}}$. What is the gas's mean molar mass, in g/mol?
answer: M
unit: g/mol
hints:
  - Turn $c_p = \gamma R/(\gamma - 1)$ around to get $R$, then use $R = R_u/M$.
solution: |
  Multiply $c_p = \gamma R/(\gamma - 1)$ by $(\gamma - 1)/\gamma$ to get the gas constant: $R = c_p(\gamma - 1)/\gamma = ({{cp}})({{gam}} - 1)/{{gam}} = {{R}}\,\text{J/(kg·K)}$. Then $R = R_u/M$ solved for the molar mass gives

  $$M = \frac{R_u}{R} = \frac{8.314}{ {{R}} } = {{M:3}}\times10^{-3}\,\text{kg/mol} = {{M:3}}\,\text{g/mol}$$
```

```problem
id: why-light-gas
type: self
level: 2
quick: true
prompt: |
  Two engines run at the same chamber temperature and the same $\gamma$. The exhaust of one has a molar mass of 22 g/mol, that of the other 12 g/mol. In three or four sentences, explain which exhausts faster and by roughly what factor, using $h = c_p T$.
rubric:
  - $h = \frac{\gamma}{\gamma-1}\frac{R_u}{M}T$, so the energy per kilogram is inversely proportional to $M$
  - The exhaust speed scales as $\sqrt{h}$, and therefore as $\sqrt{T/M}$
  - A factor of about $\sqrt{22/12} \approx 1.35$ in favor of the lighter gas
solution: |
  With $T$ and $\gamma$ the same, $h = c_p T \propto 1/M$, so each kilogram of the lighter exhaust carries $22/12 \approx 1.8$ times as much energy. If the exhaust speed follows from that energy, $v \propto \sqrt{h} \propto 1/\sqrt{M}$, and the 12 g/mol engine exhausts about $\sqrt{22/12} \approx 1.35$ times as fast. (Real hydrogen engines gain somewhat less than that, because their $\gamma$ and temperature differ as well.)
```

:::recap
- $p = \rho R T$, where $R = R_u/M$ is the *specific* gas constant; light molecules have a large $R$.
- The first law is $dU = \delta Q - \delta W$. For an ideal gas $u = c_v T$, $c_p = c_v + R$ and $\gamma = c_p/c_v$.
- $c_v = R/(\gamma - 1)$ and $c_p = \gamma R/(\gamma - 1)$. Hot combustion gas has $\gamma \approx 1.15$–$1.25$.
- The enthalpy $h = u + p/\rho = c_p T$ is the energy per kilogram carried by a flowing gas, and it is what a nozzle converts into speed.
- The exhaust speed scales as $\sqrt{T/M}$, so a hot exhaust of low molar mass gives the highest speed.
:::
