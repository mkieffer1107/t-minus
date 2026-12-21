---
id: thermo-processes
title: Adiabatic Flow, Entropy and Heat Engines
summary: How a gas expanding with no heat exchanged cools in step with its pressure, what the second law forbids, and how a nozzle turns the random thermal motion of a gas into directed speed.
minutes: 38
prereqs:
  - thermo-gases
exercises:
  - thermo-gases
objectives:
  - Derive and apply the isentropic relations between p, T and ρ
  - State the second law and say what entropy measures
  - Compute the Carnot efficiency and explain what keeps real engines below it
  - Work out the exhaust speed of an expanding gas from its enthalpy drop
terms:
  - adiabatic-process
  - isentropic-process
  - entropy
  - second-law-of-thermodynamics
  - carnot-efficiency
  - heat-engine
notes: 'Key bridge to nozzles: energy equation h0 = h + v^2/2, so v = sqrt(2 cp (T0 - T)). A rocket engine is
  a heat engine whose "work" is the kinetic energy of its exhaust. Widget: p-V or T-s diagram comparing
  isothermal and adiabatic expansion.'
---

Follow the gas through a large rocket engine, from the combustion chamber to the end of the nozzle a meter or two downstream:

| | In the chamber | At the nozzle exit |
|:--|:--:|:--:|
| Temperature | about $3{,}500\,\text{K}$ | about half of that |
| Pressure | about $100\,\text{bar}$ | about a hundredth of that |
| Speed | a couple of hundred meters per second | nearly $3\,\text{km/s}$ |

Between those two points nothing added energy to the gas and nothing took any out: there's no burner in the nozzle, no turbine, and the walls barely have time to take any heat. So the speed came from the gas itself, and the table says from where. The gas left a lot colder than it went in. Energy that was in the random jostling of the molecules in the chamber is now in all of them moving the same way, out of the back of the engine. Making that conversion is what a nozzle is for.

But look at the exit temperature. Half of $3{,}500\,\text{K}$ is still very hot gas, and all of that heat goes off in the plume without doing anything for the rocket. Why not keep going, cool the gas right down and turn all of its energy into speed? The answer has two parts, one about how far a gas can be expanded and one from the second law of thermodynamics.

## Adiabatic and isentropic expansion

The gas gets through a nozzle in a millisecond or two. Heat does leak out through the walls, but in that time very little gets out compared with the energy the gas carries. So to a good approximation the gas expands without exchanging heat with anything. A process with no heat flowing in or out is called an [[adiabatic-process]].

Before doing any algebra we can say which way things will go. A gas that expands pushes on whatever is in its way, so it does work. If no heat comes in to pay for that work, the energy has only one place to come from, the gas's own internal energy, and for an ideal gas internal energy means temperature. So the gas gets colder as it expands. And a colder gas presses less hard, so as the volume goes up, the pressure has to fall faster than it would from the spreading out alone.

Now let's make that exact. Take one kilogram of gas. The [[first-law-of-thermodynamics|first law]] from [the last lesson](lesson:thermo-gases), written per kilogram, is

$$du = \delta q - p\,dv$$

where $v = 1/\rho$ is the volume that one kilogram takes up, its *specific volume*. (Later on $v$ will be a velocity again, and I'll say when.)

Adiabatic means $\delta q = 0$, so $du = -p\,dv$: every joule of work the gas does comes straight out of its internal energy. Two more things from the last lesson turn this into an equation in $T$ and $v$ alone. An ideal gas has $u = c_v T$, so $du = c_v\,dT$. And the gas law $p = \rho R T$, with $\rho = 1/v$, says $p = RT/v$. Put both in:

$$c_v\,dT = -\frac{RT}{v}\,dv$$

The $T$ on the right is in the way, because we'd like the temperatures on one side and the volumes on the other. Divide both sides by $c_v T$:

$$\frac{dT}{T} = -\frac{R}{c_v}\,\frac{dv}{v}$$

and the ratio $R/c_v$ is one we already know. Last lesson we found $c_v = R/(\gamma - 1)$, which turned around says $R/c_v = \gamma - 1$. So

$$\frac{dT}{T} = -(\gamma - 1)\,\frac{dv}{v}$$

That's a separable first-order equation (the kind worked through in [first-order ODEs](lesson:first-order-odes)), and an easy one: both sides have the form $dx/x$, which integrates to a logarithm. With a constant of integration on the right,

$$\ln T = -(\gamma - 1)\ln v + \text{const}$$

Bring the volume term over to the left, where the two logarithms combine, $\ln T + (\gamma-1)\ln v = \ln\!\left(T\,v^{\gamma-1}\right)$, and take the exponential of both sides:

$$T\,v^{\gamma-1} = \text{const}$$

That relates temperature and volume. Usually we'd rather talk about pressure, so let's trade $T$ for it with the gas law once more, $T = pv/R$:

$$\frac{pv}{R}\,v^{\gamma-1} = \frac{p\,v^{\gamma}}{R} = \text{const}$$

$R$ is a constant and can be folded into the constant on the right, which leaves $p\,v^{\gamma} = \text{const}$. Finally, swap $v$ for $1/\rho$, because in a flowing gas there's no container to point to, and density is what we can talk about at a point. Then $v^\gamma = \rho^{-\gamma}$ and $v^{\gamma-1} = \rho^{1-\gamma}$, and the two relations become $p\,\rho^{-\gamma} = \text{const}$ and $T\,\rho^{1-\gamma} = \text{const}$.

The one we'll use most ties temperature straight to pressure. Compare any state with a starting state labeled 0. The first relation says $p/p_0 = (\rho/\rho_0)^{\gamma}$, and the second says $T/T_0 = (\rho/\rho_0)^{\gamma-1}$. Take the first to the power $1/\gamma$ to get $\rho/\rho_0 = (p/p_0)^{1/\gamma}$, and put that into the second. The density is gone, and $T/T_0 = (p/p_0)^{(\gamma-1)/\gamma}$.

I slipped something in at the start, though. Writing the work as $p\,dv$ assumes the gas pushes smoothly, with its own pressure, and that none of the work is lost along the way to friction, turbulence or shock waves. A process like that is called *reversible*, so these relations hold only for one that is adiabatic *and* reversible, which is called an [[isentropic-process]], for a reason that will come out when we get to entropy.

:::key[Isentropic relations]
$$p\,\rho^{-\gamma} = \text{const},\qquad T\,\rho^{1-\gamma} = \text{const}$$

$$\frac{T}{T_0} = \left(\frac{p}{p_0}\right)^{\frac{\gamma-1}{\gamma}} = \left(\frac{\rho}{\rho_0}\right)^{\gamma-1}$$
:::

Look at the exponents. The pressure goes as $\rho^{\gamma}$ and the temperature as $\rho^{\gamma-1}$, so when the gas expands its pressure falls fastest, its density less quickly, and its temperature least of all. For hot exhaust $\gamma$ is close to 1, about $1.2$, and then $(\gamma-1)/\gamma$ is only $1/6$, so the temperature barely responds compared with the pressure. A drop in pressure by a factor of 100 cools the gas by a factor of only $100^{1/6} \approx 2.2$. That's the table at the top of the lesson: $100\,\text{bar}$ down to $1\,\text{bar}$, and $3{,}500\,\text{K}$ down to a little under half.

```problem
id: isentropic-temperature
level: 1
quick: true
# Each gas gets temperatures at which its γ is right: nitrogen's 1.4 holds only up to several hundred kelvin,
# and exhaust with γ = 1.2 is hot.
cases:
  - {gas: helium, gam: 1.667, tlo: 300, dt: 50}
  - {gas: nitrogen, gam: 1.4, tlo: 300, dt: 25}
  - {gas: hot exhaust, gam: 1.2, tlo: 1500, dt: 100}
params:
  u: {int: [0, 20]}
  pr: {choice: [2, 5, 10, 20, 50, 100]}
derived:
  T1: tlo + u * dt
  T2: T1 * pr ^ (-(gam - 1) / gam)
prompt: |
  A sample of {{gas}} ($\gamma = {{gam}}$) at ${{T1}}\,\text{K}$ expands isentropically until its pressure has fallen by a factor of ${{pr}}$. What is its final temperature, in K?
answer: T2
unit: K
solution: |
  With no heat exchanged and no losses, the temperature follows the pressure through the isentropic relation. The pressure has fallen by a factor of ${{pr}}$, so $p_2/p_1 = 1/{{pr}}$, and

  $$T_2 = T_1\left(\frac{p_2}{p_1}\right)^{\frac{\gamma-1}{\gamma}} = {{T1}}\times\left(\frac{1}{ {{pr}} }\right)^{({{gam}}-1)/{{gam}}} = {{T2:4}}\,\text{K}$$
```

```problem
id: isentropic-symbolic
type: expression
level: 2
vars: {T0: [300, 4000], pr: [2, 200], gamma: [1.1, 1.67]}
prompt: |
  A gas at temperature `T0` expands isentropically through a pressure ratio $p_0/p_e = $ `pr` (greater than 1). Write its final temperature in terms of `T0`, `pr` and `gamma`.
answer: T0 * pr ^ (-(gamma - 1) / gamma)
answerTex: T_0\,\left(\frac{p_e}{p_0}\right)^{\frac{\gamma-1}{\gamma}}
solution: |
  Start from the isentropic relation, $T_e/T_0 = (p_e/p_0)^{(\gamma-1)/\gamma}$. The ratio we're given is the other way up, $p_0/p_e = \text{pr}$, so $p_e/p_0 = 1/\text{pr}$, and raising $1/\text{pr}$ to a power is the same as raising $\text{pr}$ to minus that power. So $T_e = T_0\,\text{pr}^{-(\gamma-1)/\gamma}$.
```

## Adiabatic against isothermal

Set the adiabatic expansion beside the one you know from physics, the slow isothermal one, where heat flows in through the walls the whole time and keeps $T$ fixed. The gas law $pV = mRT$ with $T$ constant then says $pV$ is constant: double the volume and the pressure halves.

Do the same with no heat coming in, and the pressure has to obey $pV^\gamma = \text{const}$, which is our $p\,v^\gamma = \text{const}$ for the whole gas rather than one kilogram. For air, $\gamma = 1.4$, so doubling the volume multiplies the pressure by $2^{-1.4} = 0.38$, where the isothermal expansion would have left half. On a plot of pressure against volume the adiabatic curve is the steeper, because the gas is cooling as it goes, so at each volume it presses less hard than it would at its starting temperature.

There's a consequence for the work. The work the gas does is $\int p\,dV$, the area under its curve, and since the adiabatic curve lies below the isothermal one, the adiabatic gas does *less* work over the same change in volume. And all of that work comes out of its own internal energy, since nothing tops it up.

::figure[Air expanding in an insulated cylinder, at one, two and four times its starting volume. No heat comes in, so the gas pays for the work it does from its own internal energy: it cools, and its pressure falls faster than in an isothermal expansion.]{src="figures/thermo-processes-adiabatic-piston.svg" alt="Three insulated cylinders of air with the piston at volumes V, 2V and 4V. The pressure falls from 10 to 3.8 to 1.4 bar and the temperature from 300 to 227 to 172 kelvin. An isothermal expansion would have left 5.0 and 2.5 bar."}

::widget{name="isothermal-adiabatic"}

The interactive figure puts the two expansions on one $p$–$V$ plot. Slide $V_2/V_1$ out and the adiabatic curve drops below the isothermal one, and the area under each is the work the gas does. Then raise $\gamma$ and the two move further apart.

:::think
A helium bottle at $300\,\text{bar}$ and $300\,\text{K}$ vents quickly into a tank at $30\,\text{bar}$. Treat the gas left in the bottle as having expanded isentropically. What temperature does it fall to, and what does that mean for the plumbing that carries the helium?

---

For helium $\gamma = 5/3$, so $(\gamma - 1)/\gamma = (2/3)/(5/3) = 0.4$, and $T = 300\times(30/300)^{0.4} = 300\times0.398 = 119\,\text{K}$.

That's a drop of about 180 K, and the valves, seals and lines have to be designed for gas that cold. And there's a second cost. From $p = \rho R T$, cold gas gives less pressure for each kilogram, so a cold pressurant is wasteful of mass, and designers often warm the helium before it reaches the tanks, for example in a heat exchanger on the engine.

I should say that 119 K is a bound rather than a prediction. A real bottle trades some heat with its walls, so the gas ends up somewhere between the isothermal case, where it stays at 300 K, and this isentropic one.
:::

## Entropy and the second law

Everything in the last two sections needed the expansion to be reversible. To see why that matters, notice how much the first law allows on its own. A ball sitting on a floor could draw a little heat out of the floor, cool it slightly, and use the energy to roll uphill. The energy would add up perfectly, and nobody has ever seen it happen. Something besides conservation of energy decides which way things go, and that something is the [[second-law-of-thermodynamics]].

The second law is about a quantity called the [[entropy]]. When heat $\delta Q_\text{rev}$ is exchanged reversibly at temperature $T$, the entropy changes by

$$dS = \frac{\delta Q_\text{rev}}{T}$$

That definition doesn't say much to the imagination. Statistical mechanics gives a better picture: the entropy counts how many microscopic arrangements of the molecules are compatible with the state we observe, $S = k_B\ln\Omega$. When heat flows from something hot to something cold, the number of such arrangements goes up, and the reverse flow doesn't happen of its own accord. Said in general:

:::key[Second law]
The entropy of an isolated system never decreases. Processes with friction, turbulence, shock waves, mixing or heat flow across a finite temperature difference *create* entropy and are irreversible. Only an idealized reversible process leaves the entropy unchanged.
:::

It's worth working out how the entropy of an ideal gas changes between two states, because that explains the name "isentropic". Entropy is a property of the state, like temperature or pressure, so its change depends only on where the gas starts and ends. That leaves us free to imagine any path between the two states, and the easiest is a reversible one, along which the heat taken in per kilogram is $\delta q = T\,ds$. The first law, $du = \delta q - p\,dv$, then reads

$$T\,ds = du + p\,dv = c_v\,dT + p\,dv$$

Divide through by $T$, and use the gas law to replace $p/T$ by $R/v$:

$$ds = c_v\,\frac{dT}{T} + R\,\frac{dv}{v}$$

Both terms are logarithms again, so integrating from state 1 to state 2 gives

$$\Delta s = c_v\ln\frac{T_2}{T_1} + R\ln\frac{v_2}{v_1}$$

We'd rather have pressures than volumes. Per kilogram the gas law says $v = RT/p$, so the volume ratio is $v_2/v_1 = (T_2/T_1)(p_1/p_2)$, and its logarithm splits into $\ln(T_2/T_1) - \ln(p_2/p_1)$. That puts a second temperature term in, $R\ln(T_2/T_1)$, which joins the first, and $c_v + R$ is just $c_p$:

$$\Delta s = c_p\ln\frac{T_2}{T_1} - R\ln\frac{p_2}{p_1}$$

Nothing in it refers to the path, so it holds however the gas actually got from one state to the other, reversibly or not.

Now set $\Delta s = 0$. Then $c_p\ln(T_2/T_1) = R\ln(p_2/p_1)$. Divide by $c_p$ and take the exponential of both sides:

$$\frac{T_2}{T_1} = \left(\frac{p_2}{p_1}\right)^{R/c_p}$$

and with $c_p = \gamma R/(\gamma - 1)$ the exponent $R/c_p$ is $(\gamma-1)/\gamma$. That's the isentropic relation from the first section, arrived at from the other direction. A reversible adiabatic expansion is exactly one in which the entropy stays the same, which is where the name comes from.

The formula also shows what goes wrong in a real nozzle. Friction and shocks create entropy, so $\Delta s$ comes out positive. Hold the two pressures fixed and make $\Delta s$ positive, and the formula says $T_2$ has to come out *higher* than in the isentropic case. A hotter exit means less of the enthalpy has turned into speed, so from the same pressure ratio a real engine gets a lower exhaust speed than the ideal one.

## A rocket is a heat engine

A [[heat-engine]] in the textbook sense takes heat $Q_h$ from a hot source at temperature $T_h$, rejects heat $Q_c$ to a cold sink at $T_c$, and does work $W = Q_h - Q_c$. You might hope to make $Q_c$ as small as you like and turn nearly all the heat into work. The second law says you can't, and the argument is short.

Taking heat $Q_h$ out of the source takes entropy $Q_h/T_h$ out of it. The engine runs in a cycle, so after each cycle its own entropy is back where it started. And the total entropy can't go down. So the entropy that left the source has to end up somewhere, and the only place left is the cold sink, which must receive at least as much:

$$\frac{Q_c}{T_c} \ge \frac{Q_h}{T_h} \qquad\Longrightarrow\qquad Q_c \ge Q_h\,\frac{T_c}{T_h}$$

The engine has to throw away at least that much heat. The work is what's left, $W = Q_h - Q_c \le Q_h(1 - T_c/T_h)$, and dividing by $Q_h$ gives the most any engine can turn into work, the Carnot value:

$$\eta_\text{Carnot} = 1 - \frac{T_c}{T_h}$$

The [[carnot-efficiency]] is an upper bound for any engine working between those two temperatures, since reaching it would take a perfectly reversible cycle. It depends only on the two temperatures, not on the working fluid. A power-station turbine fed with steam at $850\,\text{K}$ and cooled by a cooling tower at $300\,\text{K}$ can't do better than $1 - 300/850$, or $65\%$, and in practice it delivers around 40%.

A rocket engine fits this picture, though only loosely. Combustion supplies the heat, at around $3{,}500\,\text{K}$. The work is the kinetic energy of the exhaust. And the cold sink is wherever the exhaust ends up, out in the plume. Unlike a power station, it's an *open* engine, which throws its working fluid away instead of cooling it and sending it around again. We'll find in the next section that in an ideal nozzle the fraction of the gas's enthalpy that becomes kinetic energy is $1 - T_e/T_0$. That has the same form as the Carnot efficiency, with the exit temperature $T_e$ standing where the cold sink was, and it already says something useful: the further the gas is expanded, the lower $T_e$ falls, and the more of the enthalpy turns into speed.

```problem
id: carnot
level: 1
params:
  Th: {range: [600, 3600], step: 100}
  Tc: {range: [250, 500], step: 50}
derived:
  eta: 100 * (1 - Tc / Th)
prompt: |
  A heat engine takes in heat at ${{Th}}\,\text{K}$ and rejects it at ${{Tc}}\,\text{K}$. What is the highest efficiency it could possibly have, in percent?
answer: eta
unit: "%"
solution: |
  The ceiling is the Carnot efficiency, which depends only on the two temperatures:

  $$\eta_\text{Carnot} = 1 - \frac{T_c}{T_h} = 1 - \frac{ {{Tc}} }{ {{Th}} } = {{eta:3}}\,\%$$

  Real engines fall short of this, because the processes they run on are irreversible and create entropy.
```

## From enthalpy to exhaust speed

Now we can join the pieces. Gas flows steadily through a nozzle, with no shaft or turbine doing work on it and hardly any heat exchanged. Draw a [[control-volume|control volume]] from the chamber to any station downstream, the way we did in [the last lesson](lesson:thermo-gases), and follow the energy. Each kilogram that comes in brings its enthalpy $h$ and its kinetic energy $\tfrac12 v^2$, and each kilogram that leaves at the far side takes the same two things out. (From here on $v$ is a speed again.) The flow is steady, so nothing piles up inside, and with no heat or work crossing the boundary, what goes out has to equal what came in. So each kilogram carries a total that doesn't change as it travels:

:::key[The steady-flow energy equation]
$$h_0 = h + \tfrac12 v^2 = \text{const}$$

Here $h_0 = c_p T_0$ is the *stagnation* (or total) enthalpy, the enthalpy the gas would have if brought to rest, and $T_0$ is the stagnation temperature. In a rocket chamber the gas is nearly at rest, so $T_0$ is the chamber temperature.
:::

Turn it around and it says $\tfrac12 v^2 = h_0 - h$, and for an ideal gas $h = c_p T$, so

$$\tfrac12 v^2 = c_p(T_0 - T)$$

The kinetic energy the gas has gained is exactly the enthalpy it has lost. Take the square root of twice each side, and the speed at any point in the nozzle follows from how far the gas has cooled:

$$v = \sqrt{2\,c_p\,(T_0 - T)}$$

The figure draws this budget to scale for the kerosene engine we'll work through below.

::figure[The energy of each kilogram of gas at three stations along a nozzle, drawn to scale. The total stays at $h_0$; what the gas loses in enthalpy, and so in temperature, it gains as kinetic energy.]{src="figures/thermo-processes-nozzle-energy.svg" alt="A nozzle with three stations, chamber, throat and exit, and below each a stacked bar of the same total height, 7.94 megajoules per kilogram. In the chamber it is all enthalpy. At the throat 0.72 is kinetic energy and 7.22 enthalpy. At the exit 4.25 is kinetic energy and 3.68 enthalpy, with the gas at 1,625 kelvin moving at 2.92 kilometers per second."}

That formula wants the exit temperature, but what a designer actually chooses is the exit pressure. If the expansion is isentropic, $T/T_0 = (p/p_0)^{(\gamma-1)/\gamma}$ connects the two. First pull $T_0$ out of the parentheses, $T_0 - T = T_0(1 - T/T_0)$, so that the ratio $T/T_0$ appears. Then replace that ratio with the pressure ratio, and replace $c_p$ with $\gamma R/(\gamma - 1)$ from the last lesson, so that everything is in terms of the gas's $R$ and $\gamma$:

$$v = \sqrt{2\,c_p\,T_0\left(1 - \frac{T}{T_0}\right)} = \sqrt{\frac{2\gamma R}{\gamma - 1}\,T_0\left[1 - \left(\frac{p}{p_0}\right)^{\frac{\gamma-1}{\gamma}}\right]}$$

At the exit $p = p_e$, and that's the formula we've been after:

:::key[Ideal exhaust velocity]
$$v_e = \sqrt{\frac{2\gamma}{\gamma - 1}\,R\,T_0\left[1 - \left(\frac{p_e}{p_0}\right)^{\frac{\gamma-1}{\gamma}}\right]}$$

with $R = R_u/M$. A high chamber temperature $T_0$, a low molar mass $M$ and a large pressure ratio $p_0/p_e$ each raise the exhaust speed.
:::

Try the extreme cases. If $p_e = p_0$, the gas hasn't expanded at all, the bracket is zero and $v_e = 0$, as it should be. At the other extreme, let $p_e$ go to zero, a perfect vacuum. The bracket then tends to 1 and $v_e \to \sqrt{2 c_p T_0} = \sqrt{2h_0}$: *all* of the enthalpy has become kinetic energy.

That limit is out of reach, and now we can say why. To get there the gas would have to be expanded to zero pressure, which takes an infinitely long nozzle, and at the end of it the gas would be at $T = 0$. Real nozzles stop at a finite pressure ratio, so the gas leaves still hot, carrying enthalpy that never turned into speed. That's the first half of the answer to the question we started with. The second half is the entropy: real nozzles lose some more to friction, to flow that isn't perfectly uniform and to chemistry that can't keep pace with the gas as it cools. How to shape the nozzle, and how to choose $p_e$, are the subjects of the [de Laval nozzle](lesson:nozzle-flow) and [nozzle performance](lesson:nozzle-performance) lessons.

```problem
id: why-not-all
type: self
level: 2
prompt: |
  In four or five sentences, explain why a nozzle can't convert all of the gas's enthalpy into kinetic energy, even with no friction at all. Name one effect that makes a real nozzle worse than the ideal one.
rubric:
  - The gas leaves at a finite exit temperature $T_e > 0$ and so still carries enthalpy $c_p T_e$; converting all of it would need $p_e \to 0$, an infinitely long nozzle
  - The ideal-nozzle conversion fraction is $1 - T_e/T_0 = 1 - (p_e/p_0)^{(\gamma-1)/\gamma}$, a limit of the same form as the Carnot efficiency
  - A real loss such as friction in boundary layers, non-axial exhaust, heat loss or chemistry that does not keep pace with the expansion
solution: |
  The kinetic energy comes from the *drop* in enthalpy, $c_p(T_0 - T_e)$. The gas leaves at a finite temperature $T_e$, so it still holds enthalpy $c_p T_e$, and that goes off in the plume unused. Bringing $T_e$ down toward zero would mean expanding to zero pressure, which takes an infinitely long nozzle. So even an ideal nozzle converts only the fraction $1 - T_e/T_0$, which has the same form as the Carnot efficiency. Real nozzles do worse than that. Friction in the boundary layers and chemistry that can't keep up with the expansion create entropy and lower the exhaust speed, and flow that diverges instead of leaving straight back wastes part of its speed sideways.
```

## A kerosene engine, worked through

:::example[A kerosene and oxygen nozzle]
Take $M = 22\,\text{g/mol}$, $\gamma = 1.2$, a chamber temperature $T_0 = 3{,}500\,\text{K}$ and a chamber pressure of $100\,\text{bar}$, expanded to $1\,\text{bar}$. Find the exhaust speed, the exit temperature and the fraction of the enthalpy converted.

---

What should we expect? In the last lesson this same gas carried $h_0 \approx 7.9\,\text{MJ/kg}$, which would make $\sqrt{2h_0} \approx 4\,\text{km/s}$ if every bit of it turned into speed. Here the expansion stops at 1 bar, so the answer should come out somewhat below that.

First the gas's own constants. $R = 8.314/0.022 = 378\,\text{J/(kg·K)}$, and then $c_p = \gamma R/(\gamma-1) = (1.2/0.2)\times378 = 6\times378 = 2{,}268\,\text{J/(kg·K)}$.

Next the temperature at the exit, from the pressure ratio. The exponent is $(\gamma-1)/\gamma = 0.2/1.2 = 1/6$, so the factor is $(1/100)^{1/6} = 100^{-1/6} = 0.4642$. The exit temperature is therefore $T_e = 3{,}500\times0.4642 = 1{,}625\,\text{K}$, a little under half the chamber temperature.

Now the speed, from $v = \sqrt{2c_p(T_0 - T_e)}$ with $T_0 - T_e = T_0(1 - 0.4642)$:

$$v_e = \sqrt{2(2{,}268)(3{,}500)(1 - 0.4642)} = \sqrt{8.5\times10^6} \approx 2{,}920\,\text{m/s}$$

and the fraction of the enthalpy that became kinetic energy is $1 - 0.4642 = 54\,\%$. Just over half; the rest leaves in the plume as hot gas.

Is $2.9\,\text{km/s}$ believable? It's the right size for a kerosene engine at sea level. Real sea-level effective exhaust velocities run from about $2.6\,\text{km/s}$ for the F-1 of the Saturn V to about $3.0\,\text{km/s}$ for the RD-180 of the Atlas V. In vacuum, where $p_e$ can be made much smaller, the speed climbs toward $\sqrt{2h_0} \approx 4\,\text{km/s}$, though it never gets there.
:::

```problem
id: exit-velocity
level: 2
params:
  M: {range: [12, 24], step: 2}
  gam: {choice: [1.15, 1.2, 1.25]}
  T0: {range: [2800, 3600], step: 100}
  p0: {range: [20, 200], step: 20}
  pe: {choice: [0.1, 0.5, 1.0]}
derived:
  R: Ru / (M / 1000)
  fac: 1 - (pe / p0) ^ ((gam - 1) / gam)
  ve: sqrt(2 * gam / (gam - 1) * R * T0 * fac)
  Te: T0 * (1 - fac)
require: pe < p0
prompt: |
  A nozzle expands gas of molar mass ${{M}}\,\text{g/mol}$ and $\gamma = {{gam}}$ from ${{p0}}\,\text{bar}$ and ${{T0}}\,\text{K}$ in the chamber to ${{pe}}\,\text{bar}$ at the exit. Assuming isentropic flow and a negligible velocity in the chamber, what is the exhaust speed, in m/s?
answer: ve
unit: m/s
hints:
  - Work out the gas constant $R = R_u/M$ (with $M$ in kg/mol) and the bracket $1 - (p_e/p_0)^{(\gamma-1)/\gamma}$.
  - Or go by way of the temperature, find $T_e$ and use $v = \sqrt{2c_p(T_0 - T_e)}$.
solution: |
  First the gas constant, $R = R_u/M = {{R:4}}\,\text{J/(kg·K)}$. Then the bracket, which is the fraction of the enthalpy that turns into speed: $1 - ({{pe}}/{{p0}})^{({{gam}}-1)/{{gam}}} = {{fac:4}}$. The rest stays in the gas, which cools to $T_e = {{Te:4}}\,\text{K}$. Putting it all into the formula,

  $$v_e = \sqrt{\frac{2({{gam}})}{ {{gam}}-1 }\,({{R:4}})({{T0}})({{fac:4}})} \approx {{ve:4}}\,\text{m/s}$$

  You can check it the other way: the enthalpy drop is $c_p(T_0 - T_e)$, and $v = \sqrt{2\,\Delta h}$ gives the same speed.
```

```problem
id: chamber-pressure-gain
level: 3
params:
  pa: {choice: [30, 50, 70]}
  pb: {choice: [150, 200, 300]}
  gam: {choice: [1.15, 1.2, 1.25]}
derived:
  k: (gam - 1) / gam
  fa: 1 - (1 / pa) ^ k
  fb: 1 - (1 / pb) ^ k
  ratio: sqrt(fb / fa)
  gain: 100 * (sqrt(fb / fa) - 1)
prompt: |
  An engine expanding to a fixed exit pressure of $1\,\text{bar}$ has its chamber pressure raised from ${{pa}}\,\text{bar}$ to ${{pb}}\,\text{bar}$, with the same chamber temperature, the same gas and $\gamma = {{gam}}$. By what percentage does the ideal exhaust speed rise?
answer: gain
unit: "%"
hints:
  - Only the bracket changes, and $v_e$ is proportional to its square root.
solution: |
  Everything in front of the bracket stays the same, so the ratio of the two speeds is the square root of the ratio of the two brackets. With $k = (\gamma-1)/\gamma = ({{gam}}-1)/{{gam}}$, the brackets are $1 - (1/{{pa}})^{k} = {{fa:4}}$ and $1 - (1/{{pb}})^{k} = {{fb:4}}$, so

  $$\frac{v_b}{v_a} = \sqrt{\frac{ {{fb:4}} }{ {{fa:4}} }} = {{ratio:4}} \quad\Rightarrow\quad \text{gain} = {{gain:.1f}}\,\%$$

  That's worth having, but notice how small it is next to the jump in pressure. The returns diminish: each further rise in chamber pressure buys less speed, and it costs pump power and structural mass. The lesson on [engine cycles](lesson:engine-cycles) describes how designers pay for it.
```

:::recap
- A reversible adiabatic (isentropic) expansion obeys $T/T_0 = (p/p_0)^{(\gamma-1)/\gamma}$ and $p\rho^{-\gamma} = \text{const}$. It cools the gas, and it does less work than an isothermal expansion over the same change in volume.
- The second law says the entropy of an isolated system never decreases. Friction, shocks and mixing create entropy, and that's the cost of irreversibility.
- A Carnot engine has $\eta = 1 - T_c/T_h$, an upper limit for any heat engine. A rocket is an open heat engine that turns enthalpy into kinetic energy of the exhaust.
- In steady flow $h_0 = h + v^2/2$, so $v = \sqrt{2c_p(T_0 - T)}$, and with the isentropic relation $v_e = \sqrt{\tfrac{2\gamma}{\gamma-1} R T_0[1 - (p_e/p_0)^{(\gamma-1)/\gamma}]}$.
- The exhaust speed rises with chamber temperature, falls with molar mass, and rises with the pressure ratio, though with diminishing returns.
:::
