# Falcon 9 as a launch vehicle, on the way up: consistency check

Slice: Falcon 9 on ascent. That covers vehicle and stage masses, thrust, Isp, engines, burn times, MECO and staging, Max-Q,
SECO, payload, Δv and losses, the landing reserve as an ascent mass budget, versions and prices.
Repository: `.`. I only read it and changed no file. The one repo command I ran was
`bun scripts/content.ts sample falcon9-case-study --problem forward-recovery-cost --n 2`. Arithmetic was done in a
scratch calculator (`python3 -I`), which uses no repo code.
Status: complete (19 December 2026).

## Disagreements

### 1. Payload cost of a landing reserve: a graded problem disagrees with the worked text it follows, for the same inputs

**Fact:** the payload lost when a Falcon 9 booster keeps enough propellant for 1.3 km/s of entry and landing burns.
The landing mass is 28 t and v_e = 2,942 m/s, which gives a reserve of m_r ≈ 15.6 t.

- `content/14-capstone/01-falcon9-case-study.md` (near line 328): "It's about 20.5 t, so by this reckoning recovery costs about **2.3 t** of payload."
- same file (near line 334), the hand check: "At about 0.85 t of payload per 100 m/s, that's 2.3 t again."
- same file, problem `forward-recovery-cost` (near lines 340–372): "dvr: {range: [900, 1700], step: 100}". The prompt says "Treat the total ideal Δv as fixed. Use the expendable stage-1 burnout mass of $159.9\,\text{t}$". The answer is checked with "tolerance: 0.04". The solution says "or ${{per:2}}$ t for every metric ton of reserve, close to the rule of 1/7 to 1/8 from booster recovery."

**Arithmetic.** I evaluated the problem's own `derived:` formulas at dvr = 1300, which is one of its allowed variants:

- m_r = 15.56 t
- Δv_lost = 273.2 m/s
- R = 5.429
- P = 20.27 t
- graded answer: **2.53 t**

The accepted band at 4% is 2.43–2.63 t. The lesson's own figure, 2.3 t, falls outside it, and so does its hand-check method: 273 m/s × 0.85 t per 100 m/s = 2.32 t. So a learner who copies the method of the section they just read is marked wrong.

`sample` prints the same pattern for dvr = 1600:

- the problem's answer is 3.19 t;
- the text's method gives 351 m/s × 0.0085 = 2.98 t, which is 6.6% low and rejected.

**Why the two differ.** The problem holds stage 1 at its expendable masses (570.9 t, and 159.9 t + m_r at burnout) while the payload shrinks. The workbook re-solves the whole stack, so stage 1 gets lighter too. In the problem's model the payload sensitivity is 0.98 t per 100 m/s:

dP/dΔv₂ = −107.5/(R−1)² × R/3,413 at R = 5.011.

The text uses 0.85 t per 100 m/s.

Over the problem's range, the problem's own result is 0.156–0.168 t per metric ton of reserve (about 1/6). That is outside the "1/7 to 1/8" (0.125–0.143) the solution calls "close".

**Which is right:** the workbook figure, 2.3 t, which models the whole stack. The problem's simplification is legitimate but unlabeled. Confidence: high (arithmetic).

**Replacements** (all in the case-study file):

- Prompt. Replace "Treat the total ideal Δv as fixed. Use the expendable stage-1 burnout mass of $159.9\,\text{t}$ and the expendable stage-2 Δv, $3{,}413 \ln(134.3/26.8)$." with:
  "Treat the total ideal Δv as fixed and keep stage 1 at its expendable masses: use the expendable stage-1 burnout mass of $159.9\,\text{t}$ and the expendable stage-2 Δv, $3{,}413 \ln(134.3/26.8)$. (This comes out a little above the workbook's figure, because the workbook lets stage 1 get lighter along with the payload.)"
- Solution. Replace "So the payload lost is $22.8 - {{P:3}} = {{loss:2}}\,\text{t}$, or ${{per:2}}$ t for every metric ton of reserve, close to the rule of 1/7 to 1/8 from booster recovery." with:
  "So the payload lost is $22.8 - {{P:3}} = {{loss:2}}\,\text{t}$, or ${{per:2}}$ t for every metric ton of reserve. That's a little more than the workbook gives, because here stage 1 keeps its expendable masses while the payload shrinks. It's also more than the 1/7 to 1/8 from booster recovery, which is an average over a 40 t reserve, and the first metric tons cost the most."
- Optional: `tolerance: 0.1` would also accept the text's method. At dvr = 900 it would only just pass (it comes out 9.96% low).

(This item sits next to the "Falcon recovery" reader's area. It is reported here because it is the reserve as an ascent mass budget.)

### 2. Ideal Δv of Falcon 9 with a 15 t payload: 10.3 km/s in staging, 10.5 km/s in the ascent lab, whose prerequisite is staging

- `content/03-propulsion/05-staging.md` (near line 161): "Add the two and we get about $10.3\,\text{km/s}$, close to the guess". This uses (near line 145) "so $v_{e1} \approx 2{,}900\,\text{m/s}$ (about 296 s) is an average over the burn". The front-matter notes (near line 27) also say "(≈ 10.3 km/s ideal; ≈ 9.2 km/s at the 22.8 t expendable payload)".
- `content/04-flight/07-lab-ascent-sim.md` (near line 23): "what the two stages can do, and it says about 10.5 km/s of $\Delta v$". Its `prereqs:` lists `ascent-trajectories` and `staging`.

**Arithmetic**, with the stage-2 Δv the same in both (3,413 ln(126.5/19) = 6,470 m/s):

| First-stage v_e | Stage-1 Δv | Total |
|---|---|---|
| 2,900 m/s (staging's average) | 2,900 ln(563.1/152.1) = 3,796 m/s | 10,266 m/s |
| 311 s × 9.80665 = 3,050 m/s (vacuum) | 3,992 m/s | 10,462 m/s |

**Which is right:** both are. The lab must use vacuum Isp, because it books the nozzle's back-pressure loss separately, and its own problems say "$I_{sp,vac} = 311\,\text{s}$". But it doesn't say why its figure differs from the one the learner just computed. Confidence: high.

**Replacement, lab line 23:** "Put a 15-metric-ton payload on a Falcon 9 and ask the [[rocket-equation|rocket equation]] what the two stages can do with their engines' vacuum $I_{sp}$, and it says about 10.5 km/s of $\Delta v$ (10.3 with the averaged first-stage figure the [staging](lesson:staging) lesson used)."

### 3. Payload cost per metric ton kept in stage 1 at staging: "0.13 t" (1/7 to 1/8) against 0.15–0.17 t in the course's own model

Places that state 0.13 or 1/7 to 1/8 as the cost of "a metric ton":

- `content/11-gnc/08-booster-recovery.md` (near line 286): "roughly **0.13 t of payload per metric ton kept in stage 1**". This one is correct as derived, as the average over its back-solved reserve: 5.3/40.6 = 0.131.
- same file (near line 290): "On Falcon 9, a metric ton carried to staging costs roughly 1/7 to 1/8 of a metric ton of payload."
- same file (near line 370): "On Falcon 9 that is roughly 0.13 t of payload per metric ton at staging"
- `content/14-capstone/01-falcon9-case-study.md` (near line 426): "a metric ton kept at staging costs about 0.13 t." The front-matter notes (near line 30) also say "≈ 0.13 t per metric ton at staging".
- `content/14-capstone/02-starship-architecture.md` (near line 74): "On Falcon 9 a metric ton kept aboard at staging cost about 0.13 t of payload."
- same file (near line 220): "each metric ton kept aboard at staging costs about 0.13 t of payload, as on Falcon 9."

Places that give a different figure:

- The case study's body: 2.3 t for its 15.6 t reserve (item 1), which is **0.147 t/t**.
- The `forward-recovery-cost` problem: **0.156–0.168 t/t**.
- The case study's own derivative (near line 179): "at 115 m/s per metric ton that's about 0.11 t of payload". A metric ton of reserve costs stage 1 2,942/159.9 = 18.4 m/s, so 18.4/115 = **0.160 t** of payload.
- The full model (workbook equations, `_cap1-model.ts`), as average cost per metric ton for a reserve of a given size:

| Reserve | Average cost |
|---|---|
| first metric ton | 0.160 t/t |
| 15.6 t | 0.147 t/t |
| 30 t | 0.137 t/t |
| 40.6 t | 0.131 t/t |

**Which is right:** 0.13 is right only as the average over a reserve of about 40 t. The first tonnes cost about 0.16 t, and the case study's own reserve costs about 0.15 t. Severity: low (passing mentions), except that the graded problem in item 1 tells the learner its 0.16 is "close to" 1/7 to 1/8. Confidence: high (arithmetic).

**Replacements:**

- Case study recap (line 426): replace "a metric ton kept at staging costs about 0.13 t." with "a metric ton kept at staging costs about 0.13 to 0.16 t, less per metric ton the more is kept."
- Booster recovery rule (line 290): replace "On Falcon 9, a metric ton carried to staging costs roughly 1/7 to 1/8 of a metric ton of payload." with "On Falcon 9, a metric ton carried to staging costs roughly 1/6 to 1/8 of a metric ton of payload, the first few metric tons the most."
- Starship lines 74 and 220 can stay ("about 0.13 t" as the Falcon 9 average). The Starship checker should confirm the baseline value in line 220 on its own.

### 4. Stack mass at first-stage burnout: the vibrations example contradicts its own liftoff mass

- `content/05-structures/07-vibrations-modes.md` (near line 154): "The vehicle is $L = 70\,\text{m}$ long and has a mass of $549\,\text{t}$ at liftoff."
- same file (near line 158): "At burnout the stack has a mass of about $155\,\text{t}$" and "$0.70\sqrt{549/155} = 1.3\,\text{Hz}$".
- `content/01-mechanics/03-newtons-laws.md` (near line 162): "leaving about 138 t of vehicle: the empty first stage, the second stage and the payload." Near line 178: "It fell from 549 t to 138 t, a factor of four".
- For comparison, the other burnout masses are explained by their payloads:
  - `content/03-propulsion/05-staging.md` (near line 157): "m_{f1} = 25.6 + 126.5 = 152.1\,\text{t}", with 15 t of payload and 563.1 t at liftoff;
  - the case study: 159.9 t, with 22.8 t of payload and 570.9 t at liftoff.

**Arithmetic.** 549 − 411 = 138 t. The 155 t matches the 17.5 t recovered-payload stack (25.6 + 111.5 + 17.5 = 154.6 t), but this example starts at 549 t. With 138 t, f = 0.70 √(549/138) = 1.40 Hz. No other place cites 1.3 Hz.

**Which is right:** 138 t. Confidence: high.

**Replacement, vibrations line 158:** "At burnout the stack has a mass of about $138\,\text{t}$, the stiffness hasn't changed, and since $f_1 \propto m^{-1/2}$ the frequency has gone up to $0.70\sqrt{549/138} = 1.4\,\text{Hz}$."

**Newton's laws, optional.** 138 t minus the stages (25.6 + 107.5 + 4) leaves 0.9 t of payload. That is a consequence of the 549 t published figure, and the anatomy lesson already flags the mismatch, so it can stay. If changed: "leaving about 138 t of vehicle: the empty first stage, the second stage and a light payload."

The end-of-burn g-loads differ for stated reasons, so they need no change:

- Newton's laws: "The figure shows about 5.6 g at 100% burned", from sea-level thrust and 138 t;
- case study: "That's **5.2 g** if nothing throttles back", from vacuum thrust and 159.9 t.

### 5. First-stage burn time: "about 160 s" in two places, "about 150 s" or "two and a half minutes" in about nine

"About 160 s":

- `content/03-propulsion/04-delta-v-budgets.md` (near line 182): "The real stage burns for about 160 s, so the model is giving us a sensible figure."
- `content/03-propulsion/glossary-prop-1.yaml` (`burn-time`, near line 200): "A Falcon 9 first stage burns for about 160 s, and its second stage for about six minutes."

"About 150 s" or "two and a half minutes":

- `content/01-mechanics/01-units-estimation.md` (near line 247): "lasts about $411 / 2.8 \approx 150\,\text{s}$, and that's the two and a half minutes to MECO"
- `content/00-preflight/02-anatomy-of-a-rocket.md` (near line 206): "you get about 150 s, close to the 2.5 minutes to MECO". Near line 63: "About T+2:30 is MECO, main engine cutoff."
- `content/00-preflight/glossary-anatomy.yaml` (near line 31): "it comes about two and a half minutes after liftoff"
- `content/14-capstone/01-falcon9-case-study.md` (near line 427): "stage 1 burns for about 150 s and can reach about 5 g". Its burn-time table gives 149 and 152 s.
- `content/04-flight/06-ascent-trajectories.md` (near line 27): "by the time the first stage shuts down, two and a half minutes after liftoff"
- `content/04-flight/01-atmosphere.md` (near line 30): "by the time its first stage shuts down, about two and a half minutes after liftoff"
- `content/04-flight/07-lab-ascent-sim.md` (near line 73): "given that it burns for about 152 s?"

**Evidence.** At full thrust, 411 t lasts 149 s (7,607 kN, 282 s) or 152 s (8,226 kN, 311 s). SpaceX's old spec, as quoted in the Falcon 9 Full Thrust infobox, gives 162 s (https://en.wikipedia.org/wiki/Falcon_9_Full_Thrust, citing SpaceX's 2012 Falcon 9 page). Recent Starlink timelines put MECO at T+2:25–2:27 and separation at T+2:29–2:31. SpaceX's SL2-4 page says "00:02:27 … MECO", "00:02:31 … separate"; I got this from search-result text, because the page is JavaScript and could not be fetched.

**Which is right:** "about 150 s / two and a half minutes" is what the course computes and what flights show today. 160 s is the older spec. Severity: low. Confidence: medium.

**Replacements:**

- delta-v-budgets, line 182: "The real stage shuts down about two and a half minutes after liftoff, so the model is giving us a sensible figure." The model there gives 154 s.
- glossary-prop-1, line 200: "A Falcon 9 first stage burns for about two and a half minutes, and its second stage for about six minutes."

### 6. Stage-1 state at MECO: the lab's "healthy" hand-over is faster than the real Falcon 9 in the lesson just before it, with no reason given

- `content/04-flight/07-lab-ascent-sim.md` (near line 133): "A healthy design hands over at roughly 65 to 90 km, at 2.7 to 2.9 km/s, and 18 to 35° above the horizon."
- `content/04-flight/06-ascent-trajectories.md` (near line 27): "it's traveling at about $2$ to $2.5\,\text{km/s}$ on a path inclined only 30 to 40 degrees". The timeline (near line 251) says "| about 2 min 30 s | Stage-1 shutdown at roughly 70 km and 2 to 2.5 km/s |".
- These agree with the real-flight figures:
  - `content/00-preflight/02-anatomy-of-a-rocket.md` (near line 63): "moving at about 2.2 km/s"
  - `content/00-preflight/glossary-anatomy.yaml` (near line 31): "about 70 km altitude and about 2 km/s"

**Which is right:** both. The lab's stage burns all 411 t (its own problem, near line 170, says "At MECO the 411 t of first-stage propellant is gone"). A real recovered booster keeps tens of metric tons back. The lab mentions Earth's rotation but not this. Severity: low. Confidence: high.

**Replacement:** after the lab sentence above, add: "That's faster than the 2 to 2.5 km/s of a real Falcon 9 in [ascent trajectories](lesson:ascent-trajectories), because this first stage burns all 411 t and keeps nothing back to land."

### 7. What the 25.6 t first-stage dry mass contains: legs and grid fins included, or extra?

Included:

- `content/03-propulsion/05-staging.md` (near line 56): "| Falcon 9 first stage, landing legs included | 25.6 | 411 |"
- `content/05-structures/06-vehicle-loads.md` (near line 386): "Stage 1 has to carry landing legs, grid fins and nine engines, which is why its figure is higher."
- Also used for a stage that lands, which therefore has legs:
  - `content/11-gnc/07-lab-landing.md` (near line 33): "It weighs 30 t when the engine lights, 25.6 t of dry stage and 4.4 t of propellant"
  - `content/11-gnc/08-booster-recovery.md` (near line 54): "a simulation of a point-mass booster over a round Earth, with drag, a 25.6 t dry mass"

Extra:

- `content/11-gnc/08-booster-recovery.md` (near line 286): "Not all of it is propellant, since the legs and grid fins add a few metric tons of dry mass". This reads the 41 t back-solve as if the model's 25.6 t (calibrated on the expendable 22.8 t) had no legs.

Neutral, and correct either way because they are about real flights: the case study (near line 420), "the legs and grid fins, is a few metric tons that an expended booster can leave behind", and `content/11-gnc/glossary-gnc-2.yaml` (near line 171), "imply a reserve of a few tens of metric tons plus the mass of legs and grid fins."

**Evidence.** The ~25.6 t figure traces to Spaceflight101's Falcon 9 v1.1/F9R overview: "Inert Mass ~23,100kg (F9R: ~25,600kg)". F9R is v1.1 plus four landing legs, a cold-gas attitude system and four grid fins. I got this from search-result text, because https://spaceflight101.com/spacerockets/?p=56 now returns 404. So the source supports "included".

**Which is right:** "included", with medium confidence. Severity: low.

**Replacement**, in booster-recovery line 286. Replace "Not all of it is propellant, since the legs and grid fins add a few metric tons of dry mass;" with:
"Some of the 5.3 t isn't the reserve's doing at all: the expendable flights behind the 22.8 t leave the legs and grid fins off, a few metric tons that our 25.6 t includes;"
The rest of the sentence is unchanged.

If the authors prefer "extra" instead, change these two places:

- staging line 56: "| Falcon 9 first stage | 25.6 | 411 | $25.6/(25.6 + 411) \approx 0.059$ |"
- vehicle-loads line 386: "Stage 1 has nine engines and the structure that carries their thrust, which is why its figure is higher."

## Notation

- **ε means two Falcon 9 quantities in Part 3.**
  - Structural coefficient: `content/14-capstone/06-capstone-design.md` (near line 146), "Falcon 9's second stage has $\varepsilon \approx 0.036$"; also staging's table.
  - Nozzle area ratio: `content/03-propulsion/08-nozzle-performance.md` (near line 362), "the Merlin Vacuum's large nozzle ($\varepsilon \approx 165$)".
  - Both glossary entries in `content/03-propulsion/glossary-prop-1.yaml` carry the alias "ε": `aka: ["ε", structural ratio]` (near line 232) and `aka: ["ε", nozzle expansion ratio, area ratio]` (near line 459).
  - Both are standard symbols, so this is a note, not a fix.
- **One ratio, two glossary entries, two precisions.**
  - `glossary-prop-1.yaml` `structural-coefficient`: "The Falcon 9's first stage has about 0.06 and its second about 0.04."
  - `content/05-structures/glossary-struct-2.yaml` `structural-mass-fraction`: "For the Falcon 9 it is about 6% for stage 1 and 3.6% for stage 2."
  - The two define the same ε = m_s/(m_s + m_p), and neither's `see:` lists the other.
  - Suggest adding each to the other's `see:`, and writing "about 0.036" for stage 2 in the propulsion entry.
- **The same table is written two ways.**
  - staging: "| Stage | Structure $m_s$ (t) | Propellant $m_p$ (t) | $\varepsilon$ |", with ε as 0.059 and 0.036;
  - vehicle-loads: "| Stage | $m_{struct}$ | $m_{prop}$ | $\varepsilon$ |", with ε as 5.9% and 3.6%.
  - Harmless; could be aligned.
- **Liftoff thrust-to-weight is ψ in one strand and T/W or F/W elsewhere.**
  - ψ: `content/03-propulsion/04-delta-v-budgets.md` (near line 168), "| Liftoff thrust-to-weight ratio, $\psi$ | about 1.4 |"; also the `burn-time` glossary entry.
  - `content/01-mechanics/glossary-mech-1.yaml` `thrust-to-weight-ratio` has "aka: [T/W, F/W]". Suggest adding "ψ" there.
- **Ideal-Δv total: 9,244 or 9,245 m/s.**
  - `content/11-gnc/08-booster-recovery.md` (near line 272): "So the total is $9{,}245\,\text{m/s}$."
  - Its displayed addends are 5,500 and 3,744, which sum to 9,244.
  - The case study (near line 82) says "Together that's $9{,}244\,\text{m/s}$ of ideal Δv." and the Starship lesson says 9.24 km/s.
  - Both round the same unrounded sum, 9,244.4–9,245.0. Optional fix in booster-recovery: "$9{,}244\,\text{m/s}$", then "$9{,}244 - 6{,}115 = 3{,}129\,\text{m/s}$". m_f stays 195.2 t and m_r stays ≈ 41 t.

## Checked and consistent

- Liftoff mass 549 t: about 14 places (§9, anatomy, its figure and widget, Newton's laws, thrust, vibrations, vehicle-loads, Starship figure, capstone design, the free-body widget).
  - 563.1 t (staging) and 570.9 t (case study) are explained where they appear.
- Height 70 m: 6 places. Diameter 3.66 m: about 15 places (3.7 m once in glossary-prop-3, which is the same figure rounded).
- First-stage propellant 411 t: about 20 places, including the ascent-lab model, the workbook and the anatomy data.
  - The gravity-turn widget is the exception (see the next section).
- First-stage dry mass 25.6 t: about 14 places. Second stage 107.5 t propellant and 4.0 t dry: about 14 and 12 places.
- Thrust:
  - 7,607 kN at sea level: about 16 places;
  - 8,226 kN in vacuum: 5 places;
  - second stage 981 kN: about 9 places;
  - 9 × 845 kN: 4 places.
- Isp 282 s and 311 s (first stage) and 348 s (second stage): about 10 places.
- Average first-stage Isp: 296 s (staging, Δv budgets) against 300 s (case study, booster recovery, workbook). The case study itself says 295 s is "just as easy to defend".
- Engines: 9 × Merlin 1D and 1 × Merlin Vacuum, 6 places.
- Structural coefficient 0.059 and 0.036: 6 places. Propellant share 94% and 96%: 5 places. Oxygen about 70% of the 411 t: 2 places.
- Thrust-to-weight:
  - liftoff 1.41 at 549 t and 1.36 at 570.9 t, with the difference explained in the case study: about 10 places;
  - upper stage 0.74 (22.8 t) and 0.79 (15 t): 4 places.
- Mass flow 2.7–2.8 t/s: 4 places (2.751 t/s, so both roundings are fair).
- Second-stage burn: 374 s computed and "about six minutes": 5 places. The flight-profile SVG says "about 6 minutes".
- Max-Q at about T+1:10 and about 12 km, 30–35 kPa, about 460 m/s, Mach 1.56, with the throttle-down mentioned: about 10 places across max-q, aero-forces, supersonic-shocks, glossary-flight-2, the anatomy lesson and SVG, the ascent timeline, Δv budgets and TVC.
- MECO at about T+2:30 and about 70 km: about 7 places. Staging speed 2–2.5 km/s: about 6 places, all except the lab (item 6).
  - Booster recovery's "1.6–2.3 km/s" spans the mission range.
  - The upper-stage-guidance widget starts at "80 km, 2.4 km/s, climbing at 20°". That sits between the two sets of figures: its speed matches ascent trajectories, and its altitude and angle match the lab.
- MECO to separation:
  - "about three seconds": anatomy, its widget, and the lab's 3 s coast;
  - 2:30 → 2:35 in the ascent-trajectories timeline;
  - real recent flights take 4 s.
  - All within "about".
- Fairing at about T+3 min: 4 places. SECO at T+8:40 or "about 8 to 9 min": 4 places.
- SECO speed: 7.8 km/s (anatomy, its glossary, the SVG) and 7.7 km/s (ascent trajectories, lab). This depends on the orbit; the LEO reference belongs to the constants checker.
- Payload 22.8 t expendable and about 17.5 t with a ship landing: about 15 places. "Recovery costs roughly a quarter": 2 places.
- Payload fraction: about 4%, 3–4% and 4.2%, in 4 places (22.8/549 = 4.15%).
- Ideal Δv 9,244 m/s or 9.2 km/s at 22.8 t: 6 places.
- Stage-2 Δv:
  - 6,470 m/s at 15 t;
  - 5,500 m/s at 22.8 t;
  - 6,115 m/s at 17.5 t;
  - in 5 places in all.
- Stage shares:
  - first stage 40% (3,744/9,244);
  - second stage "nearly two-thirds" and "about 6.5 of its 10 km/s" (6,470/10,266);
  - in 4 places in all.
- Back-solved reserve of about 40–41 t (my check: 40.6 t): 3 places.
- Payload sensitivities:
  - 0.85–0.87 t per 100 m/s: 3 places (full model: 0.853 for +100 m/s needed);
  - 0.11 t per second of first-stage Isp: 2 places;
  - dry-mass sensitivity "about 0.1" in glossary-capstone (13.25/115 = 0.115).
- Model losses: the lab's 1.48 km/s of losses on 9.44 km/s ideal (7.96 + 1.48 checks). Gravity loss for a vertical climb, g t_b ≈ 1.5 km/s: 3 places (lab, ascent trajectories, Δv budgets).
- The lab and case-study widgets really use the §9 numbers:
  - `src/widgets/labs/_ascent-model.ts`: 411,000 / 25,600 / 9 × 914 kN / 7,607 kN / 311 / 282 s, and 107,500 / 4,000 / 981 kN / 348 s;
  - `src/widgets/capstone/_cap1-model.ts`, `FALCON9`: 411 / 25.6 / 107.5 / 4.0 / 348, with an average first-stage Isp of 300;
  - the mass-stack SVGs agree.
- Upper-stage guidance (`_gnc1-ascent.ts`): `UPPER` m0 126.5 t (15 t payload), 107.5 t, 981 kN, 3,413 m/s, matching staging and the rocket-equation example.
- Versions and dates:
  - "Block 5" appears only in code comments and in the fatigue lesson (reuse, out of slice);
  - no conflicting years;
  - the 2012 engine-out, "In 2012 a Falcon 9 lost one of its nine first-stage engines during ascent and still delivered its primary payload to orbit." (TVC), is correct (CRS-1, October 2012) and appears in one place.
- Price: stated only in `content/13-systems/03-orbital-data-centers.md` ("Launch on a Falcon 9 at list price | a few thousand dollars"). No second place to compare.

## Single-place errors noticed

- **The gravity-turn widget is not the reference Falcon 9.**
  - `src/widgets/flight/_flight2-ascent.ts` (line 16) has "usable: 360_000, dry: 25_600 + 1_000". Line 70 adds "+ payload + 10_000".
  - So the first stage carries 370 t of propellant, not 411 t, and 26.6 t of dry mass. Liftoff comes to 508 t plus payload.
  - Its caption (`gravity-turn-ascent.tsx`, line 37) still says "approximate Falcon 9 figures", and the lesson calls it "a simplified Falcon 9".
  - If the light first stage is deliberate, to get a recovery-like MECO, say so in the caption: "(Non-rotating Earth, drag included, a lightened Falcon 9: 370 t of first-stage propellant, 10 t of it kept back.)"
  - Otherwise use 401_000 usable, which is 411 t less the 10 t kept, but the kick ranges would then need re-tuning.
- **The mechanisms example could say the stage is expended.**
  - `content/05-structures/09-mechanisms.md` (near line 92): "At first-stage cutoff a stage of $28\,\text{t}$ separates from a $130\,\text{t}$ upper stage".
  - 28 t is plausible for an expended stage (25.6 t plus residuals). For a recovered one, the course's own budgets give about 40–65 t at separation, and the reader has seen "Landing mass ≈ 28 t".
  - Suggest: "At first-stage cutoff an expended stage of about $28\,\text{t}$ separates from a $130\,\text{t}$ upper stage". No numbers change.
- **A rough mass at Max-Q.** `content/03-propulsion/04-delta-v-budgets.md` (near line 262) has "the deceleration it gives a vehicle of about 400 t at that moment".
  - At T+70 s the course's figures give about 356 t without the throttle-down and about 385 t with it.
  - The conclusion (about 0.4 m/s², a twenty-fifth of g) is unaffected, so leave it.

## Could not settle

- **The real first-stage dry mass.**
  - The course uses 25.6 t everywhere. By its apparent origin (Spaceflight101), that is a v1.1-era estimate for the leg-equipped F9R, then paired in §9 with the later 411 t propellant load.
  - The Falcon 9 Full Thrust infobox gives 22,200 kg, citing Espace & Exploration No. 39 (2017).
  - SpaceX publishes neither figure. If 22.2 t is right, §9 is about 15% high, which would raise every computed ideal Δv by about 45 m/s at 22.8 t. I did not change the assessment of any lesson on this basis.
- **Payload with a ship landing.**
  - §9 and about 15 places use about 17.5 t. The Full Thrust infobox now gives 18,500 kg "reusable", citing Everyday Astronaut (2024). SpaceX lists only the expendable 22,800 kg.
  - If 18.5 t were adopted, the back-solved reserve would fall from 40.6 t to 31.6 t, by my calculation in the course's model. Booster recovery's "about 40 t" and its 5.3 t gap would then change.
  - Not settled. It is recent and depends on the mission.
- **The real burn time** (item 5): 162 s on the old spec, against MECO at T+2:25–2:27 on recent Starlink flights. Expendable missions run longer. That is why the recommended wording is "about two and a half minutes".
- **First bending frequency at Max-Q.**
  - `content/09-control/12-tvc-control.md` (near line 327): "| First bending mode | tens of Hz | ≈ 2 Hz (≈ 13 rad/s) |". It is labeled "illustrative round numbers … not published data".
  - The uniform-tube estimate in vibrations-modes runs 0.70 Hz at liftoff to 1.4 Hz at burnout, which is about 0.87 Hz at Max-Q.
  - But that lesson also says real vehicles have "a first bending mode of the order of one to a few hertz", so TVC's 2 Hz is within its hedge. There are no public Falcon 9 data to settle it. This is outside the listed facts; route it to a structures or control checker if there is one.
- **g-load near MECO.**
  - `content/05-structures/06-vehicle-loads.md` (near line 63) says "(The engines are throttled back to hold it near 4 g or less. The exact figures aren't public, …)".
  - The case study says "5.2 g if nothing throttles back" and that the real peak is "set by the flight plan".
  - These are compatible. Whether Falcon 9 throttles at the end of the first-stage burn is not public.
- **Second-stage thrust.** The course (§9) uses 981 kN, consistent in about 9 places. The Full Thrust infobox gives 934 kN, citing SpaceX's 2012 page. SpaceX's current vehicle page would not load (JavaScript), so this is not checked against SpaceX. It is an engine figure, consistent within the course.

Sources:
- https://en.wikipedia.org/wiki/Falcon_9_Full_Thrust
- https://spaceflight101.com/spacerockets/?p=56 (search-result extract; the page now returns 404)
- https://spacex.com/launches/sl2-4 (search-result extract; the page needs JavaScript)
