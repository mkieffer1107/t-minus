# Slice: Space Shuttle, and the history and credits of rocketry and spaceflight

Reader: shuttle-history. Read-only: I changed no file in the repository.

**What I searched.** All of `content/` (lessons, glossaries, SVG drawings) and `src/widgets/`, plus AUTHORING §9.

- **Shuttle terms:** Shuttle, orbiter, STS, SRB, solid (rocket) booster, external tank, OMS, RS-25 and SSME, Challenger, Columbia, Discovery, Atlantis, Endeavour, Enterprise, O-ring, foam, tile, RCC and carbon-carbon, HRSI, throttle bucket, roll program.
- **Shuttle figures:** 2,030 t, 78 t, 24 t, 30 MN, 12.5 MN, 56 m, 1.2%, and the g figures. I also checked several spellings: `{,}`, `\,`, plain, and other units.
- **History:** every four-digit year in a phrase that reads like history ("in 19xx", "(19xx)", "19xxs", month plus year, "from/since/by 19xx").
- **Names:** every person named in the brief, plus every other credited name I found (Hamilton, Rayleigh, Hamming, Gallager, Einstein, Kessler, Routh, Kármán, Allen and Eggers, Cherry, Açıkmeşe and Ploen, Izzo, Aldrin, McDivitt, Dzhanibekov, Van Allen and others).

The Shuttle shows up in 35 lesson and glossary files, one SVG, and one app caption (`src/app/home/craft/index.ts`). No widget file mentions it.

**Not in the course, so nothing to compare:**
- **Shuttle:**
  - STS flight designations.
  - Challenger by name, and the date of either loss apart from "In 2003 … Columbia".
  - Max-Q value and time.
  - SRB burn time and separation.
  - External tank mass.
  - Orbiter landing mass and speed, and entry speed.
  - End of the programme, and cost.
- **History:**
  - People: Moore, Kibal'chich, von Braun, Korolev, Gagarin, Evans (root locus), Bellman.
  - Events and missions: Sputnik, Mercury (only the planet appears), Gemini 8, Ariane 5 flight 501, the Hubble mirror flaw.
  - The V-2 appears only as "V-2 | jet vanes" in a table. The *Principia* is never named; Newton's 1687 is in one glossary entry.

## Disagreements

### 1. The Space Shuttle's peak deceleration during entry — "within about 3 g" in one lesson, about 1 g of drag in another. Real value about 1.5–1.6 g.

**Severity: medium.** Two lessons read in sequence contradict each other (Flight part, then GNC part), and the real-world value is off by a factor of about 2. It is in a prose table, not in a graded problem.

**Where it is stated:**
1. `content/04-flight/08-reentry.md`, table "Vehicle | $L/D$ at entry | Peak deceleration" (near line 442): `| Space Shuttle | of order 1 | within about 3 g |`. **Wrong.** The row above it now reads "5.6 to 7.2 g as flown" for Apollo, so a reader takes the Shuttle's cell as its peak entry deceleration as flown.
2. `content/11-gnc/09-entry-guidance.md`, solution of problem `drag-for-range` (near line 243): "Shuttle entries held drag decelerations from about a third of a $g$ to about one $g$ through much of the hypersonic phase, so an answer well above $1\,g$ is more drag than the Shuttle held". **Consistent with the real flights** (see the arithmetic below).
3. Related, and correct: `content/01-mechanics/03-newtons-laws.md` says "The Space Shuttle throttled its main engines to stay near 3 g". That 3 g is the **ascent** limit. It is probably where the 3 g in the reentry table came from.

**Which is right, and the evidence:**
- **Primary source:** NASA JSC-18348, *STS-3 Orbiter Mission Report* (June 1982), p. 37: "The maximum vertical load factor experienced during the STS-3 entry was 1.6 g compared to a flight restriction of 2.0 g." I read this in the report's own text layer (https://www.ibiblio.org/apollo/Shuttle/Reports/Mission%20Reports/STS-3%20Orbiter%20Mission%20Report.pdf). Its stress section gives the same maximum $N_z$ of 1.6 g for the entry maneuver, and a "mission limit load factor of Nz = 2.0".
- **Corroboration I did not open:** a search summary of NASA SP-407 (1976) quotes "less than 1.5g during a typical reentry".
- **Arithmetic tying it to lesson 2:** with $L/D \approx 1$, the total aerodynamic load is $D\sqrt{1 + (L/D)^2} \approx 1.41\,D$. In body axes at $\alpha = 40°$ it is $N_z = (L\cos\alpha + D\sin\alpha)/W$, which also equals $1.41\,D$ when $L = D$. A drag deceleration of about 1.0–1.1 g therefore gives about 1.4–1.55 g felt. That matches the 1.6 g measured on STS-3, and it matches the entry-guidance lesson.
- **Confidence: high** that "about 3 g" is wrong for entry, and that the peak was about 1.5–1.6 g with a 2 g restriction.

**Replacement for the wrong place:**
- In `content/04-flight/08-reentry.md`, replace `| Space Shuttle | of order 1 | within about 3 g |` with `| Space Shuttle | of order 1 | about 1.5 g as flown |`.
- If the limit is wanted too: `| Space Shuttle | of order 1 | about 1.5 g as flown (limit 2 g) |`.

## Notation

- **In the slice:** none found.
  - $L/D$ is written the same way everywhere: the reentry lesson, the entry-guidance lesson, and the `lift-to-drag-ratio`, `cross-range` and `bank-angle-modulation` glossary entries.
  - Bank angle is $\varphi$ in the entry-guidance lesson and φ in its glossary.
  - "cross-range" is hyphenated in all three places.
  - Names are spelled the same in every place: Kálmán (both places), Tsiolkovsky, Dzhanibekov, Açıkmeşe.
- **Outside my slice (for whoever owns flight terms):** the glossary term is "Max-Q", but visible text writes it as lower-case "max-q" in well over a dozen places (28 matches, some of them in lesson front matter). Examples: `content/14-capstone/03-starship-flight.md` "Liftoff to max-q | first minute"; `content/14-capstone/06-capstone-design.md` "a vehicle like Falcon 9 at max-q"; `content/08-attitude/06-rocket-6dof.md` "$\mu_\alpha$ peaks near max-q".

## Checked and consistent

### Space Shuttle

- **Lift-off mass ≈ 2,030 t** — 5 places agree:
  - AUTHORING §9;
  - `02-starship-architecture.md` "roughly 1.2% of the 2,030 t that left the pad";
  - the figure alt text "The Space Shuttle stack, about 56 meters and 2,030 tons";
  - the SVG `<title>`;
  - the SVG label "≈ 56 m · 2,030 t".
  - ESA gives "2000 tonnes", within 2%.
- **Stack height ≈ 56 m** — 3 places, all in the one figure (alt text, title, label). The standard published figure is 56.1 m.
- **Orbiter dry mass ≈ 78 t** — 3 places agree:
  - §9;
  - `02-starship-architecture.md` "Its orbiter, about 78 t dry with its wings";
  - `01-falcon9-case-study.md` "the orbiter's roughly 78 t of dry mass".
  - ESA: "Empty weight: 78 000 kg".
- **Payload ≈ 24 t to LEO** — 2 places agree (§9 and `02-starship-architecture.md` "about 24 t").
  - Arithmetic: 24/2,030 = 1.18%, which matches "roughly 1.2%".
  - ESA: "Payload to low Earth orbit: 24 310 kg". Other published figures run to 27.5 t (204 km orbit) and 29.5 t (the 65,000 lb design requirement); they differ by orbit.
- **Lift-off thrust ≈ 30 MN; boosters ≈ 12.5 MN each and most of the thrust** — 4 places agree:
  - §9;
  - `05-staging.md` "with its two solid boosters, which gave most of its liftoff thrust";
  - `13-solid-hybrid.md` "a booster pushing with more than 10 meganewtons";
  - the §9 note.
  - Arithmetic: 2 × 12.5 + 3 × 1.9 = 30.7 MN, and the boosters' share is 81%.
  - ESA: 30.16 MN in total, 12.5 MN per SRB.
- **Reuse (boosters and orbiter recovered, external tank thrown away)** — 5 places agree:
  - `02-starship-architecture.md`, twice;
  - `01-falcon9-case-study.md`;
  - `glossary-capstone-1.yaml`, twice (`reusable-launch` and `full-reusability`).
- **Main-engine throttling** — 4 places agree:
  - `15-throttling-gimbaling.md` "| Shuttle RS-25 | about 67% |" and "The RS-25's range ran from about 67% up to 109%";
  - `glossary-prop-3.yaml` "about 67 to 109% for the Shuttle's RS-25";
  - `03-max-q.md` "main engines came down to roughly two thirds of full thrust".
  - Search summaries of NASA material give 65–72% at Max-Q depending on the flight, and 67% minimum power level.
- **Booster thrust dip at Max-Q** — `13-solid-hybrid.md` "About a minute into every flight" fits the timing of the Max-Q lesson. Consistent.
- **Hypersonic L/D ≈ 1** — 4 places agree:
  - `08-reentry.md` "of order 1";
  - `09-entry-guidance.md` "| Space Shuttle | about 1 |" and "A glider like the Shuttle ($L/D = 1$)";
  - `glossary-flight-2.yaml` "the Space Shuttle at hypersonic speed had about 1".
- **Cross-range** — 3 places, consistent but not equally precise:
  - `09-entry-guidance.md` "The Shuttle was designed for about 2,000 km";
  - `glossary-gnc-2.yaml` "to about 2,000 km for the Space Shuttle";
  - `08-reentry.md` "with a cross-range of more than a thousand kilometers" — true, but looser.
  - The lesson's own check holds: 22.5° of longitude at 35° N is 22.5 × 111.2 × cos 35° ≈ 2,050 km. The design figure was 1,100 nmi ≈ 2,040 km.
  - **Optional** wording for the reentry lesson, to match the other two: "with a cross-range of about 2,000 km".
- **Bank-reversal S-turns and drag-profile guidance** — 4 places agree (`09-entry-guidance.md`, three places; `glossary-gnc-2.yaml` `drag-reference-profile`).
- **Tile surface about 1,500 K** — 6 places agree:
  - `06-thermal-protection.md`: "glowed at roughly $1{,}500\,\text{K}$", the figure caption, the problem solution, and the case `mat: "Silica tile", T: 1500`;
  - the SVG label "surface near 1,500 K".
  - "about $1{,}260\,^\circ\text{C}$ for the Shuttle's black tiles" (1,533 K) agrees with these.
- **RCC limit about 1,900 K** — 2 places agree (the prose, and the case `mat: "Carbon-carbon", T: 1900`). NASA's TPS fact sheet: "maximum-use temperature of more than 3000 F" (≈ 1,920 K).
- **RCC on the nose cap and wing leading edges** — 2 places agree (the `06-thermal-protection.md` prose and its table).
- **Aluminium structure kept below about 175 °C** — 3 places agree (prose, the `tps-self` prompt, the SVG label "below about 175 °C"). NASA's TPS fact sheet: "can only withstand 350 F" (177 °C).
- **About 24,000 tiles** — 1 place. NASA's TPS fact sheet: "approximately 24,300 tiles".
- **The two losses** — 3 places agree:
  - `04-systems-engineering.md` "eroding O-rings and shedding foam";
  - its solution "O-ring erosion and foam strikes";
  - `06-thermal-protection.md` "In 2003 the loss of Columbia followed damage to one of those leading-edge panels by debris during launch".
- **Aluminium–lithium external tank from 1998** — 3 places agree (`05-materials.md` prose and table; `glossary-struct-2.yaml` "(from 1998)"). The Super Lightweight Tank first flew on STS-91, June 1998.
- **The external tank pressurised itself with its own propellants (autogenous pressurisation)** — 2 places agree (`11-turbopumps-feed.md`, `glossary-prop-2.yaml`).
- **Pogo accumulators on the main engines** — 2 places agree (`09-oscillations.md` "The Space Shuttle's main engines used one"; `07-vibrations-modes.md` "the Space Shuttle's main engines carried them as well").
- **Powered explicit guidance (PEG) flew the Shuttle** — 2 places agree (`03-ascent-guidance.md`, `glossary-gnc-1.yaml`).
- **SRB propellant (about 70% ammonium perchlorate, 16% aluminium) and Isp 242 s / 268 s** — 2 places in `03-specific-impulse.md` agree (prose and table).
  - Note for the engines reader: the solid-propellant family ranges differ slightly. `03-specific-impulse.md` gives 265–290 s vacuum, which includes 268. `glossary-prop-3.yaml` says "roughly 270 to 290 s". The `09-combustion.md` table gives 270–300 s for AP/Al/HTPB. The Shuttle SRB used a PBAN binder, not HTPB. "Roughly" covers the difference, so I do not count it as a disagreement.
- **Single places, all correct:**
  - main engines burned about 8½ min (`03-specific-impulse.md`);
  - OMS (orbital manoeuvring system) Δv of a few hundred m/s, about 2° of plane change (`07-oberth-plane-changes.md`);
  - first crewed orbital flight in 1981, 135 flights, 2 losses (`04-systems-engineering.md`);
  - fuel cells (`02-space-power.md`);
  - belly-first entry at high angle of attack (`03-starship-flight.md`);
  - ascent held near 3 g (`03-newtons-laws.md`);
  - the app caption "Space Shuttle Discovery releasing the Hubble Space Telescope" (STS-31, 1990).

### History and credits

- **New York Times and Goddard** — 2 places agree:
  - `01-thrust.md` "In January 1920 … correction on 17 July 1969, the day after Apollo 11 left for the Moon";
  - `04-momentum-impulse.md` "In 1920 … correction in July 1969, a few days before Apollo 11 reached the Moon".
  - The editorial ran on 13 January 1920. Apollo 11 launched on 16 July 1969, entered lunar orbit on 19 July and landed on 20 July. The quoted phrases match the editorial.
- **Goddard's first liquid-fuelled rocket, 1926, engine on top** — 2 places in `06-rocket-6dof.md` agree.
- **Goddard and the de Laval nozzle about 1915; de Laval's nozzle in the 1880s** — 2 places agree (`07-nozzle-flow.md`, `glossary-prop-1.yaml`).
- **Tsiolkovsky published in 1903** — 1 place (`02-rocket-equation.md`). The equation is called "Tsiolkovsky rocket equation" consistently in 4 places.
- **Oberth described the effect in 1929** — 1 place (`glossary-orbits-2.yaml`).
- **Hohmann, 1925** — 2 places agree (`06-orbital-maneuvers.md` "civil engineer in Essen … in 1925"; `glossary-orbits-2.yaml`).
- **Kepler and Newton** — all agree:
  - equal-areas law in 1602: 2 places (`01-two-body-problem.md`, `glossary-orbits-1.yaml`);
  - the ellipse "about three more years" later (that is, 1605), and the first law published in 1609: 1 place each, consistent;
  - $T^2 \propto a^3$ in 1619: 2 places (`03-vis-viva.md`, `glossary-orbits-1.yaml`);
  - Newton 1687 (glossary) and "some eighty years later" (lesson) agree.
- **Lambert, 1761** — 2 places agree (`13-lamberts-porkchop.md`, `glossary-orbits-3.yaml`).
- **Kálmán, 1960, and Apollo** — 2 places agree (`11-kalman-filter.md` "within a decade … navigating Apollo"; `glossary-ctrl-2.yaml` "first flown in the Apollo guidance computer").
- **Shannon, 1948** — 3 places agree (`03-information-entropy.md`, `04-channel-capacity.md`, `glossary-comms-1.yaml`).
- **Other paired credits, all agreeing:**
  - Gallager 1960 (2 places);
  - turbo codes 1993 (2 places);
  - Einstein 1917 (2 places);
  - Hamilton 1843 (2 places);
  - Rayleigh in the 1870s (2 places);
  - Kármán about 84 km, FAI 100 km, US 80 km (2 places).
- **Mars Climate Orbiter** — 5 places agree on September 1999, lbf·s read as N·s, the factor 4.45, and 57 km against about 80 km:
  - `01-units-estimation.md` (prose, figure and SVG, problem `orbiter-impulse`);
  - `04-systems-engineering.md`;
  - `glossary-systems.yaml`.
- **Gemini 4, June 1965** — 2 lessons agree (`09-rendezvous.md`, `16-lab-orbit-sandbox.md`), plus 2 problems.
  - "Six months later Gemini 6A and Gemini 7" (15 December 1965) and Aldrin's 1963 thesis with the Gemini 12 sextant: 1 place each, correct.
- **Explorer 1, 1958, tumbling** — 5 places agree ("within hours" and "soon after launch" are compatible).
- **Salyut 7, 1985, Dzhanibekov** — 2 places agree.
- **Pogo on Titan II, Apollo 6 and Apollo 13** — 2 places agree (`07-vibrations-modes.md`, `glossary-struct-2.yaml`).
- **Single-place credits, all correct as far as I know:**
  - Nyquist 1928; Hamming 1950; Kessler and Cour-Palais 1978;
  - Routh 1875 (the 25:1 ratio); Poincaré in the 1890s; Allen and Eggers in the 1950s;
  - Cherry and E-guidance in the 1960s; Açıkmeşe and Ploen 2007; Xombie in summer 2013; Izzo 2015;
  - Telstar 1962–63 and Starfish Prime; the Comet crashes of 1954.

## Single-place errors noticed

- **Shuttle tile air fraction (low severity; stated in 2 places, consistently).**
  - Places: `content/06-thermal/06-thermal-protection.md` "Shuttle tiles were about $90\%$ air by volume", and the SVG `content/06-thermal/figures/thermal-protection-tile.svg` label "about 90% air".
  - NASA's KSC fact sheet *Orbiter Thermal Protection System* (https://www3.nasa.gov/centers/kennedy/pdf/167473main_TPS-08.pdf) says the LI-900 tiles that cover most of the lower surface "consist of 6 percent solid phase and 94 percent air by volume".
  - Optional replacements: "Shuttle tiles were about $94\%$ air by volume" and "about 94% air".
  - "About 90%" is defensible as a round figure, because the denser LI-2200 and FRCI tiles hold less air.

## Could not settle

- **NASA SP-407 (1976):** a search summary quotes "less than 1.5g during a typical reentry". I could not open SP-407 (the copy on the web returned 404, and the NASA Technical Reports Server PDF is over the fetch size limit). Disagreement 1 rests on the STS-3 mission report, which I did read.
- **The Kalman filter "first flown in the Apollo guidance computer"** (`glossary-ctrl-2.yaml`): this is the usual account, and it agrees with the lesson. I did not find a primary source for "first" against other early uses. To settle it I would need a history such as Grewal and Andrews, "Applications of Kalman Filtering in Aerospace 1960 to the Present" (IEEE Control Systems Magazine, 2010).

**Sources used:**
- NASA JSC-18348, *STS-3 Orbiter Mission Report*, June 1982: https://www.ibiblio.org/apollo/Shuttle/Reports/Mission%20Reports/STS-3%20Orbiter%20Mission%20Report.pdf
- ESA, *Shuttle technical facts*: https://www.esa.int/Science_Exploration/Human_and_Robotic_Exploration/Space_Shuttle/Shuttle_technical_facts
- NASA KSC, *Orbiter Thermal Protection System*: https://www3.nasa.gov/centers/kennedy/pdf/167473main_TPS-08.pdf
- Max-Q throttle range of 65–72% and 67% minimum power level: from a search summary of NASA material that I did not open (https://ibiblio.org/apollo/Shuttle/MCC/Booster%20Console%20Handbook.pdf, https://en.wikipedia.org/wiki/Max_q).
