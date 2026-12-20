# Spacecraft, space stations and robotic missions — consistency report

Slice: spacecraft, space stations, robotic missions (ISS, Hubble, JWST, Voyager, Mars landers, deep-space probes, MCO, Molniya, Juno, Parker, Dawn and the rest). The repository was read only; I changed nothing in it.
Status: COMPLETE. Every quote below was re-checked against the working tree on 19 Dec 2026. The files were being edited while I worked, and two things I had found were fixed in the meantime, so they are not listed: the ISS density ratio in `04-flight/01-atmosphere.md` went from "100,000" to "200,000", and the ISS eccentricity in `glossary-orbits-1.yaml` went from "≈ 0.001" to "≈ 0.0005".

## Disagreements

### 1. Time in eclipse per orbit at 400 km / on the ISS: "about a third, 35 min" against "39%, 36 min"
Severity: lessons read in sequence contradict each other (thermal comes before systems). Not graded.

Places:
- `content/06-thermal/03-radiation-space.md` (near line 319): "spends about a third of each 92-minute orbit in the Earth's shadow, around 35 minutes for the ISS". **Wrong.**
- `content/13-systems/02-space-power.md` (near line 149): "The satellite is in the dark for 39% of every orbit, $0.390 \times 92.4 = 36$ minutes"
- `content/13-systems/02-space-power.md`, recap (near line 421): "the eclipse fraction is $\arcsin(R/r)/\pi$, about 36 minutes of every 92 at 400 km"
- `content/13-systems/02-space-power.md`, notes (near line 29): "Eclipse up to ~36 min of a 92 min LEO"
- `content/13-systems/03-orbital-data-centers.md` (near line 168): "a satellite 400 km up spends 36 minutes of every 92 in the Earth's shadow"
- `content/13-systems/glossary-systems.yaml`, eclipse-fraction (near line 123): "it is arcsin(R/r)/π, about 0.39 at 400 km altitude."

Which is right: 39% and 36 min, as the systems lessons say.
- arcsin(6,371/6,771) = arcsin 0.9409 = 70.2°. 70.2/180 = 0.390, and 0.390 × 92.4 min = 36.0 min.
- With 6,378/6,778 km and 92.6 min the angle is still 70.2° and the time 36.1 min.
- "About a third" would be 33%, or 31 minutes. The sentence's own 35 minutes is already 38% of 92, so it also disagrees with itself.
- On the real ISS the eclipse runs from about 36 min at beta angle 0 down to none at high beta, so "up to" is the honest wording.

Confidence: high.

Replacement (`06-thermal/03-radiation-space.md`, near line 319):
"In low orbit a satellite can spend up to two fifths of each 92-minute orbit in the Earth's shadow, about 36 minutes for the ISS."

### 2. What the Earth's rotation saves an ISS launch from Florida: 0.29 km/s against 283 m/s
Severity: low. A derived figure is quoted differently in two parts. The gap is 2%, and the 9.4 km/s total is unaffected.

Places:
- `content/03-propulsion/04-delta-v-budgets.md`, table (near line 299): "| Earth rotation | 0 to −0.46 | −0.29 |"
- same file (near line 302): "Why does it get only 0.29 km/s from the rotation when Florida has 0.41 to offer?"
- same file, notes (near line 26): "7.67 + 1.6 + 0.15 + 0.25 - 0.29"
- `content/03-propulsion/figures/delta-v-budgets-map.svg`: the label "Earth's rotation −0.29", and in the title "less 0.29 from the Earth's rotation"
- `content/10-orbits/08-launch-windows.md` (near line 150): "the Earth's rotation saves it $7.669 - 7.386 = 0.283\,\text{km/s}$, or $283\,\text{m/s}$"
- same file, recap (near line 359): "A launch to the ISS saves about 283 m/s and aims about 2° further north"
- `content/04-flight/07-lab-ascent-sim.md` (near line 144): "an orbit like the Space Station's, which gets about 0.3 km/s from the rotation". This fits either figure.

Which is right: 0.283 km/s, so −0.28.
- `08-launch-windows` subtracts the pad's velocity as a vector: v_E = 5.416, v_N = 5.430, v_E − 0.409 = 5.007, |v_rel| = 7.386, and 7.669 − 7.386 = 0.283.
- The 0.29 is the first-order projection that the Δv-budget lesson's own reasoning describes ("only part of the pad's eastward speed lies along that direction"): 0.409 × sin 44.9° = 0.289.
- The second-order term, −(0.409 cos 44.9°)²/(2 × 7.669) = −0.0055, takes it to 0.283.
- The total stays 7.67 + 1.60 + 0.15 + 0.25 − 0.28 = 9.39 ≈ 9.4.

Confidence: high (arithmetic).

Replacement (`04-delta-v-budgets.md` and its figure):
- table: "| Earth rotation | 0 to −0.46 | −0.28 |"
- text: "Why does it get only 0.28 km/s from the rotation when Florida has 0.41 to offer?"
- notes: "7.67 + 1.6 + 0.15 + 0.25 - 0.28"
- figure label: "Earth's rotation −0.28"; figure title: "less 0.28 from the Earth's rotation"

If 0.29 is kept instead, add this to `08-launch-windows.md` after "well short of the full 409.":
"The [Δv-budget lesson](lesson:delta-v-budgets) took just the part of the pad's speed along the heading, $409\sin 44.9° = 289\,\text{m/s}$, and called it 0.29 km/s; subtracting the vectors properly takes off another 6 m/s."

### 3. Molniya perigee height: "about 500 km" against "600 km" (nit)
Places:
- `content/10-orbits/01-two-body-problem.md` (near line 380): "passes perigee about 6,900 km from the Earth's center at 10.0 km/s". That is about 520 km up.
- `content/10-orbits/02-conic-orbits.md` (near line 32): "from about 500 km above the southern hemisphere to 40,000 km above Russia"
- `content/10-orbits/05-keplers-equation.md` (near line 29): "perigee about 500 km up over the southern hemisphere, and apogee near 40,000 km"
- `content/10-orbits/11-orbit-zoo.md`, table (near line 46): "| [Molniya](term:molniya-orbit) | 600 → 39,800 km | 11 h 58 min |"
- `content/10-orbits/11-orbit-zoo.md`, figure alt (near line 70), and the title of `content/10-orbits/figures/orbit-zoo-to-scale.svg`: "dips to 600 kilometers above the Earth at perigee". The SVG label reads "Molniya: 600 to 39,800 km,".

Which is right: neither height is wrong in itself, but four Orbits lessons give two values.
- Real Molniya orbits have a typical perigee of 500–1,000 km, apogee ≈ 39,700–40,000 km, a ≈ 26,560 km, e ≈ 0.74 and a period of 718 min.
- Three of the four lessons imply ≈ 500 km. The Kepler's-equation lesson's r_a/r_p = 6.7 also fits 500 better: 46,278/6,878 = 6.73, against 46,178/6,978 = 6.62 with 600.
- Changing the orbit zoo to "500 → 39,900 km" keeps a = 26,578 km and the 11 h 58 min period exactly as they are.

Confidence: medium that the two should match; low that either is wrong.

Replacement:
- orbit-zoo table: "| [Molniya](term:molniya-orbit) | 500 → 39,900 km | 11 h 58 min |"
- alt text and SVG title: "dips to 500 kilometers above the Earth at perigee"
- SVG label: "Molniya: 500 to 39,900 km,"
- The drawn perigee would move by 100 km, about 1.5% of an Earth radius. Check the drawing at that scale before editing it.

## Notation

- **Launch azimuth has two symbols in the same ISS-from-the-Cape calculation.**
  - `content/04-flight/09-reference-frames.md` uses $A_z$: "$\hat{\mathbf v} = \sin A_z\,\hat{\mathbf e} + \cos A_z\,\hat{\mathbf n}$" (near line 343) and "The Space Station's orbit has $i = 51.6^\circ$, and the Cape is at $\phi = 28.56^\circ$" (near line 365).
  - `content/10-orbits/08-launch-windows.md` uses $\beta$: "The [[launch-azimuth]] $\beta$ is the compass heading" (near line 34). So does the launch-azimuth entry in `content/10-orbits/glossary-orbits-2.yaml`: "needs $\sin\beta = \cos i/\cos\varphi$".
  - In the Orbits part $\beta$ is also the ballistic coefficient, two lessons later and again in an ISS example. `10-perturbations.md` (near line 353): "Take the ISS at 400 km ($a = 6778\,\text{km}$), with $\beta \approx 150\,\text{kg/m}^2$". The same glossary file does the same in orbital-decay: "where $\beta = m/(C_D A)$ is the [[ballistic-coefficient]]".
  - `13-systems` uses $\beta$ for the beta angle.
  - §9 lists none of these quantities. Latitude is $\phi$ in `04-flight/09` and $\varphi$ in `10-orbits/08`, which is cosmetic.
  - Suggestion: use $A_z$ for azimuth in the Orbits part as well, or add azimuth to §9 either way. No numbers change.
- Altitude symbols near ISS passages follow §9: $h$ outside the Orbits part (`07-gravitation`, `04-flight/01-atmosphere`, `02-math/01-approximations`), and none or $z$ inside it.

## Checked and consistent

**ISS**
- Altitude 400 km: about 25 places across mechanics, math, flight, thermal, orbits and systems, plus the `cw-relative-motion` widget (Z = 400). The real mean altitude is ≈ 416 km (CelesTrak TLE, epoch 19 Dec 2026), so 400 is a fine round figure.
- Inclination 51.6° / 51.64°: about 14 places, including the `launch-window-globe` default of 51.64. Real value 51.63°.
- Orbit radius 6,771 (mean R), 6,778 (equatorial R), 6,780 (rounded) and ≈ 6,790 (real, in the orbital-elements table): about 9 places. The differences come from which radius is used, and vis-viva explains them.
- Speed 7.67 / 7.669 km/s: about 5 places.
- Gravity at the ISS, 89% / 0.885 / 8.69 m/s² / "11% weaker": 8 places plus `gravitation-radius-to-scale.svg`. The notes say "~12%"; the exact value is 11.5%, so both are rounding.
- Eccentricity ≈ 0.0005: 2 places (the `04-orbital-elements` table and `glossary-orbits-1`). Real value 0.0007 on 19 Dec 2026.
- Launch azimuth from the Cape, 44.9° / 45°: 5 places.
- Cost of launching late: the node shifts 0.25° a minute, which is ≈ 0.2° of plane change and ≈ 26 m/s per minute, "over 100 m/s after five minutes": 3 places. Check: 5 × 26.2 = 131 m/s.
- Nodal regression ≈ 5°/day: 4 places (the computed value is 4.996°). Windows ≈ 24 min earlier each day: 2 places (computed 23.9).
- Drag decay of 50–150 m/day, the ≈ 90 m/day example and "a couple of kilometers a month": 6 places. Density at 400 km of 3×10⁻¹² kg/m³ and "200,000 times thinner than at 100 km" now agree (5.6×10⁻⁷ / 3×10⁻¹² ≈ 190,000). Pressure ≈ 10⁻⁶ Pa at 400 km: 1 place, consistent with that density.
- Reboost ≈ 19–20 m/s a year: 3 places.
- Clohessy–Wiltshire numbers at the ISS: n = 1.131×10⁻³ rad/s, T = 92.6 min, 16.7 km of drift per m/s per orbit, and 3.54 / −8.3 / −3.5 km. 4 places plus the widget.
- Euler and RK4 on the 400 km orbit: Euler with 10 s steps is more than 900 km off after one orbit, RK4 under 2 cm, RK4 with 60 s steps 1.7 m. 6 places in the math lesson and the lab.
- Four control moment gyros of ≈ 4,800 N·m·s each: 2 places.
- ≈ 70 kW through ≈ 450 m² of radiators: 5 places plus the `radiator-sizing` widget.
- Sabatier reactor on the ISS: 1 place, correct.
- Sunlit and shadowed sides of −150 to +120 °C, every 92 min: 1 place. The notes give the spread as "~250 K" where this is 270 K, but that is notes only.

**Voyager**
- Transmitter ≈ 23 W at 8.4 GHz: 6 places plus the widget preset.
- Dish 3.7 m, ≈ 48 dBi, beam ≈ 0.7°: 5 places. The 70 m DSN dish is 74.3 dBi: 2 places plus the widget.
- Data rates: 160 bit/s actual, 144 bit/s with a 3 dB margin, ≈ 290 bit/s at zero margin, "of the order of a hundred": 6 places plus the widget.
- Received power ≈ 2×10⁻¹⁹ W, or "a few times 10⁻¹⁹": 3 places.
- Distance "more than 160 AU" or "about 160 AU", light time "more than 22 h" or "over 22 hours", and "the better part of two days" for the round trip: 8 places, all still true. See single-place note 1 for the one unhedged "160 times".
- Compared with the LEO link it is 2.39×10¹³ m / 1.7×10⁶ m = 1.4×10⁷ times farther, "about 14 million times": 1 place, and the arithmetic checks.
- "about 3.6 AU a year": 1 place. At ≈ 17 km/s that is right.
- Dates and events: launch 1977, Voyager 2 at Uranus in 1986 (Reed–Solomon coding), Neptune in 1989 after 12 years at 30 AU, the 2° pointing error of July 2023, "some 20 billion kilometers": 5 places across comms and orbits.
- RTG: 470 W at launch and "less than half" now (≈ 220 W); 0.5^(49/87.7) ≈ 0.68 of the original heat: 1 lesson.

**Mars missions and light times**
- Mars one-way light time 3–22 min: 6 places, along with the round trip of 6–44 min and 9–66 min with turnaround. Jupiter 35–52 min: 2 places.
- Curiosity landed in August 2012, with "seven minutes of terror" and a signal delay of ≈ 14 min: 3 places.
- Curiosity's guided entry, L/D ≈ 0.24, and a landing ellipse of ≈ 20 × 7 km: 1 lesson, 2 places.
- Curiosity's eight hydrazine descent engines: 2 places. Its MMRTG gives ≈ 110 W of electricity from ≈ 2,000 W of heat and weighs 45 kg: 2 places.
- Perseverance: 30 July 2020 to 18 Feb 2021 is 203 days, a Type I transfer: 2 places.
- Mars Climate Orbiter: September 1999, pound-force seconds read as newton seconds (×4.45), 57 km instead of the ≈ 80 km planned. 5 places, including `units-estimation-mco-pass.svg`.

**Other deep-space missions and spacecraft**
- Dawn: launched 2007, ≈ 1,200 kg, ≈ 11 km/s over eleven years on ≈ 400 kg of xenon, mass ratio ≈ 1.5, ≈ 90 mN of thrust, NSTAR at 1,100 V, I_sp ≈ 3,100 s, 2.5 kW. About 8 places in 2 lessons and the glossary.
- Dawn's yo-yo despin in 2007, from a little under 50 rpm: 1 place.
- Juno: three wings, ≈ 60 m², ≈ 14 kW near the Earth, ≈ 500 W at Jupiter: 1 place.
- Parker Solar Probe: seven Venus flybys, and its Dec 2024 perihelion ≈ 6 million km from the surface at ≈ 190 km/s: 2 places.
- Psyche (Hall thrusters, DSOC laser link) and BepiColombo (gridded ion engines): 2 places each.
- JWST, SOHO, Gaia and Euclid in halo orbits at Sun–Earth L1/L2; Gateway's NRHO of ≈ 6.5 days at ≈ 3,000 / 70,000 km; CAPSTONE in 2022: 4–6 places.
- Lucy "is visiting" the Trojans: fine. It reached the L4 swarm in October 2026, and its first Trojan flyby (Eurybates) is on 11 Aug 2027 (NASA).
- Hubble turns 90° in about 15 min, as fast as a minute hand, with four reaction wheels: 1 lesson.
- Explorer 1 (1958) and its whip antennas: 5 places. Salyut 7, 1985, Dzhanibekov: 2 places. Telstar 1: 1 place. Gemini 4 (June 1965) and Gemini 6A/7: 2 lessons plus the lab.
- Cassini's VVEJGA gravity-assist route: 1 place.
- Molniya: a ≈ 26,560–26,600 km, e ≈ 0.74, i = 63.4°, ω = 270°, period ≈ 12 h. About 10 places; only the perigee height differs (disagreement 3).

**Named nowhere in `content/` or `src/widgets/`, so nothing to compare:** Mir, Tiangong, Skylab, Pioneer, Galileo (probe), Huygens, Rosetta, Deep Space 1, DART, OSIRIS-REx, Hayabusa, Europa Clipper, Ulysses, Planck, Kepler, TESS, Chandra, Spitzer, Mars Polar Lander, MRO, MAVEN, Mars Odyssey, Viking, Pathfinder/Sojourner, Spirit, Opportunity, Phoenix, Ingenuity, InSight, Schiaparelli, Tianwen-1/Zhurong, Chandrayaan, Luna, Chang'e, Progress, ATV, HTV, Starliner and named GEO satellites. Cygnus appears once (R-bar approach). The course gives no figures anywhere for the ISS's mass, size, power or crew.

## Single-place errors noticed

1. `content/12-comms/08-link-budget.md` (near line 30): "Voyager 1, 160 times farther from the Sun than the Earth is, sends 160."
   - Voyager 1 passed one light-day from the Earth (≈ 173 AU) on 18 November 2026, according to NASA's news release. It is now ≈ 172 AU from the Sun, so the unhedged "160 times" is 7% low. The other three lessons already say "more than 160".
   - Replacement: "Voyager 1, more than 160 times farther from the Sun than the Earth is, sends 160."
   - Optional, since both are still true as written: in `09-deep-space-network.md`, "| Voyager 1 | more than 22 h |" → "| Voyager 1 | about 24 h |"; in `glossary-comms-2.yaml`, "Voyager 1 over 22 hours" → "Voyager 1 about a day".
   - Leave the worked budget alone. It is done "at about 160 AU" (in `08-link-budget`, `09-deep-space-network` and the widget `_comms2-link.ts`) and is labelled approximate. At 172 AU the path loss is 0.6 dB higher, which gives R_max ≈ 250 bit/s instead of 290. That is inside the "decibel or two" the lesson allows.
2. `content/04-flight/01-atmosphere.md`, karman-meaning solution (near line 498): "To stay up it needs about $7.8\,\text{km/s}$ of horizontal speed" … "The Station has that speed".
   - 7.8 km/s is right for the capsule at 100 km (7.85 km/s). The Station's own speed is 7.67 km/s, as five other places say. This is a passing mention and 2% off.
   - Replacement for the last sentence: "The Station has about that speed, 7.67 km/s at its height, and its reboosts only put back what the thin air takes away."

## Could not settle (or handed on)

- **ISS period in the Orbits part: 92.4 or 92.6 min.**
  - The vis-viva lesson explains both numbers (mean against equatorial radius), so a reader isn't contradicted. But §9 says the Orbits part uses 6,378 km, which gives 92.6 min.
  - Using 92.4: the ISS ground track in `04-orbital-elements.md` ("gives $T = 92.4\,\text{min}$, which is 5,544 s"), with its figure ("during the 92.4 minute period", in the alt text and the SVG title); the vis-viva table; orbital-period in `glossary-orbits-1`; LEO in `glossary-orbits-3`.
  - Using 92.6: `09-rendezvous.md` ("starting at the ISS ($n = 1.131\times10^{-3}\,\text{rad/s}$, $T = 92.6\,\text{min}$)") and the notes of `06-orbital-maneuvers`.
  - Δλ is 23.2° either way. The §9 rule belongs to the constants checker. If they make it uniform: "gives $T = 92.6\,\text{min}$, which is 5,553 s, and so $\Delta\lambda = 360° \times 5{,}553/86{,}164 = 23.2°$", and "during the 92.6 minute period". (The real ISS period today is 92.9 min.)
- **ISS reboost ≈ 20 m/s a year.** It is consistent throughout and follows from the lesson's own β ≈ 150 kg/m² and ρ = 3×10⁻¹² kg/m³. I found no primary source that gives an annual Δv. The real figure swings several-fold with the solar cycle, as the lesson says the density does. Left as is.
- **Voyager transmitter power.** The course says "about 23 W" everywhere. NRAO's public Q&A gives 23 W; the DESCANSO telecom monograph lists lower settings of about 18–21 W. It is consistent and hedged, so no change.
- **Cape latitude in the ISS azimuth examples**, which belongs to the launch-site slice: 28.5° in `08-launch-windows`, `glossary-orbits-2` and the `launch-window-globe` default; 28.56° in `04-flight/09-reference-frames`. LC-39A is at 28.61° N and SLC-40 at 28.56° N. The azimuth comes out at 44.9° or 45° either way.

Sources:
- CelesTrak ISS elements: https://celestrak.org/NORAD/elements/gp.php?CATNR=25544&FORMAT=TLE
- NASA, Voyager 1 one light-day: https://www.nasa.gov/news-release/nasas-voyager-1-makes-history-reaching-one-light-day-from-earth/
- NRAO, Voyager 23 W: https://public.nrao.edu/ask/is-the-23w-voyager-transmitter-power-before-or-after-amplification-by-the-spacecrafts-antenna/
- NASA Lucy: https://science.nasa.gov/mission/lucy and https://science.nasa.gov/blogs/lucy/2026/10/28/nasas-lucy-reaches-trojan-asteroid-region-5-years-after-launch/
- Molniya orbit parameters: Wikipedia, "Molniya orbit"
