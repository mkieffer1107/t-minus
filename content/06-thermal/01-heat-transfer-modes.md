---
id: heat-transfer-modes
title: Conduction, Convection and Radiation
summary: The three ways heat moves, the law that governs each, and how to tell which one carries most of the heat in a given situation.
minutes: 34
prereqs:
  - thermo-gases
objectives:
  - Apply Fourier's law to steady conduction through a wall
  - Apply Newton's law of cooling with a heat-transfer coefficient
  - Apply the Stefan–Boltzmann law for radiated power
  - Decide which mode dominates in a given situation
terms:
  - conduction
  - convection
  - thermal-radiation
  - thermal-conductivity
  - heat-transfer-coefficient
  - stefan-boltzmann-law
  - heat-rate
notes: "Orders of magnitude table: k for copper, steel and foam; h for free air, forced air, boiling and a rocket
  chamber; radiation as T⁴. In vacuum only radiation (and conduction through structure) remain. Widget: slab with
  temperature sliders showing the three heat rates side by side."
---

At the throat of a rocket engine the hot gas pours heat into the wall at tens of megawatts per square meter, which is roughly the flux leaving the surface of the Sun's photosphere. The wall is a copper alloy that melts at about 1,350 K. A few hundred meters away a tank of liquid oxygen at 90 K stands in warm air and grows a coat of frost.

In both places the thing we need to know is how fast heat gets from one place to another. The thermodynamics we did in [the lesson on heat and gases](lesson:thermo-gases) can't tell us. It says that heat flows from hot to cold and how much energy is involved, but nothing about the rate, and the rate is what decides whether that copper wall survives. Rates are the business of heat transfer. Heat has three different ways of moving, and each one has its own law.

## Conduction through a solid

Put one end of a metal spoon in hot tea and after a minute the handle is warm. Nothing has flowed along the spoon. The atoms at the hot end vibrate harder and jostle their neighbors, those jostle theirs, and the agitation works its way up the handle while the metal stays where it is. (In a metal most of the carrying is done by the free electrons, which is why good conductors of electricity are good conductors of heat, but it's the same handing-on from one neighbor to the next.) That's [[conduction]].

Let's find the law for the simplest case we can think of, a flat wall with one face held at $T_1$ and the other at a lower $T_2$, after things have settled down so that nothing is changing anymore. How many watts cross it?

It depends on the temperature difference $\Delta T = T_1 - T_2$, and experiment says the dependence is a plain proportion: twice the difference, twice the heat. It depends on the area of the face, $A$, and here we don't need an experiment, because a wall of twice the area is just two walls side by side, each carrying what one wall carries. So the rate is proportional to $A$.

The thickness takes a little more thought. Stack two identical slabs, each of thickness $L$, between the same two temperatures, as in the figure. In the steady state every watt that enters the first slab has to leave through the second, because heat can't pile up at the joint between them. Two identical slabs carrying the same heat must have the same temperature drop across each, so each gets $\Delta T/2$. But then each one is a single slab of thickness $L$ working across half the difference, and by the proportion we just agreed on it carries half the heat. So doubling the thickness halves the rate, and the rate goes as $1/L$.

::figure[A slab twice as thick is two slabs in series. The same heat has to cross both, so each takes half the temperature drop, and the heat rate is half that of a single slab.]{src="figures/heat-transfer-modes-slab.svg" alt="Left: a single slab of thickness L with its faces at T1 and T2; the temperature falls in a straight line through it and heat flows from the hot face to the cold one. Right: two identical slabs stacked, total thickness 2L, between the same two temperatures. The same heat crosses both, so each takes half the drop and the interface sits halfway between T1 and T2."}

That's the geometry and the temperatures used up. Whatever is left can only depend on what the wall is made of, and we give it a letter, $k$. For steady flow through a flat wall, then,

$$\dot Q = k A \,\frac{\Delta T}{L}$$

and this is Fourier's law. The [[heat-rate]] $\dot Q$ is energy per second, so it's in watts. (Many books write $q$ for it. In this one $\dot Q$ is always the total rate in W, and $q = \dot Q/A$ is the [[heat-flux]], the rate through each square meter, in W/m².) The number $k$ is the material's [[thermal-conductivity]], and you can read its units off the equation: watts, divided by square meters, times meters, divided by kelvin, which is $\text{W/(m·K)}$.

:::think
The law contains $\Delta T$ and $L$ only in the combination $\Delta T/L$. What is that quantity, and why is it the natural one?

---
$\Delta T/L$ is the temperature gradient, how many kelvin the temperature falls for each meter you go into the wall. Heat runs down that slope, and faster where the slope is steeper, in just the way current runs down a slope of voltage. The next lesson turns that comparison into an exact analogy.
:::

So how different can two materials be? Very:

| Material | $k$ (W/(m·K)) | Role |
|:--|:--:|:--|
| Copper | ≈ 400 | engine liners, heat spreaders |
| Aluminum alloy | ≈ 120–200 | tanks, structure |
| Stainless steel | ≈ 15 | tanks, feed lines |
| Glass-ceramic / silica tile | ≈ 0.05–1 | heat shields |
| Rigid foam insulation | ≈ 0.03 | tank insulation on the ground |
| Still air | ≈ 0.026 | the reason foam works: it is mostly trapped air |

Copper conducts something like 10,000 times better than foam, and that's why the choice of material matters so much in thermal design. Look at the last two rows, though. Foam is no better than still air, because foam is mostly air. The plastic itself is nothing special, and its job is to hold the air still. Air left free would circulate and carry heat across with it, but air locked into millions of tiny cells can't go anywhere, so the only way left for heat to cross is conduction, and air is a poor conductor.

```problem
id: conduction-wall
level: 1
quick: true
cases:
  - {mat: "copper", k: 400}
  - {mat: "aluminum alloy", k: 170}
  - {mat: "stainless steel", k: 15}
  - {mat: "foam", k: 0.03}
params:
  A: {range: [0.05, 1], step: 0.05}
  dT: {range: [20, 200], step: 10}
  Lmm: {range: [5, 50], step: 5}
derived:
  L: Lmm / 1000
  Q: k * A * dT / L
prompts:
  - |
    A flat {{mat}} wall ($k = {{k}}\,\text{W/(m·K)}$) is ${{Lmm}}\,\text{mm}$ thick and has an area of ${{A}}\,\text{m}^2$. One face is ${{dT}}\,\text{K}$ hotter than the other. What steady heat rate flows through it?
  - |
    How many watts conduct through ${{A}}\,\text{m}^2$ of {{mat}} ($k = {{k}}\,\text{W/(m·K)}$), ${{Lmm}}\,\text{mm}$ thick, when its two faces differ by ${{dT}}\,\text{K}$?
answer: Q
unit: W
hint: The thickness is given in millimeters, and Fourier's law wants it in meters.
solution: |
  This is Fourier's law as it stands. The only thing to watch is the thickness, which has to go in as meters: $L = {{Lmm}}\,\text{mm} = {{L}}\,\text{m}$. Then

  $$\begin{aligned} \dot Q &= kA\frac{\Delta T}{L} \\[3pt] &= {{k}} \times {{A}} \times \frac{ {{dT}} }{ {{L}} } = {{Q}}\,\text{W} \end{aligned}$$
```

## Convection into a moving fluid

Hold your hand above a hot plate and you feel the heat without touching anything. The air next to the plate warms up, expands and rises, and cooler air slides in to take its place and be warmed in turn. Blow a fan across the plate and it cools faster still. This is [[convection]]. It starts as conduction into a fluid, and what makes it so much more effective is that the fluid moves: it carries the warmed portion away and keeps bringing fresh, cool fluid up to the surface.

I'll say right away that the detailed physics here is hard, much harder than conduction, because we'd have to solve for the flow and the temperature together. But we can see what form the law has to take from one fact about fluids. The fluid actually touching a wall is at rest, stuck to it. So right at the surface nothing is being carried anywhere, and heat can only get across that innermost layer by conduction. A little way out, the fluid is moving and sweeps the warmed fluid away, and from there on the temperature is nearly the same everywhere. All of the temperature change is squeezed into a thin film against the wall, of some thickness $\delta$.

::figure[Next to the wall the fluid is nearly at rest, and heat crosses a thin film of thickness δ by conduction. Beyond the film the flow carries the warmed fluid away, and the temperature is nearly that of the free stream.]{src="figures/heat-transfer-modes-film.svg" alt="Fluid flowing over a hot wall. The fluid speed rises from zero at the wall to the free-stream speed, and the temperature falls from the wall temperature Ts to the fluid temperature T-infinity across a thin film of thickness delta next to the wall. Inside that film heat crosses by conduction."}

Now we can use what we already have. Treat the film as a slab of fluid of thickness $\delta$ and conductivity $k_f$, with the surface temperature $T_s$ on one side and the temperature of the fluid far away, $T_\infty$, on the other. Fourier's law, $\dot Q = kA\,\Delta T/L$, gives the flux through such a slab as about

$$q \approx \frac{k_f}{\delta}\,(T_s - T_\infty)$$

We don't know $\delta$. It depends on what the fluid is, how fast it's moving and the shape of the thing it's flowing over. So we do the honest thing and sweep all of that ignorance into one coefficient, $h$ in place of $k_f/\delta$, and multiply by the area to get the total rate. That's Newton's law of cooling:

$$\dot Q = h A\,(T_s - T_\infty)$$

The coefficient $h$ is the [[heat-transfer-coefficient]], in $\text{W/(m}^2\text{·K)}$, and it says that each square meter of surface passes $h$ watts for every kelvin of temperature difference.

Does the film picture give sensible numbers? Try still air, where $k_f \approx 0.026\,\text{W/(m·K)}$ from the table, and suppose the film is 3 mm thick. Then $h \approx k_f/\delta = 0.026/0.003 \approx 9\,\text{W/(m}^2\text{·K)}$, and anything from 2.5 to 5 mm gives between 5 and 10, which is typical of what's measured for still air. The picture also tells us which way things go: a faster flow scrubs the film thinner, and a thinner film means a bigger $h$. I've cheated a little in drawing the film with a sharp edge. The real one fades out gradually, and working out its effective thickness is the hard part of the whole subject.

Newton's law looks just like Fourier's, a coefficient times an area times a temperature difference, but the two coefficients are very different kinds of number. You can look $k$ up for a material and it's the same wherever that material is used. But $h$ belongs to the whole situation: which fluid, how fast, around what shape, and whether it's boiling. So we hardly ever calculate $h$ from first principles. We get it from an empirical correlation fitted to experiments, or we measure it ourselves.

:::rule[Orders of magnitude for h, in W/(m²·K)]
- Still air, natural convection: **5–25**
- Fast air or gas flow: **25–250** (higher at supersonic speed and high pressure)
- Water pumped through a pipe: **500–10,000**
- Boiling liquids: **2,000–100,000**, but only a few hundred when a film of vapor blankets a hot wall
- Hot combustion gas on a rocket-chamber wall: **roughly 10,000 and up**, much higher near the throat

The spread is a factor of a thousand or more. If you don't have data for your case, pick the right order of magnitude and carry on.
:::

```problem
id: convection-surface-temp
level: 1
params:
  P: {range: [20, 120], step: 10}
  h: {choice: [5, 10, 25]}
  A: {range: [0.3, 1.5], step: 0.1}
derived:
  dT: P / (h * A)
prompt: |
  A powered box dissipates ${{P}}\,\text{W}$, and all of it leaves by convection from its ${{A}}\,\text{m}^2$ surface into air with $h = {{h}}\,\text{W/(m}^2\text{·K)}$. By how many kelvin is the surface warmer than the room air?
answer: dT
unit: K
hint: Once the box has stopped warming up, the heat leaving each second equals the heat generated each second, so $\dot Q = P$.
solution: |
  Once the box has settled, every watt it generates has to leave through the surface, so Newton's law gives $hA\,\Delta T = P$. Divide both sides by $hA$:

  $$\Delta T = \frac{P}{hA} = \frac{ {{P}} }{ {{h}} \times {{A}} } = {{dT}}\,\text{K}$$

  Notice that $h$ is in the denominator. Halve it, with stiller air, and the surface runs twice as far above the room. Put a fan on the same box and it runs far cooler.
```

## Radiation across empty space

Take the air away and both of the first two modes stop. There's nothing to conduct through and nothing to carry heat off. And yet the Sun warms the Earth across 150 million kilometers of empty space, so there has to be a third way.

There is, and everything does it. Every object glows, all the time. At ordinary temperatures the glow is in the infrared, where we can't see it, and when a thing gets hot enough it moves into the visible and we say it's red hot. That emission is [[thermal-radiation]]. It's carried by electromagnetic waves, so it needs no medium at all.

How much does a surface give off? For a perfect emitter, which is called a [[blackbody]], the answer depends on one thing only, its temperature. A real surface gives off some fraction of that. The [[stefan-boltzmann-law]] says the flux is

$$q = \varepsilon\,\sigma\,T^4, \qquad \sigma = 5.67\times10^{-8}\,\text{W/(m}^2\text{K}^4)$$

Here $T$ is the absolute temperature in kelvin, and $\varepsilon$ is the emissivity of the surface, a number between 0 and 1 that says how close it comes to the perfect emitter. (Two lessons from now we look at emissivity properly. For the moment, $\varepsilon \approx 0.9$ for ordinary paints and $\varepsilon \approx 0.05$ for polished metal.)

Put numbers in to see what a fourth power does. A black surface, $\varepsilon = 1$, at $300\,\text{K}$ gives off $5.67\times10^{-8} \times 300^4 = 459\,\text{W/m}^2$. Heat it to $1{,}000\,\text{K}$ and it gives off $5.67\times10^{-8} \times 10^{12} = 56{,}700\,\text{W/m}^2$, over a hundred times as much for a little more than three times the temperature.

Where does the fourth power come from? The honest answer is the statistical physics of radiation, which this book doesn't develop, but you can see the outline of it. Radiation in equilibrium at temperature $T$ is a gas of photons, and a typical photon has an energy of order $k_B T$. How many photons are there? The number of modes of the field per unit volume, up to a given energy, grows as the cube of that energy, because the modes fill a three-dimensional space of wave vectors. So the density of photons grows as $T^3$. Each carries an energy of about $k_B T$, so the energy density grows as $T^4$, and the flux is just that energy escaping at the speed of light, so it grows as $T^4$ too. Planck's law supplies the constant, $\sigma = 2\pi^5 k_B^4/(15 h^3 c^2)$, where $h$ is Planck's constant for once and not our coefficient.

That's what a surface sends out. But it's also sitting in the glow of everything around it, and it absorbs some of that. Say the surroundings are at $T_0$. How much does our surface take in? Here's a way to find out without any new physics. Suppose for a moment the surface were at $T_0$ as well. Then it would be in equilibrium with its surroundings and its temperature wouldn't change, so it would have to be absorbing exactly what it emits, which is $\varepsilon\sigma T_0^4$. (That's for a gray surface, one with the same $\varepsilon$ at every wavelength. [The radiative balance lesson](lesson:radiation-space) refines it.) Now, what a surface absorbs can't depend on its own temperature, only on what's arriving. So it absorbs $\varepsilon\sigma T_0^4$ whatever its temperature is, and the net flux it loses is what it emits minus that:

$$q_{\text{net}} = \varepsilon\,\sigma\,(T^4 - T_0^4)$$

:::think
A plate at $300\,\text{K}$ is heated until it reaches $600\,\text{K}$. By what factor has the power it radiates increased? What does that tell you about how radiation differs in character from the other two modes?

---
The factor is $2^4 = 16$. Double the absolute temperature and the emission goes up sixteen times.

Conduction and convection only care about the temperature *difference*. Raise both temperatures by 100 K and the heat rate doesn't change. Radiation cares about the temperature *level*, and through a very steep function, so it's small near room temperature and overwhelming when things are hot. Two things follow that we'll use later. A radiator can be made smaller by running it hotter. And the temperature of a heat shield is set almost entirely by the flux arriving at it, since a modest rise in temperature is enough to radiate a great deal more away.
:::

```problem
id: radiated-power
level: 1
params:
  eps: {range: [0.05, 0.95], step: 0.05}
  T: {range: [320, 800], step: 20}
  A: {range: [0.1, 2], step: 0.1}
derived:
  T0: 300
  Q: eps * sigma_sb * A * (T^4 - T0^4)
prompt: |
  A surface of area ${{A}}\,\text{m}^2$ and emissivity ${{eps}}$ is at ${{T}}\,\text{K}$ inside a large room whose walls are at $300\,\text{K}$. At what net rate does it lose heat by radiation?
answer: Q
unit: W
hint: The net flux is $\varepsilon\sigma\,(T^4 - T_0^4)$, so the rate is $\dot Q = \varepsilon\sigma A\,(T^4 - T_0^4)$, with both temperatures in kelvin.
solution: |
  The surface emits $\varepsilon\sigma T^4$ from each square meter and takes back $\varepsilon\sigma T_0^4$ from the walls, so the net rate is the difference times the area. Both temperatures are already in kelvin, so they go straight in:

  $$\dot Q = \varepsilon\sigma A\,(T^4 - T_0^4) = {{eps}} \times 5.67\times10^{-8} \times {{A}} \times \big({{T}}^4 - 300^4\big)$$

  $$\approx {{Q:3}}\,\text{W}$$
```

## Radiation near room temperature

The fourth powers are a nuisance when radiation is working alongside convection, which is linear in the temperature difference. When the surface is only a little warmer than its surroundings we can make radiation linear too.

Write $\Delta T = T - T_0$ and take it to be small. The difference of fourth powers factors exactly,

$$T^4 - T_0^4 = (T - T_0)(T + T_0)(T^2 + T_0^2)$$

and if $T_0$ is nearly $T$, the second factor is about $2T$ and the third about $2T^2$. So $T^4 - T_0^4 \approx 4T^3\,\Delta T$. Put that into $q_{\text{net}} = \varepsilon\sigma\,(T^4 - T_0^4)$ and the flux is $4\varepsilon\sigma T^3\,\Delta T$. That has the shape of Newton's law, a coefficient times a temperature difference, with the coefficient

$$h_{\text{rad}} \approx 4\,\varepsilon\,\sigma\,T^3 \approx 6\,\varepsilon\,\text{W/(m}^2\text{K)}\ \ \text{near 300 K}$$

The 6 is $4 \times 5.67\times10^{-8} \times 300^3 = 6.1$. Now compare it with the list of $h$ values above, where still air was 5 to 25. A black surface near room temperature loses about as much heat by radiating as it does by convection into still air. So you can't leave radiation out of a room-temperature estimate just because nothing is glowing.

A foil emergency blanket is the same fact put to use. It keeps a person warm while barely touching them, because shiny foil has a very small $\varepsilon$, so it radiates very little of their heat away.

```problem
id: h-radiation
type: expression
level: 2
vars: {eps: [0.05, 1], T: [250, 450], sigma: [5.6e-8, 5.8e-8]}
prompt: |
  For a surface at temperature `T` (kelvin) with emissivity `eps`, only slightly warmer than its surroundings, radiation behaves like convection with an equivalent coefficient $h_{\text{rad}}$. Write it in terms of `eps`, `T` and the Stefan–Boltzmann constant (write it `sigma`).
answer: 4 * eps * sigma * T^3
answerTex: 4\varepsilon\sigma T^3
solution: |
  Start from the net flux, $q = \varepsilon\sigma\,(T^4 - T_0^4)$, and factor the difference of fourth powers: $T^4 - T_0^4 = (T - T_0)(T + T_0)(T^2 + T_0^2)$. When $T_0 \approx T$ the last two factors are about $2T$ and $2T^2$, so $T^4 - T_0^4 \approx 4T^3\,\Delta T$. Then $q = \varepsilon\sigma\cdot 4T^3\,\Delta T$, and that's $h_{\text{rad}}\,\Delta T$ with $h_{\text{rad}} = 4\varepsilon\sigma T^3$.
```

```problem
id: you-radiate
level: 2
params:
  Ts: {range: [303, 308], step: 1}
  Troom: {range: [288, 298], step: 2}
  A: {range: [1.6, 2], step: 0.1}
derived:
  eps: 0.98
  Q: eps * sigma_sb * A * (Ts^4 - Troom^4)
prompt: |
  Estimate the net rate at which a person radiates heat to a room. Take skin at ${{Ts}}\,\text{K}$ with an infrared emissivity of $0.98$, an exposed area of ${{A}}\,\text{m}^2$, and room walls at ${{Troom}}\,\text{K}$.
answer: Q
unit: W
tolerance: 0.03
solution: |
  Skin is the surface and the room's walls are the surroundings, so this is the net radiation formula with everything in kelvin already:

  $$\dot Q = \varepsilon\sigma A\,(T_s^4 - T_{\text{room}}^4) = 0.98 \times 5.67\times10^{-8} \times {{A}} \times \big({{Ts}}^4 - {{Troom}}^4\big) \approx {{Q:3}}\,\text{W}$$

  Is that believable? A resting body produces on the order of $100\,\text{W}$ in total, so the estimate is the right size. It's also why you feel the chill of a cold window even when the air is still: you're radiating to the glass. Clothing lowers the temperature of the surface that does the radiating, so the real figure is smaller.
```

## Which mode dominates

All three laws apply all the time. What you want to know in practice is which mode is carrying most of the heat, because that's the one to design around, and it changes from one place to another.

On the ground, in air, near room temperature, convection and radiation are about equal, both around $5$–$10\,\text{W/(m}^2\text{K)}$ in still air as we just saw, and conduction looks after what happens inside the solids.

Bring in a flowing liquid, or let a liquid boil, and convection wins by a factor of hundreds. The $h$ list has pumped water at 500 to 10,000 against 5 to 25 for still air, which is what makes pumped coolant so effective, and it's how the copper wall at the throat is kept from melting.

In vacuum there's no convection at all. Between two surfaces only radiation is left, along with conduction through whatever structure joins them. Every spacecraft thermal design starts from that.

And at high temperature radiation, growing as $T^4$, eventually beats everything else. A reentry heat shield at $1{,}800\,\text{K}$ gets rid of most of its heat by radiating it.

The figure below shows all three at once for the same pair of temperatures. Before you try it, say which bars you expect to move if you hold $\Delta T$ fixed and raise both temperatures together.

::widget{name="heat-modes"}

:::warning[Absolute temperature only]
Conduction and convection don't mind whether you give them $\Delta T$ in kelvin or in degrees Celsius, because only the difference goes in and the two scales have the same size of degree. Radiation takes the absolute temperature and raises it to the fourth power. Put $27$ where $300$ belongs in $T^4$ and the answer is wrong by a factor of about 15,000. So convert to kelvin first, before raising anything to a power.
:::

```problem
id: mode-comparison
type: self
level: 2
prompts:
  - |
    A spacecraft in orbit has no air around it. Give two ways heat can still move within it and one way it can leave it. Which of the three modes is the only one that can carry heat to deep space?
  - |
    An engineer says: "In space we don't worry about convection." Explain what she means, and say what we worry about instead.
rubric:
  - Convection needs a fluid and conduction needs a material; vacuum has neither between the spacecraft and space
  - Heat still conducts through structure and can be convected by fluid loops inside the spacecraft
  - Only radiation can carry heat to space, so the thermal design rests on surfaces and their temperatures
solution: |
  Inside the vehicle heat still moves in two ways. It conducts through brackets, panels and cold plates, and it's convected by any pumped fluid loop (or by the cabin air of a crewed vehicle). Between the vehicle and space, though, there's nothing to conduct through and no fluid to carry heat off, so the only way out is thermal radiation. That's why spacecraft thermal design is mostly about surfaces, their properties and their temperatures, which is the subject of the [next lessons](lesson:radiation-space).
```

```problem
id: radiation-vs-conduction
level: 3
params:
  Lmm: {range: [20, 100], step: 10}
  eps: {range: [0.5, 0.95], step: 0.05}
derived:
  Th: 300
  Tc: 90
  qc: 0.03 * (Th - Tc) / (Lmm / 1000)
  qr: eps * sigma_sb * (Th^4 - Tc^4)
  ratio: qr / qc
prompt: |
  A cryogenic liquid at $90\,\text{K}$ is separated from $300\,\text{K}$ surroundings by one of two options: (a) a layer of foam ${{Lmm}}\,\text{mm}$ thick, with $k = 0.03\,\text{W/(m·K)}$, or (b) an evacuated gap across which the two walls exchange radiation with an effective emissivity of ${{eps}}$. What is the ratio of the heat flux through option (b), the bare vacuum, to the heat flux through option (a), the foam?
answer: ratio
tolerance: 0.03
hints:
  - Heat crosses the foam by conduction, so use Fourier's law per square meter, $q_a = k\,\Delta T/L$.
  - Nothing conducts across the vacuum gap, so it leaks by radiation, $q_b = \varepsilon\sigma(T_h^4 - T_c^4)$, with $\varepsilon$ the effective value for the pair of walls.
solution: |
  (a) The foam is a slab, so Fourier's law per square meter gives its flux, with $\Delta T = 300 - 90 = 210\,\text{K}$ and the thickness in meters: $q_a = k\,\Delta T / L = 0.03 \times 210 / ({{Lmm}}\times 10^{-3}) = {{qc}}\,\text{W/m}^2$.

  (b) Across the vacuum there's only radiation: $q_b = \varepsilon\sigma(300^4 - 90^4) = {{eps}} \times 5.67\times10^{-8} \times (300^4 - 90^4) \approx {{qr:4}}\,\text{W/m}^2$.

  The ratio is $q_b/q_a = {{qr:4}} / {{qc}} \approx {{ratio:3}}$.

  So a vacuum between two dull surfaces leaks about as much heat as a few centimeters of foam, and more than a thick layer of it, which isn't what most people expect of a vacuum. (The effective emissivity of two facing walls is lower than that of either one. For two walls of the same emissivity $\varepsilon_1$ it is $\varepsilon_1/(2 - \varepsilon_1)$.) An empty gap only insulates well if the surfaces facing each other across it radiate poorly. Multilayer insulation is built to do exactly that, as we'll see in [Cryogenic Propellants](lesson:cryogenics).
```

:::recap
- The heat rate $\dot Q$ (watts) and the heat flux $q = \dot Q/A$ (W/m²) say how fast heat moves, which thermodynamics alone doesn't tell us.
- Conduction: $\dot Q = kA\,\Delta T/L$. Convection: $\dot Q = hA\,(T_s - T_\infty)$. Radiation: $q = \varepsilon\sigma T^4$.
- $k$ belongs to the material, $h$ to a whole flow situation, and $\varepsilon$ to the surface. Typical values of $h$ run from 5 to over 10,000 W/(m²·K).
- Conduction and convection depend on $\Delta T$. Radiation depends on the absolute temperature to the fourth power, so it must be computed in kelvin, and it dominates when things are hot.
- In vacuum only conduction through structure and radiation remain, and radiation is the only route to space. The next lesson [puts resistances in series](lesson:thermal-circuits).
:::
