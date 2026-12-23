---
id: orbit-zoo
title: The Orbit Zoo and Constellations
summary: The main families of Earth orbit (LEO, MEO, GEO, Molniya and Sun-synchronous) and what each is for, how much ground one satellite can see, and how constellations of satellites are arranged to cover the Earth and kept from colliding.
minutes: 95
prereqs:
  - perturbations
  - rendezvous
exercises:
  - vis-viva
  - perturbations
  - rendezvous
objectives:
  - Find the geostationary orbit from its period, and say why there's only one, who can see it and what it costs to move along it
  - Work between altitude, elevation, footprint, slant range and pass duration, in whichever direction a design needs
  - Read Walker constellation notation, and estimate the number of satellites and rings it takes to cover the Earth
  - Choose a constellation's altitude from the delay its customers will accept
  - Say what keeps thousands of satellites from colliding, and spot a plan that would undo it
practice:
  - finish-the-download
  - walker-phasing
  - dish-behind-the-trees
  - polar-rings
  - delay-limit
  - move-the-slot
  - two-tilts
terms:
  - low-earth-orbit
  - geostationary-orbit
  - medium-earth-orbit
  - molniya-orbit
  - walker-constellation
  - coverage-footprint
  - elevation-angle
  - orbital-shell
notes: "Footprint geometry (central angle from altitude and elevation mask). Starlink first shell: 550 km,
  53°, 72 planes × 22. GPS in MEO (20,200 km, 12 h). Widget: constellation-viewer (built in orbits-3):
  altitude, inclination, planes, sats per plane → coverage map. A short section covers how satellites are
  coordinated, a question readers often ask."
---

A satellite television dish on a balcony points at one fixed spot in the sky and never moves. On the next balcony there might be a flat broadband terminal, which has no moving parts either, and yet it's talking to a different satellite every few minutes, each one crossing the sky at 7.6 km/s. Both of them work. They're opposite answers to the same question, which is what orbit to put the satellite in.

The television satellite is 35,786 km up and goes around in exactly the time the Earth takes to turn once, so from the balcony it seems to hang still. The broadband satellite is 65 times closer, and from there it sees so little of the ground that it takes thousands of them to keep everyone connected. By 2025 roughly two-thirds of all the working satellites in orbit belonged to one such constellation, Starlink. Why should one satellite be enough for a continent when the other kind needs thousands? And with thousands of them going around at 7.6 km/s, what keeps them from running into each other?

## A field guide to Earth orbits

Only a handful of orbits get used much, each because it's good at one job. The lines between the families are conventions: nothing happens to a satellite as it climbs past 2,000 km.

| Family | Altitude $z$ | Period | Typical use |
|---|---|---|---|
| [LEO](term:low-earth-orbit) | ≈ 300–2,000 km | 90–127 min | ISS, Earth imaging, broadband constellations |
| [Sun-synchronous](term:sun-synchronous-orbit) | 500–800 km, $i \approx 97$–$99°$ | ≈ 95–101 min | imaging under constant lighting |
| [MEO](term:medium-earth-orbit) | 2,000–35,786 km | 2–24 h | navigation: GPS, Galileo |
| [GEO](term:geostationary-orbit) | 35,786 km, $i = 0$ | 23 h 56 min | television, weather, relay |
| [Molniya](term:molniya-orbit) | 500 → 39,900 km | 11 h 58 min | coverage at high latitudes |

We met the Sun-synchronous orbit in [perturbations](lesson:perturbations). Its inclination is chosen so that $J_2$, the extra pull of the Earth's equatorial bulge, swings the orbit plane around once a year, in step with the Sun. The other families come straight out of [Kepler's third law](lesson:vis-viva), which for a circular orbit of radius $r$ says

$$T = 2\pi\sqrt{\frac{r^3}{\mu}}$$

Choose the period and the law gives you the radius. GEO is the cleanest case.

:::think
A [[geostationary-orbit]] stays over one point of the equator, so it has to go around as fast as the Earth turns, and you'd think that was once in 24 hours. The table says 23 h 56 min. Where did the other four minutes go? Once you're sure of the period, use $T = 2\pi\sqrt{r^3/\mu}$ to find the radius, and see whether you get the altitude in the table.

---

The orbit is fixed relative to the stars, so the satellite has to keep pace with the Earth's rotation *relative to the stars*, and one turn of that is a sidereal day, $T = 86{,}164\,\text{s}$ (23 h 56 min 4 s). The 24-hour solar day is about four minutes longer, because in a day the Earth also moves about a degree along its orbit around the Sun, and it has to turn a little more than once to bring the Sun back overhead.

Now solve Kepler's third law for $r$. Square both sides to get $T^2 = 4\pi^2 r^3/\mu$, multiply through by $\mu/4\pi^2$, and take the cube root:

$$r = \left(\frac{\mu T^2}{4\pi^2}\right)^{1/3} = \left(\frac{3.986\times10^{14} \times 86{,}164^2}{4\pi^2}\right)^{1/3} = 4.2164\times10^{7}\,\text{m}$$

That's $r = 42{,}164\,\text{km}$ from the center of the Earth. Take off the equatorial radius of 6,378 km and the satellite is $35{,}786\,\text{km}$ above the equator, moving at $\sqrt{\mu/r} = 3.07\,\text{km/s}$.
:::

The period isn't the whole story. Tilt that orbit away from the equator and the satellite spends half of each day north of the equator and half south of it, drifting up and down the sky, so the orbit has to lie in the equatorial plane. It also has to be circular, or the satellite would speed up near perigee, slow down near apogee and wander east and west of its spot. With the radius, the plane and the shape all fixed, there's exactly one such orbit, and every geostationary satellite in the world shares that single ring, 265,000 km around.

::figure[The families of Earth orbit around one Earth, to scale. Low orbit is a hair's breadth above the surface; the geostationary ring is six and a half Earth radii from the center; a Molniya orbit dips low at perigee and climbs past the geostationary ring at apogee.]{src="figures/orbit-zoo-to-scale.svg" alt="The main families of Earth orbit drawn to one scale around one Earth, each orbit laid flat in the page. Low Earth orbit, at a few hundred kilometers, is a ring barely separated from the planet's surface. The GPS orbit at 20,200 kilometers has a radius about four Earth radii. The geostationary ring is six and a half Earth radii from the center. A Molniya orbit is a long ellipse that dips to 500 kilometers above the Earth at perigee and climbs higher than the geostationary ring at apogee."}

In the drawing, which is to scale, low orbit is a thin skin on the planet, its height about a sixteenth of the Earth's radius, while the geostationary ring is about a ninth of the way to the Moon. GEO pays for staying put in two ways. The first is distance: a signal that goes up to the satellite and comes back down covers at least $2 \times 35{,}786\,\text{km}$, and even at the speed of light that takes a quarter of a second. The second is that the ring lies over the equator, so the farther north or south you live, the lower it sits in your sky, and at high latitudes it's down on the horizon or below it.

That second problem was a serious one for the Soviet Union, with so much of its territory far to the north, and its answer was the [[molniya-orbit]]. Take a 12-hour orbit, make it very eccentric, $e \approx 0.74$, and put its apogee over the northern hemisphere. [Kepler's second law](lesson:two-body-problem), equal areas in equal times, does the rest: far out at apogee the satellite crawls, near perigee it whips around, and it spends roughly eight of its twelve hours high over Russia. There's one catch. The Earth's bulge slowly turns an ellipse within its own plane, and left alone that would carry the apogee south. So Molniya orbits are inclined at 63.4°, the [critical inclination](term:critical-inclination), where that turning stops (its rate carries a factor $4 - 5\sin^2 i$, and $\sin^2 63.4° \approx 4/5$).

GPS lives in between, in MEO, and its altitude was picked the same way as GEO's, by choosing a period, in this case half a sidereal day. Since $r$ goes as $T^{2/3}$, halving the period divides the radius by $2^{2/3} = 1.5874$, and $42{,}164/1.5874$ gives $a = 26{,}562\,\text{km}$, an altitude of about $20{,}200\,\text{km}$. From up there each satellite sees over a third of the Earth, and because it goes around exactly twice for each turn of the Earth, its [[ground-track]] repeats every day. A Molniya orbit has the same period, so the same semi-major axis, stretched into a long ellipse.

```problem
id: sync-orbit-altitude
level: 1
quick: true
cases:
  - {body: Earth, mu: 3.986e14, Tday: 86164, R: 6378, k: 1, what: one sidereal day}
  - {body: Earth, mu: 3.986e14, Tday: 86164, R: 6378, k: 0.5, what: half a sidereal day (like GPS)}
  - {body: Mars, mu: 4.283e13, Tday: 88643, R: 3396, k: 1, what: one Martian sidereal day}
derived:
  T: k * Tday
  r: cbrt(mu * T^2 / (4 * pi^2)) / 1000
  z: r - R
prompts:
  - |
    A satellite around {{body}} needs a circular orbit whose period is {{what}}, $T = {{T}}\,\text{s}$. Take $\mu = {{mu}}\,\text{m}^3/\text{s}^2$ and an equatorial radius of ${{R}}\,\text{km}$. At what altitude must it fly, in km?
  - |
    What altitude above {{body}} (equatorial radius ${{R}}\,\text{km}$, $\mu = {{mu}}\,\text{m}^3/\text{s}^2$) gives a circular orbit whose period is {{what}}, ${{T}}\,\text{s}$? Answer in km.
answer: z
unit: km
tolerance: 0.01
hint: Solve $T = 2\pi\sqrt{r^3/\mu}$ for $r$. That's the distance from the center, so subtract the planet's radius at the end.
solution: |
  Kepler's third law for a circle is $T = 2\pi\sqrt{r^3/\mu}$. Square it, $T^2 = 4\pi^2 r^3/\mu$, then multiply through by $\mu/4\pi^2$ and take the cube root. With $\mu$ in m³/s² and $T$ in seconds the radius comes out in meters:

  $$r = \left(\frac{\mu T^2}{4\pi^2}\right)^{1/3} = \left(\frac{ {{mu}} \times {{T}}^2}{4\pi^2}\right)^{1/3}\,\text{m} = {{r:5}}\,\text{km}$$

  That's measured from the planet's center, so take off the radius to get the altitude: $z = r - R = {{r:5}} - {{R}} = {{z:5}}\,\text{km}$.
```

## What one satellite can see

For a communications satellite, or one that takes pictures, the first number anyone wants is how much ground it covers. You might guess everything out to its horizon, but nobody can use a satellite sitting right on their horizon. Buildings and trees get in the way, and the signal has to slant through a long stretch of air. So every system sets a minimum [[elevation-angle]] $\varepsilon$, the angle above the horizon below which it won't try to use a satellite. (That limit is also called the elevation mask.) Starlink's regulatory filings for its 550 km shells assume $\varepsilon \approx 25°$, and GPS receivers typically accept anything above 5° to 15°.

Once we have the altitude and that minimum elevation, the coverage is a piece of plane geometry. Draw a triangle, as in the figure. Put the Earth's center at O, the satellite at S, a distance $R + z$ from the center, and a user at U on the surface, standing right at the edge of the coverage, so that they see the satellite exactly $\varepsilon$ above their horizon.

::figure[The footprint triangle, with the altitude exaggerated. The user at U, at the edge of the footprint, sees the satellite an angle $\varepsilon$ above the horizon.]{src="figures/orbit-zoo-footprint.svg" alt="The triangle behind a satellite's coverage. O is the Earth's center, S the satellite at radius R plus z directly above the sub-satellite point, and U a user at the edge of the coverage footprint on the surface. At U the line to the satellite rises an angle epsilon above the local horizon, the elevation angle, so the angle inside the triangle at U is 90 degrees plus epsilon. The angle at S between straight down and the user is eta, and the angle at O is lambda, the half-angle of the footprint. The slant range d is the side from U to S, and the footprint along the ground runs a distance R lambda on each side of the sub-satellite point."}

The angle at U comes from the user's horizon, which is level ground and so at right angles to the radius OU. The line to the satellite rises $\varepsilon$ above it, so the angle at U between straight down, toward O, and the satellite is $90° + \varepsilon$. Call the angle at the satellite, between straight down and the line to the user, $\eta$, and the angle at the center $\lambda$. That last one is what we're after. It's the half-angle of the [[coverage-footprint]], so the footprint reaches a distance $R\lambda$ along the ground from the point beneath the satellite, with $\lambda$ in radians.

:::think
We know two sides of the triangle, OU $= R$ and OS $= R + z$, and the angle at U, $90° + \varepsilon$. That's enough to solve it. Find $\lambda$, in radians, from $R$, $z$ and $\varepsilon$. The law of sines will give you $\eta$ on the way.

```formula
lhs: \lambda
answer: acos(R * cos(eps) / (R + z)) - eps
vars: [R, z, eps]
symbols: {eps: \varepsilon}
catch:
  - answer: asin(R * cos(eps) / (R + z))
    say: That's the angle at the satellite. The three angles of the triangle have to add up to a half turn.
  - answer: pi / 2 - asin(R * cos(eps) / (R + z))
    say: Nearly. The angle at the user is a right angle plus the elevation.
  - answer: acos(R / (R + z)) - eps
    say: That's right for a user who sees the satellite on the horizon. What is the sine of the angle at U?
```

---

The law of sines says that each side, divided by the sine of the angle opposite it, gives the same number for all three sides. The side opposite the angle at U is OS $= R + z$, and the side opposite $\eta$ is OU $= R$, so

$$\begin{aligned} \frac{\sin\eta}{R} &= \frac{\sin(90° + \varepsilon)}{R + z} \\ \Longrightarrow\quad \sin\eta &= \frac{R\cos\varepsilon}{R + z} \end{aligned}$$

where we used $\sin(90° + \varepsilon) = \cos\varepsilon$. You might worry that an arcsine has two answers, an angle and 180° minus it. But the angle at U is already more than 90°, and a triangle can't have two obtuse angles, so $\eta$ is the acute one.

The three angles add to 180°, $\lambda + \eta + 90° + \varepsilon = 180°$, so

$$\lambda = 90° - \varepsilon - \eta$$

or, in radians and all in one line, $\lambda = \dfrac{\pi}{2} - \varepsilon - \arcsin\dfrac{R\cos\varepsilon}{R + z}$. If you wrote it with an arccosine, that's the same thing, since $\pi/2 - \arcsin x = \arccos x$.
:::

One more length is worth having, the distance $d$ from the user to the satellite, called the slant range, because that's how far the signal actually travels. It's the side US, which faces $\lambda$, so the law of sines once more gives $d/\sin\lambda = R/\sin\eta$. Collected together:

:::key[Footprint of one satellite]
$$\begin{aligned} \sin\eta &= \frac{R\cos\varepsilon}{R + z} \\ \lambda &= 90° - \varepsilon - \eta \\ d &= \frac{R\sin\lambda}{\sin\eta} \end{aligned}$$

The ground radius of the footprint is $R\lambda$, with $\lambda$ in radians, and $d$ is the slant range to a user at its edge.
:::

Let's see whether these behave. Raise the satellite and $R + z$ grows, so $\sin\eta$ shrinks, $\eta$ shrinks with it, and $\lambda$ gets bigger: a higher satellite sees more. Now push it off toward infinity. From very far away the whole Earth fits inside a narrow cone, so $\eta$ goes to zero and $\lambda$ creeps up toward $90° - \varepsilon$, without ever getting there. Even with $\varepsilon = 0$, then, no satellite sees a full hemisphere.

```problem
id: footprint-radius
level: 2
params:
  z: {range: [400, 1400], step: 50}
  eps: {range: [10, 40], step: 5}
derived:
  eta: asind(6378 * cosd(eps) / (6378 + z))
  lamd: 90 - eps - eta
  ground: 6378 * rad(lamd)
prompts:
  - |
    A LEO broadband satellite flies at ${{z}}\,\text{km}$, and users need it at least ${{eps}}°$ above the horizon. With $R = 6{,}378\,\text{km}$, what is the ground radius of its coverage footprint, in km?
  - |
    An imaging satellite at an altitude of ${{z}}\,\text{km}$ can downlink only to ground stations that see it more than ${{eps}}°$ above the horizon. How far from the sub-satellite point, measured along the ground in km, can a station be and still receive data? Use $R = 6{,}378\,\text{km}$.
answer: ground
unit: km
hints:
  - Start at the satellite's corner of the triangle, with $\sin\eta = R\cos\varepsilon/(R+z)$.
  - Then $\lambda = 90° - \varepsilon - \eta$. Put it in radians before you multiply by $R$.
solution: |
  Start with the angle at the satellite, from the law of sines:

  $$\sin\eta = \frac{6{,}378\cos {{eps}}°}{6{,}378 + {{z}}} \quad\Longrightarrow\quad \eta = {{eta:.3f}}°$$

  The three angles of the triangle add to 180°, and the one at the user is $90°$ plus the elevation, so what's left at the Earth's center is

  $$\lambda = 90° - {{eps}}° - {{eta:.3f}}° = {{lamd:.3f}}°$$

  A distance along the ground is the radius times the angle in radians, so the footprint radius is $R\lambda = 6{,}378 \times {{lamd:.3f}} \times \pi/180 \approx {{ground:int}}\,\text{km}$.
```

```problem
id: footprint-expression
type: expression
level: 2
vars: {R: [6000, 7000], z: [300, 3000], eps: [0, 0.7]}
prompt: |
  Write the Earth central angle $\lambda$, in radians, of a satellite's footprint in terms of the planet's radius $R$, the altitude $z$ and the minimum elevation $\varepsilon$ (in radians).
lhs: \lambda
symbols: {eps: \varepsilon}
catch:
  - answer: asin(R * cos(eps) / (R + z))
    say: That's the angle at the satellite. The three angles of the triangle have to add up to a half turn.
answer: acos(R * cos(eps) / (R + z)) - eps
answerTex: \lambda = \arccos\!\left(\frac{R\cos\varepsilon}{R + z}\right) - \varepsilon
solution: |
  The triangle gives us two facts. The law of sines gives $\sin\eta = R\cos\varepsilon/(R+z)$, and since the angles add to $\pi$, in radians $\lambda = \pi/2 - \varepsilon - \eta$. To get rid of $\eta$, use $\cos(\pi/2 - \eta) = \sin\eta$. The angle $\pi/2 - \eta$ lies between 0 and $\pi/2$, so we can take the arccosine of both sides, $\pi/2 - \eta = \arccos(\sin\eta)$. Put that in, and replace $\sin\eta$ by what the law of sines gave:

  $$\lambda = \arccos\!\left(\frac{R\cos\varepsilon}{R + z}\right) - \varepsilon$$
```

```problem
id: dish-behind-the-trees
level: 2
params:
  phi: {range: [38, 64], step: 1}
  H: {range: [8, 24], step: 1}
  d: {range: [18, 60], step: 2}
derived:
  rg: 42164
  k: 6378 / rg
  cphi: cosd(phi)
  sphi: sind(phi)
  el: atand((cphi - k) / sphi)
  tr: atand(H / d)
  gap: el - tr
  up: rg * cphi - 6378
  side: rg * sphi
require: [abs(gap) > 2.5, abs(gap) < 20]
prompt: |
  A farmhouse at latitude ${{phi}}°$ north wants satellite television, and the satellite is in geostationary orbit at the same longitude as the house. The only place for the dish is on the ground beside the house. Due south of there stands a row of trees, ${{d}}\,\text{m}$ away and ${{H}}\,\text{m}$ taller than the dish.

  By how many degrees does the line to the satellite clear the treetops? Make it negative if the trees are in the way. (Take $R = 6{,}378\,\text{km}$.)
answer: gap
unit: °
abs: 0.5
hints:
  - Draw the footprint triangle with the house at U. This time you know the angle at the Earth's center, and the elevation is what you're after.
  - "How far is the geostationary ring from the Earth's center? Then put the satellite in the house's own axes: how far up is it, and how far south?"
solution: |
  We know the angle at the Earth's center this time. The satellite is over the equator, so that angle is the latitude, ${{phi}}°$, and the satellite is $42{,}164\,\text{km}$ from the center.

  Stand at the house and split the way to the satellite into up and south. Straight up is along the line from the center through the house. Along that line the satellite is $42{,}164\cos {{phi}}°$ from the center, and the house is already at $6{,}378$, so the satellite is

  $$42{,}164\cos {{phi}}° - 6{,}378 \approx {{up:int}}\,\text{km}$$

  above the house's horizon, and $42{,}164\sin {{phi}}° \approx {{side:int}}\,\text{km}$ to the south. The dish has to point up at

  $$\varepsilon = \arctan\frac{ {{up:int}} }{ {{side:int}} } \approx {{el:.1f}}°$$

  The treetops are at $\arctan({{H}}/{{d}}) \approx {{tr:.1f}}°$, so the line clears them by ${{gap:.1f}}°$. A negative number means that somebody has to put the dish on the roof, or further from the trees.

  On the equator the dish would point straight up, and no tree would matter. At $64°$ north it's down at 18°.
```

## One satellite at 550 km

Let's put real numbers into the triangle, for one of the broadband satellites from the balcony.

:::example[One satellite in a 550 km broadband shell]
A satellite at $z = 550\,\text{km}$ serves users who see it above $\varepsilon = 25°$. With $R = 6{,}378\,\text{km}$, find the radius of its footprint, the longest pass a user can get, and the round-trip delay of a signal relayed through it.

---

All three answers hang on the footprint angle, so that comes first. The satellite is $R + z = 6{,}928\,\text{km}$ from the center, so the angle at the satellite comes from $\sin\eta = 6{,}378\cos 25° / 6{,}928 = 0.8344$, which gives $\eta = 56.55°$, and the angle left at the center is

$$\lambda = 90° - 25° - 56.55° = 8.45° = 0.1475\,\text{rad}$$

Multiplying by the Earth's radius turns that into a distance along the ground, $6{,}378 \times 0.1475 = 941\,\text{km}$. So the footprint is a circle about 1,900 km across, about the distance from Madrid to Berlin.

Next, how long does a user get the satellite? The longest pass is the one straight overhead, where the satellite crosses the whole footprint, an arc of $2\lambda = 16.9°$ of its orbit. To turn that into time we need the period, and Kepler's third law with $\mu = 398{,}600\,\text{km}^3/\text{s}^2$ gives $T = 2\pi\sqrt{6{,}928^3/398{,}600} = 5{,}739\,\text{s} = 95.6\,\text{min}$. The satellite goes around at a steady rate, so it covers 16.9° in 16.9/360 of a period:

$$t = \frac{16.9°}{360°} \times 95.6\,\text{min} = 4.5\,\text{min}$$

That's the best case. A pass off to one side only clips the edge of the footprint and is shorter, and I've ignored the Earth turning underneath, which changes these numbers a little. So the terminal on the balcony gets at most four and a half minutes from each satellite before it has to hand over to the next.

Last, the delay. The simplest relay just repeats whatever it hears, and it's called a "bent pipe": the signal goes from the user up to the satellite and down to a ground station, and the reply comes back the same way, so there are four legs. With the satellite straight overhead each leg is 550 km, and light covers 299,792 km every second, so the round trip takes $4 \times 550/299{,}792\,\text{s} = 7.3\,\text{ms}$. If the user and the ground station are both out at the edge of the footprint, the legs are longer. The slant range there is $d = 6{,}378 \sin 8.45° / \sin 56.55° = 1{,}123\,\text{km}$, and four legs that long take 15 ms.

For a GEO relay the same four legs are each at least 35,786 km, and the round trip takes $4 \times 35{,}786/299{,}792\,\text{s}$, which is **477 ms**, before any processing at all. That's 65 times the LEO figure, the same ratio as the altitudes, as it has to be.
:::

Now try a stricter mask, 35° instead of 25°. Since $\varepsilon$ comes straight off $\lambda = 90° - \varepsilon - \eta$, you'd expect the extra ten degrees of mask to cost ten degrees of footprint. But $\cos\varepsilon$ falls too, which makes $\eta$ smaller and gives most of it back. At 35°, $\sin\eta = 6{,}378\cos 35°/6{,}928 = 0.7541$, so $\eta = 48.95°$ and

$$\lambda = 90° - 35° - 48.95° = 6.05°$$

which is down only 2.4°. That still hurts, because $\lambda$ was small to begin with. The footprint is close to a flat disk of radius $R\lambda$, so its area goes as $\lambda^2$, and $(6.05/8.45)^2 = 0.51$. The stricter mask roughly halves the ground each satellite covers, and, as we'll see next, roughly doubles the number of satellites needed.

```problem
id: finish-the-download
level: 1
params:
  z: {range: [450, 700], step: 10}
  eps: {choice: [5, 10]}
  np: {int: [3, 6]}
  rate: {range: [0.4, 1.6], step: 0.1}
derived:
  lam: acos(6378 * cosd(eps) / (6378 + z)) - rad(eps)
  lamd: deg(lam)
  T: 2 * pi * sqrt((6378 + z)^3 / 398600)
  arc: 2 * lamd
  best: arc / 360 * T
  mean: pi / 4 * best
  day: np * mean
  gb: day * rate / 8
prompt: |
  This one is half done, and you finish it.

  An Earth-imaging satellite at ${{z}}\,\text{km}$ can send its pictures down only while the ground station sees it more than ${{eps}}°$ above the horizon. The link carries ${{rate}}$ gigabits a second. How many gigabytes can the station take from it in a day?

  **First,** the footprint. With $R = 6{,}378\,\text{km}$,

  $$\lambda = \arccos\frac{6{,}378\cos {{eps}}°}{6{,}378 + {{z}}} - {{eps}}° \approx {{lamd:4}}°$$

  **Second,** the best pass. If the satellite goes straight over the station it's in sight for an arc of $2\lambda = {{arc:4}}°$. The period is ${{T:4}}\,\text{s}$, so that pass lasts ${{arc:4}}/360 \times {{T:4}} \approx {{best:3}}\,\text{s}$.

  **Third,** most passes aren't the best one. The station gets ${{np}}$ a day, and they cut across its circle anywhere, some near the middle and some near the edge. What does the average pass last? (A circle's average width, over all the places you could cut straight across it, is its area divided by its diameter.) Work that out, and then the gigabytes.
answer: gb
unit: GB
tolerance: 0.03
hints:
  - The best pass crosses the whole diameter. What fraction of a diameter is the average width?
  - A byte is eight bits.
solution: |
  A circle of diameter $D$ has the area $\pi D^2/4$, so its average width is $\tfrac{\pi}{4}D$. The satellite's speed is the same on every pass, so the average pass lasts $\pi/4$ as long as the best one, $\tfrac{\pi}{4} \times {{best:3}} \approx {{mean:3}}\,\text{s}$.

  In a day that's ${{np}} \times {{mean:3}} \approx {{day:4}}\,\text{s}$ of contact. At ${{rate}}\,\text{Gbit/s}$, and eight bits to the byte,

  $$\frac{ {{day:4}} \times {{rate}} }{8} \approx {{gb:3}}\,\text{GB}$$

  The satellite is out of sight for more than nine tenths of the day, so it needs a memory to keep its pictures in, and a second station somewhere else would double what it can deliver.
```

```problem
id: pass-duration
level: 2
params:
  z: {range: [400, 1200], step: 50}
  eps: {range: [10, 35], step: 5}
derived:
  lam: acos(6378 * cosd(eps) / (6378 + z)) - rad(eps)
  T: 2 * pi * sqrt((6378 + z)^3 / 398600)
  tpass: 2 * lam / (2 * pi) * T / 60
prompt: |
  A satellite in a circular orbit at ${{z}}\,\text{km}$ passes directly over a ground station that can track it above ${{eps}}°$ elevation. Ignoring the Earth's rotation, how many minutes does the pass last? Use $R = 6{,}378\,\text{km}$ and $\mu = 398{,}600\,\text{km}^3/\text{s}^2$.
answer: tpass
unit: min
hints:
  - The station can see the satellite while it's within the footprint angle $\lambda$ of the overhead point, on either side.
  - The satellite goes around its orbit at a steady $360°$ per period.
solution: |
  First the footprint half-angle, in radians: $\lambda = \arccos\big(6{,}378\cos {{eps}}°/(6{,}378 + {{z}})\big) - {{eps}}° = {{lam:4}}\,\text{rad}$.

  Then the period, from Kepler's third law: $T = 2\pi\sqrt{(6{,}378 + {{z}})^3/398{,}600} = {{T:4}}\,\text{s}$.

  An overhead pass carries the satellite across an arc of $2\lambda$, and it covers the full $2\pi$ of its orbit in one period, so the pass takes the fraction $2\lambda/2\pi$ of a period:

  $$t = \frac{2\lambda}{2\pi}\,T = \frac{2 \times {{lam:4}}}{2\pi} \times {{T:4}}\,\text{s} \approx {{tpass:3}}\,\text{min}$$

  That's minutes, not hours, which is why a LEO network has to keep handing each user on from one satellite to the next.
```

```problem
id: relay-latency
level: 1
cases:
  - {name: a LEO broadband satellite, z: 550}
  - {name: a LEO satellite in a higher shell, z: 1150}
  - {name: a MEO relay, z: 8000}
  - {name: a geostationary satellite, z: 35786}
derived:
  ms: 4 * z / 299792 * 1000
prompt: |
  A user sends a request through {{name}} at ${{z}}\,\text{km}$ altitude, which relays it straight down to a ground station and relays the reply back the same way. If the satellite is directly over both the user and the station, what is the shortest possible round-trip delay in milliseconds, counting only the travel time of light?
answer: ms
unit: ms
hint: Count the legs. The request goes up and down to the ground station, and the reply goes up again and down to the user.
solution: |
  There are four legs, each at least ${{z}}\,\text{km}$ long, and the signal covers them at $c = 299{,}792\,\text{km/s}$:

  $$t = \frac{4 \times {{z}}}{299{,}792}\,\text{s} = {{ms:3}}\,\text{ms}$$

  For comparison, a round trip between London and New York through undersea fiber takes about 70 ms. The half-second delay of GEO is what makes a video call through it awkward.
```

## Covering the Earth

One LEO satellite covers a circle about 1,900 km across, and it's gone from over any one place within minutes. To serve every user all the time we need a pattern of satellites in which, wherever one leaves, another arrives.

Start with one ring: several satellites evenly spaced around one circular orbit, so that as one drops below your horizon the next is coming up behind it. One ring covers only a strip of ground under its path, so we need several, and the tidy arrangement gives them all the same inclination and spreads their ascending nodes evenly around the equator. One choice is left, and it's less obvious: how the satellites in one ring are timed against those in the next. They're staggered, so that they cross the equator in an interleaved order rather than all at once.

That pattern is the [[walker-constellation]], and it's written

$$i : T/P/F$$

There are $T$ satellites in all (here $T$ is a count, not the period of the sections before), spread over $P$ orbital planes of equal inclination $i$, so each plane holds $S = T/P$ of them, evenly spaced $360°/S$ apart. The planes' ascending nodes are $360°/P$ apart around the equator. The phasing number $F$, a whole number from 0 to $P - 1$, does the staggering: a satellite in one plane leads its counterpart in the previous plane by

$$\Delta u = F \times \frac{360°}{T}$$

The unit there, $360°/T$, is what the spacing would be if all $T$ satellites were strung around a single orbit.

Starlink's first [[orbital-shell]], as publicly described, is $53° : 1584/72/F$, which is 72 planes of 22 satellites at 550 km. (By the end of 2026 the satellites that filled it were being retired, and SpaceX had moved the ones that came after them down to between 460 and 485 km.) GPS was designed around 24 satellites in 6 planes at 55°, and it now flies about 31, with the extras in uneven slots.

:::think
Every plane in a shell has the same altitude and the same inclination. Is that just tidiness, or does it have to be that way? Think about what $J_2$ does to an orbit's plane.

---

$J_2$ makes an orbit's ascending node drift westward, the [[nodal-regression]] of [perturbations](lesson:perturbations), at a rate

$$\dot\Omega = -\tfrac32 J_2 \left(\frac{R}{p}\right)^2 n\cos i$$

which depends on the orbit's size, through $p$ and the mean motion $n$, and on its inclination. At 550 km and 53° it comes to about $4.5°$ a day. Now suppose two planes in a shell had slightly different values of $a$ or $i$. They'd turn at slightly different rates, and the evenly spaced pattern would smear out within weeks. Give every plane the same $a$ and $i$ and they all turn at exactly the same rate, so the whole shell rotates together as one rigid cage, and the pattern holds without any propellant being spent.
:::

```problem
id: walker-phasing
level: 1
cases:
  - {inc: 70, T: 520, P: 40, F: 7}
  - {inc: 55, T: 24, P: 6, F: 1}
  - {inc: 56, T: 24, P: 3, F: 1}
  - {inc: 87, T: 648, P: 18, F: 5}
derived:
  S: T / P
  dOmega: 360 / P
  inplane: 360 / S
  dphase: F * 360 / T
prompt: |
  A Walker constellation is written ${{inc}}° : {{T}}/{{P}}/{{F}}$. By how many degrees does a satellite lead its counterpart in the adjacent plane (the inter-plane phase offset)?
answer: dphase
unit: °
tolerance: 0.01
hint: |
  In $i : T/P/F$ ($T$ satellites in all) the phase offset between adjacent planes is $F$ steps of the pattern unit $360°/T$.
solution: |
  The pattern unit is $360°/T = 360°/{{T}}$, and adjacent planes are offset by $F$ of those units:

  $$\Delta u = F \times \frac{360°}{T} = {{F}} \times \frac{360°}{ {{T}} } = {{dphase:4}}°$$

  To put that in proportion, the {{P}} planes are ${{dOmega:4}}°$ apart in node, and the {{S}} satellites in each plane are ${{inplane:4}}°$ apart.
```

## How many it takes

So how many satellites do we need? Area gives us a floor. One footprint is a spherical cap of half-angle $\lambda$, and there's an old result of Archimedes that makes its area easy. Wrap a cylinder around the sphere, touching it all along the equator, and project each point of the sphere straight out sideways onto the cylinder. Any band of the sphere lands on a band of the cylinder with exactly the same area. Our cap, centered on the pole, lands on a band at the very top of the cylinder.

:::think
How high is that band, and so what's the area of the cap? Then find $N$, the number of caps like it that would add up to the whole Earth if they fitted together with no overlap at all.

```formula
lhs: N
answer: 2 / (1 - cos(lam))
vars: [lam]
symbols: {lam: \lambda}
catch:
  - answer: (1 - cos(lam)) / 2
    say: That's the share of the Earth that one cap covers. How many of them do you need?
  - answer: 4 / lam^2
    say: That's what you get for a small flat circle. Do it for a cap of any size.
  - answer: 1 / (1 - cos(lam))
    say: That many would cover a hemisphere.
```

---

The cap reaches from the pole, at height $R$, down to height $R\cos\lambda$, so the band is $R(1 - \cos\lambda)$ high. The cylinder's circumference is $2\pi R$, so

$$A_\text{cap} = 2\pi R \times R(1 - \cos\lambda) = 2\pi R^2(1 - \cos\lambda)$$

Check it with $\lambda = 180°$: the cap is the whole sphere, and the formula gives $4\pi R^2$, as it should. Dividing by that $4\pi R^2$, one cap covers a fraction $(1 - \cos\lambda)/2$ of the Earth's surface, so even a perfect tiling, with no overlap at all, would need

$$N \ge \frac{2}{1 - \cos\lambda}$$
:::

For a small cap, $\cos\lambda \approx 1 - \lambda^2/2$, and this becomes $N \approx 4/\lambda^2$ with $\lambda$ in radians. Halve the footprint angle and you need four times the satellites. For the 550 km shell, $\lambda = 8.45°$, and the bound is 184 satellites.

Real patterns need several times as many. Circles can't tile a sphere without overlapping, so to leave no gaps the footprints have to overlap. The satellites move relative to each other, so the gaps have to stay closed at every moment, not just in one tidy snapshot. And a broadband service wants many satellites in view of each user, because each one can carry only so much traffic. The 1,584 satellites of Starlink's first shell, more than eight times the floor, put about ten in view of a typical user at the latitudes the shell serves, and none at all beyond about 61°. That limit is $i + \lambda$: no satellite in the shell ever gets farther from the equator than its inclination, 53°, and each one sees only 8.45° beyond that.

You can build a shell yourself in the figure below, starting from Starlink's first, and see where the gaps open as you take planes away.

::widget{name="constellation-viewer"}

:::rule[Choosing a constellation]
- **Altitude** trades the size of the footprint against latency, launch cost and radiation. LEO gives low latency and cheap satellites, but it needs hundreds to thousands of them.
- **Inclination** goes a little above the highest latitude with many customers. An inclination of 53° covers most of the world's population, and polar shells at 70° to 97° pick up the rest.
- **Self-cleaning.** Below about 500 km, drag brings a dead satellite down within a few years, and operators choose such altitudes partly for that reason.
:::

```problem
id: constellation-lower-bound
level: 3
params:
  z: {range: [500, 1500], step: 100}
  eps: {range: [15, 40], step: 5}
derived:
  lam: acos(6378 * cosd(eps) / (6378 + z)) - rad(eps)
  frac: (1 - cos(lam)) / 2
  N: 1 / frac
prompt: |
  You are sizing a LEO constellation at ${{z}}\,\text{km}$ with a ${{eps}}°$ elevation mask. Ignoring overlap entirely, what is the smallest number of satellites whose footprints could add up to the area of the whole Earth? Use $R = 6{,}378\,\text{km}$.
answer: N
tolerance: 0.03
hints:
  - Find the footprint angle $\lambda$ first.
  - A spherical cap of half-angle $\lambda$ covers a fraction $(1-\cos\lambda)/2$ of the sphere's area.
solution: |
  First the footprint half-angle:

  $$\lambda = \arccos\!\left(\frac{6{,}378\cos {{eps}}°}{6{,}378 + {{z}}}\right) - {{eps}}° = {{lam:5}}\,\text{rad}$$

  One cap covers $(1 - \cos\lambda)/2 \approx {{frac:4}}$ of the Earth's surface, so even if the caps fitted together with no overlap at all, it would take at least

  $$N = \frac{2}{1 - \cos\lambda} \approx {{N:3}}$$

  satellites. Real designs use several times this number, because circles have to overlap to cover a sphere, and continuous service needs a satellite arriving as each one leaves.
```

```problem
id: polar-rings
level: 3
cases:
  - {lam: 15, S: 14}
  - {lam: 15.25, S: 14}
  - {lam: 15.5, S: 16}
  - {lam: 15.75, S: 15}
  - {lam: 16.25, S: 14}
  - {lam: 16.75, S: 13}
  - {lam: 17, S: 13}
  - {lam: 17.25, S: 16}
  - {lam: 17.75, S: 16}
  - {lam: 19, S: 12}
  - {lam: 19.25, S: 12}
  - {lam: 19.75, S: 11}
  - {lam: 19.75, S: 14}
  - {lam: 19.75, S: 15}
  - {lam: 20, S: 11}
  - {lam: 20.25, S: 11}
  - {lam: 20.25, S: 13}
  - {lam: 20.5, S: 11}
  - {lam: 21.5, S: 12}
  - {lam: 21.5, S: 16}
  - {lam: 21.75, S: 16}
  - {lam: 23, S: 10}
  - {lam: 23.25, S: 10}
  - {lam: 23.5, S: 12}
  - {lam: 23.75, S: 10}
  - {lam: 24, S: 10}
  - {lam: 24, S: 14}
  - {lam: 24.25, S: 11}
  - {lam: 24.5, S: 9}
  - {lam: 24.5, S: 16}
  - {lam: 24.75, S: 9}
  - {lam: 24.75, S: 15}
derived:
  half: 180 / S
  c: sqrt(lam^2 - half^2)
  step: lam + c
  x: 180 / step
  P: ceil(x)
  tot: S * P
  S2: S - 1
  half2: 180 / S2
  c2: sqrt(max(0, lam^2 - half2^2))
  step2: lam + c2
  x2: 180 / step2
  P2: ceil(x2)
  tot2: S2 * P2
  diff: tot2 - tot
  cs: acosd(min(1, cosd(lam) / cosd(half)))
  cs2: acosd(min(1, cosd(lam) / cosd(half2)))
  Ps: ceil(180 / (lam + cs))
  Ps2: ceil(180 / (lam + cs2))
  r1: x - floor(x)
  r2: x2 - floor(x2)
require: [lam > 1.07 * half2, P == Ps, P2 == Ps2, r1 > 0.06, r1 < 0.94, r2 > 0.06, r2 < 0.94]
prompt: |
  You want every place on the Earth, the poles included, to have a satellite in view at every moment, and you'd like to buy as few as possible. All the orbits go over the poles. Each ring has $S$ satellites, evenly spaced, and each satellite covers a circle whose half-angle, seen from the Earth's center, is $\lambda$.

  As a ring turns, its circles slide along the ground. Where neighboring circles overlap they leave a strip with straight edges that is always covered, by one satellite or the next.
steps:
  - ask: |
      Call the half-width of that strip $c$. Find it from $\lambda$ and $S$, with the angles in radians. The circles are small enough to treat as flat.
    lhs: c
    answer: sqrt(lam^2 - (pi / S)^2)
    vars: {lam: [0.3, 0.45], S: [12, 18]}
    symbols: {lam: \lambda}
    catch:
      - {answer: sqrt(lam^2 - (2 * pi / S)^2), say: "That uses the whole distance between neighbors. Where between them is the strip narrowest?"}
      - {answer: lam, say: "That's the reach right beside a satellite. What about a place halfway between two of them?"}
      - {answer: lam - pi / S, say: "The reach along the track and the reach to the side are at right angles."}
    hints:
      - Neighboring circles cross at two points, halfway between the satellites. The strip reaches out as far as those points.
      - A right triangle has its corners at a satellite, at the point halfway to its neighbor, and at the crossing point.
    solution: |
      Neighbors are $2\pi/S$ apart, so the worst place is halfway between them, $\pi/S$ from each. The two circles cross there, at a distance $c$ to the side. That makes a right triangle with the radius $\lambda$ as its longest side:

      $$c = \sqrt{\lambda^2 - \left(\frac{\pi}{S}\right)^2}$$
  - ask: |
      The next ring over is timed so that its circles bulge outward exactly where this ring's strip is narrow. So neighboring rings can be $\lambda + c$ apart. They're farthest apart at the equator, and $P$ rings over the poles cut the equator into $2P$ parts. (In one place the last ring meets the first one running the other way, and there the timing trick fails. Leave that aside.)

      Let $\lambda = {{lam}}°$ and $S = {{S}}$. How many satellites do you need in all?
    answer: tot
    abs: 0.4
    hints:
      - Rings that go over both poles share out half the equator, $180°$, among them.
      - You can't buy part of a ring.
    solution: |
      Halfway between neighbors is $180°/{{S}} = {{half:4}}°$, so $c = \sqrt{ {{lam}}^2 - {{half:4}}^2 } \approx {{c:4}}°$, and the rings can be ${{lam}} + {{c:4}} = {{step:4}}°$ apart. Between them they have to span $180°$ of the equator:

      $$\frac{180}{ {{step:4}} } \approx {{x:3}}$$

      That means ${{P}}$ rings of ${{S}}$, or ${{tot}}$ satellites.
  - ask: |
      A colleague suggests one satellite fewer in every ring. How many more would you need in all, or fewer? Make it negative if the colleague saves you some.
    answer: diff
    abs: 0.4
    hints:
      - Fewer in a ring makes the strip narrower. Do you still get by with the same number of rings?
    solution: |
      With ${{S2}}$ in a ring, halfway is ${{half2:4}}°$, so $c \approx {{c2:4}}°$, the rings can be only ${{step2:4}}°$ apart, and we need $180/{{step2:4}} \approx {{x2:3}}$, so ${{P2}}$ of them. That's ${{S2}} \times {{P2}} = {{tot2}}$ satellites, against ${{tot}}$ before, a difference of ${{diff}}$.

      The number of rings can only jump by whole ones, so there's no rule here, and you try the neighbors. The Iridium telephone satellites, with $\lambda \approx 20°$, came out at 6 rings of 11.
```

```problem
id: delay-limit
level: 3
params:
  tot: {range: [35, 60], step: 1}
  el: {range: [12, 20], step: 1}
  eps: {range: [20, 40], step: 5}
  f: {range: [4, 6], step: 0.5}
derived:
  ms: tot - el
  d: ms / 1000 * 299792 / 4
  rs: sqrt(6378^2 + d^2 + 2 * 6378 * d * sind(eps))
  z: rs - 6378
  ce: 6378 * cosd(eps) / rs
  lamd: acosd(ce) - eps
  fl: 2 / (1 - cosd(lamd))
  N: f * fl
require: [z > 500, z < 2000]
prompt: |
  A company wants to sell internet by satellite to people who play games online. They've found that their customers will put up with a round trip of ${{tot}}\,\text{ms}$ to the nearest ground station and back, and that the electronics on the way will use up ${{el}}\,\text{ms}$ of that. The signal goes from the customer up to a satellite and down again to the ground station, and the answer comes back the same way. The promise must hold even when the customer and the ground station both see the satellite at its lowest usable elevation, ${{eps}}°$.

  The satellites are the expensive part. If a real pattern needs ${{f}}$ times as many as the area of the Earth alone would ask for, what's the smallest number they could plan on? ($R = 6{,}378\,\text{km}$, and light goes $299{,}792\,\text{km}$ in a second.)
answer: N
tolerance: 0.05
hints:
  - Would you rather fly high or low, if you wanted to buy few satellites? And what stops you?
  - The delay fixes the slant range at the edge of the footprint. In the triangle you then know two sides and the angle at the user, $90° + \varepsilon$.
  - The law of cosines gives the third side, and with it the altitude.
solution: |
  A higher satellite sees more, so for few satellites we want to go as high as the delay allows. So the delay fixes the height, and the height fixes the number.

  There are ${{tot}} - {{el}} = {{ms}}\,\text{ms}$ left for the light, over four legs. At the edge of the footprint each leg is a slant range,

  $$d = \frac{ {{ms}} \times 10^{-3} \times 299{,}792}{4} \approx {{d:int}}\,\text{km}$$

  Now the footprint triangle, with $R$ and $d$ on either side of the angle $90° + {{eps}}°$ at the user. The cosine of that angle is $-\sin {{eps}}°$, so the law of cosines says

  $$R + z = \sqrt{6{,}378^2 + {{d:int}}^2 + 2 \times 6{,}378 \times {{d:int}} \times \sin {{eps}}°} \approx {{rs:int}}\,\text{km}$$

  which puts the satellites ${{z:int}}\,\text{km}$ up. From there

  $$\lambda = \arccos\frac{6{,}378\cos {{eps}}°}{ {{rs:int}} } - {{eps}}° \approx {{lamd:4}}°$$

  By area alone it takes $2/(1 - \cos\lambda) \approx {{fl:3}}$ of them, and ${{f}}$ times that is about ${{N:3}}$.

  If you took the delay as if the satellite were always overhead, you'd fly at ${{d:int}}\,\text{km}$, buy fewer, and break the promise to everybody near the edge.
```

```problem
id: leo-vs-geo
type: self
level: 2
prompts:
  - |
    A rural broadband company must choose between leasing capacity on one geostationary satellite and buying into a LEO constellation. In three or four sentences, compare the two for latency, coverage of the customers, and the number of satellites that must be working.
  - |
    Explain, in three or four sentences, why one GEO satellite can serve a whole continent while a LEO system needs hundreds of satellites to serve anyone continuously, and what the LEO system gets in exchange.
rubric:
  - GEO is fixed in the sky with a very large footprint, and a few satellites cover everything except the polar regions
  - The GEO round-trip delay is at least ≈ 0.48 s; for LEO at 550 km it is about 7–15 ms (light travel alone, in both cases)
  - A LEO satellite's footprint is small and passes in minutes, so continuous coverage needs many satellites and handovers
  - (Bonus) LEO terminals must track moving satellites with phased arrays, while GEO dishes can be fixed; LEO capacity grows with the number of satellites
solution: |
  A geostationary satellite stays fixed over the equator and sees over a third of the Earth, so one satellite covers a continent and the customers' dishes can be bolted in place. The price is distance. Every request travels at least $4 \times 35{,}786$ km, a round trip of half a second, and coverage fades toward the poles, where the ring sits low in the sky.

  A LEO satellite at 550 km gives round trips of about 7 to 15 ms, counting only the travel time of light, but its footprint is under 1,000 km in radius and it crosses any user's sky in a few minutes. Continuous service therefore needs hundreds to thousands of satellites, automatic handovers and electronically steered terminals. What LEO gets in return is low latency, and a capacity that grows with the number of satellites.
```

## Sharing the sky

With more than fifteen thousand working satellites in orbit, why don't they collide? It's partly geometry, partly bookkeeping and partly a steady stream of small maneuvers, mixed very differently in GEO and in LEO.

GEO is managed like land, which makes sense when there's only one ring and everybody wants a place on it. The International Telecommunication Union assigns longitude slots, typically about 2° apart for satellites that share radio bands, so that a dish aimed at one doesn't hear its neighbor too. Two degrees of a circle of radius 42,164 km is about 1,500 km. Each operator then has to hold its satellite inside a box about ±0.05° wide, and that takes regular [station-keeping](lesson:perturbations) burns, because the Moon, the Sun and sunlight keep nudging it out. At the end of its life the satellite is raised about 300 km above the ring into a graveyard orbit.

In LEO there's no single ring to divide up, so the big constellations are separated by height instead. Each [[orbital-shell]] keeps to its own band of altitude, and within a shell the Walker pattern keeps neighbors apart, and keeps doing so, since the whole shell turns together under $J_2$. The remaining risk comes from everything else: other operators' satellites, old rocket bodies and debris. So operators screen for close approaches all the time. Radar networks track the debris, the satellites report their own positions from GPS fixes, and between them close approaches are predicted days ahead. When the probability of a collision crosses a threshold ([a later lesson](lesson:constellation-operations) works one out), one of the two satellites moves. The Starlink satellites, for example, do this on their own with their electric thrusters, and by the operator's own reports they now do it more than a hundred thousand times in each half-year.

The worst case is a cascade, in which collisions make debris faster than drag can clear it away and each collision makes the next one more likely. That's the [[kessler-syndrome]], and it's covered with the rest of the [space environment](lesson:space-environment). How the satellites pass traffic around, with laser links between them, ground gateways and handovers, is the subject of [satellite networks](lesson:satellite-networks), and the MEO geometry of GPS comes back in [how GPS works](lesson:gnss).

```problem
id: move-the-slot
level: 3
params:
  th: {range: [10, 60], step: 2}
  k0: {range: [8, 16], step: 1}
  c: {range: [46, 54], step: 1}
derived:
  v: 3075
  thr: rad(th)
  dv: v * thr / (3 * pi * k0)
  A: v * thr / (3 * pi)
  cd: c / 365.25
  life: A / cd
  k: sqrt(life)
  short: dv / cd
prompt: |
  The owner of a geostationary satellite has sold its services to a new customer, and it has to move along the ring to another slot. One burn sets it drifting, and an equal one, $k$ days later, stops it at the new place. Take a day as one lap.
steps:
  - ask: |
      The new slot is an angle $\theta$ away. What do the two burns cost together, in terms of the orbital speed $v$, $\theta$ in radians, and $k$?
    lhs: \Delta v_{\text{total}}
    answer: v * theta / (3 * pi * k)
    vars: {v: [3000, 3100], theta: [0.1, 1.2], k: [5, 60]}
    symbols: {theta: \theta}
    catch:
      - {answer: v * theta / (6 * pi * k), say: "That's one burn. It takes another to stop."}
      - {answer: v * theta / (pi * k), say: "That has the satellite drift as fast as it was pushed. A push along the track sets off a drift three times as fast."}
    hints:
      - "[Rendezvous](lesson:rendezvous) has what you need. A push $\\Delta v$ along the track moves you by $3T\\,\\Delta v$ along the orbit in every lap."
      - The distance to cover is $r\theta$, and $v = 2\pi r/T$.
    solution: |
      In [rendezvous](lesson:rendezvous) a push $\Delta v$ along the track moved a spacecraft by $6\pi\,\Delta v/n = 3T\,\Delta v$ in each lap. Here it has $k$ laps to cover the distance $r\theta$:

      $$3T\,\Delta v \times k = r\theta \quad\Longrightarrow\quad \Delta v = \frac{r\theta}{3Tk}$$

      Since $v = 2\pi r/T$, we can write $r/T$ as $v/2\pi$, which makes one burn $v\theta/(6\pi k)$. There are two of them:

      $$\Delta v_{\text{total}} = \frac{v\,\theta}{3\pi k}$$
  - ask: |
      The new slot is ${{th}}°$ away, the speed in the ring is $3{,}075\,\text{m/s}$, and the customer would like the satellite there in ${{k0}}$ days. What does that cost?
    answer: dv
    unit: m/s
    tolerance: 0.03
    solution: |
      In radians ${{th}}°$ is ${{thr:4}}$, so

      $$\frac{3{,}075 \times {{thr:4}} }{3\pi \times {{k0}} } \approx {{dv:3}}\,\text{m/s}$$
  - ask: |
      The satellite earns nothing while it's moving. And it uses ${{c}}\,\text{m/s}$ a year to hold its place, so whatever the move costs comes off the end of its life. A day lost now and a day lost at the end are worth the same to the owner. How many days should the move take?
    answer: k
    unit: days
    tolerance: 0.04
    hints:
      - Write down all the days lost, as a function of $k$. There are two kinds.
      - One kind grows with $k$ and the other shrinks. Where is the sum smallest?
    solution: |
      A day of holding its place costs ${{c}}/365.25 \approx {{cd:3}}\,\text{m/s}$. The move costs $v\theta/(3\pi k) \approx {{A:4}}/k$ meters per second, which is ${{A:4}}/{{cd:3}} \approx {{life:4}}$ divided by $k$ days of life. So the days lost are

      $$k + \frac{ {{life:4}} }{k}$$

      The derivative is zero when $k^2 = {{life:4}}$, so $k \approx {{k:3}}$ days, and there the two losses are equal.

      Doing it in ${{k0}}$ days would have cost ${{short:3}}$ days of life at the end. If the customer insists, that's what to charge them for.
```

```problem
id: two-tilts
type: self
level: 3
prompt: |
  An operator has filled the shell $53° : 1584/72/F$ at 550 km. It covers the Earth up to about 61° of latitude, and customers in Norway and Finland are complaining. A colleague proposes: "When we replace the satellites, let's put every second plane at 58° instead of 53°. Same height, same number of satellites, and we reach the north."

  Write your reply. Say whether it would reach the north and how far, what would happen to the pattern (with a number), and what you'd do instead.

  ($R = 6{,}378\,\text{km}$, $\mu = 398{,}600\,\text{km}^3/\text{s}^2$, $J_2 = 1.0826\times10^{-3}$. Seen from the Earth's center a footprint has a half-angle of 8.45°.)
rubric:
  - Yes, it would reach the north, up to about $58° + 8.45°$, or 66°
  - The nodes of the two kinds of plane would drift at different rates, about 4.5° and 4.0° a day, so they'd slide past each other by about half a degree a day
  - The planes are 5° apart, so within about ten days they've caught up with their neighbors. The spacing that kept satellites from meeting where the planes cross is gone, and all of them are at the same height
  - Proposes a shell of its own for the steeper planes, at another height
solution: |
  "It would reach them. A satellite gets as far north as its inclination, and sees 8.45° further, so 58° planes would serve people up to about 66°, which takes in most of the people in both countries.

  "But the pattern wouldn't last two weeks. The Earth's bulge turns every plane at $\dot\Omega = -\tfrac32 J_2 (R/a)^2 n\cos i$. At 550 km that's $7.46°$ a day times $\cos i$: $4.49°$ for 53° and $3.95°$ for 58°. So your new planes would slide past the old ones at about $0.54°$ a day. The planes are $360°/72 = 5°$ apart, so after nine days or so each one has reached its neighbor, and it keeps going.

  "And that's worse than untidy. All these planes cross each other, and satellites pass through the crossings at 7.6 km/s. They don't meet because the phasing number $F$ was chosen so that they arrive in turn. Once the planes slide, every timing comes up sooner or later, and everything is at the same height.

  "I'd give the 58° planes a shell of their own, some tens of kilometers higher or lower. They'd still slide past, but over or under. Each shell then keeps its own pattern without spending any propellant on it."
```

:::recap
- A period of one sidereal day gives the geostationary radius $r = 42{,}164$ km, an altitude of $z = 35{,}786$ km over the equator, and there's only the one ring. Molniya orbits and MEO give that up for coverage at high latitudes or a global view.
- The footprint follows from $\sin\eta = R\cos\varepsilon/(R+z)$ and $\lambda = 90° - \varepsilon - \eta$. A satellite at 550 km with a 25° mask covers a circle of radius ≈ 940 km, and a user under it has it in view for at most ≈ 4.5 minutes.
- In the Walker notation $i : T/P/F$, with $T$ the number of satellites (not the period), $P$ planes have nodes $360°/P$ apart, each holds $T/P$ satellites, and adjacent planes are offset in phase by $F \cdot 360°/T$. Identical $a$ and $i$ keep the pattern intact under $J_2$.
- Covering the Earth takes at least $2/(1 - \cos\lambda)$ satellites, and real constellations use several times that. Starlink's first shell is $53° : 1584/72$ at 550 km; GPS has about 24 to 31 satellites at 20,200 km and 55°.
- Satellites are kept apart by GEO slots, LEO shells, and continual screening for close approaches followed by avoidance maneuvers.
:::
