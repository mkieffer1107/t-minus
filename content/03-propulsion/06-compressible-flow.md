---
id: compressible-flow
title: "Compressible Flow: Sound Speed and Mach Number"
summary: What changes when a gas moves about as fast as its own pressure waves, and the stagnation conditions and isentropic relations that keep track of it.
minutes: 90
prereqs:
  - thermo-processes
  - fluids
exercises:
  - thermo-gases
  - thermo-processes
  - fluids
objectives:
  - Compute the speed of sound and the Mach number in a gas
  - Use stagnation temperature and pressure, and explain why chamber conditions are stagnation conditions
  - Apply the isentropic relations $T_0/T$ and $p_0/p$ as functions of Mach number
  - Say how wrong an answer that assumes incompressible flow is at a given Mach number, and why
practice:
  - finish-the-airspeed
  - chamber-tone
  - maximum-exhaust-speed
  - airspeed-by-bernoulli
  - tunnel-heater
  - hot-gas-duct
  - pressure-tap
terms:
  - speed-of-sound
  - mach-number
  - stagnation-temperature
  - stagnation-pressure
  - isentropic-flow
  - compressibility
notes: "Derive T0/T = 1 + (γ-1)/2 M^2 from the energy equation. Chamber conditions are stagnation conditions.
  Molar mass is written \\mathcal{M} throughout the nozzle lessons to keep M for Mach number. Running example:
  a Merlin-like kerolox chamber, p_c ≈ 97 bar, T_c ≈ 3,500 K, 𝓜 ≈ 22 g/mol, γ ≈ 1.2 (illustrative ideal-gas
  values), which with ε = 16 reproduces the thrust lesson's p_e ≈ 0.7 bar and v_exit ≈ 2.9–3.0 km/s.
  Planned isentropic-ratio widget not built (batch limit of three figures); a table replaces it."
---

In the combustion chamber of a kerosene engine such as the Merlin, gas at about 3,500 K is held at nearly 100 bar. Let it out through the nozzle and it leaves at roughly $2.9\,\text{km/s}$.

Let's see if we can predict that speed with the fluid mechanics we already have. In [the fluids lesson](lesson:fluids), [[bernoulli-equation|Bernoulli's equation]] told us that a fluid of density $\rho$ pushed by a pressure difference $\Delta p$ comes out at $v = \sqrt{2\Delta p/\rho}$. The chamber gas has a density of about $7.3\,\text{kg/m}^3$, and the most pressure we could release is the whole $97\,\text{bar}$, which gives

$$v = \sqrt{\frac{2 \times 9.7\times10^6}{7.3}} \approx 1{,}600\,\text{m/s}$$

That's only a little over half the real figure, and we were being generous.

The trouble is an assumption we never had to think about with liquids. [[bernoulli-equation|Bernoulli's equation]] takes the density to be the same all the way along, and in a rocket nozzle the density of the gas falls by a factor of about sixty. A gas that expands like that cools, so it's paying for its speed out of its heat as well as its pressure. To follow a flow in which the density changes we need three new tools, the speed of sound, the Mach number and the stagnation conditions, and the next two lessons use them to design a nozzle.

:::note[A clash of symbols]
From here on, $M$ means the Mach number. Molar mass, written $M$ in the thermodynamics lessons, is written $\mathcal{M}$, so the specific gas constant is $R = R_u/\mathcal{M}$. With $\mathcal{M}$ in g/mol, which is the same number as kg/kmol, $R_u$ goes in as $8{,}314.5\,\text{J/(kmol·K)}$.
:::

## The speed of sound

How does the gas in one place find out what's happening in another? Only through pressure waves, small changes in pressure handed from each layer of gas to the next, and those travel at the speed of sound. You've met the result in physics. A small disturbance travels at a speed $a$, where

$$a^2 = \left(\frac{\partial p}{\partial \rho}\right)_s$$

and the subscript $s$ says the squeezing is done at constant entropy. Every wave speed has this form, a stiffness divided by an inertia. On a stretched string it's $\sqrt{T/\mu}$, the tension over the mass per meter. For a gas the stiffness is how much the pressure rises when you squeeze the gas to a higher density, $\partial p/\partial\rho$, and that already has the inertia divided out of it: its units are $\text{Pa}/(\text{kg/m}^3) = \text{m}^2/\text{s}^2$, a speed squared.

Why constant entropy? Because a sound wave squeezes the gas and lets it go again too quickly for heat to flow, and too gently for friction to matter, so each little squeeze is an [[isentropic-process]]. We found in [the last thermodynamics lesson](lesson:thermo-processes) that an ideal gas changing isentropically keeps $p\,\rho^{-\gamma}$ constant, which is to say $p = K\rho^\gamma$ with $K$ a constant.

:::think
Use $p = K\rho^\gamma$ and the ideal-gas law $p = \rho R T$ to find $a$ in terms of $\gamma$, $R$ and $T$. The constant $K$ has to go, since nobody can look it up.

```formula
lhs: a
answer: sqrt(g * R * T)
vars: [g, R, T]
symbols: {g: \gamma}
catch:
  - answer: g * R * T
    say: That's the slope of the curve, and it's in meters squared per second squared. What did we call the slope?
  - answer: sqrt(R * T)
    say: Newton got this one too. It's what you find if the gas keeps its temperature while it's squeezed. Here it follows the isentropic curve, so differentiate that.
```

---

It takes one differentiation. Differentiate $p = K\rho^\gamma$ with respect to $\rho$, and then notice that $K\rho^{\gamma-1}$ is $K\rho^\gamma$ divided by $\rho$, which is $p/\rho$:

$$\frac{\partial p}{\partial \rho} = \gamma K \rho^{\gamma - 1} = \gamma\,\frac{p}{\rho} = \gamma R T$$

The last step is the gas law, which says $p/\rho = RT$. Take the square root and we have it:

$$a = \sqrt{\gamma R T}$$
:::

Look at what's in that formula and what isn't. The pressure has dropped out. The [[speed-of-sound]] depends only on the temperature and on what the gas is made of (through $\gamma$ and $R$), so sound travels just as fast in thin air at altitude as in dense air at sea level, as long as the two are at the same temperature. I wouldn't have guessed that, but it makes sense once you remember that sound is passed along by molecules bumping into their neighbors. How fast the molecules move is set by the temperature and by their mass, so hot gases carry sound fastest, and so do light ones, because at a given temperature a light molecule moves faster than a heavy one.

Check it on air at sea level. Air has $\mathcal{M} = 28.96\,\text{g/mol}$, so $R = 8{,}314.5/28.96 = 287\,\text{J/(kg·K)}$, and at 288 K we get $a = \sqrt{1.4 \times 287 \times 288} \approx 340\,\text{m/s}$, the figure everybody knows. Here it is beside a few others:

| Gas | $T$ (K) | $\gamma$ | $\mathcal{M}$ (g/mol) | $a$ (m/s) |
|---|:--:|:--:|:--:|:--:|
| Air, sea level | 288 | 1.40 | 28.96 | 340 |
| Air, 11 km | 217 | 1.40 | 28.96 | 295 |
| Helium | 300 | 1.67 | 4.00 | 1,020 |
| Kerolox combustion gas | ≈ 3,500 | ≈ 1.2 | ≈ 22 | ≈ 1,260 |

Now that we know how fast news travels through a gas, the natural thing to ask of any flow is how its own speed compares. That ratio is the [[mach-number]], the flow speed $v$ divided by the speed of sound at that same spot:

$$M = \frac{v}{a}$$

::figure[Waves sent out at equal intervals by a small source moving through still gas. Below Mach 1 every wave still gets ahead of the source. Above Mach 1 they all fall behind it, inside a cone, and the gas ahead hears nothing until the source arrives.]{src="figures/compressible-flow-wavefronts.svg" alt="Pressure waves sent out at equal intervals by a small source moving to the right through still gas. At Mach 0 the wave circles are concentric. At Mach 0.5 they crowd together ahead of the source but still run ahead of it. At Mach 2 every circle lies behind the source, inside a cone, and the gas ahead receives no signal."}

When $M$ is below 1 the flow is subsonic. Pressure waves outrun the gas, so they can travel upstream, and the flow begins to adjust to an obstacle before it gets there. When $M$ is above 1 the flow is supersonic, and the gas arrives at the obstacle before any warning of it does. We've already used one consequence, in [the thrust lesson](lesson:thrust): the flow inside a nozzle is supersonic, so it can't respond to the air outside.

There's a second way to read the Mach number, and we'll want it in a minute. Square it and put in our formula for $a$, and we get $M^2 = v^2/(\gamma R T)$. The top is, apart from a factor of two, the kinetic energy of a kilogram of gas moving all together in one direction, and the bottom is, apart from another constant, that kilogram's thermal energy. So $M^2$ compares the energy of the ordered motion with the energy of the random motion. In air at Mach 3 the ordered motion carries more energy than the thermal motion does.

```problem
id: sound-speed
level: 1
quick: true
cases:
  - {gas: air at sea level, T: 288, g: 1.4, mm: 28.96}
  - {gas: air at 20 km altitude, T: 217, g: 1.4, mm: 28.96}
  - {gas: helium at room temperature, T: 293, g: 1.667, mm: 4.003}
  - {gas: hydrogen at room temperature, T: 293, g: 1.41, mm: 2.016}
  - {gas: kerolox combustion gas, T: 3500, g: 1.2, mm: 22}
  - {gas: hydrolox combustion gas, T: 3300, g: 1.2, mm: 13}
derived:
  R: 8314.5 / mm
  a: sqrt(g * R * T)
prompts:
  - |
    Find the speed of sound in {{gas}}: $T = {{T}}\,\text{K}$, $\gamma = {{g}}$, molar mass ${{mm}}\,\text{g/mol}$. ($R_u = 8{,}314.5\,\text{J/(kmol·K)}$.)
  - |
    What is the speed of sound in {{gas}} at ${{T}}\,\text{K}$, if $\gamma = {{g}}$ and $\mathcal{M} = {{mm}}\,\text{g/mol}$?
answer: a
unit: m/s
hint: First find the specific gas constant, $R = R_u/\mathcal{M}$, with $\mathcal{M}$ in kg/kmol (which is the same number as in g/mol). Then $a = \sqrt{\gamma R T}$.
solution: |
  The formula wants the gas constant for this particular gas, so we find that first by dividing the universal constant by the molar mass:

  $$R = \frac{8{,}314.5}{ {{mm}} } = {{R:4}}\,\text{J/(kg·K)}$$

  Then it's one square root:

  $$a = \sqrt{\gamma R T} = \sqrt{ {{g}} \times {{R:4}} \times {{T}} } = {{a:4}}\,\text{m/s}$$
```

```problem
id: chamber-tone
level: 2
cases:
  - {k: 1, verdict: "That's the calculated temperature, near enough. The sound can't tell you why the engine hums, but it does say the propellants are burning as they should."}
  - {k: 0.86, verdict: "That's well below the calculated temperature, and by more than the crudeness of the method can explain. Some of the propellant is getting to the nozzle without having mixed and burned, and I'd look at the injector next."}
  - {k: 0.8, verdict: "That's far below the calculated temperature, and by more than the crudeness of the method can explain. A good part of the propellant is getting to the nozzle without having mixed and burned, and I'd look at the injector next."}
params:
  L: {range: [0.4, 0.9], step: 0.05}
derived:
  R: 8314.5 / 22
  f: round(sqrt(1.2 * R * 3500 * k) / (2 * L))
  a: 2 * L * f
  T: a^2 / (1.2 * R)
  lam: 2 * L
prompt: |
  A new kerosene engine is humming on the test stand. On top of the steady chamber pressure, the sensor shows a tone at ${{f}}\,\text{Hz}$. It fits the simplest pattern there is, a sound wave standing between the flat plate the propellants enter through and the far end of the chamber, ${{L}}\,\text{m}$ away, with half a wavelength in between.

  Nobody can put a thermometer in there. The chemists have calculated that the gas ($\gamma = 1.2$, molar mass $22\,\text{g/mol}$) should be at $3{,}500\,\text{K}$. What temperature does the tone say it's at?
answer: T
unit: K
tolerance: 0.03
hints:
  - A frequency and a wavelength give you a speed.
  - How does the speed of a sound wave depend on the gas it's in?
solution: |
  A tone and a length are a frequency and a wavelength, so between them they give the speed of the wave, and the speed of sound is a thermometer. Half a wavelength fits in the chamber, so the whole one is ${{lam}}\,\text{m}$ and

  $$a = f\lambda = {{f}} \times {{lam}} = {{a}}\,\text{m/s}$$

  Now turn $a = \sqrt{\gamma R T}$ around. The gas constant is $R = 8{,}314.5/22 = {{R}}\,\text{J/(kg·K)}$:

  $$T = \frac{a^2}{\gamma R} = \frac{ {{a}}^2}{1.2 \times {{R}} } \approx {{T:3}}\,\text{K}$$

  {{verdict}} (It is a crude thermometer. The nozzle end isn't a flat wall and the gas is moving, so I wouldn't trust it to better than several percent.)
```

## Stagnation conditions

Now back to the gas that was paying for its speed out of its heat. Follow one parcel of it along a streamline in a steady flow, with no heat added to it on the way and no work done on it. The [steady-flow energy equation](lesson:thermo-processes) says that its [[enthalpy]] $h$ and its kinetic energy per kilogram add up to something that doesn't change:

$$h + \frac{v^2}{2} = h_0$$

The constant $h_0$ is the enthalpy the gas would have if you brought it to rest without losing any energy. So speed and enthalpy trade one for the other, and since the enthalpy of an ideal gas is $c_p T$, a gas that speeds up has to cool. The figure follows one kilogram of gas through a nozzle and shows the trade going on.

::figure[One kilogram of gas on its way through the kerosene engine of the example further on. Its total energy stays at about 7.9 MJ. What changes is the share of it that is directed motion: a tenth at the throat, and more than half at the exit.]{src="figures/compressible-flow-energy.svg" alt="A nozzle with three stations, the chamber, the throat and the exit, and under each a bar of the same height for the gas's total energy per kilogram, 7.9 megajoules. In the chamber all of it is enthalpy and the gas is at rest at 3,500 K. At the throat, at Mach 1, about a tenth has become kinetic energy: 3,180 K and 1,200 m/s. At the exit, at Mach 3.6, more than half is kinetic: 1,520 K and 2,990 m/s."}

Write $h = c_pT$ and $h_0 = c_pT_0$, and the energy equation becomes a statement about temperatures, $c_pT + v^2/2 = c_pT_0$. $T$ is what a thermometer riding along with the gas would read, the static temperature, and $T_0$ is what the gas would come to if you stopped it.

Before doing any algebra, can we guess how the two are related? $T_0$ is bigger than $T$ by $v^2/(2c_p)$, which is the kinetic energy written as a temperature. And we just said that kinetic energy compared with thermal energy is, apart from constants, $M^2$. So I'd expect $T_0/T - 1$ to be some constant times $M^2$, and all the algebra has to do is find the constant.

:::think
For an ideal gas with constant specific heat, $h = c_p T$ and $c_p = \gamma R/(\gamma - 1)$. Use these and the definition of the Mach number to write $T_0/T$ in terms of $M$ and $\gamma$ alone.

```formula
lhs: \frac{T_0}{T}
answer: 1 + (g - 1) / 2 * M^2
vars: [M, g]
symbols: {g: \gamma}
catch:
  - answer: (g - 1) / 2 * M^2
    say: That's how much hotter it gets, as a fraction of T. A gas standing still should give a ratio of 1.
  - answer: 1 + (g - 1) * M^2
    say: Nearly. The kinetic energy is half of v squared.
  - answer: 1 + M^2 / (2 * (g - 1))
    say: The specific heat is on the bottom of the fraction, so its own bottom comes up to the top.
```

---

Start from $c_pT + v^2/2 = c_pT_0$ and divide every term by $c_p T$, which leaves $T_0/T$ by itself on one side. Then put in $c_p = \gamma R/(\gamma-1)$:

$$\frac{T_0}{T} = 1 + \frac{v^2}{2 c_p T} = 1 + \frac{(\gamma - 1)\,v^2}{2\gamma R T}$$

Now look at the bottom of that fraction. $\gamma R T$ is exactly $a^2$, the speed of sound squared, so $v^2/(\gamma R T)$ is $v^2/a^2 = M^2$, and

$$\frac{T_0}{T} = 1 + \frac{\gamma - 1}{2}\,M^2$$

It has the form we guessed, and the constant is $(\gamma-1)/2$.
:::

Put numbers in. For air $\gamma = 1.4$ and the constant is 0.2. So air moving at Mach 1 would be 20% hotter if you stopped it, and at Mach 3 its stopped temperature is $1 + 0.2\times9 = 2.8$ times its static temperature, nearly three times.

$T_0$ is called the [[stagnation-temperature]]. All we assumed in getting it was that no heat goes in or out and no work is done, and we never said the flow was smooth. So $T_0$ stays the same along any adiabatic flow, with or without friction and shock waves, because it's the total energy of the gas written as a temperature.

```problem
id: stagnation-temperature
level: 1
cases:
  - {where: at 11 km altitude, T: 216.65}
  - {where: at sea level, T: 288.15}
  - {where: at 25 km altitude, T: 221.6}
params:
  M: {range: [0.8, 6], step: 0.1}
derived:
  T0: T * (1 + 0.2 * M^2)
prompts:
  - |
    A vehicle flies at Mach ${{M}}$ {{where}}, where the air temperature is ${{T:5}}\,\text{K}$. What temperature does the air reach where it is brought to rest on the vehicle's nose ($\gamma = 1.4$)?
  - |
    Find the stagnation temperature of air ($\gamma = 1.4$) moving at Mach ${{M}}$ with a static temperature of ${{T:5}}\,\text{K}$.
answer: T0
unit: K
hint: $T_0/T = 1 + \tfrac{\gamma - 1}{2}M^2$, and $\tfrac{\gamma-1}{2} = 0.2$ for air.
solution: |
  Air brought to rest reaches its stagnation temperature. That's what happens on the nose of a vehicle flying at Mach ${{M}}$: seen from the vehicle, the air comes at it at Mach ${{M}}$ and stops there. For air the constant $(\gamma-1)/2$ is 0.2:

  $$T_0 = T\left(1 + 0.2 M^2\right) = {{T:5}} \times (1 + 0.2 \times {{M}}^2) = {{T0:4}}\,\text{K}$$

  This is the temperature the vehicle's skin would approach at a stagnation point if it radiated no heat away, and it's where the study of [reentry](lesson:reentry) starts.
```

```problem
id: speed-from-enthalpy
type: expression
level: 1
vars: {cp: [1000, 4000], T0: [2000, 4000], T: [500, 1900]}
symbols: {cp: c_p}
lhs: v
prompt: |
  Gas flows adiabatically from rest at stagnation temperature $T_0$ to a point where its temperature is $T$. Its specific heat at constant pressure is $c_p$. Write its speed at that point.
answer: sqrt(2 * cp * (T0 - T))
catch:
  - {answer: sqrt(cp * (T0 - T)), say: "Check the kinetic energy of a kilogram. It isn't v squared."}
answerTex: \sqrt{2 c_p (T_0 - T)}
solution: |
  Take the energy equation $h + v^2/2 = h_0$ and put in $h = c_p T$ and $h_0 = c_pT_0$. Move the enthalpy to the right-hand side and solve for $v$:

  $$\frac{v^2}{2} = c_p (T_0 - T) \qquad\Longrightarrow\qquad v = \sqrt{2 c_p (T_0 - T)}$$

  Every kelvin the gas cools by turns up as kinetic energy. So a nozzle is, in effect, a device for cooling gas as far as it can.
```

```problem
id: maximum-exhaust-speed
level: 3
cases:
  - {name: a kerolox chamber, T0: 3500, g: 1.2, mm: 22}
  - {name: a hydrolox chamber, T0: 3300, g: 1.2, mm: 13}
  - {name: a nuclear thermal rocket heating pure hydrogen, T0: 2700, g: 1.4, mm: 2.016}
  - {name: a cold-gas thruster using nitrogen, T0: 300, g: 1.4, mm: 28}
derived:
  R: 8314.5 / mm
  cp: g * R / (g - 1)
  vmax: sqrt(2 * cp * T0)
  isp: vmax / g0
prompt: |
  In {{name}}, the gas starts at rest at $T_0 = {{T0}}\,\text{K}$ with $\gamma = {{g}}$ and molar mass ${{mm}}\,\text{g/mol}$. What is the highest exhaust speed an ideal nozzle could give it?
answer: vmax
unit: m/s
hints:
  - The speed is greatest when the gas has given up *all* of its enthalpy, which means it has expanded all the way down to zero temperature.
  - $c_p = \gamma R/(\gamma - 1)$ with $R = 8{,}314.5/\mathcal{M}$.
solution: |
  The energy equation gives $v = \sqrt{2c_p(T_0 - T)}$, and that's largest when there's nothing left to give, at $T = 0$. Expanding all the way there turns the whole enthalpy into kinetic energy, so $v_\text{max} = \sqrt{2 c_p T_0}$.

  We need $c_p$ for this gas, and it comes from the gas constant:

  $$R = \frac{8{,}314.5}{ {{mm}} } = {{R:5}}\,\text{J/(kg·K)}, \qquad c_p = \frac{ {{g}} \times {{R:5}} }{ {{g}} - 1} = {{cp:5}}\,\text{J/(kg·K)}$$

  $$v_\text{max} = \sqrt{2 \times {{cp:5}} \times {{T0}}} = {{vmax:4}}\,\text{m/s}$$

  That corresponds to $I_{sp} = {{isp:3}}\,\text{s}$. It's an upper bound that no real nozzle reaches, because getting there would take an infinitely large exit. But it already shows the main result of [nozzle performance](lesson:nozzle-performance), $v \propto \sqrt{T_0/\mathcal{M}}$: a hot, light gas gives the fastest exhaust.
```

```problem
id: tunnel-heater
level: 3
params:
  M: {range: [4.5, 6], step: 0.5}
  A: {range: [0.04, 0.2], step: 0.02}
  p: {range: [2, 8], step: 0.5}
  Ts: {range: [280, 300], step: 5}
derived:
  tr: 1 + 0.2 * M^2
  T0: 80 * tr
  a: sqrt(1.4 * 287 * 80)
  v: M * a
  rho: p * 1000 / (287 * 80)
  md: rho * v * A
  cp: 3.5 * 287
  dT: T0 - Ts
  P: md * cp * dT / 1e6
prompt: |
  You're laying out a wind tunnel for testing nose cones. The test section has a cross-section of ${{A}}\,\text{m}^2$, and the air in it has to stream past at Mach ${{M}}$ with a static pressure of ${{p}}\,\text{kPa}$. Air that gets too cold starts to condense, and droplets would spoil the test, so the stream mustn't be colder than $80\,\text{K}$.

  The air comes from bottles, where it sits at ${{Ts}}\,\text{K}$ and $200\,\text{bar}$, and an electric heater warms it on its way to the nozzle. How much power must the heater supply? (Treat the air as an ideal gas with $\gamma = 1.4$ and $R = 287\,\text{J/(kg·K)}$.)
answer: P
unit: MW
tolerance: 0.03
hints:
  - How warm must the air be before it's accelerated, if it's to be at $80\,\text{K}$ once it's moving?
  - Power is energy per second, so you also need the kilograms per second. What do you know about the stream in the test section?
  - "Warming a kilogram of flowing gas by one kelvin takes $c_p = \\gamma R/(\\gamma-1)$. That's in [the ideal gas lesson](lesson:thermo-gases)."
solution: |
  Two things decide the power, how far each kilogram has to be warmed and how many kilograms go by each second.

  The air starts at rest, so the temperature the heater delivers is the stagnation temperature of the stream:

  $$T_0 = 80 \times (1 + 0.2 \times {{M}}^2) = {{T0}}\,\text{K}$$

  The bottles only give ${{Ts}}\,\text{K}$, so each kilogram must be warmed by ${{dT}}\,\text{K}$. That's done in a steady flow, so it takes $c_p = 3.5 \times 287 = {{cp:5}}\,\text{J/(kg·K)}$, as in [the ideal gas lesson](lesson:thermo-gases).

  For the flow, look at the test section, where we know everything. The speed of sound there is $\sqrt{1.4 \times 287 \times 80} = {{a}}\,\text{m/s}$, so the air moves at ${{M}} \times {{a}} \approx {{v}}\,\text{m/s}$. Its density is $\rho = p/(RT) \approx {{rho}}\,\text{kg/m}^3$. Then

  $$\dot m = \rho v A \approx {{rho}} \times {{v}} \times {{A}} \approx {{md:4}}\,\text{kg/s}$$

  $$P = \dot m\,c_p\,\Delta T \approx {{md:4}} \times {{cp:5}} \times {{dT}}\,\text{W} \approx {{P:3}}\,\text{MW}$$

  The $200\,\text{bar}$ wasn't needed. It decides how long the tunnel can run. That's a lot of electricity for a duct you could cover with a tray or a small table, and it's why big hypersonic tunnels run for seconds or minutes at a time.
```

## Pressure and density along the flow

The energy equation gave us the temperature, and it had nothing to say about pressure. To get the pressure we have to assume more: that the flow has no friction and no shocks in it as well as no heat transfer, so that each parcel of gas changes isentropically as it goes. That's [[isentropic-flow]], and a well-made nozzle comes close to it.

For an isentropic change we already know how pressure and density follow temperature. The [isentropic relations](lesson:thermo-processes) are $p \propto T^{\gamma/(\gamma-1)}$ and $\rho \propto T^{1/(\gamma-1)}$. So we raise the temperature ratio to those two powers and have the other two ratios straight away:

:::key[The isentropic flow relations]
$$\frac{T_0}{T} = 1 + \frac{\gamma-1}{2}M^2, \quad \frac{p_0}{p} = \left(1 + \frac{\gamma-1}{2}M^2\right)^{\frac{\gamma}{\gamma-1}}, \quad \frac{\rho_0}{\rho} = \left(1 + \frac{\gamma-1}{2}M^2\right)^{\frac{1}{\gamma-1}}$$
:::

$p_0$ is the [[stagnation-pressure]], the pressure the gas would reach if it were brought to rest isentropically. That last word is where it differs from $T_0$. Stop the gas roughly, with friction or through a shock, and you still get all of $T_0$ back, but less of the pressure. So $p_0$ falls wherever there's friction or a shock, and the drop in $p_0$ measures how much of the gas's ability to do work has been wasted.

Here are the ratios at a few Mach numbers, for air and for a combustion gas with $\gamma = 1.2$:

| $M$ | $T_0/T$ (${\gamma = 1.4}$) | $p_0/p$ (${\gamma = 1.4}$) | $T_0/T$ (${\gamma = 1.2}$) | $p_0/p$ (${\gamma = 1.2}$) |
|:--:|:--:|:--:|:--:|:--:|
| 0.3 | 1.018 | 1.064 | 1.009 | 1.055 |
| 1 | 1.200 | 1.893 | 1.100 | 1.772 |
| 2 | 1.800 | 7.82 | 1.400 | 7.53 |
| 3 | 2.800 | 36.7 | 1.900 | 47.0 |
| 4 | 4.200 | 152 | 2.600 | 309 |

Two things stand out. Along any row the pressure changes much more than the temperature, because the pressure ratio is the temperature ratio raised to $\gamma/(\gamma-1)$, and that power is big: 3.5 for air and 6 for $\gamma = 1.2$. And at high Mach numbers, the lower $\gamma$ is, the further the pressure has to fall to reach a given Mach number: by Mach 4, twice as far for the combustion gas as for air.

What does this have to do with a rocket? In the combustion chamber the gas drifts toward the nozzle slowly compared with its speed of sound, and at a small Mach number the static and stagnation values hardly differ. So, to a good approximation, the chamber pressure and temperature *are* the stagnation values, $p_0 \approx p_c$ and $T_0 \approx T_c$. Every nozzle calculation starts from those two numbers, and every state downstream follows from the Mach number there.

:::example[The exhaust of a kerosene engine]
Take illustrative values for a kerolox chamber like the Merlin's: $p_c = 97\,\text{bar}$, $T_c = 3{,}500\,\text{K}$, $\gamma = 1.2$, $\mathcal{M} = 22\,\text{g/mol}$. Suppose the nozzle speeds the gas up isentropically to $M = 3.6$ at the exit. What are the temperature, pressure and speed there?

---

We're given the chamber, which is the stagnation state, and one Mach number, and that's all the isentropic relations ask for. Temperature first, since the other two are built on it. With $\gamma = 1.2$ the constant $(\gamma-1)/2$ is 0.1, so

$$\frac{T_0}{T} = 1 + 0.1 \times 3.6^2 = 2.296 \qquad\Longrightarrow\qquad T_e = \frac{3{,}500}{2.296} \approx 1{,}520\,\text{K}$$

For the pressure we raise that same ratio to the power $\gamma/(\gamma-1) = 1.2/0.2 = 6$:

$$\frac{p_0}{p} = 2.296^{6} \approx 146.5 \qquad\Longrightarrow\qquad p_e = \frac{97\,\text{bar}}{146.5} \approx 0.66\,\text{bar}$$

The speed is the Mach number times the speed of sound, and it has to be the speed of sound *at the exit*, in the cooled gas, which is a good deal lower than the chamber's. The gas constant is $R = 8{,}314.5/22 = 378\,\text{J/(kg·K)}$, so $a_e = \sqrt{1.2 \times 378 \times 1{,}520} \approx 830\,\text{m/s}$ and

$$v_\text{exit} = M a_e = 3.6 \times 830 \approx 2{,}990\,\text{m/s}$$

Do we believe it? These are the figures of the thrust lesson, an exit pressure near 0.7 bar and a gas speed near 2.9 km/s, with a real engine falling a few percent short of the ideal. So the speed that Bernoulli couldn't account for comes out once the gas is allowed to cool, and it has cooled a lot: more than half of the chamber's heat has been turned into directed motion. Even so the gas leaves at over 1,500 K, still hot enough to glow.
:::

```problem
id: chamber-pressure-for-mach
level: 2
cases:
  - {g: 1.2}
  - {g: 1.25}
  - {g: 1.3}
params:
  M: {range: [2.5, 4.5], step: 0.1}
  pe: {range: [20, 100], step: 5}
derived:
  tr: 1 + (g - 1) / 2 * M^2
  pr: tr ^ (g / (g - 1))
  pc: pe * pr / 100
  pc_kpa: pe * pr
require: pc < 400
prompt: |
  A nozzle speeds combustion gas ($\gamma = {{g}}$) up isentropically to Mach ${{M}}$ at the exit, where the pressure is ${{pe}}\,\text{kPa}$. What chamber pressure does this take, in bar? (Treat the chamber as the stagnation state; $1\,\text{bar} = 100\,\text{kPa}$.)
answer: pc
unit: bar
hints:
  - Find $T_0/T$ at the exit first.
  - Raise it to the power $\gamma/(\gamma - 1)$ to get $p_0/p$.
solution: |
  The chamber pressure is the stagnation pressure, so we need $p_0/p$ at the exit, and that's built on the temperature ratio. Find that first:

  $$\frac{T_0}{T} = 1 + \frac{ {{g}} - 1}{2} \times {{M}}^2 = {{tr}}$$

  Raise it to the power $\gamma/(\gamma-1)$ to turn it into a pressure ratio. Carry the temperature ratio in full, because a power this big magnifies any rounding:

  $$\frac{p_0}{p} = \left(1 + \frac{ {{g}} - 1}{2} \times {{M}}^2\right)^{ {{g}}/({{g}} - 1)} = {{pr:5}}$$

  The chamber has to be at that many times the exit pressure. Multiply, and divide by 100 to go from kPa to bar:

  $$p_c = {{pe}} \times {{pr:5}} \approx {{pc_kpa}}\,\text{kPa} \approx {{pc}}\,\text{bar}$$
```

```problem
id: why-bernoulli-fails
type: self
level: 2
prompts:
  - |
    The opening of this lesson used Bernoulli's equation to predict a rocket's exhaust speed and got about half the right answer. In three or four sentences, explain what Bernoulli's equation leaves out and where the extra speed comes from.
  - |
    Explain why the pressure and temperature in a combustion chamber can be used as the stagnation conditions for the whole nozzle flow, and say which of the two, stagnation temperature or stagnation pressure, would change if the flow had friction.
rubric:
  - For the Bernoulli question, the equation assumes constant density, so it counts only the pressure (flow) work; in a nozzle the density falls by a large factor
  - For the Bernoulli question, the gas's speed comes from its enthalpy, through $h + v^2/2 = h_0$; the gas cools as it expands
  - For the chamber question, the gas there is slow compared with its speed of sound, so its pressure and temperature are essentially $p_0$ and $T_0$
  - For the chamber question, $T_0$ stays constant in any adiabatic flow; $p_0$ drops with friction or shocks
solution: |
  **Bernoulli's equation.** It treats the density as constant, so the only thing it turns into speed is the pressure difference. In a rocket nozzle the gas expands enormously (its density drops by a factor of order sixty), and what drives it is its enthalpy, $c_p T$. The gas cools from about 3,500 K to 1,500 K, and that heat becomes directed kinetic energy through $h + v^2/2 = h_0$. For $\gamma = 1.2$, $c_p T$ is six times the $p/\rho$ that Bernoulli's equation counts.

  **The chamber.** There the gas moves slowly compared with its speed of sound, so its pressure and temperature are, to a good approximation, the stagnation values for the whole flow. Friction would leave $T_0$ alone, since the flow is still adiabatic, but it would lower $p_0$, which measures the energy made unavailable.
```

```problem
id: finish-the-airspeed
level: 1
params:
  M: {range: [0.5, 0.85], step: 0.05}
  p: {range: [50, 90], step: 5}
  T0: {range: [290, 310], step: 2}
derived:
  p0: round(p * (1 + 0.2 * M^2)^3.5, 1)
  pr: p0 / p
  tr: pr ^ (2/7)
  Mx: sqrt(5 * (tr - 1))
  T: T0 / tr
  a: sqrt(1.4 * 287 * T)
  v: Mx * a
  ahot: sqrt(1.4 * 287 * T0)
  vhot: Mx * ahot
prompt: |
  This one is half done, and you finish it.

  A wind tunnel is running somewhere below the speed of sound, and we'd like to know how fast the air in it is moving. A small tube that faces the flow, and so stops the air that enters it, reads ${{p0}}\,\text{kPa}$. A hole in the side wall, which the air slides past without stopping, reads ${{p}}\,\text{kPa}$. A thermometer inside the tube reads ${{T0}}\,\text{K}$.

  **First,** the tube reads the stagnation pressure and the wall reads the static one, so

  $$\frac{p_0}{p} = \frac{ {{p0}} }{ {{p}} } = {{pr:5}}$$

  **Second,** in air $\gamma/(\gamma-1) = 3.5$, so the temperature ratio is the pressure ratio to the power $1/3.5$:

  $$\frac{T_0}{T} = {{pr:5}}^{1/3.5} \approx {{tr:5}}$$

  **Third,** get the Mach number out of that, and then the speed. Take $R = 287\,\text{J/(kg·K)}$, and think about which temperature you need.
answer: v
unit: m/s
tolerance: 0.011
hints:
  - For air, $T_0/T = 1 + 0.2M^2$. Solve it for $M$.
  - The Mach number compares the speed with the speed of sound in the moving air. The thermometer sits in air that has been stopped.
solution: |
  Solve $T_0/T = 1 + 0.2M^2$ for the Mach number:

  $$M = \sqrt{\frac{ {{tr:5}} - 1}{0.2}} \approx {{Mx:3}}$$

  A Mach number is a comparison with the speed of sound *in the stream*, and the stream is colder than the thermometer says, because the air in the tube has been stopped. Its temperature is

  $$T = \frac{ {{T0}} }{ {{tr:5}} } \approx {{T}}\,\text{K}$$

  so $a = \sqrt{1.4 \times 287 \times {{T}}} \approx {{a}}\,\text{m/s}$, and

  $$v = M a \approx {{Mx:3}} \times {{a}} \approx {{v:3}}\,\text{m/s}$$

  With the thermometer's ${{T0}}\,\text{K}$ in the speed of sound you'd have reported ${{vhot:3}}\,\text{m/s}$, a few percent too fast.
```

```problem
id: hot-gas-duct
level: 3
cases:
  - {kp: 1, bad: 0, verdict: "That's nothing, to within the accuracy of the gauges, so I'd leave the duct in one piece. The static pressure fell because the gas sped up, and it would come back if you slowed the gas down gently."}
  - {kp: 0.92, bad: 1, verdict: "That part won't come back however gently you slow the gas down, so something in there is making turbulence, and the technician is right to want a look."}
  - {kp: 0.88, bad: 1, verdict: "That part won't come back however gently you slow the gas down, so something in there is making turbulence, and the technician is right to want a look."}
params:
  M1: {range: [0.25, 0.35], step: 0.05}
  M2: {range: [0.6, 0.75], step: 0.05}
  Tt: {range: [850, 1000], step: 25}
  pt: {range: [35, 60], step: 5}
derived:
  T1: round(Tt / (1 + 0.15 * M1^2))
  T2: round(Tt / (1 + 0.15 * M2^2))
  v1: round(M1 * sqrt(1.3 * 400 * T1))
  v2: round(M2 * sqrt(1.3 * 400 * T2))
  p1: round(pt * (T1 / Tt)^(13/3), 1)
  p2: round(kp * pt * (T2 / Tt)^(13/3), 1)
  fall: p1 - p2
  a1: sqrt(1.3 * 400 * T1)
  a2: sqrt(1.3 * 400 * T2)
  m1: v1 / a1
  m2: v2 / a2
  x1: 1 + 0.15 * m1^2
  x2: 1 + 0.15 * m2^2
  t01: T1 * x1
  t02: T2 * x2
  p01: p1 * x1^(13/3)
  p02: p2 * x2^(13/3)
  diff: p01 - p02
  lost: bad * diff
prompt: |
  A duct carries hot gas from a small burner to a turbine, and it gets narrower on the way. The gas has $\gamma = 1.3$ and $R = 400\,\text{J/(kg·K)}$. Instruments at the two ends of the duct give these readings for the moving gas:

  | | At the burner | At the turbine |
  |:--|:--:|:--:|
  | Static pressure | ${{p1:.1f}}\,\text{bar}$ | ${{p2:.1f}}\,\text{bar}$ |
  | Static temperature | ${{T1}}\,\text{K}$ | ${{T2}}\,\text{K}$ |
  | Speed | ${{v1}}\,\text{m/s}$ | ${{v2}}\,\text{m/s}$ |

  A technician points at the ${{fall:.1f}}\,\text{bar}$ that has gone missing, says there must be an obstruction, and wants to cut the duct open. How much pressure has the duct lost for good, in bar? (The gauges are good to about 1%. If you find nothing beyond that, answer 0.)
answer: lost
unit: bar
abs: 0.7
hints:
  - A gas that speeds up drops in pressure without anything being wrong. Which pressure stays the same when nothing is wrong?
  - You need the Mach number at each end, and for that the speed of sound at each end.
solution: |
  Static pressure falls whenever a gas speeds up, so ${{fall:.1f}}\,\text{bar}$ by itself says nothing. The quantity that stays the same along a clean duct, and drops where there's friction, is the stagnation pressure. Work it out at each end.

  At the burner $a = \sqrt{1.3 \times 400 \times {{T1}}} = {{a1:4}}\,\text{m/s}$, so $M = {{v1}}/{{a1:4}} \approx {{m1:3}}$. The constant $(\gamma-1)/2$ is 0.15 and the exponent $\gamma/(\gamma-1)$ is 4.333, so

  $$p_0 = {{p1:.1f}} \times \left(1 + 0.15 \times {{m1:3}}^2\right)^{4.333} \approx {{p01:.1f}}\,\text{bar}$$

  At the turbine $a = {{a2:4}}\,\text{m/s}$, $M = {{v2}}/{{a2:4}} \approx {{m2:3}}$ and

  $$p_0 = {{p2:.1f}} \times \left(1 + 0.15 \times {{m2:3}}^2\right)^{4.333} \approx {{p02:.1f}}\,\text{bar}$$

  The two differ by ${{diff:.1f}}\,\text{bar}$. {{verdict}}

  The stagnation temperature is worth a glance too. It's about ${{t01:3}}\,\text{K}$ at one end and ${{t02:3}}\,\text{K}$ at the other, so the walls aren't taking any heat worth mentioning. Friction wouldn't have changed it.
```

```problem
id: pressure-tap
type: self
level: 2
prompt: |
  Two engines burn the same propellants, and the gas in both has $\gamma = 1.2$. Each has a pressure tap, a small hole in the side wall of its chamber that the gas slides past. In engine A the gas goes by the tap at Mach 0.15. Engine B has a much narrower chamber, and there it goes by at Mach 0.45.

  A colleague puts both readings into the nozzle calculation as $p_0$, "because in a chamber the static and the stagnation pressure are the same thing".

  Write what you'd tell them. For which engine is that good enough? How far off is it for the other one, and in which direction? And would the same shortcut do for the temperature?
rubric:
  - Says why the two are nearly the same in a chamber at all, which is that the gas moves slowly compared with its speed of sound
  - "Engine A: the reading is about 1.4% low, which hardly matters. Engine B: the true $p_0$ is about 13% above the reading (the reading is 11% low), which does"
  - The tap reads low, so thrust and flow worked out from it for engine B would come out too low
  - The temperature is much more forgiving, about 2% even in engine B, because the pressure ratio is the temperature ratio to the sixth power
solution: |
  The shortcut works because chamber gas is usually slow, and it's as good as the gas is slow. The tap doesn't stop the gas, so it reads the static pressure, and with $\gamma = 1.2$ the stagnation pressure is higher by a factor of $(1 + 0.1M^2)^6$.

  For engine A that's $(1 + 0.1 \times 0.15^2)^6 = 1.014$. The reading is 1.4% low, about as good as the gauge, and I'd use it as it is.

  For engine B it's $(1 + 0.1 \times 0.45^2)^6 = 1.128$. The nozzle is really being fed at a stagnation pressure 13% above what the tap says. Put the other way, the reading is 11% low, and so is a thrust worked out from it. So correct the reading first.

  The temperature is far less touchy. The factor there is $1 + 0.1M^2$ without the sixth power, which is 1.02 in engine B, and nobody knows the temperature of a flame to 2%.
```

## When density is no longer constant

[[bernoulli-equation|Bernoulli's equation]] did well for us in [the fluids lesson](lesson:fluids) because water hardly compresses. Air does, and yet people use Bernoulli on slow air all the time. When is that safe?

The density relation can tell us. If the density of a moving gas is close to its stagnation density, treating it as constant does little harm, so let's see how far apart the two are when $M$ is small. The relation is

$$\frac{\rho_0}{\rho} = \left(1 + \frac{\gamma - 1}{2}M^2\right)^{\frac{1}{\gamma-1}}$$

:::think
When $M$ is small, the bracket is 1 plus something very small, and $(1+x)^n \approx 1 + nx$. Use that to find the fraction by which the stagnation density is above the density of the moving gas. Do you expect the answer to be different for air and for combustion gas?

```formula
lhs: \frac{\rho_0}{\rho} - 1
answer: M^2 / 2
vars: [M, g]
symbols: {g: \gamma}
catch:
  - answer: (g - 1) / 2 * M^2
    say: That's the small quantity x. The power n still has to multiply it.
  - answer: 1 + M^2 / 2
    say: That's the whole ratio. We want how far it is above 1.
  - answer: (1 + (g - 1) / 2 * M^2)^(1 / (g - 1)) - 1
    say: That's exact. Now keep only the first term for small M, and it gets much shorter.
```

---

Here $x$ is $\tfrac{\gamma-1}{2}M^2$ and $n$ is $1/(\gamma-1)$. In the product $nx$ the factor $\gamma - 1$ cancels:

$$\frac{\rho_0}{\rho} \approx 1 + \frac{1}{\gamma-1}\cdot\frac{\gamma-1}{2}M^2 = 1 + \frac{M^2}{2} \quad (M \ll 1)$$

What's left is $M^2/2$ for any gas at all.
:::

At $M = 0.3$ that's $0.09/2$, so the density is about 4.5% away from its stagnation value. Below that speed you can treat the flow as incompressible and be wrong by a few percent. Above it, [[compressibility]] has to go into the calculation. This is where the engineer's rule of Mach 0.3 comes from.

That tells us when the density changes. I'd also like to see what the change does to the flow, and for that we need Bernoulli's equation before it was integrated. Along a streamline it reads $dp = -\rho v\,dv$, and it's called Euler's equation: where the speed rises the pressure has to fall, because falling pressure is all there is to push the gas forward. With $\rho$ constant it integrates to $p + \tfrac12\rho v^2 = \text{const}$, which is Bernoulli, but the differential form never assumed that, so it holds for a gas too. The other thing we need is the definition of the speed of sound, $a^2 = (\partial p/\partial\rho)_s$, which says that in an isentropic change $dp = a^2\,d\rho$.

:::think
Combine $dp = -\rho v\,dv$ and $dp = a^2\,d\rho$ to get the fractional change in density, $d\rho/\rho$, in terms of the fractional change in speed, $dv/v$, and the Mach number. Then decide what happens to the *mass flux* $\rho v$, the kilograms crossing each square meter per second, as the gas speeds up below Mach 1 and above it.

```formula
lhs: \frac{d\rho}{\rho}
answer: -M^2 * x
vars: [M, x]
symbols: {x: '\frac{dv}{v}'}
catch:
  - answer: M^2 * x
    say: Check the sign. Does a gas get denser or thinner as it speeds up?
  - answer: -x / M^2
    say: This says slow gas changes its density the most. Which way up does the Mach number go?
```

---

Both equations give $dp$, so set them equal: $a^2\,d\rho = -\rho v\,dv$. Divide both sides by $a^2\rho$, and write the $v\,dv/a^2$ on the right as $(v^2/a^2)(dv/v)$ so that the Mach number appears:

$$\frac{d\rho}{\rho} = -\frac{v^2}{a^2}\,\frac{dv}{v} = -M^2\,\frac{dv}{v}$$

So when the speed goes up by 1%, the density goes down by $M^2$ percent. At low Mach numbers a 1% gain in speed costs only a small fraction of a percent in density, and $\rho v$ rises almost in step with $v$. At $M = 1$ the two changes cancel exactly and $\rho v$ stops changing. Above Mach 1 a 1% gain in speed costs *more* than 1% in density, so the mass flux **falls** as the gas speeds up.
:::

We can put that last part in one line. The mass flux is the product $\rho v$, and the fractional change of a product is the sum of the fractional changes of its factors, so

$$\frac{d(\rho v)}{\rho v} = \frac{d\rho}{\rho} + \frac{dv}{v} = (1 - M^2)\,\frac{dv}{v}$$

That's positive below Mach 1, zero at Mach 1 and negative above it. A gas carries the most kilograms through each square meter when it's moving at exactly the speed of sound.

I find this one surprising, because everything we know from pipes and hoses says that to make a fluid go faster you squeeze it through a smaller opening. That's still true below Mach 1. Above it the gas thins out faster than it speeds up, so each square meter passes fewer kilograms per second, and a steady flow of a fixed number of kilograms per second needs *more* area to keep accelerating. To go faster than sound, the duct must widen. That accounts for the shape of every rocket nozzle, and it's the subject of [the de Laval nozzle](lesson:nozzle-flow).

:::rule[When compressibility matters]
- $M < 0.3$: treat the gas as incompressible; density changes by less than 5%.
- $0.3 < M < 1$: compressible but subsonic; use the isentropic relations.
- $M > 1$: supersonic; intuition from pipes and garden hoses runs backward, and shocks become possible (see [supersonic flight and shock waves](lesson:supersonic-shocks)).
:::

```problem
id: compressibility-error
level: 2
params:
  M: {range: [0.2, 0.9], step: 0.05}
derived:
  ratio: (1 + 0.2 * M^2) ^ 2.5
  pct: 100 * (ratio - 1)
  approx: 50 * M^2
prompt: |
  Air ($\gamma = 1.4$) flows at Mach ${{M}}$. By what percentage is its stagnation density higher than its actual density? (This is roughly the error you make by treating the flow as incompressible.)
answer: pct
unit: "%"
tolerance: 0.03
hint: $\rho_0/\rho = (1 + 0.2 M^2)^{2.5}$ for air.
solution: |
  For air $(\gamma-1)/2 = 0.2$ and $1/(\gamma-1) = 2.5$, so the density relation is

  $$\frac{\rho_0}{\rho} = \left(1 + 0.2 \times {{M}}^2\right)^{2.5} = {{ratio:4}}$$

  and the two densities differ by ${{pct:3}}\,\%$. Compare the small-$M$ estimate $M^2/2$, which gives ${{approx:3}}\,\%$. It's good at low Mach numbers and gets steadily worse as $M$ grows.
```

```problem
id: airspeed-by-bernoulli
level: 3
params:
  M: {range: [0.5, 0.9], step: 0.05}
  p: {range: [30, 90], step: 5}
derived:
  pr: (1 + 0.2 * M^2) ^ 3.5
  dp: p * (pr - 1)
  q: 0.7 * p * M^2
  rat: dp / q
  root: sqrt(rat)
  err: 100 * (root - 1)
prompt: |
  An aircraft or a small rocket can find its airspeed from two pressures: the stagnation pressure $p_0$, from a tube that faces the wind, and the static pressure $p$, from a hole in its side. A cheap instrument takes the difference $p_0 - p$ and turns it into a speed with Bernoulli's equation, as if the air were water. We want to know how far that can be trusted.
steps:
  - ask: |
      Bernoulli's equation works with $\tfrac12\rho v^2$. For a gas there's a handier way to write it. Find $\tfrac12\rho v^2$ in terms of the static pressure $p$, $\gamma$ and the Mach number, with no density and no speed left in it.
    lhs: \tfrac12\rho v^2
    answer: g * p * M^2 / 2
    vars: [g, p, M]
    symbols: {g: \gamma}
    catch:
      - {answer: p * M^2 / 2, say: "Something is missing. The speed of sound squared isn't quite RT."}
      - {answer: g * p * M^2, say: "Right letters, but there was a half in front."}
    hints:
      - Write $v = Ma$ and put in what you know about $a^2$.
      - The $RT$ that's left can go with the density.
    solution: |
      Put $v = Ma$ and $a^2 = \gamma R T$:

      $$\tfrac12\rho v^2 = \tfrac12\rho\,M^2\,\gamma R T$$

      and $\rho R T$ is the pressure, so

      $$\tfrac12\rho v^2 = \tfrac12\gamma\,p\,M^2$$

      It's a formula worth keeping. The loads of the wind on a rocket are usually worked out from it.
  - ask: |
      The vehicle flies at Mach ${{M}}$ where the static pressure is ${{p}}\,\text{kPa}$. What pressure difference $p_0 - p$ do the two holes really see? ($\gamma = 1.4$.)
    answer: dp
    unit: kPa
    tolerance: 0.03
    hints:
      - The air on its way into the tube is brought to rest, and we'll take it that this happens smoothly.
    solution: |
      The tube brings the air to rest isentropically, so it reads the stagnation pressure. For air the constant is 0.2 and the exponent 3.5:

      $$\frac{p_0}{p} = \left(1 + 0.2 \times {{M}}^2\right)^{3.5} = {{pr:5}}$$

      $$p_0 - p = {{p}} \times ({{pr:5}} - 1) \approx {{dp}}\,\text{kPa}$$
  - ask: |
      The instrument knows the density correctly, and it computes $v = \sqrt{2(p_0 - p)/\rho}$. By what percentage does it read too high?
    answer: err
    unit: "%"
    abs: 0.6
    hints:
      - Compare the pressure difference the instrument gets with the one Bernoulli says it should get at the true speed.
      - The speed goes as the square root of the pressure difference.
    solution: |
      If Bernoulli were right, the difference would be $\tfrac12\rho v^2 = 0.7 \times {{p}} \times {{M}}^2 = {{q}}\,\text{kPa}$. It's really ${{dp}}\,\text{kPa}$, because the air gets denser as it's stopped. The instrument's speed goes as the square root of the difference, so it's too high by a factor of

      $$\sqrt{\frac{ {{dp}} }{ {{q}} }} \approx {{root:4}}$$

      which is about ${{err:2}}\,\%$. You never needed the density itself, since it's the same in both. At Mach 0.3 the same sum gives about 1%, so on a slow airplane the cheap instrument is fine.
```

:::recap
- The speed of sound is $a = \sqrt{\gamma R T}$, with $R = R_u/\mathcal{M}$, so hot, light gases carry sound fastest. The Mach number is $M = v/a$.
- Energy along a streamline gives $h + v^2/2 = h_0$, so $T_0/T = 1 + \tfrac{\gamma-1}{2}M^2$.
- In isentropic flow, $p_0/p = (T_0/T)^{\gamma/(\gamma-1)}$ and $\rho_0/\rho = (T_0/T)^{1/(\gamma-1)}$.
- Chamber conditions are stagnation conditions, and every state downstream follows from $M$.
- $d\rho/\rho = -M^2\,dv/v$: below $M \approx 0.3$ the density barely changes, and above $M = 1$ it falls faster than the speed rises.
:::
