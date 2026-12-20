# Falcon 9 booster recovery and reuse, Falcon Heavy, Dragon: consistency check

Status: DONE (19 Dec 2026). Read-only; no repository file was changed.

**Scope**
- Lessons read in full: `content/11-gnc/04, 05, 06, 07, 08, 09`, `content/14-capstone/01`, `content/03-propulsion/15`, `content/04-flight/08`.
- Every other mention found by search, plus the widgets under `src/widgets/gnc/`, `src/widgets/labs/_landing-model.ts`, `src/widgets/flight/terminal-fall.tsx` and `src/widgets/preflight/_anatomy-data.ts`.
- Files were being edited while I worked (for example, booster-recovery line 44 changed). Quotes are as of my last read.

**Checks run**
- I ported the recovery simulation (`src/widgets/gnc/_gnc2-recovery.ts`) and the terminal-fall figure (`src/widgets/flight/terminal-fall.tsx`) to Python, with the same 1976 atmosphere, and re-ran them. The ports are in `docs/proofread/reports/consistency-vehicles-parts/falcon-work/`.
- Every number the booster-recovery text quotes from its simulation reproduces:
  - 29 t against 10 t.
  - 1.65 km/s at 40° gives a horizontal component of 1.26 km/s.
  - About 20 t burned on a ship recovery.
  - 1.4 → 0.4 km/s between the burns.
  - Peak dynamic pressure about ×3 and peak heating index about ×4–5 with the entry burn off.

**Real-world reference used below**
- Booster telemetry from SpaceX's launch webcasts, as transcribed by a third party in the shahar603 Telemetry-Data repository. Time, speed and altitude:
  - **CRS-12** (return to the launch site, 14 Aug 2017, a Block 4 booster):
    - At first-stage engine cutoff (147 s): 1,656 m/s at 60.9 km.
    - Entry burn, 370–384 s: from 1,229 m/s at 49.8 km to 863 m/s at 35.9 km.
    - 335 m/s at 5.5 km.
    - At the landing-burn start (433 s): 318 m/s at 4.7 km.
    - Touchdown at 466 s, at 2.2 m/s.
  - **Iridium NEXT-8** (landing at sea after a partial boostback, 11 Jan 2019, Block 5):
    - Entry burn, 337–353 s: from 1,268 m/s at 45.6 km to 846 m/s at 31.2 km.
    - At the landing-burn start (404 s): 279 m/s at 4.2 km.

---

## Disagreements (most serious first)

### 1. First-stage mass at separation: 28 t "empty" in two worked examples, but tens of tonnes more in the recovery lessons
Severity: 2, a contradiction between lessons, and it sits in worked examples. Sureness: high that the places conflict for a booster that is recovered; medium on which fix is best.

**Where it appears**

The 28 t at separation:
- `content/01-mechanics/04-momentum-impulse.md`, near line 169: "At separation the first stage (about 28 t, which is its empty structure with a little propellant still aboard)". The example goes on: "The second stage is more than four times as heavy".
- `content/05-structures/09-mechanisms.md`, near line 92, in the example titled "Separating a stack the size of a Falcon 9": "At first-stage cutoff a stage of $28\,\text{t}$ separates from a $130\,\text{t}$ upper stage". Near line 100: "the empty booster does nearly all the backing away".
  - The same lesson, near line 25, gives 28 t at landing too: "On a reusable booster the legs lie folded against the body all the way up, and then have to take the landing of a 28 t stage."
  - So one booster weighs 28 t both at separation and at touchdown, yet it has to burn its boostback, entry and landing propellant in between.

The recovery figures:
- `content/11-gnc/08-booster-recovery.md`, near line 286: "So about 40 t of extra mass at separation costs 5.3 t of payload". The reserve it implies is 41 t, so the stage is about 67 t at separation.
- `content/14-capstone/01-falcon9-case-study.md`, near line 308: "the answer was that about 40 t more must still be aboard stage 1".
- booster-recovery, problem `boostback-propellant`, as rendered: "At separation a booster of mass $65\,\text{t}$ is moving at $1700\,\text{m/s}$". The mass ranges over 65–80 t.
- The recovery simulation starts the ship case at 25.6 + 26 = 51.6 t and the return-to-site case at 25.6 + 44 = 69.6 t.
- 28 t is the landing mass: AUTHORING §9 has "A landing first stage is ≈ 28 t."

**Which is right**
- 28 t (25.6 t dry plus residuals) is right only for a booster that is thrown away.
- On a flight that recovers it, which is nearly every Falcon 9 flight, the course's own figures put the stage at about 45–70 t at separation.
- The arithmetic in both examples is right for 28 t:
  - Momentum example: 28/154.5 = 0.181 and 126.5/154.5 = 0.819.
  - Mechanisms example: μ = 23.04 t; E = 25.9 kJ; 172.8 kN in total, 43.2 kN each; 0.27 and 1.23 m/s.

**Replacements (recommended: keep 28 t, say the booster is thrown away; no numbers change)**
- momentum-impulse, near line 169. Replace "At separation the first stage (about 28 t, which is its empty structure with a little propellant still aboard)" with:
  > "At separation on a flight that throws the booster away, the first stage (about 28 t, which is its empty structure with a little propellant still aboard)"
- mechanisms, near line 92. Replace "At first-stage cutoff a stage of $28\,\text{t}$ separates from a $130\,\text{t}$ upper stage" with:
  > "At first-stage cutoff on a flight that expends the booster, a stage of $28\,\text{t}$ separates from a $130\,\text{t}$ upper stage"

**Alternative: model a booster that will be recovered, at 60 t**
- momentum:
  - Replace "about 28 t, which is its empty structure with a little propellant still aboard" with "about 60 t, its empty structure plus the propellant it keeps for the trip home".
  - Replace "The second stage is more than four times as heavy" with "The second stage is twice as heavy".
  - New values: $v_2 = \frac{60}{186.5} \times 1 \approx 0.32\,\text{m/s}$ and $v_1 \approx -0.68\,\text{m/s}$.
- mechanisms:
  - $\mu = 60\times130/190 = 41.1\,\text{t}$.
  - $E = \tfrac12(41{,}100)(1.5)^2 = 46.2\,\text{kJ}$.
  - $E/s = 46.2\,\text{kJ}/0.15\,\text{m} = 308\,\text{kN}$, so about $77\,\text{kN}$ for each pusher. The push still takes 0.2 s.
  - $v_2 = 60/190 \times 1.5 = 0.47\,\text{m/s}$, and the booster goes back at $1.03\,\text{m/s}$.
  - "So the heavy upper stage hardly notices, and the empty booster does nearly all the backing away" becomes "So the upper stage takes about a third of the separation speed, and the booster does most of the backing away."

### 2. Speed and height when the landing burn lights: about 300 m/s (aero-forces) against about 0.4 km/s (booster-recovery's simulation), and "a kilometer or two up" (landing-guidance)
Severity: 2, a contradiction between lessons, and 4 for landing-guidance's height, which is off from the real value by more than 5%. Sureness: medium, from two flights of telemetry (2017 and 2019).

**Where it appears**
- `content/04-flight/02-aero-forces.md`, near line 30: "by the time it's a few kilometers above the sea it's down to roughly 300 m/s".
- The same file, near line 288: "so it's still doing roughly 300 m/s when the landing burn starts". Near line 295: "The figure shows this."
  - But the `terminal-fall` figure at its defaults (β = 2,700, 1,200 m/s from 60 km) gives 557 m/s at 4 km, 492 m/s at 3 km and 326 m/s at the ground.
- `content/11-gnc/04-powered-descent.md`, near line 33: "falls through the lower atmosphere at a couple of hundred meters per second". Near line 226: "A $28\,\text{t}$ Falcon 9 stage falls at $250\,\text{m/s}$". The problems use 180–300 m/s.
- `content/11-gnc/05-landing-guidance.md`, near line 30: "When a Falcon 9 first stage lights its landing burn, it's a kilometer or two up, falling at a couple of hundred meters per second". Its figure starts "1.5 km up and falling at 200 m/s".
- `content/11-gnc/07-lab-landing.md`, near line 42: "The booster is 2,500 m up and falling at 200 m/s with its engine off". This is a game start state, so it is fine.
- `content/11-gnc/08-booster-recovery.md`, near line 137: "in the simulation the speed drops from about 1.4 km/s to about 0.4 km/s with the engines off."
  - In the simulation the landing burn lights at 431 m/s, 3.7 km up, on the ship landing.
  - On the return-to-site landing it lights at 614 m/s, 5.5 km up.

**Which is right**
- Telemetry puts ignition at about 0.3 km/s, about 4–5 km up:
  - CRS-12: 318 m/s at 4.7 km.
  - Iridium NEXT-8: 279 m/s at 4.2 km.
- At 1–2 km, well into the burn, the real stages were doing 140–190 m/s.
- So aero-forces and powered-descent are right.
- Booster-recovery's 0.4 km/s and the terminal-fall figure are too fast.
  - Both hold C_D constant: 1.0 in aero-forces (β = 2,700) and 1.2 in the simulation (β ≈ 2,470).
  - From CRS-12's real entry-burn cutoff (863 m/s at 35.9 km), the terminal-fall model with β = 2,700 gives 478 m/s at 4.7 km against the real 318 m/s.
  - Matching the real fall needs β ≈ 1,700 kg/m². β = 1,700 gives 314 m/s at 4.7 km and 516 m/s at 9 km, against the real 318 and 465.
  - So the real stage has more drag through the supersonic part of the fall than a constant subsonic C_D allows.
- Landing-guidance's "lights its landing burn, it's a kilometer or two up" is about 2–3× too low for ignition, but it does describe the stage partway through the burn.

**Replacements**
- booster-recovery, near line 137. After "in the simulation the speed drops from about 1.4 km/s to about 0.4 km/s with the engines off." add:
  > "(The simulation holds the drag coefficient fixed. A real booster has more drag at supersonic speeds, and it's down to about 0.3 km/s when its landing burn lights.)"
- aero-forces, near line 295. After "The figure shows this." add one sentence, or put it in the caption:
  > "It holds $C_D$ at its low-speed value, though, so its booster is still near 500 m/s a few kilometers up. A real one has more drag at supersonic speeds, and it's down to about 300 m/s by the time it's four or five kilometers up."
- landing-guidance, near line 30. Replace "When a Falcon 9 first stage lights its landing burn, it's a kilometer or two up, falling at a couple of hundred meters per second," with:
  > "When a Falcon 9 first stage is a kilometer or two up on its landing burn, it's still falling at a couple of hundred meters per second,"
  - This keeps the figure's start (1.5 km, 200 m/s) consistent.
  - Alternative: "When a Falcon 9 first stage lights its landing burn, it's about four kilometers up, falling at about 300 m/s,".

### 3. Entry-burn Δv on a return to the launch site: 0.25 km/s (simulated, then stated as fact in the recap) against about 0.5 km/s for a real flight, and the simulated burn lasts about 4 s against the glossary's 15–30 s
Severity: 4, a real-world value off by more than 5%. Sureness: medium (one real return-to-site flight, 2017).

**Where it appears**
- booster-recovery, near line 71, in the table headed "Rough Δv (simulated)": "| Entry | 3 | cut speed before the dense air | ≈ 0.25 (RTLS) – 1 km/s (ship) |".
- booster-recovery recap, near line 368: "entry (about 0.25–1 km/s)". This states the simulated value as a general fact.
- `content/11-gnc/glossary-gnc-2.yaml`, entry-burn: "On Falcon 9 it uses three engines for roughly 15–30 s".
- The simulation's return-to-site entry burn lasts 3.6 s and takes 251 m/s, from 1,217 to 999 m/s, because `entryEnd: 1_000` stops it at 1,000 m/s. The ship-landing entry burn lasts 16.1 s and gives about 1.0 km/s.
- capstone: "an entry burn, which is a few hundred m/s and can be up to about 1 km/s". This is fine.

**Which is right**
- CRS-12's return-to-site entry burn lasted 14 s and took the speed from 1,229 m/s to 863 m/s while falling from 49.8 km to 35.9 km.
  - The path was about 71° below the horizontal, so gravity along it added about 9.2 m/s² × 14 s ≈ 128 m/s.
  - Engine Δv ≈ 366 + 128 ≈ 0.49 km/s.
- Iridium NEXT-8: 16 s, from 1,268 to 846 m/s, so ≈ 0.55 km/s.
- Starlink launch timelines list an entry burn of about 19 s (secondary source).
- So the glossary's duration is about right. The 0.25 km/s for a return to the launch site is about half the real value, and the simulated burn is about a quarter as long.

**Replacements**
- Recap, near line 368. Replace "entry (about 0.25–1 km/s)" with:
  > "entry (a few hundred m/s to about 1 km/s)"
  - This matches the capstone.
- The table is labelled "(simulated)" and can stay. Optionally add under it:
  > "A real return to the launch site spends more on its entry burn, about 0.5 km/s."
- Optional, in code, only if the author wants it: set the return-to-site `entryEnd` to about 860 m/s. That changes every return-to-site number the lesson quotes (29 t against 10 t, and so on), so it would need a re-run.

### 4. Size of the landing site: "a few meters across" (mechanisms) against a deck about 50 m wide everywhere else
Severity: 2, but a passing mention. Sureness: high.

**Where it appears**
- `content/05-structures/09-mechanisms.md`, near line 273: "to steer itself, with its engines off, to a landing site a few meters across".
- Against it:
  - `content/02-math/13-probability-noise.md`, near line 26: "an uncrewed barge whose deck is about 50 m wide".
  - landing-guidance, near line 30: "aiming for a deck roughly the size of a football field".
  - `content/11-gnc/01-gnc-architecture.md`, near line 31: "on a deck about the size of a football field".
  - `src/widgets/preflight/_anatomy-data.ts`, near line 102: "toward a landing deck smaller than a" [football pitch].

**Which is right**
- The landing decks are about 91 m × 52 m (300 × 170 ft), per Wikipedia's article on the drone ships.
- The landing accuracy is a few meters; the site itself is not.

**Replacement**
- Replace "to a landing site a few meters across" with:
  > "to a landing site a few tens of meters across"

### 5. Thrust-to-weight at minimum throttle "near empty": 1.35 in the powered-descent figure's caption against ≈ 1.2 (1.23) in the same lesson's text
Severity: 5. Both values are above 1 and both sums are right, but the same phrase carries two values. Sureness: high.

**Where it appears**
- `src/widgets/gnc/suicide-burn-lander.tsx`, lines 66–67, the caption: "The Falcon 9 stage cannot hover even at minimum throttle (<M>{`F_{min}/W = ${twMinLand.toFixed(2)}`}</M> near empty)".
  - `twMinLand = (L.Fmax * L.minThrottle) / (L.mDry * G0)` = 338,000/(25,600 × 9.80665) = 1.346, so it renders "1.35".
  - The figure is shown in `content/11-gnc/04-powered-descent.md`.
- powered-descent, near line 35: "The stage weighs $28{,}000 \times 9.81 = 275\,\text{kN}$". 338/275 = 1.23.
- Recap, near line 379: "A 28 t Falcon 9 stage on one Merlin at 40% has $F/W \approx 1.2$."
- `glossary-gnc-1.yaml`, hoverslam: "A nearly empty Falcon 9 first stage (about 28 t) ... $F/W \approx 338/275 \approx 1.2$".
- Also consistent: the lab's "about 1.15" at 30 t (338/294.3 = 1.149), and the throttling note's ≈ 300 kN, which gives 300/275 = 1.09.

**Replacement**
- In the caption, replace `</M> near empty)` with:
  > `</M> at its 25.6 t dry mass)`

---

## Notation

Nothing a reader would trip on.

- Exhaust velocity for the recovery burns: powered-descent uses $v_e = 282 \times 9.81 = 2{,}766\,\text{m/s}$ for the landing burn alone, at sea level. The capstone uses $2{,}942\,\text{m/s}$ (an average I_sp of 300 s) for the entry and landing burns together.
  - The two are consistent as modelling choices.
  - Using 2,766 m/s in the capstone would raise its 15.6 t reserve to 16.8 t.
  - No change is needed. If wanted, the capstone could add "(an average over the high entry burn and the sea-level landing burn)".

---

## Checked and consistent

**Masses and thrust**
- **Landing mass ≈ 28 t (weight 275 kN), 12 places:** §9; throttling; powered-descent (text, example, recap); landing-guidance; aero-forces; capstone; starship-flight; glossary-gnc-1; glossary-prop-3; anatomy widget; mechanisms near line 25.
  - Ignition masses of 30 t (lab and lab model) and 32 t (lander and landing widgets) are 25.6 t dry plus 4–6 t of propellant, so they fit.
- **Merlin minimum throttle ≈ 40% (338 kN), T/W > 1, 12 places:** §9; throttling (table, text, and a note giving ≈ 300 kN at sea level); powered-descent; landing-guidance; starship-flight; lab; newtons-laws; nozzle-flow; nozzle-performance; glossary-gnc-1; glossary-prop-3 ("roughly 300 to 340 kN"); four widgets. T/W runs from 1.09 to 1.35 depending on the mass and thrust used, always above 1.
- **25.6 t dry includes the legs ("landing legs included", staging), 3 places:** this, with "legs and grid fins weigh a few metric tons" (booster-recovery, capstone), agrees with "an expended booster can fly without them" (capstone). Real legs weigh under 2,100 kg for all four (Wikipedia).

**Engines and hardware**
- **Engines per burn, 7 places:** three for boostback and entry; one for landing, sometimes three at first. Booster-recovery (text, table); glossary-gnc-2 ×3; powered-descent; anatomy widget. The throttling lesson's "three or four times in a flight" also fits. Real: JCSAT-14 (2016) used a three-engine landing burn (Wikipedia).
- **Four grid fins, titanium, 6 places:** booster-recovery; mechanisms ×2; materials; glossary-struct-2; anatomy widget. Real: forged titanium, tested in June 2017, on every Block 5 since May 2018 (Wikipedia). No fin size is quoted anywhere.
- **Four legs, 1 place:** anatomy widget only. The legs are described as folding flat and carrying crush cores (mechanisms), which fits.

**Trajectory**
- **Staging at ≈ 65–70 km and ≈ 1.6–2.3 km/s, 7 places:** booster-recovery; gnc-architecture; capstone ("about 2 km/s"); preflight lesson; glossary-anatomy; flight-profile.svg; recovery simulation. Real: CRS-12 was at 1,656 m/s and 60.9 km at engine cutoff.
- **Separation ≈ 3 s after engine cutoff, 2 places:** preflight; anatomy widget.
- **Apogee ≈ 100–140 km, 1 place:** booster-recovery. The simulation gives 124.5 and 139.8 km.
- **Entry burn starts between ≈ 70 and 40 km, 1 place:** booster-recovery. The simulation lights it at 55 km. Real: it lit at 49.8 and 45.6 km; Wikipedia gives about 70–40 km.
- **Entry-burn duration "roughly 15–30 s", 1 place:** glossary. Real: 14 s, 16 s and about 19 s (see disagreement 3 for the Δv).
- **Engines off "a minute or more" between entry and landing burns, 1 place:** booster-recovery near line 168. Real: 49 s and 51 s, so "about a minute" would be exact. Not worth changing.
- **Landing-burn Δv ≈ 0.5 km/s, 4 places:** booster-recovery ×2; capstone; starship-flight. The simulation gives 0.50–0.54 km/s. Real: about 0.3 km/s plus g × 26–33 s, minus drag, comes to about 0.5–0.6 km/s.
- **Touchdown at about 1–2 m/s, 1 place:** mechanisms. Real: CRS-12's last data point was 2.2 m/s. The lab's "under 4 m/s" and the widget's 3 m/s are game limits.
- **Ship stationed several hundred km downrange, 5 places:** booster-recovery; gnc-architecture; glossary-gnc-2; probability-noise; simulation (664 km). Real: 300–370 km typically, longer on high-energy flights (Wikipedia).
- **Deck ≈ 50 m wide or "a football field", 4 places:** all agree except mechanisms (disagreement 4). Real: 91 × 52 m.
- **Booster timeline, 2 places:** entry ≈ T+6:30, landing ≈ T+8:30, "about 8.5 minutes" (preflight, flight-profile.svg). Real Starlink touchdowns come at about T+8:12–8:40.

**Recovery cost**
- **Reserve ≈ 40 t and ≈ 0.13 t of payload per tonne, 7 places:** booster-recovery ×3; capstone ×2; starship-architecture ×2. Re-computed with the capstone model:
  - 41 t of reserve gives 17.46 t of payload: a loss of 5.34 t, or 0.130 t per tonne.
  - 15.6 t gives 20.50 t: a loss of 2.30 t, worth 274 m/s.
  - The model also gives 0.853 t of payload per 100 m/s.
  - glossary-capstone-1's "about 0.1 for Falcon 9 and Starship" rounds 0.13 and 0.08.
- **Payload 22.8 / 17.5 t, "roughly a quarter", 4 places:** §9; booster-recovery; glossary-capstone-1; anatomy widget. (22.8 − 17.5)/22.8 = 23%.
- **Boostback ≈ 1.5–2 km/s, 4 places:** booster-recovery text, table and recap; glossary. 1.26 + 0.33 ≈ 1.6; the simulation gives 1,656 m/s.

**Heating and arithmetic**
- **Heating scaling, 2 places:** (2/3)³ = 0.30, "more than half" (glossary); 0.6³ = 22% (booster-recovery). With the entry burn off, the simulation gives ×2.87 on dynamic pressure and ×4.58 on heating index ("about threefold", "four- to fivefold").
- **Powered-descent arithmetic, 4 checks:**
  - 1,534 m, 12.3 s.
  - 13.8 km, 110 s, 1,330 m/s, 17 t.
  - 1,882 m.
  - The strip figure.

**History and records**
- **Landing history, 4 events:** lab-landing has January 2015 (hard landing), April 2015 (landed, then tipped over), December 2015 (on land) and April 2016 (at sea). These are CRS-5, CRS-6, ORBCOMM-2 on 21 Dec 2015 local time and CRS-8 on 8 Apr 2016 (Wikipedia).
- **2012 engine loss on ascent, 1 place:** tvc-control. This was CRS-1.
- **Reuse, 2 places:** "more than thirty" flights (booster-recovery "some boosters"; fatigue-fracture "individual boosters"), and Block 5 designed for about ten flights.
  - B1067 had flown 37 times as of August 2026, the latest record the sources show.
  - Spaceflight Now reported a third booster reaching 30 flights by late 2025.

**Falcon Heavy and Dragon**
- **Falcon Heavy, 2 places:** "three Falcon 9 cores side by side" (staging) and the parallel-staging glossary. Qualitative only; no Falcon Heavy number appears anywhere in the course.
- **Dragon, 3 places:** a PICA-X heat shield that has to be "replaced or rebuilt" (all in thermal-protection). Crew Dragon's shield is reported as "PICA-X v3". No other Dragon fact appears anywhere.
- **Not in the course:** no landing-site names, ship names, booster serial numbers or first-reflight dates, so there is nothing to date-check there.

---

## Single-place errors noticed

- **booster-recovery, near line 135:** "Peak heating and peak dynamic pressure come tens of kilometers up".
  - The lesson's own simulation has peak dynamic pressure at 9.7–11 km and peak heating index at 15–18 km.
  - CRS-12's peak dynamic pressure, from telemetry, came at about 11 km.
  - Suggested replacement: "come ten to twenty kilometers up".
- **aero-forces, near line 295:** "The figure shows this." The figure's booster is near 500 m/s at a few kilometers, not 300. Covered under disagreement 2.
- **booster-recovery problem `boostback-propellant`:** at the corner of its ranges (65 t, 1,900 m/s at 30°, 500 m/s return), m_f = 65 e^(−2145/2950) = 31.4 t.
  - That leaves about 5.5 t over the "about 26 t empty" stage for entry and landing, which need about 10 t in the simulation.
  - The problem doesn't claim the stage lands, so this is harmless. A `require: mf > 34` would keep every variant plausible.

---

## Could not settle

- **Current Starlink-style ship landings, 2024–26:** the real entry-burn Δv and the speed at landing-burn ignition. My telemetry is from 2017 (CRS-12) and 2019 (Iridium NEXT-8). Recent webcast telemetry would confirm or move the ≈ 1 km/s ship entry-burn figure and the ≈ 0.3 km/s ignition speed.
- **The real recovery reserve at separation (ship landing and return to site):** it is not published. The course's ≈ 40 t is a back-calculation and is labelled as such.
- **How many boosters had passed 30 flights by December 2026:** "some boosters" is very likely right (B1067 at 37; at least three had reached 30 by late 2025), but I found no count of boosters above 30.

**Sources**
- https://raw.githubusercontent.com/shahar603/Telemetry-Data/master/SpaceX%20CRS-12/JSON%20STREAMING/stage1%20raw.json and `.../SpaceX%20CRS-12/JSON/events.json`
- https://raw.githubusercontent.com/shahar603/Telemetry-Data/master/Iridium%20NEXT%208/JSON%20STREAMING/stage1%20raw.json and `.../Iridium%20NEXT%208/JSON/events.json`
- https://en.wikipedia.org/wiki/Autonomous_spaceport_drone_ship (deck size, downrange distances)
- https://en.wikipedia.org/wiki/SpaceX_reusable_launch_system_development_program (grid fins, legs, first landings, three-engine landing burn)
- https://en.wikipedia.org/wiki/List_of_Falcon_9_first-stage_boosters (B1067 at 37 flights)
- https://spaceflightnow.com/2025/08/27/live-coverage-record-breaking-30th-flight-for-spacex-falcon-9-booster-as-it-launches-starlink-satellites/
- https://www.spacelaunchschedule.com/launch/falcon-9-block-5-starlink-group-17-18/ (entry burn about 19 s; secondary)
- https://www.teslarati.com/spacex-crew-dragon-heat-shield-reentry (PICA-X v3)
