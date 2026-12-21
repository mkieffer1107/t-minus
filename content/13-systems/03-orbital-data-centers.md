---
id: orbital-data-centers
title: "Data Centers in Orbit: A Systems Study"
summary: Whether computing in orbit can compete with computing on the ground, worked out from the solar array, the radiator, the mass to launch and the cost per kilowatt-year.
minutes: 40
prereqs:
  - radiators-heat-rejection
  - space-power
  - optical-comms
  - space-environment
exercises:
  - radiators-heat-rejection
  - space-power
objectives:
  - Size the solar array and radiator for a given compute power
  - Estimate the mass and number of launches required from specific power and areal density
  - Identify the dominant engineering risks, among them heat rejection, radiation, maintenance and data links
  - Build and criticize a first-order cost comparison with a terrestrial data center
terms:
  - dawn-dusk-orbit
  - power-usage-effectiveness
  - compute-power-density
  - radiation-tolerant-computing
notes: "Included as a requested topic. An honest engineering study, not advocacy: every watt in
  must be radiated out (T⁴), so radiator area ~ array area. Give a parameterized model and a widget (compute
  MW → array area, radiator area at chosen temperature, mass, launches at a chosen $/kg). State assumptions;
  show which ones dominate. Mention proposed concepts generically without endorsing claims. Widget
  orbital-datacenter. All fixed assumptions in the widget match the worked example (1 MW, 320 K, 200 K sink,
  30% cells, 100 W/kg array and computers, 5 kg/m² radiator, 25% bus, 5-year life)."
---

A large data center built for AI draws hundreds of megawatts, and the newest campuses are being planned in gigawatts. Power on that scale is hard to get. A new grid connection can take years to approve, and the communities nearby increasingly object to the power lines, the water use and the noise. So one proposal keeps coming back: put the computers in orbit, where the Sun need never set and the sky is at 3 kelvin.

Several companies and research groups have announced concepts along these lines, from single demonstration satellites up to constellations meant to reach gigawatts. I'm not going to take a side, and we don't need anyone's word for it either way. An orbital computer is a [[solar-array|solar array]], a [[radiator]] and the computers themselves, and we've already worked out how to size the first two. So we can build the model ourselves, with every assumption out in the open, and then find out which of those assumptions the answer really hangs on. There are fewer of them than you might expect, and the free sunshine and the cold sky aren't at the top of the list.

## Power in, heat out

A computer does no mechanical work to speak of, so essentially all the electrical power it draws ends up as heat in its chips and boards. On the ground that heat goes into air or water and gets carried away. In orbit there's no air or water to carry it, and the only way out is as infrared radiation from a surface. So the satellite needs two large surfaces, one to collect sunlight and one to radiate heat, and the first job is to find out how big each has to be.

Start with the power. Call the power the computers themselves draw $P_c$. They aren't the only load on board: pumps move the coolant, the attitude control keeps everything pointed, the radios run, and converting the array's power into what the chips want loses a little on the way. I'll lump all of that into an overhead of 10%, so the array has to supply

$$P_e = 1.1\,P_c$$

Data centers on the ground track the same overhead with the [[power-usage-effectiveness]], the total power the facility draws divided by the power that reaches the computing equipment. The best modern sites run at about 1.1 to 1.2 and the average is nearer 1.5, so our 10% matches the best of them.

Now the array. In [space power](lesson:space-power) we found the area it takes to deliver a power $P$,

$$A = \frac{P}{S\,\eta\,\cos\theta\,k}$$

where $S = 1{,}361\,\text{W/m}^2$ is the sunlight above the atmosphere, $\eta$ the efficiency of the cells, $\theta$ the array's tilt away from the Sun and $k$ a factor for losses and degradation. Our array is kept facing the Sun, so the cosine is 1, and it has to deliver $P_e$:

$$A_\text{arr} = \frac{P_e}{S\,\eta\,k}$$

That assumes it never goes into shadow, which takes a particular orbit, and that's the next section.

Every one of those watts has to leave again as heat. In [the radiator lesson](lesson:radiators-heat-rejection) we found that each face of a panel at temperature $T$, facing surroundings at an effective $T_\text{sink}$, gets rid of a net $\varepsilon\sigma\big(T^4 - T_\text{sink}^4\big)$ per square meter, with $\varepsilon$ the [[emissivity]] of the surface and $\sigma$ the [[stefan-boltzmann-law|Stefan–Boltzmann]] constant. A flat panel radiates from both faces, which doubles that, and dividing the heat by what each square meter rejects gives the area:

$$A_\text{rad} = \frac{P_e}{2\,\varepsilon\,\sigma\,\big(T^4 - T_\text{sink}^4\big)}$$

There are two temperatures in that, and neither is ours to choose freely. We'd like the panel as hot as possible, because of the fourth power. But the heat starts in the chips, which need their junctions kept below roughly 360–380 K, and on its way out it passes from the chip into a cold plate, from the plate into the coolant, and from the coolant through the panel. Heat only flows across each of those steps if there's a temperature drop across it, and each step costs some kelvins, so a panel averaging 300–330 K is a plausible target.

The sink isn't at 3 K either. The panel can be turned edge-on to the Sun so that no sunlight lands on its faces, but it still sees part of the warm Earth. I'll take an effective $T_\text{sink} \approx 200\,\text{K}$, a rough figure that depends on the altitude and on how the panel is turned.

Now numbers, for one megawatt of compute ($P_e = 1.1\,\text{MW}$), 30% cells, $k = 0.8$ and $\varepsilon = 0.9$. Make a guess first: which surface will be bigger, the one that collects the power or the one that throws it away?

Each square meter of array delivers $1{,}361 \times 0.30 \times 0.8 = 326.6\,\text{W}$, so

$$A_\text{arr} = \frac{1.1\times10^6\,\text{W}}{326.6\,\text{W/m}^2} = 3{,}370\,\text{m}^2$$

Each square meter of radiator at 320 K rejects, from its two faces,

$$2 \times 0.9 \times 5.67\times10^{-8} \times \big(320^4 - 200^4\big) = 907\,\text{W/m}^2$$

so the radiator needs $1.1\times10^6/907 = 1{,}210\,\text{m}^2$. It's the smaller of the two, because the cells waste most of the sunlight that falls on them, and a square meter of radiator at 320 K gets rid of nearly three times what a square meter of array delivers. Here's the same sum at three panel temperatures:

| Radiator $T$ (K) | Radiator flux, two-sided | Radiator area | Array area |
|:--:|:--:|:--:|:--:|
| 290 | 0.56 kW/m² | 1,970 m² | 3,370 m² |
| 320 | 0.91 kW/m² | 1,210 m² | 3,370 m² |
| 350 | 1.37 kW/m² | 800 m² | 3,370 m² |

Going from 290 K to 350 K is a rise of only 21% in temperature, and because of the fourth power it cuts the radiator's area by more than half. Either way, the two surfaces together come to thousands of square meters for every megawatt. The array alone covers about half a soccer field per megawatt, and the drawing puts the 320 K case to scale.

::figure[One megawatt of orbital computing to scale: the solar array and the radiator it needs at 320 K, beside a soccer field. The radiator is smaller than the array but of the same order.]{src="figures/orbital-data-centers-scale.svg" alt="A plan drawn to scale. On the left, the outline of a soccer field, 105 by 68 meters. On the right, the two solar-array wings of a one-megawatt orbital computer, 3,370 square meters in all, a small bus between them, and its radiator panel of 1,210 square meters at 320 K, laid flat for comparison. The array alone covers about half the field."}

:::think
The array is already a large, flat panel with two faces. Why not run coolant behind it and use it as the radiator as well?

---

Because it's already busy being a radiator, for its own heat. A cell absorbs around 90% of the sunlight falling on it and turns only 30% into electricity, so the other 60%, roughly $0.6 \times 1{,}361 \approx 800\,\text{W}$ on every square meter, stays behind as heat that the array has to shed itself. That alone holds it near 300 K. Pile the compute heat on top and the array runs hotter, and solar cells lose a fraction of a percent of their output for every kelvin they warm up. Designs can share structure between the two, but the radiating area doesn't come free.
:::

```problem
id: radiator-for-compute
level: 1
quick: true
params:
  P: {range: [1, 50], step: 1}
  T: {range: [290, 360], step: 10}
  Ts: {choice: [3, 200]}
derived:
  q: 2 * 0.9 * sigma_sb * (T^4 - Ts^4)
  A: P * 1e6 / q
prompts:
  - |
    An orbital computer has to reject ${{P}}\,\text{MW}$ of heat through two-sided radiator panels ($\varepsilon = 0.9$) running at ${{T}}\,\text{K}$, with an effective sink at ${{Ts}}\,\text{K}$. How much panel area does it need?
  - |
    How many square meters of two-sided radiator ($\varepsilon = 0.9$, sink at ${{Ts}}\,\text{K}$) does it take to reject ${{P}}\,\text{MW}$ at a panel temperature of ${{T}}\,\text{K}$?
answer: A
unit: m²
hint: First find what one square meter of panel rejects from its two faces, $2\varepsilon\sigma(T^4 - T_\text{sink}^4)$.
solution: |
  Start with one square meter of panel. It radiates from both faces, so the net flux it gets rid of is

  $$q = 2 \times 0.9 \times 5.67\times10^{-8} \times \big({{T}}^4 - {{Ts}}^4\big) \approx {{q:4}}\,\text{W/m}^2$$

  The panel has to reject ${{P}}\,\text{MW}$, and each square meter takes care of $q$ of it, so the area is the heat divided by the flux:

  $$A = \frac{ {{P}}\times10^6 }{ {{q:4}} } \approx {{A:3}}\,\text{m}^2$$
```

```problem
id: array-for-compute
level: 1
params:
  P: {range: [1, 40], step: 1}
  eta: {choice: [0.2, 0.22, 0.28, 0.3, 0.32]}
derived:
  etapct: eta * 100
  Pe: 1.1 * P
  A: Pe * 1e6 / (1361 * eta * 0.8)
prompt: |
  A computer in a dawn–dusk orbit draws ${{P}}\,\text{MW}$, and the rest of the spacecraft adds 10% on top of that. Its arrays use ${{etapct}}\%$ cells, face the Sun, and have a loss factor of $k = 0.8$ for packing and degradation. How much array area does it need?
answer: A
unit: m²
solution: |
  The array has to power the computers and everything else, so the electrical power it must supply is $P_e = 1.1 \times {{P}} = {{Pe}}\,\text{MW}$. It faces the Sun, so there's no cosine to worry about:

  $$A = \frac{P_e}{S\,\eta\,k} = \frac{ {{Pe}}\times10^6 }{1{,}361 \times {{eta}} \times 0.8} = {{A:4}}\,\text{m}^2$$

  A dawn–dusk orbit has little or no eclipse to get through, so there's no battery, and no extra array to recharge one, which is the reason for choosing it.
```

```problem
id: area-ratio
type: expression
level: 2
vars: {eta: [0.15, 0.4], T: [280, 400]}
prompt: |
  All of the array's electrical output ends up as heat in the radiator. The array faces the Sun at 1 AU (use $S = 1{,}361$), has a loss factor of $0.8$ and cells of efficiency `eta`. The radiator is two-sided, with $\varepsilon = 0.9$, runs at temperature `T` and faces deep space, so you can neglect the sink. Write the ratio of the radiator's area to the array's area. (Use $\sigma = 5.67\times10^{-8}$ as a number.)
answer: 1361 * eta * 0.8 / (2 * 0.9 * 5.670e-8 * T^4)
answerTex: \frac{S\,\eta\,k}{2\varepsilon\sigma T^4}
solution: |
  The same power $P_e$ passes through both surfaces: the array collects it and the radiator throws it away. So each area is $P_e$ divided by what one square meter of that surface handles:

  $$A_\text{arr} = \frac{P_e}{S\eta k}, \qquad A_\text{rad} = \frac{P_e}{2\varepsilon\sigma T^4}$$

  Divide the second by the first, and $P_e$ cancels:

  $$\frac{A_\text{rad}}{A_\text{arr}} = \frac{S\,\eta\,k}{2\varepsilon\sigma T^4} = \frac{1{,}361 \times \eta \times 0.8}{2 \times 0.9 \times \sigma\, T^4}$$

  Notice which way $\eta$ pushes it. Better cells shrink the array, but the radiator still has to reject all of $P_e$ and stays the same size, so the ratio goes up with $\eta$. Only a hotter radiator brings it down.
```

## Staying in the sunlight

I've been assuming the array sees the Sun all the time, and in most orbits it doesn't. With the Sun in the plane of the orbit, a satellite 400 km up spends 36 minutes of every 92 in the Earth's shadow, as we found in [space power](lesson:space-power). Carrying a megawatt through that would take an enormous battery: 1.1 MW for 36 minutes is 660 kWh, stored and given back on every orbit, with the array made bigger to recharge it.

So these concepts fly a [[dawn-dusk-orbit]], a [Sun-synchronous](term:sun-synchronous-orbit) orbit whose plane follows the line between day and night. What decides whether an orbit meets the shadow is the [[beta-angle]] $\beta$, the angle between the direction of the Sun and the plane of the orbit, and a dawn–dusk orbit keeps it large. The space power lesson showed that a circular orbit of radius $r$ around a planet of radius $R$ is never eclipsed while

$$\beta > \arcsin\frac{R}{r}$$

and the drawing shows why. Look at the orbit edge-on, as a straight line through the Earth's center, with sunlight coming from the left and the Earth's shadow stretching away to the right as a cylinder of radius $R$. At $\beta = 90^\circ$ the line stands upright on the boundary between day and night and never enters the shadow. Lower $\beta$ and the line tilts, so that its far end, on the night side, sits a height $r\sin\beta$ above the shadow's axis. While that height is more than $R$ the end clears the shadow, and once $r\sin\beta < R$ it dips in. That's the condition above, written as $\sin\beta > R/r$.

::figure[A dawn–dusk orbit at 600 km, seen edge-on and to scale. With β = 90° it rides the day–night line; with β = 60° its far end, at a height r sin β above the shadow's axis, dips into the shadow.]{src="figures/orbital-data-centers-dawn-dusk.svg" alt="Two side views of a dawn-dusk orbit at 600 km, to scale, with sunlight from the left and the Earth's shadow extending to the right. The orbit is seen edge-on as a line. With the Sun at 90 degrees to the orbit plane the line stands on the day-night boundary and never enters the shadow. With the Sun at 60 degrees the line is tilted, and its far end dips into the shadow band, so the satellite is eclipsed for part of each orbit."}

:::think
Take a dawn–dusk orbit 600 km up. How far can $\beta$ fall before the far end of the orbit starts to dip into the shadow?

---

The end just touches the shadow when $r\sin\beta = R$. Measured from the Earth's center, $r = 6{,}371 + 600 = 6{,}971\,\text{km}$, so

$$\beta = \arcsin\frac{6{,}371}{6{,}971} = \arcsin 0.914 = 66^\circ$$

Below about 66° this orbit clips the shadow on every revolution, and the lower $\beta$ goes, the longer each eclipse lasts.
:::

And $\beta$ does fall that low. The Sun drifts north and south of the equator with the seasons, $\beta$ drifts with it, and near one of the solstices it gets down to roughly 58–60°. So a low dawn–dusk orbit still clips the shadow for a few months around that solstice, as in the β = 60° view of the drawing, and with no battery the computers have to be turned down each time. Staying in sunlight all year means flying higher, where the radiation is worse.

```problem
id: eclipse-free-altitude
level: 2
params:
  bmin: {choice: [56, 58, 60, 62]}
derived:
  r: 6371 / sind(bmin)
  z: r - 6371
prompt: |
  Over a year, the beta angle of a particular dawn–dusk orbit never falls below ${{bmin}}^\circ$. Using the cylindrical-shadow model and $R = 6{,}371\,\text{km}$, what is the lowest circular-orbit altitude at which it is never eclipsed?
answer: z
unit: km
hints:
  - There's no eclipse when $\beta > \arcsin(R/r)$.
solution: |
  The orbit misses the shadow when $\sin\beta > R/r$, which is the same as $r > R/\sin\beta$. The worst time of year is when $\beta$ is smallest, so that's the case to design for. The radius comes out measured from the Earth's center, and taking off the Earth's radius gives the altitude:

  $$r = \frac{6{,}371}{\sin {{bmin}}^\circ} = {{r:5}}\,\text{km} \qquad\Longrightarrow\qquad z = r - 6{,}371 = {{z:4}}\,\text{km}$$

  That's above the 500–700 km where most Sun-synchronous satellites fly, and up around the lower edge of the inner radiation belt. The alternative is to stay low, accept a few months of short eclipses around one solstice each year, and turn the computing down while they last.
```

## Mass and launches

Launch is paid for by the kilogram, so the next step is to turn these areas into masses. An array is rated by its [[specific-power]] $\alpha$, the watts it delivers per kilogram, so its mass is $P_e/\alpha$. A radiator is rated by its [[radiator-areal-density]] $\rho_r$, the kilograms in each square meter of panel, so its mass is $\rho_r A_\text{rad}$. The computers weigh something too, and the handy measure is again watts per kilogram, one form of [[compute-power-density]]. AI racks on the ground today run at very roughly 50–100 W/kg, counting their frames and plumbing.

That leaves the structure, the power electronics, attitude control, communications and shielding. Rather than design each of those, I'll cover them with an allowance for the bus, a fixed fraction added on top of the three big items. Divide the total by what one launch can carry and we have the number of launches.

Which of the three big items do you expect to be the heaviest? The radiator is the obvious worry, since it's the part the cold sky was supposed to make free.

:::example[One megawatt of compute in orbit]
Estimate the satellite mass for $P_c = 1\,\text{MW}$, using:

- an array with $\alpha = 100\,\text{W/kg}$ (with 30% cells), and a radiator with $\rho_r = 5\,\text{kg/m}^2$ at 320 K
- computers at $100\,\text{W/kg}$
- a bus allowance of 25% of the rest
- a hypothetical fully reusable heavy launcher carrying 100 t, compared with a reused Falcon 9 carrying about 17.5 t

---

Take the three big items one at a time. The array has to supply $P_e = 1.1\,\text{MW}$, and every 100 W of that costs a kilogram:

$$m_\text{arr} = \frac{1.1\times10^6\,\text{W}}{100\,\text{W/kg}} = 11{,}000\,\text{kg} = 11.0\,\text{t}$$

The radiator at 320 K needs the $1{,}210\,\text{m}^2$ from the table, at 5 kg per square meter, so $m_\text{rad} = 1{,}210 \times 5 = 6{,}050\,\text{kg}$, about $6.1\,\text{t}$. The computers draw the full megawatt at 100 W/kg, which makes them $10^6/100 = 10{,}000\,\text{kg}$, or $10.0\,\text{t}$. Those three add up to 27.1 t, and the bus adds a quarter of that again:

$$m_\text{tot} = 27.1 + 0.25 \times 27.1 = 27.1 + 6.8 \approx 34\,\text{t}$$

So the whole satellite comes to about $34\,\text{t}$ per megawatt, a third of one 100 t launch, or two Falcon 9 launches.

How did your guess do? At this temperature the radiator is the lightest of the three, and the array and the computers dominate. A gigawatt would put 34,000 t in orbit, some 340 heavy launches, with 3.4 km² of array and 1.2 km² of radiator.
:::

That leans on the 5 kg/m² I assumed for the radiator, and real fluid-loop radiators can be several times heavier. At three times the areal density the same 1,210 m² of panel weighs 18 t, and now it's the heaviest thing on board. A colder panel pushes the same way: at 290 K it needs 1,970 m², close to 10 t even at 5 kg/m². So whether the radiator is a small part of the mass or the biggest comes down to two numbers we've had to assume, its areal density and its temperature.

```problem
id: orbit-mass
level: 2
params:
  P: {range: [5, 100], step: 5}
  alpha: {choice: [60, 80, 100, 150]}
  rho: {choice: [3, 5, 8, 10]}
derived:
  Pe: 1.1 * P
  marrkg: Pe * 1e6 / alpha
  marr: Pe * 1e6 / alpha / 1000
  Arad: Pe * 1e6 / 900
  mrad: Arad * rho / 1000
  mcompkg: P * 1e6 / 100
  mcomp: P * 1e6 / 100 / 1000
  sub: marr + mrad + mcomp
  tot: 1.25 * sub
  launches: tot / 100
prompt: |
  An orbital computer of ${{P}}\,\text{MW}$ has a 10% bus power overhead. Its array delivers ${{alpha}}\,\text{W/kg}$. Its radiator rejects $900\,\text{W}$ per square meter of panel and has a mass of ${{rho}}\,\text{kg/m}^2$. The computers draw $100\,\text{W}$ per kilogram of their own mass, and structure and the other bus systems add 25% to the sum of those three. What is the total mass in orbit, in metric tons?
answer: tot
unit: t
hints:
  - The array and the radiator both handle the full electrical power, $1.1 P$.
  - The radiator's area is the power divided by the flux, and its mass is that area times the areal density.
solution: |
  The array and the radiator both handle the full electrical power, $P_e = 1.1 \times {{P}} = {{Pe}}\,\text{MW}$, while the computers count only their own ${{P}}\,\text{MW}$. Take the three big items in turn, dividing kilograms by 1,000 to get metric tons:

  - Array: ${{Pe}}\times10^6 / {{alpha}} = {{marrkg:4}}\,\text{kg} = {{marr:4}}\,\text{t}$
  - Radiator: ${{Pe}}\times10^6 / 900 = {{Arad:4}}\,\text{m}^2$ of panel, which at ${{rho}}\,\text{kg/m}^2$ is ${{mrad:4}}\,\text{t}$
  - Computers: ${{P}}\times10^6 / 100 = {{mcompkg}}\,\text{kg} = {{mcomp}}\,\text{t}$

  Those add up to ${{sub:4}}\,\text{t}$. The bus adds a quarter on top, which makes the total ${{tot:4}}\,\text{t}$, about ${{launches:2}}$ launches of 100 t each.
```

## What it costs

Before pricing anything we have to decide what to leave out, and it's the chips. An AI accelerator costs tens of thousands of dollars for every kilowatt it draws, so on the ground the chips are by far the biggest expense. But they cost the same wherever they're installed. What differs is the cost of delivering powered, cooled kilowatts to them, so that's what we'll compare, per kilowatt of compute per year, with the chips left out on both sides.

On the ground, a building with its power and cooling costs very roughly \$10 for every watt of computing load, which is \$10,000 per kilowatt, and it lasts about 15 years, so it comes to \$10,000/15 ≈ \$670 per kilowatt per year. Then the electricity. A kilowatt of compute running all year uses 8,766 kWh (365.25 days of 24 hours), the facility draws 1.2 times that once its overhead is counted, and at \$0.07 per kWh the bill is 1.2 × 8,766 × \$0.07 ≈ \$740. The total is about **\$1,400 per kW-year**, uncertain by perhaps a factor of 1.5 either way, depending on where the site is and what power costs there.

In orbit we pay for two things, both once, at the start. We pay to launch everything, all $m_\text{tot}$ kilograms of it, and to build everything except the chips, the $m_\text{tot} - m_\text{comp}$ kilograms that aren't computers. With a launch price $c_L$ and a price for spacecraft hardware $c_H$, both in dollars per kilogram, the bill is $m_\text{tot}\,c_L + (m_\text{tot} - m_\text{comp})\,c_H$. To compare it with a yearly cost on the ground we spread it over the $Y$ years the hardware lasts, and to put it per kilowatt we divide by the compute power $P_c$:

$$c_\text{orbit} = \frac{m_\text{tot}\,c_L + (m_\text{tot} - m_\text{comp})\,c_H}{P_c\,Y}$$

Try it on the example. Its 34 t per megawatt is 34 kg per kilowatt, of which 10 kg is computers and 24 kg isn't. With \$1,000/kg for launch, \$500/kg for hardware and a five-year life,

$$c_\text{orbit} = \frac{34 \times 1{,}000 + 24 \times 500}{5} = \frac{34{,}000 + 12{,}000}{5} = 9{,}200\ \text{dollars per kW-year}$$

which is about six and a half times the ground figure.

Where did those two prices come from? I picked them, and nobody knows what either will be in the future. Here's roughly where things stand now:

| | Price per kilogram |
|---|---|
| Launch on a Falcon 9 at list price | a few thousand dollars |
| Launch on a fully reusable vehicle | aimed at 10 to 100 times less than a Falcon 9, not yet demonstrated |
| Building a traditional satellite | tens of thousands of dollars |
| Building a mass-produced constellation satellite | reported to be much cheaper |
| A car, for comparison | \$20–40 |

So the \$1,000 I assumed for launch is already well below what a Falcon 9 costs today, and \$500 for hardware is far below what satellites have usually cost to build.

Here's the whole model, with the example's assumptions built in, so you can push on the main ones and watch the ratio of the two costs.

::widget{name="orbital-datacenter"}

:::rule[What the answer depends on]
Roughly in order of influence: first the launch price and the hardware price per kilogram, which could each still change by a factor of ten or more, and the hardware life, which divides the whole bill. Then the mass per kilowatt, which comes down to how the computers are packaged and the specific power of the array. Then the radiator temperature. The price of electricity on the ground matters mainly as the figure to beat. The model breaks even only when launch and hardware both come down to about \$100/kg, and nobody has achieved that yet.
:::

```problem
id: cost-per-kw-year
level: 2
params:
  m: {range: [24, 48], step: 2}
  L: {choice: [200, 500, 1000, 2000, 3000]}
  H: {choice: [100, 300, 500, 1000]}
  Y: {choice: [4, 5, 6]}
derived:
  nonc: m - 10
  launch: m * L
  hw: nonc * H
  cost: (launch + hw) / Y
  ratio: cost / 1400
prompt: |
  An orbital computer needs ${{m}}\,\text{kg}$ in orbit per kilowatt of compute, of which $10\,\text{kg}$ is the computers themselves. Launch costs \${{L}} per kg, and building everything except the computers costs \${{H}} per kg. The hardware lasts ${{Y}}$ years. Leaving out the chips, what does it cost per kilowatt of compute per year?
answer: cost
unit: $/kW·yr
hint: Launch is paid on every kilogram, the hardware price only on the kilograms that aren't computers.
solution: |
  Launch is paid on every kilogram that goes up, ${{m}} \times {{L}}$, which is \${{launch}} per kW.

  The hardware price is paid only on what isn't computers, $({{m}} - 10) \times {{H}} = {{nonc}} \times {{H}}$, which is \${{hw}} per kW.

  Both are paid once, at the start, so spread their sum over the ${{Y}}$ years the hardware lasts:

  $$c = \frac{ {{launch}} + {{hw}} }{ {{Y}} } = {{cost:4}}\ \text{dollars per kW-year}$$

  That's ${{ratio:2}}$ times the ground reference of about \$1,400 per kW-year.
```

```problem
id: breakeven-launch-price
level: 3
params:
  H: {choice: [50, 100, 150, 200]}
  Y: {choice: [5, 7, 10]}
derived:
  num: 1400 * Y - 24 * H
  L: num / 34
require: num > 0
prompt: |
  Use the example design: $34\,\text{kg}$ in orbit per kW of compute, $24\,\text{kg}$ of it not computers. Spacecraft hardware costs \${{H}}/kg and the satellite works for ${{Y}}$ years. The ground reference is \$1,400 per kW-year. What launch price, in dollars per kilogram, makes orbit break even?
answer: L
unit: $/kg
hints:
  - Set $c_\text{orbit}$ equal to \$1,400 and solve for $c_L$.
solution: |
  Orbit breaks even when its cost per kW-year equals the ground's. Set the two equal, multiply both sides by ${{Y}}$, move the hardware term to the other side and divide by 34:

  $$\frac{34\,c_L + 24 \times {{H}}}{ {{Y}} } = 1{,}400 \qquad\Longrightarrow\qquad c_L = \frac{1{,}400 \times {{Y}} - 24 \times {{H}}}{34} = \frac{ {{num}} }{34} = {{L:3}}\ \text{dollars/kg}$$

  Now try other lifetimes. The answer moves as much with $Y$ as with either price, because a satellite that works twice as long halves every per-year cost. So the hardware life, which is set by radiation and by how quickly the chips go out of date, matters as much as the launch price.
```

## What the first-order model leaves out

The arithmetic was the easy part. The model quietly treats four hard problems as solved, and most of the real engineering is in them.

Radiation comes first. From [the space environment](lesson:space-environment), commercial chips tolerate a [[total-ionizing-dose|total dose]] of a few to a few tens of krad, and a low orbit delivers very roughly a krad a year behind modest shielding, which is workable for five years if the margins hold. The daily problem is [[single-event-effect|single-event effects]]. Among billions of bits of memory some flip every day, and a calculation can't just carry on quietly with corrupted numbers. [[radiation-tolerant-computing]] deals with that through error-correcting memory, checkpoints and redundant computation, and it pays for the reliability with extra hardware and power. At least one company has published proton-beam tests of its accelerators. Tests like that are encouraging, but they aren't conclusive.

Then there's maintenance. Operators of the largest clusters on the ground report a hardware interruption every few hours, and there's always a technician on hand to replace the board that failed. In orbit nobody replaces anything. The operator launches spares, accepts a computer that slowly loses capacity as its parts fail, and in the end replaces whole satellites.

Third, the data has to get around. Training a large model needs enormous bandwidth between the accelerators, terabytes per second for each one, and a terabyte per second is 8,000 Gbit/s. A laser crosslink of the kind in [optical comms](lesson:optical-comms) carries of order 100 Gbit/s, something like a hundred times less. So chips that have to talk to each other that much must share one satellite or fly in close formation. Getting data down to the ground is a problem of its own, because laser downlinks are blocked by cloud, and it takes many ground stations to get around that. Inference, which sends small queries up and small answers back, suits orbit far better.

Last, and least, latency. Light covers 700 km in about 2.3 ms, so even on a slanting path the delay is a few milliseconds each way, which doesn't matter for most work. What does matter is that a satellite in low orbit sees any one ground station for only minutes at a time, so traffic has to be relayed through the rest of the constellation.

Two of these, radiation and the lack of repair, come down to one number in our cost model, the hardware life $Y$. And they reopen something I set aside earlier. I left the chips out because they cost the same wherever they are, but that's only true if they last as long.

:::think
Suppose radiation shortens the life of the chips in orbit from five years to four. Given that the chips cost tens of thousands of dollars per kilowatt, is that a bigger or a smaller effect than the whole cost of the ground facility?

---

Bigger. Say the chips cost \$30,000 per kW. Spread over five years that's \$6,000 per kW-year, and over four it's \$7,500. The difference, \$1,500 per kW-year, is more than the entire \$1,400 that the ground facility and its electricity cost. So even if orbit could make the facility free, losing one year of chip life would more than cancel the saving. That's why radiation testing, rather than radiator sizing, may be what decides the question.
:::

```problem
id: critique-the-pitch
type: self
level: 3
prompts:
  - |
    A pitch deck says: "Space has free solar power and free cooling at 3 K, so an orbital data center will be cheaper than one on the ground." Write a short reply to the investors: what's right, what's wrong, and which three numbers you'd ask the company to justify.
  - |
    You have to decide whether to fund a 10 MW orbital computing demonstration. List the three assumptions you'd most want tested, and for each one say what measurement or demonstration would test it.
rubric:
  - (For the pitch) Solar power is continuous in a dawn–dusk orbit (no grid, no fuel), but the array must be built and launched; cooling is not free, since all heat must be radiated, needing large two-sided panels at a temperature limited by the chips
  - Names the dominant numbers (launch price per kg, hardware price per kg, hardware lifetime set by radiation and obsolescence) and mass per kW
  - Identifies at least one non-cost risk, such as single-event effects, no maintenance, inter-chip bandwidth or downlink capacity
  - (For the pitch) Frames the conclusion as conditional on those numbers rather than a flat yes or no
  - (For the demonstration) Gives each assumption a test that could come out against it, such as beam-testing the chips, or measuring in orbit the panel's temperature and its kilograms per square meter
solution: |
  The pitch that space offers free solar power and free cooling gets something right. In a dawn–dusk orbit the Sun shines nearly all the time, so there's no grid connection, no fuel bill and no battery, and the sky really is cold.

  What it gets wrong is the word "free". Cooling is far from free. Every watt has to be radiated, and at temperatures the chips can stand, that takes about a square meter of two-sided panel for every kilowatt, which has to be built and launched. The "free" power needs about three square meters of array per kilowatt, and that has to be built and launched too. A first-order model puts the whole satellite at about 30–40 kg per kW.

  The three numbers I'd want justified are the launch price per kilogram, the cost per kilogram of building the array, radiator and bus at scale, and the service life of the computers in orbit, allowing for radiation and for the fact that nobody can repair them. The economics break even only if launch and hardware both come down to roughly \$100/kg with a five-year life. I'd want evidence on each of those before accepting the claim, and I'd also ask how the design moves data between the chips and down to the ground.

  For a 10 MW demonstration, the assumptions I'd want tested are the hardware life, the mass per kilowatt and the prices per kilogram, and each has a test. For the hardware life, put the actual accelerators in a proton beam up to the mission dose before launch, then count the upsets and the failed boards in orbit against time. For the mass per kilowatt, fly an array and a radiator built the way the full system's would be, and measure the panel temperature the radiator holds at full load and the kilograms per square meter it took. For the prices, the test is what the demonstrator itself cost to build and launch per kilogram, set beside the roughly \$100/kg the full system needs.
```

:::recap
- Every watt of compute becomes heat that has to be radiated. Per megawatt, an orbital computer needs a solar array of about 3,400 m² and a two-sided radiator of about 1,200 m² (with 30% cells and a 320 K panel).
- A dawn–dusk Sun-synchronous orbit removes most eclipses, and with them the battery. Low orbits of this kind still see short eclipses for a few months a year, around one solstice.
- With 100 W/kg arrays and computers, 5 kg/m² radiators and a 25% bus, the satellite has a mass of about 34 t per MW, a third of a 100 t launch.
- The cost per kW-year is (launch + hardware) ÷ life. Against about \$1,400 on the ground, it breaks even only near \$100/kg for both launch and hardware.
- The deciding unknowns are the prices per kilogram and the hardware life in orbit (radiation, no repair), together with moving data between chips and down to the ground.
:::
