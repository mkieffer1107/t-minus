---
id: cryogenics
title: Cryogenic Propellants
summary: Liquid oxygen at 90 K, methane at 112 K and hydrogen at 20 K. How fast they boil away, how a tank is insulated, and how the liquid is kept where the pump can draw it.
minutes: 36
prereqs:
  - thermal-circuits
  - radiation-space
exercises:
  - thermal-circuits
objectives:
  - Compute the boil-off rate from the heat leak and the latent heat
  - Compare foam and multilayer insulation, and work out what each lets through
  - Explain subcooling (densification) and what it gains
  - Describe chill-down, settling and the problems of long-duration storage
terms:
  - boil-off
  - multilayer-insulation
  - latent-heat
  - subcooled-propellant
  - chilldown
  - zero-boil-off
  - propellant-settling
notes: "mdot_boil = Q_leak / h_fg. LOX h_fg ≈ 213 kJ/kg, CH4 ≈ 510, LH2 ≈ 446. Falcon 9 subcooled LOX (66 K) ≈
  8-10% denser. Depot implications for orbital refilling (capstone). Widget: tank in LEO with insulation
  choice → boil-off per day."
---

A launch vehicle being fueled stands in a cloud of white vapor. Frost grows on its tanks, and somewhere near the top a vent is hissing. What comes out of that vent is propellant, bought and paid for, boiling away into the air.

On the pad nobody minds much, because the tanks are topped up until the last minutes of the count. In orbit there's no supply line. A vehicle that has to wait weeks for its next burn must keep its propellant cold and liquid all that time, and keep it at the outlet, where the pump can draw it.

We put up with this because liquid oxygen, methane and hydrogen give the best performance of any chemical propellants in use, and they're liquids only while they're kept very cold.

## Cold liquids and latent heat

Bring a pan of water to a boil and then turn the flame up. The water doesn't get any hotter. It stays at its boiling point and boils faster, because the heat coming in is spent on turning liquid into vapor and none is left over to raise the temperature.

A cryogenic propellant sits in its tank in just that condition, all the time. Liquid oxygen (LOX) boils at $90\,\text{K}$ at atmospheric pressure, and everything around the tank is at something like $300\,\text{K}$, so heat is always getting in, and whatever gets in boils some of the liquid. The energy it takes to turn one kilogram of a liquid into vapor is its [[latent-heat|latent heat]] of vaporization, written $h_{fg}$. For oxygen it's $213\,\text{kJ/kg}$.

The heat gets in by every path there is, and the drawing shows them: radiation and conduction through the insulation, conduction along the struts that hold the tank up, and along every pipe and wire that enters it.

::figure[A cryogenic tank in section. Heat leaks in through the insulation, along the supports and along the pipes. It boils liquid, and the vapor collects in the ullage space until the vent lets it out.]{src="figures/cryogenics-tank.svg" alt="Cross-section of an insulated cryogenic tank. Liquid fills the lower part and vapor the ullage space above it. The wall is wrapped in a blanket of many thin layers. Heat-leak arrows point inward through the blanket, along two support struts and along the feed line at the bottom. A vent valve at the top releases boil-off vapor."}

Call the total of those paths $\dot Q_{\text{leak}}$, in watts, which is joules per second. Once things are steady, all of it goes into boiling propellant. Each second $\dot Q_{\text{leak}}$ joules arrive, and each kilogram needs $h_{fg}$ of them before it's vapor, so the mass boiled each second is one divided by the other:

$$\dot m_{\text{boil}} = \frac{\dot Q_{\text{leak}}}{h_{fg}}$$

This is the [[boil-off]] rate. Try it on a single watt leaking into liquid oxygen. That's $1/213{,}000\,\text{kg/s}$, a few milligrams a second, which sounds like nothing until you multiply by the $86{,}400$ seconds in a day and get $0.41\,\text{kg}$.

The vapor collects in the gas space above the liquid, called the ullage, and unless it's vented the pressure in the tank climbs. That's the hissing vent on the pad.

Here are the three propellants side by side, each at its boiling point at 1 atm.

| Propellant | Boils at | Density (kg/m³) | $h_{fg}$ (kJ/kg) |
|:--|:--:|:--:|:--:|
| Liquid oxygen (LOX) | 90 K | 1,141 | 213 |
| Liquid methane | 112 K | 422 | 510 |
| Liquid hydrogen (LH₂) | 20 K | 71 | 446 |

:::think
Going by the last column, a watt of leak boils less than half as many kilograms of hydrogen as of oxygen. So why is hydrogen known as the hard one to store? The other two columns have the answer.

---

Per watt, hydrogen and methane do lose less mass each second than oxygen, because each kilogram absorbs more energy before it boils. That's the only column in hydrogen's favor.

Liquid hydrogen is a sixteenth as dense as liquid oxygen, so a tank of a given size holds a sixteenth of the mass, and the same leak takes a far larger fraction of what's in it. And hydrogen at $20\,\text{K}$ is $280\,\text{K}$ below the warm surroundings, against $210\,\text{K}$ for oxygen, so the leak into its tank is larger in the first place.
:::

```problem
id: boiloff-rate
level: 1
quick: true
cases:
  - {liq: "liquid oxygen", hfg: 213000}
  - {liq: "liquid methane", hfg: 510000}
  - {liq: "liquid hydrogen", hfg: 446000}
params:
  Q: {range: [100, 2000], step: 100}
derived:
  mday: Q * 86400 / hfg
prompt: |
  Heat leaks into a tank of {{liq}} ($h_{fg} = {{hfg}}\,\text{J/kg}$) at a steady ${{Q}}\,\text{W}$. How many kilograms boil off per day?
answer: mday
unit: kg/day
tolerance: 0.02
hint: The boil-off rate is $\dot Q/h_{fg}$, which comes out in kg/s. A day has $86{,}400$ seconds.
solution: |
  Every joule that leaks in goes into boiling liquid, and each kilogram takes $h_{fg}$ joules, so the mass boiled each second is

  $$\dot m = \frac{\dot Q}{h_{fg}} = \frac{ {{Q}} }{ {{hfg}} } \,\text{kg/s}$$

  That's a rate per second and we were asked for a day, so multiply by the seconds in a day: $\dot m \times 86{,}400 = {{mday:4}}\,\text{kg}$.
```

## Keeping the heat out with foam

[Thermal Circuits](lesson:thermal-circuits) already told us what to do about a heat flow we don't want, which is to put a [[thermal-resistance|resistance]] in its path. For a tank standing in air that's a thick layer of rigid or spray-on foam, with $k \approx 0.03\,\text{W/(m·K)}$, and many large tanks launched from the ground are covered in it, hydrogen tanks above all. (The orange of the Space Shuttle's external tank was its foam.)

How well does it do? In that lesson, conduction through a slab of thickness $L$ and area $A$ was $\dot Q = kA\,\Delta T/L$. Divide by the area and we have the flux through each square meter, $q = k\,\Delta T/L$. Take a $50\,\text{mm}$ layer between air at $300\,\text{K}$ and liquid oxygen at $90\,\text{K}$:

$$q = \frac{0.03 \times (300 - 90)}{0.050} = 126\,\text{W/m}^2$$

At $126\,\text{W/m}^2$, a tank with $50\,\text{m}^2$ of surface takes in $6{,}300\,\text{W}$. Put that through $\dot m = \dot Q/h_{fg}$ and it's $6{,}300/213{,}000 \approx 0.030\,\text{kg/s}$, which over a day comes to about $2.6$ metric tons of LOX. That's acceptable for a few hours on the pad and far too much for a week in orbit.

Foam has other drawbacks in space. It adds mass, it can crack or shed under thermal cycling and vibration, and the gas in its cells leaks out in vacuum and changes its properties.

```problem
id: foam-ground-boiloff
level: 2
cases:
  - {liq: "LOX", Tc: 90, hfg: 213000}
  - {liq: "liquid methane", Tc: 112, hfg: 510000}
  - {liq: "liquid hydrogen", Tc: 20, hfg: 446000}
params:
  A: {range: [20, 200], step: 10}
  Lmm: {range: [30, 100], step: 10}
derived:
  q: 0.03 * (300 - Tc) / (Lmm / 1000)
  Q: q * A
  mh: Q / hfg * 3600
prompt: |
  A ground tank of {{liq}} ($T = {{Tc}}\,\text{K}$, $h_{fg} = {{hfg}}\,\text{J/kg}$) has ${{A}}\,\text{m}^2$ of surface covered by ${{Lmm}}\,\text{mm}$ of foam ($k = 0.03\,\text{W/(m·K)}$) and stands in $300\,\text{K}$ air. Ignoring the surface films, how many kilograms boil off per hour?
answer: mh
unit: kg/h
tolerance: 0.03
hint: Work in three steps. The heat flux through the foam is $q = k\Delta T/L$, the heat rate is $\dot Q = qA$, and the boil-off is $\dot Q/h_{fg}$.
solution: |
  First the flux through each square meter of foam, from the conduction law with the thickness in meters: $q = 0.03 \times (300 - {{Tc}})/({{Lmm}}\times10^{-3}) = {{q}}\,\text{W/m}^2$.

  Multiply by the area to get the whole leak: $\dot Q = qA = {{q}} \times {{A}} \approx {{Q}}\,\text{W}$.

  All of that goes into boiling liquid. Dividing by the latent heat gives kilograms per second, and an hour has $3{,}600$ seconds, so the boil-off is $({{Q}}/{{hfg}}) \times 3{,}600 \approx {{mh:3}}\,\text{kg/h}$.
```

## Multilayer insulation

In vacuum something much better than foam becomes possible. There's no gas to conduct heat, so across an empty gap heat can travel only by radiation, and radiation can be turned back with a mirror. [[multilayer-insulation|Multilayer insulation]], MLI, is a blanket of 20 to 100 thin layers of aluminized film, held apart by netting of low conductivity. Each film is a thin shield that radiates to the next.

How much heat gets through such a blanket? Start with one gap. The films are close together, so a gap is two large parallel surfaces facing each other, and we can follow the radiation back and forth between them, as in the drawing.

::figure[Radiation bouncing in the gap between two parallel shields of emissivity ε. Each surface absorbs a fraction ε of what reaches it and reflects the rest, so the beam sent out by one shield is absorbed a bit at a time on successive passes.]{src="figures/cryogenics-shields.svg" alt="Two parallel plates, the warmer at T1 on the left and the colder at T2 on the right. A beam leaves the left plate and zigzags between them. At each arrival a fraction epsilon is absorbed and a fraction one minus epsilon reflected, so the beam weakens on each pass: epsilon is absorbed by the right plate first, then epsilon times (1 minus epsilon) squared, and so on."}

Give both surfaces the same [[emissivity]] $\varepsilon$. For an opaque gray surface, which is what [Radiative Balance in Space](lesson:radiation-space) taught us to assume, that one number does two jobs. The surface emits $\varepsilon\sigma T^4$ from each square meter (the [[stefan-boltzmann-law|Stefan–Boltzmann law]]), and of any radiation that lands on it, it absorbs the fraction $\varepsilon$ and reflects the rest, $1-\varepsilon$.

Now follow what surface 1 emits. It crosses to surface 2, which absorbs a fraction $\varepsilon$ and sends $1-\varepsilon$ back. Surface 1 reflects $1-\varepsilon$ of that returning beam, so a fraction $(1-\varepsilon)^2$ of the original arrives at surface 2 a second time, and again surface 2 absorbs $\varepsilon$ of what arrives. Each round trip costs the beam another factor of $(1-\varepsilon)^2$. So the fraction that ends up in surface 2 is a geometric series with that ratio, and the sum of $1 + x + x^2 + \cdots$ is $1/(1-x)$:

$$\begin{gathered} \varepsilon\big[1 + (1-\varepsilon)^2 + (1-\varepsilon)^4 + \cdots\big] \\ = \frac{\varepsilon}{1 - (1-\varepsilon)^2} = \frac{1}{2-\varepsilon} \end{gathered}$$

The last step comes from multiplying out the denominator: $1 - (1-\varepsilon)^2 = 2\varepsilon - \varepsilon^2 = \varepsilon(2-\varepsilon)$, and the $\varepsilon$ cancels.

Surface 1 emits $\varepsilon\sigma T_1^4$, and the fraction $1/(2-\varepsilon)$ of that ends up in surface 2, so surface 1 delivers $\varepsilon\sigma T_1^4/(2-\varepsilon)$ to surface 2. Run the same argument the other way and surface 2 delivers $\varepsilon\sigma T_2^4/(2-\varepsilon)$ to surface 1. The net flux across the gap is the difference:

$$q_{\text{gap}} = \frac{\varepsilon}{2-\varepsilon}\,\sigma\,(T_1^4 - T_2^4)$$

Two checks. Black surfaces, $\varepsilon = 1$, give $\sigma(T_1^4 - T_2^4)$, as they must. For shiny surfaces, $\varepsilon \ll 1$, the factor is close to $\varepsilon/2$. The $\varepsilon$ is there because a shiny surface emits poorly. The one half is the series: what it emits rattles between two equally poor absorbers until one of them takes it, and it's nearly an even bet which.

## A stack of shields

A blanket has many gaps, one after another, and the films in the middle aren't connected to anything. Each one floats at whatever temperature makes the heat it receives from its warmer neighbor equal to the heat it passes on to its colder one. So in the steady state the same flux $q$ crosses every gap in the stack.

Number the surfaces from the hot wall, at $T_0 = T_{\text{hot}}$, through the $N$ floating shields, to the cold wall at $T_{N+1} = T_{\text{cold}}$. That makes $N+1$ gaps. Solve the gap equation for the temperature term and each gap gives

$$T_i^4 - T_{i+1}^4 = q\,\frac{2-\varepsilon}{\varepsilon\sigma}$$

with the same right-hand side every time. We don't know the shield temperatures, and we don't need them. Add up all $N+1$ of these equations. On the left, each intermediate $T_i^4$ appears once with a plus sign and once with a minus, so they cancel in pairs and only the two ends survive:

$$T_{\text{hot}}^4 - T_{\text{cold}}^4 = (N+1)\,q\,\frac{2-\varepsilon}{\varepsilon\sigma}$$

Solve for $q$:

$$q = \frac{1}{N+1}\cdot\frac{\varepsilon}{2-\varepsilon}\,\sigma\,\big(T_{\text{hot}}^4 - T_{\text{cold}}^4\big)$$

So $N$ floating shields, which make $N+1$ gaps, cut the flux of a single gap by a factor of $N+1$. It's the series circuit again: each shield we slip in adds one more resistor to the radiative chain.

:::think
With $\varepsilon = 0.05$ (aluminized film) between $300\,\text{K}$ and $90\,\text{K}$, the factor $\sigma(T_h^4 - T_c^4)$ is $456\,\text{W/m}^2$. What flux does a single gap carry, and what do $20$ shields achieve?

---
One gap carries $\dfrac{0.05}{1.95} \times 456 \approx 11.7\,\text{W/m}^2$. With $N = 20$ we divide by $21$ and get about $0.56\,\text{W/m}^2$.

That's roughly $200$ times better than the foam wall, from a blanket about a centimeter thick. I should say that real blankets don't reach the ideal figure. Seams, fasteners, supports, penetrations, layers squeezed together and gas trapped between them all raise the heat that gets through by a factor of several, so real tank blankets are typically quoted at a few watts per square meter or below. That number depends on the design, and it should be checked against measured data.
:::

All of this holds only in vacuum. On the ground there's gas between the layers, the gas conducts heat straight past the shields, and the blanket's performance collapses. So a vehicle that launches from the Earth and wants MLI in orbit has to protect the blanket during the ascent, and on a tank full of cold propellant it also has to keep air from condensing inside the layers.

Rocket stages whose short lives are spent in the atmosphere use foam, or leave an oxygen tank bare and let it frost over. Propellant depots and long-duration upper stages use MLI, with sunshades added where direct sunlight is a large part of the load, and sometimes vapor-cooled shields, which use the cold boil-off gas to catch part of the leak on its way in.

```problem
id: mli-flux
level: 2
cases:
  - {liq: "LOX", Tc: 90}
  - {liq: "liquid hydrogen", Tc: 20}
params:
  N: {int: [5, 40]}
  eps: {choice: [0.03, 0.05, 0.08]}
derived:
  g: eps / (2 - eps)
  q: g * sigma_sb * (300^4 - Tc^4) / (N + 1)
prompt: |
  An ideal MLI blanket with ${{N}}$ floating shields of emissivity ${{eps}}$ separates a $300\,\text{K}$ environment from a tank of {{liq}} at ${{Tc}}\,\text{K}$. What heat flux does the ideal blanket pass? (Use $\varepsilon/(2-\varepsilon)$ for each gap.)
answer: q
unit: W/m²
tolerance: 0.03
hints:
  - $N$ shields make $N + 1$ gaps in series, and the same flux crosses each one.
  - With $T_h = 300$ and $T_c$ given, work out $\sigma(T_h^4 - T_c^4)$ first.
solution: |
  Start with the factor that one gap between two shiny surfaces contributes: $\varepsilon/(2-\varepsilon) = {{eps}}/(2 - {{eps}}) = {{g}}$.

  That factor times $\sigma(T_h^4 - T_c^4)$ is what a single gap would pass. The ${{N}}$ shields make ${{N}} + 1$ gaps in series, so we divide by that:

  $$q = \frac{ {{g}} \times 5.67\times10^{-8} \times (300^4 - {{Tc}}^4) }{ {{N}} + 1 } \approx {{q:3}}\,\text{W/m}^2$$

  This is the ideal value, for a perfectly clean blanket. Installed blankets typically pass several times more.
```

## Subcooling: colder liquid is denser

So far the propellant has been sitting right at its boiling point. It doesn't have to. A liquid chilled below its normal boiling point is a [[subcooled-propellant|subcooled propellant]]. It has to absorb heat and warm up before it can start to boil, and it's denser.

Liquid oxygen at $66\,\text{K}$ has a density of roughly $1{,}250\,\text{kg/m}^3$, about $10\%$ more than the $1{,}141$ it has at its normal boiling point. SpaceX has publicly described chilling the Falcon 9's liquid oxygen to around $66\,\text{K}$ (and its kerosene to a low temperature as well), for a gain in oxidizer density of order $8$ to $10\%$. Take those figures as approximate.

Density matters because the volume of a rocket's tanks is fixed. Colder, denser propellant puts more mass into the same volume, so the same tank holds more propellant and the vehicle gets more $\Delta v$, or else a smaller tank does the same job.

There's a price. The propellant now sits further below the temperature of its surroundings, so heat leaks in faster. And it warms up all through the countdown, so it has to be loaded as late as possible and kept topped up. Subcooling also adds margin against the liquid boiling at the pump inlet, which is the cavitation we met in [Turbopumps, Tanks and Feed Systems](lesson:turbopumps-feed).

```problem
id: subcool-gain
level: 1
params:
  V: {range: [100, 400], step: 20}
  rho1: {range: [1180, 1260], step: 20}
derived:
  rho0: 1141
  dm: V * (rho1 - rho0)
  pct: 100 * (rho1 - rho0) / rho0
prompt: |
  A LOX tank has a volume of ${{V}}\,\text{m}^3$. Chilling the oxygen from its boiling-point density of $1{,}141\,\text{kg/m}^3$ to ${{rho1}}\,\text{kg/m}^3$ lets the tank hold more. How many extra kilograms of oxygen fit in the same tank?
answer: dm
unit: kg
tolerance: 0.02
solution: |
  The tank's volume doesn't change, so the extra mass is that volume times the change in density:

  $$\Delta m = V\,(\rho_1 - \rho_0) = {{V}} \times ({{rho1}} - 1{,}141) = {{dm}}\,\text{kg}$$

  That's a ${{pct:3}}\%$ gain in propellant mass with no change to the tank.
```

## Chill-down and settling

Insulation deals with the heat that leaks in from outside. There's another source that's easy to overlook, and it's the hardware itself. A warm pipe, pump or tank that meets liquid oxygen first has to be cooled to the liquid's temperature, and every joule the metal gives up boils propellant. This is [[chilldown|chill-down]], and it costs more propellant than you'd guess.

Take the stainless-steel propellant line we met in [Thermal Circuits](lesson:thermal-circuits), which weighed $7.2\,\text{kg/m}$, with a mean specific heat of $c \approx 400\,\text{J/(kg·K)}$. Cooling a mass $m$ of it by $\Delta T$ releases $mc\,\Delta T$ joules, and each kilogram of oxygen that boils carries off $h_{fg}$. From $293\,\text{K}$ to $90\,\text{K}$ is a drop of $203\,\text{K}$, so the oxygen boiled by each meter of line is

$$\frac{m\,c\,\Delta T}{h_{fg}} = \frac{7.2 \times 400 \times 203}{213{,}000} \approx 2.7\,\text{kg}$$

That's an upper bound. The vapor that boils off is still cold, and as it flows on down the warm line it carries away more heat while it warms, so the real consumption is lower. Chill-down is done deliberately, often by bleeding a little propellant through the line. In orbit the vented vapor has to be disposed of somewhere.

In orbit there's also no "down". A weightless liquid wanders about the tank under surface tension, and vapor can come to rest over the outlet, so that a pump draws vapor (and a vent throws away liquid).

The cure is [[propellant-settling|propellant settling]]: give the vehicle a small, deliberate acceleration and the liquid collects at the outlet end, as it did on the ground. That can be a short thruster firing before an engine restart (an ullage burn) or a sustained low acceleration, and it doesn't take much. Accelerations orders of magnitude below $1\,g$ are enough for a large tank, and capillary devices can hold liquid at the outlet with no thrust at all. Settling, and moving propellant from one vehicle to another, are central to [Orbital Refilling](lesson:orbital-refilling).

```problem
id: chilldown-propellant
level: 2
cases:
  - {liq: "LOX", Tc: 90, hfg: 213000}
  - {liq: "liquid methane", Tc: 112, hfg: 510000}
params:
  M: {range: [50, 500], step: 50}
derived:
  c: 400
  mb: M * c * (293 - Tc) / hfg
prompt: |
  ${{M}}\,\text{kg}$ of stainless-steel plumbing ($c \approx 400\,\text{J/(kg·K)}$) at $293\,\text{K}$ is chilled by {{liq}} at ${{Tc}}\,\text{K}$ ($h_{fg} = {{hfg}}\,\text{J/kg}$). Counting only latent heat, what is the largest mass of propellant that can be boiled away?
answer: mb
unit: kg
tolerance: 0.03
solution: |
  The steel has to come down from $293\,\text{K}$ to the liquid's temperature, and the heat it gives up on the way is $m c \Delta T = {{M}} \times 400 \times (293 - {{Tc}})\,\text{J}$.

  Each kilogram of propellant that boils takes away $h_{fg}$ joules, so dividing the heat by $h_{fg}$ gives the mass boiled: $m_b = {{mb:3}}\,\text{kg}$.

  The vapor carries off more heat as it warms, so the true loss is smaller. Counting latent heat alone gives the upper bound.
```

## Storing it for months

On a mission that lasts weeks or months, what matters is the leak added up over the whole time, so let's ask what fraction of the load a tank loses each day. A leak $\dot Q$ boils $\dot Q \times 86{,}400/h_{fg}$ kilograms in a day, and the tank holds $\rho V$ kilograms, so

$$\text{fraction per day} = \frac{\dot Q\times 86{,}400}{h_{fg}\,\rho\,V}$$

Look at how this depends on the size of the tank. The leak comes in through the surface, whose area grows as $V^{2/3}$, while the mass stored grows as $V$, so a larger tank loses a smaller fraction. For a sphere of radius $r$ whose insulation passes a flux $q$, the leak is $q \times 4\pi r^2$ and the volume is $\tfrac43\pi r^3$, so the fraction per day is $3q \times 86{,}400/(r\,h_{fg}\,\rho)$. Double the radius and the daily fraction halves, which is one reason depot designs favor large tanks.

The product $h_{fg}\,\rho$ underneath is the energy needed to boil a cubic meter of the liquid, and for hydrogen it's about an eighth of what it is for oxygen. So in the same tank with the same insulation, hydrogen loses roughly eight times the fraction per day.

Beyond insulation there are two choices. We can vent the vapor and accept the loss, which is simple and wasteful. Or we can add a cryocooler, a refrigerator that lifts the leak heat back out of the tank so that nothing boils, which is [[zero-boil-off]] storage.

Thermodynamics sets the least it can cost. A refrigerator that lifts heat $\dot Q$ out at a cold temperature $T_c$ and rejects it at a warm temperature $T_h$ needs at least

$$W_{\min} = \dot Q\,\frac{T_h - T_c}{T_c}$$

of work (the Carnot limit, from [the lesson on heat engines](lesson:thermo-processes)). Put numbers in with $T_h = 300\,\text{K}$. For oxygen at $90\,\text{K}$ the ratio is $210/90$, about $2.3\,\text{W}$ of work for every watt lifted. For hydrogen at $20\,\text{K}$ it's $280/20$, which is $14\,\text{W}$ for every watt, and that's the ideal. Real cryocoolers reach perhaps $10$ to $20\%$ of the ideal, so they need five to ten times as much. The work, together with the heat that was lifted, still has to be rejected by a [radiator](lesson:radiators-heat-rejection).

```problem
id: fraction-per-day
level: 3
cases:
  - {liq: "LOX", hfg: 213000, rho: 1141}
  - {liq: "liquid methane", hfg: 510000, rho: 422}
  - {liq: "liquid hydrogen", hfg: 446000, rho: 70.8}
params:
  r: {range: [1, 4], step: 0.5}
  q: {range: [1, 5], step: 0.5}
derived:
  A: 4 * pi * r^2
  V: 4 / 3 * pi * r^3
  Q: q * A
  frac: 100 * Q * 86400 / (hfg * rho * V)
prompt: |
  A spherical tank of radius ${{r}}\,\text{m}$ holds {{liq}} ($\rho = {{rho}}\,\text{kg/m}^3$, $h_{fg} = {{hfg}}\,\text{J/kg}$). Its insulation leaks a heat flux of ${{q}}\,\text{W/m}^2$. What percentage of the propellant boils off per day?
answer: frac
unit: "%/day"
tolerance: 0.03
hints:
  - The leak comes in through the surface, so $\dot Q = q\,4\pi r^2$. The propellant mass is $\rho\,\tfrac43\pi r^3$.
  - The mass boiled in a day is $\dot Q \times 86{,}400/h_{fg}$. Divide it by the mass in the tank.
solution: |
  The leak comes in through the surface and the propellant fills the volume, so we need both. The area is $A = 4\pi r^2 = {{A:4}}\,\text{m}^2$ and the volume is $V = \tfrac43\pi r^3 = {{V:4}}\,\text{m}^3$, so the leak is $\dot Q = qA = {{q}} \times 4\pi \times {{r}}^2 = {{Q:4}}\,\text{W}$.

  The mass boiled in a day is $\dot Q \times 86{,}400/h_{fg}$, and the tank holds $\rho V$. Their ratio is the fraction lost:

  $$\frac{\dot Q \times 86{,}400}{h_{fg}\,\rho\,V} = \frac{ {{Q:4}} \times 86{,}400}{ {{hfg}} \times {{rho}} \times {{V:4}} } \approx {{frac:3}}\%\text{ per day}$$

  For the same tank and the same flux, hydrogen loses roughly eight times the daily fraction that oxygen does, because its density is so low. In symbols the fraction per day is $3q\times 86{,}400/(r\,h_{fg}\rho)$, which falls as the radius grows, so larger tanks lose a smaller fraction.
```

```problem
id: zbo-power
level: 2
cases:
  - {liq: "LOX", Tc: 90}
  - {liq: "liquid methane", Tc: 112}
  - {liq: "liquid hydrogen", Tc: 20}
params:
  Q: {range: [20, 200], step: 20}
  eta: {range: [0.1, 0.25], step: 0.05}
derived:
  cop: eta * Tc / (300 - Tc)
  W: Q / cop
prompt: |
  A zero-boil-off cryocooler must remove ${{Q}}\,\text{W}$ of leak heat from a tank of {{liq}} at ${{Tc}}\,\text{K}$ and reject it at $300\,\text{K}$. It achieves ${{eta}}$ of the Carnot limit. What electrical power does it need?
answer: W
unit: W
tolerance: 0.03
hints:
  - A refrigerator's coefficient of performance (COP) is the heat it lifts divided by the work it takes. The Carnot value is $T_c/(T_h - T_c)$. Multiply it by the fraction this cooler achieves.
  - The electrical power is $\dot Q/\text{COP}$.
solution: |
  The coefficient of performance, COP, is the heat lifted per unit of work. The best possible value is the Carnot one, and this cooler reaches the fraction ${{eta}}$ of it:

  $$\text{COP}_{\text{Carnot}} = \frac{T_c}{T_h - T_c} = \frac{ {{Tc}} }{ 300 - {{Tc}} }, \qquad \text{COP} = {{eta}} \times \text{COP}_{\text{Carnot}} \approx {{cop:4}}$$

  The work is then the heat to be lifted divided by the COP:

  $$W = \frac{\dot Q}{\text{COP}} = \frac{ {{Q}} }{ {{cop:4}} } \approx {{W:3}}\,\text{W}$$

  Colder tanks cost far more work for each watt lifted, and all of that work has to be radiated away as well.
```

```problem
id: cryo-self
type: self
level: 2
prompts:
  - |
    Methane is often described as a good intermediate propellant for long-duration storage, between oxygen and hydrogen. Using the table of boiling points, densities and latent heats, say why hydrogen is the hardest of the three to store in orbit and why methane is easier. Then give two passive ways and one active way to reduce hydrogen's boil-off, and say what each one costs.
  - |
    A mission planner must hold LH₂ in orbit for months. Using the boiling points, densities and latent heats of the three propellants, say why hydrogen is harder to store than oxygen or methane. Then give two passive ways and one active way to reduce the boil-off, and say what each one costs.
rubric:
  - Hydrogen boils at only $20\,\text{K}$, so the temperature difference to the environment, and the leak, is largest
  - Its density is very low, so a given leak removes a much larger fraction of the mass, and tank area per kilogram is large
  - Methane boils at $112\,\text{K}$, has a high latent heat and is dense, so it loses far less per day
  - MLI and sunshades are passive (mass, seams); a cryocooler is active (power and radiator mass)
solution: |
  Hydrogen boils at $20\,\text{K}$, so heat leaks in across a larger temperature difference than for the other two. Its density is only $71\,\text{kg/m}^3$, so the same leak takes a much larger fraction of the load, and it needs big tanks with a great deal of surface area for each kilogram they hold. Methane is warmer ($112\,\text{K}$), absorbs more energy per kilogram before it boils ($510\,\text{kJ/kg}$) and is six times denser than hydrogen, so a day's leak is a far smaller fraction of what's stored.

  The passive measures are better MLI, a sunshade and low-conductivity supports, and what they cost is mass and care in installation. The active measure is a cryocooler. It can stop boil-off altogether, but it needs electrical power, and both that power and the heat it lifts need radiators. This trade is central to the design of orbital depots.
```

:::recap
- Boil-off follows from an energy balance, $\dot m = \dot Q_{\text{leak}}/h_{fg}$, with $h_{fg} \approx 213$, $510$ and $446\,\text{kJ/kg}$ for LOX, methane and LH₂.
- Foam is cheap and works well in air, but it's heavy, and in vacuum MLI does far better. A blanket of $N$ shields divides the radiative flux by $N + 1$, at the cost of careful installation and protection on the ground.
- Subcooling (LOX near $66\,\text{K}$ on the Falcon 9, about $8$ to $10\%$ denser) puts more propellant in the same tank.
- Warm hardware boils off propellant during chill-down, and in weightlessness the liquid must be settled before it's pumped.
- In long storage, larger tanks lose a smaller fraction per day, and hydrogen is the hardest to keep. Cryocoolers can stop boil-off but cost power and radiator area. See [Orbital Refilling](lesson:orbital-refilling).
:::
