---
id: radiators-heat-rejection
title: Radiators and Heat Rejection
summary: Nearly every watt a spacecraft uses ends up as heat that has to leave as infrared radiation. How big the radiator must be, why a hotter one is so much smaller, and how the heat gets out to it.
minutes: 33
prereqs:
  - radiation-space
  - thermal-circuits
exercises:
  - radiation-space
objectives:
  - Size a radiator for a heat load and operating temperature
  - Explain why a hotter radiator is much smaller, and what limits its temperature
  - Describe heat pipes and pumped fluid loops
  - Estimate radiator area and mass per kilowatt
terms:
  - radiator
  - heat-pipe
  - pumped-fluid-loop
  - sink-temperature
  - heat-rejection
  - radiator-areal-density
notes: "A = Q / (ε σ (T⁴ − T_sink⁴)) per radiating side. ISS: ~70 kW rejected with ~450 m². At 300 K a
  two-sided radiator rejects ≈ 0.8 kW/m². Sets up the orbital data center study. Widget: radiator sizing with
  temperature, emissivity, sides, sink temperature."
---

Every watt of electrical power a spacecraft uses ends up as heat. It doesn't matter whether the watt went into a processor, a heater, a pump or a motor: once it has done its job it's warmth somewhere in the vehicle, and it has to go somewhere. (The one exception is power that's sent away from the vehicle, like the radio waves leaving an antenna or the fast exhaust of an [electric thruster](lesson:electric-propulsion).) On the ground that's easy, because there's air and water to dump it into, and the cooling towers of a large data center evaporate a great deal of water doing exactly that. In space there's neither air nor water. A spacecraft is in effect a vacuum flask, and every joule released inside it stays there unless it leaves as infrared radiation.

The International Space Station gets rid of something like 70 kW this way, through radiator panels that together cover roughly 450 m², about the area of a basketball court. That's a lot of panel for 70 kW, and I'd like us to see why it takes so much. The same arithmetic settles whether a computer drawing a megawatt in orbit is a sensible idea, which is the question we come back to in [Data Centers in Orbit](lesson:orbital-data-centers).

## The radiator equation

Take one face of a panel at temperature $T$ and ask what a square meter of it sends out. We have the law for that from [the last lesson](lesson:radiation-space). The [[stefan-boltzmann-law|Stefan–Boltzmann law]] says a surface with [[emissivity]] $\varepsilon$ radiates $\varepsilon\sigma T^4$ per square meter, where $\sigma = 5.67\times10^{-8}\,\text{W/(m}^2\text{K}^4)$.

That's what leaves. But the panel is also looking at something, and whatever it looks at is radiating back at it. Suppose the surroundings behave like a [[blackbody]] at some effective temperature $T_{\text{sink}}$. Then $\sigma T_{\text{sink}}^4$ falls on each square meter, and the panel absorbs the fraction $\varepsilon$ of it, because a surface absorbs infrared exactly as well as it emits it. What the face gets rid of is the difference between what goes out and what comes in, so the net flux leaving it is

$$q = \varepsilon\,\sigma\,\big(T^4 - T_{\text{sink}}^4\big)$$

Try it on a case where we know the answer. A panel at the same temperature as its surroundings gives $q = 0$, as it must, since nothing cools by radiating to something equally warm.

The [[sink-temperature]] $T_{\text{sink}}$ is the temperature the radiator's environment appears to sit at, as seen from the radiator. Deep space is at about $3\,\text{K}$, and $3^4 = 81$ is nothing beside $300^4 = 8.1\times10^9$, so for a panel facing deep space we can drop the sink term altogether. Near the Earth it's a different matter. A radiator that sees the planet, or catches sunlight, is looking at something far warmer than $3\,\text{K}$. For a surface that views the Earth, sunlit or just glowing in the infrared, effective sinks of order $200$ to $250\,\text{K}$ are not unusual, and designers turn their radiators to keep the sink as cold as they can.

Now let's size the panel. Once things have settled down, the panel has to shed exactly the heat that's delivered to it. If it shed less, the heat would pile up and the temperature would climb, and if it shed more the temperature would fall, so in the steady state the two are equal. Each face of area $A$ sheds a net $qA$ watts. A panel has $n$ faces that radiate: $n = 1$ if one face is insulated or sunlit, and $n = 2$ if both look at space. So the panel sheds $n\,q\,A$ in all. Set that equal to the heat load $\dot Q$,

$$\dot Q = n\,\varepsilon\,\sigma\,\big(T^4 - T_{\text{sink}}^4\big)\,A$$

and divide both sides by everything that multiplies $A$:

:::key[Radiator sizing]
$$A = \frac{\dot Q}{n\,\varepsilon\,\sigma\,\big(T^4 - T_{\text{sink}}^4\big)}$$

Here $A$ is the area of the panel itself, its length times its width; if a second face radiates too, $n$ takes care of it. A [[radiator]] works only because it's hotter than its sink, and this equation says how much of it has to be built.
:::

:::think
A radiator at $300\,\text{K}$ with $\varepsilon = 0.85$ faces deep space. How many watts does one square meter of one face reject? Of two faces? Guess first, then work it out, and compare the answer with the heat a fan-cooled laptop has to get rid of.

---
One face rejects $0.85 \times 5.67\times10^{-8} \times 300^4 = 0.85 \times 459 \approx 390\,\text{W/m}^2$. The $3\,\text{K}$ sink changes this by about one part in $10^8$, so we were right to drop it. Two faces reject about $780\,\text{W/m}^2$, and a slightly better emissivity adds a few percent, so a two-sided panel at room temperature gets rid of about $0.8\,\text{kW}$ per square meter.

That's the same order as the sunlight falling on a square meter at the Earth's distance (1.36 kW). A laptop dissipating $50\,\text{W}$ needs $0.06\,\text{m}^2$ of such a panel, about the size of a sheet of paper, which sounds harmless. But a $1\,\text{MW}$ computer needs more than a thousand square meters. The heat is made all through the volume of the machine and it can leave only through a surface, so heat rejection scales with area and not with volume, and that's why it ends up driving the design of any high-power spacecraft.
:::

Let's check this against the ISS. Roughly $70\,\text{kW}$ over roughly $450\,\text{m}^2$ is about $155\,\text{W/m}^2$ of panel, and we just worked out $780\,\text{W/m}^2$ for a two-sided panel at $300\,\text{K}$. The station manages a fifth of that. Is the equation wrong?

It isn't, but our panel was an ideal one, and the station's falls short of it in three ways. The coolant in its radiators isn't hot: the loops run near room temperature or somewhat below it. Its radiators don't look out on deep space alone, so the sink they see is a warm one. And a long panel isn't all at one temperature, because the coolant gives up heat as it flows along, so the far end is colder than the inlet and radiates less. I should add that the ISS figures come from public descriptions and are approximate, including what exactly the 450 m² counts. Take them for scale and not for design.

```problem
id: radiator-area
level: 1
quick: true
params:
  Q: {range: [5, 200], step: 5}
  T: {range: [280, 360], step: 10}
  eps: {range: [0.7, 0.95], step: 0.05}
  n: {choice: [1, 2]}
  Ts: {choice: [3, 200]}
derived:
  flux: n * eps * sigma_sb * (T^4 - Ts^4)
  A: Q * 1000 / flux
prompts:
  - |
    A spacecraft has to reject ${{Q}}\,\text{kW}$ with a radiator at ${{T}}\,\text{K}$ and emissivity ${{eps}}$, radiating from ${{n}}$ face(s), with an effective sink at ${{Ts}}\,\text{K}$. What panel area does it need?
  - |
    How many square meters of radiator panel does it take to reject ${{Q}}\,\text{kW}$ at ${{T}}\,\text{K}$ if $\varepsilon = {{eps}}$, the panel radiates from ${{n}}$ face(s) and the sink temperature is ${{Ts}}\,\text{K}$?
answer: A
unit: m²
tolerance: 0.02
hint: Start with the net flux that leaves each square meter of panel, $n\varepsilon\sigma(T^4 - T_{\text{sink}}^4)$.
solution: |
  First find what one square meter of panel gets rid of, counting all its radiating faces:

  $$\begin{aligned} q &= n\,\varepsilon\,\sigma\,(T^4 - T_{\text{sink}}^4) \\ &= {{n}} \times {{eps}} \times 5.67\times10^{-8} \times \big({{T}}^4 - {{Ts}}^4\big) \\ &\approx {{flux:4}}\,\text{W/m}^2 \end{aligned}$$

  The load is in kilowatts, so turn it into watts and divide by that flux to get the area:

  $$A = \frac{\dot Q}{q} = \frac{ {{Q}}\times10^3 }{ {{flux:4}} } \approx {{A:3}}\,\text{m}^2$$
```

## Why hotter radiators are so much smaller

Look at how the temperature comes into the flux, $q = \varepsilon\sigma(T^4 - T_{\text{sink}}^4)$. It's raised to the fourth power, and a fourth power is steep. Go from $300\,\text{K}$ to $350\,\text{K}$ and the temperature has gone up by $17\%$, but the flux has gone up by a factor of $(350/300)^4 = 1.85$, so the area we need is nearly halved. Here's what that does to a $100\,\text{kW}$ load on a two-sided panel with $\varepsilon = 0.85$ and a deep-space sink:

| $T$ (K) | Flux per two-sided $\text{m}^2$ | Area for 100 kW |
|:--:|:--:|:--:|
| 280 | 0.59 kW | 169 m² |
| 300 | 0.78 kW | 128 m² |
| 350 | 1.45 kW | 69 m² |
| 400 | 2.47 kW | 41 m² |

A hundred and twenty kelvin takes the panel from 169 m² down to 41. So why not run radiators at $600\,\text{K}$ and make them tiny? Two things get in the way.

The first is that the heat has to reach the radiator, and heat only flows downhill in temperature. The things we're cooling can't run hot. A processor needs its junction below perhaps $360$ to $380\,\text{K}$, and batteries and crew cabins want to be cooler still. The coolant has to sit below the source, by the temperature drop across every thermal resistance on the way, and the radiator can be no hotter than the coolant.

There is a way around that, which is a heat pump: a machine that lifts heat from a cold source and delivers it to a hotter radiator. But it needs work to do it, and the work turns into heat as well, so there's now more to reject than we started with. The least work it could possibly take is set by the Carnot limit from [the lesson on heat engines](lesson:thermo-processes). There we found that an engine working between $T_h$ and $T_c$ turns at most the fraction $1 - T_c/T_h$ of its heat into work, and a heat pump is that engine run backward, so at best the same fraction of the heat it delivers at $T_h$ has to be supplied as work. To deliver heat at $350\,\text{K}$ that was collected at $300\,\text{K}$, at least $1 - 300/350 = 14\%$ of what reaches the radiator is work we had to put in, and a real machine needs noticeably more.

The second is materials and mass. A hotter loop needs different fluids and different tubing, and the higher-temperature system may well weigh more.

There's also the sink to think of. What counts is $T^4 - T_{\text{sink}}^4$, and the closer the radiator's temperature comes to the sink's, the smaller that difference gets. A colder sink makes a better radiator, so the orbit and the way the panel is pointed both matter.

:::rule[Rough radiator sizing, deep-space sink]
- At $300\,\text{K}$, two sides, $\varepsilon \approx 0.85$–$0.9$: about $0.8\,\text{kW per } \text{m}^2$ of panel, or around $1.2\,\text{m}^2/\text{kW}$.
- Near $300\,\text{K}$, each $50\,\text{K}$ increase roughly doubles the flux, and each $50\,\text{K}$ decrease roughly halves it.
- A panel that's sunlit or looks at the Earth has a warm sink, and that subtracts directly from its $T^4$. Keep the panel edge-on to the Sun.
:::

```problem
id: temperature-leverage
level: 1
params:
  T1: {range: [250, 320], step: 10}
  T2: {range: [330, 450], step: 10}
derived:
  fold: (T2 / T1)^4
prompt: |
  A radiator at ${{T1}}\,\text{K}$ faces deep space. Its temperature is raised to ${{T2}}\,\text{K}$ and nothing else changes, so it needs less area for the same heat load. By what factor is the area smaller?
answer: fold
tolerance: 0.02
hint: With a sink you can neglect, the flux goes as $T^4$, and the area goes as one over the flux.
solution: |
  With the sink dropped, the flux is proportional to $T^4$, and $A = \dot Q/q$ with the same $\dot Q$ both times. So the areas are in the inverse ratio of the fluxes:

  $$\frac{A_1}{A_2} = \left(\frac{T_2}{T_1}\right)^4 = \left(\frac{ {{T2}} }{ {{T1}} }\right)^4 = {{fold:3}}$$

  That's a big cut in area for a modest rise in temperature, which is why designers run radiators as hot as the payload will let them.
```

```problem
id: radiator-temperature
level: 2
params:
  Q: {range: [30, 120], step: 10}
  A: {range: [40, 120], step: 10}
  Ts: {choice: [3, 200]}
derived:
  eps: 0.85
  n: 2
  T: (Q * 1000 / (n * eps * sigma_sb * A) + Ts^4)^0.25
prompt: |
  A two-sided radiator panel of ${{A}}\,\text{m}^2$ ($\varepsilon = 0.85$) is the largest that fits under the launch fairing. It faces a sink at ${{Ts}}\,\text{K}$. What temperature does it have to run at to reject ${{Q}}\,\text{kW}$?
answer: T
unit: K
tolerance: 0.01
hint: This time the area is given and the temperature isn't, so solve the radiator equation for $T$ instead of $A$.
solution: |
  Start from the balance $\dot Q = n\varepsilon\sigma(T^4 - T_{\text{sink}}^4)A$. Divide by $n\varepsilon\sigma A$ and move the sink term across, which leaves $T^4$ on its own:

  $$T^4 = \frac{\dot Q}{n\varepsilon\sigma A} + T_{\text{sink}}^4 = \frac{ {{Q}}\times10^3 }{2 \times 0.85 \times 5.67\times10^{-8} \times {{A}}} + {{Ts}}^4$$

  Then take the fourth root:

  $$T \approx {{T:4}}\,\text{K}$$

  If the payload can't live with coolant at that temperature, there are only two ways out: a bigger radiator or a smaller heat load.
```

```problem
id: warm-sink-penalty
level: 3
params:
  T: {range: [280, 340], step: 10}
  Ts: {choice: [200, 230, 250]}
derived:
  pen: (T^4 - 3^4) / (T^4 - Ts^4)
prompt: |
  A radiator is designed to run at ${{T}}\,\text{K}$ facing deep space ($T_{\text{sink}} = 3\,\text{K}$), but where it actually flies it sees an effective sink of ${{Ts}}\,\text{K}$. By what factor does its area have to grow to reject the same heat at the same temperature?
answer: pen
tolerance: 0.02
hint: The area goes as one over $T^4 - T_{\text{sink}}^4$.
solution: |
  In $A = \dot Q/[n\varepsilon\sigma(T^4 - T_{\text{sink}}^4)]$ the only thing that changes between the two cases is the sink, so the area is proportional to $1/(T^4 - T_{\text{sink}}^4)$, and the ratio is

  $$\frac{A_{\text{warm}}}{A_{\text{deep}}} = \frac{T^4 - 3^4}{T^4 - {{Ts}}^4} = {{pen:3}}$$

  The penalty gets worse the closer the radiator's temperature is to the sink's. That's one more reason radiators in low orbit are run as hot as possible, and why a $250\,\text{K}$ coolant loop near a warm sink is a poor arrangement.
```

## Carrying heat to the radiator

The electronics sit in the middle of the vehicle. The radiator is a big, flat panel out in the open. Something has to connect the two, and a solid bar of metal won't do, because over a meter or two even copper needs a large temperature difference to push kilowatts along it. We need something that moves heat far better than metal conducts it. In the language of [the circuits lesson](lesson:thermal-circuits), we want a very small [[thermal-resistance]] between the source and the radiator. There are two common ways to get one.

The first is to carry the heat in a moving liquid. In a [[pumped-fluid-loop]], a pump drives the liquid around and around a closed circuit. (The ISS uses water inside the crew modules and ammonia in its external loops; other fluids are used elsewhere.) The liquid picks up heat at a cold plate or a heat exchanger, flows out to the radiator panels, gives the heat up to the panel, which radiates it away, and comes back cold for more.

How much heat can such a loop carry? The liquid carries it as sensible heat, which means as a rise in its own temperature. Each kilogram that warms by $\Delta T$ has taken in $c_p\,\Delta T$ joules, where $c_p$ is the fluid's [[specific-heat]]. And $\dot m$ kilograms go past the heat source every second. Multiply the joules per kilogram by the kilograms per second and we have joules per second, which is the heat load:

$$\dot Q = \dot m\,c_p\,\Delta T$$

Here $\dot m$ is the mass flow, and $\Delta T$ is the fluid's temperature rise across the heat source (in the steady state it falls by the same amount across the radiator). For a given load we can trade one against the other. More flow means a smaller temperature rise and a radiator that's more nearly at one temperature from end to end, and we pay for it in pump power and in the mass of the plumbing.

The second way has no pump at all. A [[heat-pipe]] is a sealed tube with a small amount of fluid in it and a wick lining its wall, and the figure shows one cut open. At the hot end the liquid evaporates, and to evaporate it has to take in its [[latent-heat]]. The vapor flows down the middle of the tube to the cold end, where it condenses and hands that same heat back. That leaves liquid at the wrong end, and this is what the wick is for: capillary action draws the liquid back along it to the hot end, where it evaporates again. Nothing in there moves except the fluid. And it works in weightlessness, because capillary forces don't depend on gravity.

What makes the heat pipe so good is how small a temperature difference it needs. The heat travels as latent heat, so the vapor doesn't have to cool down to give it up. The vapor is at nearly the same pressure all along the pipe, so it condenses at nearly the temperature it boiled at, and most of the small difference that's left is lost in conducting the heat through the wall and the wet wick at each end. So a heat pipe moves a large amount of heat across a very small temperature difference, and its effective conductivity can be many times that of solid copper. They're common on satellites of every size. The equipment panels of a large communications satellite have dozens of them built in, spreading the heat from the electronics across the radiator.

::figure[Heat pipes embedded in a radiator panel, and one of them in section. Liquid boils in the wick at the hot end, the vapor carries its latent heat along the core, and it condenses at the cold end, with the wick drawing the liquid back.]{src="figures/radiators-heat-rejection-panel.svg" alt="Left: a radiator panel seen face-on, with five heat pipes running up through it from an electronics box along its lower edge. Right: one heat pipe cut lengthwise. At the hot end, the evaporator, liquid in the wick boils and absorbs latent heat; the vapor flows along the core to the cold end, the condenser, where it condenses and gives its heat to the panel; capillary action in the wick draws the liquid back."}

However good the links are, none of them is free. In circuit terms every link in the path adds a resistance: the [[contact-resistance]] at each joint, conduction through the cold plate, the film where the fluid meets its tube, and the thin panel itself, along which the heat has to spread to the parts far from any pipe. The same heat flows through all of them one after another, so their temperature drops add in series, and the radiator has to run colder than the chip by the sum. The second drawing shows a path like that.

::figure[The heat path from a chip to space. Every link is a thermal resistance with a temperature drop, so the panel runs colder than the chip by their sum, and because flux goes as T⁴ that costs radiator area.]{src="figures/radiators-heat-rejection-path.svg" alt="The heat path from a chip to space as a chain of blocks: chip at 360 K, cold plate at 345 K, coolant loop at 335 K, radiator panel at 325 K, and space. Each link in between is a thermal resistance that takes a temperature drop, so the panel ends up 35 K colder than the chip."}

What does a kelvin lost on the way cost us? The flux goes as $T^4$, so differentiate: a small change $dT$ changes $T^4$ by $d(T^4) = 4T^3\,dT$. Divide by $T^4$ to get the change as a fraction of the flux,

$$\frac{d(T^4)}{T^4} = \frac{4\,dT}{T}$$

So each kelvin costs about $4/T$ of the flux, which near $300\,\text{K}$ is roughly $1.3\%$ per kelvin. That doesn't sound like much, but there are a few tens of kelvin to lose and the losses compound. In the drawing the drops come to $35\,\text{K}$, and the panel at $325\,\text{K}$ radiates $(325/360)^4$, two thirds, of what it would at the chip's temperature. A third of the radiator's capability is spent just getting the heat to it.

```problem
id: loop-flow
level: 1
params:
  Q: {range: [10, 100], step: 10}
  dT: {range: [5, 25], step: 5}
derived:
  cp: 4186
  mdot: Q * 1000 / (cp * dT)
prompt: |
  A water loop ($c_p = 4{,}186\,\text{J/(kg·K)}$) has to carry ${{Q}}\,\text{kW}$ from a heat source to a radiator, and the water is allowed to cool by ${{dT}}\,\text{K}$ across the radiator. What mass flow of water does it need?
answer: mdot
unit: kg/s
tolerance: 0.02
solution: |
  Each kilogram of water gives up $c_p\,\Delta T$ joules as it cools across the radiator, so the loop balance is $\dot Q = \dot m\,c_p\,\Delta T$. Divide by $c_p\,\Delta T$ to get the flow, with the load in watts:

  $$\dot m = \frac{\dot Q}{c_p\,\Delta T} = \frac{ {{Q}}\times10^3 }{4{,}186 \times {{dT}}} = {{mdot:3}}\,\text{kg/s}$$

  Allow only half the temperature drop and you need twice the flow. So the loop's temperature rise isn't something we're handed. It's a design choice.
```

## Area, mass and the orbital data center

Radiators are large and light. How large, we now know how to work out. How light depends on how they're built. The mass of a radiator per square meter of panel is its [[radiator-areal-density]], and for light deployable panels, counting their fluid and structure, a representative range is a few to about ten kilograms per square meter. It depends a good deal on the design, so treat any single figure as an order of magnitude. I'll take $5\,\text{kg/m}^2$ as a placeholder. Then the $100\,\text{kW}$ two-sided panel at $300\,\text{K}$ from our table, $128\,\text{m}^2$ of it, has a mass of about $640\,\text{kg}$.

Now we can take up the question from the start. A computer in orbit that draws one megawatt has to reject $1\,\text{MW}$ of heat, all of it. With two sides, $\varepsilon = 0.85$ and a deep-space sink, a panel at $300\,\text{K}$ rejects the $780\,\text{W/m}^2$ we found earlier, so it takes $10^6/780 \approx 1{,}280\,\text{m}^2$. At $350\,\text{K}$ it takes about $690\,\text{m}^2$.

Is that big? Compare it with the other large flat thing this spacecraft needs, the solar array that supplies the megawatt in the first place. Sunlight near the Earth delivers $1{,}361\,\text{W/m}^2$ (the [[solar-constant]]), and cells of roughly $30\%$ efficiency turn about $410\,\text{W}$ of that into electricity. So $1\,\text{MW}$ needs about $2{,}450\,\text{m}^2$ of array, before we allow anything for packing and degradation. The radiator is the same scale of thing as the array: half its area at room temperature, a quarter or so if we can run it at $350\,\text{K}$.

:::warning[The claim to test]
Orbit doesn't give you free cooling. Heat can leave only by radiation, through a radiator that has to be built, launched and pointed. Space really is cold, but a cold sink helps only if there's enough surface area to reach it. So the question is whether the cost of the extra radiator and structure is outweighed by what you save from near-continuous sunlight and from not paying for land, and we'll work through that in [Data Centers in Orbit](lesson:orbital-data-centers).
:::

You can try all of this in the figure below. Set a heat load and a temperature and read off the area and mass, then give the panel a warm sink and watch every area grow, a cool panel's most of all, so that running hot is worth even more.

::widget{name="radiator-sizing"}

```problem
id: datacentre-radiator
level: 2
params:
  P: {range: [0.5, 5], step: 0.5}
  T: {range: [300, 360], step: 10}
  rho: {range: [3, 10], step: 1}
derived:
  eps: 0.9
  flux: 2 * eps * sigma_sb * T^4
  A: P * 1e6 / flux
  M: A * rho
  Mt: M / 1000
prompt: |
  A ${{P}}\,\text{MW}$ computing platform rejects all its power through a two-sided radiator ($\varepsilon = 0.9$) at ${{T}}\,\text{K}$ facing deep space (neglect the sink). The radiator panels have a mass of ${{rho}}\,\text{kg/m}^2$. What is the radiator's mass, in metric tons?
answer: M / 1000
unit: t
tolerance: 0.03
hints:
  - Get the area first, from the heat load and the two-sided flux.
  - Then multiply the area by the areal density.
solution: |
  We need the area before we can get the mass, and the flux before we can get the area. One square meter of panel, radiating from both faces, rejects $2 \times 0.9 \times 5.67\times10^{-8} \times {{T}}^4 \approx {{flux:4}}\,\text{W/m}^2$.

  Divide the load, in watts, by that flux for the area:

  $$A = \frac{ {{P}}\times10^6 }{2 \times 0.9 \times 5.67\times10^{-8} \times {{T}}^4} \approx {{A:.0f}}\,\text{m}^2$$

  Each square meter has a mass of ${{rho}}\,\text{kg}$, so the mass is ${{A:.0f}}\,\text{m}^2 \times {{rho}}\,\text{kg/m}^2 \approx {{M:3}}\,\text{kg}$, or ${{Mt:3}}\,\text{t}$. For scale, an Atlas V 401 carries about 10 metric tons to low orbit and a Falcon 9 about 17 to 23 metric tons.
```

```problem
id: radiator-vs-array
level: 3
params:
  P: {range: [0.5, 2], step: 0.5}
  T: {range: [300, 350], step: 10}
derived:
  Arad: P * 1e6 / (2 * 0.85 * sigma_sb * T^4)
  Aarr: P * 1e6 / (1361 * 0.3)
  r: Arad / Aarr
prompt: |
  A ${{P}}\,\text{MW}$ spacecraft is powered by solar arrays of $30\%$ efficiency in $1{,}361\,\text{W/m}^2$ of sunlight, and it rejects all of that power through a two-sided radiator ($\varepsilon = 0.85$, ${{T}}\,\text{K}$, deep-space sink). What is the ratio of radiator panel area to solar array area?
answer: r
tolerance: 0.03
solution: |
  Take the array first. Each square meter turns the fraction $\eta$ of the sunlight $S$ into electricity, so $A_{\text{arr}} = P/(\eta S) = {{P}}\times10^6/(0.3 \times 1{,}361) = {{Aarr:4}}\,\text{m}^2$.

  Now the radiator, which has to reject the same power from two faces with no sink to speak of: $A_{\text{rad}} = P/(2\varepsilon\sigma T^4) = {{P}}\times10^6/(2 \times 0.85 \times 5.67\times10^{-8} \times {{T}}^4) \approx {{Arad:.0f}}\,\text{m}^2$.

  The ratio is ${{Arad:.0f}}/{{Aarr:4}} \approx {{r:3}}$. So the radiator's area is a substantial fraction of the array's. On a high-power spacecraft it's a major part of the structure, and it has to be designed alongside the arrays from the start.
```

```problem
id: orbit-cooling-self
type: self
level: 3
prompts:
  - |
    A colleague says: "Space is at $3\,\text{K}$, so cooling a computer in orbit is trivial." In four or five sentences, put her right, using the radiator equation, and say why simply running the radiator hotter doesn't make the problem go away.
  - |
    Space is at $3\,\text{K}$, and yet a computer in orbit needs a large radiator. Use the radiator equation to explain why. Then say why a hotter radiator needs less area, and name two limits on how hot a spacecraft radiator can reasonably run.
rubric:
  - There is no convection or conduction to space, so every watt must leave by radiation
  - Net flux is $\varepsilon\sigma(T^4 - T_{\text{sink}}^4)$, which for a $300\,\text{K}$ panel is only a few hundred watts per square meter per face
  - So area scales with power and the radiator is large (over a hundred $\text{m}^2$ per hundred kilowatts)
  - Running hotter helps as $T^4$, but the payload (chips, crew) sets the temperature and a heat pump needs extra work
solution: |
  The sink is cold, but the only way to reach it is by radiation, and at $300\,\text{K}$ a square meter of panel rejects only a few hundred watts per face. That comes to about $1.2\,\text{m}^2$ per kilowatt for a two-sided panel in deep space, and more where the radiator sees a warm sink. Rejection scales with area, not volume, so electronics drawing megawatts need thousands of square meters of radiator. A hotter radiator does reject more heat per unit area, in proportion to $T^4$, so it can be much smaller, but the electronics have to tolerate the coolant temperature, and raising it with a heat pump costs electrical work that has to be rejected too.
```

:::recap
- Nearly everything a spacecraft consumes becomes heat, and only radiation can carry it away: $A = \dot Q/\big[n\varepsilon\sigma(T^4 - T_{\text{sink}}^4)\big]$.
- A two-sided panel at $300\,\text{K}$ rejects about $0.8\,\text{kW/m}^2$. The ISS rejects roughly $70\,\text{kW}$ with roughly $450\,\text{m}^2$, less per unit area because its loops run cool and its sink is warm.
- Flux scales as $T^4$, so hotter radiators are much smaller. The limits are what the payload tolerates and the extra work a heat pump costs.
- Pumped fluid loops ($\dot Q = \dot m c_p\Delta T$) and heat pipes carry heat to the panel. Every link in the path is a thermal resistance and costs radiator temperature.
- Radiator mass is area times areal density, a few kg/m². At $300\,\text{K}$ a megawatt needs over a thousand square meters of radiator, about half the area of the solar array that supplies it.
:::
