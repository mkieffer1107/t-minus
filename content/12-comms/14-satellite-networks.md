---
id: satellite-networks
title: Starlink and Satellite Networks
summary: The architecture of a low-orbit internet, with thousands of satellites, steerable beams and lasers between them.
minutes: 42
prereqs:
  - link-budget
  - orbit-zoo
  - optical-comms
exercises:
  - link-budget
  - orbit-zoo
objectives:
  - Describe the user-link, gateway and inter-satellite segments of a LEO constellation
  - Explain spot beams, frequency reuse and handovers
  - Compare latency over LEO, GEO and terrestrial fiber
  - Estimate constellation capacity per unit area and what limits it
  - Estimate the propellant needed to deorbit a satellite at end of life
terms:
  - spot-beam
  - frequency-reuse
  - handover
  - multiple-access
  - gateway-station
  - propagation-latency
  - delay-tolerant-networking
  - bent-pipe
notes: 'Latency 550 km about 4 ms up+down vs GEO about 240 ms (one-way across the system; double for a request/response); vacuum c vs about 0.67c in fiber so lasers can beat fiber on long routes. Capacity is bits/s/Hz x Hz x reuse / area. Direct-to-cell and deorbit/debris stewardship mentioned. Figures hedged as "approximately, as publicly described". Widget latency-by-route.'
---

Two people at opposite ends of a long ocean cable are talking on a video call. Their voices and faces cross the ocean as light in a glass fiber, and light in glass is slow: it goes at only about two thirds of its speed in vacuum. The cable doesn't take the short way, either. It follows the coasts and the sea floor, so it's longer than the straight line between the two cities.

Now send the same call another way. Beam it up to a satellite 550 km overhead, pass it from satellite to satellite on lasers, and bring it back down near the other person. That path is longer than the straight line too, since it has to climb and then come down again, but every kilometer of it is vacuum, and the light goes at full speed. Over a long enough route the path through the sky beats the path under the sea, and we'll work out how long is long enough.

That's one reason to build a network of thousands of low satellites, and building one is hard. Each satellite moves at 7.6 km/s and is over any one user for only a few minutes, and every user needs a beam pointed at them. The orbits these constellations fly are the ones from [the orbit zoo](lesson:orbit-zoo), and their radio links have to close the same [[link-budget|link budget]] as any other, worked out in [its own lesson](lesson:link-budget). A word of caution about the numbers. These systems keep changing, and their operators publish only part of what they do, so the figures here are approximate and as publicly described. Starlink, the largest of them, supplies several, among them the 550 km altitude of its first shell. (During 2026 SpaceX has been moving its satellites down to below 500 km. I'll keep to 550.)

## Three segments

Follow one packet from a house to the internet. It starts at a small terminal on the roof, which these days is usually a flat [[phased-array|phased array]]: a panel of many small antennas whose signals are shifted in phase so that together they form one beam, and the beam can be swung across the sky electronically, with nothing moving, as in [the antennas lesson](lesson:antennas). It has to swing, because the satellite it's talking to is crossing the sky at 7.6 km/s. This first hop, between the terminal and the satellite, is the user link, and publicly filed designs put it in Ku-band, roughly 11 to 14 GHz.

Now the packet is at the satellite, and it still has to reach the internet, which lives in fiber on the ground. The simplest thing the satellite can do is behave like a mirror in the sky. Whatever the user sends up, it amplifies, shifts to another frequency, and sends straight back down to a large ground station that's wired into the fiber backbone. That station is a [[gateway-station|gateway]], and the hop down to it is the gateway link. A gateway carries the traffic of a great many users, so it has bigger antennas than any user, and its links use higher bands with more bandwidth (publicly, Ka-band, to which Starlink's newer satellites add E-band, above 70 GHz).

A satellite that only repeats what it hears is called a [[bent-pipe]], and a GEO broadcast satellite works this way. For a low satellite it has a cost. The gateway has to be *in view of the same satellite* as the user, and a satellite at 550 km serves a footprint less than 2,000 km across (we'll work it out properly in a later section). So no user can be farther from a gateway than about one footprint diameter, some 2,000 km at the very most and less in practice, and serving users everywhere means gateways scattered across every region served, each close enough to its users that one satellite can see both.

:::think
A ship in the middle of the Pacific is 3,000 km from the nearest gateway. What happens to it under a pure bent-pipe design, and what would you have to add to serve it?

---

Under a pure bent pipe the ship gets nothing. The satellite overhead can see the ship, but no gateway, so the signal has nowhere to go. What's needed is a way to carry the traffic onward while it's still in orbit. The satellite passes it over a laser link to a neighbor, which passes it on again, satellite to satellite, until it reaches one that can see a gateway. These are [[inter-satellite-link|inter-satellite links]], and they're the lasers of [the optical communications lesson](lesson:optical-comms).

Adding them changes what the constellation is. It stops being a collection of mirrors and becomes a set of routers in orbit, which needs switching on board every satellite and a routing system that keeps up with a network whose connections change all the time as the satellites move. In return it can serve polar regions, oceans and deserts without a gateway on every coast.
:::

So a broadband constellation has three kinds of link: user links between the satellites and the terminals, gateway links down to the stations on the fiber, and laser links between the satellites themselves, a mesh in the sky. The model below builds all three on a tabletop. Follow the lit packet from the house to the gateway, watch the terminal hand over from one satellite to the next at the 25° mask, and then move the gateway out of the serving satellite's view and see which way the packet has to go.

::widget{name="network-model"}

## Spot beams and reuse

From 550 km a single satellite can serve a circle of ground nearly 2,000 km across. That's far too big for one beam, because everyone inside a beam shares its spectrum, and with one beam for that whole circle each user would get a sliver. So the satellite's phased arrays make many narrow beams instead, each a [[spot-beam]] lighting a small cell on the ground.

How narrow can a beam be? Think first about what it ought to depend on. A bigger antenna makes a tighter beam, but "bigger" has to mean bigger compared with the wavelength, since that's the only length the wave knows about. And a beam spreads out at a fixed angle, so the patch it lights grows in proportion to how far away the ground is, which brings in the altitude. [The antennas lesson](lesson:antennas) gave us the angle. The [[beamwidth]] of an aperture $D$ across, at wavelength $\lambda$, is about

$$\theta \approx 70°\,\frac{\lambda}{D}$$

Let's try it at 12 GHz, in the user band. The wavelength is $\lambda = c/f = (3\times10^8\,\text{m/s})/(12\times10^9\,\text{Hz}) = 2.5\,\text{cm}$, and an array about 1 m across gives $70° \times 0.025 = 1.75°$, which is $0.0305\,\text{rad}$. Straight down, at nadir, the ground is 550 km away, and the spot is the angle in radians times that distance, $0.0305\times550 = 17\,\text{km}$ across. Starlink's cells, as publicly described, are about 20 km across, so we're at the same scale.

Narrow beams make [[frequency-reuse]] possible, and that's where the capacity comes from. Two beams far enough apart can transmit on the same frequency without bothering each other, because by the time one beam's energy reaches the other's cell it has fallen away to almost nothing. Neighbors can't share a frequency, but cells a little farther apart can. So we cut the band into $K$ pieces and give each cell one of them, arranged so that no two neighbors match. $K$ is the reuse factor, the number of distinct channels in a cluster of cells. If $B$ is the whole band, each cell gets $B/K$ hertz of it, and yet the whole band is used again and again across the map.

The drawing shows the commonest small pattern, $K = 4$. The cells are drawn as hexagons because hexagons tile the plane with no gaps and come close to the round spots. Every hexagon has six neighbors, and the four bands can still be laid out so that no neighbor shares a cell's band and the nearest repeat of any band is always two cells away. Each cell has a quarter of the spectrum, and every group of four cells uses all of it.

::figure[Frequency reuse with four bands. No two neighboring cells share a band, and each band repeats two cells away, so every group of four cells uses the whole spectrum again.]{src="figures/satellite-networks-reuse.svg" alt="Spot-beam cells drawn as hexagons tiling the ground, each labeled with one of four frequency bands, 1 to 4, arranged so that no two neighboring cells share a band. Cells that reuse the same band are two cells apart. On the right, the available spectrum B is split into four bands, so each cell uses a quarter of it, and every band is used again and again across the map."}

:::think
Suppose two adjacent beams use the same frequency, and a user sits right on the boundary between them. What goes wrong? And what does that tell you about how channels should be handed out to neighboring cells?

---

The user hears two equally strong signals on the same frequency, the one they want and one they don't. The signal-to-interference-plus-noise ratio (SINR) is then about 0 dB. The interference is as loud as the signal, and at that ratio only the slowest, most robust modulation and coding get anything through. Reuse only works when the interfering beam is much weaker than the wanted one, and what makes it weaker is distance, helped by the antenna's low side lobes. So neighboring cells get *different* channels, and cells that share a channel are kept apart, with other cells between them.

That's the trade at the center of the design. A smaller $K$ reuses the band more aggressively and puts more capacity on each square kilometer, but it also brings the cells that share a channel closer together, and the interference goes up.
:::

Reuse divides the spectrum among the cells. Inside one cell there's still the question of how its users share their beam, and the rule for that, who transmits when and on which channel, is a [[multiple-access]] scheme. The classic three divide the channel by frequency (FDMA), by time (TDMA) or by code (CDMA); GPS, in [the GNSS lesson](lesson:gnss), uses code division. Broadband systems today mostly have the satellite hand out slots in time and frequency together, a combination much like the one mobile phone networks use.

```problem
id: spot-size
level: 2
params:
  D: {range: [0.5, 2], step: 0.25}
  f: {choice: [12, 20]}
  h: {choice: [340, 550, 1100]}
derived:
  lam: 299792458 / (f * 1e9)
  th: rad(70 * lam / D)
  spot: th * h
prompt: |
  A satellite's phased array, ${{D}}\,\text{m}$ across, transmits at ${{f}}\,\text{GHz}$ from an altitude of ${{h}}\,\text{km}$. Taking the beamwidth as $\theta \approx 70\lambda/D$ degrees, how wide is the spot it lights on the ground directly below, in km?
answer: spot
unit: km
hints:
  - Put the beamwidth in radians. Straight down, the spot's width is that angle times the altitude.
solution: |
  Start with the wavelength, $\lambda = c/f = {{lam:4}}\,\text{m}$. The beamwidth is $70\lambda/D$ degrees, and in radians that's $\theta \approx {{th:4}}\,\text{rad}$.

  Straight down, the beam spreads over the angle times the distance to the ground, so the spot width is $\theta h = {{th:4}}\times{{h}}\,\text{km} \approx {{spot:3}}\,\text{km}$.

  Away from nadir the spot gets stretched along the ground, by roughly $1/\sin\varepsilon$ for a beam that arrives at an elevation $\varepsilon$, so the beams near the edge of coverage light larger ellipses.
```

## How much ground one satellite serves

The satellites themselves don't stay put. A satellite at 550 km goes once around the Earth in 95.5 minutes, and a terminal can only use it while it's above some minimum [[elevation-angle|elevation angle]] $\varepsilon$, publicly around 25°, which keeps the signal off the long, low paths through the atmosphere near the horizon. How big a patch of ground can use one satellite? We can guess which way the answer goes before doing any geometry. A higher satellite sees more of the Earth, so the patch should grow with altitude, and a stricter mask should shrink it.

We met the triangle that answers this in [the orbit zoo](lesson:orbit-zoo), and I'll go through it again, because the numbers it gives run through the rest of the lesson. The labels change a little: the user U is now a terminal $T$, the altitude $z$ is $h$ again (as everywhere outside the Orbits part), and the angle at the center, $\lambda$ there, gets a subscript, $\lambda_c$, so that it can't be confused with a wavelength. The corners are the Earth's center $O$, a terminal $T$ at the very edge of the footprint, and the satellite $S$, as in the drawing below. We know two of the sides, $OT = R_E$ and $OS = R_E + h$. And we know one angle. At $T$ the line to the satellite rises $\varepsilon$ above the local horizon, and the horizon is perpendicular to the radius $OT$, so the angle inside the triangle at $T$ is $90° + \varepsilon$.

Two sides and the angle opposite one of them is exactly what the law of sines needs. It says that the sine of each angle, divided by the side opposite it, is the same at all three corners. The side $OT = R_E$ faces the angle at the satellite, which we'll call $\eta$ (the nadir angle, measured from straight down), and the side $OS = R_E + h$ faces the $90° + \varepsilon$ at the terminal. So, using $\sin(90° + \varepsilon) = \cos\varepsilon$,

$$\frac{\sin\eta}{R_E} = \frac{\sin(90° + \varepsilon)}{R_E + h} \quad\Longrightarrow\quad \sin\eta = \frac{R_E\cos\varepsilon}{R_E + h}$$

What we really want is the angle at the Earth's center, because that's what measures the footprint along the ground. Call it $\lambda_c$. The three angles add to $180°$, so $\lambda_c = 180° - (90° + \varepsilon) - \eta = 90° - \varepsilon - \eta$. Now $\eta$ is the arcsine of the fraction above, and $90° - \arcsin x = \arccos x$, so the $90°$ and the $\eta$ combine into one arccosine, and the footprint's half-angle, measured at the Earth's center, is

$$\lambda_c = \arccos\!\left(\frac{R_E\cos\varepsilon}{R_E + h}\right) - \varepsilon.$$

Does it behave? Put $\varepsilon = 0$, so that the line of sight just grazes the Earth, and it gives $\cos\lambda_c = R_E/(R_E+h)$, the familiar angle out to the horizon. Let $h \to 0$ instead, and the fraction becomes $\cos\varepsilon$, whose arccosine is $\varepsilon$, so $\lambda_c \to 0$, as it must for a satellite sitting on the ground. And raising $h$ shrinks the fraction and makes its arccosine bigger, so the footprint grows with altitude, as we guessed.

The third side of the triangle, $TS$, is the slant range $d$ from the terminal to a satellite at the edge of coverage. The law of sines gives that too, from the side opposite $\lambda_c$: $d = R_E\sin\lambda_c/\sin\eta$. At 550 km and $25°$ it comes to about 1,120 km, roughly twice the altitude.

::figure[The footprint triangle. The angle at the terminal is $90° + \varepsilon$. The law of sines gives the nadir angle $\eta$ at the satellite, and the angle left over at the Earth's center is the footprint half-angle $\lambda_c$.]{src="figures/satellite-networks-footprint.svg" alt="The geometry of one satellite's footprint. A triangle joins the Earth's center O, a terminal T at the edge of the footprint, and the satellite S above the center of the footprint. At T the line to the satellite rises at the elevation mask angle epsilon above the local horizon, so the angle of the triangle at T is 90 degrees plus epsilon. The angle at S is the nadir angle eta and the angle at O is the footprint half-angle lambda c; the three add to 180 degrees. The side TS is the slant range d. The footprint is the arc of ground between the two edges."}

## Passes and handovers

A terminal can use a satellite only while it sits inside that satellite's footprint, so the footprint also tells us how long each satellite lasts.

:::example[How long does a satellite stay overhead?]
A satellite at $h = 550\,\text{km}$ passes directly over a terminal whose minimum elevation is $\varepsilon = 25°$. How long can the terminal use it? Ignore the Earth's rotation.

---

First the footprint's half-angle. The fraction inside the arccosine is $R_E\cos\varepsilon/(R_E+h) = 6{,}371\times0.9063/6{,}921 = 0.8343$, whose arccosine is $33.46°$, so $\lambda_c = 33.46° - 25° = 8.46°$. On the ground that's about 940 km on each side of the track.

Going straight over, the satellite is usable from one edge of the footprint to the other, so it sweeps $2\lambda_c = 16.9°$ of its orbit. A whole orbit, $360°$, takes one [[orbital-period|period]],

$$T = 2\pi\sqrt{\frac{(R_E+h)^3}{\mu}} = 95.5\,\text{min} = 5{,}730\,\text{s},$$

so the pass lasts $16.9/360$ of that:

$$t = \frac{16.9°}{360°}\times5{,}730\,\text{s} \approx 270\,\text{s} \approx 4.5\,\text{minutes}.$$

Four and a half minutes is the best case. A pass off to one side crosses a shorter chord of the footprint and is over sooner. So a terminal has to change satellites at least every few minutes, and more often when the pass is off-center. The switch from one satellite to the next is a [[handover]]. What saves the situation is that none of this is a surprise. The network knows every orbit, so it can plan each handover in advance and make the new link before it breaks the old one.
:::

Here's a handover from the terminal's point of view. The mask lines at $25°$ bound the cone of sky the terminal can use. The satellite it's been talking to is about to sink below the mask on one side, and the next one has just risen above it on the other. The terminal's phased array forms a beam toward the newcomer before it lets go of the old one, so for a moment both links are up, and no packet is lost in the switch.

::figure[A handover. The terminal links to the rising satellite before the setting one drops below the 25° mask, so the two links overlap briefly: make before break.]{src="figures/satellite-networks-handover.svg" alt="A handover. A user terminal can use a satellite only while it is more than 25 degrees above the horizon, inside the cone between two mask lines. Satellite A, moving along its track, is about to drop below the mask on one side while satellite B has just risen above it on the other. The terminal links to B before it drops A. A timeline below shows the two links overlapping for a short time: make before break."}

That's the ideal, and it takes a terminal that can hold two beams at once. Starlink's standard terminal, as far as outsiders have measured, holds only one. Every 15 seconds the network decides afresh which satellite the terminal gets, usually one high in the sky, so the changes come well before the mask forces them, and a few packets can be lost in each.

```problem
id: pass-duration
level: 2
params:
  h: {range: [400, 1200], step: 50}
  eps: {range: [20, 40], step: 5}
  Re: 6371
  mu: 398600
derived:
  lc: acos(Re * cosd(eps) / (Re + h)) - rad(eps)
  T: 2 * pi * sqrt((Re + h) ^ 3 / mu)
  t: 2 * lc / (2 * pi) * T
  lcd: deg(lc)
prompt: |
  A satellite in a circular orbit at ${{h}}\,\text{km}$ passes straight over a ground terminal that can only use it above ${{eps}}°$ elevation. For how many seconds can the terminal use it? Ignore the Earth's rotation, and use $R_E = 6{,}371\,\text{km}$ and $\mu = 398{,}600\,\text{km}^3/\text{s}^2$.
answer: t
unit: s
tolerance: 0.03
hints:
  - The footprint's half-angle at the Earth's center is $\lambda_c = \arccos\!\big(R_E\cos\varepsilon/(R_E+h)\big) - \varepsilon$.
  - The satellite is usable while it sweeps $2\lambda_c$ of an orbit that takes one period $T$ to go all the way around.
solution: |
  First the half-angle of the footprint, measured at the Earth's center:

  $$\lambda_c = \arccos\!\left(\frac{6{,}371\cos {{eps}}°}{6{,}371+{{h}}}\right) - {{eps}}° = {{lcd:5}}° \approx {{lc:4}}\ \text{rad}$$

  Then the period of the orbit:

  $$T = 2\pi\sqrt{\frac{(6{,}371+{{h}})^3}{398{,}600}} = {{T:4}}\,\text{s}$$

  The satellite is usable while it crosses the footprint from edge to edge, an angle $2\lambda_c$ out of the $2\pi$ of a whole orbit, so it's usable for that fraction of a period:

  $$t = \frac{2\lambda_c}{2\pi}T \approx {{t:3}}\,\text{s}$$

  Higher orbits and lower elevation masks give longer passes, but then each satellite has a bigger area to cover, and covers it more thinly.
```

## Latency, and the speed of light in glass

Start with the shortest trip there is. A user sends a packet up to a satellite directly overhead, and the satellite sends it straight down to a gateway directly below. The packet travels $2h$ at the speed of light, so it takes $2h/c$, which for 550 km is

$$\frac{2h}{c} = \frac{2\times550\,\text{km}}{299{,}792\,\text{km/s}} = 3.7\,\text{ms}$$

and for GEO, at 35,786 km, the same sum gives 239 ms. These are one-way delays, from the user through the satellite to the gateway, and they're minimums, since a satellite off to one side is farther away. A request and its response make the trip twice, so a LEO network adds about 7 ms of [[propagation-latency]] to a round trip and a GEO network about half a second (the orbit-zoo lesson got 0.48 s). Half a second is enough to spoil a conversation. It's just as bad for any protocol that waits to hear that one piece of data arrived before it sends the next, because every exchange then costs half a second of waiting. The 7 ms, for its part, is only the light's share of what a LEO user waits. The packets also queue for their turn on the radio link and cross the network on the ground, and SpaceX gave 26 ms as the median for Starlink's customers in the United States in June 2025.

Now fiber. Glass has a refractive index of about 1.5, so light in it goes at about $c/1.5 = 0.67c$, and every kilometer takes 50% longer than it would in vacuum. On top of that, real cables follow coasts and sea floors rather than great circles, so a cable is longer than the great-circle distance $d$ by a route factor $\beta$, commonly 1.1 to 1.5.

The laser route runs at $c$, but it pays in two other ways. First, it has to climb to the shell and come down again. I'll take the simplest way of doing that: straight up from the first city to a satellite overhead, and at the far end straight down from a satellite overhead to the second city, which adds $2h$ of path. Second, the part in between runs along a shell whose radius is $(R_E+h)/R_E$ times the Earth's, 8.6% larger for 550 km, so the crossing is 8.6% longer than the great circle on the ground. Real legs are slanted, because the satellite a terminal uses is seldom straight overhead, and real routes zigzag from satellite to satellite instead of following the great circle, so a real path can differ from this one by tens of percent, and it's more often longer than shorter. The drawing shows the two routes side by side. In each case the time is the length of the path divided by the speed along it:

$$t_\text{fiber} = \frac{\beta\,d}{0.67\,c}, \qquad t_\text{LEO} = \frac{d\,(R_E+h)/R_E + 2h}{c}.$$

::figure[Two routes between distant cities. The fiber follows the sea floor, longer than the great circle and slower, at about $0.67c$. The laser route climbs $h$ to the shell, crosses at $c$ along a shell slightly larger than the Earth, and comes down $h$ again.]{src="figures/satellite-networks-routes.svg" alt="Two routes between two cities on a curved Earth. The fiber route runs along the sea floor, longer than the great circle by a route factor beta because it follows coasts and the sea bed, and light in the glass travels at about 0.67 c. The laser route climbs straight up to a satellite about 550 km overhead, crosses from satellite to satellite along a shell slightly larger than the Earth, and comes straight down again, all at the full speed of light. Each up or down leg is one altitude h long."}

Look at how each time grows with distance. Both are straight lines in $d$. Multiply each by $c$ to compare the slopes: the fiber's is $\beta/0.67$, about 1.9 for $\beta = 1.3$, and the laser route's is only $(R_E+h)/R_E = 1.086$. But the laser route starts with a fixed penalty of $2h$ for the climb and the descent, where fiber starts from zero. So fiber wins on short routes, and somewhere the two lines cross. To find where, set the two times equal and multiply both sides by $c$:

$$\frac{\beta\,d}{0.67} = d\,\frac{R_E+h}{R_E} + 2h$$

Collect the terms in $d$ on the left, $d\,\big[\beta/0.67 - (R_E+h)/R_E\big] = 2h$, and divide by the bracket. That gives the break-even distance,

$$d^* = \frac{2h}{\beta/0.67 - (R_E+h)/R_E}$$

For $\beta = 1.3$ and $h = 550$ km it's $1{,}100/(1.940 - 1.086) = 1{,}100/0.854$, about 1,300 km. Beyond that, at least in this simple geometry, the route through the sky is the faster one.

::widget{name="latency-by-route"}

Try a transatlantic route of 5,600 km. Fiber with $\beta = 1.3$ means $7{,}280\,\text{km}$ of glass at about 200,900 km/s, which is about 36 ms one way. The laser route is $5{,}600\times1.086 + 1{,}100 \approx 7{,}180\,\text{km}$ at full speed, about 24 ms. That's 12 ms saved, but I've left things out. The switching delay at each satellite, the zigzag of a real route, and congestion all eat into the gain in practice. How much is left depends on the route and on the design, so read the figure as an optimistic estimate.

```problem
id: latency-leo-geo
level: 1
quick: true
params:
  h: {choice: [340, 550, 1200, 35786]}
derived:
  t: 2 * h / 299792.458 * 1000
prompts:
  - |
    A user terminal sends a packet up to a bent-pipe satellite directly overhead at an altitude of ${{h}}\,\text{km}$, and the satellite sends it straight down to a gateway directly below it. What is the shortest possible one-way propagation delay, in milliseconds?
  - |
    What is the least time, in ms, that a signal can take to go from the ground up to a satellite ${{h}}\,\text{km}$ overhead and back down again?
answer: t
unit: ms
hint: The signal travels $2h$ at the speed of light, $c = 299{,}792\,\text{km/s}$.
solution: |
  The signal goes up $h$ and comes down $h$, all at the speed of light:

  $$t = \frac{2h}{c} = \frac{2\times{{h}}\,\text{km}}{299{,}792\,\text{km/s}} = {{t:3}}\,\text{ms}$$

  A request and its reply each make that crossing, so the round trip takes twice as long.
```

```problem
id: fibre-vs-leo
level: 2
params:
  d: {range: [6000, 15000], step: 500}
  f: {range: [1.2, 1.5], step: 0.05}
derived:
  tf: d * f / (0.67 * 299792.458) * 1000
  tl: (d * (6371 + 550) / 6371 + 2 * 550) / 299792.458 * 1000
  diff: tf - tl
prompt: |
  Two cities are $d = {{d}}\,\text{km}$ apart along a great circle. The fiber route between them is ${{f}}$ times as long as that, and light in it travels at $0.67c$. A LEO constellation at $h = 550\,\text{km}$ carries the same traffic over laser links, straight up, along the shell and straight down, a path $d(R_E+h)/R_E + 2h$ long (take $R_E = 6{,}371\,\text{km}$), at $c$. How many milliseconds sooner does the satellite route deliver the signal, one way?
answer: diff
unit: ms
hints:
  - Work out each latency on its own, then subtract.
solution: |
  Fiber: the path is ${{f}}$ times the great circle, at $0.67c$, so $t_f = \dfrac{ {{f}}\times{{d}} }{0.67\times299{,}792}\,\text{s} \approx {{tf:4}}\,\text{ms}$.

  Satellite: the path is ${{d}}\times(6{,}921/6{,}371) + 2\times550 = {{d}}\times1.08633 + 1{,}100\,\text{km}$, all at $c$, giving $t_s = {{tl:4}}\,\text{ms}$.

  Difference: ${{tf:4}} - {{tl:4}} \approx {{diff:3}}\,\text{ms}$, and that's before any switching delays, which take some of it back.
```

All of this assumes delays of milliseconds. Go much farther and the assumption breaks. Mars is 3 to 22 light-minutes away, one way, depending on where the two planets are, and the ordinary internet protocols are built around prompt acknowledgments: send something, hear back that it arrived, send more. Waiting 6 to 44 minutes for every acknowledgment doesn't work. [[delay-tolerant-networking|Delay-tolerant networking]] gives up on the idea of a connection altogether. Data travels as *store-and-forward bundles*: each node holds what it has until the next link is available and then passes it on, and there's no end-to-end session at all. NASA uses this bundle protocol on the International Space Station, and since January 2026 it's a regular service of the agency's near-Earth and deep-space networks. It's the natural interplanetary counterpart of the mesh of routers we've been building in orbit.

## Capacity per square kilometer

How many bits per second can the sky deliver to a square kilometer of ground? We have all the pieces now, so let's put them together, starting from one cell. With a reuse factor $K$, each cell has $B/K$ hertz of spectrum. Each hertz carries some number of bits per second, the [[spectral-efficiency|spectral efficiency]] $\eta$. (It's no relation to the nadir angle $\eta$ of the footprint triangle. Both subjects use the letter, and I've kept the usual one in each.) How big $\eta$ can be is set by the signal-to-noise ratio, through Shannon's formula from [the capacity lesson](lesson:channel-capacity), the [[shannon-hartley-theorem|Shannon–Hartley theorem]]. Divide its capacity by the bandwidth and you get the most bits per second that one hertz can carry:

$$C = B\log_2\!\left(1 + \frac{S}{N}\right) \qquad\Longrightarrow\qquad \eta \le \frac{C}{B} = \log_2\!\left(1 + \frac{S}{N}\right)$$

So one cell carries $\eta B/K$ bits per second, and dividing by the cell's area gives the capacity per unit area:

$$\frac{C}{\text{area}} = \frac{\eta\,B}{K\,A_\text{cell}}.$$

:::example[Capacity of a cell]
Suppose there are 2 GHz of downlink spectrum, an average spectral efficiency $\eta = 3\,\text{bit/s/Hz}$ (high-order modulation at good SNR), a reuse factor $K = 4$, and cells 17 km in diameter, the size we estimated for a 1 m array. These values are illustrative, not Starlink's published figures. What is the capacity per square kilometer, and per cell?

---

A cell is a circle of radius 8.5 km, so its area is $\pi(8.5)^2 = 227\,\text{km}^2$, and

$$\frac{C}{\text{area}} = \frac{3\times2\times10^{9}\,\text{bit/s}}{4\times227\,\text{km}^2} = 6.6\,\text{Mbit/s per km}^2$$

Per cell it's the same thing without dividing by the area, $3\times2\times10^{9}/4\,\text{bit/s} = 1.5\,\text{Gbit/s}$. That sounds like a lot until you count who's sharing it. In the busy evening hours a cell can have a few hundred subscribers online, and 300 active users splitting 1.5 Gbit/s get 5 Mbit/s each.

Notice what isn't in $\eta B/(K A_\text{cell})$: the number of satellites overhead. That's because the formula takes for granted that the cell has a beam on it all the time, and beams are what the satellites supply. One satellite's footprint holds about 12,000 cells of this size, and to light them all, at 1.5 Gbit/s apiece, it would have to send 18,000 Gbit/s. The V2 Mini, the satellite that makes up most of Starlink at the end of 2026, is quoted at about 96 Gbit/s, enough for 64 of them. So as long as cells are waiting for a beam, twice the satellites carry about twice the traffic. A busy cell that already has its beam is another matter. There the formula is the ceiling, and more satellites raise it in only two ways: (a) by putting more satellites in view of the cell, so that different ones can serve it on different channels or beams, and (b) by allowing smaller cells.
:::

```problem
id: capacity-density
level: 2
params:
  B: {range: [0.5, 3], step: 0.5}
  eta: {range: [2, 5], step: 0.5}
  K: {choice: [3, 4, 7]}
  dc: {range: [10, 30], step: 5}
derived:
  A: pi * (dc / 2) ^ 2
  cell: eta * B * 1000 / K
  cap: cell / A
prompt: |
  A constellation has ${{B}}\,\text{GHz}$ of downlink spectrum, an average spectral efficiency of ${{eta}}\,\text{bit/s/Hz}$, a reuse factor of ${{K}}$ and circular cells ${{dc}}\,\text{km}$ in diameter. What is the average capacity per unit area, in Mbit/s per km²?
answer: cap
unit: Mbit/s/km²
hints:
  - One cell carries $\eta B/K$. Divide that by the cell's area, $\pi(d/2)^2$.
solution: |
  The cell is a circle ${{dc}}$ km across, so its area is $\pi({{dc}}/2)^2 = {{A:4}}\,\text{km}^2$.

  It gets $1/{{K}}$ of the spectrum, at ${{eta}}$ bits per second for every hertz, so it carries ${{eta}}\times{{B}}\times10^{9}/{{K}}\,\text{bit/s} = {{cell}}\,\text{Mbit/s}$.

  Spread that over the cell's area:

  $$\frac{C}{\text{area}} = \frac{ {{cell}} }{ {{A:4}} } \approx {{cap:3}}\,\text{Mbit/s per km}^2$$
```

```problem
id: reuse-expression
type: expression
level: 1
quick: true
vars: {eta: [1, 6], B: [1.0e8, 2.0e9], K: [1, 8], A: [50, 500]}
prompt: |
  A cell of area `A` is served from a total bandwidth `B`, with spectral efficiency `eta` (bit/s per Hz) and reuse factor `K`. Write an expression for the capacity per unit area.
answer: eta * B / (K * A)
answerTex: \frac{\eta B}{K A}
solution: |
  With reuse factor $K$, a cell can use only $B/K$ of the spectrum, and each hertz of it carries $\eta$ bit/s, so the cell's capacity is $\eta B/K$. Spread that over the cell's area:

  $$\frac{\eta B}{K A}.$$

  Every factor in it is something a designer can push on: more spectrum, better modulation and coding, a smaller reuse factor, or smaller cells.
```

## What limits it

Each factor in $\eta B/(K A_\text{cell})$ runs into a limit of its own long before we'd like it to. I'll take them roughly in order of importance.

The spectrum $B$ comes first, because nobody can make more of it. It's regulated, it's shared with other services and with other constellations, and there's only so much to go around.

The spectral efficiency $\eta$ is capped by the signal-to-noise ratio and the interference, through Shannon's formula above. A better SNR lets the link use a higher-order [modulation](lesson:modulation), but rain, low elevation angles and neighboring beams all cost SNR. The reuse factor $K$ we've already met: how small it can go is set by how much neighboring beams leak into each other.

The cell size $A$ is set by the antenna aperture on the satellite, since the spot is the beamwidth times the altitude and the beamwidth goes as $\lambda/D$. Smaller cells need bigger arrays or lower orbits, and more beams cost power and mass.

Then come two limits that don't appear in the fraction at all. Demand is uneven: a cell over a city is overloaded while a cell over the ocean sits empty, and the network is limited by its busiest cells, not by its average. And every beam takes transmit power from the solar array and adds heat to the thermal budget, as in [the satellite power lesson](lesson:space-power), so a satellite can light only so many cells at once.

The drawing puts the four factors of $\eta B/(KA)$ next to their limits. The two on top of the fraction are capped by regulation and by physics, and the two underneath are traded off against interference and against the size of the satellite's antenna.

::figure[What sets the capacity per square kilometer. Each factor of $\eta B/(KA)$ has a limit of its own, and the number of satellites appears directly in none of them.]{src="figures/satellite-networks-capacity.svg" alt="What sets the capacity per square kilometer. The capacity per unit area equals eta times B divided by K times A. Each factor has its own limit: the spectrum B is regulated and shared; the spectral efficiency eta is set by the signal-to-noise and interference ratio through Shannon's formula; the reuse factor K is set by how much neighboring beams leak into each other; and the cell area A is set by the satellite's aperture, through the beamwidth times the altitude."}

A newer variant is *direct-to-cell* service, in which satellites with very large arrays talk straight to ordinary mobile phones, so far in spectrum licensed to mobile operators. The phone is the hard end of that link. Look at the [[friis-equation|Friis equation]] from the [link budget lesson](lesson:link-budget), which gives the power received across a distance $d$:

$$P_r = P_t\,G_t\,G_r\left(\frac{\lambda}{4\pi d}\right)^2$$

When the phone transmits, $P_t$ is a fraction of a watt, $G_t$ is the gain of a small antenna that has to work whichever way the phone is held, about one, the distance is fixed by the orbit, and the wavelength by the phone. The only factor left to work with is $G_r$, the satellite's own antenna. On the way down the roles swap, but the phone's antenna is still the weak factor, so either way the satellite has to make up the difference with a very large aperture. As publicly described, the rates in 2026 are modest, of the order of a few megabits per second per beam, shared by everyone in the beam.

```problem
id: sky-vs-fibre-self
type: self
level: 2
prompt: |
  A friend says: "Putting twice as many satellites in orbit will double the internet speed in a city." Using the capacity-per-area formula, say when this is roughly true and when it isn't.
rubric:
  - Roughly true while cells are waiting for a beam. One satellite lights only a few of the cells it can see, so twice the satellites light about twice as many
  - Once a cell has its beam all the time, its capacity per area is set by bandwidth, spectral efficiency, reuse and cell size, not directly by the number of satellites
  - From then on more satellites help only if they add reuse or smaller cells, or put more satellites in view that can use different channels
  - In a busy cell the limit is spectrum and interference, so extra satellites add little unless the cells shrink or spectrum is added
solution: |
  It's roughly true as long as beams are what's short. A satellite can light only a small part of the cells it sees at any one moment, so if the city's cells are waiting their turn for a beam, twice the satellites give them about twice the beam time.

  Once every cell of the city has a beam on it all the time, look at the formula, $C/\text{area} = \eta B/(K A_\text{cell})$. There's no term in it for the number of satellites. Extra satellites help only if they change one of its factors: smaller cells, a lower reuse factor, or more of the spectrum reused in space. If several satellites are in view of one cell, they can serve it on different channels or beams, which in effect multiplies the bandwidth available to that cell, but interference and the satellites' own power limit how far that goes. In a busy city cell, then, the limit is the spectrum and the interference, and doubling the satellites buys little unless the cells shrink or more spectrum is added.

  Where demand is thin, the network is limited by coverage rather than capacity, and more satellites change the speed very little. As a rule of thumb, capacity comes from spectrum and spatial reuse, and the satellites are the means of reusing it.
```

## Disposal at the end of life

A dead satellite at 550 km doesn't come down quickly. The air at that height is thin and the drag on the satellite is weak, so it can stay up for years. One such satellite is a nuisance. Thousands of them, left to themselves, would build up a growing cloud of debris, and the danger is that the cloud feeds itself: a collision makes fragments, and the fragments make more collisions. That runaway is the cascade known as the [[kessler-syndrome|Kessler syndrome]]. So the operators have to bear the cost of getting their satellites out of the way. Regulators now require it (the US FCC, for example, wants new low-orbit satellites disposed of within about five years of the end of their missions), and the constellations publicly describe steering their satellites lower at the end, so that drag finishes the job quickly.

How much does it cost to bring one down? We don't have to stop the satellite, only nudge it. A short burn against the direction of motion turns the circular orbit into an ellipse. The point where we fire stays at 550 km and becomes the ellipse's highest point, its apogee, while the far side of the orbit, half a revolution later, sags down to a new lowest point, the perigee. Put that perigee deep enough in the atmosphere and the air does the rest.

:::think
A satellite is in a circular orbit at 550 km. To deorbit it we lower the perigee to 50 km altitude, deep in the atmosphere, with a single burn at what becomes the apogee. Guess the $\Delta v$ first: tens of m/s, hundreds, or kilometers per second?

---

It's only about 144 m/s. We need the speed on the new ellipse at the point where we fire, to compare with the circular speed there. The ellipse's apogee is where the satellite is now, $r_a = 6{,}371 + 550 = 6{,}921\,\text{km}$, and its perigee is 50 km up, $r_p = 6{,}421\,\text{km}$, so its semi-major axis is the average of the two, $a = (r_a + r_p)/2 = 6{,}671\,\text{km}$. [The vis-viva equation](lesson:vis-viva), $v^2 = \mu(2/r - 1/a)$, gives the speed anywhere on an orbit from the radius and the semi-major axis, and for a circle $a = r$ and it reduces to $v^2 = \mu/r$. So, with $\mu = 398{,}600\,\text{km}^3/\text{s}^2$,

$$v_a = \sqrt{\mu\left(\frac{2}{r_a} - \frac{1}{a}\right)} = 7.445\,\text{km/s},\qquad v_c = \sqrt{\mu/r_a} = 7.589\,\text{km/s}$$

The burn takes away the difference, $v_c - v_a = 144\,\text{m/s}$, about 2% of the orbital speed. It's small because we've hardly changed the orbit. All we asked for was to dip its far side into the air, and lowering the perigee by 500 km changes the semi-major axis by only 250 km out of nearly 7,000.

Now the propellant. [The rocket equation](lesson:rocket-equation), $\Delta v = v_e\ln(m_0/m_f)$, turned around says what fraction of the starting mass is left after the burn, $m_f/m_0 = e^{-\Delta v/v_e}$, so the fraction burned is $1 - e^{-\Delta v/v_e}$. With a Hall thruster at $I_{sp} \approx 1{,}500\,\text{s}$, the exhaust velocity is $v_e = I_{sp}\,g_0 = 14.7\,\text{km/s}$, and the propellant fraction is $1 - e^{-144/14{,}700} \approx 1\%$, about 8 kg for an 800 kg satellite.
:::

In practice an electric thruster can't deliver 144 m/s in one short burn. Its thrust is tiny, so the job takes weeks, and the orbit comes down as a slow spiral rather than with a single impulsive kick, which needs somewhat more $\Delta v$. So treat the impulsive figure as a lower bound. And all of it assumes the satellite still works at the end. One that dies first can't steer itself down at all, and is left to the slow drag we started with, which is why designing for reliability is part of operating responsibly.

Two later lessons go on from here. [One](lesson:starlink-satellites) follows a single satellite from the factory to its burn-up, and [the other](lesson:constellation-operations) works out how thousands of them find routes through the laser mesh, keep out of collisions and look from the ground.

```problem
id: deorbit-propellant
level: 3
params:
  alt: {range: [450, 600], step: 10}
  Isp: {choice: [1500, 2000]}
  m: {range: [300, 800], step: 50}
  mu: 398600
derived:
  ra: 6371 + alt
  rp: 6421
  a: (ra + rp) / 2
  vc: sqrt(mu / ra)
  va: sqrt(mu * (2 / ra - 1 / a))
  dv: (vc - va) * 1000
  ve: Isp * 9.80665
  mp: m * (1 - exp(-dv / ve))
prompt: |
  A satellite of ${{m}}\,\text{kg}$ in a circular orbit at ${{alt}}\,\text{km}$ has to lower its perigee to $50\,\text{km}$ altitude with one impulsive burn at apogee. Its thruster has $I_{sp} = {{Isp}}\,\text{s}$. How many kilograms of propellant does the burn need? Use $\mu = 398{,}600\,\text{km}^3/\text{s}^2$ and $R_E = 6{,}371\,\text{km}$.
answer: mp
unit: kg
tolerance: 0.04
hints:
  - Use vis-viva for the speed at apogee of the new ellipse, with $a = (r_a + r_p)/2$.
  - $\Delta v$ is the circular speed minus that speed. Then use $m_p = m(1 - e^{-\Delta v/v_e})$.
solution: |
  The new ellipse has its apogee where the satellite is now and its perigee 50 km up: $r_a = {{ra}}\,\text{km}$, $r_p = 6{,}421\,\text{km}$, so $a = {{a}}\,\text{km}$.

  The satellite is moving at the circular speed, $v_c = \sqrt{\mu/r_a} = {{vc:5}}\,\text{km/s}$, and at apogee the ellipse needs only $v_a = \sqrt{\mu(2/r_a - 1/a)} = {{va:5}}\,\text{km/s}$.

  The burn takes away the difference, $\Delta v = {{dv:4}}\,\text{m/s}$. With $v_e = {{ve:5}}\,\text{m/s}$, the rocket equation gives the propellant:

  $$m_p = m\left(1 - e^{-\Delta v/v_e}\right) = {{m}}\times\left(1 - e^{-{{dv:4}}/{{ve:5}}}\right) \approx {{mp:3}}\,\text{kg}$$

  That's about one percent of the satellite's mass or less, a small price for leaving the orbit clear.
```

:::recap
- A LEO network has user links, gateway links and laser inter-satellite links. A bent pipe needs a gateway in view of the same satellite; inter-satellite links let traffic cross oceans.
- Phased arrays form spot beams that make small cells, and frequency reuse repeats the spectrum across them. A satellite at 550 km is usable for at most about 4.5 minutes, so handovers are frequent and planned in advance.
- The propagation latency through LEO is a few milliseconds up and down, against about 240 ms for GEO (one way across the system). Light in vacuum beats fiber ($0.67c$ on a winding route) beyond about 1,300 km in the simplest geometry, and farther in practice.
- A cell that has a beam all the time gets a capacity per area of $\eta B/(K A_\text{cell})$, set by spectrum, spectral efficiency, reuse and cell size. The number of satellites sets how many cells can have a beam at once.
- A deorbit from 550 km costs only 144 m/s or so, about 1% of the satellite's mass in propellant, so disposal at the end of life is cheap compared with the debris it prevents.
:::
