# Saturn V, Apollo, SLS / Orion / Artemis, N1: consistency report

Slice: Saturn V (and Saturn IB / Saturn I where they appear), the Apollo programme and its spacecraft, SLS, Orion and
Artemis, the Soviet N1. Searched all of `content/` (lessons, glossaries, figure SVGs) and `src/widgets/`, plus the Home
page captions in `src/app/home/craft/index.ts`, which a reader also sees. Every quote below was re-checked against the
files on 19 December 2026. Other people are editing the files right now: `04-flight/08-reentry.md` and
`11-gnc/04-powered-descent.md` changed while I read them.

**Coverage.** The course never mentions SLS, the Space Launch System, Artemis, Block 1B, ICPS, EUS, the NK-15 or NK-33,
Korolev, Saturn I or IB, the Apollo Guidance Computer's hardware (clock, memory), the 1201/1202 alarms, Apollo 11's
landing figures, the Apollo 13 oxygen-tank failure (only "a different kind of trouble two days later"), Apollo spacecraft
masses other than "about 45" t, the number of Saturn V launches, or Apollo entry speed as a number. Orion appears only as
an Avcoat heat shield (one lesson) and in a Home-page caption. Artemis appears only through the Gateway aside in
`10-orbits/15-three-body.md`. The N1 appears in one table cell. So most facts in this slice are stated in one place or
not at all.

No widget contains Saturn V or Apollo numbers. The only widget mentions are the labels "Apollo service module engine"
and "Apollo SPS (AJ10)" with "≈ 7 bar" (correct: the AJ10-137 ran at about 100 psia, 6.9 bar).

Counts: about 25 facts compared, 4 disagreements, 0 notation conflicts, 3 single-place items, 1 item passed to another
reader.

## Disagreements (most serious first)

### 1. A problem calls a 4-engine stage "like the Saturn V's", but the same lesson has just said the S-II had five engines

Places:
- `content/11-gnc/03-ascent-guidance.md`, problem `engine-out-tgo`. The prompt reads "A ${{m}}\,\text{t}$ hydrogen-fueled second stage, like the Saturn V's, with ${{n}}$ engines of ${{F1}}\,\text{kN}$ each" and the parameter is "n: {choice: [4, 5]}". `bun scripts/content.ts sample ascent-guidance --problem engine-out-tgo --n 8` printed 4 engines in 3 of 8 variants, for example "A $340\,\text{t}$ hydrogen-fueled second stage, like the Saturn V's, with $4$ engines of $980\,\text{kN}$ each".
- The same lesson's opening: "burned the four remaining engines longer, then burned the third stage longer as well". That is a centre engine plus four.
- `content/05-structures/07-vibrations-modes.md`: "The four outer engines burned longer to make up the lost speed".

**Which is right:** the S-II had five J-2s, a centre engine and four outboard. The problem's other ranges fit the J-2 and
§9: F1 950–1050 kN against the J-2's ≈ 1.0 MN vacuum, and v_e 4000–4200 m/s against 421 s × g0 = 4,129 m/s. Only the
engine count clashes with the label. I am sure of this.

**Replacement** (keeps the variety of n). In the prompt, replace "hydrogen-fueled second stage, like the Saturn V's, with ${{n}}$ engines of ${{F1}}\,\text{kN}$ each" with "hydrogen-fueled second stage with ${{n}}$ engines of ${{F1}}\,\text{kN}$ each (the Saturn V's had five)".
Alternative: set "n: {choice: [5]}".

### 2. Saturn V lift-off thrust: "about 35 MN" in two places, "≈ 33,900 kN" (5 × 6,770) in another, and §9 disagrees with itself (5 × 6.8 MN = 34 MN)

Places:
- `AUTHORING.md` §9, vehicle table: "| Saturn V | ≈ 2,970 t | ≈ 35 MN (5 × F-1) |"
- `AUTHORING.md` §9, engine table: "| F-1 (Saturn V first stage) | kerosene / oxygen, gas generator | ≈ 6.8 MN at sea level |". Five of these give 5 × 6.8 = **34.0 MN**, not 35.
- `content/03-propulsion/01-thrust.md`: "The first stage of the Saturn V reached about 35 MN this way with five F-1 engines"
- `content/14-capstone/02-starship-architecture.md`, table: "| Saturn V | ≈ 33,900 (5 × F-1) | ≈ 2,950 | ≈ 1.17 | ≈ 1.7 |"
- The same lesson, problem `liftoff-tw`: "- {vehicle: Saturn V, n: 5, Fe: 6770, mb: 2950}". 5 × 6,770 = 33,850 kN.
- The same lesson's intro: "it has roughly twice the liftoff thrust of the Saturn V". 75,000/33,900 = 2.2 and 75,000/35,000 = 2.1, so this is fine either way.

**Which is right: about 34 MN.** NASA SP-4029 (Orloff, *Apollo by the Numbers*), "Launch Vehicle/Spacecraft Key
Facts" (https://www.nasa.gov/wp-content/uploads/static/history/SP-4029/Apollo_18-11_Launch_Vehicle-Spacecraft_Key_Facts.htm),
gives the S-IC's rated sea-level thrust:
- 7,500,000 lbf for Apollo 8, which is 33.4 MN;
- 7,610,000 lbf for Apollo 9–17, which is 33.85 MN;
- actual thrust at 35–38 s of 7,504,000–7,620,000 lbf, which is 33.4–33.9 MN.

NASA's *The First 25 Years* (as cited on Wikipedia's S-IC page) gives 7,750,000 lbf, or 34.5 MN. 5 × 1,522,000 lbf
(the F-1 at sea level) is 33,850 kN. That is exactly the Starship lesson's figure and §9's own 5 × 6.8 MN.

"35 MN" is 1.5–5% high against every one of these. It is still inside §9's "good to a few percent", so this is a
low-to-medium mismatch between lessons a learner reads in order (Part 3 against Part 14), not a gross error. Confidence:
high that 34 MN is the better round figure.

**Replacements:**
- `AUTHORING.md` §9: "≈ 35 MN (5 × F-1)" → "≈ 34 MN (5 × F-1)"
- `content/03-propulsion/01-thrust.md`: "The first stage of the Saturn V reached about 35 MN this way with five F-1 engines" → "The first stage of the Saturn V reached about 34 MN this way with five F-1 engines"
- The Starship lesson needs no thrust change: 33,900 kN agrees with 34 MN.

### 3. Saturn V lift-off mass within one lesson: the figure says 2,970 t, the table and problem say ≈ 2,950 t, so the T/W is not what §9's inputs give

Places that state the mass:
- `AUTHORING.md` §9: "| Saturn V | ≈ 2,970 t |"
- `content/03-propulsion/02-rocket-equation.md`: "A Saturn V standing on the pad had a mass of about 2,970 metric tons."
- `content/03-propulsion/glossary-prop-1.yaml` (payload-fraction): "the Saturn V put about 118 t of its 2,970 t into low orbit"
- `content/14-capstone/06-capstone-design.md`: "| Saturn V | about 118 t | about 2,970 t | about 4% |"
- `content/14-capstone/figures/starship-architecture-to-scale.svg`: the title "Saturn V, about 111 meters and 2,970 metric tons." and the label "≈ 111 m · 2,970 t"
- `content/14-capstone/02-starship-architecture.md`, figure alt text: "Saturn V, about 111 meters and 2,970 metric tons."
- `content/14-capstone/02-starship-architecture.md`, table: "| Saturn V | ≈ 33,900 (5 × F-1) | ≈ 2,950 | ≈ 1.17 | ≈ 1.7 |" **← differs**
- The same lesson, problem `liftoff-tw`: "- {vehicle: Saturn V, n: 5, Fe: 6770, mb: 2950}" **← differs**
- The same lesson's recap: "against about 1.17 for Saturn V and 1.4 for Falcon 9" (derived from the 2,950)

**The derived T/W, three ways:**

| Inputs | T/W | Acceleration |
|---|---|---|
| The table's own: 33,850 / (2,950 × 9.807) = 33,850 / 28,931 | 1.170 | 0.170 × 9.807 = 1.67 m/s² (≈ 1.7) |
| §9's: 35,000 / (2,970 × 9.80665) | 1.202 | 2.0 m/s² |
| F-1 total with §9's mass: 33,850 / 29,127 | 1.162 | 1.59 m/s² |

**Which is right:** the reader sees 2,970 t in the drawing and ≈ 2,950 t in the table a few screens later. §9 and five
other places say 2,970 t.

Real values come from NASA SP-4029, "Ground Ignition Weights"
(https://www.nasa.gov/wp-content/uploads/static/history/SP-4029/Apollo_18-19_Ground_Ignition_Weights.htm):

| Flight | Total vehicle | In metric tons |
|---|---|---|
| Apollo 8 | 6,221,823 lb | 2,822 t |
| Apollo 11 | 6,477,875 lb | 2,938 t |
| Apollo 16 (heaviest) | 6,537,238 lb | 2,965 t |
| Apollo 17 | 6,529,784 lb | 2,962 t |

Both 2,950 and 2,970 are fair round numbers, and the lesson itself says "Saturn V's mass varied from flight to flight".
So this is low severity, and the fix is to use §9's one number. A T/W of 1.16–1.18 is right for the real vehicle either
way. Confidence: high that the lesson should not show two values.

**Replacements** (in `content/14-capstone/02-starship-architecture.md`):
- "| Saturn V | ≈ 33,900 (5 × F-1) | ≈ 2,950 | ≈ 1.17 | ≈ 1.7 |" → "| Saturn V | ≈ 33,900 (5 × F-1) | ≈ 2,970 | ≈ 1.16 | ≈ 1.6 |"
- "- {vehicle: Saturn V, n: 5, Fe: 6770, mb: 2950}" → "- {vehicle: Saturn V, n: 5, Fe: 6770, mb: 2970}"
- "against about 1.17 for Saturn V and 1.4 for Falcon 9" → "against about 1.16 for Saturn V and 1.4 for Falcon 9"

If §9 kept 35 MN instead of adopting fix 2, the table would have to read ≈ 1.20 and ≈ 2.0 m/s². That would disagree
with the real Apollo flights, so adopting fix 2 is better.

### 4. Apollo and the Kalman filter: "navigating Apollo to the Moon" against "position and velocity came mainly from radio tracking"

Places:
- `content/09-control/11-kalman-filter.md`: "and within a decade a version of it was navigating Apollo to the Moon."
- `content/09-control/glossary-ctrl-2.yaml` (kalman-filter): "It was published by Rudolf Kálmán in 1960 and first flown in the Apollo guidance computer."
- `content/09-control/glossary-ctrl-2.yaml` (extended-kalman-filter): "(Apollo used an early form)"
- `content/11-gnc/02-inertial-navigation.md`, aside: "Position and velocity came mainly from radio tracking by stations on the ground, uplinked to the onboard computer, with the crew's own star-horizon sightings as an independent backup."

**Which is right:** the inertial-navigation aside. NASA's Apollo 11 Flight Journal
(https://www.nasa.gov/history/afj/ap11fj/04nav-housekeep.html) says the primary method used the radio link with Earth,
with star/horizon sextant sightings as the backup if it was lost.

The onboard computer did run a recursive (Kalman-type) filter on those sightings, and on rendezvous-radar data. McGee and
Schmidt (NASA TM, 1985) put the first application at NASA Ames, for Apollo circumlunar navigation. So the two glossary
lines are fine. "Was navigating Apollo to the Moon" overstates the filter's role, and a reader of both lessons gets two
different pictures. Low severity; medium-high confidence.

**Replacement** in `content/09-control/11-kalman-filter.md`: "and within a decade a version of it was navigating Apollo to the Moon." → "and within a decade a version of it was riding to the Moon in Apollo's onboard computer."

## Notation

No conflicts for quantities in this slice. Thrust is $F$ everywhere these vehicles appear. Lift-off thrust-to-weight is
written $F/mg$ in the Starship table and $F/W$ elsewhere, with $W = mg$ defined in `01-mechanics/03-newtons-laws.md`;
these are the same thing, and both follow §9. The per-engine thrust names `F1` and `Fe` exist only inside problem YAML
and are never shown to the reader.

## Checked and consistent

- **Saturn V payload to LEO ≈ 118 t**: 4 places plus §9 (glossary-prop-1, starship-architecture prose, capstone-design table). Published figures range from 118 to 141 t depending on whether the S-IVB and its TLI propellant are counted; the course is consistent.
- **Saturn V payload fraction ≈ 4%**: 3 places (starship-architecture "4% of its liftoff mass", capstone-design "about 4%", glossary-prop-1 at 118/2,970 = 3.97%).
- **Payload sent to the Moon ≈ 45 t**: 2 places (§9; rocket-equation "was about 45"). Apollo 11's CSM + LM + SLA came to about 45.7 t.
- **Three stages, kerosene S-IC, hydrogen S-II and S-IVB on J-2s**: about 12 places (§9; staging ×2; glossary-prop-1 staging; glossary-anatomy; systems-engineering "all three stages live"; specific-impulse ×3; engine-cycles; injection-ignition; the scale-figure comment).
- **Five F-1s on the first stage**: 5 places (§9, thrust, starship-architecture table and problem, injection-ignition).
- **Height ≈ 111 m and diameters**: 4 places (SVG title, SVG label, alt text, lesson notes). The drawing itself agrees: 309.7 px at 2.8 px/m is 110.6 m; the S-IC width of 28.3 px is 10.1 m; the S-IVB width of 18.4 px is 6.6 m.
- **Starship against Saturn V**: 4 statements ("roughly twice the liftoff thrust", "about 1.7 times as heavy", "a little taller", "almost the same diameter"), all true with either set of inputs.
- **Apollo 13's S-II centre engine shut down by pogo**, in four lessons: oscillations; forced-response; vibrations-modes ×3; ascent-guidance ×3.
  - The date is "April 1970" and "11 April 1970".
  - "about/roughly two minutes early" appears twice; it was actually 132 s early.
  - "about five and a half minutes into the flight": it happened at T+5:30.6.
  - The four outboard engines burned longer (stated twice), and so did the S-IVB.
  - "a different kind of trouble two days later": the tank failed at 55:55 GET.
  - All of these are correct.
- **Pogo history and frequency**: 5 places.
  - Titan II, Apollo 6 and Apollo 13 (vibrations-modes, glossary-struct-2; systems-engineering "The second flight had pogo oscillations").
  - "about five cycles per second during the first-stage burn and faster during the second" (forced-response), and "of the order of 5 to 20 Hz" (vibrations-modes, glossary).
  - Accumulators: the fix on the S-II centre engine after Apollo 13, and on the Shuttle (vibrations-modes, oscillations).
- **Apollo capsule L/D ≈ 0.3**: 2 places (reentry, entry-guidance). Apollo-derived entry guidance reused by Curiosity: 2 places (entry-guidance); bank-angle steering on Apollo: glossary-gnc-2.
- **LM descent engine throttles to about 10%**: 5 places (throttling-gimbaling prose and table; powered-descent prose, rubric, solution).
- **LM descent engine uses a pintle injector**: 5 places (glossary-prop-2, turbopumps-feed, injection-ignition, throttling-gimbaling, the injection SVG label "LM descent engine, Merlin").
- **Apollo service-module engine is pressure-fed**: 4 places (glossary-prop-2, engine-cycles, both engine widgets).
- **The LM ascent engine burned hypergolic propellants**: specific-impulse, 1 place, correct.
- **Apollo and Orion heat shields are Avcoat**: 3 places in thermal-protection.
- **Apollo gimbal lock** (three-gimbal platform; warning at 70°, frozen at 85°; Collins's "fourth gimbal for Christmas" on Apollo 11): 2 places (rotations-3d, glossary-attitude).
- **Apollo 11 timing**: 2 places. The NYT correction appeared on 17 July 1969, "the day after Apollo 11 left for the Moon" (thrust) and "a few days before Apollo 11 reached the Moon" (momentum-impulse). Both are consistent and correct.
- **Trans-lunar injection**: about 10.8 km/s from LEO (gravitation ×2), and LEO → TLI Δv 3.1 km/s (delta-v-budgets table, prose, problem case and map SVG; glossary-prop-1).
  - Derived: 7.67 + 3.1 = 10.77 ≈ 10.8 km/s.
  - "slightly below the local escape speed": the course gives escape speed as "about 10.9 km/s in low orbit" (gravitation) and 10.85 km/s from 400 km (glossary-mechanics-b).
  - Apollo 11's actual figure was 10.84 km/s.
- **Saturn V guidance rates**: 2 places. The attitude loop ran about 25 times a second and steering was recomputed about every two seconds (gnc-architecture); the iterative guidance mode ran "every second or two" (ascent-guidance).
- **Apollo lunar descent guidance**: 3 places (landing-guidance ×2, glossary-gnc-2 polynomial-guidance). Acceleration quadratic in time, also targeting the final acceleration, with t_go re-solved every couple of seconds.
- **Saturn V history**: systems-engineering (first flight 1967, all-up; the second flight had pogo and early shutdowns; Apollo 8 on the third). Correct.
- **N1**: throttling-gimbaling "N1 (partly)" for differential throttling, 1 place. Correct: the N1's first stage steered in pitch and yaw by throttling opposite engines.
- **Home-page captions**: Apollo docking with its LM on the S-IVB, Skylab, Orion on the European Service Module. Correct.

## Single-place errors noticed

- **Gateway orbit height.** `content/10-orbits/15-three-body.md` says "roughly 3,000 km over the Moon's north pole". NASA says the Gateway NRHO comes "within about 1,000 miles (1,500 km) of the Moon at its closest approach, and about 43,500 miles (70,000 km) at its farthest" (https://www.nasa.gov/reference/gateway-about/; the NASA Gateway NRHO page). Read as a height, 3,000 km is about twice too high; it is right only as a distance from the Moon's centre (about 3,300 km). Replacement: "roughly 3,000 km over the Moon's north pole" → "roughly 1,500 km over the Moon's north pole". The "about 6.5 days" is correct (9:2 synodic resonance: 29.53/4.5 = 6.56 d). Confidence: medium-high.
- **Problem `liftoff-tw` masses.** The k ∈ [0.96, 1.04] randomisation shows the named Saturn V at "about 2,830–3,070 t"; no Saturn V weighed more than 2,965 t. Optional: a narrower range for the real vehicles. Low severity.
- **LM descent-engine wording (optional).** `03-propulsion/15-throttling-gimbaling.md` has "throttled continuously down to about 10% of full thrust". The engine did reach 10% (1,050 of about 10,500 lbf), but the band from about 65% to 92.5% was avoided because of nozzle erosion. "Continuously" is a simplification, not an error.

## Outside my slice, passed on

**Falcon 9 lift-off mass and T/W.** The Starship table has "| Falcon 9 | 7,607 | ≈ 571 | ≈ 1.36 | ≈ 3.5 |" and the problem case "mb: 570". Elsewhere the course has §9's 549 t, `01-mechanics/03-newtons-laws.md` "At the liftoff of a Falcon 9 the crew feel $n = 1.41$", and `glossary-mech-1.yaml` "(about 1.41 for Falcon 9)"; the Starship recap says "1.4". This is for the Falcon 9 reader. The 571 t may include a payload; the lesson doesn't say so.

## Could not settle

- **Gateway's status.** I could not confirm the programme's status in December 2026; the lesson calls it "NASA's planned lunar Gateway". It needs a current NASA source.
- **Apollo entry deceleration.** `04-flight/08-reentry.md` now reads "5.6 to 7.2 g as flown" (it changed during my read; earlier it said "about 4 to 7 g"). It is stated in one place only, and I did not check per-mission values. It needs the Apollo mission reports' entry summaries.
