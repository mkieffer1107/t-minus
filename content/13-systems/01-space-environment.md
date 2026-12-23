---
id: space-environment
title: The Space Environment
summary: Vacuum, radiation, atomic oxygen and debris, what each does to hardware over the years of a mission after launch, and what designers do about it.
minutes: 95
prereqs:
  - radiation-space
  - orbit-zoo
  - thermal-circuits
exercises:
  - radiation-space
  - thermal-circuits
  - perturbations
objectives:
  - Say what vacuum does to cooling, to plastics and to bare metal, and find the heat a box can still get rid of once its fan has nothing to blow
  - Tell trapped radiation, solar particle events and galactic cosmic rays apart in a satellite's records, and say where each matters
  - Explain total-dose and single-event effects on electronics, and size the shielding a part needs
  - Work out how much atomic oxygen takes off a surface over a mission
  - Estimate debris impact energy and collision probability, and choose a shield
  - Pick an orbit that keeps every hazard within its limit
practice:
  - wall-around-the-box
  - passed-on-the-bench
  - flips-by-place
  - eaten-by-the-air
  - stop-the-fragment
  - pick-the-altitude
  - hazards-by-orbit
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

```problem
id: passed-on-the-bench
level: 3
params:
  P: {range: [60, 110], step: 5}
  A: {range: [0.12, 0.2], step: 0.02}
  eps: {choice: [0.8, 0.85, 0.9]}
  tb: {int: [39, 46]}
  Tm: {choice: [50, 55, 60]}
  Td: {choice: [15, 20, 25]}
derived:
  Tmk: Tm + 273
  Tdk: Td + 273
  qr: eps * 5.67e-8 * A * (Tmk^4 - Tdk^4)
  left: P - qr
  dT: Tm - Td
  R: dT / left
  share: 100 * qr / P
require: left > 25
prompt: |
  An avionics box gives off ${{P}}\,\text{W}$. In the lab, where the air is at $22\,^\circ\text{C}$, its fan holds the case at ${{tb}}\,^\circ\text{C}$, and it has passed every test. Now it's going to fly in the unpressurized bay of a satellite.

  It'll be bolted down by its base to a deck that's kept at ${{Td}}\,^\circ\text{C}$. The five faces that aren't bolted down come to ${{A}}\,\text{m}^2$ and are painted, with $\varepsilon = {{eps}}$. They look at the walls of the bay, which are black and also at ${{Td}}\,^\circ\text{C}$. The case may not go above ${{Tm}}\,^\circ\text{C}$.

  You're writing the requirement for the joint between the box and the deck. What's the most [thermal resistance](term:thermal-resistance) it may have, in kelvins per watt?
answer: R
unit: K/W
tolerance: 0.03
hints:
  - Which of the lab's numbers still means anything when the air is gone?
  - The heat has two ways out, through the joint and by radiation from the open faces. How much does each take when the case is as hot as it's allowed to be?
  - "The open faces radiate $\\varepsilon\\sigma A(T^4 - T_{\\text{wall}}^4)$, as in [the radiative balance lesson](lesson:radiation-space), and a joint is a resistor, as in [thermal circuits](lesson:thermal-circuits)."
solution: |
  The lab test can't help us. There the fan's air carried off nearly all the heat, and in the bay the fan moves nothing. Two ways out are left, so let the case be as hot as it may be, ${{Tm}}\,^\circ\text{C} = {{Tmk}}\,\text{K}$, and see what each one can take.

  The open faces radiate to walls at ${{Tdk}}\,\text{K}$, and by [the radiative balance](lesson:radiation-space) they get rid of a net

  $$\varepsilon\sigma A\,\big(T^4 - T_{\text{wall}}^4\big) = {{eps}} \times 5.67\times10^{-8} \times {{A}} \times \big({{Tmk}}^4 - {{Tdk}}^4\big) \approx {{qr:3}}\,\text{W}$$

  That's about ${{share:2}}\%$ of the ${{P}}\,\text{W}$. The other ${{left:3}}\,\text{W}$ has to go through the joint, driven by a difference of ${{Tm}} - {{Td}} = {{dT}}\,\text{K}$. The joint is a resistor in [a thermal circuit](lesson:thermal-circuits), so

  $$R = \frac{ {{dT}} }{ {{left:3}} } \approx {{R:3}}\,\text{K/W}$$

  A dry joint between two metal plates conducts badly in vacuum, because there's no air to fill the gaps between the high spots. So this number usually means a soft, conducting filler under the box and plenty of bolts.
```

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

```problem
id: wall-around-the-box
level: 1
params:
  rated: {choice: [20, 30, 50, 100, 300]}
  Y: {int: [8, 15]}
  s: {range: [0.7, 1.4], step: 0.1}
  side: {range: [20, 34], step: 2}
derived:
  d1: sig(300 * s, 2)
  d2: sig(60 * s, 2)
  d3: sig(15 * s, 2)
  d4: sig(5 * s, 2)
  d5: sig(2 * s, 2)
  d6: sig(1.2 * s, 2)
  d8: sig(0.7 * s, 2)
  half: rated / 2
  allow: half / Y
  t: if(d3 <= allow, 3, if(d4 <= allow, 4, if(d5 <= allow, 5, if(d6 <= allow, 6, 8))))
  got: if(t == 3, d3, if(t == 4, d4, if(t == 5, d5, if(t == 6, d6, d8))))
  add: t - 1
  addcm: add / 10
  area: 6 * side^2
  grams: area * addcm * 2.7
  mass: grams / 1000
  tie: min(abs(allow / d2 - 1), abs(allow / d3 - 1), abs(allow / d4 - 1), abs(allow / d5 - 1), abs(allow / d6 - 1), abs(allow / d8 - 1))
require: [d8 < allow, d2 > allow, tie > 0.07]
prompt: |
  This one is half done, and you finish it.

  A control unit is going to geostationary orbit for ${{Y}}$ years. Its parts are rated for ${{rated}}\,\text{krad}$, and the project wants a margin of 2 on dose. The radiation analysis for this satellite says how much a part would collect in a year behind aluminum of different thicknesses:

  | Aluminum (mm) | Dose (krad/yr) |
  |:--:|:--:|
  | 1 | {{d1}} |
  | 2 | {{d2}} |
  | 3 | {{d3}} |
  | 4 | {{d4}} |
  | 5 | {{d5}} |
  | 6 | {{d6}} |
  | 8 | {{d8}} |

  The satellite's own panels already give 1 mm of aluminum on every side.

  **First,** with a margin of 2 the parts may collect no more than ${{rated}}/2 = {{half}}\,\text{krad}$ in the whole mission.

  **Second,** that's ${{half}}/{{Y}} \approx {{allow}}\,\text{krad}$ a year.

  **Third,** choose the thinnest aluminum in the table that will do, and find how many kilograms have to be added around the unit. It's a cube ${{side}}\,\text{cm}$ on a side, aluminum is $2.7\,\text{g/cm}^3$, and you can ignore the corners.
answer: mass
unit: kg
hints:
  - The table counts all the metal between the part and space. Some of it is there already.
solution: |
  Go down the table until the dose is below ${{allow}}\,\text{krad}$ a year. The first thickness that does it is ${{t}}\,\text{mm}$, where the table says ${{got}}$. One of those millimeters is there already in the satellite's panels, so ${{add}}\,\text{mm}$ has to be added, which is ${{addcm}}\,\text{cm}$.

  The cube's six faces come to $6 \times {{side}}^2 = {{area}}\,\text{cm}^2$, so the added metal is

  $$ {{area}} \times {{addcm}} \times 2.7 = {{grams}}\,\text{g} = {{mass:4}}\,\text{kg}$$

  Look down the table once more. The second millimeter cuts the dose by five, and the last two together don't even halve it.
```

```problem
id: flips-by-place
level: 2
params:
  p: {range: [8, 14], step: 1}
  b: {range: [1.5, 5], step: 0.25}
  a: {range: [3, 9], step: 0.5}
  st: {range: [30, 80], step: 5}
  k: {choice: [2, 4, 8]}
derived:
  q: 100 - p
  n1: round(28 * (b * p / 100 + a))
  n2: round(28 * b * q / 100)
  n3: round(2 * (b + a) + st)
  days: 28 * q / 100
  per: n2 / days
  ans: k * per
  naive: (n1 + n2 + n3) / 30
prompt: |
  A satellite 550 km up, in an orbit that goes over the poles, has logged every bit flipped in its memory for 30 days. The operators sorted the flips by where and when they happened.

  | | Share of the time | Flips |
  |:--|:--:|:--:|
  | Over the South Atlantic, 28 quiet days | ${{p}}\%$ | {{n1}} |
  | Everywhere else, the same 28 days | ${{q}}\%$ | {{n2}} |
  | The whole orbit, 2 days of a solar storm | | {{n3}} |

  The company's next satellite will fly at the same height but over the equator, where it stays well clear of the South Atlantic Anomaly. It uses the same memory chips behind the same shielding, and ${{k}}$ times as many of them. How many flips a day should its software expect? (Take the drizzle of cosmic rays to be the same in both orbits.)
answer: ans
unit: flips/day
tolerance: 0.03
hints:
  - The three rows are three different sources of particles. Which of them will the new satellite meet?
  - Storm protons get in along the field lines, near the poles.
solution: |
  Go through the rows and ask what made the flips. Over the South Atlantic it's mostly the protons of the inner belt, and the new orbit doesn't meet them. In the storm it's protons from the Sun, which come in along the field lines over the poles. The Earth's field keeps nearly all of them away from an orbit low over the equator. That leaves the middle row, which is the cosmic rays.

  Those ${{n2}}$ flips were collected in ${{q}}\%$ of 28 days, which is ${{days:4}}$ days:

  $$\frac{ {{n2}} }{ {{days:4}} } \approx {{per:3}}\ \text{flips per day}$$

  With ${{k}}$ times as many chips, that's about ${{ans:3}}$ a day.

  Averaging the whole log would have given ${{naive:3}}$ a day before we'd counted any extra chips. More aluminum wouldn't do much about the ones that are left, because cosmic rays go through it. This is what the error-correcting code is for.
```

## Atomic oxygen

Low orbit isn't a perfect vacuum. Between about 200 and 700 km a thin trace of atmosphere remains, and most of it is single oxygen atoms, split from $\text{O}_2$ by the Sun's ultraviolet light. The atoms drift slowly compared with a spacecraft, which runs into them at orbital speed, about $7.7\,\text{km/s}$.

How hard does each one hit? In the spacecraft's frame the atom comes in at 7.7 km/s, and its mass is 16 atomic mass units,

$$m = 16 \times 1.66\times10^{-27}\,\text{kg} = 2.66\times10^{-26}\,\text{kg}$$

so its [[kinetic-energy|kinetic energy]] is

$$E = \tfrac12 m v^2 = \tfrac12 \times 2.66\times10^{-26} \times 7{,}700^2 = 7.9\times10^{-19}\,\text{J}$$

which, at $1.6\times10^{-19}$ joules to the electronvolt, is about 5 eV. That's comparable to the energy of a chemical bond, and the atom is highly reactive to begin with, so it does chemistry wherever it lands. This [[atomic-oxygen]] steadily eats away plastics, blackens silver and strips paint. Exposed polymer films are given thin glass-like coatings, which are oxides already and leave the oxygen nothing to attack.

How fast does it eat? Say there are $n$ atoms in every cubic meter of that thin air, the spacecraft runs through them at a speed $v$, and each atom that strikes takes a small volume $y$ of the surface away with it. ($y$ is measured, by weighing samples before and after a flight.)

:::think
Picture one square meter of the spacecraft's front face, plowing through that air for a time $t$. How much thickness does it lose?

```formula
lhs: x
answer: n * v * y * t
vars: [n, v, y, t]
catch:
  - answer: n * v * t
    say: That's how many atoms strike each square meter. What does each of them take away?
  - answer: n * v * y
    say: That's what goes in one second.
  - answer: n * y * t
    say: Check the units. How many atoms does the face run into in a second?
```

---

In one second the square meter sweeps out a column as long as the distance it travels, $v$ meters, and every atom in that column hits it. The column holds $nv$ atoms, so that's how many strike each square meter in a second, and in a time $t$ it's $nvt$.

Each one carries off a volume $y$, so the square meter loses $nvty$ cubic meters in all. A volume taken off a square meter is a thickness:

$$x = n\,v\,y\,t$$
:::

One of this lesson's practice problems uses it on Kapton, the amber plastic film that gives many spacecraft their gold look.

```problem
id: eaten-by-the-air
level: 3
params:
  beta: {range: [80, 150], step: 10}
  g: {range: [2, 9], step: 1}
  Yo: {int: [2, 4]}
  Ym: {int: [2, 5]}
derived:
  dv: g * Yo
  phi: 2 * beta * dv / (7670 * 2.66e-26)
  um: phi * 3.0e-30 * 1e6
  peryr: um / Yo
  gone: 2 * peryr * Ym
  need: gone + 25
  raw: need - 125
  short: max(raw, 0)
require: abs(raw) > 8
prompt: |
  You're choosing the film for the front of a satellite that will hold its height in low orbit with a small thruster. How dense the air will be up there depends on the Sun, and nobody can tell you. But an older satellite has been flying at the same height, and its operators know exactly how much $\Delta v$ they've spent on holding it up.

  Take the air at that height to be all atomic oxygen.
steps:
  - ask: |
      The older satellite has a ballistic coefficient $\beta$. It flies at a speed $v$, and holding it up against the drag has cost $\Delta v$ so far. An oxygen atom has a mass $m_O$. How many atoms have struck each square meter of its front face?
    lhs: \Phi
    answer: 2 * beta * dv / (v * mO)
    vars: {beta: [50, 200], dv: [5, 60], v: [7000, 8000], mO: [2.0, 3.0]}
    symbols: {beta: \beta, dv: \Delta v, mO: m_O}
    catch:
      - {answer: beta * dv / (v * mO), say: "Look at the drag formula again. There's a half in the dynamic pressure."}
      - {answer: 2 * beta * dv / v, say: "That's a mass, in kilograms per square meter. How many atoms is it?"}
      - {answer: 2 * beta * dv / mO, say: "Check the units. There's a speed left over."}
    hints:
      - "Drag slows a satellite at $\\rho v^2/2\\beta$. That's from [the perturbations lesson](lesson:perturbations). Over the whole time it has to add up to the $\\Delta v$."
      - The density is $\rho = n\,m_O$, and the number of atoms you want is $nvt$. You don't need $n$ or $t$ separately.
    solution: |
      The thruster has had to give back what drag took. [Drag](lesson:perturbations) decelerates the satellite at $\rho v^2/2\beta$, so over a time $t$

      $$\Delta v = \frac{\rho v^2}{2\beta}\,t$$

      The atoms that strike each square meter in that time are $\Phi = nvt$, and $\rho = n\,m_O$. So $\rho v t$ is $m_O\Phi$, and there's a $\rho v t$ sitting in the drag:

      $$\Delta v = \frac{v}{2\beta}\,m_O\,\Phi \qquad\Longrightarrow\qquad \Phi = \frac{2\beta\,\Delta v}{v\,m_O}$$

      The density has gone, and so has the time.
  - ask: |
      The older satellite has $\beta = {{beta}}\,\text{kg/m}^2$ and flies at $7{,}670\,\text{m/s}$. In ${{Yo}}$ years it has spent ${{dv}}\,\text{m/s}$ on holding its height. An oxygen atom is $2.66\times10^{-26}\,\text{kg}$ and takes $3.0\times10^{-24}\,\text{cm}^3$ off Kapton. How many micrometers of bare Kapton would have gone from its front face?
    answer: um
    unit: µm
    tolerance: 0.03
    hints:
      - In cubic meters, each atom takes $3.0\times10^{-30}$. Then everything is in meters and kilograms.
    solution: |
      $$\Phi = \frac{2 \times {{beta}} \times {{dv}} }{7{,}670 \times 2.66\times10^{-26} } \approx {{phi:e2}}\,\text{atoms/m}^2$$

      Each takes $3.0\times10^{-24}\,\text{cm}^3 = 3.0\times10^{-30}\,\text{m}^3$, and a volume per square meter is a thickness:

      $$ {{phi:e2}} \times 3.0\times10^{-30} \approx {{um:3}}\times10^{-6}\,\text{m} = {{um:3}}\,\mu\text{m}$$
  - ask: |
      The new satellite will work at that height for ${{Ym}}$ years, and the Sun may be so much more active that the air is twice as dense as it was. At least $25\,\mu\text{m}$ of film must be left at the end. The thickest film you can buy is $125\,\mu\text{m}$. How many micrometers too thin is that, if it flies bare? Answer 0 if it will do.
    answer: short
    unit: µm
    abs: 4
    hints:
      - How much goes in a year, and how much would go in this mission?
    solution: |
      The older satellite's film would have lost ${{um:3}}/{{Yo}} \approx {{peryr:3}}\,\mu\text{m}$ a year. Twice that for ${{Ym}}$ years is ${{gone:3}}\,\mu\text{m}$, and with $25$ to be left over, the film has to start at ${{need:3}}\,\mu\text{m}$. Compare that with $125$, and it's too thin by ${{short:3}}\,\mu\text{m}$ (zero means that it will do).

      If it's too thin, the usual way out is a glassy coating a small fraction of a micrometer thick, which weighs next to nothing. I'd want that coating anyway, and I'd ask how it takes being folded and scratched, because oxygen gets in at every crack.
```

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

But $N$ is an average, and we want a probability. So cut the whole time into a great many short stretches, $m$ of them, each so short that two hits in one stretch can be forgotten. The debris has no memory, so every stretch carries the same small chance of a hit, $N/m$, whatever happened in the others.

:::think
What's the probability that the satellite is hit at least once in all that time? Let $m$ grow as large as you like, so that it drops out.

```formula
lhs: P
answer: 1 - exp(-N)
vars: [N]
catch:
  - answer: exp(-N)
    say: That's the chance of coming through untouched.
  - answer: N * exp(-N)
    say: That's the chance of exactly one hit. Two or three count as well.
  - answer: N
    say: That's the average number of hits. Try it for a satellite that expects three.
  - answer: 1 - exp(N)
    say: This comes out negative. Is the chance of getting through a stretch more than one, or less?
```

---

It's easier to ask for the opposite, that nothing hits it at all. The chance of getting through one stretch is $1 - N/m$, and the stretches are independent, so for all $m$ of them it's $(1 - N/m)^m$. As $m$ grows, that goes to $e^{-N}$. Every other outcome has at least one hit in it, so

$$P(\text{at least one hit}) = 1 - e^{-N}$$

The $e^{-N}$ is the first term of the Poisson distribution, in which the chance of exactly $k$ hits is $N^k e^{-N}/k!$.
:::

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
  flux: {choice: [10, 20, 30, 50]}
  area: {range: [5, 60], step: 5}
  years: {int: [3, 15]}
derived:
  n: flux * 1e-6 * area * years
  exact: 100 * (1 - exp(-n))
prompt: |
  At a satellite's altitude, the flux of debris larger than 1 cm is about ${{flux}}\times10^{-6}$ impacts per square meter per year. The satellite presents a cross-section of ${{area}}\,\text{m}^2$ and operates for ${{years}}$ years. What's the probability, in percent, that it's struck by one of those objects?
answer: exact
unit: "%"
tolerance: 0.03
solution: |
  The expected number of impacts is the flux times the area times the time:

  $$N = F A t = {{flux}}\times10^{-6} \times {{area}} \times {{years}} = {{n:e2}}$$

  That's far less than one, so the probability of at least one hit, $1 - e^{-N}$, is very nearly $N$ itself: ${{exact:3}}\,\%$.

  For one satellite that's small. Multiply it over a constellation of several thousand, though, and some satellite will be hit, which is one reason large constellations fly low, track every object they can, and maneuver out of the way of predicted close approaches.
```

```problem
id: stop-the-fragment
level: 3
params:
  F: {choice: [3, 4, 5, 6]}
  A: {range: [1.5, 5], step: 0.5}
  Y: {int: [5, 12]}
  Np: {choice: [1, 2, 3]}
  tw: {range: [3, 8], step: 0.5}
  mb: {range: [3, 6], step: 0.5}
derived:
  N: Np / 100
  Fr: F / 1000
  tot: Fr * A * Y
  d: (tot / N)^(1/3)
  thick: 4.5 * d
  extra: thick - tw
  ma: 2.7 * extra * A
  sheet: d / 4
  mbump: (2.7 * sheet + mb) * A
  save: ma - mbump
  win: abs(save)
require: [d > 1.1, d < 4, extra > 0.6, tw > 1.1 * d, win > 1.2]
prompt: |
  A propellant tank sits on the outside of a satellite with nothing in front of it. You have to say what will protect it.

  The debris model for this orbit says that between 1 mm and 1 cm there are far more small fragments than big ones. The flux of fragments wider than $d$ is

  $$F = F_1\left(\frac{d_1}{d}\right)^3$$

  where $d_1 = 1\,\text{mm}$ and $F_1$ is the flux of everything wider than that.
steps:
  - ask: |
      The tank shows an area $A$ for a time $t$, and the project will accept $N$ holes, on average, in that time ($N$ is much less than one). Up to what diameter $d$ must the shield stop everything?
    lhs: d
    answer: d1 * (F1 * A * t / N)^(1/3)
    vars: {d1: [0.5, 2], F1: [0.002, 0.02], A: [1, 6], t: [4, 15], N: [0.005, 0.05]}
    symbols: {d1: d_1, F1: F_1}
    catch:
      - {answer: d1 * (N / (F1 * A * t))^(1/3), say: "Try it with a bigger tank. This says that it could make do with a weaker shield."}
      - {answer: d1 * F1 * A * t / N, say: "The flux falls as the cube of the size. Has that been undone?"}
    hints:
      - What makes a hole is a fragment wider than $d$. How many of those does the tank expect?
    solution: |
      Only the fragments wider than $d$ get through, and the tank expects $F A t$ of them. Set that equal to what the project accepts:

      $$F_1\left(\frac{d_1}{d}\right)^3 A\,t = N \qquad\Longrightarrow\qquad d = d_1\left(\frac{F_1 A\,t}{N}\right)^{1/3}$$
  - ask: |
      The tank shows ${{A}}\,\text{m}^2$ for ${{Y}}$ years, $F_1$ is ${{F}}\times10^{-3}$ per square meter per year, and the project accepts $N = {{N}}$. What's $d$, in millimeters?
    answer: d
    unit: mm
    solution: |
      $$d = 1\,\text{mm} \times \left(\frac{ {{F}}\times10^{-3} \times {{A}} \times {{Y}} }{ {{N}} }\right)^{1/3} \approx {{d:3}}\,\text{mm}$$

      It's inside the range the model is good for. Notice the cube root. To accept a tenth of the risk we'd only have to stop fragments about twice as wide.
  - ask: |
      A plain aluminum wall stops a fragment at these speeds if it's 4.5 times as thick as the fragment is wide. The tank's wall is ${{tw}}\,\text{mm}$ thick. You can make it thicker over the whole ${{A}}\,\text{m}^2$. Or you can leave it as it is and put a bumper in front, a sheet a quarter as thick as the fragment is wide. Then the wall behind only has to be as thick as the fragment is wide, but the brackets that hold the bumper add ${{mb}}\,\text{kg}$ to every square meter.

      How many kilograms does the bumper save? Make it negative if the thicker wall is lighter. (A millimeter of aluminum is $2.7\,\text{kg/m}^2$.)
    answer: save
    unit: kg
    abs: 0.6
    hints:
      - Count only what has to be added to the tank, in each case.
    solution: |
      A plain wall has to be $4.5 \times {{d:3}} \approx {{thick:3}}\,\text{mm}$ thick, and ${{tw}}\,\text{mm}$ is there already. So ${{extra:3}}\,\text{mm}$ has to be added over ${{A}}\,\text{m}^2$, which is about ${{ma:3}}\,\text{kg}$.

      The bumper is a sheet of ${{d:3}}/4 \approx {{sheet:3}}\,\text{mm}$, and the wall of ${{tw}}\,\text{mm}$ is thick enough behind it. With its brackets it comes to $(2.7 \times {{sheet:3}} + {{mb}}) \times {{A}} \approx {{mbump:3}}\,\text{kg}$.

      So the bumper saves about ${{save:3}}\,\text{kg}$. If that's negative, I'd thicken the wall. The sheet itself weighs very little, and nearly everything it costs is brackets. It wins where the wall would have to grow a lot.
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
    A startup wants to fly an unmodified, laptop-class commercial computer board on a satellite at 500 km for three years. Its engineer writes to you: "The board was tested to 20 krad and we'll collect about 3, so the environment is taken care of." Write the reply. Say what the test does and doesn't cover, which effects are most likely to cause trouble, and what you'd add around the board to make it survive.
rubric:
  - (For the two proposals) In low orbit, debris and atomic oxygen (plus thermal cycling and anomaly passes), with responses such as coatings, avoidance and a deorbit plan
  - (For the two proposals) In geostationary orbit, accumulated dose and surface charging (plus single-event effects), with responses such as shielding, hardened or margin-rated parts, and grounding
  - (For the commercial board) Single-event protection named explicitly, such as error-correcting memory, a watchdog, latch-up current protection or redundancy
  - (For the commercial board) With no air to cool it, the board's heat must leave by conduction and radiation
solution: |
  For low orbit (500–600 km), I'd ask about debris and atomic oxygen first. What's the collision risk at that altitude, can the satellite maneuver, and how does it come down at the end of its life? (From 600 km, drag alone can take a decade or more.) Exposed polymers and optics need protective coatings. After those come the thermal cycling, about fifteen times a day, and the passes through the South Atlantic Anomaly.

  For geostationary orbit over 15 years, the first questions are about total dose and charging. The parts have to be rated for the accumulated dose with margin and placed behind shielding, and every surface needs a path to bleed off charge, so that differences of kilovolts don't build up and discharge as arcs.

  For a laptop-class commercial board flown in low orbit for three years, the dose is probably tolerable. A part good to 20 krad that collects 3 has a margin of more than six. But that test says nothing about single events, which can happen on the first day and are the real threat. I'd add error-correcting memory or a checked reload, a watchdog that restarts a hung processor, a current limiter that cycles the power on latch-up, and ideally a second board. The board also needs a conductive path to a radiator, because its fan no longer does anything.
```

```problem
id: pick-the-altitude
level: 3
params:
  a: {choice: [1, 2, 3]}
  s: {range: [0.6, 1.4], step: 0.1}
  u: {range: [0.7, 1.4], step: 0.1}
  A: {range: [8, 24], step: 2}
  Y: {int: [3, 8]}
  rated: {choice: [30, 50, 100]}
  pm: {choice: [0.6, 0.8, 1, 1.5]}
  film: {choice: [10, 15, 25]}
  c: {choice: [0, 0, 0, 0, 0, 1]}
  c2: {choice: [0, 0, 0, 0, 0, 0, 0, 1]}
derived:
  n4: sig(110 * a, 2)
  n5: sig(20 * a, 2)
  n6: sig(4 * a, 2)
  n8: sig(0.4 * a, 2)
  n10: sig(0.05 * a, 2)
  n12: sig(0.02 * a, 2)
  k4: sig(0.3 * s, 2)
  k5: sig(0.6 * s, 2)
  k6: sig(1.2 * s, 2)
  k8: sig(3 * s, 2)
  k10: sig(8 * s, 2)
  k12: sig(15 * s, 2)
  f4: sig(10 * u, 2)
  f5: sig(25 * u, 2)
  f6: sig(50 * u, 2)
  f8: sig(200 * u, 2)
  f10: sig(80 * u, 2)
  f12: sig(35 * u, 2)
  nmax: film / (0.7196 * Y)
  kmax: rated / (2 * Y)
  fmax: pm / 100 / (A * Y) * 1e6
  o4: if(n4 < nmax && k4 < kmax && f4 < fmax, 1, 0)
  o5: if(n5 < nmax && k5 < kmax && f5 < fmax, 1, 0)
  o6: if(n6 < nmax && k6 < kmax && f6 < fmax, 1, 0)
  o8: if(n8 < nmax && k8 < kmax && f8 < fmax, 1, 0)
  o10: if(n10 < nmax && k10 < kmax && f10 < fmax, 1, 0)
  o12: if(n12 < nmax && k12 < kmax && f12 < fmax, 1, 0)
  z: if(o12 == 1, 1200, if(o10 == 1, 1000, if(o8 == 1, 800, if(o6 == 1, 600, if(o5 == 1, 500, if(o4 == 1, 400, 0))))))
  zk: if(k12 < kmax, 1200, if(k10 < kmax, 1000, if(k8 < kmax, 800, if(k6 < kmax, 600, if(k5 < kmax, 500, 400)))))
  tn: min(abs(n4 / nmax - 1), abs(n5 / nmax - 1), abs(n6 / nmax - 1))
  tk: min(abs(k4 / kmax - 1), abs(k5 / kmax - 1), abs(k6 / kmax - 1), abs(k8 / kmax - 1), abs(k10 / kmax - 1), abs(k12 / kmax - 1))
  tf: min(abs(f4 / fmax - 1), abs(f5 / fmax - 1), abs(f6 / fmax - 1), abs(f8 / fmax - 1), abs(f10 / fmax - 1), abs(f12 / fmax - 1))
require: [tn > 0.05, tk > 0.05, tf > 0.05, z != zk || c == 1, z > 0 || c2 == 1]
prompt: |
  A small company wants to photograph as much ground as it can in every picture, so it wants its satellite as high as possible. The rocket can reach any of six circular orbits. You've been handed estimates for each.

  | Altitude (km) | Oxygen ($10^{12}$/m³) | Dose (krad/yr) | Debris ($10^{-6}$/m²/yr) |
  |:--:|:--:|:--:|:--:|
  | 400 | {{n4}} | {{k4}} | {{f4}} |
  | 500 | {{n5}} | {{k5}} | {{f5}} |
  | 600 | {{n6}} | {{k6}} | {{f6}} |
  | 800 | {{n8}} | {{k8}} | {{f8}} |
  | 1,000 | {{n10}} | {{k10}} | {{f10}} |
  | 1,200 | {{n12}} | {{k12}} | {{f12}} |

  The dose is behind the satellite's own walls, and the debris is everything over 1 cm. The satellite flies at about $7.6\,\text{km/s}$ and has to work for ${{Y}}$ years ($3.156\times10^{7}\,\text{s}$ each).

  - Its electronics are rated for ${{rated}}\,\text{krad}$, and the insurer wants a margin of 2.
  - Its bare Kapton blankets can lose ${{film}}\,\mu\text{m}$ from the face that looks forward, at $3.0\times10^{-24}\,\text{cm}^3$ an atom.
  - It shows ${{A}}\,\text{m}^2$ to the debris, and the chance of being hit by a piece over 1 cm must stay under ${{pm}}\%$.

  Which altitude would you tell them to take, in kilometers? Answer 0 if none of the six will do.
answer: z
unit: km
abs: 5
hints:
  - Turn each of the three limits into the largest number you could accept in its column.
  - Then start from the bottom of the table and work up.
solution: |
  Each limit belongs to one column, so turn each into the largest value that column may have.

  For the dose, ${{rated}}\,\text{krad}$ with a margin of 2, spread over ${{Y}}$ years, allows ${{kmax:3}}\,\text{krad}$ a year.

  For the oxygen, the film loses $x = nvyt$. With $y = 3.0\times10^{-30}\,\text{m}^3$ and ${{film}}\,\mu\text{m}$ to lose,

  $$n = \frac{x}{v\,y\,t} = \frac{ {{film}}\times10^{-6} }{7{,}600 \times 3.0\times10^{-30} \times {{Y}} \times 3.156\times10^{7} } \approx {{nmax:3}}\times10^{12}\,\text{m}^{-3}$$

  For the debris, the chance is so small that it's very nearly $N = FAt$, so ${{pm}}\%$ allows a flux of ${{pm}}\times10^{-2}/({{A}} \times {{Y}}) \approx {{fmax:3}}\times10^{-6}$ per square meter per year.

  Now start at the highest orbit and come down until all three numbers in a row are under their limits. The answer is ${{z}}$ (and 0 means that no row passes).

  The oxygen sets a floor, the dose sets a ceiling, and the debris is worst in between, near 800 km, so an orbit can fail where the ones above and below it pass.
```

:::recap
- Vacuum takes away convection, makes materials outgas onto cold optics and radiators, and lets bare metals weld together. Designs rely on radiative cooling, screened materials and dry lubricants.
- Radiation comes from the trapped belts (which depend strongly on the orbit), solar storms (occasional) and cosmic rays (impossible to shield fully). It harms electronics through accumulated dose and through single-particle events.
- Shielding is counted in g/cm² and gives diminishing returns. Single events are handled instead with error correction, redundancy and latch-up protection.
- In low orbit, atomic oxygen erodes surfaces, and closing speeds of ~10 km/s make even gram-sized fragments of debris lethal. The expected number of impacts is about flux × area × time, and while it's small it's also the probability of a hit.
- The hazards depend strongly on the orbit, which is why electronics that work at 550 km wouldn't survive inside the belts.
:::
