---
id: engine-cycles
title: Liquid Engine Cycles
summary: How a liquid engine finds the power to drive its own pumps, from pressure feeding to full-flow staged combustion, and what each
  arrangement costs.
minutes: 90
prereqs:
  - combustion
  - rocket-equation
exercises:
  - combustion
  - thermo-gases
  - rocket-equation
objectives:
  - Explain why pump-fed engines beat pressure-fed engines above small sizes, and find how heavy the pumps may be before they stop paying
  - Estimate pump power from flow rate and pressure rise
  - Trace the propellant flow through gas-generator, staged-combustion, expander and electric-pump cycles, and work out what each cycle asks of its pumps
  - Explain what full-flow staged combustion gains over the other closed cycles
practice:
  - pumps-worth-it
  - generator-share
  - scale-the-expander
  - battery-or-generator
  - price-of-closing
  - rich-choice
  - one-turbine-or-two
terms:
  - engine-cycle
  - pressure-fed-engine
  - gas-generator-cycle
  - staged-combustion-cycle
  - full-flow-staged-combustion
  - expander-cycle
  - turbopump
  - preburner
notes: "Pump power P = mdot Δp / (ρ η): Raptor needs tens of MW. Flow diagrams as a widget with a cycle
  selector (Merlin GG, RS-25 fuel-rich SC, RD-180 ox-rich SC, Raptor FFSC, RL10 expander, Rutherford
  electric). Chamber pressure ladder: ~100 bar (Merlin) → ~300+ bar (Raptor)."
---

The Space Shuttle's main engine, the RS-25, took in about 514 kg of propellant every second. That propellant sat in tanks at a few bar, and it had to arrive in a combustion chamber at about 200 bar. Something has to push half a metric ton of liquid a second up through that difference in pressure, and the pushing takes something like 70 megawatts, which is what a small power station puts out. (We'll check that figure ourselves further on.) A modern methane engine such as Raptor, which feeds about 700 kg/s into a chamber at around 300 bar, needs a similar amount.

There's no power station on board, so the engine has to make this power itself, out of its own propellant. How it does that, meaning which propellant it burns to drive its pumps and what it does with that gas afterward, is called the [[engine-cycle]], and it shapes almost everything else about the engine.

## Pumps or pressure?

The simplest way to get liquid out of a tank is to push on it. A [[pressure-fed-engine]] puts high-pressure helium on top of the liquid in each tank, and the tank pressure alone drives the propellant down the lines and through the injector. There are no moving parts. The engine of the Apollo service module, which had to work every time it was fired, was pressure-fed.

The trouble is that a liquid only flows from a higher pressure to a lower one. So the tank has to be at a higher pressure than the chamber, higher by the pressure drop across the injector plus whatever is lost in the lines. And a tank that holds more pressure needs more metal in its wall. How much more is something we can work out.

Take a thin spherical tank of radius $R$ and wall thickness $t$, with a pressure $p$ inside, and in your head cut it in half through the center. Look at one of the halves. The gas pushes outward on every patch of the inside of the wall. The parts of those pushes that run along the cut cancel in pairs, and what's left adds up to the pressure times the area of the cut, $p\,\pi R^2$, pointing away from the cut. So the half is being pushed off its partner with that force, and the only thing holding it on is the wall itself, at the place where we cut it.

That cut edge is a ring $2\pi R$ around and $t$ thick, so it has $2\pi R\,t$ of metal area. Call the force that each square meter of that metal carries $\sigma$. That's the *stress* in the wall, and it has the units of pressure. The ring then holds with a force $\sigma\,2\pi R\,t$. The half isn't going anywhere, so the two forces are equal:

$$\sigma\,2\pi R\,t = p\,\pi R^2 \qquad\text{so}\qquad \sigma = \frac{pR}{2t}$$

::figure[Half of a spherical tank. The gas pushes the half away from the cut with a net force $p\,\pi R^2$, and the cut ring of wall, of area $2\pi R\,t$, holds it back with the stress $\sigma$.]{src="figures/engine-cycles-tank-wall.svg" alt="A spherical tank cut in half through its center. Inside the right half, gas pressure pushes outward on the wall, and the net push is p times pi R squared to the right. At the cut, the wall, a ring of circumference 2 pi R and thickness t, pulls back to the left with stress sigma. Balancing the two gives sigma equals p R over 2 t."}

:::think
A metal can only carry so much stress before it yields, so a designer picks a working stress $\sigma$ and makes the wall just thick enough to stay at it. Say the wall's material has a density $\rho_w$. What does the empty tank weigh? Start from its area and its thickness, and finish by trading the radius for the volume $V$ that the tank holds, because the volume is what a designer is given.

```formula
lhs: m
answer: 3 * p * V * rw / (2 * s)
vars: [p, V, rw, s]
symbols: {rw: \rho_w, s: \sigma}
catch:
  - answer: 3 * p * V * rw / s
    say: Close. Look again at the 2 in the stress formula when you solve it for the thickness.
  - answer: p * V * rw / (2 * s)
    say: Check how you traded the radius for the volume. A sphere's volume is four thirds of pi times the radius cubed.
  - answer: V * rw
    say: That's a solid ball of metal. Only the thin wall has any metal in it, and its thickness depends on the pressure.
```

---

Turn $\sigma = pR/(2t)$ around to get the thickness, $t = pR/(2\sigma)$. So a wall that works at a fixed stress has to get thicker in proportion to $pR$. Its mass is its area times its thickness times its density:

$$m = 4\pi R^2 \cdot \frac{pR}{2\sigma} \cdot \rho_w = 2\pi R^3\,\frac{p\,\rho_w}{\sigma} = \frac{3}{2}\,pV\,\frac{\rho_w}{\sigma}$$

The last step used $V = \tfrac43\pi R^3$, which makes $2\pi R^3$ the same thing as $\tfrac32 V$.

Look at what's left. Pressure and volume come in only as their product, and the material only through $\rho_w/\sigma$, its density per unit of strength. The units work out too: $pV$ is in joules and $\rho_w/\sigma$ in kilograms per joule. So the tank's mass is proportional to pressure times volume, and doubling the pressure doubles the mass of the tank. (Cylinders do worse than spheres, but they scale in the same way, and the [pressure vessels lesson](lesson:pressure-vessels) treats all this properly.)
:::

Now put the engine's numbers in. A pressure-fed engine with a chamber at $100\,\text{bar}$ would need tanks at $120\,\text{bar}$ or so, around 40 times heavier than tanks at $3\,\text{bar}$, and on a large stage that's out of the question. So pressure-fed engines are run at low chamber pressures, roughly 5 to 20 bar, and they're used where simplicity and reliability are worth more than mass: in spacecraft thrusters, small upper stages and landers.

A pump changes the arithmetic. The tanks stay at a few bar, thin and light, and the pressure is raised just before the propellant goes into the engine. The machine that does it is a [[turbopump]], which is a pump and a turbine on one shaft, the turbine driving the pump. And a pump's mass depends on how fast the propellant flows, not on how much of it the tanks hold. So above small sizes, pumping is always the better choice.

The drawing puts the two arrangements side by side. In the pressure-fed system every liter of the tanks is held at more than the chamber pressure. In the pump-fed system only the short stretch of pipe between the pumps and the chamber is.

::figure[Two ways to deliver propellant. Pressure feeding needs heavy tanks at more than the chamber pressure. Pumping keeps the tanks at a few bar and raises the pressure only in the last meter of pipe, and the price is a turbine that has to be driven by hot gas.]{src="figures/engine-cycles-feed-systems.svg" alt="Two feed systems side by side. Left, pressure-fed: a helium bottle and regulator press on thick-walled fuel and oxidizer tanks at about 25 bar, which push the liquids through valves into a chamber at under 20 bar. Right, pump-fed: thin-walled tanks at about 3 bar feed two pumps on one shaft with a turbine between them, and the pumps raise the liquids to more than the 100 to 300 bar of the chamber."}

```problem
id: tank-mass
level: 2
params:
  V: {range: [20, 120], step: 10}
  p: {range: [15, 40], step: 5}
derived:
  m: 1.5 * p * 1e5 * V * 2700 / 2.5e8
  mlow: 1.5 * 3e5 * V * 2700 / 2.5e8
prompt: |
  A pressure-fed stage stores its propellant in spherical aluminum tanks with a total volume of ${{V}}\,\text{m}^3$ at ${{p}}\,\text{bar}$. Take $\rho_w = 2{,}700\,\text{kg/m}^3$ and a working stress of $250\,\text{MPa}$. What is the total tank mass, in kg?
answer: m
unit: kg
hints:
  - The mass of a thin spherical tank is $m = \tfrac32\,pV\rho_w/\sigma$. It depends only on the product $pV$, so several tanks with the same total volume weigh the same as one.
solution: |
  The tank mass depends only on pressure times volume and on the material, so we don't need to know how many tanks there are or how big each one is. Put the pressure in pascals $(1\,\text{bar} = 10^5\,\text{Pa})$ and the stress in pascals too:

  $$m = \frac32\,pV\,\frac{\rho_w}{\sigma} = 1.5 \times {{p}}\times10^5 \times {{V}} \times \frac{2{,}700}{2.5\times10^8} = {{m:3}}\,\text{kg}$$

  For comparison, the same tanks at the $3\,\text{bar}$ of a pump-fed stage would have a mass of ${{mlow:3}}\,\text{kg}$. (Real tanks also need a minimum wall thickness just to be handled, so the low-pressure figure is optimistic, but it's the ratio between the two that matters.)
```

```problem
id: pumps-worth-it
level: 1
params:
  mp: {range: [4, 20], step: 1}
  pc: {range: [8, 15], step: 1}
derived:
  V: mp * 1000 / 1160
  pt: 1.2 * pc + 1
  m1: 1.5 * pt * 1e5 * V * 4430 / 5e8
  m2: 1.5 * 3e5 * V * 4430 / 5e8
  save: 1.5 * (pt - 3) * 1e5 * V * 4430 / 5e8
prompt: |
  This one is half done, and you finish it.

  A lander carries ${{mp}}\,\text{t}$ of nitrogen tetroxide and hydrazine fuel in spherical titanium tanks ($\rho_w = 4{,}430\,\text{kg/m}^3$, working stress $500\,\text{MPa}$). Its engine is pressure-fed and runs at a chamber pressure of ${{pc}}\,\text{bar}$. Somebody proposes pumps, which would let the tanks drop to $3\,\text{bar}$. How heavy may the pumps be, with whatever drives them, before the change stops saving mass?

  **First,** the tanks today have to push the propellant through the lines, which cost $1\,\text{bar}$, and the injector, which takes 20% of the chamber pressure. So they're at $1.2 \times {{pc}} + 1 = {{pt}}\,\text{bar}$.

  **Second,** the two liquids together average $1{,}160\,\text{kg/m}^3$, so the tanks hold ${{mp}} \times 1{,}000/1{,}160 = {{V}}\,\text{m}^3$.

  **Third,** work out what the change of pressure does to the mass of the tanks. (Leave the helium that fills them out of it.)
answer: save
unit: kg
tolerance: 0.03
hints:
  - A spherical tank's mass goes as its pressure times its volume. You found the whole formula in this section.
  - The pumps may weigh whatever the tanks lose.
solution: |
  A spherical tank weighs $m = \tfrac32\,pV\rho_w/\sigma$. The volume and the metal are the same in both designs, so only the pressure differs. The tanks weigh ${{m1:3}}\,\text{kg}$ at ${{pt}}\,\text{bar}$ and ${{m2:3}}\,\text{kg}$ at $3\,\text{bar}$, and the difference is

  $$1.5 \times \frac{({{pt}} - 3)\times10^5 \times {{V}} \times 4{,}430}{5\times10^8} \approx {{save:3}}\,\text{kg}$$

  That's all the pumps, their turbine or motors, and the power for them may weigh. The number grows with the size of the tanks, and a pump's mass doesn't care about the tanks, only about the flow, so on a big stage the pumps win easily and on a small lander it's close. The helium tips it a bit further toward the pumps, because filling the tanks to ${{pt}}\,\text{bar}$ takes a good deal more of it than filling them to 3.
```

## The price of pumping

How much power does a pump need? I find it easiest to think of the pump as a piston. Say the piston has a face of area $A$ and is pushing liquid into a pipe where the pressure is higher than behind it by $\Delta p$. The force against it is $A\,\Delta p$. Push it forward a distance $d$ and the work done is force times distance, $A\,\Delta p\,d$. But $A\,d$ is just the volume $V$ of liquid the piston swept into the pipe, so pushing a volume $V$ up through a pressure difference $\Delta p$ takes work

$$W = V\,\Delta p$$

That's work, and we want power, which is work per second. The engine gives us its flow as $\dot m$, in kilograms per second. And a real pump does worse than the piston, because some of the shaft's work goes into stirring and heating the liquid instead of raising its pressure. The fraction that does the useful job is the pump's efficiency $\eta$, typically 0.6 to 0.8.

:::think
A pump moves $\dot m$ kilograms per second of a liquid of density $\rho$ up through a pressure rise $\Delta p$, with efficiency $\eta$. What power does its shaft need?

```formula
lhs: P
answer: mdot * dp / (rho * eta)
vars: [mdot, dp, rho, eta]
symbols: {mdot: \dot m, dp: \Delta p, rho: \rho, eta: \eta}
catch:
  - answer: mdot * dp / rho
    say: That's what a perfect pump would need. This one wastes some of what the shaft gives it.
  - answer: mdot * dp * eta / rho
    say: Does a wasteful pump need more shaft power than a perfect one, or less?
  - answer: mdot * dp / eta
    say: Check the units. The work we found was for a volume of liquid, and the flow is in kilograms.
```

---

A liquid of density $\rho$ kilograms per cubic meter takes up $\dot m/\rho$ cubic meters for the $\dot m$ kilograms that go by each second. Each of those cubic meters takes work $\Delta p$, so the ideal power is $(\dot m/\rho)\,\Delta p$. Only the fraction $\eta$ of what the shaft supplies ends up as that, so the shaft has to supply more, the ideal power divided by $\eta$.
:::

:::key[Pump power]
$$P = \frac{\dot m\,\Delta p}{\rho\,\eta}$$

The power grows with the mass flow and the pressure rise, and it is inversely proportional to the density of the liquid.
:::

Check the units against the piston. A pascal is a newton per square meter, so $\Delta p$ times a volume flow in cubic meters per second comes out in newton-meters per second, and those are watts.

The density in the denominator deserves a second look, because it's what sets hydrogen engines apart. The pump doesn't care what the liquid is made of. It only cares how many cubic meters it has to push uphill in pressure, and a light liquid has more cubic meters to the kilogram. Liquid hydrogen is the extreme case. A kilogram of it takes up 16 times the volume of a kilogram of liquid oxygen, so pumping it through the same pressure rise takes 16 times the work.

:::example[The RS-25's hydrogen pump]
The RS-25 burns about $514\,\text{kg/s}$ at O/F 6.0, and its pumps raise the pressure of the hydrogen by roughly $400\,\text{bar}$ (the low- and high-pressure stages together, and the figure is approximate). Take $\rho = 71\,\text{kg/m}^3$ and $\eta = 0.75$, and estimate the power. Then do the same for the oxygen, with a rise of roughly $300\,\text{bar}$ and $\rho = 1{,}141\,\text{kg/m}^3$.

---

Before calculating, which pump would you guess needs more power? The oxygen pump moves six times the mass. But the hydrogen is 16 times bulkier and goes through a bigger pressure rise, so my money is on the hydrogen.

First we need the two flows. An O/F of 6.0 means six kilograms of oxygen for each kilogram of hydrogen, so the hydrogen is one seventh of the total, $514/7 = 73\,\text{kg/s}$, and the oxygen is the remaining $441\,\text{kg/s}$.

Now the hydrogen pump. The rise of $400\,\text{bar}$ is $4\times10^7\,\text{Pa}$, so

$$P_f = \frac{\dot m\,\Delta p}{\rho\,\eta} = \frac{73 \times 4\times10^7}{71 \times 0.75} = 5.5\times10^7\,\text{W} \approx 55\,\text{MW}$$

And the oxygen pump, with $300\,\text{bar} = 3\times10^7\,\text{Pa}$:

$$P_{ox} = \frac{441 \times 3\times10^7}{1{,}141 \times 0.75} = 1.5\times10^7\,\text{W} \approx 15\,\text{MW}$$

So the hydrogen pump handles a sixth of the oxygen's mass flow and needs about three and a half times the power. Together they come to the 70 MW this lesson opened with. Is the estimate any good? Quoted figures for the RS-25's high-pressure fuel turbopump are around 70,000 horsepower (≈ 50 MW), so we're about right. All of that power has to come from a turbine, and where the turbine gets it is the subject of the rest of the lesson.
:::

We can run the same calculation for Raptor, though I have to guess at some of the inputs, because the exact figures aren't public. It burns about $548\,\text{kg/s}$ of oxygen and $152\,\text{kg/s}$ of methane. For the pressure rise I'll assume $500\,\text{bar}$, since the pump outlets have to be well above the 300-bar chamber, and for the efficiency $\eta = 0.7$. With densities of $1{,}141\,\text{kg/m}^3$ for the oxygen and $422\,\text{kg/m}^3$ for the methane,

$$P_{ox} = \frac{548 \times 5\times10^7}{1{,}141 \times 0.7} \approx 34\times10^6\,\text{W}, \qquad P_f = \frac{152 \times 5\times10^7}{422 \times 0.7} \approx 26\times10^6\,\text{W}$$

That's roughly $34 + 26 = 60\,\text{MW}$, all of it from an engine about 1.3 m across. Notice that the methane pump needs nearly as much power as the oxygen pump for just over a quarter of the mass flow. It's the hydrogen story again in a milder form, because methane is less than half as dense as oxygen.

```problem
id: pump-power
level: 1
quick: true
cases:
  - {liq: liquid oxygen, rho: 1141}
  - {liq: RP-1, rho: 810}
  - {liq: liquid methane, rho: 422}
  - {liq: liquid hydrogen, rho: 71}
params:
  mdot: {range: [50, 500], step: 10}
  dp: {range: [100, 450], step: 25}
  eta: {choice: [0.65, 0.7, 0.75]}
derived:
  P: mdot * dp * 1e5 / (rho * eta) / 1e6
  PW: P * 1e6
prompts:
  - |
    A pump raises the pressure of ${{mdot}}\,\text{kg/s}$ of {{liq}} ($\rho = {{rho}}\,\text{kg/m}^3$) by ${{dp}}\,\text{bar}$ with an efficiency of ${{eta}}$. What shaft power does it need, in MW?
  - |
    How many megawatts must a turbine deliver to a pump that moves ${{mdot}}\,\text{kg/s}$ of {{liq}} ($\rho = {{rho}}\,\text{kg/m}^3$) through a pressure rise of ${{dp}}\,\text{bar}$, if the pump's efficiency is ${{eta}}$?
answer: P
unit: MW
hints:
  - 1 bar is $10^5\,\text{Pa}$.
solution: |
  The efficiency goes underneath, because the shaft has to supply more than the ideal power. With the pressure rise in pascals $(1\,\text{bar} = 10^5\,\text{Pa})$ the answer comes out in watts, and dividing by $10^6$ gives megawatts:

  $$P = \frac{\dot m\,\Delta p}{\rho\,\eta} = \frac{ {{mdot}} \times {{dp}}\times10^5}{ {{rho}} \times {{eta}} } = {{PW:e2}}\,\text{W} = {{P:3}}\,\text{MW}$$
```

## Powering the pumps: the gas generator

So the pumps want tens of megawatts on a shaft, and the machine that can deliver that much from something small enough to bolt to an engine is a turbine. A turbine needs a supply of hot gas to blow through it. Where that gas comes from, and where it goes once it's been through the turbine, is what tells one cycle from another.

There are two figures to keep in front of you while we go through the cycles. The first draws each cycle as a flow diagram, and you can step through them one at a time.

::widget{name="engine-cycle-diagram"}

The second shows the same cycles, except the electric pump, as hardware. It's one engine on a test stand, and its plumbing changes with the cycle you choose. Follow each tint from the tanks to the chamber, and watch where the turbine's gas goes once it has spun the turbine, because that's the thing that differs most from one cycle to the next.

::widget{name="engine-plumbing"}

The most direct way to get hot gas is to burn some propellant, and that's what the [[gas-generator-cycle]] does. It diverts a few percent of the propellant into a small combustion chamber of its own, separate from the main one, and burns it there.

There's a difficulty right away. Propellants burned at their best mixture make gas at well over 3,000 K, and turbine blades spinning under load wouldn't survive that. So the gas generator is run very fuel-rich, with far more fuel than the oxygen can burn. The extra fuel soaks up the heat, and the gas comes out at roughly 900 to 1,100 K, which the blades can stand.

Then there's the question of what to do with the gas once it's through the turbine. It's still hot and still full of unburned fuel, so you'd like to send it into the main chamber and finish burning it. But it can't get in. It gave up its pressure driving the turbine, and the chamber is now at a higher pressure than it is. So the gas-generator engine does the only thing left and dumps it overboard through a pipe, where it makes a little thrust at a poor $I_{sp}$. A cycle that throws its turbine gas away like this is called *open*.

What does that waste cost? We can put a number on it with the definition of [[specific-impulse|specific impulse]] from [its own lesson](lesson:specific-impulse), which says that a stream of propellant flowing at $\dot m$ makes a thrust

$$F = \dot m\,g_0\,I_{sp}$$

The engine now has two streams, and each of them makes a thrust of its own.

:::think
A fraction $f$ of the total flow goes through the gas generator and leaves at $I_{gg}$. The rest goes through the main chamber and leaves at $I_{\text{main}}$. What's the $I_{sp}$ of the engine as a whole?

```formula
lhs: I_{sp}
answer: (1 - f) * Im + f * Ig
vars: [f, Im, Ig]
symbols: {Im: 'I_{\text{main}}', Ig: 'I_{gg}'}
catch:
  - answer: (1 - f) * Im
    say: The dumped gas isn't quite useless. It leaves through a pipe and pushes a little.
  - answer: Im + f * Ig
    say: This is more than the main chamber gives by itself. What happened to the propellant that didn't go through it?
  - answer: (Im + Ig) / 2
    say: That counts the two streams equally, and one of them is a trickle.
```

---

The thrusts add up to $(1-f)\,\dot m\,g_0\,I_{\text{main}} + f\,\dot m\,g_0\,I_{gg}$. Divide by the total $\dot m\,g_0$ and the flow cancels:

$$I_{sp} = (1-f)\,I_{\text{main}} + f\,I_{gg}$$
:::

It's an average of the two, weighted by flow. Try it with 4% of the flow dumped at 150 s and a main chamber that delivers 320 s. The engine gets $0.96 \times 320 + 0.04 \times 150 = 313\,\text{s}$, so the dumped gas has cost 7 s, about 2 percent. Those are only typical numbers. The real penalty is a few percent of $I_{sp}$.

That's a modest price, and it buys a simpler engine, because the turbine loop hardly interacts with the main chamber. A lot of famous engines work this way: the F-1 and J-2 of the Saturn V, the Vulcain 2 of Ariane 5, the RS-68 and Merlin.

```problem
id: gg-penalty
level: 2
params:
  f: {range: [0.02, 0.05], step: 0.005}
  Imain: {range: [300, 345], step: 5}
  Igg: {range: [100, 200], step: 10}
derived:
  Ieff: (1 - f) * Imain + f * Igg
  loss: Imain - Ieff
prompt: |
  A gas-generator engine sends a fraction ${{f}}$ of its propellant through the gas generator and dumps the turbine exhaust overboard at an effective $I_{sp}$ of about ${{Igg}}\,\text{s}$. The main chamber delivers ${{Imain}}\,\text{s}$. What is the $I_{sp}$ of the engine as a whole?
answer: Ieff
unit: s
tolerance: 0.002
hints:
  - The thrusts add and the mass flows add. Specific impulse is total thrust divided by total weight flow, so it's an average weighted by mass flow.
solution: |
  Each stream makes a thrust $\dot m\,I_{sp}\,g_0$ from its own share of the flow. Add the two thrusts and divide by the total weight flow, and the engine's $I_{sp}$ comes out as the average of the two, weighted by flow:

  $$I_{sp} = (1-f)\,I_{\text{main}} + f\,I_{gg} = (1-{{f}})\times{{Imain}} + {{f}}\times{{Igg}} = {{Ieff:4}}\,\text{s}$$

  The open cycle costs about ${{loss:2}}\,\text{s}$ compared with the main chamber alone, and that's roughly what the engine pays for being simple.
```

```problem
id: generator-share
level: 3
params:
  dp1: {range: [120, 180], step: 10}
  up: {range: [80, 200], step: 10}
  dT: {range: [250, 350], step: 10}
  I1: {range: [280, 295], step: 1}
  dI: {range: [2, 9], step: 1}
  Ig: {range: [120, 160], step: 10}
derived:
  dp2: dp1 + up
  I2: I1 + dI
  f1: dp1 * 1e5 / (1000 * 0.65 * 2700 * dT)
  f2: dp2 * 1e5 / (1000 * 0.65 * 2700 * dT)
  pct1: 100 * f1
  pct2: 100 * f2
  e1: (1 - f1) * I1 + f1 * Ig
  e2: (1 - f2) * I2 + f2 * Ig
  gain: e2 - e1
require: abs(gain) > 0.7
prompt: |
  A gas-generator engine sends a fraction $f$ of its propellant through the generator, and the gas drives the turbine that drives the pumps. Treat the two propellants as one liquid of density $\rho$, raised by $\Delta p$ in pumps of efficiency $\eta$. The turbine gas has a heat capacity $c_p$, and it comes out of the turbine cooler than it went in by $\Delta T$. All the propellant goes through the pumps, the generator's share included.
steps:
  - ask: |
      In steady running the turbine gives the pumps exactly the power they take. What does $f$ have to be?
    lhs: f
    answer: dp / (rho * eta * cp * dT)
    vars: [dp, rho, eta, cp, dT]
    symbols: {dp: \Delta p, rho: \rho, eta: \eta, cp: c_p, dT: \Delta T}
    catch:
      - {answer: dp / (rho * cp * dT), say: "That would do for perfect pumps. These waste some of the power."}
      - {answer: dp * eta / (rho * cp * dT), say: "Better pumps should need less gas. In yours they need more."}
      - {answer: rho * eta * cp * dT / dp, say: "This one gets smaller as the pressure rise gets bigger. Should it?"}
    hints:
      - Write the power the pumps need and the power the turbine takes out of the gas, both for a total flow $\dot m$.
      - Each kilogram of a flowing gas that cools by $\Delta T$ gives up $c_p\,\Delta T$ of enthalpy. That's in [heat, gases and the first law](lesson:thermo-gases).
    solution: |
      The pumps move the whole flow $\dot m$ and need $\dot m\,\Delta p/(\rho\,\eta)$. The turbine gets only $f\dot m$ kilograms per second, and each of them gives up $c_p\,\Delta T$ on its way through, the drop in its enthalpy. Set the two equal and the total flow cancels:

      $$f\,\dot m\,c_p\,\Delta T = \frac{\dot m\,\Delta p}{\rho\,\eta} \qquad\Longrightarrow\qquad f = \frac{\Delta p}{\rho\,\eta\,c_p\,\Delta T}$$

      A bigger engine doesn't need a bigger share. A higher pressure does, in proportion.
  - ask: |
      The pumps raise the propellant by ${{dp1}}\,\text{bar}$ with $\eta = 0.65$, and the density is $1{,}000\,\text{kg/m}^3$. The gas has $c_p = 2{,}700\,\text{J/(kg·K)}$ and cools by ${{dT}}\,\text{K}$. What percentage of the propellant goes through the generator?
    answer: pct1
    unit: "%"
    tolerance: 0.03
    solution: |
      $$f = \frac{ {{dp1}}\times10^5}{1{,}000 \times 0.65 \times 2{,}700 \times {{dT}} } \approx {{f1:3}}$$

      or about ${{pct1:3}}\%$, the few percent that engines of this kind really use.
  - ask: |
      A proposal would raise the chamber pressure, so that the pumps have to deliver ${{dp2}}\,\text{bar}$ with the same efficiency and the same turbine gas. The main chamber's sea-level $I_{sp}$ would go from ${{I1}}$ to ${{I2}}\,\text{s}$. The dumped gas gives ${{Ig}}\,\text{s}$ either way. By how many seconds would the $I_{sp}$ of the whole engine change? Make it negative if the engine gets worse.
    answer: gain
    unit: s
    abs: 0.35
    hints:
      - Find the generator's new share first.
      - Then the engine's $I_{sp}$ before and after, each an average weighted by flow.
    solution: |
      The share grows with the pressure rise, to $f = {{f2:3}}$. The engine's $I_{sp}$ is the flow-weighted average of its two streams, so before the change it's

      $$(1 - {{f1:3}}) \times {{I1}} + {{f1:3}} \times {{Ig}} \approx {{e1:.1f}}\,\text{s}$$

      and after it

      $$(1 - {{f2:3}}) \times {{I2}} + {{f2:3}} \times {{Ig}} \approx {{e2:.1f}}\,\text{s}$$

      a change of about ${{gain:.1f}}\,\text{s}$. The main chamber got better by ${{dI}}\,\text{s}$ and the generator took part of that back, or all of it. That's the bind an open cycle is in, and it's why the engines with the highest chamber pressures don't use one.
```

## Expanders and electric motors

Burning propellant isn't the only way to get a hot gas, and the [[expander-cycle]] gets one without any combustion chamber for the turbine at all. The wall of the main chamber has to be cooled anyway, and it's cooled by running liquid hydrogen through a jacket of passages around it. The hydrogen takes up the heat that would otherwise wreck the wall, and comes out of the jacket as a warm gas at high pressure. That's a perfectly good gas for spinning a turbine. So it goes through the turbine, and then into the chamber, where it's burned like any other fuel. Nothing is thrown away.

The RL10 works like this. It has flown on the Centaur and other upper stages since the 1960s, and it delivers 450 to $465\,\text{s}$, depending on the version.

The catch is that the turbine can only have as much power as the walls pick up in heat, and that doesn't keep pace as the engine grows.

:::think
How far behind does it fall? Here's what you need. The pump power is proportional to the mass flow $\dot m$. The chamber's volume also has to grow in proportion to $\dot m$, because each kilogram of gas needs a roughly fixed time in the chamber to finish burning. The heat, though, is picked up through the chamber's surface.

Build the same engine with $n$ times the flow, keeping its shape and its chamber pressure. The heat its walls pick up, divided by the power its pumps need, is multiplied by some factor. Find it.

```formula
lhs: \text{factor}
answer: n^(-1/3)
vars: [n]
catch:
  - answer: n^(2/3)
    say: That's how the heat grows. The pumps want more too.
  - answer: n^(-1/2)
    say: Think about the shape. If the volume goes up by n, how much does each length go up?
  - answer: 1/n
    say: That would be right if the wall didn't grow at all. It does grow, only more slowly than the volume.
```

---

Its volume goes as the cube of its size and its surface as the square, so the surface area is proportional to the volume to the power $2/3$. The volume follows $\dot m$, and that gives

$$\text{heat available} \propto \dot m^{2/3}, \qquad \text{pump power needed} \propto \dot m$$

So the heat goes up by $n^{2/3}$, the pumps' demand by $n$, and their ratio changes by $n^{2/3}/n = n^{-1/3}$. Ten times the flow leaves $10^{-1/3} \approx 0.46$, less than half, of the relative supply. This is the square-cube law again: a large chamber has less wall for each kilogram of gas passing through it.

So closed expander engines stay small, at most about 100 to 200 kN, the size of the RL10 and of Ariane 6's Vinci. (Japan's LE-9 reaches about 1.5 MN with an open variant, the "expander bleed" cycle, which dumps its turbine gas.)
:::

There's one more way to turn a pump, and it does away with the turbine altogether. The Rutherford engine of Rocket Lab's Electron drives its pumps with electric motors run from batteries. There's no hot gas anywhere in the feed system, and a motor is much easier to control than a turbine. What limits it is the battery. A turbine draws its energy from propellant the rocket is carrying anyway, but a battery has to hold every joule the pumps will use over the whole burn, so its mass grows with the power times the burn time. So far that has kept the idea to small engines, where a turbine would be tiny and inefficient and the battery has less to beat. One of this lesson's practice problems works out the battery for a larger one.

```problem
id: expander-scaling
type: expression
level: 2
vars: {n: [1.5, 20]}
prompt: |
  An expander engine is scaled up so that its propellant flow is multiplied by $n$, keeping its shape and its chamber pressure. By what factor does the ratio (heat picked up by the walls) ÷ (pump power needed) change?
answer: n^(-1/3)
answerTex: n^{-1/3}
lhs: \text{factor}
catch:
  - {answer: n^(1/3), say: "That says a bigger engine is better off. Which grows faster, the wall or the flow?"}
  - {answer: n^(2/3), say: "That's the heat alone. Divide by what the pumps need."}
solution: |
  Take the two quantities one at a time. The pump power scales as $\dot m$, so it grows by the factor $n$. The chamber volume also grows by $n$, and for a fixed shape the wall area goes as the volume to the power $2/3$, so the area grows by $n^{2/3}$ and the heat picked up grows with it. The ratio of heat to pump power changes by

  $$\frac{n^{2/3}}{n} = n^{-1/3}$$

  Ten times the flow leaves only $10^{-1/3} \approx 0.46$ of the relative heat supply.
```

```problem
id: electric-battery
level: 3
params:
  mdot: {range: [60, 300], step: 20}
  t: {range: [150, 300], step: 10}
derived:
  P: mdot * 1.5e7 / (1000 * 0.65)
  E: P * t / 0.9
  mbat: E / (3.6e6 * 0.2)
prompt: |
  Suppose a gas generator is replaced by electric pumps on an engine burning ${{mdot}}\,\text{kg/s}$. Treat all the propellant as a single liquid of density $1{,}000\,\text{kg/m}^3$, pumped through $150\,\text{bar}$ with a pump efficiency of 0.65. The motors are 90% efficient, the burn lasts ${{t}}\,\text{s}$, and the batteries store $0.2\,\text{kWh/kg}$ and can be fully discharged. What battery mass is needed, in kg?
answer: mbat
unit: kg
hints:
  - Find the pump power first, from $P = \dot m\,\Delta p/(\rho\eta)$.
  - The energy drawn from the battery is $P t/\eta_{\text{motor}}$. One kWh is $3.6\times10^6\,\text{J}$.
solution: |
  We go from power to energy to mass. First the shaft power the pumps need, with $150\,\text{bar} = 1.5\times10^7\,\text{Pa}$:

  $$P = \frac{\dot m\,\Delta p}{\rho\,\eta} = \frac{ {{mdot}} \times 1.5\times10^7}{1{,}000 \times 0.65} = {{P:5}}\,\text{W}$$

  The battery has to supply that power for the whole burn, and a little more, because the motors turn only 90% of what they draw into shaft work. So the energy taken from the battery is

  $$E = \frac{P\,t}{0.9} = \frac{ {{P:5}} \times {{t}} }{0.9} \approx {{E}}\,\text{J}$$

  Each kilogram of battery stores $0.2\,\text{kWh}$, which is $0.2 \times 3.6\times10^6\,\text{J}$, so the mass is

  $$\frac{E}{0.2 \times 3.6\times10^6\,\text{J/kg}} \approx {{mbat:3}}\,\text{kg}$$

  Notice what the battery mass depends on: the engine's flow and the burn time, both. A turbopump's mass grows only with its power. For a flow the size of a Merlin's this means metric tons of batteries, more than the mass of the whole engine. At the scale of the Rutherford (under $10\,\text{kg/s}$) it's only tens of kilograms, and Electron is reported to jettison spent battery packs during its upper-stage burn.
```

```problem
id: scale-the-expander
level: 2
params:
  F: {range: [60, 90], step: 5}
  s: {range: [25, 40], step: 5}
derived:
  sur: 1 + s / 100
  n: (sur / 1.05)^3
  q: sur / 1.05
  Fmax: F * n
prompt: |
  An expander engine gives ${{F}}\,\text{kN}$ of thrust at an $I_{sp}$ of $450\,\text{s}$. On the test stand part of the warm hydrogen goes around the turbine through a bypass, because with all of it the turbine would make ${{s}}\%$ more power than the pumps need.

  A customer wants the same engine, bigger: the same propellants, chamber pressure and shape. The bypass is also how the engine is controlled, so the turbine must always be able to make at least 5% more than the pumps need. What's the largest thrust you'd offer?
answer: Fmax
unit: kN
tolerance: 0.02
hints:
  - With the same $I_{sp}$, thrust and flow grow together. What does the turbine's surplus do as the flow grows?
  - The ratio of heat to pump power falls as the cube root of the flow, and it has only so far to fall.
solution: |
  Everything here is a ratio, so follow the ratio of what the turbine could make to what the pumps need. Today it's ${{sur}}$, and it may fall to 1.05. The turbine's power comes from the heat the walls pick up, so scaling the flow by $n$ multiplies the ratio by $n^{-1/3}$:

  $${{sur}} \times n^{-1/3} = 1.05 \qquad\Longrightarrow\qquad n = \left(\frac{ {{sur}} }{1.05}\right)^3 \approx {{n:4}}$$

  The $I_{sp}$ hasn't changed, so the thrust goes up by the same factor, to ${{F}} \times {{n:4}} \approx {{Fmax:3}}\,\text{kN}$. The $450\,\text{s}$ wasn't needed. If the customer wants more than that, the shape has to change, for instance to a longer chamber with more wall in it, or the engine has to stop being a closed expander.
```

```problem
id: battery-or-generator
level: 3
params:
  mp: {range: [2, 10], step: 0.5}
  k: {range: [1.5, 4], step: 0.5}
  dp: {range: [60, 120], step: 10}
  pf: {range: [4, 8], step: 0.5}
  Im: {range: [335, 345], step: 1}
derived:
  md: round(mp / k, 1)
  mb1: dp * 1e5 / (1000 * 0.65 * 0.9 * 7.2e5)
  mb: mp * mb1
  mbkg: 1000 * mb
  f: pf / 100
  Ie: (1 - f) * Im + f * 150
  mfa: round(md + mb, 3)
  m0a: mfa + mp
  m0b: md + mp
  dva: Im * 9.807 * ln(m0a / mfa)
  dvb: Ie * 9.807 * ln(m0b / md)
  gain: dva - dvb
require: abs(gain) > 20
prompt: |
  An upper stage needs a pump-fed engine, and there are two proposals for driving the pumps: electric motors run from batteries, or a gas generator that dumps its turbine gas overboard. Start with what the batteries weigh.
steps:
  - ask: |
      Every kilogram of propellant aboard has to be raised by $\Delta p$. Its density is $\rho$, the pumps have efficiency $\eta_p$, the motors $\eta_m$, and a kilogram of battery stores $e_b$ joules. How many kilograms of battery does the stage need for each kilogram of propellant?
    lhs: \frac{m_b}{m_p}
    answer: dp / (rho * np * nm * eb)
    vars: [dp, rho, np, nm, eb]
    symbols: {dp: \Delta p, rho: \rho, np: \eta_p, nm: \eta_m, eb: e_b}
    catch:
      - {answer: dp / (rho * eb), say: "That's for perfect pumps and perfect motors."}
      - {answer: dp * np * nm / (rho * eb), say: "In yours, bad motors save batteries. Which side do the efficiencies belong on?"}
      - {answer: rho * np * nm * eb / dp, say: "That's how much propellant one kilogram of battery can pump. Turn it over."}
    hints:
      - If you miss the flow and the burn time, call them $\dot m$ and $t$ and see what becomes of them.
    solution: |
      The pumps need $\dot m\,\Delta p/(\rho\,\eta_p)$, the motors draw that divided by $\eta_m$, and they draw it for the burn time $t$. But $\dot m\,t$ is simply all the propellant, $m_p$, so the energy is $m_p\,\Delta p/(\rho\,\eta_p\,\eta_m)$ and

      $$\frac{m_b}{m_p} = \frac{\Delta p}{\rho\,\eta_p\,\eta_m\,e_b}$$

      Neither the flow nor the burn time is left. A gentle engine and a fierce one need the same batteries to empty the same tanks.
  - ask: |
      The stage holds ${{mp}}\,\text{t}$ of propellant (density $1{,}000\,\text{kg/m}^3$), and everything else aboard, payload included, comes to ${{md}}\,\text{t}$ before any batteries. The pumps raise the propellant by ${{dp}}\,\text{bar}$, with $\eta_p = 0.65$, $\eta_m = 0.9$ and batteries that store $0.72\,\text{MJ/kg}$ and stay aboard to the end.

      The main chamber gives ${{Im}}\,\text{s}$ either way. The gas generator would burn ${{pf}}\%$ of the propellant and dump it at $150\,\text{s}$. How much $\Delta v$ does the stage gain by taking the batteries? Make it negative if the gas generator does better.
    answer: gain
    unit: m/s
    abs: 12
    hints:
      - Each choice hurts the stage in a different place. Which one hurts its $I_{sp}$, and which one its mass?
      - Batteries are aboard at both ends of the burn. Work out the $\Delta v$ of each version with the [rocket equation](lesson:rocket-equation) and subtract.
    solution: |
      The batteries cost mass, at both ends of the burn. From the formula they come to

      $$ {{mp}}\,\text{t} \times \frac{ {{dp}}\times10^5}{1{,}000 \times 0.65 \times 0.9 \times 7.2\times10^5} \approx {{mb:3}}\,\text{t}$$

      so the electric stage goes from ${{m0a:.3f}}$ to ${{mfa:.3f}}\,\text{t}$ at the full ${{Im}}\,\text{s}$:

      $$\Delta v = {{Im}} \times 9.807 \times \ln\frac{ {{m0a:.3f}} }{ {{mfa:.3f}} } \approx {{dva:int}}\,\text{m/s}$$

      The gas generator costs $I_{sp}$. The engine as a whole gets $(1 - {{f}}) \times {{Im}} + {{f}} \times 150 = {{Ie:.2f}}\,\text{s}$, and the stage goes from ${{m0b}}$ to ${{md}}\,\text{t}$:

      $$\Delta v = {{Ie:.2f}} \times 9.807 \times \ln\frac{ {{m0b}} }{ {{md}} } \approx {{dvb:int}}\,\text{m/s}$$

      Taking the batteries changes the $\Delta v$ by about ${{gain:int}}\,\text{m/s}$. The batteries do worst on a stage that ends its burn light, because there every extra kilogram at burnout is a large part of what's left. That's a good reason to throw them away as they run down, if you can.
```

## Closing the cycle: staged combustion

Go back to our complaint about the gas generator. Its turbine gas, hot and still full of fuel, had to be thrown away because it came out of the turbine at less than the chamber pressure. What if we arranged for it to come out *above* the chamber pressure?

Then it could go into the main chamber and burn with everything else, and that's the [[staged-combustion-cycle]]. The burner that feeds the turbine is now called a [[preburner]]. It burns most or all of one propellant with a little of the other. The hot, high-pressure gas it makes drives the turbine. And the turbine exhaust, which is still rich in unburned propellant, is injected into the main chamber and burned with the rest. Nothing is dumped, and a cycle like this is called *closed*.

It's paid for in pressure. The turbine now sits between the pumps and the chamber, and the gas loses pressure at every step on the way: across the preburner's injector, across the turbine, across the main injector. All of those drops are stacked on top of the chamber pressure, and the pumps have to supply the total. Pump outlet pressures well above the chamber pressure are normal in these engines, which is why I assumed 500 bar for Raptor's pumps a while back.

What the engine gets back is the freedom to run at a high chamber pressure without losing any $I_{sp}$ to dumped gas. In a gas-generator engine a higher chamber pressure means more pump power, so more gas through the generator and more of it thrown away. A closed cycle throws none away. You can see the result in the chamber pressures of three engines from the figures:

| Engine | Cycle | Chamber pressure |
|:--|:--|:--:|
| Merlin | gas generator | about 100 bar |
| RS-25 | staged combustion | about 200 bar |
| RD-180 | staged combustion | about 260 bar |

I said a preburner burns most of one propellant with a little of the other, and I haven't said which. Either would keep the gas cool enough for the turbine, so which propellant should be in excess?

The RS-25 uses fuel-rich preburners. Their gas is steam with a great deal of hydrogen in it. It's clean, and because hydrogen has a very high heat capacity it carries a lot of energy at a temperature the turbine can survive.

Try the same thing with kerosene and it goes badly. Fuel-rich kerosene gas is full of soot (this is the [[coking]] problem from [the previous lesson](lesson:combustion)). A gas generator like Merlin's can live with that, because it burns only a few percent of the propellant and throws the gas away. A preburner would turn nearly all the kerosene into sooty gas, and that would foul the turbine and then the main injector. So the Soviet kerosene engines from which the RD-180 descends went the other way and were made oxygen-rich. The BE-4, which burns methane, also uses an oxygen-rich preburner. This cures the soot and brings a hazard of its own, because hot oxygen-rich gas at hundreds of bar burns most metals. Making turbines that survive it took special alloys and coatings.

```problem
id: rich-choice
type: self
level: 2
prompt: |
  A team has built hydrogen engines with fuel-rich preburners for years, like the RS-25's. Now they want a closed-cycle kerosene engine, and they'd like to keep its preburner fuel-rich, since that has never given them any trouble.

  Write what you'd tell them. Say why it worked on hydrogen, what would happen with kerosene, what the designers of the RD-180 did instead, and what that cost them.
rubric:
  - Says plainly that it won't carry over, because fuel-rich kerosene combustion gas deposits soot or coke on turbine blades and passages
  - Fuel-rich hydrogen gas is clean and has a high heat capacity, which suits it to driving turbines
  - Oxygen-rich hot gas at high pressure attacks metal, so oxygen-rich turbines need special alloys and coatings
solution: |
  Start with kerosene, because that's where the trouble is. A fuel-rich kerosene preburner makes sooty gas, and the carbon would deposit on the turbine and in the injector and foul them. Hydrogen-rich gas has no carbon in it to deposit, and it carries a great deal of energy per kelvin, which makes it about as good a gas for driving a turbine as there is. So the RS-25 could run its preburners fuel-rich without any of this.

  For kerosene the clean option was oxygen-rich, and the RD-180 and its predecessors took it. What it cost them is that hot, high-pressure oxygen-rich gas will ignite and burn ordinary turbine metals. Getting the hardware to survive it took specialized alloys and coatings and many years of development.
```

```problem
id: price-of-closing
level: 3
params:
  mdot: {range: [400, 900], step: 50}
  pc: {range: [100, 200], step: 10}
  di: {range: [15, 30], step: 5}
  dpb: {range: [20, 40], step: 5}
  dj: {range: [30, 60], step: 10}
  PR: {range: [1.4, 1.8], step: 0.1}
derived:
  mo: mdot * 3.6 / 4.6
  pin: pc + di
  ptin: pin * PR
  pout: ptin + dpb
  ex: pout - pin
  P: mo * ex * 1e5 / (1141 * 0.7) / 1e6
  PW: P * 1e6
prompt: |
  A methane engine burns ${{mdot}}\,\text{kg/s}$ at O/F 3.6 with a chamber pressure of ${{pc}}\,\text{bar}$. It has been drawn with a gas generator. Now someone wants to close the cycle: all of the oxygen would go through an oxygen-rich preburner and a turbine on its way to the chamber, which stays as it is. From similar hardware you know the losses to expect:

  | On the way to the chamber | Loss |
  |:--|:--:|
  | main injector | ${{di}}\,\text{bar}$ |
  | preburner injector | ${{dpb}}\,\text{bar}$ |
  | cooling jacket (methane) | ${{dj}}\,\text{bar}$ |
  | turbine, pressure in ÷ pressure out | ${{PR}}$ |

  How many more megawatts will the oxygen pump need? Take $1{,}141\,\text{kg/m}^3$ for the oxygen and a pump efficiency of 0.7, and ignore the few percent of the flow that the gas generator would have taken.
answer: P
unit: MW
tolerance: 0.03
hints:
  - Follow the oxygen from the pump to the chamber in each engine and write down what it goes through, in order.
  - Work backward from the chamber. What pressure must the gas have as it leaves the turbine, and so as it enters?
solution: |
  Trace the oxygen, starting from the chamber and going back up the pipe. With a gas generator the oxygen goes from the pump through the main injector and into the chamber, so the pump has to deliver ${{pc}} + {{di}} = {{pin}}\,\text{bar}$.

  With the closed cycle that ${{pin}}\,\text{bar}$ is what the gas must still have after the turbine. So it goes in at ${{pin}} \times {{PR}} = {{ptin}}\,\text{bar}$, and the preburner's injector sits ahead of that, which makes ${{ptin}} + {{dpb}} = {{pout}}\,\text{bar}$ at the pump. The jacket is in the methane's path and doesn't come into it.

  The pump has to find ${{pout}} - {{pin}} = {{ex}}\,\text{bar}$ more. The oxygen is $3.6/4.6$ of the flow, or ${{mo}}\,\text{kg/s}$, so that takes

  $$\frac{\dot m\,\Delta p}{\rho\,\eta} = \frac{ {{mo}} \times {{ex}}\times10^5}{1{,}141 \times 0.7} \approx {{PW:e2}}\,\text{W} \approx {{P:3}}\,\text{MW}$$

  The turbine has to supply that extra power too, and it can, because it now has all of the oxygen to work with and not a few percent of the flow.
```

## Full flow

There's one more step, and it's to use both kinds of preburner at once. In the [[full-flow-staged-combustion]] cycle a fuel-rich preburner takes nearly all of the fuel and drives the fuel pump, and an oxygen-rich preburner takes nearly all of the oxygen and drives the oxygen pump. The little that's left of each goes to the other preburner and burns there. Raptor is the first engine of this kind to fly. Three things are gained.

The first is cooler turbines. A turbine gets its power by cooling the gas that passes through it. If $\dot m$ kilograms a second go through and each cools by $\Delta T$, with a heat capacity $c_p$, the power taken out is

$$P = \dot m\,c_p\,\Delta T$$

So for a given power, the more gas you send through the turbine, the less each kilogram has to cool. In a full-flow engine all of the propellant goes through one turbine or the other, which is the most it could be. Each kilogram gives up less energy, so the turbines can run at a lower temperature for the same power, which lengthens their life and helps reuse.

The second is a seal that's no longer needed. In the RS-25 the oxygen pump is driven by fuel-rich gas, so hot hydrogen-rich gas and liquid oxygen sit on the same shaft, separated by a purged seal, and a leak there would destroy the engine. In a full-flow engine each turbopump handles only one propellant. The oxygen pump is driven by oxygen-rich gas and the fuel pump by fuel-rich gas, so a leak along either shaft mixes a propellant with more of itself.

The third is gas–gas injection. Both propellants reach the main injector as hot gas, and two gases mix and burn quickly and completely.

Against all this you have to set what it takes to build: two preburners, two hot-gas systems, and the metallurgy of oxygen-rich gas, which took decades to develop.

```problem
id: turbine-drop
level: 2
params:
  P: {range: [20, 40], step: 2}
  mt: {range: [400, 600], step: 25}
  frac: {choice: [0.2, 0.25, 0.3]}
derived:
  dT: P * 1e6 / (mt * 1100)
  dT2: dT / frac
prompt: |
  An oxygen turbopump needs ${{P}}\,\text{MW}$. In a full-flow engine all ${{mt}}\,\text{kg/s}$ of oxygen-rich gas passes through its turbine, with $c_p \approx 1.1\,\text{kJ/(kg·K)}$. By how many kelvin must the gas cool as it crosses the turbine? (Take the turbine as 100% efficient.)
answer: dT
unit: K
hints:
  - The power drawn from a gas stream that cools by $\Delta T$ is $\dot m\,c_p\,\Delta T$.
solution: |
  The turbine's power is $P = \dot m\,c_p\,\Delta T$, and we want the temperature drop, so divide the power by $\dot m\,c_p$. In SI units the power is ${{P}}\times10^6\,\text{W}$ and $c_p$ is $1{,}100\,\text{J/(kg·K)}$:

  $$\Delta T = \frac{P}{\dot m\,c_p} = \frac{ {{P}}\times10^6}{ {{mt}} \times 1{,}100} = {{dT:3}}\,\text{K}$$

  Now suppose only ${{frac}}$ of that flow went through the turbine, as in a partial-flow design. The same power from less gas means a drop of about ${{dT2:3}}\,\text{K}$, and the turbine would need much hotter gas at its inlet or a much larger pressure ratio. Full-flow turbines can run cool because the work is spread over all of the propellant.
```

```problem
id: one-turbine-or-two
level: 3
params:
  mdot: {range: [400, 800], step: 50}
  dp: {range: [400, 500], step: 25}
  phi: {range: [8, 10], step: 0.5}
derived:
  mf: round(mdot / 4.6, 1)
  mo: mdot - mf
  Pf: round(mf * dp * 1e5 / (422 * 0.7) / 1e6, 2)
  Po: mo * dp * 1e5 / (1141 * 0.7) / 1e6
  Pt: Pf + Po
  dTf: Pf * 1e6 / (mo * 1100)
  dT: dTf / (phi / 100)
  Ta: Pt * 1e6 / (mo * 1100) / (phi / 100)
  Tb: Ta - dT
  phid: phi / 100
prompt: |
  Two layouts are on the table for a methane engine that burns ${{mdot}}\,\text{kg/s}$ at O/F 3.6. In both, all of the oxygen goes through an oxygen-rich preburner and then a turbine. In layout A that one turbine drives both pumps. In layout B the methane pump gets a turbine and a fuel-rich preburner of its own, and the oxygen-rich turbine drives only the oxygen pump.

  Each pump raises its liquid by ${{dp}}\,\text{bar}$ with an efficiency of 0.7 (methane $422\,\text{kg/m}^3$, oxygen $1{,}141\,\text{kg/m}^3$). The oxygen-rich gas has $c_p = 1{,}100\,\text{J/(kg·K)}$, and in either layout it loses ${{phi}}\%$ of its absolute temperature as it crosses the turbine. Take its flow as equal to the oxygen flow.

  How many kelvin cooler can the oxygen-rich gas be, going into its turbine, in layout B?
answer: dT
unit: K
tolerance: 0.03
hints:
  - What does the oxygen-rich turbine have to drive in A that it doesn't in B?
  - Turn that power into a temperature drop, $P = \dot m\,c_p\,\Delta T$, and remember that the drop is only ${{phi}}\%$ of the temperature going in.
solution: |
  The oxygen pump is the same in both. What layout B takes off the oxygen-rich turbine is the methane pump, so that's the only power we need. The methane is $1/4.6$ of the flow, ${{mf}}\,\text{kg/s}$, and the oxygen is the other ${{mo}}\,\text{kg/s}$:

  $$P_f = \frac{ {{mf}} \times {{dp}}\times10^5}{422 \times 0.7} \approx {{Pf:4}}\times10^6\,\text{W}$$

  Taken out of the oxygen-rich gas, that power cools it by

  $$\Delta T = \frac{P_f}{\dot m_{ox}\,c_p} = \frac{ {{Pf:4}}\times10^6}{ {{mo}} \times 1{,}100} \approx {{dTf:4}}\,\text{K}$$

  and since the gas loses only ${{phi}}\%$ of its temperature in the turbine, being spared that drop lets it start ${{dTf:4}}/{{phid}} \approx {{dT:3}}\,\text{K}$ cooler. Work out the two temperatures themselves and it's about ${{Ta:3}}\,\text{K}$ against ${{Tb:3}}\,\text{K}$, in gas that burns metal more eagerly the hotter it is. The size of the engine didn't matter: use half the flow and you get the same answer. In practice a designer would spend some of the ${{dT:3}}\,\text{K}$ on a higher chamber pressure.
```

:::recap
- Tank mass grows with pressure times volume, so pressure-fed engines are confined to low chamber pressures and small sizes. Large engines use pumps.
- Pump power is $P = \dot m\,\Delta p/(\rho\eta)$: tens of megawatts for a large engine, most of it for the hydrogen where hydrogen is used.
- The gas generator (F-1, J-2, Vulcain 2, Merlin) is simple and open, and costs a few percent of $I_{sp}$. The expander (RL10) is closed and clean, but wall heating limits it to modest thrust. Electric pumps (Rutherford) are limited by battery mass to small engines.
- Staged combustion (fuel-rich in the RS-25, oxygen-rich in the RD-180 and BE-4) sends the turbine exhaust into the chamber, which allows a higher chamber pressure with nothing dumped, at the cost of harder engineering.
- Full flow (Raptor) passes all of both propellants through the turbines, nearly all of each through its own, giving cooler turbines, no seal between the propellants and gas–gas combustion.
:::
