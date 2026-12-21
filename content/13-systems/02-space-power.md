---
id: space-power
title: "Space Power: Solar Arrays and Batteries"
summary: Sizing solar arrays for the sunlit part of an orbit and batteries for the eclipse, and what replaces them where sunlight is too weak.
minutes: 37
prereqs:
  - radiation-space
  - actuators-power
  - orbit-zoo
exercises:
  - actuators-power
  - orbit-zoo
objectives:
  - Size a solar array for a load, including pointing, losses and degradation
  - Compute the eclipse fraction of a circular orbit and explain the role of the beta angle
  - Size a battery from eclipse energy and depth of discharge, and the extra array needed to recharge it
  - Explain when solar power stops being practical and what replaces it
terms:
  - solar-array
  - photovoltaic-cell
  - eclipse-fraction
  - depth-of-discharge
  - radioisotope-thermoelectric-generator
  - maximum-power-point-tracking
  - beta-angle
  - specific-power
notes: >-
  P = S η A cos θ × degradation. Triple-junction ~30%; silicon (cheap) ~20%. 1/r² at Mars (≈ 590 W/m²) and
  Jupiter (≈ 50). Eclipse up to ~36 min of a 92 min LEO. Dawn-dusk Sun-synchronous orbits avoid eclipse (sets up
  the data center lesson). Widget power-system-sizer.
---

The Juno spacecraft carries three solar wings, each about nine meters long, with some 60 square meters of cells between them. Near the Earth they could have made around 14 kilowatts. At Jupiter, where Juno was sent to work, they make about 500 watts, roughly what a hair dryer draws on its low setting, and that runs the whole spacecraft.

Nothing's wrong with the arrays. Jupiter is 5.2 times farther from the Sun than we are, and sunlight thins out as the square of the distance, so out there each square meter of panel catches $1/5.2^2$, about a twenty-seventh, of what it would catch here. Fourteen kilowatts divided by 27 is a little over 500 watts.

Every other system on a spacecraft lives on what the power system gives it, and nearly always that means an array of solar cells, plus a battery for the times when a planet's shadow hides the Sun. In low orbit that happens every hour and a half, and the shadow ends up costing more than just a battery. A satellite there that needs a steady kilowatt flies an array that makes 1.7.

## From sunlight to watts

Start with what arrives. Above the atmosphere at the Earth's distance, sunlight brings $S = 1{,}361\,\text{W/m}^2$ to every square meter that faces it squarely, the [[solar-constant]] of [the radiative balance lesson](lesson:radiation-space). Farther out the same light is spread over a bigger sphere, so at a distance $d$ from the Sun there's only

$$S = 1{,}361\,\text{W/m}^2 \times \left(\frac{1\,\text{AU}}{d}\right)^2$$

which comes to about 590 W/m² at Mars, 1.52 AU out, and about 50 at Jupiter.

A [[solar-array]] turns some of that light into electricity, and three things take their share on the way.

The first is the cell. A [[photovoltaic-cell]] is a large, thin diode. A photon with enough energy frees an electron inside it, and the built-in field at the diode's junction sweeps the electron out into the wires as current. The trouble is in the word "enough." A photon with too little energy does nothing useful, and one with more than enough still frees only one electron, so its extra energy ends up as heat. Sunlight is a broad spread of photon energies, so a cell with a single junction wastes some of almost every photon, and even in theory it can't do better than a little over 30%. Silicon cells get about 20–24%.

Cells built for spaceflight get further by stacking three junctions, each tuned to a different part of the spectrum. The top one takes the energetic photons and passes the rest down to the ones below, so less of each photon is wasted, and in practice they reach about 30%, at many times the price of silicon. Whatever the cell, the fraction of the sunlight it turns into electricity is its efficiency, $\eta$.

The second is the angle. The Sun sees a panel tilted by $\theta$ from face-on as smaller by a factor $\cos\theta$, so the panel catches $\cos\theta$ times as much light, and thirty degrees off already costs 13%. So arrays sit on rotating joints that keep turning them to face the Sun.

The third is everything else. The gaps between cells, the wiring and the heat (cells work less well warm) take roughly 10–15% from the first day. Radiation then takes more, a little at a time: less than 1% a year in low orbit, several percent a year inside the belts of [the space environment lesson](lesson:space-environment). The array has to carry the load on the mission's last day as well as its first, so it's sized for the end of life. Let's call the fraction that survives all of this $k$.

Now put the pieces together. Sunlight $S$ falls on an area that the Sun sees as $A\cos\theta$, the cells turn a fraction $\eta$ of it into electricity, and $k$ of that is left, so $P = S\,\eta\,A\cos\theta\,k$. Usually we know the power we need and want the area, so we turn it around.

:::key[Solar array sizing]
$$A = \frac{P}{S\,\eta\,\cos\theta\,k}$$

with $S = 1{,}361\,\text{W/m}^2 \times (1\,\text{AU}/d)^2$ at a distance $d$ from the Sun, and $k$ the combined factor for losses and degradation. A useful figure to remember: good cells at the Earth's distance, facing the Sun, deliver roughly **300–350 W per square meter** of panel at the start of life.
:::

That last figure comes straight out of the formula. Take 30% cells facing the Sun, lose 15% to the gaps, the wiring and the heat, and each square meter gives $1{,}361 \times 0.30 \times 0.85 \approx 350\,\text{W}$. Slightly poorer cells, or a hotter panel, bring it down toward 300.

There's a catch in $\eta$, though. A lit cell behaves like a current source in parallel with a diode. Raise the voltage the electronics hold it at, and the current stays nearly steady until the diode begins to conduct, and then it collapses. The power, current times voltage, is zero at both ends of that curve and peaks at the knee, just before the collapse. The knee moves as the cells warm and cool and as the light changes, so the power electronics keep hunting for it, typically by nudging the voltage and watching whether the power goes up or down. That's called [[maximum-power-point-tracking]].

Launch is paid for by the kilogram, so arrays are also judged by their [[specific-power]], the watts they make per kilogram. Rigid panels manage around 50–80 W/kg, and the newer flexible blankets, which go up rolled and unroll in orbit, do better than 100 W/kg.

```problem
id: array-area
level: 1
quick: true
params:
  P: {range: [500, 8000], step: 250}
  eta: {choice: [0.2, 0.22, 0.28, 0.3]}
  theta: {choice: [0, 10, 20, 30]}
  k: {choice: [0.75, 0.8, 0.85]}
derived:
  etapct: eta * 100
  A: P / (1361 * eta * cosd(theta) * k)
prompts:
  - |
    A satellite in Earth orbit needs ${{P}}\,\text{W}$ from its array at the end of its life. Its cells are ${{etapct}}\%$ efficient, the array points ${{theta}}^\circ$ off the Sun line at worst, and losses plus degradation leave a factor $k = {{k}}$. How much array area does it need?
  - |
    Size a solar array to deliver ${{P}}\,\text{W}$ at 1 AU with ${{etapct}}\%$ cells, a worst-case Sun angle of ${{theta}}^\circ$ and a combined loss factor of ${{k}}$.
answer: A
unit: m²
solution: |
  Each of these factors stands between the sunlight and the watts, so the area is the power divided by all of them, with $S = 1{,}361\,\text{W/m}^2$ at the Earth's distance. We use the worst Sun angle, because the array has to deliver even then:

  $$A = \frac{P}{S\,\eta\,\cos\theta\,k} = \frac{ {{P}} }{1{,}361 \times {{eta}} \times \cos {{theta}}^\circ \times {{k}}} = {{A:3}}\,\text{m}^2$$
```

```problem
id: power-at-distance
level: 1
cases:
  - {body: Venus, d: 0.723}
  - {body: Mars, d: 1.524}
  - {body: the asteroid belt (Ceres), d: 2.77}
  - {body: Jupiter, d: 5.203}
  - {body: Saturn, d: 9.54}
params:
  P1: {range: [2, 20], step: 1}
derived:
  S: 1361 / d ^ 2
  P: P1 * 1000 / d ^ 2
prompt: |
  A spacecraft's arrays produce ${{P1}}\,\text{kW}$ near the Earth. Pointed straight at the Sun, how many watts do the same arrays produce at {{body}}, ${{d}}\,\text{AU}$ from the Sun? (Ignore temperature effects.)
answer: P
unit: W
solution: |
  Nothing about the array changes, only the light falling on it. Sunlight falls off as the square of the distance, so at ${{d}}\,\text{AU}$ the flux is

  $$S = \frac{1{,}361}{ {{d}}^2 } = {{S:3}}\,\text{W/m}^2$$

  and the array's output changes by the same factor:

  $$P = \frac{ {{P1}} \times 1{,}000\,\text{W} }{ {{d}}^2 } = {{P:3}}\,\text{W}$$
```

## Eclipse

A satellite in low orbit spends a good part of every revolution in the Earth's shadow, and all that time its array makes nothing. How long is it in the dark?

The Sun is so far away that its rays arrive parallel, so I'll treat the Earth's shadow as a cylinder of the Earth's radius $R$, reaching away from the Sun. (The real shadow tapers very slowly and has a blurred edge, but at the height of a low orbit the cylinder is a good model.) Take the worst case first, with the Sun in the plane of the orbit, so that the satellite goes through the middle of the shadow.

The drawing looks down on that plane. The edges of the shadow are the two rays that just graze the Earth, each a distance $R$ from the anti-Sun line, the line from the Earth's center straight away from the Sun. A satellite at radius $r$, an angle $u$ around from that line, is $r\sin u$ from it, and on the night side it's in the dark while that distance is less than $R$. So it goes into the shadow at an angle $\rho$ before the anti-Sun point and comes out $\rho$ after it, where

$$\sin\rho = \frac{R}{r}$$

::figure[Looking down on an orbit with the Sun in its plane. The shadow is a cylinder of the Earth's radius, and the satellite is in it over the arc of half-angle ρ on either side of the anti-Sun point, where r sin ρ = R.]{src="figures/space-power-eclipse.svg" alt="Top view: sunlight arrives from the left as parallel rays. The Earth of radius R casts a shadow band of width 2R to the right. A circular orbit of radius r crosses the band; the arc inside it, centered on the anti-Sun point, spans an angle rho on each side, and a right triangle shows r sin rho equal to R."}

:::think
The satellite is in shadow over an arc of $2\rho$ out of a full circle of $2\pi$. What fraction of each orbit does it spend in the dark? Work it out for the 400 km reference orbit ($R = 6{,}371\,\text{km}$, period 92.4 minutes), as a fraction and in minutes.

---

On a circular orbit the satellite goes around at a steady rate, so the fraction of the time it spends in shadow is the fraction of the circle that's in shadow, $2\rho$ out of $2\pi$:

$$f = \frac{2\rho}{2\pi} = \frac{1}{\pi}\arcsin\frac{R}{r}$$

For 400 km, $r = 6{,}771\,\text{km}$ and $R/r = 0.941$, so $\rho = 70.2^\circ$. In radians that's $1.225$, and

$$f = \frac{1.225}{\pi} = 0.390$$

The satellite is in the dark for 39% of every orbit, $0.390 \times 92.4 = 36$ minutes at a time, about sixteen times a day.
:::

That fraction is called the [[eclipse-fraction]], and its two ends make sense. A satellite skimming the surface has $r \to R$, so $\rho = 90^\circ$ and $f = 1/2$, which is right, because down there the shadow is just the night side of the Earth. A very distant one has $R/r \to 0$ and $f \to 0$, because from far away the Earth is a small target.

In between, you might expect a higher orbit to spend less time in the dark. Its fraction does fall, but a higher orbit also takes longer to go around, and the two effects nearly cancel:

| Altitude (km) | Period, $T$ (min) | Eclipse fraction, $f$ | Time in shadow (min) |
|:--:|:--:|:--:|:--:|
| 200 | 88.4 | 0.421 | 37.2 |
| 550 | 95.5 | 0.372 | 35.5 |
| 1,000 | 105.0 | 0.332 | 34.9 |
| 2,000 | 127.0 | 0.275 | 35.0 |

So anywhere in low orbit, with the Sun in the orbit plane, a satellite spends 35 to 37 minutes of each lap in the dark, and that's the number I'd carry around, rather than the fraction.

```problem
id: eclipse-time
level: 2
params:
  z: {range: [300, 1500], step: 50}
derived:
  r: 6371 + z
  T: 2 * pi * sqrt((r * 1000) ^ 3 / mu_earth) / 60
  rho: asind(6371 / r)
  f: rho / 180
  te: f * T
prompt: |
  A satellite is in a circular orbit at an altitude of ${{z}}\,\text{km}$, with the Sun in the orbit plane ($\beta = 0$). How many minutes of each orbit does it spend in the Earth's shadow? Use $R = 6{,}371\,\text{km}$ and $\mu = 3.986\times10^{14}\,\text{m}^3/\text{s}^2$.
answer: te
unit: min
hints:
  - You need two things, how long one orbit takes and what fraction of it is spent in shadow.
  - $T = 2\pi\sqrt{r^3/\mu}$ and $f = \arcsin(R/r)/\pi$.
solution: |
  First the period. The orbit's radius is measured from the Earth's center, $r = 6{,}371 + {{z}} = {{r}}\,\text{km}$, and with $r$ in meters to match $\mu$ the period comes out in seconds, which we divide by 60: $T = 2\pi\sqrt{r^3/\mu} = {{T:4}}\,\text{min}$.

  Then the fraction. The shadow's half-angle is $\rho = \arcsin(6{,}371/{{r}}) = {{rho:4}}^\circ$, and the dark arc is $2\rho$ out of $360^\circ$, so the eclipse fraction is $f = \rho/180^\circ = {{f:4}}$.

  The time in the dark is that fraction of the period, $f\,T = {{f:4}} \times {{T:4}} \approx {{te:3}}\,\text{min}$.
```

```problem
id: eclipse-fraction-expression
type: expression
level: 2
vars: {R: [1, 2], r: [2.5, 5]}
prompt: |
  For a circular orbit of radius `r` around a planet of radius `R`, with the Sun in the orbit plane and a cylindrical shadow, write the fraction of each orbit spent in eclipse. (Use `asin()` and `pi`.)
answer: asin(R / r) / pi
answerTex: \frac{1}{\pi}\arcsin\frac{R}{r}
solution: |
  The satellite is in shadow while it's within an angle $\rho$ of the anti-Sun direction, on either side, where $r\sin\rho = R$. It goes around at a steady rate, so the fraction of the time it spends there is the fraction of the circle, $2\rho$ out of $2\pi$:

  $$f = \frac{2\rho}{2\pi} = \frac{1}{\pi}\arcsin\frac{R}{r}$$
```

## The beta angle

The Sun in the orbit plane is the worst case, and usually the Sun is some way out of it. The angle between the direction to the Sun and the plane of the orbit is called the [[beta-angle]] $\beta$, and it drifts through the year, as the Earth goes around the Sun and the orbit plane slowly swings around the Earth. At $\beta = 0$ the Sun sees the orbit edge-on, as a line through the middle of the shadow. Tilt the orbit by $\beta$ and the Sun sees a narrow ellipse instead, and the satellite's path behind the Earth passes off to one side of the shadow's center.

:::think
With the Sun at an angle $\beta$ out of the orbit plane, the satellite comes closest to the shadow's axis at the point of its orbit deepest behind the Earth. How far from the axis is it there? When does it miss the shadow altogether?

---

At that point the satellite is a distance $r$ from the Earth's center, and the shadow's axis leaves the center at an angle $\beta$ to the line to the satellite, so the satellite is $r\sin\beta$ from the axis. Everywhere else on the night side it's farther away than that. If $r\sin\beta$ is more than $R$, it never gets into the cylinder at all, and that happens when

$$\sin\beta > \frac{R}{r}, \qquad\text{or}\qquad \beta > \arcsin\frac{R}{r}$$

For the 400 km orbit that's $\beta > 70.2^\circ$, the same angle as $\rho$ there. Above it the satellite is in sunlight for the whole orbit.
:::

Between $\beta = 0$ and that limit the satellite still crosses the shadow, but on a shorter path, and the fraction of the orbit it spends there is

$$f = \frac{1}{\pi}\arccos\!\left(\frac{\sqrt{1-(R/r)^2}}{\cos\beta}\right)$$

It comes from the same test as before, the satellite's distance from the shadow's axis, done at every point of the orbit. As $\beta$ climbs toward $\arcsin(R/r)$, $\cos\beta$ comes down to $\sqrt{1-(R/r)^2}$, the inside of the arccos reaches 1, and $f$ falls to zero, which is just the limit we found.

:::derivation[Where the beta-angle formula comes from]
Put the orbit in the $xy$-plane. The shadow's axis points away from the Sun, tilted by $\beta$ out of that plane, so the unit vector along it is $\hat{\mathbf a} = (\cos\beta, 0, \sin\beta)$. The satellite is at $\mathbf r = r(\cos u, \sin u, 0)$, where $u$ is measured from the point of the orbit nearest the anti-Sun direction.

Its component along the axis is the dot product, $\mathbf r\cdot\hat{\mathbf a} = r\cos u\cos\beta$, which is positive on the night side. By Pythagoras, what's left of $r^2$ once that component is taken out is the square of its distance from the axis, $r^2 - r^2\cos^2 u\cos^2\beta$.

It's in shadow when it's on the night side ($\cos u > 0$) and that distance is less than $R$. Divide the squared condition by $r^2$ and move things across, and it becomes $\cos^2 u\cos^2\beta > 1 - (R/r)^2$. Then divide by $\cos^2\beta$ and take the square root:

$$r^2\big(1 - \cos^2 u\cos^2\beta\big) < R^2 \qquad\Longleftrightarrow\qquad |\cos u| > \frac{\sqrt{1 - (R/r)^2}}{\cos\beta}$$

On the night side this holds for $|u| < u_e$, where $\cos u_e$ equals the right-hand side. The shadow arc is $2u_e$ out of $2\pi$, so $f = u_e/\pi$, which is the formula above. At $\beta = 0$, $\arccos\sqrt{1-(R/r)^2}$ is the angle whose sine is $R/r$, and we get back the in-plane result, $\arcsin(R/r)/\pi$. When the right-hand side is bigger than 1, no $u$ satisfies the condition, and there's no eclipse.
:::

This is how a satellite can stay out of the shadow. A [[sun-synchronous-orbit|Sun-synchronous orbit]] swings its plane around the Earth once a year, keeping pace with the Sun. Set that plane to face the Sun, so that the orbit runs along the line between day and night, and you have a dawn–dusk orbit. Its $\beta$ stays large all year (not a steady $90^\circ$, since the Sun moves north and south with the seasons), so it's in sunlight all or nearly all of the time. [The next lesson](lesson:orbital-data-centers) is built on that.

You can try this in the figure below, which starts at 550 km with $\beta = 0$. Slide $\beta$ up and watch the dark arc shorten, then vanish once $\beta$ passes $\arcsin(R/r)$, about $67^\circ$ at that height. It also sizes the battery and the array, which is where we're going next.

::widget{name="power-system-sizer"}

Geostationary satellites are hardly ever in the shadow. Their orbit is so big that $\arcsin(R/r)$ is only $8.7^\circ$, and since the orbit lies in the plane of the equator, its $\beta$ is just the Sun's angle north or south of the equator, which swings between $+23.4^\circ$ and $-23.4^\circ$ over the year. So they're eclipsed only around the equinoxes, during two seasons of about six weeks each, and then for at most 72 minutes a day. (Our cylinder gives 69 minutes; the blurred edge of the real shadow adds the rest.)

## Batteries, and the array to recharge them

Through each eclipse the battery runs the whole spacecraft alone, and two numbers set its size.

The first is the energy it has to hand over, the load power times the eclipse time, $P_\text{load}\,t_e$. A little is lost on the way out of any battery, so with a discharge efficiency $\eta_d$ the battery has to give up $P_\text{load}\,t_e/\eta_d$.

The second is how much of its capacity it's allowed to use. Why not buy a battery that holds exactly that much and run it flat every eclipse? Because a lithium-ion cell wears out with use, and much faster when it's drained deeply. So the designer picks the [[depth-of-discharge]] (DoD), the fraction of the capacity used in each cycle, from the number of cycles the battery has to survive.

A low-orbit satellite is eclipsed about sixteen times a day, which over five years is $16 \times 365 \times 5 \approx 29{,}000$ cycles, and its battery is typically held to a 20–40% depth of discharge. A geostationary satellite sees fewer than a hundred eclipses a year and can use 70–80%.

Put the two together. The energy drawn out may be only the fraction DoD of the capacity $C$, so $\text{DoD} \times C = P_\text{load}\,t_e/\eta_d$, and dividing by DoD,

$$C = \frac{P_\text{load}\,t_e}{\eta_d \times \text{DoD}}$$

At a 30% depth of discharge, the battery holds more than three times what any one eclipse takes out of it.

Now the array. Whatever the battery gave out in the dark has to be put back in sunlight, so the array has two jobs at once, running the load and recharging the battery. Let's add up the energy over one orbit. In the sunlit time $t_s$ the array makes $P_\text{array}\,t_s$. The load takes $P_\text{load}\,t_s$ of that, and the rest has to refill the battery with the $P_\text{load}\,t_e$ the load used in the eclipse. A battery gives back less than you put in, though. If the round trip, in and out again, has efficiency $\eta_b$, then getting $P_\text{load}\,t_e$ out means putting $P_\text{load}\,t_e/\eta_b$ in. So

$$P_\text{array}\,t_s = P_\text{load}\,t_s + \frac{P_\text{load}\,t_e}{\eta_b}$$

and dividing both sides by $t_s$ and taking out the common factor $P_\text{load}$,

$$P_\text{array} = P_\text{load}\left(1 + \frac{t_e}{\eta_b\,t_s}\right)$$

The 1 in the bracket is the array running the load the whole time it's lit. The second term is the eclipse's energy, spread over the sunlit time and grossed up for what the battery loses. The drawing shows both flows around the spacecraft's power bus, with the numbers of the example that follows.

::figure[The power path of the one-kilowatt example. In sunlight the array, held at its maximum-power point by the tracker (MPPT), runs the loads and recharges the battery; in eclipse the battery alone runs the loads.]{src="figures/space-power-path.svg" alt="Block diagram of a spacecraft power system for the one-kilowatt example. The solar array feeds a maximum-power-point tracker, which feeds the power bus. The bus supplies 1 kW to the loads at all times. In sunlight the array delivers 1.7 kW: 1 kW to the loads and 0.7 kW into the battery. In eclipse the array delivers nothing and the battery supplies the loads through the bus."}

:::example[A one-kilowatt satellite at 550 km]
A satellite draws a steady 1 kW. It flies at 550 km, with $\beta = 0$ as the design case. Use a discharge efficiency of 0.90, a round-trip battery efficiency of 0.85, a 30% depth of discharge, 30%-efficient cells and a loss factor of 0.80 at the end of life. Size the battery and the array.

---

A guess first. The satellite will be in the dark for about 35 of its 95 minutes, so in the 60 minutes of sunlight the array has to make the energy for all 95. That's about $95/60 \approx 1.6$ times the load, and the battery's losses should push it a little higher.

Now the orbit. Measured from the center, $r = 6{,}371 + 550 = 6{,}921\,\text{km}$, and the period is $T = 2\pi\sqrt{r^3/\mu} = 5{,}730\,\text{s} = 95.5\,\text{min}$. The shadow's half-angle is $\rho = \arcsin(6{,}371/6{,}921) = 67.0^\circ$, so $f = 67.0/180 = 0.372$ (dividing by $180^\circ$ rather than $\pi$ because $\rho$ is in degrees). The eclipse lasts $t_e = 0.372 \times 95.5 = 35.5\,\text{min}$, which leaves $t_s = 60.0\,\text{min}$ of sunlight.

The battery has to deliver $1{,}000\,\text{W} \times (35.5/60)\,\text{h} = 592\,\text{Wh}$ in each eclipse, so its capacity is

$$C = \frac{592}{0.90 \times 0.30} = 2{,}190\,\text{Wh}$$

A complete battery pack stores about 150 Wh/kg, so that's about 15 kg of battery, and only 30% of it is used on any one orbit. The rest is there so that it lives through thirty thousand of them.

The array has to supply

$$P_\text{array} = 1{,}000\left(1 + \frac{35.5}{0.85 \times 60.0}\right) = 1{,}000 \times 1.696 \approx 1{,}700\,\text{W}$$

a little above our guess of 1.6, and the difference is the battery's round-trip loss. With 30% cells and a loss factor of 0.80, facing the Sun, that takes an area of

$$A = \frac{1{,}700}{1{,}361 \times 0.30 \times 0.80} = 5.2\,\text{m}^2$$

So a satellite that needs 1 kW flies with 1.7 kW of array. The eclipse is paid for twice, once in 15 kg of battery and again in 70% more array to fill that battery back up.
:::

```problem
id: battery-capacity
level: 2
params:
  P: {range: [200, 5000], step: 100}
  te: {range: [28, 36], step: 1}
  dod: {choice: [20, 25, 30, 40]}
  eta: {choice: [0.9, 0.92, 0.95]}
derived:
  E: P * te / 60
  C: E / (eta * dod / 100)
prompt: |
  A low-orbit satellite draws ${{P}}\,\text{W}$ through an eclipse of ${{te}}$ minutes. The discharge efficiency is ${{eta}}$, and the battery may be discharged to a depth of ${{dod}}\%$. What battery capacity, in watt-hours, does it need?
answer: C
unit: Wh
solution: |
  First the energy the load uses during the eclipse, with the minutes turned into hours so that it comes out in watt-hours:

  $$E = {{P}}\,\text{W} \times \frac{ {{te}} }{60}\,\text{h} = {{E:5}}\,\text{Wh}$$

  The battery has to give up a little more than that, because of the discharge efficiency, and what it gives up may only be ${{dod}}\%$ of its capacity. So divide by both:

  $$C = \frac{E}{\eta_d \times \text{DoD}} = \frac{ {{E:5}} }{ {{eta}} \times {{dod}}/100 } = {{C:3}}\,\text{Wh}$$
```

```problem
id: array-with-recharge
level: 3
params:
  P: {range: [500, 4000], step: 250}
  T: {range: [92, 100], step: 1}
  f: {range: [0.3, 0.39], step: 0.01}
  etab: {choice: [0.8, 0.85, 0.9]}
derived:
  te: f * T
  ts: T - te
  factor: 1 + te / (etab * ts)
  Pa: P * factor
prompt: |
  A satellite with a constant load of ${{P}}\,\text{W}$ has an orbital period of ${{T}}$ minutes and an eclipse fraction of ${{f}}$. The battery's round-trip efficiency is ${{etab}}$. How much power must the array produce while in sunlight so that the battery ends each orbit as full as it began?
answer: Pa
unit: W
hints:
  - Find the minutes in eclipse and in sunlight first.
  - In sunlight the array runs the load directly and also pays back the eclipse energy, divided by the round-trip efficiency.
solution: |
  Split the orbit first. The eclipse lasts $t_e = {{f}} \times {{T}} = {{te}}\,\text{min}$, and the rest is sunlight, $t_s = {{T}} - {{te}} = {{ts}}\,\text{min}$.

  Over one orbit, what the array makes in sunlight has to run the load for that time and also put back the eclipse energy, grossed up for the battery's round trip. Divided through by $t_s$, that balance gives

  $$P_\text{array} = P_\text{load}\left(1 + \frac{t_e}{\eta_b\,t_s}\right) = {{P}}\left(1 + \frac{ {{te}} }{ {{etab}} \times {{ts}} }\right) = {{Pa:4}}\,\text{W}$$

  That's {{factor:3}} times the load.
```

```problem
id: why-shallow-discharge
type: self
level: 2
prompts:
  - |
    A geostationary satellite routinely discharges its battery to 80% depth, while a low-orbit satellite with the same cells is limited to 30%. Explain why, and say what the low-orbit limit costs.
  - |
    A colleague proposes saving mass on a low-orbit satellite by using a battery one third the size and discharging it to 90% in every eclipse. What happens, and when?
rubric:
  - Cycle life falls steeply as depth of discharge rises
  - Low orbit means about 16 eclipses a day, so tens of thousands of cycles over a mission (a geostationary satellite sees fewer than a hundred a year)
  - (For the two satellites) The cost of shallow cycling is the mass of a battery that holds several times the energy actually used
  - (For the small battery) It works at first, then wears out within months
solution: |
  A lithium-ion cell survives far more cycles when each one is shallow, so what decides the depth is how many cycles the battery has to live through. In low orbit it cycles on every revolution, about 16 times a day and roughly 30,000 times in five years, and the depth has to be kept low if it's to last the mission. A geostationary satellite is eclipsed only during two short seasons a year, fewer than a hundred cycles annually, and it can afford deep ones.

  The price in low orbit is mass. At 30% depth, the battery's capacity is more than three times the energy it actually delivers. A small battery cycled deeply on every orbit would work at first and wear out within months.
```

## When sunlight is not enough

Sometimes there isn't enough sunlight to work with. Beyond Jupiter it's too weak (at Saturn, 9.54 AU out, it's down to $1{,}361/9.54^2 \approx 15\,\text{W/m}^2$), on the night side of a slowly rotating world it's gone for days at a time, and on Mars the dust settles on the panels and darkens the sky.

The standard answer is the [[radioisotope-thermoelectric-generator]], a block of plutonium-238 that keeps itself hot by its own radioactive decay, wrapped in thermocouples. A thermocouple is a junction of two different materials that gives a small voltage when one side is hotter than the other, so with the fuel on one side and cooling fins on the other, the generator turns heat straight into electricity. It has no moving parts, and it works the same wherever the Sun is.

What it costs is efficiency and mass. The generator on the Curiosity and Perseverance rovers makes about 110 W of electricity from 2,000 W of heat, about 6%, and has a mass of 45 kg. That's 2.4 W/kg, against 50 or more for a solar array near the Earth.

Its output falls slowly, following the 87.7-year half-life of the fuel:

$$P(t) = P_0\left(\tfrac12\right)^{t/87.7\,\text{yr}}$$

That's the fuel alone. The thermocouples age too, so real units decline somewhat faster. The two Voyager spacecraft were launched in 1977 with about 470 W each, and they're still transmitting on less than half of that. Decay alone, over nearly fifty years, would have left them $0.5^{49/87.7} \approx 0.68$ of it, about two thirds, so the aging thermocouples have taken a good share too.

Two more sources complete the list: fuel cells, which combine hydrogen and oxygen and powered the Apollo spacecraft and the Space Shuttle, and fission reactors.

| Source | Good for | Limits |
|:--|:--|:--|
| Solar array + battery | almost everything out to Mars; Jupiter with very large arrays | distance, eclipse, dust, array area |
| Radioisotope generator | outer planets, long nights, rovers | a few hundred watts; scarce fuel; mass |
| Fuel cells | days to weeks of high power (crewed capsules) | consumes reactants |
| Fission reactor | tens of kilowatts and up, anywhere | development, mass, politics |

```problem
id: rtg-decay
level: 2
params:
  P0: {range: [100, 480], step: 10}
  t: {range: [5, 50], step: 5}
derived:
  P: P0 * 0.5 ^ (t / 87.7)
  pct: 100 * P / P0
prompt: |
  A radioisotope generator fueled with plutonium-238 (half-life 87.7 years) produces ${{P0}}\,\text{W}$ at launch. Counting only the decay of the fuel, what does it produce ${{t}}$ years later?
answer: P
unit: W
solution: |
  The power follows the fuel, and the fuel halves every 87.7 years, so after ${{t}}$ years it has gone through ${{t}}/87.7$ of a half-life:

  $$P = P_0\left(\tfrac12\right)^{t/87.7} = {{P0}} \times 0.5^{ {{t}}/87.7 } = {{P:4}}\,\text{W}$$

  That's ${{pct:3}}\%$ of the value at launch. Planners of outer-planet missions schedule their instruments around this curve, switching instruments off for good as the power available declines.
```

:::recap
- Array power is $S\,\eta\,A\cos\theta$ times the losses, and the array is sized for the end of life. Good cells give roughly 300–350 W/m² at the Earth's distance.
- Sunlight falls as $1/d^2$: about 590 W/m² at Mars and 50 W/m² at Jupiter.
- With the Sun in the orbit plane, the eclipse fraction is $\arcsin(R/r)/\pi$, about 36 minutes of every 92 at 400 km. A high beta angle shortens or removes the eclipse.
- Battery capacity is the eclipse energy divided by the discharge efficiency and the depth of discharge, and low orbit forces shallow cycling.
- The array must be oversized by a factor of $1 + t_e/(\eta_b t_s)$ to recharge the battery, about 1.7 in low orbit.
- Where sunlight is too weak, radioisotope generators supply a few hundred watts for decades.
:::
