---
id: space-environment
title: The Space Environment
summary: Vacuum, radiation, atomic oxygen and debris, what each does to hardware over the years of a mission after launch, and what designers do about it.
minutes: 34
prereqs:
  - radiation-space
  - orbit-zoo
exercises:
  - work-energy
objectives:
  - Describe what vacuum does to materials, mechanisms and cooling
  - Distinguish trapped radiation, solar particle events and galactic cosmic rays, and say where each matters
  - Explain total-dose and single-event effects on electronics and size a simple mitigation
  - Estimate debris impact energy and collision probability
terms:
  - van-allen-belts
  - total-ionizing-dose
  - outgassing
  - atomic-oxygen
  - space-debris
  - single-event-effect
  - south-atlantic-anomaly
  - kessler-syndrome
notes: >-
  Map hazards to orbit regime (LEO vs MEO vs GEO vs deep space). Shielding in g/cm². Collision probability ≈ flux
  × area × time. Design responses: derating, shielding, error correction (callback to flight computers),
  deorbit plans.
---

In July 1962 a satellite called Telstar 1 relayed the first live television pictures across the Atlantic. By February 1963 it was dead. The day before its launch, an American nuclear test about 400 km above the Pacific had filled the Earth's radiation belts with extra electrons, and Telstar's orbit took it through those belts several times a day. Its transistors degraded a little on every pass until its command system failed.

A launch is over in about eight minutes. The mission after it lasts years, somewhere nothing can be repaired, with no air to cool anything, and with a thin, steady sleet of charged particles going through everything. Each part of that environment does something different to hardware, so I'll take them one at a time, starting with the missing air.

## Vacuum

At the height of the International Space Station, about 400 km, the pressure is around $10^{-6}\,\text{Pa}$. That's a hundred billion times lower than at sea level, and a better vacuum than most laboratory chambers can make. Empty space sounds harmless, but a lot of what we do on the ground quietly depends on air, and three things go wrong without it.

The first is cooling. On the ground a warm object loses much of its heat to the air: the air next to it warms, rises and carries the heat off, and a fan only hurries that along. That's convection, and without air there isn't any. Every watt a spacecraft makes has to be carried through its structure, by conduction or in a pumped liquid loop, to an outside surface, and leave from there by radiation, at $\varepsilon\sigma T^4$ per square meter by the [[stefan-boltzmann-law|Stefan–Boltzmann law]] of [the radiative balance lesson](lesson:radiation-space).

The second is that materials slowly give up some of their substance. Plastics, adhesives, paints and lubricants contain small, loosely held molecules that evaporate out of them in vacuum, and that's called [[outgassing]]. The lost mass rarely matters, but where it goes does. The molecules condense on whatever is coldest nearby, which is very often a surface you need clean: a camera lens, the window of a star tracker, or a radiator, whose white coating only works while it stays white. So materials are screened before they fly. The standard test bakes a sample in vacuum, and it passes only if it loses less than 1% of its mass in total, with less than 0.1% collecting on a cooler plate beside it.

The third has to do with bare metal. On the ground every metal surface carries a thin film of oxide and adsorbed gas, which keeps two pieces from ever really touching. In vacuum, once rubbing wears that film away, there's almost no gas around to rebuild it, and two bare faces of the same metal pressed together can bond into one piece with no heat at all. That's cold welding. Oil would normally keep them apart, but oil evaporates too, so mechanisms in space use dry lubricants such as molybdenum disulfide, and designers avoid sliding a metal against the same metal.

:::think
A laptop with a fan runs fine inside the space station. Now bolt the same laptop to the outside, on the night side of the orbit, where it's very cold. Does it run cooler, or does it overheat?

---

It overheats. Inside, the fan blows cabin air across the heat sink and the air carries the heat off. Outside, the fan spins and moves nothing. The heat is left with two ways out, radiating from the case and conducting into whatever the laptop is bolted to, and the laptop was designed for neither. The cold doesn't rescue it. The temperature of the surroundings tells you what a passive object will eventually radiate itself down to, and nothing about how fast heat can leave a device that keeps on making it.
:::

## Radiation

In space, radiation means fast charged particles, mostly protons and electrons, with some nuclei of heavier atoms. They come from three sources that differ so much in where they are and how they behave that it's worth keeping them apart.

| Source | What | Where | Character |
|:--|:--|:--|:--|
| Trapped belts | protons (inner), electrons (outer) | inner belt roughly 1,000–6,000 km altitude; outer belt roughly 13,000–60,000 km | steady, intense, depends strongly on orbit |
| Solar particle events | mostly protons | everywhere outside the shelter of Earth's magnetic field | rare storms lasting hours to days |
| Galactic cosmic rays | nuclei up to iron, at enormous energies | everywhere | a thin, constant drizzle that shielding barely stops |

The first row is what killed Telstar. The [[van-allen-belts]] are particles caught by the Earth's magnetic field. A charged particle can't easily cross field lines, so it spirals around one and slides along it toward a pole. There the lines crowd together and the stronger field turns the particle back, so it bounces from one hemisphere to the other, trapped.

The field's center is shifted a little from the Earth's, though, and its axis is tilted, so the inner belt comes closest to the ground over the South Atlantic. A satellite in low orbit is under the belts most of the time, and it collects most of its dose in the few minutes of each pass through that dip, the [[south-atlantic-anomaly]].

Where the belts sit is the reason the orbits of [the orbit zoo](lesson:orbit-zoo) differ so much in how harsh they are, and the drawing puts them on one scale. Most satellites in low orbit hug the Earth, beneath the belts. Navigation satellites in medium orbit, GPS at 20,200 km for one, live inside them. Geostationary orbit, at 35,786 km, lies farther out but still in the electron belt.

::figure[The radiation belts in a cut through the Earth's magnetic field, drawn to scale with three orbits. The belts follow the dipole field lines; low orbit passes beneath the inner belt, while navigation and geostationary satellites spend their lives in the outer one.]{src="figures/space-environment-belts.svg" alt="A cut through the Earth's magnetic field in a plane containing its axis, to scale. Dipole field lines loop from pole to pole. The inner belt of trapped protons sits close to the Earth, from about 1,000 to 6,000 km up, and the much larger outer belt of electrons extends from about 13,000 to 60,000 km. Low orbit at 550 km lies beneath the inner belt, GPS orbits at 20,200 km lie in the outer belt, and geostationary orbit lies farther out in the same belt."}

## Dose, upsets and shielding

A fast particle going through matter knocks electrons off the atoms along its track and leaves a trail of freed charge behind it. In a chip, that charge does harm in two quite different ways.

The first is slow. Some of the charge gets stuck in the thin insulating layers of the transistors. One particle's worth is nothing, but over years it adds up: the switching thresholds drift, leakage currents creep up, and one day the part no longer meets its specification. The damage is measured by the energy deposited per kilogram of material, summed over the mission, which is the [[total-ionizing-dose]]. Its SI unit is the gray, a joule per kilogram, but the industry still works in the older rad, a hundredth of a gray, and mostly in thousands of them:

$$1\,\text{krad} = 10\,\text{Gy} = 10\,\text{J/kg}$$

That's a tiny amount of energy, enough to warm silicon by about a hundredth of a degree, and what does the harm is where the charge gets left. Ordinary commercial chips often survive somewhere between a few and a few tens of krad, and radiation-hardened parts are rated for 100 krad or more.

The second is sudden, and it's done by one particle at a time. A single heavy ion or proton passing through a transistor can free enough charge in one spot to flip a stored bit, which is called an upset. Or it can switch on a parasitic short circuit, built into an ordinary chip by accident, which draws a destructive current until the power is removed, and that's a latch-up. These are [single-event effects](term:single-event-effect), and they don't depend on the accumulated dose at all. A brand-new chip is as exposed as an old one, so they can happen in the first second of the mission.

The obvious defense is to put metal in the way. How much? From the particle's side, what slows it is roughly the number of electrons it passes, and a gram of almost any element holds about the same number of electrons, since nuclei are roughly half protons (hydrogen, all proton, has twice as many). So to a first approximation what stops a particle is the amount of matter it goes through, hardly at all the kind, and shielding is measured as mass per unit area, density times thickness, in $\text{g/cm}^2$. For aluminum, with a density of $2.7\,\text{g/cm}^3$, one $\text{g/cm}^2$ is a thickness of

$$t = \frac{1\,\text{g/cm}^2}{2.7\,\text{g/cm}^3} = 0.37\,\text{cm} = 3.7\,\text{mm}$$

The returns fall off quickly, though. The first few millimeters stop the electrons and the low-energy protons, which carry most of the dose, but energetic protons need centimeters. Galactic cosmic rays go through any shield a spacecraft can afford to carry, and when one hits a nucleus in the shield it makes a spray of secondary particles that carry on inward. So past a certain thickness more shielding helps very little, and single events, which need only one particle, can't be shielded away entirely.

:::rule[How designers respond]
- Total dose: choose parts rated for the mission dose times a margin of two or more, and put sensitive boxes deep inside the vehicle, where the structure around them does the shielding.
- Bit flips: protect memory with [error-correcting codes](lesson:error-correction), scrub it regularly by rewriting the corrected data, and let redundant computers vote, as in [flight computer architecture](lesson:flight-computers).
- Latch-up: current monitors that cut the power and restore it within milliseconds.
:::

```problem
id: mission-dose
level: 1
quick: true
params:
  rate: {choice: [0.3, 0.5, 1, 2, 5, 10]}
  years: {int: [3, 15]}
  margin: {choice: [2, 3]}
derived:
  dose: rate * years
  rating: dose * margin
prompt: |
  Behind its shielding, a control unit receives a total ionizing dose of about ${{rate}}\,\text{krad}$ a year. The mission lasts ${{years}}$ years, and the project requires a design margin of ${{margin}}$ on radiation. What dose rating, in krad, do the unit's parts need?
answer: rating
unit: krad
solution: |
  First the dose over the whole mission, the yearly dose times the number of years: ${{rate}} \times {{years}} = {{dose}}\,\text{krad}$.

  Then the margin multiplies that: ${{dose}} \times {{margin}} = {{rating}}\,\text{krad}$.

  A factor of two or three can look generous. It's there because both the model of the environment and the real tolerance of the part are uncertain by large factors.
```

```problem
id: shield-mass
level: 2
params:
  sigma: {range: [0.5, 4], step: 0.5}
  side: {range: [15, 40], step: 5}
derived:
  thick: sigma / 2.7 * 10
  area: 6 * side ^ 2
  grams: sigma * area
  mass: sigma * area / 1000
prompt: |
  An electronics box is a cube ${{side}}\,\text{cm}$ on a side. The radiation analysis calls for ${{sigma}}\,\text{g/cm}^2$ of aluminum on every face. What's the mass of that shielding, in kilograms? (Ignore the corners.)
answer: mass
unit: kg
hints:
  - Areal density times area gives mass. Stay in grams and centimeters until the very end.
solution: |
  Mass per unit area times area is mass, so all we need is the area of the box. A cube has six square faces, so its surface area is $6 \times {{side}}^2 = {{area}}\,\text{cm}^2$. The product comes out in grams, and dividing by 1,000 puts it in kilograms:

  $$m = {{sigma}}\,\text{g/cm}^2 \times {{area}}\,\text{cm}^2 = {{grams}}\,\text{g} = {{mass}}\,\text{kg}$$

  To picture it as metal, divide the areal density by aluminum's $2.7\,\text{g/cm}^3$: it's a wall ${{thick:2}}\,\text{mm}$ thick. Shielding every box separately like this gets heavy fast, so designers first try to put sensitive parts behind mass that's already there for other reasons, such as tanks, structure and batteries.
```

```problem
id: upset-rate
level: 2
params:
  gb: {choice: [1, 2, 4, 8, 16]}
  rate: {choice: [1, 2, 5]}
  exp10: {choice: [9, 10, 11]}
derived:
  bits: gb * 8e9
  perbit: rate / 10 ^ exp10
  perday: bits * perbit
  peryear: 365 * perday
prompt: |
  A computer has ${{gb}}\,\text{GB}$ of memory (take $1\,\text{GB} = 8\times10^{9}$ bits). In its orbit, each bit has a probability of ${{rate}}\times10^{-{{exp10}}}$ of being flipped per day. On average, how many bit flips happen per day?
answer: perday
unit: flips/day
tolerance: 0.03
solution: |
  Every bit runs the same small risk, so the expected number of flips is the number of bits times the probability for one bit. Count the bits first: ${{gb}} \times 8\times10^{9} = {{bits}}$.

  $$\text{flips per day} = {{bits}} \times {{rate}}\times10^{-{{exp10}}} = {{perday:3}}$$

  That's about ${{peryear:2}}$ flips a year. Any one flip will probably land somewhere harmless, but over years one will land somewhere that matters, unless the memory corrects itself. A code that fixes any single flipped bit in a word, together with regular scrubbing so that two flips never pile up in the same word, turns this from a certainty into a negligible risk.
```

## Atomic oxygen

Low orbit isn't a perfect vacuum. Between about 200 and 700 km a thin trace of atmosphere remains, and most of it is single oxygen atoms, split from $\text{O}_2$ by the Sun's ultraviolet light. The atoms drift slowly compared with a spacecraft, which runs into them at orbital speed, about $7.7\,\text{km/s}$.

How hard does each one hit? In the spacecraft's frame the atom comes in at 7.7 km/s, and its mass is 16 atomic mass units,

$$m = 16 \times 1.66\times10^{-27}\,\text{kg} = 2.66\times10^{-26}\,\text{kg}$$

so its [[kinetic-energy|kinetic energy]] is

$$E = \tfrac12 m v^2 = \tfrac12 \times 2.66\times10^{-26} \times 7{,}700^2 = 7.9\times10^{-19}\,\text{J}$$

which, at $1.6\times10^{-19}$ joules to the electronvolt, is about 5 eV. That's comparable to the energy of a chemical bond, and the atom is highly reactive to begin with, so it does chemistry wherever it lands. This [[atomic-oxygen]] steadily eats away plastics, blackens silver and strips paint. Exposed polymer films are given thin glass-like coatings, which are oxides already and leave the oxygen nothing to attack.

How fast does it eat? Picture one square meter of the spacecraft's front face. In one second it sweeps out a column 7,700 m long, and every atom in that column hits it, so the number striking each square meter per second is the number density times the speed, $nv$. Multiply by the time, and by the volume each hit carries away, and you have the depth lost. One of this lesson's practice problems does it for Kapton, the amber plastic film that gives many spacecraft their gold look.

```problem
id: kapton-erosion
level: 3
params:
  n: {choice: [2, 5, 10, 20]}
  yield: {value: 3.0}
  years: {range: [0.5, 3], step: 0.5}
derived:
  flux: n * 1e13 * 7700
  fluence_m2: flux * 3.156e7 * years
  fluence_cm2: fluence_m2 / 1e4
  depth_cm: fluence_cm2 * yield * 1e-24
  depth_um: depth_cm * 1e4
prompt: |
  At a certain altitude the density of atomic oxygen is ${{n}}\times10^{13}$ atoms per cubic meter, and a satellite moves through it at $7.7\,\text{km/s}$. Each atom that strikes unprotected Kapton film removes about $3.0\times10^{-24}\,\text{cm}^3$ of material. How much thickness, in micrometers, does a forward-facing Kapton surface lose over a period of ${{years}}\,\text{yr}$?
answer: depth_um
unit: µm
tolerance: 0.03
hints:
  - The number of atoms striking each square meter every second is the density times the speed.
  - Turn the total number per square meter into a number per square centimeter before multiplying by the volume each atom removes.
solution: |
  Each second, a square meter of the front face sweeps through a column 7,700 m long, so the atoms arriving per square meter per second are $n v = {{n}}\times10^{13} \times 7{,}700 = {{flux:e2}}\,\text{m}^{-2}\text{s}^{-1}$.

  Over ${{years}}\,\text{yr}$, at $3.156\times10^{7}\,\text{s}$ to the year, that adds up to ${{fluence_m2:e3}}\,\text{m}^{-2}$, and since a square meter is $10^4$ square centimeters, it's ${{fluence_cm2:e3}}\,\text{cm}^{-2}$.

  Each of those atoms carries off $3.0\times10^{-24}\,\text{cm}^3$, and a volume per square centimeter is a thickness, so the thickness removed is

  $$ {{fluence_cm2:e3}} \times 3.0\times10^{-24}\,\text{cm} = {{depth_cm:e2}}\,\text{cm} = {{depth_um:3}}\,\mu\text{m}$$

  Thermal blanket films are typically 25–50 µm thick, so bare Kapton facing the flow doesn't last. And this is the same flux $n v$ we'd use to work out drag: the air that slows the satellite down is also eating it.
```

## Debris

The other hazard of low orbit is solid. Dead satellites, spent rocket stages, and fragments from explosions and collisions, together called [[space-debris]], share the busiest altitudes with the satellites that still work. Objects in different orbits cross paths at typically $10\,\text{km/s}$, and at that speed even very small things are dangerous.

:::example[A one-centimeter fragment]
A solid aluminum sphere 1 cm in diameter hits a satellite at a relative speed of $10\,\text{km/s}$. How much energy does it deliver? Make a guess first.

---

Start with the mass. The radius is half a centimeter, $0.005\,\text{m}$, so the volume is

$$V = \tfrac{4}{3}\pi r^3 = \tfrac{4}{3}\pi\,(0.005)^3 = 5.24\times10^{-7}\,\text{m}^3$$

and at aluminum's $2{,}700\,\text{kg/m}^3$ the mass is

$$m = 2{,}700 \times 5.24\times10^{-7} = 1.41\times10^{-3}\,\text{kg}$$

about a gram and a half. Now the kinetic energy, with the speed in meters per second:

$$E = \tfrac12 m v^2 = \tfrac12 \times 1.41\times10^{-3} \times (10^4)^2 = 7.1\times10^{4}\,\text{J}$$

That's 71 kJ from a gram and a half of metal, all of it from the speed, which enters squared. TNT releases about $4.2\,\text{MJ/kg}$, so 71 kJ is the energy of roughly 17 g of it, delivered to a spot a centimeter across within a few microseconds.

Objects this size are too small to track from the ground and too energetic for most spacecraft to shield against. Smaller ones, around a millimeter, can be dealt with by a thin sacrificial plate called a bumper, mounted some distance in front of the wall, which shatters the particle into a harmless spray before it reaches the hull.
:::

How can a thin plate do what a wall can't? It certainly can't stop a fragment moving at $10\,\text{km/s}$. But at that speed the impact shocks both the fragment and the plate hard enough to break the fragment into a spray of much smaller pieces, some of them melted or vaporized. Across the gap the spray fans out, as the drawing shows, so the same energy reaches the hull spread over a patch many times the fragment's own size, and no single piece carries enough to punch through. A bumper and a wall together stop far larger fragments than a single wall of the same total mass.

::figure[A spaced bumper shield in three frames. The thin bumper breaks an incoming fragment into a spray, the spray expands across the gap, and the hull wall receives the energy spread over a wide patch instead of at one point.]{src="figures/space-environment-bumper.svg" alt="Three frames of a fragment striking a spaced bumper shield. First, a small fragment approaches a thin bumper plate mounted some distance in front of the hull wall. Second, the bumper shatters it into a spray of much smaller particles that expands as it crosses the gap. Third, the spray strikes the hull wall over a wide patch, spreading the energy so that the wall is not penetrated."}

Because fragments are this destructive, a collision between two large objects turns them into thousands of new projectiles. If there are enough objects in a band of altitude, collisions make new fragments faster than drag removes the old ones, and the population grows by itself even if nobody launches anything more. That runaway is the [[kessler-syndrome]], and avoiding it is why operators are now expected to take satellites out of low orbit promptly at the end of their lives. Flying low helps a great deal. The drag of [the perturbations lesson](lesson:perturbations) brings a dead satellite down from 550 km within a few years, while one left at 1,000 km stays up for centuries.

What are the odds that a given satellite gets hit? For a first estimate I'll treat the debris as a gas of particles moving at random, which is crude but standard, and describe it by a flux $F$, the number of impacts per square meter per year. A satellite presenting a cross-section $A$ for a time $t$ then expects

$$N = F A t$$

impacts. The units check: per square meter per year, times square meters, times years, leaves a pure number.

But $N$ is an average, and we want a probability. Independent random events like these follow a Poisson distribution, in which the chance of exactly $k$ of them is $N^k e^{-N}/k!$. Coming through untouched is $k = 0$, with probability $e^{-N}$, so

$$P(\text{at least one hit}) = 1 - e^{-N}$$

For small $N$, expand the exponential, $e^{-N} = 1 - N + \tfrac12 N^2 - \dots$, and keep the first two terms. Then $1 - e^{-N} \approx N$, and the probability of a hit is very nearly the expected number of hits. At $N = 0.01$, for instance, the exact value is 0.00995.

:::think
A satellite expects $N = 0.5$ hits over its life. Is its chance of being hit 50%? And what does the shortcut $P \approx N$ say for $N = 2$?

---

It's less than that. The exact value is $1 - e^{-0.5} = 0.39$. The expected number counts a life with two hits as two, while "hit at least once" counts it as one, so $N$ always overstates the probability, and more so as multiple hits get likely. At $N = 2$ the shortcut gives 200%, which is impossible, and the real answer is $1 - e^{-2} = 0.86$. So $P \approx N$ holds only while $N$ is well below one, as it nearly always is for a single satellite.
:::

```problem
id: debris-energy
level: 1
params:
  d: {choice: [1, 2, 3, 5, 10]}
  v: {range: [7, 14], step: 1}
derived:
  r: d / 2000
  m: 2700 * 4 / 3 * pi * r ^ 3
  mg: m * 1e6
  E: 0.5 * m * (v * 1000) ^ 2
prompt: |
  A solid aluminum fragment (density $2{,}700\,\text{kg/m}^3$), a sphere ${{d}}\,\text{mm}$ in diameter, strikes a spacecraft at a relative speed of ${{v}}\,\text{km/s}$. What's its kinetic energy in joules?
answer: E
unit: J
tolerance: 0.03
solution: |
  First the mass. The radius is half the diameter, and in meters it's ${{r:e2}}\,\text{m}$, so

  $$m = 2{,}700 \times \tfrac43 \pi r^3 = {{m:e3}}\,\text{kg} \quad ({{mg:4}}\,\text{mg})$$

  Then the energy, with the speed in meters per second:

  $$E = \tfrac12 m v^2 = \tfrac12 \times {{m:e3}} \times ({{v}}\times10^3)^2 = {{E:3}}\,\text{J}$$

  For scale, a rifle bullet carries about 2,000 J.
```

```problem
id: collision-probability
level: 2
params:
  flux: {choice: [1, 2, 5, 10]}
  area: {range: [5, 60], step: 5}
  years: {int: [3, 15]}
derived:
  n: flux * 1e-6 * area * years
  pct: 100 * n
prompt: |
  At a satellite's altitude, the flux of debris larger than 1 cm is about ${{flux}}\times10^{-6}$ impacts per square meter per year. The satellite presents a cross-section of ${{area}}\,\text{m}^2$ and operates for ${{years}}$ years. What's the probability, in percent, that it's struck by one of those objects?
answer: pct
unit: "%"
tolerance: 0.03
solution: |
  The expected number of impacts is the flux times the area times the time:

  $$N = F A t = {{flux}}\times10^{-6} \times {{area}} \times {{years}} = {{n:e2}}$$

  That's far less than one, so the probability of at least one hit, $1 - e^{-N}$, is essentially $N$ itself: ${{pct:3}}\,\%$.

  For one satellite that's small. Multiply it over a constellation of several thousand, though, and some satellite will be hit, which is one reason large constellations fly low, track every object they can, and maneuver out of the way of predicted close approaches.
```

## The hazards by orbit

With all the pieces in hand, we can sort them by where a satellite flies.

| Regime | Dominant hazards | Typical responses |
|:--|:--|:--|
| Low orbit, below the inner belt (under ~1,000 km) | atomic oxygen, debris, drag, 16 hot–cold cycles a day, radiation mainly in the South Atlantic Anomaly | coatings, avoidance maneuvers, short lifetimes, commercial parts with redundancy |
| Medium orbit (GPS and neighbors) | heart of the radiation belts | heavy shielding, hardened parts |
| Geostationary | outer-belt electrons, solar storms, surface charging to kilovolts | hardened parts, grounding and discharge paths, 15-year design life |
| Deep space | solar particle events and cosmic rays with no magnetic shelter, extreme temperatures | storm shelters for crew, hardened parts, long autonomy |

One entry needs explaining. In geostationary orbit, outer-belt electrons and the hot, thin plasma out there charge up a satellite's surfaces, and because some surfaces conduct and some insulate, neighboring patches can end up thousands of volts apart, until the difference lets go as an arc that can damage the surface or put a false signal into the electronics. So every surface gets a conducting path to the structure, and the charge bleeds away before it can build up.

:::think
The satellites of a large low-orbit broadband constellation such as Starlink fly at about 550 km and are built largely from ordinary commercial electronics. GPS satellites fly at 20,200 km and use hardened, heavily shielded electronics. Give two reasons why the low orbit makes commercial parts workable.

---

The first is dose. At 550 km a satellite is beneath the belts and picks up most of its radiation during brief passes through the South Atlantic Anomaly, so the total dose over a five-year life is within reach of well-chosen commercial parts. A GPS satellite lives inside the belts for a decade or more.

The second is replacement. A low-orbit constellation of thousands of satellites is designed on the assumption that satellites will fail. There are spares in orbit, a dead satellite comes down by itself within a few years, and new ones are launched all the time, so the reliability comes from the numbers and no one satellite has to be perfect. A navigation system of 30 satellites can't work that way.
:::

```problem
id: hazards-by-orbit
type: self
level: 2
prompts:
  - |
    You're reviewing two satellite proposals: an Earth-imaging satellite in a 600 km Sun-synchronous orbit with a 7-year life, and a communications satellite in geostationary orbit with a 15-year life. For each one, name the two environmental hazards you'd ask about first, and one design response to each.
  - |
    A startup wants to fly an unmodified, laptop-class commercial computer board on a satellite at 500 km for three years. List the environmental effects most likely to cause trouble, and say what you'd add around the board to make it survivable.
rubric:
  - (For the two proposals) In low orbit, debris and atomic oxygen (plus thermal cycling and anomaly passes), with responses such as coatings, avoidance and a deorbit plan
  - (For the two proposals) In geostationary orbit, accumulated dose and surface charging (plus single-event effects), with responses such as shielding, hardened or margin-rated parts, and grounding
  - (For the commercial board) Single-event protection named explicitly, such as error-correcting memory, a watchdog, latch-up current protection or redundancy
  - (For the commercial board) With no air to cool it, the board's heat must leave by conduction and radiation
solution: |
  For low orbit (500–600 km), I'd ask about debris and atomic oxygen first. What's the collision risk at that altitude, can the satellite maneuver, and how does it come down at the end of its life? (From 600 km, drag alone can take a decade or more.) Exposed polymers and optics need protective coatings. After those come the thermal cycling, about fifteen times a day, and the passes through the South Atlantic Anomaly.

  For geostationary orbit over 15 years, the first questions are about total dose and charging. The parts have to be rated for the accumulated dose with margin and placed behind shielding, and every surface needs a path to bleed off charge, so that differences of kilovolts don't build up and discharge as arcs.

  For a laptop-class commercial board flown in low orbit for three years, the dose is probably tolerable, and single events are the real threat. I'd add error-correcting memory or a checked reload, a watchdog that restarts a hung processor, a current limiter that cycles the power on latch-up, and ideally a second board. The board also needs a conductive path to a radiator, because its fan no longer does anything.
```

:::recap
- Vacuum takes away convection, makes materials outgas onto cold optics and radiators, and lets bare metals weld together. Designs rely on radiative cooling, screened materials and dry lubricants.
- Radiation comes from the trapped belts (which depend strongly on the orbit), solar storms (occasional) and cosmic rays (impossible to shield fully). It harms electronics through accumulated dose and through single-particle events.
- Shielding is counted in g/cm² and gives diminishing returns. Single events are handled instead with error correction, redundancy and latch-up protection.
- In low orbit, atomic oxygen erodes surfaces, and closing speeds of ~10 km/s make even gram-sized fragments of debris lethal. The expected number of impacts is about flux × area × time, and while it's small it's also the probability of a hit.
- The hazards depend strongly on the orbit, which is why electronics that work at 550 km wouldn't survive inside the belts.
:::
