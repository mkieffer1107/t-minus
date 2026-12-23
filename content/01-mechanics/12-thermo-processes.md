---
id: thermo-processes
title: Adiabatic Flow, Entropy and Heat Engines
summary: How a gas expanding with no heat exchanged cools in step with its pressure, what the second law forbids, and how a nozzle turns the random thermal motion of a gas into directed speed.
minutes: 95
prereqs:
  - thermo-gases
  - momentum-impulse
exercises:
  - thermo-gases
  - momentum-impulse
objectives:
  - Derive the isentropic relations between p, T and ρ, and use them on bottles, turbines and nozzles
  - Say what entropy measures, and use the second law to tell whether a process is possible
  - Compute the Carnot efficiency and explain what keeps real engines below it
  - Work out the exhaust speed of an expanding gas from its enthalpy drop
practice:
  - fast-bottle
  - modules-for-the-rover
  - turbine-for-the-pump
  - chamber-pressure-gain
  - cold-air-for-nothing
  - enough-nitrogen
  - pressure-came-back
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

Adiabatic means $\delta q = 0$, so $du = -p\,dv$: every joule of work the gas does comes straight out of its internal energy. Two more things from the last lesson turn this into an equation in $T$ and $v$ alone: the internal energy of an ideal gas and the gas law.

:::think
Bring them in. As the gas expands, how does its temperature change with its volume? Write the slope with $T$, $v$ and $\gamma$.

```formula
lhs: \frac{dT}{dv}
answer: -(gamma - 1) * T / v
vars: [gamma, T, v]
symbols: {gamma: \gamma}
catch:
  - answer: (gamma - 1) * T / v
    say: That gas gets hotter as it expands. Where does the energy for the work come from?
  - answer: -T / v
    say: Nearly. There's still a ratio R/c_v to turn into γ, and it isn't 1.
  - answer: -T / (v * (gamma - 1))
    say: Look at R/c_v again. Last lesson had c_v = R/(γ - 1).
```

---

An ideal gas has $u = c_v T$, so $du = c_v\,dT$. And the gas law $p = \rho R T$, with $\rho = 1/v$, says $p = RT/v$. Put both in:

$$c_v\,dT = -\frac{RT}{v}\,dv$$

The $T$ on the right is in the way, because we'd like the temperatures on one side and the volumes on the other. Divide both sides by $c_v T$:

$$\frac{dT}{T} = -\frac{R}{c_v}\,\frac{dv}{v}$$

and the ratio $R/c_v$ is one we already know. Last lesson we found $c_v = R/(\gamma - 1)$, which turned around says $R/c_v = \gamma - 1$. So

$$\frac{dT}{T} = -(\gamma - 1)\,\frac{dv}{v} \qquad\text{or}\qquad \frac{dT}{dv} = -(\gamma - 1)\,\frac{T}{v}$$

The minus sign says that it cools as it expands.
:::

With all the temperatures on one side and all the volumes on the other, it reads $dT/T = -(\gamma-1)\,dv/v$. That's a separable first-order equation (the kind worked through in [first-order ODEs](lesson:first-order-odes)), and an easy one: both sides have the form $dx/x$, which integrates to a logarithm. With a constant of integration on the right,

$$\ln T = -(\gamma - 1)\ln v + \text{const}$$

Bring the volume term over to the left, where the two logarithms combine, $\ln T + (\gamma-1)\ln v = \ln\!\left(T\,v^{\gamma-1}\right)$, and take the exponential of both sides:

$$T\,v^{\gamma-1} = \text{const}$$

That relates temperature and volume. Usually we'd rather talk about pressure, so let's trade $T$ for it with the gas law once more, $T = pv/R$:

$$\frac{pv}{R}\,v^{\gamma-1} = \frac{p\,v^{\gamma}}{R} = \text{const}$$

$R$ is a constant and can be folded into the constant on the right, which leaves $p\,v^{\gamma} = \text{const}$. Finally, swap $v$ for $1/\rho$, because in a flowing gas there's no container to point to, and density is what we can talk about at a point. Then $v^\gamma = \rho^{-\gamma}$ and $v^{\gamma-1} = \rho^{1-\gamma}$, and the two relations become $p\,\rho^{-\gamma} = \text{const}$ and $T\,\rho^{1-\gamma} = \text{const}$.

The one we'll use most ties temperature straight to pressure, and those two relations have it in them.

:::think
Compare any state with a starting state labeled 0, and write $x = p/p_0$ for how far the pressure has fallen. Get rid of the density. What is $T/T_0$?

```formula
lhs: \frac{T}{T_0}
answer: x ^ ((gamma - 1) / gamma)
vars: [x, gamma]
symbols: {gamma: \gamma}
catch:
  - answer: x ^ (gamma - 1)
    say: That's the exponent that goes with the density. The pressure falls by a larger factor than the density does.
  - answer: x ^ (gamma / (gamma - 1))
    say: The exponent is upside down. Should the temperature fall faster than the pressure, or more slowly?
  - answer: x ^ (1 / gamma)
    say: That's the density ratio. One more step.
```

---

The first relation says $p/p_0 = (\rho/\rho_0)^{\gamma}$, and the second says $T/T_0 = (\rho/\rho_0)^{\gamma-1}$. Take the first to the power $1/\gamma$ to get $\rho/\rho_0 = (p/p_0)^{1/\gamma}$, and put that into the second. The density is gone:

$$\frac{T}{T_0} = \left[\left(\frac{p}{p_0}\right)^{1/\gamma}\right]^{\gamma - 1} = \left(\frac{p}{p_0}\right)^{\frac{\gamma-1}{\gamma}}$$
:::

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
  A gas at temperature $T_0$ expands isentropically through a pressure ratio $r = p_0/p_e$ (greater than 1). Write its final temperature in terms of $T_0$, $r$ and $\gamma$.
answer: T0 * pr ^ (-(gamma - 1) / gamma)
answerTex: T_0\,r^{-\frac{\gamma-1}{\gamma}}
symbols: {T0: T_0, pr: r, gamma: \gamma}
lhs: T_e
catch:
  - {answer: T0 * pr ^ ((gamma - 1) / gamma), say: "This gas gets hotter. Which way up is the pressure ratio here?"}
solution: |
  Start from the isentropic relation, $T_e/T_0 = (p_e/p_0)^{(\gamma-1)/\gamma}$. The ratio we're given is the other way up, $r = p_0/p_e$, so $p_e/p_0 = 1/r$, and raising $1/r$ to a power is the same as raising $r$ to minus that power. So $T_e = T_0\,r^{-(\gamma-1)/\gamma}$.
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

```problem
id: fast-bottle
level: 1
params:
  V: {range: [0.1, 0.3], step: 0.05}
  p1: {choice: [280, 300, 320]}
  T1: {choice: [290, 300]}
  p2: {choice: [40, 50, 60, 80]}
derived:
  m1: p1 * 1e5 * V / (2077 * T1)
  T2: T1 * (p2 / p1) ^ 0.4
  m2: p2 * 1e5 * V / (2077 * T2)
  out: m1 - m2
  slow: m1 * (1 - p2 / p1)
prompt: |
  This one is half done, and you finish it.

  A helium bottle of ${{V}}\,\text{m}^3$ at ${{p1}}\,\text{bar}$ and ${{T1}}\,\text{K}$ has to fill a tank in a hurry, and it's down to ${{p2}}\,\text{bar}$ (all absolute) before any heat gets in through its walls. How many kilograms of helium did it deliver? Helium has $\gamma = 5/3$ and $R = 2{,}077\,\text{J/(kg·K)}$.

  **First,** the bottle held at the start

  $$m_1 = \frac{pV}{RT} = \frac{ {{p1}} \times 10^5 \times {{V}} }{2{,}077 \times {{T1}} } \approx {{m1}}\,\text{kg}$$

  **Second,** the helium that's still in the bottle at the end has expanded isentropically, with $(\gamma-1)/\gamma = 0.4$, so it has cooled to

  $$T_2 = {{T1}} \times \left(\frac{ {{p2}} }{ {{p1}} }\right)^{0.4} \approx {{T2}}\,\text{K}$$

  **Third,** how much helium is that, and so how much has left?
answer: out
unit: kg
hints:
  - Use the gas law again, for the gas that's still in the bottle. Which of $p$, $V$ and $T$ have changed?
solution: |
  What's left fills the same bottle at ${{p2}}\,\text{bar}$ and ${{T2}}\,\text{K}$:

  $$m_2 = \frac{ {{p2}} \times 10^5 \times {{V}} }{2{,}077 \times {{T2}} } \approx {{m2}}\,\text{kg}$$

  So ${{m1}} - {{m2}} \approx {{out:3}}\,\text{kg}$ came out. If the bottle had been emptied slowly enough to stay at ${{T1}}\,\text{K}$, it would have given ${{slow:3}}\,\text{kg}$ by the time it reached the same pressure. Cold gas is dense, and what's dense stays behind. That's one more reason to make a pressurant bottle larger than the first estimate says.
```

```problem
id: pressure-came-back
type: self
level: 2
prompt: |
  In a test, a helium bottle at 300 bar and 300 K was opened, emptied quickly down to 100 bar, and shut again. (The pressures are absolute.) An hour later it read 145 bar with every valve closed. A colleague writes:

  "The bottle is filling itself. The valve from the main supply must be leaking into it. I've stopped the test and I'm taking the valve out."

  Write the reply you'd send. Is there another explanation, does it account for 145 bar, and what reading would have made you agree with your colleague?
rubric:
  - The gas left in the bottle was cold after the fast expansion, and warmed up again through the walls, so the pressure rose with no gas coming in
  - Puts a number on it, about 193 K at the end if no heat got in, and so at most about 155 bar once it's back at 300 K
  - Says 145 bar fits, and that a reading above about 155 bar, or one that kept climbing after the gas reached 300 K, would point to a leak
solution: |
  Leave the valve where it is for now. I think the bottle did this by itself.

  When it was emptied quickly, the helium that stayed inside had to push the rest out, and with no time for heat to come in it paid for that work by cooling. If no heat got in at all, it ended at $300 \times (100/300)^{0.4} \approx 193\,\text{K}$. Then we shut it, and for an hour the walls and the room warmed it. The volume and the mass didn't change, so the pressure went up with the absolute temperature, and at 300 K it would reach $100 \times 300/193 \approx 155\,\text{bar}$.

  That's the most it can do without help. We've got 145, which fits: some heat came in while it was emptying, so it didn't get quite as cold as 193 K, or it hasn't quite warmed up yet. If it had gone past 155 bar, I'd agree that something was feeding it. The way to be sure is to read the temperature along with the pressure for another hour. If $p/T$ stays the same, nothing is getting in.
```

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

Look at $\Delta s = c_p\ln(T_2/T_1) - R\ln(p_2/p_1)$ once more, this time for a real nozzle, where there's some friction and there may be shocks.

:::think
Two nozzles take the same gas from the same chamber to the same exit pressure. One has no friction, and the other has some. Whose gas comes out hotter, and what does that do to its speed?

---

Friction and shocks create entropy, so $\Delta s$ comes out positive. Hold the two pressures fixed and make $\Delta s$ positive, and the formula says $T_2$ has to come out *higher* than in the isentropic case. A hotter exit means less of the enthalpy has turned into speed, so from the same pressure ratio a real engine gets a lower exhaust speed than the ideal one.
:::

```problem
id: cold-air-for-nothing
level: 3
cases:
  - {p1: 1.04, lo: 75}
  - {p1: 1.06, lo: 75}
  - {p1: 1.08, lo: 80}
  - {p1: 1.5, lo: 55}
  - {p1: 2.5, lo: 45}
  - {p1: 6, lo: 35}
params:
  u: {int: [0, 4]}
  T: {choice: [290, 295, 300]}
derived:
  d: lo + 5 * u
  Tc: T - d
  Th: T + d
  sc: 1005 * ln(Tc / T)
  sh: 1005 * ln(Th / T)
  st: (sc + sh) / 2
  sp: 287 * ln(p1)
  ds: st + sp
prompt: |
  The electronics bay of a test stand runs hot, and somebody has found a supplier for the cure: a metal tube with no moving parts and no power supply. Air goes in at ${{p1}}\,\text{bar}$ (absolute) and ${{T}}\,\text{K}$. Half of it comes out of one end at ${{Tc}}\,\text{K}$, and that end you point at the electronics. The other half comes out of the other end at ${{Th}}\,\text{K}$. Both ends blow into the room, at 1 bar.

  The energy adds up. Could it work? Answer with the entropy that each kilogram of air gains on its way through, on average, and make it negative if it loses some. Take $c_p = 1{,}005$ and $R = 287\,\text{J/(kg·K)}$, and assume no heat goes in or out through the wall of the tube.
answer: ds
unit: J/(kg·K)
abs: 1.5
hints:
  - The lesson has $\Delta s$ for a gas that goes from one temperature and pressure to another. Here it goes to two places at once.
  - Take half a kilogram each way, and add.
solution: |
  Energy can't settle it, because half the air is ${{d}}\,\text{K}$ warmer and half is ${{d}}\,\text{K}$ colder and that balances for any box you like. What's left to ask is whether the entropy went down, since nothing else is around to take it up.

  For each kilogram, $\Delta s = c_p\ln(T_2/T_1) - R\ln(p_2/p_1)$. The pressure term is the same for both halves, $-287 \times \ln(1/{{p1}}) \approx {{sp:4}}\,\text{J/(kg·K)}$. The temperature terms are

  $$1{,}005 \times \ln\frac{ {{Tc}} }{ {{T}} } \approx {{sc:4}} \qquad\text{and}\qquad 1{,}005 \times \ln\frac{ {{Th}} }{ {{T}} } \approx {{sh:4}}$$

  and their average is ${{st:3}}$. That's always negative: sorting air into a hot half and a cold half lowers its entropy, and it doesn't happen on its own. The drop in pressure has to pay for it.

  $$\Delta s \approx {{st:3}} + {{sp:4}} \approx {{ds:3}}\,\text{J/(kg·K)}$$

  If that's negative, the tube can't exist and I wouldn't ask for a sample. If it's positive, the second law allows it, which isn't yet a promise that it works. Such things are sold, in fact. They're called vortex tubes, and they need a good supply of compressed air.
```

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

```problem
id: modules-for-the-rover
level: 2
params:
  need: {range: [100, 150], step: 5}
  y: {range: [8, 14], step: 1}
  Th: {range: [790, 850], step: 10}
  Tc: {range: [440, 480], step: 10}
  k: {choice: [14, 15, 16]}
derived:
  car: 1 - Tc / Th
  eta: k / 100 * car
  pc: 100 * eta
  left: 250 * 0.992 ^ y
  each: eta * left
  raw: need / each
  num: ceil(raw)
  off: raw - floor(raw)
  fresh: ceil(need / (250 * eta))
  waste: num * 250 * (1 - eta)
require: [off > 0.12, off < 0.88, fresh < num]
prompt: |
  A rover will get its electricity from the heat of decaying plutonium. The fuel comes in modules that each give 250 W of heat when new, and lose 0.8% of what they have left every year. Thermocouples turn the heat into electricity. Their hot side runs at ${{Th}}\,\text{K}$ and their cold side, on the cooling fins, at ${{Tc}}\,\text{K}$, and thermocouples of this kind reach about ${{k}}\%$ of the best that could be done between those temperatures.

  The rover needs ${{need}}\,\text{W}$ of electricity for ${{y}}$ years after the fuel is made. How many modules do you ask for?
answer: num
unit: modules
abs: 0.01
hints:
  - What's the best that could be done between two temperatures?
  - When in the ${{y}}$ years is it hardest to deliver the power?
solution: |
  The number of modules follows from how much electricity one of them is worth, and that has to be asked at the end of the mission, when it's worth least. After ${{y}}$ years a module still gives $250 \times 0.992^{ {{y}} } \approx {{left:4}}\,\text{W}$ of heat.

  The most any engine could make of heat between ${{Th}}$ and ${{Tc}}\,\text{K}$ is the Carnot share, $1 - {{Tc}}/{{Th}} \approx {{car:4}}$. The thermocouples get ${{k}}\%$ of that, which is ${{pc:3}}\%$ of the heat, so a module is worth about ${{each:4}}\,\text{W}$ at the end. Then

  $$\frac{ {{need}} }{ {{each:4}} } \approx {{raw:3}}$$

  and since modules come whole, ask for ${{num}}$.

  When new they give off ${{waste:3}}\,\text{W}$ of heat that doesn't become electricity, and the rover has to live with that too. Thermocouples fall so far short of Carnot because heat leaks straight through them from the hot side to the cold side and does no work on the way. They're used all the same, because nothing in them moves. (They also wear with age, which we've left out, so a real design asks for some margin.)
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

That formula wants the exit temperature, but what a designer actually chooses is the exit pressure. If the expansion is isentropic, $T/T_0 = (p/p_0)^{(\gamma-1)/\gamma}$ connects the two.

:::think
Put it together. The gas starts at $T_0$ and is expanded until its pressure is a fraction $x = p_e/p_0$ of the chamber's. How fast does it leave? Write it with the gas's $R$ and $\gamma$ and not with $c_p$, because $R$ and $\gamma$ are what one looks up.

```formula
lhs: v_e
answer: sqrt(2 * gamma / (gamma - 1) * R * T0 * (1 - x ^ ((gamma - 1) / gamma)))
vars: [gamma, R, T0, x]
symbols: {gamma: \gamma, T0: T_0}
catch:
  - answer: sqrt(2 / (gamma - 1) * R * T0 * (1 - x ^ ((gamma - 1) / gamma)))
    say: That has c_v in it. The energy of a flowing gas is counted with c_p.
  - answer: sqrt(gamma / (gamma - 1) * R * T0 * (1 - x ^ ((gamma - 1) / gamma)))
    say: The half in the kinetic energy has gone missing.
  - answer: sqrt(2 * gamma / (gamma - 1) * R * T0 * x ^ ((gamma - 1) / gamma))
    say: That uses the temperature the gas has left. The speed comes from the temperature it has lost.
```

---

First pull $T_0$ out of the parentheses, $T_0 - T = T_0(1 - T/T_0)$, so that the ratio $T/T_0$ appears. Then replace that ratio with the pressure ratio, and replace $c_p$ with $\gamma R/(\gamma - 1)$ from the last lesson, so that everything is in terms of the gas's $R$ and $\gamma$:

$$v = \sqrt{2\,c_p\,T_0\left(1 - \frac{T}{T_0}\right)} = \sqrt{\frac{2\gamma R}{\gamma - 1}\,T_0\left[1 - \left(\frac{p}{p_0}\right)^{\frac{\gamma-1}{\gamma}}\right]}$$

At the exit $p/p_0$ is $x$.
:::

With $x$ written out, that's the formula we've been after:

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

```problem
id: turbine-for-the-pump
level: 3
params:
  P: {range: [3, 9], step: 0.5}
  T0: {range: [850, 950], step: 25}
  x: {range: [12, 18], step: 1}
  gam: {choice: [1.12, 1.14, 1.16]}
  M: {choice: [24, 25, 26]}
  eff: {range: [0.5, 0.7], step: 0.05}
derived:
  cp: round(gam / (gam - 1) * 8314 / M, -1)
  k: (gam - 1) / gam
  Ts: T0 * x ^ (-k)
  drop: T0 - Ts
  w: cp * drop / 1e6
  md: P / w
  Tm: round(T0 - eff * drop)
  dreal: T0 - Tm
  mr: P * 1e6 / (cp * dreal)
  got: 100 * dreal / drop
prompt: |
  The pumps of a rocket engine are driven by a turbine: hot gas from a small burner blows through a wheel with blades and turns it. The gas goes in slowly, comes out slowly, and loses hardly any heat through the casing. So whatever each kilogram doesn't carry out with it has gone into the shaft.
steps:
  - ask: |
      Gas goes in at $T_0$ and its pressure falls by a factor $x$ (greater than 1) on the way through. At best, how much work does each kilogram give the shaft?
    lhs: w
    answer: cp * T0 * (1 - x ^ (-(gamma - 1) / gamma))
    vars: {cp: [1000, 3000], T0: [600, 1200], x: [2, 25], gamma: [1.1, 1.4]}
    symbols: {cp: c_p, T0: T_0, gamma: \gamma}
    catch:
      - {answer: cp * T0 * (1 - x ^ ((gamma - 1) / gamma)), say: "This comes out negative. Is the pressure ratio the right way up?"}
      - {answer: cp * T0 * x ^ (-(gamma - 1) / gamma), say: "That's what the gas still carries when it leaves. The shaft got the rest."}
    hints:
      - Draw a boundary around the turbine. Each kilogram brings in $c_p T$ and takes out $c_p T$, at two different temperatures.
      - At best means without creating any entropy, so the isentropic relation gives the temperature at the exit.
    solution: |
      Each kilogram brings in $c_p T_0$ and takes $c_p T$ out, and the difference went into the shaft: $w = c_p\,(T_0 - T)$. The best case has no friction in it, so the gas goes through isentropically and leaves at $T = T_0\,(1/x)^{(\gamma-1)/\gamma}$. So

      $$w = c_p T_0\left[1 - x^{-\frac{\gamma-1}{\gamma}}\right]$$

      It's the bracket from the exhaust speed again. A nozzle turns the enthalpy drop into speed and a turbine turns it into shaft work.
  - ask: |
      The pumps take ${{P}}\,\text{MW}$. The gas comes in at ${{T0}}\,\text{K}$, about as hot as the blades can stand, and its pressure falls by a factor of ${{x}}$. It has $c_p = {{cp}}\,\text{J/(kg·K)}$ and $\gamma = {{gam}}$. How many kilograms of it does the turbine need each second, at best?
    answer: md
    unit: kg/s
    tolerance: 0.025
    solution: |
      The exponent is $({{gam}} - 1)/{{gam}} \approx {{k:5}}$, so the gas would leave at ${{T0}} \times {{x}}^{-{{k:5}}} \approx {{Ts:5}}\,\text{K}$, and each kilogram gives

      $$w = {{cp}} \times ({{T0}} - {{Ts:5}})\,\text{J/kg} \approx {{w:4}}\,\text{MJ/kg}$$

      The pumps want ${{P}}\,\text{MJ}$ every second, and that takes ${{P}}/{{w:4}} \approx {{md:3}}\,\text{kg/s}$.
  - ask: |
      On the test stand, a thermometer behind the turbine reads ${{Tm}}\,\text{K}$, with the same gas, the same pressures and the same ${{P}}\,\text{MW}$. How many kilograms a second is it really using?
    answer: mr
    unit: kg/s
    tolerance: 0.025
    hints:
      - The energy balance didn't assume anything about friction. Only the isentropic relation did.
    solution: |
      The gas comes out hotter than ${{Ts:4}}\,\text{K}$, so it has given up less. The energy balance holds with friction or without, so use the measured temperature:

      $$\dot m = \frac{ {{P}} \times 10^6}{ {{cp}} \times ({{T0}} - {{Tm}})} \approx {{mr:3}}\,\text{kg/s}$$

      The turbine is getting about {{got:2}}% of the work it could at best, and the rest left as heat, because friction on the blades made entropy. Turbines for rocket pumps often do no better than that. In many engines this gas is dumped overboard afterward, so every extra kilogram a second is propellant that makes hardly any thrust.
```

```problem
id: enough-nitrogen
level: 3
params:
  M: {range: [150, 250], step: 10}
  dv: {range: [15, 30], step: 1}
  V: {range: [20, 40], step: 2}
  p: {choice: [180, 200, 220]}
  reg: {choice: [5, 8, 10]}
derived:
  net: p - reg
  have: net * 1e5 * (V / 1000) / (297 * 290)
  cp: 1.4 * 297 / 0.4
  ve: sqrt(2 * cp * 200)
  use: M * dv / ve
  left: have - use
  size: abs(left)
require: [size > 0.4, size < 4]
prompt: |
  A small satellite steers with cold gas: nitrogen from a bottle, let out through little nozzles, with no flame anywhere. The satellite has a mass of ${{M}}\,\text{kg}$, and over its life it will have to change its speed by ${{dv}}\,\text{m/s}$ altogether, in many small pushes. The bottle holds ${{V}}$ liters at ${{p}}\,\text{bar}$ (absolute), and a regulator passes the gas on at ${{reg}}\,\text{bar}$ until the bottle itself has dropped to that. Everything sits at $290\,\text{K}$, and between pushes the bottle has time to warm up again.

  You may make the nozzles as long as you like, except that the nitrogen mustn't get colder than $90\,\text{K}$ in them, which keeps it well clear of condensing.

  Is the bottle large enough? Answer with the nitrogen you could still use at the end, in kilograms, and make it negative if the bottle falls short. Nitrogen has $R = 297\,\text{J/(kg·K)}$ and $\gamma = 1.4$. Treat the satellite's mass as constant, and leave out the last bit of push from the pressure at the nozzle's exit.
answer: left
unit: kg
abs: 0.1
hints:
  - How fast can the gas leave, if it may cool from 290 to 90 K and no further?
  - The satellite's change of momentum is the momentum of the gas thrown out, as in [momentum and impulse](lesson:momentum-impulse).
  - The bottle can't give up everything it holds. What's in it when the regulator stops stays there.
solution: |
  Two masses to compare: what the job needs and what the bottle can deliver. The job is stated as a change of speed, so it takes momentum, and to know how much a kilogram of gas carries off we need its speed.

  The speed comes from the drop in temperature, and we've been told how far that may go. With $c_p = \gamma R/(\gamma - 1) = 1{,}039.5\,\text{J/(kg·K)}$,

  $$v_e = \sqrt{2 c_p (T_0 - T_e)} = \sqrt{2 \times 1{,}039.5 \times (290 - 90)} \approx {{ve:4}}\,\text{m/s}$$

  The gas that's thrown out has to carry off as much momentum as the satellite gains, $m v_e = M\,\Delta v$, so

  $$m = \frac{ {{M}} \times {{dv}} }{ {{ve:4}} } \approx {{use:4}}\,\text{kg}$$

  The bottle starts at ${{p}}\,\text{bar}$, and whatever is in it at ${{reg}}\,\text{bar}$ stays there. So it can deliver

  $$\frac{\Delta p\,V}{RT} = \frac{({{p}} - {{reg}}) \times 10^5 \times {{V}} \times 10^{-3}}{297 \times 290} \approx {{have:4}}\,\text{kg}$$

  That leaves ${{have:4}} - {{use:4}} \approx {{left:.2f}}\,\text{kg}$. If it's negative you need a larger bottle, or a heater on the gas. I'd want some nitrogen to spare in any case, because every bottle and valve leaks a little over the years.
```

## A kerosene engine, worked through

:::example[A kerosene and oxygen nozzle]
Take $M = 22\,\text{g/mol}$, $\gamma = 1.2$, a chamber temperature $T_0 = 3{,}500\,\text{K}$ and a chamber pressure of $100\,\text{bar}$, expanded to $1\,\text{bar}$. Find the exhaust speed, the exit temperature and the fraction of the enthalpy converted.

---

What should we expect? In the last lesson this same gas carried $h_0 \approx 7.9\,\text{MJ/kg}$, which would make $\sqrt{2h_0} \approx 4\,\text{km/s}$ if every bit of it turned into speed. Here the expansion stops at 1 bar, so the answer should come out somewhat below that.

How do we know where to start? The speed comes from the temperature drop, and we've been given a pressure drop. The isentropic relation turns the one into the other, so the exit temperature is what to go for.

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
