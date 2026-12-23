---
id: satellite-networks
title: Starlink and Satellite Networks
summary: The architecture of a low-orbit internet, with thousands of satellites, steerable beams and lasers between them.
minutes: 105
prereqs:
  - link-budget
  - orbit-zoo
  - optical-comms
  - electric-propulsion
exercises:
  - orbit-zoo
  - channel-capacity
  - electric-propulsion
objectives:
  - Describe the user-link, gateway and inter-satellite segments of a LEO constellation, and find how far a user can be from a gateway without lasers
  - Explain spot beams and frequency reuse, and say what is gained and lost by reusing a band more often
  - Work out how long one satellite can serve a terminal, and whether the next arrives in time
  - Compare latency over LEO, GEO and terrestrial fiber, and say which is quicker on a given route
  - Estimate constellation capacity per unit area and what limits it
  - Estimate the velocity change, propellant and time needed to deorbit a satellite at end of life
practice:
  - how-far-from-a-gateway
  - hill-to-the-west
  - fiber-or-sky
  - homes-in-one-cell
  - whole-band-everywhere
  - lower-the-shell
  - how-low-can-it-get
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

We met the triangle that answers this in [the orbit zoo](lesson:orbit-zoo), and I'll go through it again, because the numbers it gives run through the rest of the lesson. The labels change a little: the user U is now a terminal $T$, the altitude $z$ is $h$ again (as everywhere outside the Orbits part), and the angle at the center, $\lambda$ there, gets a subscript, $\lambda_c$, so that it can't be confused with a wavelength. The corners are the Earth's center $O$, a terminal $T$ at the very edge of the footprint, and the satellite $S$. Sketch it as we go. We know two of the sides, $OT = R_E$ and $OS = R_E + h$. And we know one angle. At $T$ the line to the satellite rises $\varepsilon$ above the local horizon, and the horizon is perpendicular to the radius $OT$, so the angle inside the triangle at $T$ is $90° + \varepsilon$.

What we want is the angle at the Earth's center, because that's what measures the footprint along the ground. Call it $\lambda_c$. It's the footprint's half-angle.

:::think
You did this once in the orbit zoo. See if you can do it again without looking: find $\lambda_c$ from $R_E$, $h$ and $\varepsilon$.

```formula
lhs: \lambda_c
answer: acos(R * cos(eps) / (R + h)) - eps
vars: {R: [6000, 7000], h: [300, 3000], eps: [0.1, 0.7]}
symbols: {R: R_E, eps: \varepsilon}
catch:
  - answer: asin(R * cos(eps) / (R + h))
    say: That's the angle at the satellite. The three angles of the triangle will take you from there to the one at the center.
  - answer: acos(R * cos(eps) / (R + h))
    say: Nearly there. Check it with a satellite on the ground, h = 0. The footprint should shrink to nothing.
  - answer: acos(R / (R + h)) - eps
    say: That takes the elevation off the angle out to the horizon. The angle at the terminal has to go into the triangle from the start.
```

---

Two sides and the angle opposite one of them is exactly what the law of sines needs. It says that the sine of each angle, divided by the side opposite it, is the same at all three corners. The side $OT = R_E$ faces the angle at the satellite, which we'll call $\eta$ (the nadir angle, measured from straight down), and the side $OS = R_E + h$ faces the $90° + \varepsilon$ at the terminal. So, using $\sin(90° + \varepsilon) = \cos\varepsilon$,

$$\frac{\sin\eta}{R_E} = \frac{\sin(90° + \varepsilon)}{R_E + h} \quad\Longrightarrow\quad \sin\eta = \frac{R_E\cos\varepsilon}{R_E + h}$$

The three angles add to $180°$, so $\lambda_c = 180° - (90° + \varepsilon) - \eta = 90° - \varepsilon - \eta$. Now $\eta$ is the arcsine of the fraction above, and $90° - \arcsin x = \arccos x$, so the $90°$ and the $\eta$ combine into one arccosine:

$$\lambda_c = \arccos\!\left(\frac{R_E\cos\varepsilon}{R_E + h}\right) - \varepsilon$$
:::

Does it behave? Put $\varepsilon = 0$, so that the line of sight just grazes the Earth, and it gives $\cos\lambda_c = R_E/(R_E+h)$, the familiar angle out to the horizon. Let $h \to 0$ instead, and the fraction becomes $\cos\varepsilon$, whose arccosine is $\varepsilon$, so $\lambda_c \to 0$, as it must for a satellite sitting on the ground. And raising $h$ shrinks the fraction and makes its arccosine bigger, so the footprint grows with altitude, as we guessed.

The third side of the triangle, $TS$, is the slant range $d$ from the terminal to a satellite at the edge of coverage. The law of sines gives that too. It faces $\lambda_c$, and $R_E$ faces the angle $\eta$ at the satellite, where $\sin\eta = R_E\cos\varepsilon/(R_E + h)$, so $d = R_E\sin\lambda_c/\sin\eta$. At 550 km and $25°$ it comes to about 1,120 km, roughly twice the altitude.

::figure[The footprint triangle. The angle at the terminal is $90° + \varepsilon$. The law of sines gives the nadir angle $\eta$ at the satellite, and the angle left over at the Earth's center is the footprint half-angle $\lambda_c$.]{src="figures/satellite-networks-footprint.svg" alt="The geometry of one satellite's footprint. A triangle joins the Earth's center O, a terminal T at the edge of the footprint, and the satellite S above the center of the footprint. At T the line to the satellite rises at the elevation mask angle epsilon above the local horizon, so the angle of the triangle at T is 90 degrees plus epsilon. The angle at S is the nadir angle eta and the angle at O is the footprint half-angle lambda c; the three add to 180 degrees. The side TS is the slant range d. The footprint is the arc of ground between the two edges."}

```problem
id: how-far-from-a-gateway
level: 1
params:
  h: {choice: [340, 480, 550, 600, 1100]}
  eg: {choice: [5, 10, 15]}
derived:
  R: 6371
  rs: R + h
  lu: acosd(R * cosd(25) / rs) - 25
  du: R * rad(lu)
  lg: acosd(R * cosd(eg) / rs) - eg
  tot: lu + lg
  d: R * rad(tot)
prompt: |
  This one is half done, and you finish it.

  A network of bent-pipe satellites flies at ${{h}}\,\text{km}$. The users' terminals work down to $25°$ above the horizon. The gateways have bigger dishes and an open view, and they work down to ${{eg}}°$. What's the farthest a user can be from a gateway, along the ground, and still get service?

  **First,** the same satellite has to be in view of both. The best case has it on the line between the two, as low in the sky as each of them can use.

  **Second,** for the user, the angle at the Earth's center between the terminal and the point under the satellite is

  $$\arccos\!\left(\frac{6{,}371\cos 25°}{ {{rs}} }\right) - 25° = {{lu:.2f}}°$$

  **Third,** do the gateway's side, and turn the whole into a distance on the ground. Take $R_E = 6{,}371\,\text{km}$.
answer: d
unit: km
hints:
  - The gateway has the same triangle with ${{eg}}°$ in it.
  - A distance along the ground is the Earth's radius times the angle at the center, in radians.
solution: |
  The gateway's angle comes from the same formula with its own limit:

  $$\arccos\!\left(\frac{6{,}371\cos {{eg}}°}{ {{rs}} }\right) - {{eg}}° = {{lg:.2f}}°$$

  The satellite is between them, so the two angles add to ${{tot:.2f}}°$, and on the ground that's

  $$6{,}371\times{{tot:.2f}}\times\frac{\pi}{180} \approx {{d:4}}\,\text{km}$$

  The user's side is only ${{du:.0f}}\,\text{km}$ of it. The lesson's 2,000 km had the same $25°$ limit at both ends, and a gateway that can look lower reaches farther out to sea. Beyond this distance only lasers will do. It's a best case, though. It needs a satellite in exactly the right place, and a moment later it has moved on, so for steady service you'd plan on a good deal less.
```

## Passes and handovers

A terminal can use a satellite only while it sits inside that satellite's footprint, so the footprint also tells us how long each satellite lasts.

:::example[How long does a satellite stay overhead?]
A satellite at $h = 550\,\text{km}$ passes directly over a terminal whose minimum elevation is $\varepsilon = 25°$. How long can the terminal use it? Ignore the Earth's rotation.

---

The question is about time, and the satellite goes around its circle at a steady rate, so what we need is the share of the circle over which the terminal can use it. That's what the footprint tells us.

So first the footprint's half-angle. The fraction inside the arccosine is $R_E\cos\varepsilon/(R_E+h) = 6{,}371\times0.9063/6{,}921 = 0.8343$, whose arccosine is $33.46°$, so $\lambda_c = 33.46° - 25° = 8.46°$. On the ground that's about 940 km on each side of the track.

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

```problem
id: hill-to-the-west
level: 3
params:
  h: {choice: [480, 550, 600]}
  ew: {range: [35, 65], step: 5}
  X: {range: [150, 270], step: 10}
derived:
  R: 6371
  rs: R + h
  la: acosd(R * cosd(25) / rs) - 25
  lb: acosd(R * cosd(ew) / rs) - ew
  T: 2 * pi * sqrt(rs^3 / 398600)
  sum: la + lb
  t: sum / 360 * T
  gap: max(0, X - t)
require: abs(X - t) > 8
prompt: |
  A customer complains that their link drops out. Their terminal works down to $25°$ above the horizon, and to the east the view is clear all the way down to that. To the west there's a hill, and it hides everything below ${{ew}}°$.

  Just now the satellites that serve them come from a single plane at ${{h}}\,\text{km}$. They rise in the west, pass straight overhead and set in the east, one behind the other, ${{X}}\,\text{s}$ apart. For how many seconds is the customer without a satellite between one and the next? Answer 0 if there's no gap. Ignore the Earth's rotation, and use $R_E = 6{,}371\,\text{km}$ and $\mu = 398{,}600\,\text{km}^3/\text{s}^2$.
answer: gap
unit: s
abs: 4
hints:
  - For how long can they use one satellite? The pass isn't symmetric.
  - From the point overhead, how far around the Earth's center is the satellite when it comes out from behind the hill, and how far when it sinks too low in the east?
solution: |
  Find how long one satellite lasts and compare it with the time to the next.

  The pass has two unequal halves. On each side the angle at the Earth's center between the customer and the point under the satellite is $\arccos\big(R_E\cos\varepsilon/(R_E + h)\big) - \varepsilon$, with that side's own limit:

  - to the west, with ${{ew}}°$, it's ${{lb:.2f}}°$
  - to the east, with $25°$, it's ${{la:.2f}}°$

  So the satellite serves over ${{sum:.2f}}°$ of its circle, which takes $T = 2\pi\sqrt{ {{rs}}^3/398{,}600} \approx {{T:4}}\,\text{s}$ to go around:

  $$t = \frac{ {{sum:.2f}} }{360}\times{{T:4}} \approx {{t:.0f}}\,\text{s}$$

  The next one is ${{X}}\,\text{s}$ behind. That leaves a gap of ${{gap:.0f}}\,\text{s}$, where 0 means that the next satellite clears the hill before this one is lost. The hill hides the first part of every pass, which is just when the new satellite should be taking over. Raising the terminal is the cheapest cure, since the angle to the hilltop is what counts.
```

## Latency, and the speed of light in glass

Start with the shortest trip there is. A user sends a packet up to a satellite directly overhead, and the satellite sends it straight down to a gateway directly below. The packet travels $2h$ at the speed of light, so it takes $2h/c$, which for 550 km is

$$\frac{2h}{c} = \frac{2\times550\,\text{km}}{299{,}792\,\text{km/s}} = 3.7\,\text{ms}$$

and for GEO, at 35,786 km, the same sum gives 239 ms. These are one-way delays, from the user through the satellite to the gateway, and they're minimums, since a satellite off to one side is farther away. A request and its response make the trip twice, so a LEO network adds about 7 ms of [[propagation-latency]] to a round trip and a GEO network about half a second (the orbit-zoo lesson got 0.48 s). Half a second is enough to spoil a conversation. It's just as bad for any protocol that waits to hear that one piece of data arrived before it sends the next, because every exchange then costs half a second of waiting. The 7 ms, for its part, is only the light's share of what a LEO user waits. The packets also queue for their turn on the radio link and cross the network on the ground, and SpaceX gave 26 ms as the median for Starlink's customers in the United States in June 2025.

Now fiber. Glass has a refractive index of about 1.5, so light in it goes at about $c/1.5 = 0.67c$, and every kilometer takes 50% longer than it would in vacuum. On top of that, real cables follow coasts and sea floors rather than great circles, so a cable is longer than the great-circle distance $d$ by a route factor $\beta$, commonly 1.1 to 1.5.

The laser route runs at $c$, but it pays in two other ways. First, it has to climb to the shell and come down again. I'll take the simplest way of doing that: straight up from the first city to a satellite overhead, and at the far end straight down from a satellite overhead to the second city, which adds $2h$ of path. Second, the part in between runs along a shell whose radius is $(R_E+h)/R_E$ times the Earth's, 8.6% larger for 550 km, so the crossing is 8.6% longer than the great circle on the ground. Real legs are slanted, because the satellite a terminal uses is seldom straight overhead, and real routes zigzag from satellite to satellite instead of following the great circle, so a real path can differ from this one by tens of percent, and it's more often longer than shorter. The drawing shows the two routes side by side. In each case the time is the length of the path divided by the speed along it:

$$t_\text{fiber} = \frac{\beta\,d}{0.67\,c}, \qquad t_\text{LEO} = \frac{d\,(R_E+h)/R_E + 2h}{c}.$$

::figure[Two routes between distant cities. The fiber follows the sea floor, longer than the great circle and slower, at about $0.67c$. The laser route climbs $h$ to the shell, crosses at $c$ along a shell slightly larger than the Earth, and comes down $h$ again.]{src="figures/satellite-networks-routes.svg" alt="Two routes between two cities on a curved Earth. The fiber route runs along the sea floor, longer than the great circle by a route factor beta because it follows coasts and the sea bed, and light in the glass travels at about 0.67 c. The laser route climbs straight up to a satellite about 550 km overhead, crosses from satellite to satellite along a shell slightly larger than the Earth, and comes straight down again, all at the full speed of light. Each up or down leg is one altitude h long."}

Look at how each time grows with distance. Both are straight lines in $d$. Multiply each by $c$ to compare the slopes: the fiber's is $\beta/0.67$, about 1.9 for $\beta = 1.3$, and the laser route's is only $(R_E+h)/R_E = 1.086$. But the laser route starts with a fixed penalty of $2h$ for the climb and the descent, where fiber starts from zero. So fiber wins on short routes, and somewhere the two lines cross.

:::think
At what great-circle distance $d^*$ do the two routes take the same time? Guess a number for $\beta = 1.3$ and $h = 550$ km before you work it out.

```formula
lhs: d^*
answer: 2 * h / (beta / 0.67 - (R + h) / R)
vars: {h: [300, 1500], beta: [1.1, 1.5], R: [6300, 6400]}
symbols: {beta: \beta, R: R_E}
catch:
  - answer: h / (beta / 0.67 - (R + h) / R)
    say: The laser route climbs to the shell, and it also has to come down.
  - answer: 2 * h / ((R + h) / R - beta / 0.67)
    say: This is negative. Which of the two routes has the steeper line?
  - answer: 2 * h / (beta / 0.67 - 1)
    say: That lets the lasers run along the ground. Up at the shell the same trip is a little longer.
```

---

Set the two times equal and multiply both sides by $c$:

$$\frac{\beta\,d}{0.67} = d\,\frac{R_E+h}{R_E} + 2h$$

Collect the terms in $d$ on the left, $d\,\big[\beta/0.67 - (R_E+h)/R_E\big] = 2h$, and divide by the bracket. That gives the break-even distance,

$$d^* = \frac{2h}{\beta/0.67 - (R_E+h)/R_E}$$
:::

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

```problem
id: fiber-or-sky
level: 2
params:
  d: {range: [2000, 7000], step: 250}
  bx: {range: [1.15, 1.4], step: 0.05}
  zz: {range: [1.1, 1.25], step: 0.05}
  leg: {range: [600, 1000], step: 50}
  hold: {choice: [0.2, 0.3, 0.5]}
derived:
  cable: round(d * bx, -1)
  n: ceil(d / 1500) + 1
  tf: cable * 1.47 / 299.792458
  shell: d * 6921 / 6371 * zz
  path: shell + 2 * leg
  tl: path / 299.792458
  th: n * hold
  ts: tl + th
  gain: tf - ts
require: abs(gain) > 0.6
prompt: |
  A firm wants the shortest delay between two offices, and it can lease capacity on either of two routes. Both offer $10\,\text{Gbit/s}$.

  - **A cable** ${{cable}}\,\text{km}$ long. The glass has a refractive index of 1.47.
  - **A laser route** through satellites at $550\,\text{km}$. The offices are ${{d}}\,\text{km}$ apart on the ground, along the great circle. The hops from satellite to satellite zigzag, which makes that part of the path ${{zz:.2f}}$ times as long as an arc along the shell, from the point above one office to the point above the other. The leg up is ${{leg}}\,\text{km}$ and so is the leg down, since the satellites are seldom straight overhead. The packet passes through ${{n}}$ satellites, and each holds it for ${{hold}}\,\text{ms}$.

  How many milliseconds sooner does a packet arrive by laser, one way? Make the answer negative if the cable is quicker. Take $R_E = 6{,}371\,\text{km}$.
answer: gain
unit: ms
abs: 0.25
hints:
  - Add up the length of each route first, and be careful which speed goes with which.
  - An arc along the shell is longer than the one on the ground below it.
solution: |
  Light in the glass goes at $c/1.47$, so the cable takes

  $$\frac{ {{cable}}\times1.47}{299.79\,\text{km/ms}} \approx {{tf:4}}\,\text{ms}$$

  For the lasers, take the ${{d}}\,\text{km}$ up to the shell, where it's longer by $6{,}921/6{,}371$, and then by the zigzag: ${{d}}\times1.0863\times{{zz:.2f}} \approx {{shell:.0f}}\,\text{km}$. The two legs bring it to ${{path:.0f}}\,\text{km}$, all of it in vacuum:

  $$\frac{ {{path:.0f}} }{299.79\,\text{km/ms}} \approx {{tl:4}}\,\text{ms}$$

  and the satellites add ${{n}}\times{{hold}} = {{th:.1f}}\,\text{ms}$. So the laser route takes ${{ts:4}}\,\text{ms}$ and saves ${{gain:.1f}}\,\text{ms}$. If that's negative, lease the cable.

  The simple break-even distance would have sent you to the satellites for every route in this range. Slanted legs, a zigzag and a little waiting push it out a long way, often to twice that distance or more. The $10\,\text{Gbit/s}$ is the same for both and has no say in how soon a packet arrives.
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
symbols: {eta: \eta}
lhs: \frac{C}{\text{area}}
prompt: |
  A cell of area $A$ is served from a total bandwidth $B$, with spectral efficiency $\eta$ (bit/s per Hz) and reuse factor $K$. Write an expression for the capacity per unit area.
answer: eta * B / (K * A)
catch:
  - {answer: eta * B * K / A, say: "This grows with K. If the band is cut into more pieces, does a cell get more of it?"}
  - {answer: eta * B / A, say: "That gives the cell the whole band. How much of it does one cell get?"}
answerTex: \frac{\eta B}{K A}
solution: |
  With reuse factor $K$, a cell can use only $B/K$ of the spectrum, and each hertz of it carries $\eta$ bit/s, so the cell's capacity is $\eta B/K$. Spread that over the cell's area:

  $$\frac{\eta B}{K A}.$$

  Every factor in it is something a designer can push on: more spectrum, better modulation and coding, a smaller reuse factor, or smaller cells.
```

```problem
id: homes-in-one-cell
level: 3
params:
  B: {choice: [1, 1.5, 2]}
  K: {choice: [3, 4]}
  sn: {range: [10, 18], step: 1}
  si: {range: [8, 16], step: 1}
  mo: {choice: [60, 65, 70, 75]}
  use: {choice: [2, 2.5, 3]}
  sold: {range: [100, 900], step: 20}
derived:
  a: 10 ^ (-sn / 10)
  b: 10 ^ (-si / 10)
  tot: a + b
  sinr: 1 / tot
  sh: log2(1 + sinr)
  eff: mo / 100 * sh
  Bk: 1000 * B / K
  cell: Bk * eff
  homes: cell / use
  more: homes - sold
require: [abs(more) > 25, abs(more) < 500]
prompt: |
  A town lies inside one cell, $20\,\text{km}$ across, and the cell always has a beam on it. The network has ${{B}}\,\text{GHz}$ of downlink spectrum, cut into ${{K}}$ equal pieces so that neighboring cells never share one. At a terminal in the town the signal is ${{sn}}\,\text{dB}$ above the thermal noise, and it's ${{si}}\,\text{dB}$ above what leaks in from the other cells that use the same piece. The modem gets ${{mo}}\%$ of what's possible in theory.

  In the busy hour a home draws ${{use}}\,\text{Mbit/s}$ on average, and ${{sold}}$ homes in the town have already signed up. How many more can the network take on? Make the answer negative if it has sold too many.
answer: more
abs: 12
hints:
  - How many bits per second can the cell carry? The two things you need are its share of the band and the bits per second it gets from each hertz.
  - The leakage from many other cells looks like more noise to the receiver. Add the two powers, not the decibels.
  - "Shannon's formula, from [the capacity lesson](lesson:channel-capacity), says what's possible in theory."
solution: |
  What the homes share is the cell's bit rate, so we need its bandwidth and the bits each hertz carries.

  The bandwidth is ${{B}}\,\text{GHz}/{{K}} \approx {{Bk:4}}\,\text{MHz}$. For the bits per hertz, [Shannon's formula](lesson:channel-capacity) wants the signal against everything that disturbs it. As fractions of the signal, the noise is $10^{-{{sn}}/10} = {{a:3}}$ and the leakage is $10^{-{{si}}/10} = {{b:3}}$. They're independent, so their powers add to ${{tot:3}}$, and the ratio is $1/{{tot:3}} \approx {{sinr:3}}$. Then

  $$\eta = {{mo}}\%\times\log_2(1 + {{sinr:3}}) \approx {{eff:3}}\,\text{bit/s/Hz}$$

  The cell carries ${{Bk:4}}\times{{eff:3}} \approx {{cell:4}}\,\text{Mbit/s}$, which is enough for ${{cell:4}}/{{use}} \approx {{homes:3}}$ homes. With ${{sold}}$ sold already, that leaves room for about ${{more:.0f}}$.

  The size of the cell never came in, because everybody in the town is in it. It would matter for the next question, what to do when the town is full: smaller cells would split the homes among several beams. A better modem can't do much, since the most it could still gain is the step from ${{mo}}\%$ to 100%.
```

```problem
id: lower-the-shell
level: 3
params:
  h2: {choice: [340, 360, 400, 440, 480]}
  D: {choice: [1, 1.2, 1.5]}
derived:
  R: 6371
  q: 550 / h2
  up: q^2
  l1: acosd(R * cosd(25) / (R + 550)) - 25
  l2: acosd(R * cosd(25) / (R + h2)) - 25
  c1: 1 - cosd(l1)
  c2: 1 - cosd(l2)
  c1k: 1000 * c1
  c2k: 1000 * c2
  ratio: c1 / c2
  pct: 100 * (ratio - 1)
prompt: |
  An operator has a shell of satellites at $550\,\text{km}$ and is thinking of bringing them all down to ${{h2}}\,\text{km}$. The antennas stay as they are, ${{D}}\,\text{m}$ across, and so does the spectrum. You've been asked what that does to the capacity and what it does to the number of satellites.
steps:
  - ask: |
      Directly below a satellite at altitude $h$, a beam of width $\theta$ (in radians) lights a round cell. Write the capacity per unit area of that cell, with a band $B$, a spectral efficiency $\eta$ and a reuse factor $K$.
    lhs: \frac{C}{\text{area}}
    answer: 4 * eta * B / (pi * K * (theta * h)^2)
    vars: {eta: [1, 5], B: [1, 3], K: [3, 7], theta: [0.01, 0.05], h: [300, 1200]}
    symbols: {eta: \eta, theta: \theta}
    catch:
      - {answer: eta * B / (pi * K * (theta * h)^2), say: "That takes θh as the cell's radius. It's the full width of the spot."}
      - {answer: eta * B / (K * (theta * h)^2), say: "That's a square cell. This one is round."}
      - {answer: 4 * eta * B / (pi * K * theta * h), say: "Check the area. It should go as the square of the width."}
    hints:
      - The spot is as wide as the angle times the distance. What's its area?
    solution: |
      The spot is $\theta h$ across, so its area is $\pi(\theta h)^2/4$. The cell gets $B/K$ of the band and carries $\eta B/K$ bits per second, and dividing,

      $$\frac{C}{\text{area}} = \frac{\eta B}{K}\cdot\frac{4}{\pi\,\theta^2h^2} = \frac{4\,\eta B}{\pi K\,\theta^2h^2}$$
  - ask: |
      By what factor does the move to ${{h2}}\,\text{km}$ multiply the capacity per square kilometer? Suppose every cell has a beam on it all the time and the spectral efficiency stays the same.
    answer: up
    solution: |
      Only $h$ changes, and it's squared in the denominator:

      $$\left(\frac{550}{ {{h2}} }\right)^2 = {{up:3}}$$

      The antenna's size and the wavelength set $\theta$, and $\theta$ cancels, so you didn't need the ${{D}}\,\text{m}$.
  - ask: |
      Now the price. Terminals work down to $25°$ above the horizon. By how many percent must the number of satellites grow, so that a user still has as many in view, on average, as before? Take $R_E = 6{,}371\,\text{km}$.
    answer: pct
    unit: "%"
    abs: 2.5
    hints:
      - How does the number a user sees depend on how much ground each satellite covers?
      - The footprint is a cap on a sphere, and its area goes as $1 - \cos\lambda_c$, as in [the orbit zoo](lesson:orbit-zoo).
    solution: |
      The number of satellites a user sees, on average, is the total times the fraction of the Earth that one of them covers. So the total has to grow by as much as the footprint shrinks.

      The footprint's half-angle is $\arccos\big(R_E\cos 25°/(R_E + h)\big) - 25°$, which is ${{l1:.3f}}°$ at 550 km and ${{l2:.3f}}°$ at ${{h2}}\,\text{km}$. The area of a cap goes as $1 - \cos\lambda_c$, from [the orbit zoo](lesson:orbit-zoo):

      $$\frac{1 - \cos {{l1:.3f}}°}{1 - \cos {{l2:.3f}}°} \approx \frac{ {{c1k:4}}\times10^{-3} }{ {{c2k:4}}\times10^{-3} } \approx {{ratio:4}}$$

      So it takes about ${{pct:.0f}}\%$ more satellites. The capacity of a cell and the size of the fleet grow by factors that aren't far apart, because the cell and the footprint both shrink with the altitude. There's something else to put on the scale: a satellite that dies lower down comes back sooner.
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

```problem
id: whole-band-everywhere
type: self
level: 2
prompt: |
  A colleague writes: "We cut the band into four pieces and each cell gets one. That's three quarters of our spectrum lying idle in every cell. Let's give every cell the whole band. That's four times the capacity, and we don't launch anything."

  Simulations of the two plans give these ratios of the signal to everything that disturbs it, noise and other beams together:

  | | Middle of a cell | Edge of a cell |
  |:--|:--:|:--:|
  | Four pieces ($K = 4$) | $18\,\text{dB}$ | $12\,\text{dB}$ |
  | Whole band ($K = 1$) | $10\,\text{dB}$ | $0\,\text{dB}$ |

  Write the reply you'd send. Say what the change would really do for a user in the middle and for one at the edge, with numbers, and say what you'd do instead.
rubric:
  - Uses $\log_2(1 + S/N)/K$, so that both the bandwidth and the ratio count
  - In the middle the gain is about 2.3 times and not 4, from roughly 1.5 to 3.5 bit/s for each hertz of the whole band
  - At the edge there's no gain at all, about 1.0 both ways, and the link is left at 0 dB with very little in hand
  - Recommends something that follows, such as the whole band for users near the middle and separate pieces near the edges
solution: |
  "You'd get four times the bandwidth, but the neighbors would be on it too, and the signal would stand out less. Shannon's formula puts the two together. For each hertz of the whole band, a cell can carry at most $\log_2(1 + S/N)/K$ bits per second.

  "In the middle of a cell, 18 dB is a ratio of 63, and with four pieces that gives $\log_2(64)/4 = 1.5$. With the whole band, 10 dB is a ratio of 10, and $\log_2(11) \approx 3.5$. So a user there would get about 2.3 times as much, which is well worth having, though it isn't four.

  "At the edge, 12 dB is a ratio of 16, which gives $\log_2(17)/4 \approx 1.0$. With the whole band the ratio is 1, and $\log_2(2) = 1.0$. Nothing gained. And it would be worse than that in practice, because at 0 dB we'd need our most robust modulation and code all the time, and a neighboring beam only a little stronger than ours would finish the link.

  "I'd do both. Give the users near the middle the whole band, and keep the four separate pieces for users near the edges. The satellite decides beam by beam and moment by moment anyway. Before we promise a number I'd want to know how many of our users live near an edge, because it's most of the cell's area: the outer half of the radius holds three quarters of it."
```

## Disposal at the end of life

A dead satellite at 550 km doesn't come down quickly. The air at that height is thin and the drag on the satellite is weak, so it can stay up for years. One such satellite is a nuisance. Thousands of them, left to themselves, would build up a growing cloud of debris, and the danger is that the cloud feeds itself: a collision makes fragments, and the fragments make more collisions. That runaway is the cascade known as the [[kessler-syndrome|Kessler syndrome]]. So the operators have to bear the cost of getting their satellites out of the way. Regulators now require it (the US FCC, for example, wants new low-orbit satellites disposed of within about five years of the end of their missions), and the constellations publicly describe steering their satellites lower at the end, so that drag finishes the job quickly.

How much does it cost to bring one down? We don't have to stop the satellite, only nudge it. A short burn against the direction of motion turns the circular orbit into an ellipse. The point where we fire stays at 550 km and becomes the ellipse's highest point, its apogee, while the far side of the orbit, half a revolution later, sags down to a new lowest point, the perigee. Put that perigee deep enough in the atmosphere and the air does the rest.

:::think
A satellite is in a circular orbit at 550 km. To deorbit it we lower the perigee to 50 km altitude, deep in the atmosphere, with a single burn at what becomes the apogee. Guess the $\Delta v$ first: tens of m/s, hundreds, or kilometers per second?

Then write it down, in terms of $\mu$, the radius $r_a$ of the circle we're on and the radius $r_p$ of the new perigee.

```formula
lhs: \Delta v
answer: sqrt(mu / ra) - sqrt(mu * (2 / ra - 2 / (ra + rp)))
vars: {mu: [300000, 500000], ra: [6800, 7000], rp: [6300, 6500]}
symbols: {mu: \mu, ra: r_a, rp: r_p}
catch:
  - answer: sqrt(mu * (2 / ra - 2 / (ra + rp))) - sqrt(mu / ra)
    say: This is negative. The satellite has to be slower after the burn, so subtract the other way.
  - answer: sqrt(mu / ra) - sqrt(mu * (2 / ra - 1 / (ra + rp)))
    say: Check the semi-major axis. It's half the sum of the two radii.
  - answer: sqrt(mu / rp) - sqrt(mu / ra)
    say: That's the difference between two circles. After the burn the satellite is on an ellipse, and we want its speed at the top.
```

---

It's only about 144 m/s. We need the speed on the new ellipse at the point where we fire, to compare with the circular speed there. The ellipse's apogee is where the satellite is now, $r_a = 6{,}371 + 550 = 6{,}921\,\text{km}$, and its perigee is 50 km up, $r_p = 6{,}421\,\text{km}$, so its semi-major axis is the average of the two, $a = (r_a + r_p)/2 = 6{,}671\,\text{km}$. [The vis-viva equation](lesson:vis-viva), $v^2 = \mu(2/r - 1/a)$, gives the speed anywhere on an orbit from the radius and the semi-major axis, and for a circle $a = r$ and it reduces to $v^2 = \mu/r$. So

$$\Delta v = \sqrt{\frac{\mu}{r_a}} - \sqrt{\mu\left(\frac{2}{r_a} - \frac{2}{r_a + r_p}\right)}$$

With $\mu = 398{,}600\,\text{km}^3/\text{s}^2$,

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

```problem
id: how-low-can-it-get
level: 3
params:
  m: {range: [550, 800], step: 25}
  F: {range: [80, 170], step: 10}
  duty: {range: [10, 30], step: 5}
  W: {range: [14, 70], step: 7}
  mp: {range: [2, 8], step: 0.5}
  Isp: {choice: [1500, 2000, 2500]}
derived:
  ve: Isp * 9.80665
  on: W * 86400 * duty / 100
  dt: F * 1e-3 * on / m
  mf: m - mp
  dp: ve * ln(m / mf)
  dv: min(dt, dp)
  timely: if(dt < dp, 1, 0)
  v1: 1000 * sqrt(398600 / 6921)
  v2: v1 + dv
  r2: 398600e6 / v2^2
  z: r2 - 6371
require: [dv > 40, dv < 150, abs(dt / dp - 1) > 0.12]
prompt: |
  A satellite of ${{m}}\,\text{kg}$ is in a circular orbit at $550\,\text{km}$. A bearing in one of its reaction wheels is wearing out, and the engineers give it ${{W}}$ days. After that the satellite can't point itself, its thruster is useless and only the drag can bring it down. So it has been told to come down as far as it can while it still works.

  Its electric thruster pushes with ${{F}}\,\text{mN}$ at $I_{sp} = {{Isp}}\,\text{s}$. There's enough electric power to run it ${{duty}}\%$ of the time, and ${{mp}}\,\text{kg}$ of propellant is left. Down to what altitude can it bring itself? Leave the drag out, and use $\mu = 398{,}600\,\text{km}^3/\text{s}^2$ and $R_E = 6{,}371\,\text{km}$.
answer: z
unit: km
abs: 7
hints:
  - Two things can stop it. Work out how much $\Delta v$ each of them allows.
  - The push is so gentle that the orbit stays nearly circular all the way down. What does a slow spiral cost? [Electric propulsion](lesson:electric-propulsion) has the answer.
solution: |
  The thruster stops when the wheel fails or when the propellant is gone, whichever comes first, so work out both as a $\Delta v$.

  Time: ${{duty}}\%$ of ${{W}}$ days is ${{on:4}}\,\text{s}$ of thrust. The mass hardly changes, so

  $$\Delta v = \frac{F\,t}{m} = \frac{ {{F}}\times10^{-3}\times{{on:4}} }{ {{m}} } \approx {{dt:4}}\,\text{m/s}$$

  Propellant: with $v_e = {{Isp}}\times9.807 \approx {{ve:.0f}}\,\text{m/s}$,

  $$\Delta v = v_e\ln\frac{m_0}{m_f} = {{ve:.0f}}\times\ln\frac{ {{m}} }{ {{mf}} } \approx {{dp:4}}\,\text{m/s}$$

  The smaller one counts, ${{dv:4}}\,\text{m/s}$. A slow spiral costs [the difference between the two circular speeds](lesson:electric-propulsion), and a lower orbit is a faster one. At 550 km the speed is $\sqrt{398{,}600/6{,}921} = 7.589\,\text{km/s}$, so at the end it's ${{v2:.0f}}\,\text{m/s}$, and with that in km/s

  $$r = \frac{\mu}{v^2} \approx {{r2:.0f}}\,\text{km}$$

  which is an altitude of about ${{z:.0f}}\,\text{km}$. Left where it was, it could stay up for years. The lower it gets before the wheel fails, the thicker the air and the sooner the drag finishes the job. The drag also helps on the way down, so this errs on the safe side.
```

:::recap
- A LEO network has user links, gateway links and laser inter-satellite links. A bent pipe needs a gateway in view of the same satellite; inter-satellite links let traffic cross oceans.
- Phased arrays form spot beams that make small cells, and frequency reuse repeats the spectrum across them. A satellite at 550 km is usable for at most about 4.5 minutes, so handovers are frequent and planned in advance.
- The propagation latency through LEO is a few milliseconds up and down, against about 240 ms for GEO (one way across the system). Light in vacuum beats fiber ($0.67c$ on a winding route) beyond about 1,300 km in the simplest geometry, and farther in practice.
- A cell that has a beam all the time gets a capacity per area of $\eta B/(K A_\text{cell})$, set by spectrum, spectral efficiency, reuse and cell size. The number of satellites sets how many cells can have a beam at once.
- A deorbit from 550 km costs only 144 m/s or so, about 1% of the satellite's mass in propellant, so disposal at the end of life is cheap compared with the debris it prevents.
:::
