---
id: engine-cooling
title: Keeping the Engine from Melting
summary: How a copper chamber wall survives gas at 3,500 K, and how regenerative, film, ablative and radiative
  cooling compare.
minutes: 90
prereqs:
  - engine-cycles
  - heat-transfer-modes
exercises:
  - heat-transfer-modes
  - combustion
objectives:
  - Explain why the heat flux peaks at the throat, and predict what a change of chamber pressure does to it
  - Find the temperatures of the wall from a thermal circuit running from the gas to the coolant, and use it to choose a wall or to find a fault
  - Check with an energy balance whether the fuel can take the heat load
  - Choose between regenerative, film, ablative and radiative cooling for a given part of an engine
practice:
  - finish-the-liner
  - raise-the-pressure
  - coked-channels
  - coking-margin
  - film-to-the-rescue
  - where-the-skirt-starts
  - pick-cooling
terms:
  - regenerative-cooling
  - film-cooling
  - ablative-cooling
  - radiative-cooling
  - heat-flux
  - throat-heat-flux
notes: "Thermal circuit: hot gas h_g → wall conduction → coolant h_c. ΔT_coolant = Q/(mdot c_p). Throat fluxes
  of 10-100+ MW/m². Niobium radiative nozzle extension on MVac. Widget: wall temperature vs coolant flow/wall
  thickness."
---

The surface of the Sun radiates about 63 MW from every square meter. The throat of a large rocket engine takes in heat at a comparable rate, tens of megawatts per square meter and more than that in the engines with the highest chamber pressures, and it takes it from gas at around 3,500 K.

Now look at what's standing in the way. The wall is usually a copper alloy, which melts at about 1,350 K, more than two thousand degrees below the gas, and it's often less than a millimeter thick. It ought to be gone in a fraction of a second. Instead it lasts for minutes at a time, and in reusable engines for dozens of flights. What saves it is on its other side, where the engine's own fuel is rushing past in channels a few millimeters wide. I'd like to know how hot such a wall really gets, and how much fuel it takes to keep it there. And since not every part of every engine can be cooled with liquid, we'll finish with what's done where it can't.

## Where the heat goes

Heat gets into the wall mostly by forced [[convection]]: hot gas sweeping along a cooler surface. We met the law for this in [the heat transfer lesson](lesson:heat-transfer-modes), where the heat a surface exchanges with a moving fluid was $\dot Q = hA\,(T_s - T_\infty)$. Divide by the area and we have the heat per second per square meter, the [[heat-flux]], and in an engine's notation it reads

$$q = h_g\,(T_{aw} - T_{wg})$$

Here $T_{wg}$ is the temperature of the wall on its gas side, and $h_g$ is the heat-transfer coefficient on that side. The other temperature needs a word. You'd expect the gas temperature to go there, and it nearly does. $T_{aw}$ is the *adiabatic wall temperature*, the temperature the gas would bring the wall to if the wall were perfectly insulated and had nowhere to send the heat. It's a little below the chamber temperature, because a gas moving fast doesn't quite get back its full stagnation temperature when it's slowed down against the wall. For us it's 3,000 to 3,500 K, and that's all we'll need to know about it.

So the flux is a temperature difference, which we can't do much about, times $h_g$, and most of the physics is in $h_g$. For turbulent flow in a passage shaped more or less like a pipe, it goes roughly like this:

$$h_g \propto \frac{G^{0.8}}{D^{0.2}}, \qquad G = \rho v = \frac{\dot m}{A}$$

$G$ is the mass flux, the kilograms per second going through each square meter of the passage, and $D$ is the passage's diameter. A faster, denser stream of gas puts heat into the wall harder.

I should say where a law with exponents like 0.8 and 0.2 comes from, because nobody derives it from first principles. The picture is this. Right against the wall there's a thin layer of gas that is hardly moving, and the heat has to get across that layer by conduction. So $h_g$ is roughly the gas's conductivity $k$ divided by the thickness of the layer, and the faster the main flow goes, the thinner it scrubs the layer. How much thinner is a question for experiment. People measured turbulent flow in pipes over a wide range of fluids, speeds and sizes, and found that all of it falls on one relation between dimensionless groups, the Dittus–Boelter correlation:

$$\frac{h\,D}{k} \approx 0.023\,\text{Re}^{0.8}\,\text{Pr}^{0.4}, \qquad \text{Re} = \frac{G\,D}{\mu}$$

where $\mu$ is the gas's viscosity and Pr is its Prandtl number, a property of the gas. The 0.8 is a fit to the data. It says that doubling the flow does thin the layer, but not to half its thickness.

To get our scaling out of it, solve for $h$. Multiply both sides by $k/D$ and write the Reynolds number out as $GD/\mu$:

$$h \approx 0.023\,\frac{k}{D}\left(\frac{G\,D}{\mu}\right)^{0.8}\text{Pr}^{0.4} = 0.023\,k\,\text{Pr}^{0.4}\,\mu^{-0.8}\;G^{0.8}\,D^{0.8-1}$$

For a given propellant the gas properties $k$, $\mu$ and Pr don't change much, so everything in front is nearly a constant, and what's left is $G^{0.8}D^{-0.2}$. Notice how weak the diameter is: a power of 0.2 means an engine ten times wider has only about 1.6 times less $h_g$ on that account. The mass flux is what counts.

## Why the throat is the worst place

:::think
The same mass flow $\dot m$ passes through every cross-section of the nozzle. Where is the mass flux $G$ largest, and how big is it there? In [nozzle performance](lesson:nozzle-performance) we defined $c^* = p_c A_t/\dot m$, and that will let you write it without the flow.

```formula
lhs: G_t
answer: pc / cs
vars: [pc, cs, At]
symbols: {pc: p_c, cs: c^*, At: A_t}
catch:
  - answer: pc * At / cs
    say: That's the whole flow, in kilograms per second. The flux is what goes through each square meter.
  - answer: cs / pc
    say: Upside down. A higher chamber pressure should push more through.
  - answer: pc / (cs * At)
    say: One area too many. Write out the flow first, then divide by the area once.
```

---

$G = \dot m/A$, and $\dot m$ is the same everywhere, so $G$ is largest where $A$ is smallest, and that's the throat. All of the engine's flow is squeezed through its narrowest point, and so the [[throat-heat-flux]] is the highest in the whole engine, typically two to three times the flux in the chamber.

Now put a number on it. Turn the definition of the [[characteristic-velocity]] around, $\dot m = p_c A_t/c^*$, and divide by the throat area. The area cancels:

$$G_t = \frac{\dot m}{A_t} = \frac{p_c}{c^*}$$

$c^*$ belongs to the propellant and hardly changes with pressure. So for a given propellant the mass flux at the throat is simply proportional to the chamber pressure, and since $h_g$ goes as $G^{0.8}$,

$$h_g \propto p_c^{0.8}$$

Raptor runs at about $300\,\text{bar}$. Compared with an engine at $100\,\text{bar}$, its throat heat-transfer coefficient is $3^{0.8} \approx 2.4$ times as large. A high chamber pressure makes an engine compact and efficient, and it also makes the engine much harder to cool.
:::

:::note
These are scaling laws taken from empirical correlations (the standard one for rocket nozzles is due to Bartz), and they're good to perhaps ±20 to 30%. Real designs are checked against tests.
:::

```problem
id: flux-pressure-scaling
level: 1
quick: true
params:
  q1: {range: [20, 60], step: 5}
  p1: {range: [70, 150], step: 10}
  p2: {range: [180, 350], step: 10}
derived:
  q2: q1 * (p2 / p1) ^ 0.8
prompts:
  - |
    An engine with a chamber pressure of ${{p1}}\,\text{bar}$ has a throat heat flux of ${{q1}}\,\text{MW/m}^2$. A redesign raises the chamber pressure to ${{p2}}\,\text{bar}$, with the same propellants and the same wall temperature. Using $h_g \propto p_c^{0.8}$, estimate the new throat heat flux.
  - |
    The throat heat flux scales roughly as $p_c^{0.8}$. An engine at ${{p1}}\,\text{bar}$ has ${{q1}}\,\text{MW/m}^2$ at its throat. What flux would an engine at ${{p2}}\,\text{bar}$ with the same propellants have?
answer: q2
unit: MW/m²
solution: |
  The flux is $q = h_g\,(T_{aw} - T_{wg})$. If the gas and wall temperatures stay the same, the flux just follows $h_g$, and $h_g$ goes as $p_c^{0.8}$. We only need the ratio of the pressures:

  $$q_2 = {{q1}} \times \left(\frac{ {{p2}} }{ {{p1}} }\right)^{0.8} = {{q2:3}}\,\text{MW/m}^2$$
```

```problem
id: flux-area-scaling
type: expression
level: 2
vars: {eps: [1.5, 20]}
symbols: {eps: \varepsilon}
lhs: \frac{h_g}{h_{g,t}}
catch:
  - {answer: eps^(-0.8), say: "That's the mass flux. The passage has also got wider, and the diameter comes in too."}
  - {answer: eps^(-1), say: "Watch the diameter. It sits underneath, to the power 0.2, and it goes as the square root of the area."}
prompt: |
  Using $h_g \propto G^{0.8}/D^{0.2}$, with $G = \dot m/A$ and the diameter $D \propto \sqrt{A}$, write the ratio $h_g/h_{g,t}$ at a cross-section whose area is $\varepsilon$ times the throat area.
answer: eps^(-0.9)
answerTex: \varepsilon^{-0.9}
solution: |
  Write both pieces in terms of the area. The mass flow is the same at every section, so $G \propto 1/A$, and the diameter goes as $D \propto A^{1/2}$. Then $G^{0.8} \propto A^{-0.8}$ and $D^{-0.2} \propto A^{-0.1}$, and together $h_g \propto A^{-0.8} \cdot A^{-0.1} = A^{-0.9}$. Relative to the throat,

  $$\frac{h_g}{h_{g,t}} = \left(\frac{A}{A_t}\right)^{-0.9} = \varepsilon^{-0.9}$$

  Try it on a chamber with three times the throat area: $h_g$ there is about $3^{-0.9} \approx 0.37$ of its value at the throat. (It's a rough rule, because the properties of the gas also change along the nozzle.)
```

## The wall as a thermal circuit

Follow the heat on its way from the flame to the fuel. It has three layers to get through, one after another: the boundary layer of hot gas against the wall, the metal of the wall itself, and a second boundary layer on the far side, in the coolant. Once the engine is running steadily, the same flux $q$ has to cross all three. If more heat went into the metal than came out of it, the metal would keep getting hotter, and that isn't a steady state.

Each layer needs a temperature drop across it to push that flux through, and we have a law for each. The two boundary layers are convection, flux equals $h$ times the drop. The metal is conduction, which in [the heat transfer lesson](lesson:heat-transfer-modes) was $\dot Q = kA\,\Delta T/L$, so per square meter of a wall of thickness $t$ the flux is $(k/t)$ times the drop. Call the wall's temperature on its coolant side $T_{wc}$ and the coolant's own temperature $T_{\text{cool}}$, and write all three in a row:

$$q = h_g\,(T_{aw} - T_{wg}) = \frac{k}{t}\,(T_{wg} - T_{wc}) = h_c\,(T_{wc} - T_{\text{cool}})$$

We don't know either wall temperature yet, and we'd like $q$ without them.

:::think
What's the flux, from the temperatures of the gas and the coolant alone?

```formula
lhs: q
answer: (Taw - Tcl) / (1 / hg + t / k + 1 / hc)
vars: [Taw, Tcl, hg, hc, t, k]
symbols: {Taw: 'T_{aw}', Tcl: 'T_{\text{cool}}', hg: h_g, hc: h_c}
catch:
  - answer: (Taw - Tcl) * (hg + k / t + hc)
    say: That lets the heat choose between three ways through. It has to go through all three layers, one after another.
  - answer: (Taw - Tcl) / (1 / hg + 1 / hc)
    say: You've left out the metal.
  - answer: hg * (Taw - Tcl)
    say: That puts the whole temperature difference across the gas layer. The other two layers take some of it.
```

---

Solve each piece for its own drop,

$$T_{aw} - T_{wg} = \frac{q}{h_g}, \qquad T_{wg} - T_{wc} = \frac{q\,t}{k}, \qquad T_{wc} - T_{\text{cool}} = \frac{q}{h_c}$$

and add the three. On the left the wall temperatures cancel in pairs, and what's left is the whole span from gas to coolant:

$$T_{aw} - T_{\text{cool}} = q\left(\frac{1}{h_g} + \frac{t}{k} + \frac{1}{h_c}\right)$$

Divide by the bracket and we have the flux:

$$q = \frac{T_{aw} - T_{\text{cool}}}{1/h_g + t/k + 1/h_c}$$
:::

:::key[Wall heat flux]
$$q = \frac{T_{aw} - T_{\text{cool}}}{\dfrac{1}{h_g} + \dfrac{t}{k} + \dfrac{1}{h_c}}$$

The temperature at each interface then follows from the drop across each layer: $T_{wg} = T_{aw} - q/h_g$ and $T_{wc} = T_{\text{cool}} + q/h_c$.
:::

If this looks like Ohm's law, it is. The temperature difference plays the voltage, the flux plays the current, and $1/h_g$, $t/k$ and $1/h_c$ are three resistances per unit area that add the way [[thermal-resistance|resistors in series]] do. And as in a series circuit, each layer's drop is the flux times its own resistance, so the layer with the biggest resistance takes the biggest share of the temperature difference. Which layer do you think that is? Make a guess before we put the numbers in.

## How hot the wall gets

:::example[A copper wall at the throat]
Take $T_{aw} = 3{,}400\,\text{K}$, coolant at $T_{\text{cool}} = 250\,\text{K}$, $h_g = 15{,}000\,\text{W/(m}^2\text{K)}$, a copper-alloy wall of thickness $t = 0.8\,\text{mm}$ with $k = 320\,\text{W/(m·K)}$, and $h_c = 100{,}000\,\text{W/(m}^2\text{K)}$. Find $q$ and the temperature of the wall on the gas side.

---

Start with the three resistances, in m²K/W:

$$\frac{1}{h_g} = 6.67\times10^{-5}, \qquad \frac{t}{k} = \frac{0.0008}{320} = 0.25\times10^{-5}, \qquad \frac{1}{h_c} = 1.00\times10^{-5}$$

They add up to $7.92\times10^{-5}$. The whole temperature difference is $3{,}400 - 250 = 3{,}150\,\text{K}$, so the flux is

$$q = \frac{3{,}150}{7.92\times10^{-5}} = 3.98\times10^{7}\,\text{W/m}^2 = 39.8\,\text{MW/m}^2$$

Now the wall temperatures, one from each end. Coming down from the gas, the wall's hot face is below $T_{aw}$ by $q/h_g$:

$$T_{wg} = 3{,}400 - \frac{3.98\times10^7}{15{,}000} \approx 3{,}400 - 2{,}650 = 750\,\text{K}$$

And coming up from the coolant, its cold face is above $T_{\text{cool}}$ by $q/h_c$:

$$T_{wc} = 250 + \frac{3.98\times10^7}{100{,}000} \approx 650\,\text{K}$$

So the copper is at 750 K on one face and 650 K on the other, a comfortable 600 K below its melting point, with gas at 3,400 K flowing past it. Look at the shares. The gas boundary layer takes 2,650 K of the 3,150, which is 84% of the drop. The copper takes 100 K, about 3%. The gas layer is by far the biggest resistance, and that's what saves the wall: it sits much nearer the coolant's temperature than the flame's.

Why copper, though? It's soft and it melts early. Try a nickel superalloy instead, which is far stronger when hot but conducts poorly, $k \approx 20\,\text{W/(m·K)}$. The wall's resistance goes up sixteenfold, to $0.0008/20 = 4\times10^{-5}$, and the total to $11.67\times10^{-5}$. The flux falls to $3{,}150/(11.67\times10^{-5}) = 2.7\times10^7\,\text{W/m}^2$, or $27\,\text{MW/m}^2$, which sounds like an improvement. But the hot face is now at $3{,}400 - 2.7\times10^7/15{,}000 = 1{,}600\,\text{K}$, and that's more than the alloy can take. With a wall this heavily loaded, conductivity matters more than strength, and combustion chambers are lined with copper.
:::

The drawing shows the temperature through the wall for the numbers of this example.

::figure[Temperature through a regeneratively cooled wall at the throat, for the example above. Most of the fall from flame to coolant happens in the thin layer of gas against the wall, before the heat ever reaches the metal.]{src="figures/engine-cooling-wall-profile.svg" alt="A section through a regeneratively cooled wall, from the hot gas through a thin copper skin into a coolant channel and the outer wall beyond it, with the temperature plotted above it. The temperature falls from 3,400 K in the gas to 750 K at the wall across the gas boundary layer, which takes 84 percent of the drop; the copper takes about 100 K, 3 percent; the coolant boundary layer takes the rest, down to 250 K in the coolant."}

::widget{name="cooling-wall-temperature"}

Two things for the designer come out of this, and you can try both with the sliders in the figure above.

The first is about the coolant. Pushing it faster raises $h_c$, by the same kind of 0.8-power law as on the gas side.

:::think
Suppose the wall in the example is too hot for your taste, so you double the coolant flow. How much cooler does its hot face get? Make a guess before you work it out.

---

Doubling the flow multiplies $h_c$ by $2^{0.8} \approx 1.74$, so the coolant's resistance falls from $1.00\times10^{-5}$ to $0.57\times10^{-5}$ and the total from $7.92\times10^{-5}$ to $7.49\times10^{-5}\,\text{m}^2\text{K/W}$. The flux goes up a little, to $3{,}150/(7.49\times10^{-5}) \approx 42\,\text{MW/m}^2$, and the hot face comes down to $3{,}400 - 4.2\times10^7/15{,}000 \approx 600\,\text{K}$.

So it lowers $T_{wg}$ by about 150 K. That helps, but it's less than you'd hope for from twice the coolant, because the coolant's boundary layer was never the main resistance. We're shrinking a term that was an eighth of the total to begin with.
:::

The second is that a thinner wall always runs cooler, and here something else pushes back. The coolant is at a higher pressure than the chamber, as it has to be, because when it leaves the channels it must still flow *into* the chamber through the injector. So the thin wall has a pressure difference across it, pushing it in toward the chamber. What's actually built is a hot-side skin roughly a millimeter thick, held up every few millimeters by ribs, and the ribs are simply the metal left standing between channels that were milled into the liner.

```problem
id: wall-temperature
level: 2
params:
  hg: {range: [8000, 25000], step: 1000}
  hc: {range: [50000, 150000], step: 10000}
  tmm: {range: [0.5, 1.5], step: 0.1}
  Taw: {range: [3000, 3500], step: 50}
  Tc: {range: [120, 400], step: 20}
derived:
  R: 1 / hg + tmm / 1000 / 320 + 1 / hc
  q: (Taw - Tc) / R
  Twg: Taw - q / hg
require: Twg < 1100
prompt: |
  A copper-alloy chamber wall ($k = 320\,\text{W/(m·K)}$) is ${{tmm}}\,\text{mm}$ thick. On the gas side, $T_{aw} = {{Taw}}\,\text{K}$ and $h_g = {{hg}}\,\text{W/(m}^2\text{K)}$. On the coolant side, $T_{\text{cool}} = {{Tc}}\,\text{K}$ and $h_c = {{hc}}\,\text{W/(m}^2\text{K)}$. What is the temperature of the wall on the gas side, in kelvin?
answer: Twg
unit: K
hints:
  - Add the three resistances $1/h_g + t/k + 1/h_c$, then find $q$.
  - The gas side of the wall is below $T_{aw}$ by $q/h_g$.
solution: |
  We need the flux first, and for that the three resistances in series. Remember to put the thickness in meters:

  $$\frac{1}{h_g} + \frac{t}{k} + \frac{1}{h_c} = \frac{1}{ {{hg}} } + \frac{ {{tmm}}\times10^{-3} }{320} + \frac{1}{ {{hc}} } = {{R:5}}\,\text{m}^2\text{K/W}$$

  The flux is the whole temperature difference, gas to coolant, divided by that total:

  $$q = \frac{ {{Taw}} - {{Tc}} }{ {{R:5}} } \approx {{q:4}}\,\text{W/m}^2$$

  The wall's hot face is below $T_{aw}$ by the drop across the gas boundary layer, $q/h_g$:

  $$T_{wg} = {{Taw}} - \frac{ {{q:4}} }{ {{hg}} } \approx {{Twg:.0f}}\,\text{K}$$
```

```problem
id: hc-required
level: 3
params:
  hg: {range: [12000, 25000], step: 1000}
  Tmax: {range: [700, 850], step: 25}
  tmm: {range: [0.6, 1.2], step: 0.1}
  Tc: {range: [150, 300], step: 25}
derived:
  q: hg * (3400 - Tmax)
  Twc: Tmax - q * tmm / 1000 / 320
  hc: q / (Twc - Tc)
  hck: hc / 1000
require: Twc - Tc > 150
prompt: |
  At the throat of a new engine, $T_{aw} = 3{,}400\,\text{K}$ and $h_g = {{hg}}\,\text{W/(m}^2\text{K)}$. The copper-alloy wall ($k = 320\,\text{W/(m·K)}$, ${{tmm}}\,\text{mm}$ thick) must not exceed ${{Tmax}}\,\text{K}$ on its gas side, and the coolant there is at ${{Tc}}\,\text{K}$. What coolant-side heat-transfer coefficient $h_c$ is needed, in $\text{kW/(m}^2\text{K)}$?
answer: hck
unit: kW/(m²·K)
hints:
  - Fixing the temperature of the wall on the gas side fixes the heat flux, through the gas boundary layer alone.
  - Step through the wall to find its temperature on the coolant side, then ask what $h_c$ will carry $q$ across the remaining temperature difference.
solution: |
  This one runs the circuit the other way. We aren't given all three resistances, but we are told the temperature at both ends of the gas boundary layer, and that alone fixes the flux:

  $$q = h_g\,(T_{aw} - T_{wg}) = {{hg}} \times (3{,}400 - {{Tmax}}) = {{q}}\,\text{W/m}^2$$

  The same flux crosses the copper, so the wall's coolant side is cooler than its gas side by $q\,t/k$:

  $$T_{wc} = {{Tmax}} - {{q}} \times \frac{ {{tmm}}\times10^{-3} }{320} \approx {{Twc}}\,\text{K}$$

  What's left of the temperature difference, from there down to the coolant, has to carry that same $q$ through the coolant boundary layer. That tells us the $h_c$ we need:

  $$h_c = \frac{q}{T_{wc} - T_{\text{cool}}} = \frac{ {{q}} }{ {{Twc}} - {{Tc}} } \approx {{hc:3}}\,\text{W/(m}^2\text{K)} = {{hck:3}}\,\text{kW/(m}^2\text{K)}$$

  Coolant-side coefficients of order $10^5\,\text{W/(m}^2\text{K)}$ take a fast, dense coolant, moving through the channels at tens of meters per second, and that costs pump pressure.
```

```problem
id: finish-the-liner
level: 1
params:
  hg: {range: [12000, 18000], step: 1000}
  hc: {range: [90000, 140000], step: 10000}
  Tm: {range: [750, 850], step: 25}
  Tc: {range: [175, 300], step: 25}
derived:
  qM: hg * (3400 - Tm) / 1e6
  dc: round(qM * 1e6 / hc)
  Twc: Tc + dc
  left: Tm - Twc
  t: 320 * left / (qM * 1e6) * 1000
require: t > 0.7 && t < 2.4
prompt: |
  This one is half done, and you finish it.

  You're drawing the copper liner of a new engine ($k = 320\,\text{W/(m·K)}$). At the throat $T_{aw} = 3{,}400\,\text{K}$, $h_g = {{hg}}\,\text{W/(m}^2\text{K)}$ and $h_c = {{hc}}\,\text{W/(m}^2\text{K)}$, with the coolant at ${{Tc}}\,\text{K}$. The hot face mustn't go above ${{Tm}}\,\text{K}$. The machinists would like the skin as thick as you can let them have it.

  **First,** at the limit we know the temperature at both ends of the gas layer, and that gives the flux:

  $$q = {{hg}} \times (3{,}400 - {{Tm}}) \approx {{qM}}\,\text{MW/m}^2$$

  **Second,** the same flux has to get into the coolant, and the layer there needs a drop of

  $$\frac{q}{h_c} = \frac{ {{qM}}\times10^6}{ {{hc}} } \approx {{dc}}\,\text{K}$$

  **Third,** see what temperature difference that leaves for the copper, and find the thickest skin you can allow, in millimeters.
answer: t
unit: mm
tolerance: 0.03
hints:
  - The copper's cold face is at the coolant's temperature plus the drop you've just been given.
solution: |
  The cold face of the copper is at ${{Tc}} + {{dc}} = {{Twc}}\,\text{K}$ and the hot face may be at ${{Tm}}$, so the metal has ${{left}}\,\text{K}$ to itself. Conduction has to push the same flux across that, $q = k\,\Delta T/t$, so

  $$t = \frac{k\,\Delta T}{q} = \frac{320 \times {{left}} }{ {{qM}}\times10^6}\,\text{m} \approx {{t:3}}\,\text{mm}$$

  Notice where the freedom came from. The gas layer and the coolant's layer took their drops first, and the wall got what was left over. I'd draw it thinner than this, since $h_g$ is only known to 20 or 30%.
```

```problem
id: raise-the-pressure
level: 3
params:
  hg: {range: [9000, 14000], step: 1000}
  hc: {range: [90000, 130000], step: 10000}
  n: {choice: [1.5, 1.75, 2, 2.25, 2.5]}
  Tc: {range: [200, 300], step: 25}
derived:
  p2: 100 * n
  h2: round(hg * n^0.9, -2)
  Rm: round((1 / h2 + 0.0008 / 320 + 1 / hc) * 1e5, 3)
  qM: round((3400 - Tc) / Rm / 10, 2)
  Tw: 3400 - qM * 1e6 / h2
  over: Tw - 800
require: abs(over) > 20 && over < 260
prompt: |
  A team wants to run its engine at a higher chamber pressure, so that a bigger nozzle fits under the stage. The propellants, the total flow and the shape stay as they are, and everything shrinks to suit. Say the new pressure is $n$ times the old one.
steps:
  - ask: |
      By what factor does $h_g$ at the throat change? Use $h_g \propto G^{0.8}/D^{0.2}$.
    lhs: \frac{h_{g,2}}{h_{g,1}}
    answer: n^0.9
    vars: {n: [1.2, 4]}
    catch:
      - {answer: n^0.8, say: "That's right for an engine that keeps its size. With the same flow at a higher pressure, what happens to the throat?"}
      - {answer: n^0.7, say: "The throat gets narrower, and the diameter is underneath. Does that raise h or lower it?"}
    hints:
      - The flow is $p_cA_t/c^*$. If it stays put while the pressure goes up, what does the throat area do?
    solution: |
      The mass flux at the throat is $p_c/c^*$, so $G$ goes up by $n$. The flow $p_cA_t/c^*$ is unchanged, so the throat area goes down by $n$ and its diameter by $\sqrt n$. Then

      $$\frac{h_{g,2}}{h_{g,1}} = \frac{n^{0.8}}{(n^{-1/2})^{0.2}} = n^{0.8}\,n^{0.1} = n^{0.9}$$
  - ask: |
      And the total heat load $\dot Q$ on the wall? Suppose for this that the wall is held at the same temperature as before.
    lhs: \frac{\dot Q_2}{\dot Q_1}
    answer: n^(-0.1)
    vars: {n: [1.2, 4]}
    catch:
      - {answer: n^0.9, say: "That's the heat into each square meter. How many square meters are there now?"}
      - {answer: n^0.4, say: "Both the length and the width of the engine have shrunk."}
    solution: |
      Each square meter takes $n^{0.9}$ times as much. But every length has shrunk by $\sqrt n$, so the area of the wall has shrunk by $n$:

      $$\frac{\dot Q_2}{\dot Q_1} = n^{0.9} \times n^{-1} = n^{-0.1}$$

      The heat load hardly changes, and it even drops a little. The fuel will come out of the jacket no hotter than before. If there's trouble, it's at the throat and not in the energy balance.
  - ask: |
      Now the throat. At $100\,\text{bar}$ it had $h_g = {{hg}}\,\text{W/(m}^2\text{K)}$, with $T_{aw} = 3{,}400\,\text{K}$, a $0.8\,\text{mm}$ copper skin ($k = 320\,\text{W/(m·K)}$), $h_c = {{hc}}\,\text{W/(m}^2\text{K)}$ and coolant at ${{Tc}}\,\text{K}$. The new pressure is ${{p2}}\,\text{bar}$, and only $h_g$ changes. By how many kelvin is the hot face over a limit of $800\,\text{K}$? Make it negative if it's under.
    answer: over
    unit: K
    abs: 12
    solution: |
      With $n = {{n}}$ the coefficient rises to ${{hg}} \times {{n}}^{0.9} \approx {{h2}}\,\text{W/(m}^2\text{K)}$. The three resistances are now

      $$\frac{1}{ {{h2}} } + \frac{0.0008}{320} + \frac{1}{ {{hc}} } \approx {{Rm}}\times10^{-5}\,\text{m}^2\text{K/W}$$

      so the flux is $(3{,}400 - {{Tc}})/({{Rm}}\times10^{-5}) \approx {{qM}}\,\text{MW/m}^2$, and the hot face is at

      $$T_{wg} = 3{,}400 - \frac{ {{qM}}\times10^6}{ {{h2}} } \approx {{Tw:.0f}}\,\text{K}$$

      That's ${{over:.0f}}\,\text{K}$ from the limit, counted upward. If it's over, the levers are a thinner skin, a faster coolant (which the pumps pay for) and a film of fuel along the wall. If it's under, the team can have its pressure as far as the wall is concerned, though with $h_g$ known to 20 or 30% I'd want to see a test first.
```

```problem
id: coked-channels
level: 3
params:
  hg: {range: [8000, 11000], step: 1000}
  hc: {range: [70000, 100000], step: 10000}
  Tc: {range: [320, 400], step: 20}
  up: {range: [80, 200], step: 10}
derived:
  R0: round((1 / hg + 0.001 / 320 + 1 / hc) * 1e5, 3)
  T0: round(3400 - (3400 - Tc) / (R0 / 1e5) / hg, -1)
  T1: T0 + up
  q1: round(hg * (3400 - T1) / 1e6, 2)
  R1: round((3400 - Tc) / q1 / 10, 3)
  dR: round(R1 - R0, 3)
  s: dR * 10
  fall: 100 * (1 - R0 / R1)
require: T1 < 940
prompt: |
  A kerosene engine has come back from its tenth flight, and it's being run on the stand at the same pressure and flows as when it was new. Two readings have moved. The kerosene leaves the cooling jacket a little cooler than it used to. And the hot face of the liner at the throat, which was at ${{T0}}\,\text{K}$, is at ${{T1}}\,\text{K}$.

  When the engine was new, the throat had $T_{aw} = 3{,}400\,\text{K}$, $h_g = {{hg}}\,\text{W/(m}^2\text{K)}$, a $1.0\,\text{mm}$ copper skin ($k = 320\,\text{W/(m·K)}$) and $h_c = {{hc}}\,\text{W/(m}^2\text{K)}$, with the kerosene at ${{Tc}}\,\text{K}$ there. Work out what has happened, and how thick it is, in micrometers. (Take $1\,\text{W/(m·K)}$ as the conductivity of carbon, whether it's soot from the flame or coke from the kerosene.)
answer: s
unit: µm
tolerance: 0.07
hints:
  - The wall is hotter, and yet less heat is getting through to the kerosene. On which side of the hot face has something been added?
  - The gas side hasn't changed, so the new temperature of the hot face gives you the new flux. What total resistance does that flux need?
solution: |
  A hotter wall has two kinds of cause. If the gas side had got worse, by losing the film along the wall, for example, more heat would be coming through and the kerosene would leave hotter. It leaves cooler. So less heat is getting through. Soot on the gas side would do that too, but it would shield the copper and leave it cooler. A hotter wall and less heat together mean that something behind the hot face is holding the heat back. In a kerosene engine that's carbon on the walls of the channels: the fuel has been coking.

  The gas side is as it was, so the hot face tells us the flux:

  $$q = {{hg}} \times (3{,}400 - {{T1}}) \approx {{q1}}\,\text{MW/m}^2$$

  From gas to kerosene the resistance is now $(3{,}400 - {{Tc}})/({{q1}}\times10^6) \approx {{R1}}\times10^{-5}\,\text{m}^2\text{K/W}$. When the engine was new it was $1/h_g + t/k + 1/h_c \approx {{R0}}\times10^{-5}$. The difference, ${{dR}}\times10^{-5}$, is the carbon's $s/k$, so

  $$s = 1 \times {{dR}}\times10^{-5}\,\text{m} \approx {{s:2}}\,\mu\text{m}$$

  That's some thousandths of a millimeter of carbon, and the copper is ${{up}}\,\text{K}$ hotter. I'd clean the channels before the next flight, and then ask why the kerosene got hot enough to coke.
```

## Sizing the coolant flow

So far the coolant has just been a cold thing at 250 K on the far side of the wall. But it's taking in tens of megawatts, and it has to warm up as it goes. By how much?

First, what the coolant is. In [[regenerative-cooling]] it's one of the propellants, almost always the fuel, sent through channels in the wall of the chamber and nozzle on its way to the injector. I like this arrangement, because the heat isn't thrown away. Whatever the wall takes out of the gas, the fuel carries straight back into the chamber, and that's why it's called regenerative.

The energy balance is the one you'd write for a kettle. Add up the flux over all of the cooled wall and call the total heat load $\dot Q$, in watts. Each second, $\dot m_c$ kilograms of coolant pass through and share those joules among them, and it takes $c_p$ joules to warm one kilogram by one kelvin. So the coolant comes out warmer than it went in by

$$\Delta T_{\text{cool}} = \frac{\dot Q}{\dot m_c\,c_p}$$

Let's try it on a methane/oxygen engine burning $300\,\text{kg/s}$ at O/F 3.6. For every 3.6 kg of oxygen there's 1 kg of methane, so the methane is $300/4.6 = 65\,\text{kg/s}$, and that's all the coolant we have. Say the total heat load is about $20\,\text{MW}$, a plausible figure for an engine of this size, and take $c_p \approx 3.5\,\text{kJ/(kg·K)}$ for the methane. Then

$$\Delta T_{\text{cool}} = \frac{20\times10^6}{65 \times 3{,}500} \approx 90\,\text{K}$$

That's a modest rise, and the fuel can afford it.

It's also worth seeing how small 20 MW is next to what the engine is doing. The kinetic power of the jet is $\tfrac12\dot m v_e^2$, and with $300\,\text{kg/s}$ leaving at about $3.3\,\text{km/s}$ that's roughly $1.6\,\text{GW}$. The heat going into the wall is about 1% of it. So even if that heat weren't returned to the chamber, the engine's performance would barely notice.

:::rule[What makes a good coolant]
- **A high $c_p$.** Hydrogen, at about $14\,\text{kJ/(kg·K)}$, is an excellent coolant, which is why hydrogen engines such as the RS-25 and RL10 are easier to cool and why the [expander cycle](lesson:engine-cycles) works.
- **A large flow.** The fuel flow is $\dot m/(1+r)$, where $r$ is the mixture ratio O/F, so a high mixture ratio leaves less coolant.
- **Chemical stability when hot.** Kerosene [[coking|cokes]] in the channels, which limits the wall temperature on the coolant side to a few hundred °C. Methane behaves far better.
- Oxygen is rarely used as a coolant, because a crack that lets it leak through the wall into the hot gas can set the wall burning.
:::

```problem
id: coolant-rise
level: 1
params:
  Q: {range: [5, 60], step: 5}
  mc: {range: [20, 150], step: 5}
  cp: {choice: [2.1, 3.5, 14]}
derived:
  dT: Q * 1e6 / (mc * cp * 1000)
require: dT < 300
prompt: |
  A cooling jacket absorbs ${{Q}}\,\text{MW}$. The coolant flows at ${{mc}}\,\text{kg/s}$ and has $c_p = {{cp}}\,\text{kJ/(kg·K)}$. By how much does its temperature rise?
answer: dT
unit: K
solution: |
  Every second the coolant takes in ${{Q}}\,\text{MW}$ worth of joules and shares them among ${{mc}}\,\text{kg}$. Put the heat in watts and $c_p$ in J/(kg·K), so the units come out in kelvin:

  $$\Delta T = \frac{\dot Q}{\dot m c_p} = \frac{ {{Q}}\times10^6}{ {{mc}} \times {{cp}}\times10^3} = {{dT:3}}\,\text{K}$$
```

```problem
id: fuel-as-coolant
level: 2
cases:
  - {prop: kerosene/oxygen, fuel: RP-1, r: 2.36, cp: 2.1}
  - {prop: methane/oxygen, fuel: methane, r: 3.6, cp: 3.5}
  - {prop: hydrogen/oxygen, fuel: hydrogen, r: 6.0, cp: 14}
params:
  mdot: {range: [100, 600], step: 25}
  Qf: {range: [0.04, 0.1], step: 0.01}
derived:
  mf: mdot / (1 + r)
  Q: Qf * mdot
  dT: Q * 1e6 / (mf * cp * 1000)
prompt: |
  A {{prop}} engine burns ${{mdot}}\,\text{kg/s}$ at O/F ${{r}}$ and cools its chamber with all of its {{fuel}} ($c_p \approx {{cp}}\,\text{kJ/(kg·K)}$). The heat load is ${{Q}}\,\text{MW}$. By how much does the {{fuel}} warm on its way through the cooling jacket?
answer: dT
unit: K
hints:
  - The fuel flow is $\dot m/(1+r)$.
solution: |
  Only the fuel goes through the jacket, so first find how much of the ${{mdot}}\,\text{kg/s}$ is fuel. For each kilogram of fuel there are ${{r}}$ of oxygen, so the fuel is one part in $1 + {{r}}$:

  $$\dot m_f = \frac{ {{mdot}} }{1 + {{r}} } = {{mf}}\,\text{kg/s}$$

  That flow has to soak up the whole heat load:

  $$\Delta T = \frac{\dot Q}{\dot m_f c_p} = \frac{ {{Q}}\times10^6}{ {{mf}} \times {{cp}}\times10^3} \approx {{dT:3}}\,\text{K}$$

  It's worth running the three propellants against each other. Hydrogen's flow is small, but its very large heat capacity more than makes up for that. Kerosene has plenty of flow, and that's offset by its low $c_p$ and by the limit coking puts on how hot it may get.
```

```problem
id: coking-margin
level: 3
params:
  mdot: {range: [200, 320], step: 20}
  Aw: {range: [1.8, 2.8], step: 0.2}
  qa: {range: [8, 12], step: 1}
  ql: {range: [12, 18], step: 1}
  hc: {range: [50000, 80000], step: 5000}
derived:
  mf: round(mdot / 3.36, 1)
  Q: qa * Aw
  dT: round(Q * 1e6 / (mf * 2100))
  Tout: 290 + dT
  dw: round(ql * 1e6 / hc)
  Twc: Tout + dw
  marg: 680 - Twc
require: abs(marg) > 14 && abs(marg) < 200
prompt: |
  A kerosene engine burns ${{mdot}}\,\text{kg/s}$ of propellant at O/F 2.36, and all of its fuel goes through the cooling jacket first, starting at $290\,\text{K}$ with $c_p = 2.1\,\text{kJ/(kg·K)}$. The jacket covers ${{Aw}}\,\text{m}^2$ of wall and takes in ${{qa}}\,\text{MW/m}^2$ on average.

  The fuel leaves the jacket at the injector end of the chamber. The flux there is ${{ql}}\,\text{MW/m}^2$ and $h_c = {{hc}}\,\text{W/(m}^2\text{K)}$. The chemists say the kerosene will leave carbon on any metal hotter than $680\,\text{K}$. How many kelvin of margin does the metal have at that end of the jacket? Make it negative if there's none.
answer: marg
unit: K
abs: 6
hints:
  - What touches the metal is the hottest kerosene there is, so first find how hot that is.
  - Of each 3.36 kg burned, only 1 kg is fuel. That split comes from [combustion](lesson:combustion).
solution: |
  The metal is hotter than the kerosene flowing past it, and the kerosene is hotter than when it came in. So there are two rises to add up.

  The fuel is one part in $1 + 2.36$ of the flow, ${{mdot}}/3.36 \approx {{mf}}\,\text{kg/s}$, and it takes in ${{qa}} \times {{Aw}} = {{Q}}\,\text{MW}$:

  $$\Delta T_{\text{cool}} = \frac{ {{Q}}\times10^6}{ {{mf}} \times 2{,}100} \approx {{dT}}\,\text{K}$$

  so it reaches the end of the jacket at $290 + {{dT}} = {{Tout}}\,\text{K}$. The boundary layer there needs $q/h_c = {{ql}}\times10^6/{{hc}} \approx {{dw}}\,\text{K}$ to push the flux into it, so the metal is at ${{Tout}} + {{dw}} = {{Twc}}\,\text{K}$. The margin is $680 - {{Twc}} = {{marg}}\,\text{K}$.

  The kerosene itself is still well under 680 K. If you'd checked only the energy balance you'd have thought there was plenty in hand. If the margin is gone, narrower channels at this end would speed the fuel up and raise $h_c$, and the pump would have to find the pressure for it.
```

## Where liquid cooling stops

Regenerative cooling is expensive. It needs a double wall with a great many channels in it, manifolds to feed them, and extra pump pressure to drive the fuel through. Where the flux is lower, or where the engine only has to work once, there are cheaper ways, and many engines use several of them along their length.

::figure[Cooling along one engine. Fuel flows through the double wall of the chamber, throat and upper nozzle; a film of fuel protects the wall up to the throat; far down the nozzle the flux is low enough for a single thin wall to radiate the heat away.]{src="figures/engine-cooling-methods.svg" alt="A rocket engine in outline, with the cooling method used along it. The chamber, throat and first part of the nozzle have a double wall through which fuel flows, regenerative cooling. A dotted layer of fuel runs along the inside of the wall from the injector to the throat, film cooling. Beyond, a thin single-walled nozzle extension radiates its heat away, radiative cooling."}

The first is to keep the hottest gas off the wall in the first place. In [[film-cooling|film cooling]] a little fuel is injected along the wall, through extra orifices around the edge of the injector (the [injection lesson](lesson:injection-ignition) has the arithmetic of what that does to the mixture). It forms a cooler, fuel-rich layer against the metal, and the hot gas in the core has to heat that layer before it can get at the wall. It's simple and it works. The price is that the film fuel burns poorly, so it costs some $I_{sp}$, typically a percent or two. Most regeneratively cooled engines use a little film cooling as well, to help the throat. The F-1 went further and ducted the exhaust of its gas generator, which is cool by the standards of the main flame, along the inside of its nozzle extension as a protective film.

```problem
id: film-to-the-rescue
level: 3
params:
  hg: {range: [12000, 17000], step: 1000}
  hc: {range: [90000, 130000], step: 10000}
  tmm: {range: [0.6, 1.4], step: 0.2}
  Th: {range: [750, 850], step: 25}
  Tk: {range: [640, 700], step: 20}
derived:
  Rk: round((tmm / 1000 / 320 + 1 / hc) * 1e5, 3)
  q1: round((Th - 350) / Rk / 10, 2)
  q2: round((Tk - 350) * hc / 1e6, 2)
  q: min(q1, q2)
  Rg: 1e5 / hg
  Tmax: 350 + round(q * 1e6 * (Rg + Rk) / 1e5)
  drop: 3400 - Tmax
require: abs(q1 / q2 - 1) > 0.05 && drop > 120 && drop < 900
prompt: |
  The wall of a kerosene engine is too hot at the throat, and it's too late to change the liner. It's copper, ${{tmm}}\,\text{mm}$ thick ($k = 320\,\text{W/(m·K)}$), with $h_g = {{hg}}$ and $h_c = {{hc}}\,\text{W/(m}^2\text{K)}$, and the kerosene there is at $350\,\text{K}$. The copper loses its strength if the hot face goes above ${{Th}}\,\text{K}$. The kerosene leaves carbon if the cold face goes above ${{Tk}}\,\text{K}$.

  What you can still change is the ring of holes that lays a film of fuel along the wall. The film puts cooler gas next to the metal, so it lowers $T_{aw}$, which is $3{,}400\,\text{K}$ without it. By how many kelvin does it have to come down? Assume $h_g$ stays the same.
answer: drop
unit: K
abs: 25
tolerance: 0.03
hints:
  - Each limit is a limit on the flux. Which one allows less?
  - Once you have the flux the wall can take, add up the drops from the kerosene to the gas.
solution: |
  Both limits are temperatures behind the gas layer, and both rise with the flux, so each one sets a largest flux. The cold face may be ${{Tk}} - 350$ kelvin above the kerosene:

  $$q \le h_c\,({{Tk}} - 350) \approx {{q2}}\,\text{MW/m}^2$$

  From the hot face to the kerosene there are two resistances, $t/k + 1/h_c \approx {{Rk}}\times10^{-5}\,\text{m}^2\text{K/W}$, so

  $$q \le \frac{ {{Th}} - 350}{ {{Rk}}\times10^{-5}} \approx {{q1}}\,\text{MW/m}^2$$

  We have to respect both, so the flux may be ${{q}}\,\text{MW/m}^2$. Now go up from the kerosene through all three layers to find the hottest gas that sends no more than that:

  $$T_{aw} = 350 + q\left(\frac{1}{h_g} + \frac{t}{k} + \frac{1}{h_c}\right) \approx {{Tmax}}\,\text{K}$$

  The film has to take off $3{,}400 - {{Tmax}} = {{drop}}\,\text{K}$. When it's the cold face that decides, a thinner skin wouldn't have saved you. Making it thinner lets more heat through, and the kerosene side gets hotter.
```

The second is to let the wall be consumed, slowly and on purpose. In [[ablative-cooling|ablative cooling]] the chamber or nozzle is lined with a composite soaked in resin. Under the heat the resin chars and decomposes and the surface slowly erodes, and all of that absorbs heat, while the gas it gives off flows out into the boundary layer and cools it. There's no coolant and no plumbing at all. But the wall is changing shape as it wears away, the throat included, so ablative liners suit hardware that's used once or doesn't have to last long. You'll find them in the nozzles of solid motors, in the nozzle of the RS-68, and in early versions of Merlin.

The third is to do nothing and let the wall get hot. A hot surface radiates, and in [the heat transfer lesson](lesson:heat-transfer-modes) the flux it sends out was $q = \varepsilon\sigma T^4$, with $\varepsilon$ the emissivity of the surface. In [[radiative-cooling|radiative cooling]] the wall simply heats up until it's radiating away everything it receives. The question is how hot that is, and whether any metal can stand it.

:::think
Take $\varepsilon = 0.8$ and $\sigma = 5.67\times10^{-8}\,\text{W/(m}^2\text{K}^4)$. At what wall temperature would a wall radiate away (a) a throat flux of $40\,\text{MW/m}^2$, and (b) a flux of $0.3\,\text{MW/m}^2$?

---

The wall settles where what it radiates equals what it receives. Set $\varepsilon\sigma T^4 = q$ and solve for the temperature, $T = (q/\varepsilon\sigma)^{1/4}$. The product $\varepsilon\sigma$ is $0.8 \times 5.67\times10^{-8} = 4.54\times10^{-8}$.

(a) $\big(4\times10^7/(4.54\times10^{-8})\big)^{1/4} \approx 5{,}400\,\text{K}$. That's hotter than the flame, and it's roughly the temperature of the surface of the Sun, which is where we started. No wall can do it.

(b) $\big(3\times10^5/(4.54\times10^{-8})\big)^{1/4} \approx 1{,}600\,\text{K}$. That's hot, but a niobium wall can survive it.

So radiative cooling needs fluxes about two orders of magnitude below those at the throat.
:::

A refractory metal such as a niobium alloy can glow at around 1,500 to 1,600 K and keep its shape, and we've just seen that's enough only for modest fluxes. So radiative cooling is used far down large nozzles, where the gas has expanded and the flux is small, and on small thrusters that run at low pressure. The big nozzle extension of the Merlin Vacuum engine is a radiatively cooled niobium alloy, and in flight you can watch it glow orange.

```problem
id: radiative-wall
level: 2
params:
  q: {range: [0.1, 1.0], step: 0.05}
  eps: {choice: [0.7, 0.8, 0.85, 0.9]}
derived:
  T: (q * 1e6 / (eps * sigma_sb)) ^ 0.25
prompt: |
  A radiatively cooled nozzle extension with emissivity ${{eps}}$ receives ${{q}}\,\text{MW/m}^2$ from the exhaust. Ignoring any radiation reaching it from its surroundings, what is its equilibrium temperature, in kelvin?
answer: T
unit: K
solution: |
  The wall heats up until it radiates as much as it takes in, so at equilibrium $\varepsilon\sigma T^4 = q$. Divide by $\varepsilon\sigma$ and take the fourth root, with the flux in W/m²:

  $$T = \left(\frac{ {{q}}\times10^6}{ {{eps}} \times 5.67\times10^{-8} }\right)^{1/4} \approx {{T:4}}\,\text{K}$$

  A niobium alloy can be used up to around 1,500 to 1,600 K (with a protective coating). Above that, it takes liquid cooling or a different material.
```

```problem
id: where-the-skirt-starts
level: 3
params:
  hgt: {range: [3000, 7000], step: 250}
  Tm: {choice: [1450, 1500, 1550, 1600]}
  em: {choice: [0.8, 0.85, 0.9]}
  Taw: {choice: [2900, 3000, 3100]}
derived:
  qr: round(em * 5.67e-8 * Tm^4 / 1e6, 4)
  h: round(qr * 1e6 / (Taw - Tm), 1)
  x: hgt / h
  E: x^(1 / 0.9)
prompt: |
  An upper-stage engine runs at a low chamber pressure, and at its throat $h_g = {{hgt}}\,\text{W/(m}^2\text{K)}$. The chamber and the first part of the nozzle are cooled with fuel. From some point on, the nozzle can be a single skin of niobium alloy that gets rid of its heat by glowing.

  The alloy may run at ${{Tm}}\,\text{K}$, its outside has an emissivity of ${{em}}$, and $T_{aw}$ is about ${{Taw}}\,\text{K}$ all the way down the nozzle. The inside faces hot gas and more hot nozzle, so count only what the outside radiates. $h_g$ falls along the nozzle as the $-0.9$ power of the area ratio. What's the smallest area ratio at which the skirt can start?
answer: E
tolerance: 0.04
hints:
  - At the joint the skirt is as hot as it's allowed to be. How much can it radiate then?
  - What $h_g$ would bring in exactly that much?
solution: |
  The skirt can start where the gas brings in no more heat than the metal can radiate at its limit. At ${{Tm}}\,\text{K}$ the outside gets rid of

  $$\varepsilon\sigma T^4 = {{em}} \times 5.67\times10^{-8} \times {{Tm}}^4 \approx {{qr}}\times10^6\,\text{W/m}^2$$

  The gas brings in $h_g(T_{aw} - T_w)$, so the two match when

  $$h_g = \frac{ {{qr}}\times10^6}{ {{Taw}} - {{Tm}} } \approx {{h}}\,\text{W/(m}^2\text{K)}$$

  That's a small fraction of the throat's ${{hgt}}$. It falls as the area ratio to the power $-0.9$, so the area ratio is

  $$\left(\frac{ {{hgt}} }{ {{h}} }\right)^{1/0.9} \approx {{E:3}}$$

  The temperature limit is in there to the fourth power, so a better alloy moves the joint a long way toward the throat. A real designer would also put a film along the joint, because the $-0.9$ rule is rough and the skirt is at its limit just there.
```

```problem
id: pick-cooling
type: self
level: 2
prompt: |
  Choose a cooling method for each of the following, and justify each choice in a sentence: (a) the throat of a reusable booster engine at 300 bar; (b) the far end of a large vacuum nozzle extension, at an area ratio over 100; (c) the nozzle of a single-use solid rocket motor.
rubric:
  - (a) Regenerative cooling (with some film cooling); a throat flux of tens of MW/m² rules out radiation, and reuse rules out ablation
  - (b) Radiative cooling with a refractory metal; the flux there is low enough, and it saves coolant plumbing and mass
  - (c) Ablative cooling; a solid motor has no liquid coolant, and the nozzle need survive only one burn
solution: |
  (a) Regenerative cooling, usually helped by a little film cooling. The throat takes tens of MW/m², which no radiating wall can get rid of, and an ablative liner would erode, so it couldn't be flown again.

  (b) Radiative cooling. Far down a large nozzle the gas has expanded and cooled, the flux is a small fraction of a MW/m², and a thin glowing niobium skirt is far lighter than a plumbed regenerative section.

  (c) Ablative cooling. A solid motor has no liquid to cool with, and its liner only has to last one burn.
```

:::recap
- The heat flux is $q = h_g(T_{aw} - T_{wg})$, with $h_g \propto G^{0.8}$. The mass flux $G = \dot m/A$ peaks at the throat, where $G_t = p_c/c^*$, so the throat flux scales roughly as $p_c^{0.8}$ and reaches tens of MW/m².
- The wall is three resistances in series: $q = (T_{aw} - T_{\text{cool}})/(1/h_g + t/k + 1/h_c)$. The gas boundary layer dominates, so a thin copper wall runs far closer to the temperature of the coolant than to that of the flame.
- A regenerative coolant warms by $\Delta T = \dot Q/(\dot m_c c_p)$. The heat returns to the chamber, so the cost is pump pressure rather than performance.
- Film cooling costs a little $I_{sp}$; ablative liners suit hardware used once; radiative cooling ($q = \varepsilon\sigma T^4$) works only where the flux is a few hundred kW/m² or less.
:::
