---
id: thermo-gases
title: Heat, Gases and the First Law
summary: Ideal gases per kilogram, internal energy and enthalpy, and why a hot, light exhaust carries the most energy into a rocket nozzle.
minutes: 85
prereqs:
  - work-energy
exercises:
  - work-energy
objectives:
  - Use the ideal gas law per mole and per kilogram, to size a gas supply and to tell a leak from a cold night
  - Apply the first law of thermodynamics to a gas, in a closed bottle and in a flow
  - Relate $c_p$, $c_v$, the gas constant and $\gamma$
  - Say why a flowing gas carries $c_p T$ and not $c_v T$, and use it to put a ceiling on an exhaust speed
practice:
  - how-big-a-bottle
  - leak-or-cold-night
  - find-molar-mass
  - bottle-in-the-sun
  - warm-the-helium
  - too-good-an-engine
  - nitrogen-is-cheaper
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

Nothing is happening to this gas. We're given its pressure, volume and temperature and asked how much there is, and that's the gas law on its own. We want a mass, so solve $pV = mRT$ for $m$, with everything in SI: $300\,\text{bar}$ is $3.0\times10^7\,\text{Pa}$, and helium's $R$ from the table is $2{,}077\,\text{J/(kg·K)}$. So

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

```problem
id: how-big-a-bottle
level: 1
params:
  Vt: {range: [20, 60], step: 5}
  pt: {range: [2.5, 4], step: 0.5}
  pb: {choice: [250, 300, 350]}
  pm: {choice: [20, 30, 40]}
  T: {choice: [280, 290, 300]}
derived:
  mt: pt * 1e5 * Vt / (2077 * T)
  use: pb - pm
  Vb: pt * Vt / use
prompt: |
  This one is half done, and you finish it.

  A propellant tank of ${{Vt}}\,\text{m}^3$ is to be kept at ${{pt}}\,\text{bar}$ with helium until the last of the propellant has run out. The helium comes from a bottle filled to ${{pb}}\,\text{bar}$. The regulator between them stops working once the bottle has dropped to ${{pm}}\,\text{bar}$. How large must the bottle be? Take helium as an ideal gas with $R = 2{,}077\,\text{J/(kg·K)}$, everything at ${{T}}\,\text{K}$, and all pressures absolute.

  **First,** when the propellant is gone the tank is full of helium, and that takes

  $$m = \frac{pV}{RT} = \frac{ {{pt}} \times 10^5 \times {{Vt}} }{2{,}077 \times {{T}} } \approx {{mt}}\,\text{kg}$$

  **Second,** the bottle can't give up everything it holds. Whatever is in it at ${{pm}}\,\text{bar}$ stays there.

  **Third,** write what a bottle of volume $V_b$ does give up, and make it equal to the first line.
answer: Vb
unit: m³
hints:
  - The bottle holds $p V_b/(RT)$ at the start and at the end, with a different pressure each time.
  - What it gives up is $(p_\text{full} - p_\text{end})\,V_b/(RT)$.
solution: |
  The bottle starts with ${{pb}}\,\text{bar}$ in it and ends with ${{pm}}$, so what it gives up is the difference between two masses:

  $$\frac{({{pb}} - {{pm}}) \times 10^5\,V_b}{RT}$$

  That has to be the ${{mt}}\,\text{kg}$ the tank needs. The $RT$ is the same on both sides and cancels, so we never needed the mass:

  $$V_b = \frac{ {{pt}} \times {{Vt}} }{ {{pb}} - {{pm}} } \approx {{Vb:3}}\,\text{m}^3$$

  A real bottle would have to be larger. Near 300 bar helium is squeezed enough that a bottle holds about 15% less than the ideal gas law says, and a bottle that empties in a few minutes gets cold, so it reaches ${{pm}}\,\text{bar}$ with more helium still inside.
```

```problem
id: leak-or-cold-night
level: 2
params:
  p1: {range: [280, 310], step: 5}
  t1: {range: [24, 32], step: 1}
  t2: {range: [4, 14], step: 1}
  f: {choice: [0, 0, 2, 3, 4, 5]}
  V: {choice: [0.1, 0.15, 0.2]}
derived:
  T1: t1 + 273.15
  T2: t2 + 273.15
  p2: round(p1 * T2 / T1 * (1 - f / 100), 1)
  cold: p1 * T2 / T1
  keep: p2 / cold
  fall: 100 * (1 - p2 / p1)
  chill: 100 * (1 - T2 / T1)
prompt: |
  A helium bottle of ${{V}}\,\text{m}^3$ was filled in the afternoon and shut. The sensor in it read ${{p1}}\,\text{bar}$ and the gas was at ${{t1}}\,°\text{C}$. The next morning it reads ${{p2:.1f}}\,\text{bar}$, and the gas is at ${{t2}}\,°\text{C}$. (Both pressures are absolute.)

  Somebody has to decide whether the bottle comes off the rocket. What percentage of the helium has leaked out? Answer 0 if none has.
answer: f
unit: "%"
abs: 0.3
hints:
  - What would the pressure be this morning if nothing had leaked?
  - The gas law wants kelvin.
solution: |
  The pressure would have dropped even in a perfect bottle, because the gas got colder. So the thing to compare the reading with is the pressure a tight bottle would show this morning. With $m$, $R$ and $V$ all fixed, $p$ goes as the absolute temperature:

  $${{p1}} \times \frac{ {{t2}} + 273.15 }{ {{t1}} + 273.15 } \approx {{cold:.1f}}\,\text{bar}$$

  The sensor says ${{p2:.1f}}\,\text{bar}$. At the same temperature and volume the mass goes as the pressure, so the share that's still inside is ${{p2:.1f}}/{{cold:.1f}} \approx {{keep:3}}$, and about {{f}}% is gone.

  The reading fell by {{fall:2}}%, and the cold alone would have taken it down by {{chill:2}}%. The volume of the bottle doesn't matter for this. I'd have trusted a second pair of readings an hour later more than any single one, because a real leak keeps going after the temperature has settled.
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

where $c_v$ is the specific heat at constant volume: the energy it takes to warm one kilogram by one kelvin when the gas isn't allowed to expand. Heat a gas in a rigid container and $dV = 0$, so the gas does no work, and the first law says every joule of heat goes into internal energy: $Q = m\,c_v\,\Delta T$.

Now let the gas expand instead, at constant pressure, the piston rising as the gas warms. Will it take more heat or less to raise the temperature by the same $dT$? More, because some of the heat now leaves again as work on the piston.

:::think
How much more? Use the gas law $pV = mRT$ to find the work the gas does while it warms by $dT$ at constant pressure, and add that to what the internal energy needs. What do you get for $c_p$, the heat it takes per kilogram and per kelvin at constant pressure?

```formula
lhs: c_p
answer: cv + R
vars: [cv, R]
symbols: {cv: c_v}
catch:
  - answer: cv - R
    say: The heat has to pay for the warming and for the work. Which way does that change it?
  - answer: R
    say: That's what the work takes. The gas is getting warmer as well.
```

---

Take the gas law $pV = mRT$ and change $T$ by $dT$ while $p$ stays fixed. The only other thing that can change is $V$, so

$$p\,dV = mR\,dT$$

The heat we have to supply is the rise in internal energy plus this work, $m\,c_v\,dT + mR\,dT$, or per kilogram $(c_v + R)\,dT$. That's the [[specific-heat]] at constant pressure:

$$c_p = c_v + R$$
:::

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
  Write the specific heat at constant volume in terms of the specific gas constant $R$ and the heat-capacity ratio $\gamma$.
answer: R / (gamma - 1)
symbols: {gamma: \gamma}
lhs: c_v
catch:
  - {answer: gamma * R / (gamma - 1), say: "That's the one at constant pressure, which is larger."}
answerTex: \frac{R}{\gamma - 1}
solution: |
  Start from the two facts $c_p - c_v = R$ and $c_p = \gamma c_v$. Put the second into the first and $(\gamma - 1)c_v = R$, so $c_v = R/(\gamma - 1)$.
```

```problem
id: bottle-in-the-sun
level: 3
params:
  V: {range: [0.15, 0.25], step: 0.01}
  q: {range: [30, 60], step: 5}
  t: {range: [2, 4], step: 0.5}
  p0: {choice: [280, 290, 300]}
  more: {choice: [15, 20, 25, 30]}
derived:
  Q: q * t * 3600
  Qk: Q / 1000
  dp: 0.667 * Q / V / 1e5
  pr: p0 + more
  sec: more * 1e5 * V / (0.667 * q)
  hr: sec / 3600
prompt: |
  A helium bottle on the launch pad has been filled and shut off, and now the sun is on it. Its walls don't give. We'd like to know what the heat does to the pressure.
steps:
  - ask: |
      An amount of heat $Q$ gets into the gas in a rigid bottle of volume $V$. By how much does the pressure rise? You know neither the mass of the gas nor its $R$, and you won't need them: write it with $Q$, $V$ and $\gamma$.
    lhs: \Delta p
    answer: (gamma - 1) * Q / V
    vars: {gamma: [1.1, 1.67], Q: [1e4, 1e6], V: [0.05, 1]}
    symbols: {gamma: \gamma}
    catch:
      - {answer: Q / V, say: "The units are right. A ratio of R to c_v is missing."}
      - {answer: (gamma - 1) * Q / (gamma * V), say: "That uses c_p, which is for a gas that's free to expand. This one is shut in."}
      - {answer: Q / ((gamma - 1) * V), say: "Upside down somewhere. Is R larger or smaller than c_v?"}
    hints:
      - The walls don't move, so where does all the heat go? That gives you $\Delta T$.
      - Then the gas law at fixed volume gives $\Delta p$ from $\Delta T$, and $R/c_v$ is a number you can get from $\gamma$.
    solution: |
      The volume is fixed, so the gas does no work and every joule goes into internal energy: $Q = m c_v\,\Delta T$. The gas law at fixed volume says $V\,\Delta p = mR\,\Delta T$. Divide the second by the first and both the mass and the temperature go:

      $$\frac{V\,\Delta p}{Q} = \frac{R}{c_v} = \gamma - 1 \qquad\Longrightarrow\qquad \Delta p = \frac{(\gamma - 1)\,Q}{V}$$

      It doesn't ask how much gas there is. With twice as much gas the temperature rises half as far, but each kelvin counts twice.
  - ask: |
      The bottle holds ${{V}}\,\text{m}^3$ of helium ($\gamma = 1.667$), and heat reaches the gas at a steady ${{q}}\,\text{W}$. How much has the pressure gone up after ${{t}}$ hours?
    answer: dp
    unit: bar
    solution: |
      In ${{t}}$ hours the gas takes in ${{q}} \times {{t}} \times 3{,}600\,\text{J} = {{Qk}}\,\text{kJ}$, so

      $$\Delta p = \frac{0.667 \times {{Qk}} \times 10^3}{ {{V}} } \approx {{dp:3}} \times 10^5\,\text{Pa} = {{dp:3}}\,\text{bar}$$
  - ask: |
      It was filled to ${{p0}}\,\text{bar}$, and its relief valve opens at ${{pr}}\,\text{bar}$ and lets helium go that you'll need in flight. The countdown is on hold. How many hours after filling will the valve open?
    answer: hr
    unit: hours
    tolerance: 0.03
    hints:
      - Turn your formula around. How much heat raises the pressure by the difference?
    solution: |
      The pressure may go up by ${{pr}} - {{p0}} = {{more}}\,\text{bar}$, and the heat that does that is

      $$Q = \frac{V\,\Delta p}{\gamma - 1} = \frac{ {{V}} \times {{more}} \times 10^5}{0.667}\,\text{J}$$

      At ${{q}}\,\text{W}$ that takes ${{sec:3}}\,\text{s}$, or about ${{hr:3}}$ hours. If the hold might last longer than that, put the bottle in the shade or blow cool air over it. Leave it to the valve and you launch with less helium than you planned on.
```

## Counting the ways a molecule holds energy

What sets $\gamma$? You can get typical values by counting, using the equipartition of energy from statistical mechanics. Each independent way a molecule can hold energy, each of the three directions it can fly in and each axis it can spin about, takes up $\tfrac12 k_B$ per kelvin on average. So a molecule with $f$ such ways has

$$c_v = \tfrac{f}{2}\,k_B \quad\text{per molecule}$$

The per-molecule version of $c_p = c_v + R$ has $k_B$ in place of $R$, because they're the same constant, one counted per molecule and the other per kilogram.

:::think
So what is $\gamma$ for a molecule with $f$ ways of holding energy?

```formula
lhs: \gamma
answer: 1 + 2 / f
vars: [f]
catch:
  - answer: 1 + f / 2
    say: That's c_p, counted in units of k_B. Now compare it with c_v.
  - answer: f / (f + 2)
    say: That's the ratio the other way up. It should come out above 1.
  - answer: 1 + 1 / f
    say: Each way of holding energy counts for half a k_B, and the work on the piston for a whole one.
```

---

Add $k_B$ to get the specific heat at constant pressure, $c_p = (\tfrac{f}{2} + 1)\,k_B$, and divide:

$$\gamma = \frac{c_p}{c_v} = \frac{\tfrac{f}{2} + 1}{\tfrac{f}{2}} = 1 + \frac{2}{f}$$
:::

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

Draw a fixed boundary around part of the flow, a [[control-volume|control volume]], and follow one kilogram as it crosses into it. It brings its internal energy $u$. But it doesn't drift in on its own: the gas behind it has to push it in, at pressure $p$.

:::think
It's the piston again, with gas in the piston's place. How much work does it take to push one kilogram, of density $\rho$, across the boundary?

```formula
lhs: w
answer: p / rho
vars: [p, rho]
symbols: {rho: \rho}
catch:
  - answer: p * rho
    say: Work is pressure times the volume swept out. How much room does one kilogram take up?
```

---

A kilogram of gas has a volume of $1/\rho$ cubic meters, so the pressure behind it has to sweep out a volume $1/\rho$ to shove it across the boundary, and pressure times swept volume is work, just as with the piston:

$$\text{work to push it in} = p \times \frac{1}{\rho} = \frac{p}{\rho}$$
:::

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
id: warm-the-helium
level: 3
params:
  V: {range: [30, 60], step: 5}
  T1: {range: [110, 140], step: 10}
  T2: {choice: [280, 300]}
  tb: {range: [250, 400], step: 50}
  X: {choice: [1.5, 2, 2.5, 4, 5, 6]}
derived:
  mc: 3e5 * V / (2077 * T1)
  mw: 3e5 * V / (2077 * T2)
  sav: mc - mw
  fl: mw / tb
  cp: 5193
  dT: T2 - T1
  P: fl * cp * dT / 1000
  hx: P / X + 4
  net: sav - hx
  size: abs(net)
require: size > 1.8
prompt: |
  Helium keeps an upper stage's oxygen tank at 3 bar (absolute) while the engine drains it. It comes out of its bottle cold, at ${{T1}}\,\text{K}$. Someone proposes to run it through a heat exchanger on the engine first, so that it goes into the tank at ${{T2}}\,\text{K}$.

  The tank holds ${{V}}\,\text{m}^3$ and is emptied in ${{tb}}\,\text{s}$. The people who make heat exchangers say to count on one kilogram for every ${{X}}\,\text{kW}$ it has to deliver, and 4 kg more for the pipes. Helium has $R = 2{,}077\,\text{J/(kg·K)}$ and $\gamma = 5/3$, and we'll say it keeps the temperature it arrives with.

  Would you put the heat exchanger in? Count the helium in the tank and the exchanger with its pipes, and leave the bottle as it is. Answer with the mass the stage saves, in kilograms, and make it negative if the stage gets heavier.
answer: net
unit: kg
abs: 0.7
hints:
  - How much helium fills the empty tank if it's cold, and how much if it's warm?
  - The helium flows through the exchanger at constant pressure. Which specific heat counts there?
solution: |
  Warm gas is thinner, so less of it fills the tank. That's the gain, and the mass of the exchanger is what it costs. Both can be worked out.

  At the end the tank is full of helium at 3 bar. Cold, that takes

  $$m = \frac{pV}{RT} = \frac{3 \times 10^5 \times {{V}} }{2{,}077 \times {{T1}} } \approx {{mc:4}}\,\text{kg}$$

  and at ${{T2}}\,\text{K}$ only ${{mw:4}}\,\text{kg}$. So warming it saves ${{sav:3}}\,\text{kg}$ of helium.

  Now the exchanger. It has to warm ${{mw:4}}\,\text{kg}$ in ${{tb}}\,\text{s}$. This is a gas in a flow, and each kilogram carries its enthalpy, $c_p T$, so the heat is counted with $c_p = \gamma R/(\gamma - 1) \approx 5{,}193\,\text{J/(kg·K)}$ and not with $c_v$:

  $$P = \frac{ {{mw:4}} }{ {{tb}} } \times 5{,}193 \times ({{T2}} - {{T1}}) \times 10^{-3} \approx {{P:3}}\,\text{kW}$$

  At one kilogram for ${{X}}\,\text{kW}$, with 4 kg of pipes, that's ${{hx:3}}\,\text{kg}$. The stage gets lighter by ${{sav:3}} - {{hx:3}} \approx {{net:.1f}}\,\text{kg}$, and if that's negative, the exchanger doesn't pay for itself with the bottle you have.

  If the bottle isn't built yet, ask again. With less helium to store it can be smaller too, and a bottle for 300 bar weighs several times as much as the helium in it, so that can easily turn a small loss into a gain.
```

```problem
id: too-good-an-engine
level: 3
params:
  M: {range: [20, 24], step: 1}
  gam: {choice: [1.2, 1.22, 1.24]}
  T: {range: [3300, 3600], step: 50}
  want: {choice: [0.55, 0.6, 0.65, 0.7, 1.12, 1.2, 1.3]}
  md: {range: [100, 300], step: 10}
  pc: {range: [80, 150], step: 10}
derived:
  R: 8314 / M
  cp: gam * R / (gam - 1)
  h: cp * T
  hM: h / 1e6
  F: round(md * sqrt(2 * h * want) / 1000)
  v: 1000 * F / md
  ke: v ^ 2 / 2
  keM: ke / 1e6
  frac: ke / h
  vmax: sqrt(2 * h)
prompt: |
  A supplier offers you an engine, and this is on the data sheet.

  | | |
  |:--|:--:|
  | Chamber temperature | ${{T}}\,\text{K}$ |
  | Chamber pressure | ${{pc}}\,\text{bar}$ |
  | Exhaust gas, mean molar mass | ${{M}}\,\text{g/mol}$ |
  | Exhaust gas, $\gamma$ | ${{gam}}$ |
  | Propellant flow | ${{md}}\,\text{kg/s}$ |
  | Thrust in vacuum | ${{F}}\,\text{kN}$ |

  Can it be true? Answer with the share of the hot gas's energy that would have to come out as motion of the exhaust, for the sheet to be right. (More than 1 means the engine makes energy out of nothing.)
answer: frac
tolerance: 0.03
hints:
  - The thrust and the flow tell you how fast the exhaust must be leaving. [Work and energy](lesson:work-energy) has the relation.
  - The energy the gas can turn into motion is its enthalpy, for each kilogram $c_p T$. You can build $c_p$ from the molar mass and $\gamma$.
solution: |
  The sheet makes two claims about each kilogram of gas, how much energy it has in the chamber and how fast it leaves, and nobody has put them side by side. So let's do that.

  Thrust is flow times exhaust speed, $F = \dot m v_e$, so the exhaust must leave at

  $$v_e = \frac{ {{F}} \times 10^3}{ {{md}} } \approx {{v:4}}\,\text{m/s}, \qquad \tfrac12 v_e^2 \approx {{keM:3}}\,\text{MJ/kg}$$

  The gas in the chamber has $R = R_u/M \approx {{R:4}}\,\text{J/(kg·K)}$ and $c_p = \gamma R/(\gamma - 1) \approx {{cp:4}}\,\text{J/(kg·K)}$, so each kilogram brings

  $$h = c_p T = {{cp:4}} \times {{T}}\,\text{J/kg} \approx {{hM:3}}\,\text{MJ/kg}$$

  The share is ${{keM:3}}/{{hM:3}} \approx {{frac:3}}$.

  Real engines in vacuum turn something like 55 to 80% of it into motion, because the gas is still hot when it leaves the nozzle. So a figure in that range is believable. A figure above 1 isn't: this gas can't go faster than $\sqrt{2h} \approx {{vmax:4}}\,\text{m/s}$, whatever the nozzle, and I'd ask the supplier which of the numbers was measured. The chamber pressure doesn't come into it.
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

```problem
id: nitrogen-is-cheaper
type: self
level: 2
prompt: |
  The oxygen tank of an upper stage holds $40\,\text{m}^3$. While it drains it's kept at 3 bar (absolute) with helium, and at the end of the burn the gas in it is at about 200 K. A colleague writes:

  "Let's use nitrogen. It costs a fraction of what helium does, and a bar is a bar: the same tank at the same pressure needs the same bottle, so nothing else changes."

  Write the reply you'd send. Say which part of this is right, what the change would cost, with a number, and whether you'd do it on this stage. Would you answer differently for a tank in a test stand on the ground?
rubric:
  - Grants that the bottle would be about the same size, since the same number of moles fills the tank
  - Works out the two masses, about 29 kg of helium and about 200 kg of nitrogen, a difference of about 170 kg
  - Says that on an upper stage this comes straight off the payload, and that on the ground the mass doesn't matter
  - (Bonus) Nitrogen dissolves in liquid oxygen or condenses on it, so even more would be needed
solution: |
  You're right about the bottle. The gas law in moles, $pV = nR_uT$, doesn't care which gas it is, so the same tank takes the same number of moles, and those fit in the same bottle at the same pressure.

  But a mole of nitrogen weighs seven times as much as a mole of helium. At the end of the burn the tank is full of gas, and that takes

  $$m = \frac{pV}{RT} = \frac{3 \times 10^5 \times 40}{2{,}077 \times 200} \approx 29\,\text{kg of helium, or} \quad \frac{3 \times 10^5 \times 40}{297 \times 200} \approx 202\,\text{kg of nitrogen}$$

  So the change costs about 170 kg. It all rides to orbit in an upper stage, where every kilogram we add is a kilogram of payload we don't carry, and the helium we'd save isn't worth anything like that much. It would be worse than this, too, because nitrogen dissolves in liquid oxygen and helium hardly does, so some of what we put in would vanish into the propellant.

  On a test stand I'd say yes for a kerosene tank at once, since nobody lifts it and nitrogen is cheap. For an oxygen tank I'd first want to know how much nitrogen ends up in the oxygen.
```

:::recap
- $p = \rho R T$, where $R = R_u/M$ is the *specific* gas constant; light molecules have a large $R$.
- The first law is $dU = \delta Q - \delta W$. For an ideal gas $u = c_v T$, $c_p = c_v + R$ and $\gamma = c_p/c_v$.
- $c_v = R/(\gamma - 1)$ and $c_p = \gamma R/(\gamma - 1)$. Hot combustion gas has $\gamma \approx 1.15$–$1.25$.
- The enthalpy $h = u + p/\rho = c_p T$ is the energy per kilogram carried by a flowing gas, and it is what a nozzle converts into speed.
- The exhaust speed scales as $\sqrt{T/M}$, so a hot exhaust of low molar mass gives the highest speed.
:::
