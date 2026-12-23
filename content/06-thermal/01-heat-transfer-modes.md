---
id: heat-transfer-modes
title: Conduction, Convection and Radiation
summary: The three ways heat moves, the law that governs each, and how to tell which one carries most of the heat in a given situation.
minutes: 100
prereqs:
  - thermo-gases
exercises:
  - thermo-gases
objectives:
  - Work out how the heat through a wall depends on its thickness, and use Fourier's law to size a layer or check one
  - Use Newton's law of cooling, and get its coefficient from a measurement
  - Find the net heat a surface radiates, and the coefficient that stands in for it near room temperature
  - Say which modes act in a given situation, add them up, and pick the one to design around
practice:
  - valve-heater
  - foam-on-test
  - hot-duct
  - coolant-lost
  - vacuum-or-foam
  - two-tests
  - shiny-box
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

The thickness takes a little more thought. Say one slab of thickness $L$ carries a heat rate $\dot Q_1$ between these two temperatures. Now stack $n$ of those slabs face to face, so that the wall is $n$ times as thick, and hold the two outer faces of the stack at the same $T_1$ and $T_2$ as before.

:::think
How many watts cross the stack? You have the proportion we just agreed on, and you know that nothing is changing anymore, at the joints between the slabs or anywhere else.

```formula
lhs: \dot Q
answer: Q1 / n
vars: [Q1, n]
symbols: {Q1: \dot Q_1}
catch:
  - answer: Q1
    say: Every slab does carry the same heat as its neighbor. But does each one still have the whole temperature difference across it?
  - answer: n * Q1
    say: That makes a thick wall leak more than a thin one. How much of the temperature difference does each slab get?
```

---

In the steady state every watt that enters the first slab has to leave through the second, and so on down the stack, because heat can't pile up at a joint. Identical slabs carrying the same heat must have the same temperature drop across each, so each gets $\Delta T/n$. But then each one is a single slab of thickness $L$ working across an $n$th of the difference, and by the proportion we agreed on it carries an $n$th of the heat:

$$\dot Q = \frac{\dot Q_1}{n}$$
:::

So a wall $n$ times as thick passes $1/n$ of the heat, which means that the rate goes as $1/L$. The figure shows it for two slabs.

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

```problem
id: foam-on-test
level: 2
params:
  side: {choice: [0.25, 0.3, 0.4, 0.5]}
  smm: {choice: [20, 25, 30]}
  Th: {range: [306, 316], step: 2}
  Tc: {range: [278, 286], step: 2}
  kc: {choice: [0.028, 0.030, 0.032]}
  worse: {range: [1.12, 1.4], step: 0.04}
  d: {range: [40, 80], step: 5}
derived:
  A: side^2
  dT: Th - Tc
  P: sig(2 * kc * worse * A * dT / (smm / 1000), 3)
  half: P / 2
  km: sig(half * (smm / 1000) / (A * dT), 4)
  ratio: km / kc
  dn: d * km / kc
  extra: dn - d
prompt: |
  Before you buy foam for a tank, you have it tested. A thin electric heater plate, ${{side}}\,\text{m}$ square, is sandwiched between two identical sheets of the foam, each ${{smm}}\,\text{mm}$ thick. Water-cooled plates hold the outer faces of both sheets at ${{Tc}}\,\text{K}$, and the edges are guarded so that no heat gets out sideways. When everything has stopped changing, the heater plate is at ${{Th}}\,\text{K}$ and draws ${{P}}\,\text{W}$.

  The data sheet promises $k = {{kc:.3f}}\,\text{W/(m·K)}$, and the drawing calls for ${{d}}\,\text{mm}$ of this foam on the tank, worked out from that figure. How thick should the foam be, to let in no more heat than the designer was counting on? (Assume it misses its data sheet by the same percentage on the cold tank as it does in the test.)
answer: dn
unit: mm
hints:
  - The heater's power has two ways out.
  - The test gives you the conductivity the foam really has. What has to stay the same for the tank to leak what the designer expected?
solution: |
  The test tells us the real $k$, once we know how much heat went through how much foam. All ${{P}}\,\text{W}$ leave the heater, but there's a sheet on each side of it, so each sheet carries half, ${{half}}\,\text{W}$. Turn Fourier's law around for $k$, with $\Delta T = {{Th}} - {{Tc}} = {{dT}}\,\text{K}$ and an area of ${{side}}^2 = {{A}}\,\text{m}^2$:

  $$k = \frac{\dot Q\,L}{A\,\Delta T} = \frac{ {{half}} \times {{smm}}\times10^{-3} }{ {{A}} \times {{dT}} } \approx {{km}}\,\text{W/(m·K)}$$

  That's ${{ratio:3}}$ times what the data sheet promises. The temperatures at the tank aren't ours to change, so the flux $k\,\Delta T/L$ stays what the designer wanted only if $L$ grows in the same proportion as $k$:

  $$L = {{d}} \times \frac{ {{km}} }{ {{kc:.3f}} } \approx {{dn:3}}\,\text{mm}$$

  That's ${{extra:2}}\,\text{mm}$ more foam over the whole tank. If you'd forgotten that the heater feeds two sheets, you'd have found a conductivity twice as high, and that ought to look wrong for a foam.
```

## Convection into a moving fluid

Hold your hand above a hot plate and you feel the heat without touching anything. The air next to the plate warms up, expands and rises, and cooler air slides in to take its place and be warmed in turn. Blow a fan across the plate and it cools faster still. This is [[convection]]. It starts as conduction into a fluid, and what makes it so much more effective is that the fluid moves: it carries the warmed portion away and keeps bringing fresh, cool fluid up to the surface.

I'll say right away that the detailed physics here is hard, much harder than conduction, because we'd have to solve for the flow and the temperature together. But we can see what form the law has to take from one fact about fluids. The fluid actually touching a wall is at rest, stuck to it. So right at the surface nothing is being carried anywhere, and heat can only get across that innermost layer by conduction. A little way out, the fluid is moving and sweeps the warmed fluid away, and from there on the temperature is nearly the same everywhere. All of the temperature change is squeezed into a thin film against the wall, of some thickness $\delta$.

::figure[Next to the wall the fluid is nearly at rest, and heat crosses a thin film of thickness δ by conduction. Beyond the film the flow carries the warmed fluid away, and the temperature is nearly that of the free stream.]{src="figures/heat-transfer-modes-film.svg" alt="Fluid flowing over a hot wall. The fluid speed rises from zero at the wall to the free-stream speed, and the temperature falls from the wall temperature Ts to the fluid temperature T-infinity across a thin film of thickness delta next to the wall. Inside that film heat crosses by conduction."}

Now we can use what we already have. Treat the film as a slab of fluid of thickness $\delta$ and conductivity $k_f$, with the surface temperature $T_s$ on one side and the temperature of the fluid far away, $T_\infty$, on the other.

:::think
How much heat crosses each square meter of that film every second?

```formula
lhs: q
answer: kf * (Ts - Tinf) / delta
vars: [kf, Ts, Tinf, delta]
symbols: {kf: k_f, Ts: T_s, Tinf: T_\infty, delta: \delta}
catch:
  - answer: kf * (Ts - Tinf) * delta
    say: Would a thicker film let more heat through, or less?
  - answer: kf * (Tinf - Ts) / delta
    say: Check the sign. The surface is the warm side here, and we're counting the heat that leaves it.
  - answer: kf * (Ts - Tinf)
    say: The units don't come out as watts per square meter yet. What else decides how steep the temperature falls?
```

---

It's a slab like any other, so Fourier's law, $\dot Q = kA\,\Delta T/L$, applies to it. Divide by the area to get the flux, and put in the film's own conductivity and thickness:

$$q \approx \frac{k_f}{\delta}\,(T_s - T_\infty)$$

It's only roughly right, because a real film has no sharp edge.
:::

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

```problem
id: coolant-lost
level: 3
params:
  h: {range: [7000, 12000], step: 500}
  L: {choice: [1, 1.2, 1.5, 2]}
  T0: {choice: [600, 650, 700]}
  Tl: {choice: [900, 950]}
  tv: {range: [30, 100], step: 5}
derived:
  q: h * (3300 - T0)
  qM: q / 1e6
  dT: Tl - T0
  E: sig(8900 * 400 * (L / 1000) * dT, 4)
  EM: E / 1e6
  t: sig(1000 * E / q, 4)
  m: t - tv
require: abs(m) > 6
prompt: |
  A small rocket engine keeps its copper-alloy chamber wall alive by pumping fuel through passages behind it. In normal running the wall averages ${{T0}}\,\text{K}$. On the other side of it is gas at an effective $3{,}300\,\text{K}$, with $h = {{h}}\,\text{W/(m}^2\text{·K)}$.

  You're asked what happens if the coolant pump fails and the passages run dry. The wall is ${{L}}\,\text{mm}$ thick, and the alloy has a density of $8{,}900\,\text{kg/m}^3$ and a specific heat of about $400\,\text{J/(kg·K)}$. It's too weak to hold the pressure once it averages ${{Tl}}\,\text{K}$. The controller needs ${{tv}}\,\text{ms}$ to notice the failure and shut the engine down.

  Is that quick enough? Answer with the margin in milliseconds, the time the wall has minus the time the controller needs, and make it negative if the wall gets there first. (Take the heat flux to stay what it was at the start.)
answer: m
unit: ms
abs: 2
hints:
  - With the passages dry, everything that comes in from the gas stays in the metal.
  - "Work on one square meter of wall. How many joules does it take to warm it that far? The specific heat is the energy to warm one kilogram by one kelvin, as in [the lesson on heat and gases](lesson:thermo-gases)."
solution: |
  With no coolant nothing leaves the back of the wall, so every joule that arrives goes into warming it. We need two things, how fast the joules arrive and how many the wall can take, and both are easiest for one square meter.

  They arrive by convection:

  $$q = h\,(T_{\text{gas}} - T_{\text{wall}}) = {{h}} \times (3{,}300 - {{T0}}) = {{q}}\,\text{W/m}^2$$

  or ${{qM}}\,\text{MW}$ on each square meter. A square meter of the wall has a mass of $\rho L$, and warming it by ${{Tl}} - {{T0}} = {{dT}}\,\text{K}$ takes

  $$\rho L\,c\,\Delta T = 8{,}900 \times {{L}}\times10^{-3} \times 400 \times {{dT}} \approx {{E}}\,\text{J}$$

  Divide one by the other and the wall lasts ${{t:3}}\,\text{ms}$. The controller needs ${{tv}}$, so the margin is ${{t:3}} - {{tv}} \approx {{m:3}}\,\text{ms}$.

  If that's negative, the controller has to be quicker or the wall thicker. If it's positive I still wouldn't call it comfortable, because the face toward the gas is a good deal hotter than the average we've been using.
```

## Radiation across empty space

Take the air away and both of the first two modes stop. There's nothing to conduct through and nothing to carry heat off. And yet the Sun warms the Earth across 150 million kilometers of empty space, so there has to be a third way.

There is, and everything does it. Every object glows, all the time. At ordinary temperatures the glow is in the infrared, where we can't see it, and when a thing gets hot enough it moves into the visible and we say it's red hot. That emission is [[thermal-radiation]]. It's carried by electromagnetic waves, so it needs no medium at all.

How much does a surface give off? For a perfect emitter, which is called a [[blackbody]], the answer depends on one thing only, its temperature. A real surface gives off some fraction of that. The [[stefan-boltzmann-law]] says the flux is

$$q = \varepsilon\,\sigma\,T^4, \qquad \sigma = 5.67\times10^{-8}\,\text{W/(m}^2\text{K}^4)$$

Here $T$ is the absolute temperature in kelvin, and $\varepsilon$ is the emissivity of the surface, a number between 0 and 1 that says how close it comes to the perfect emitter. (Two lessons from now we look at emissivity properly. For the moment, $\varepsilon \approx 0.9$ for ordinary paints and $\varepsilon \approx 0.05$ for polished metal.)

Put numbers in to see what a fourth power does. A black surface, $\varepsilon = 1$, at $300\,\text{K}$ gives off $5.67\times10^{-8} \times 300^4 = 459\,\text{W/m}^2$. Heat it to $1{,}000\,\text{K}$ and it gives off $5.67\times10^{-8} \times 10^{12} = 56{,}700\,\text{W/m}^2$, over a hundred times as much for a little more than three times the temperature.

Where does the fourth power come from? The honest answer is the statistical physics of radiation, which this book doesn't develop, but you can see the outline of it. Radiation in equilibrium at temperature $T$ is a gas of photons, and a typical photon has an energy of order $k_B T$. How many photons are there? The number of modes of the field per unit volume, up to a given energy, grows as the cube of that energy, because the modes fill a three-dimensional space of wave vectors. So the density of photons grows as $T^3$. Each carries an energy of about $k_B T$, so the energy density grows as $T^4$, and the flux is just that energy escaping at the speed of light, so it grows as $T^4$ too. Planck's law supplies the constant, $\sigma = 2\pi^5 k_B^4/(15 h^3 c^2)$, where $h$ is Planck's constant for once and not our coefficient.

That's what a surface sends out. But it's also sitting in the glow of everything around it, and it absorbs some of that. Say the surroundings are all at a temperature $T_0$. We'd like the net flux, what the surface sends out minus what it takes in. (Take a gray surface, one with the same $\varepsilon$ at every wavelength. [The radiative balance lesson](lesson:radiation-space) refines that.)

:::think
What's the net flux it loses? There's no new physics in this. Ask what would happen if the surface were at $T_0$ too, and then whether the amount it absorbs can depend on its own temperature.

```formula
lhs: q_{\text{net}}
answer: eps * sigma * (T^4 - T0^4)
vars: [eps, sigma, T, T0]
symbols: {eps: \varepsilon, sigma: \sigma, T0: T_0}
catch:
  - answer: eps * sigma * (T - T0)^4
    say: Work out what goes out and what comes in one at a time, and then subtract. The fourth power of a difference isn't the difference of the fourth powers.
  - answer: sigma * (eps * T^4 - T0^4)
    say: Put T equal to the surroundings' temperature. This says the surface would warm itself up, with everything around it at the same temperature.
  - answer: eps * sigma * T^4
    say: That's what goes out. How much comes back in?
```

---

Suppose for a moment the surface were at $T_0$ as well. Then it would be in equilibrium with its surroundings and its temperature wouldn't change, so it would have to be absorbing exactly what it emits, which is $\varepsilon\sigma T_0^4$. Now, what a surface absorbs can't depend on its own temperature, only on what's arriving. So it absorbs $\varepsilon\sigma T_0^4$ whatever its temperature is, and the net flux it loses is what it emits minus that:

$$q_{\text{net}} = \varepsilon\,\sigma\,(T^4 - T_0^4)$$
:::

The hotter the surface, the less the second term matters. At $1{,}000\,\text{K}$ in a $300\,\text{K}$ room, what comes back is $300^4/1{,}000^4$ of what goes out, under one percent.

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

```problem
id: hot-duct
level: 3
params:
  Th: {range: [700, 900], step: 20}
  eps: {range: [0.7, 0.9], step: 0.05}
  k: {choice: [0.04, 0.05, 0.06, 0.07, 0.08]}
  T: {range: [390, 430], step: 10}
  cut: {choice: [30, 40, 50]}
derived:
  sg: 5.67e-8
  q: sig(eps * sg * T^4, 4)
  dT: Th - T
  Lmm: sig(1000 * k * dT / q, 4)
  T2: T - cut
  q2: sig(eps * sg * T2^4, 4)
  dT2: Th - T2
  L2mm: sig(1000 * k * dT2 / q2, 4)
  extra: L2mm - Lmm
prompt: |
  A duct on the outside of an upper stage carries hot turbine exhaust. It gets a wrap of fibrous insulation, closed with adhesive tape, and the tape comes off if it gets too hot. In space, on the shaded side, the outside of the wrap faces a black, empty sky, so you can ignore anything that comes back from it. The duct is wide enough that the wrap can be treated as a flat layer.
steps:
  - ask: |
      The duct's skin is at $T_h$, and the outside of the wrap must settle at a temperature $T$. How thick does the wrap have to be? It has conductivity $k$, and its outer face has emissivity $\varepsilon$.
    lhs: L
    answer: k * (Th - T) / (eps * sigma * T^4)
    vars: {k: [0.03, 0.1], Th: [650, 950], T: [350, 450], eps: [0.3, 0.95], sigma: [5.5e-8, 5.8e-8]}
    symbols: {Th: T_h, eps: \varepsilon, sigma: \sigma}
    catch:
      - {answer: eps * sigma * T^4 / (k * (Th - T)), say: "Upside down. Does a thicker wrap make the outside hotter or cooler?"}
      - {answer: k * (Th - T) / (eps * sigma * Th^4), say: "Which surface does the radiating, the duct or the outside of the wrap?"}
      - {answer: k * Th / (eps * sigma * T^4), say: "Conduction is driven by a difference of temperature. What are the two sides of the wrap at?"}
    hints:
      - Follow one watt from the duct to the sky. How does it get through the wrap, and how does it get away from the outer face?
      - In the steady state the two rates are the same.
    solution: |
      Heat crosses the wrap by conduction and leaves its outer face by radiation, since there's no air. Once nothing is changing, what crosses each square meter has to leave it:

      $$\frac{k\,(T_h - T)}{L} = \varepsilon\,\sigma\,T^4 \qquad\Longrightarrow\qquad L = \frac{k\,(T_h - T)}{\varepsilon\,\sigma\,T^4}$$
  - ask: |
      The duct runs at ${{Th}}\,\text{K}$. The wrap has $k = {{k}}\,\text{W/(m·K)}$ and $\varepsilon = {{eps}}$, and the tape is rated to ${{T}}\,\text{K}$. What's the thinnest wrap that keeps the tape on, in millimeters?
    answer: Lmm
    unit: mm
    solution: |
      The outer face at the tape's limit radiates ${{eps}} \times 5.67\times10^{-8} \times {{T}}^4 \approx {{q}}\,\text{W/m}^2$, and

      $$L = \frac{ {{k}} \times ({{Th}} - {{T}}) }{ {{q}} } \times 1{,}000 \approx {{Lmm}}\,\text{mm}$$
  - ask: |
      A test shows that in vacuum the tape lets go ${{cut}}\,\text{K}$ below its rating. How many millimeters does that add to the wrap?
    answer: extra
    unit: mm
    tolerance: 0.04
    hints:
      - Only $T$ changes, and it's in the formula twice.
    solution: |
      Now $T$ can be only ${{T2}}\,\text{K}$, where the face radiates ${{q2}}\,\text{W/m}^2$. The same formula gives

      $$L = \frac{ {{k}} \times ({{Th}} - {{T2}}) }{ {{q2}} } \times 1{,}000 \approx {{L2mm}}\,\text{mm}$$

      which is ${{extra:3}}\,\text{mm}$ more. The drop across the wrap hardly grew. Nearly all of the extra comes from the $T^4$ underneath, because a cooler face can get rid of much less heat, so much less must be let through to it.
```

## Radiation near room temperature

The fourth powers are a nuisance when radiation is working alongside convection, which is linear in the temperature difference. When the surface is only a little warmer than its surroundings we can make radiation linear too.

Write $\Delta T = T - T_0$ and take it to be small. The difference of fourth powers factors exactly,

$$T^4 - T_0^4 = (T - T_0)(T + T_0)(T^2 + T_0^2)$$

and that's still exact. Now use the fact that $T_0$ is nearly $T$.

:::think
Simplify the last two factors, put the result into $q_{\text{net}} = \varepsilon\sigma\,(T^4 - T_0^4)$, and you'll have something with the shape of Newton's law, a coefficient times $\Delta T$. What's the coefficient?

```formula
lhs: h_{\text{rad}}
answer: 4 * eps * sigma * T^3
vars: [eps, sigma, T]
symbols: {eps: \varepsilon, sigma: \sigma}
catch:
  - answer: eps * sigma * T^3
    say: The power of T is right. Add up each bracket with the two temperatures equal and see what number comes out in front.
  - answer: eps * sigma * T^4
    say: That's everything the surface sends out. You want the net flux, for each kelvin of difference.
```

---

If $T_0$ is nearly $T$, the second factor is about $2T$ and the third about $2T^2$. So $T^4 - T_0^4 \approx 4T^3\,\Delta T$. Put that into the net flux and it's $4\varepsilon\sigma T^3\,\Delta T$, so

$$h_{\text{rad}} \approx 4\,\varepsilon\,\sigma\,T^3$$

It's the slope of $\varepsilon\sigma T^4$, which is what you'd have found by [linearizing](lesson:approximations) it.
:::

Near $300\,\text{K}$ that comes to about $6\,\varepsilon\,\text{W/(m}^2\text{·K)}$. The 6 is $4 \times 5.67\times10^{-8} \times 300^3 = 6.1$. Now compare it with the list of $h$ values above, where still air was 5 to 25. A black surface near room temperature loses about as much heat by radiating as it does by convection into still air. So you can't leave radiation out of a room-temperature estimate just because nothing is glowing.

A foil emergency blanket is the same fact put to use. It keeps a person warm while barely touching them, because shiny foil has a very small $\varepsilon$, so it radiates very little of their heat away.

```problem
id: h-radiation
type: expression
level: 2
vars: {eps: [0.05, 1], T: [250, 450], sigma: [5.6e-8, 5.8e-8]}
prompt: |
  For a surface at temperature $T$ (in kelvin) with emissivity $\varepsilon$, only slightly warmer than its surroundings, radiation behaves like convection with an equivalent coefficient $h_{\text{rad}}$. Write it in terms of $\varepsilon$, $T$ and the Stefan–Boltzmann constant $\sigma$.
lhs: h_{\text{rad}}
symbols: {eps: \varepsilon, sigma: \sigma}
catch:
  - {answer: eps * sigma * T^3, say: "The power of T is right, but a number is missing in front. What's the slope of a fourth power?"}
  - {answer: eps * sigma * T^4, say: "That's everything the surface sends out, and not the net flux for each kelvin of difference."}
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

```problem
id: shiny-box
type: self
level: 3
prompt: |
  An avionics box stands on thin plastic feet in a room at $22\,^\circ\text{C}$, in still air. It dissipates $30\,\text{W}$, its outside surface is $0.15\,\text{m}^2$, and it's painted, with $\varepsilon \approx 0.9$. It's running a little warmer than people would like.

  A colleague suggests covering it with polished aluminum tape: "Shiny things don't pick up heat, so it'll run cooler."

  Write your reply. Predict the temperature of the box before and after, state what you had to assume, and say when the tape would be a good idea.
rubric:
  - The tape makes the box hotter, because this heat comes from inside and the shiny surface radiates less of it away
  - Adds radiation and convection in still air, with an $h$ of about 5 to 10 and an $h_{\text{rad}}$ of about 5.5 falling to about 0.3, and gives both temperatures (with $h = 5$ the rise above the room goes from about 19 K to nearly 40 K)
  - The tape helps where the heat comes from outside by radiation, for example from something hot nearby
solution: |
  All 30 W are made inside the box, so the question is how well the surface gets rid of heat, and it has two ways to do it. I'll take $h = 5\,\text{W/(m}^2\text{·K)}$ for still air, the low end of the usual range. Near room temperature radiation adds $h_{\text{rad}} \approx 6.1\,\varepsilon$, which is about 5.5 for the paint. The two act side by side on the same surface, so they add:

  $$\Delta T = \frac{\dot Q}{(h + h_{\text{rad}})\,A} = \frac{30}{(5 + 5.5) \times 0.15} \approx 19\,\text{K}$$

  and the box sits at about $41\,^\circ\text{C}$. Polished tape has $\varepsilon \approx 0.05$, so $h_{\text{rad}}$ drops to about 0.3:

  $$\Delta T = \frac{30}{(5 + 0.3) \times 0.15} \approx 38\,\text{K}$$

  and the box goes to about $60\,^\circ\text{C}$. The tape would shut off half of its cooling. (With $h = 10$ the change is smaller, from about 13 to 19 K, and it's still the wrong way.)

  You're right that a shiny surface picks up little heat by radiation. That's worth having when the heat comes from outside, if the box sat beside a hot exhaust duct, say. Here I'd leave the paint alone and get the air moving.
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
id: valve-heater
level: 2
params:
  Tp: {range: [230, 255], step: 5}
  a: {range: [0.6, 1.5], step: 0.1}
  L: {range: [4, 8], step: 1}
  A: {range: [0.02, 0.05], step: 0.005}
  eps: {range: [0.1, 0.3], step: 0.05}
derived:
  sg: 5.67e-8
  dT: 283 - Tp
  Qc: sig(15 * a * 1e-4 * dT / (L / 100), 4)
  Qr: sig(eps * sg * A * (283^4 - Tp^4), 4)
  Q: Qc + Qr
  P: Q / 0.7
prompt: |
  This one is half done, and you finish it.

  A small thruster burns hydrazine, which freezes at about $275\,\text{K}$, so its valve has to be kept at $283\,\text{K}$ by an electric heater. The valve is in vacuum. A steel bracket ($k = 15\,\text{W/(m·K)}$, ${{a}}\,\text{cm}^2$ in cross-section, ${{L}}\,\text{cm}$ long) holds it to structure at ${{Tp}}\,\text{K}$, and everything the valve can see is at that temperature too. Its surface is ${{A}}\,\text{m}^2$, with $\varepsilon = {{eps}}$. How powerful a heater does it need?

  **First,** the bracket conducts heat away over a difference of $283 - {{Tp}} = {{dT}}\,\text{K}$:

  $$\dot Q_1 = \frac{kA\,\Delta T}{L} = \frac{15 \times {{a}}\times10^{-4} \times {{dT}} }{ {{L}}\times10^{-2} } \approx {{Qc}}\,\text{W}$$

  **Second,** ask what other way out the heat has, and how much goes that way.

  **Third,** heaters like this are switched on and off by a thermostat, and the project wants this one on for no more than 70% of the time on the coldest day, so that there's something in hand. Find the power to order.
answer: P
unit: W
tolerance: 0.03
hints:
  - There's no air around the valve, so what's left besides the bracket is radiation, both ways.
  - On average the heater has to supply what's lost. If it's on for 70% of the time, how much must it give while it's on?
solution: |
  In vacuum the only other way out is radiation. The valve sends out $\varepsilon\sigma T^4$ and gets some back from its surroundings, so the net loss is

  $$\dot Q_2 = \varepsilon\sigma A\,(T^4 - T_0^4) = {{eps}} \times 5.67\times10^{-8} \times {{A}} \times (283^4 - {{Tp}}^4) \approx {{Qr}}\,\text{W}$$

  Together the valve loses ${{Qc}} + {{Qr}} = {{Q}}\,\text{W}$, and the heater has to supply that on average. If it's on for only 70% of the time it has to be stronger than the loss by that factor:

  $$P = \frac{ {{Q}} }{0.7} \approx {{P:3}}\,\text{W}$$

  Compare the two losses, ${{Qc}}\,\text{W}$ through the bracket and ${{Qr}}\,\text{W}$ from the surface, and you know which one to work on if there isn't that much power to spare.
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

  So a vacuum between two dull surfaces leaks about as much heat as a few centimeters of foam, and more than a thick layer of it, which isn't what most people expect of a vacuum. (The effective emissivity of two facing walls is lower than that of either one, because each sends some of the radiation back. You'll work out by how much in [Cryogenic Propellants](lesson:cryogenics).) An empty gap only insulates well if the surfaces facing each other across it radiate poorly. Multilayer insulation is built to do exactly that, as we'll see in the same lesson.
```

```problem
id: vacuum-or-foam
level: 2
cases:
  - {liq: liquid oxygen, Tc: 90}
  - {liq: liquid methane, Tc: 112}
  - {liq: liquid nitrogen, Tc: 77}
params:
  L: {range: [40, 80], step: 5}
  k: {choice: [0.025, 0.03, 0.035]}
  n: {choice: [2, 3, 4]}
  gap: {range: [10, 25], step: 5}
derived:
  sg: 5.67e-8
  dT: 300 - Tc
  qf: sig(k * dT / (L / 1000), 4)
  qa: sig(qf / n, 4)
  qb: sig(sg * (300^4 - Tc^4), 4)
  eps: qa / qb
prompt: |
  A storage tank for {{liq}} (${{Tc}}\,\text{K}$) is to be insulated against surroundings at $300\,\text{K}$. The plain way is ${{L}}\,\text{mm}$ of foam with $k = {{k}}\,\text{W/(m·K)}$. The other way is to build a second wall around the tank, ${{gap}}\,\text{mm}$ away, and pump the air out from between them.

  The second wall costs a good deal more, so the project will pay for it only if it cuts the heat leak to $1/{{n}}$ of the foam's, or less. You're writing the specification for the finish of the two facing walls. What's the largest effective emissivity you can allow? (The effective emissivity is the $\varepsilon$ to use for the pair of walls together.)
answer: eps
tolerance: 0.03
hints:
  - What carries heat across a gap with no air in it?
  - Find what the foam lets through each square meter. That sets how much the gap may pass.
solution: |
  Start with what the vacuum has to beat. The foam conducts, so each square meter of it passes

  $$q = \frac{k\,\Delta T}{L} = \frac{ {{k}} \times {{dT}} }{ {{L}}\times10^{-3} } \approx {{qf}}\,\text{W/m}^2$$

  and the gap is allowed $1/{{n}}$ of that, ${{qa}}\,\text{W/m}^2$. With the air gone, heat crosses the gap only by radiation. If the pair of walls were perfectly black it would pass

  $$\sigma\,(T_h^4 - T_c^4) = 5.67\times10^{-8} \times (300^4 - {{Tc}}^4) \approx {{qb}}\,\text{W/m}^2$$

  so the effective emissivity can be at most

  $$\varepsilon = \frac{ {{qa}} }{ {{qb}} } \approx {{eps:3}}$$

  Painted walls won't do. Two walls of polished metal at 0.05 each come to about 0.026 as a pair, so the specification can be met, as long as they're clean and stay that way. The ${{gap}}\,\text{mm}$ never came in: radiation crosses a wide gap as easily as a narrow one.
```

```problem
id: two-tests
level: 3
params:
  A: {range: [0.2, 0.5], step: 0.05}
  e: {choice: [0.8, 0.85, 0.9]}
  Tv: {range: [335, 355], step: 1}
  T0: {range: [293, 297], step: 1}
  Tb: {range: [309, 317], step: 1}
derived:
  P: round(e * 5.67e-8 * A * (Tv^4 - T0^4))
  xb: sig((Tb^4 - T0^4) / 1e9, 4)
  xv: sig((Tv^4 - T0^4) / 1e9, 4)
  Qr: sig(P * xb / xv, 4)
  Qc: P - Qr
  dT: Tb - T0
  h: Qc / (A * dT)
  h1: P / (A * dT)
require: [h > 5, h < 18]
prompt: |
  An electronics box has been run twice at the same power, ${{P}}\,\text{W}$, once in the air of the laboratory and once in a vacuum chamber. It stood on thin plastic feet both times. Its outside surface is ${{A}}\,\text{m}^2$.

  | | Laboratory | Vacuum chamber |
  |:--|:--:|:--:|
  | Walls around it (and the air, if any) | ${{T0}}\,\text{K}$ | ${{T0}}\,\text{K}$ |
  | Surface of the box, once steady | ${{Tb}}\,\text{K}$ | ${{Tv}}\,\text{K}$ |

  The box will fly in a crew cabin where the air is stirred as it was in the laboratory, and the thermal model needs a convection coefficient for it. What value do you give them?
answer: h
unit: W/(m² K)
tolerance: 0.04
hints:
  - In the laboratory two modes were at work and in the chamber only one. What does the chamber tell you about the surface?
  - Work out how much of the power left by radiation in the laboratory. The rest went into the air.
solution: |
  In the laboratory the box lost heat in two ways at once, so dividing the power by $A\,\Delta T$ would credit the air with the radiation's share too. The chamber run is there to separate them. In vacuum all ${{P}}\,\text{W}$ left by radiation, and $\dot Q = \varepsilon\sigma A\,(T^4 - T_0^4)$ with the same surface both times, so only the temperatures differ between the two runs. The radiated power in the laboratory was

  $$\dot Q_{\text{rad}} = {{P}} \times \frac{ {{Tb}}^4 - {{T0}}^4 }{ {{Tv}}^4 - {{T0}}^4 } \approx {{P}} \times \frac{ {{xb}} }{ {{xv}} } \approx {{Qr}}\,\text{W}$$

  (You could get the emissivity from the chamber run first and use that. It comes to the same thing.) The air took the rest, ${{P}} - {{Qr}} = {{Qc}}\,\text{W}$, over a difference of ${{dT}}\,\text{K}$:

  $$h = \frac{ {{Qc}} }{ {{A}} \times {{dT}} } \approx {{h:3}}\,\text{W/(m}^2\text{·K)}$$

  That's a believable figure for gently moving air. Leave the radiation out and you'd have reported ${{h1:3}}$, and the model would then count it twice.
```

:::recap
- The heat rate $\dot Q$ (watts) and the heat flux $q = \dot Q/A$ (W/m²) say how fast heat moves, which thermodynamics alone doesn't tell us.
- Conduction: $\dot Q = kA\,\Delta T/L$. Convection: $\dot Q = hA\,(T_s - T_\infty)$. Radiation: $q = \varepsilon\sigma T^4$.
- $k$ belongs to the material, $h$ to a whole flow situation, and $\varepsilon$ to the surface. Typical values of $h$ run from 5 to over 10,000 W/(m²·K).
- Conduction and convection depend on $\Delta T$. Radiation depends on the absolute temperature to the fourth power, so it must be computed in kelvin, and it dominates when things are hot.
- In vacuum only conduction through structure and radiation remain, and radiation is the only route to space. The next lesson [puts resistances in series](lesson:thermal-circuits).
:::
