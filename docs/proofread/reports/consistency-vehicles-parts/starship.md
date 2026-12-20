# Starship and Super Heavy: consistency check (slice report)

Status: finished, 19 December 2026. No file in the repository was changed. Every quote and line number below was re-checked with `grep -F` against the files as they stood at about 21:05. Other people edited several of these files this evening: 02, 04, 05, 04-flight/02, 04-flight/08 and 11-gnc/08. One of those edits, to 04 and 05 at 21:01, fixed item 2 while I was finishing, so item 2 is marked as fixed. Items 1 and 3–8 still apply.

**Read in full:**
- `content/14-capstone/02-starship-architecture.md`, `03-starship-flight.md`, `04-orbital-refilling.md` and `05-mars-mission.md`
- `glossary-capstone-1.yaml` and `glossary-capstone-2.yaml`
- the capstone figures that carry Starship numbers
- `src/widgets/capstone/_cap1-model.ts`, `starship-payload-sensitivity.tsx`, `_cap2-tanker.ts`, `tanker-campaign.tsx` and `_cap2-vehicle.ts`
- AUTHORING §9

**Read at every Starship, Super Heavy, tanker, catch or belly-first mention** (137 lines in 27 files):
- 01-mechanics/05
- 03-propulsion/09, 11, 11b and glossary-prop-2
- 04-flight/02, 08 and glossary-flight
- 05-structures/05, 09 and glossary-struct-2
- 06-thermal/05 and 06
- 11-gnc/05, 06, 08, 09 and glossary-gnc-2
- 13-systems/04
- 14-capstone/01, 06 and 07
- course.yaml
- `src/widgets/flight/terminal-fall.tsx`
- the Starbase latitude in 01-mechanics/02 and 06, 03-propulsion/04 and 04-flight/09

06-capstone-design and 07-where-next carry no Starship figures. Searches for IFT, Integrated Flight Test, Mechazilla, chopsticks, Boca Chica, HLS, Block 2/3 and V1/V2/V3 found nothing in content.

**Method.** I recomputed 02's baseline with the widget's own model:
- booster: 3,400 t of propellant, 250 t dry, 220 t kept for the return, 335 s
- ship: 1,200 t burned plus 15 t of landing propellant, 120 t dry, 365 s
- requirement: 9.5 km/s

It gives a payload of 115.1 t, 3,209 m/s from the booster and 6,292 m/s from the ship. The scripts are `docs/proofread/reports/consistency-vehicles-parts/starship-calc/model.py` and `docs/proofread/reports/consistency-vehicles-parts/starship-calc/extra.py`.

## Disagreements

### 1. The ship's ballistic coefficient belly-first: 300, 380 and 280 in three lessons (medium)

The fact: the ship's β = m/(C_D A) falling belly-first, and how many times lower it is than nose-first.

Where it is stated:
- `content/04-flight/02-aero-forces.md`:
  - (near 352) "| Starship falling belly-first | 300 |"
- `content/04-flight/08-reentry.md`:
  - (near 460) "They're illustrative, for a mass of 150 t."
  - (near 464) "a few hundred m² (assume 300)"
  - (near 465) "| Drag coefficient $C_D$ | about 0.4 | about 1.3 |"
  - (near 466) "about 5,900 kg/m² | about 380 kg/m²"
  - (near 468) "ballistic coefficient some 15 times lower"
  - (near 468) "comes $H\ln 15 \approx 19\,\text{km}$ higher"
  - (near 468) "smaller by a factor of $\sqrt{15} \approx 3.9$"
- `content/14-capstone/03-starship-flight.md`:
  - (near 236) "about 140 t behind that one circle"
  - (near 238) "which is about $9 \times 50 = 450\,\text{m}^2$"
  - (near 240) "\beta = \frac{140{,}000}{1.1 \times 450} \approx 280"
  - (near 242) "close to the "about 300" in the table"
  - (near 248) "Put in the ship's $\beta$ of about 280"
  - (near 258) the widget is set to `beta=300`
  - (near 260) "and then about 5,900, which is the same ship nose-first"
  - (near 267) "Turn upright early and $\beta$ goes up about twentyfold"
  - (near 431) "Belly first, the ship's $\beta \approx 300"
- `content/14-capstone/05-mars-mission.md`:
  - (near 229) "spread over roughly $450\,\text{m}^2$" (the same side area as 03)

**The right value is about 300 kg/m²**, as in aero forces and, to rounding, in 03. The reentry lesson is the outlier because its area is too small:
- The ship is 9 m wide (§9) and about 50 m long (03, and `05-structures/05-materials.md` "for a vehicle about 50 m tall").
- So its side is 9 × 50 = 450 m², the area 03 and 05 use. "Assume 300" is a third too small.

Arithmetic, at reentry's 150 t:
- Reentry's own figures: 150,000/(1.3 × 300) = 385.
- With 450 m² and C_D 1.1: 150,000/(1.1 × 450) = 303.
- Nose-first: 150,000/(0.4 × π × 4.5²) = 5,895.
- Ratio: 5,895/303 = 19.5, which is 03's "about twentyfold".
- With H = 7 km, as the lesson uses: H ln 20 = 21.0 km, and √20 = 4.47.

C_D 1.1 is as defensible as 1.3 for the hypersonic part. A Newtonian estimate for a cylinder, on its side area, is C_D ≈ (4/3) sin³α. That gives 0.87 at 60°, 1.10 at 70° and 1.33 at 90°, and the lesson says the angle of attack is "of order 60 degrees or more".

Confidence: high that the lessons disagree; medium on the replacement, since all three are illustrative choices.

Replacement text, `content/04-flight/08-reentry.md`:
- "a few hundred m² (assume 300)" → "about 450 m² (its side, 9 m by 50 m)"
- "| Drag coefficient $C_D$ | about 0.4 | about 1.3 |" → "| Drag coefficient $C_D$ | about 0.4 | about 1.1 |"
- "| $\beta = m/(C_D A)$ | about 5,900 kg/m² | about 380 kg/m² |" → "| $\beta = m/(C_D A)$ | about 5,900 kg/m² | about 300 kg/m² |"
- "Flown belly-first, the vehicle has a ballistic coefficient some 15 times lower." → "Flown belly-first, the vehicle has a ballistic coefficient some 20 times lower."
- "but it comes $H\ln 15 \approx 19\,\text{km}$ higher" → "but it comes $H\ln 20 \approx 21\,\text{km}$ higher"
- "smaller by a factor of $\sqrt{15} \approx 3.9$" → "smaller by a factor of $\sqrt{20} \approx 4.5$"

An alternative keeps C_D at 1.3 and uses an area of "about 400 m²". That gives 150,000/(1.3 × 400) = 288, so the β cell becomes "about 290 kg/m²", with the same 20 / 21 km / 4.5 changes.

A smaller point inside 03: "about 5,900, which is the same ship nose-first" is reentry's figure for 150 t. 03's own ship is 140 t, and 140,000/(0.4 × 63.6) = 5,500.
- Replacement (near 260): "Try $\beta = 300$, and then about 5,500, which is the same ship nose-first."
- The nearby "Nose-first, the same ship would fall at over 300 m/s" still holds: √(2 × 5,500 × 9.81/1.225) = 297 m/s at sea level and 330 m/s at 2 km.
- The widget's slider runs from 3 to 10,000, so either value can be set.

### 2. The ship's blended I_sp: 365 s in 02, 370 s in 04 (FIXED during this check; it was medium-low)

**What I found.**
- 04 took "a blended $I_{sp} \approx 370\,\text{s}$, between the two" for burns in space, against 02's "we'll call the mixture 365 s" (02 near 195).
- The 370 s carried through to several places:
  - 04's example: 6,770 m/s, 743 m/s and "6.8 km/s"
  - problem `tankers-no-losses`
  - 05's "about 6.8 km/s"
- At equal thrust the blend of 350 s and 380 s is 2/(1/350 + 1/380) = 364.4 s, so 02's 365 s was the right value.

**What changed at 21:01 today.** Someone edited 04 and 05.
- 04 (near 76) now reads "blended $I_{sp} \approx 365\,\text{s}$, halfway between the two, as in the architecture lesson".
- 04 (near 85) now reads "$v_e = I_{sp}\,g_0 = 365 \times 9.807 = 3{,}579\,\text{m/s}$".
- The example now gives 6,675 m/s and 733 m/s, still "about nine" (9.1).
- The 04 recap and 05 (near 34) now say "about 6.7 km/s".
- Problem `tankers-no-losses` now uses "ve: 365 * g0".

**Checked after the edit.**
- 3,579 ln(1,420/220) = 6,675 and 3,579 ln(270/220) = 733.
- 6.7 − 3.6 = 3.1, so "leaves more than 3 km/s" still holds.
- `grep` finds no "370 s", "3{,}628", "6{,}770" or "6.8 km/s" left in content or widgets.
- Nothing more is needed, apart from a one-line nit under Single-place errors.

### 3. Propellant left on reaching orbit: 15 t in 02's baseline, 50 t in 04's example (low-medium; it sets the "about nine")

Where it is stated:
- 02:
  - (near 201) "it takes 15 t of landing propellant all the way to orbit"
  - widget caption "ship 1,200 t propellant plus 15 t of landing propellant"
- 04:
  - (near 79) "with the same ship as it arrived in orbit, with 50 t of propellant left?"
  - (near 91) "Not refilled, it starts with only the 50 t it had left"
  - (near 93) "So refilling multiplies what the ship can do from orbit by about nine."
- 04's problem `tankers-no-losses` assumes "It arrives in orbit empty." That is a stated idealization and is fine.

Arithmetic from 02's baseline model at 9.5 km/s:
- A ship carrying 100 t of cargo, 15 t less than the baseline's 115 t, reaches orbit with **28.6 t** of propellant left (35.7 t at 9.4 km/s).
- Arriving with 50 t would need cargo of about 76 t.
- With 30 t left, at 04's current 365 s: Δv = 3,579 ln(250/220) = 458 m/s, and 6,675/458 = 14.6.

Confidence: high on the arithmetic. The severity is low because the example is illustrative, but its headline ratio changes from 9 to 15.

Replacement text, 04 (quoted as it stands after the 21:01 edit):
- (near 79) "with the same ship as it arrived in orbit, with 50 t of propellant left?" → "with the same ship as it arrived in orbit, with 30 t of propellant left?"
- (near 91) "Not refilled, it starts with only the 50 t it had left, so $m_0 = 270\,\text{t}$ and $\Delta v = 3{,}579 \ln(270/220) = 733\,\text{m/s}$." → "Not refilled, it starts with only the 30 t it had left (the architecture lesson's 15 t of landing propellant, plus about 15 t saved by carrying 100 t of cargo instead of 115 t), so $m_0 = 250\,\text{t}$ and $\Delta v = 3{,}579 \ln(250/220) = 458\,\text{m/s}$."
- (near 93) "by about nine." → "by about fifteen."

Alternatively, keep 50 t and say it is an assumption: "with, say, 50 t of propellant left (more than the baseline's 15 t; a lighter cargo leaves more)".

### 4. The flight-path angle at staging: 30° and 35° in the same lesson, 03 (low)

Where it is stated, all in `03-starship-flight.md`:
- (near 61) defines "the flight-path angle $\gamma$ above the horizontal"
- (near 73) "Now take an 8 s gap at $\gamma = 30°$. Up at 70 km gravity has weakened"
- (near 125) "The flight-path angle at staging isn't published, so I'll assume about 35°"
- (near 127) "$$1.5\cos 35° \approx 1.2\,\text{km/s}$$"
- (near 129) "and then add a few hundred m/s back toward the tower"

Both describe the same moment: hot staging, at about 70 km and about 1.5 km/s. Neither angle is published, so either is defensible, but one lesson should use one.

The boostback is the cheaper place to change. 1.5 cos 30° = 1.30 km/s, and 1.3 + 0.2 to 0.3 still makes about 1.5 km/s "in all", so the 2 km/s and the 220 t that follow from it are unchanged. Confidence: high (the problem is internal to the lesson).

Replacement text, 03:
- (near 125) "so I'll assume about 35°, which makes the horizontal part" → "so I'll take the 30° of the coast estimate above, which makes the horizontal part"
- (near 127) "$$1.5\cos 35° \approx 1.2\,\text{km/s}$$" → "$$1.5\cos 30° \approx 1.3\,\text{km/s}$$"
- "and then add a few hundred m/s back toward the tower" (near 129) can stay. 1.3 + 0.2 to 0.3 still makes "about 1.5 km/s in all", and the glossary entry boostback-burn (glossary-gnc-2, edited today) says "add a return velocity of a few hundred meters per second".

The alternative is to change the coast to 35°. That gives 9.6 × 0.574 × 8 = 44 m/s ("about 45 m/s"), worth about 3½ t, and "Forty meters per second" and "about 3 t, which is roughly 3%" change with it.

### 5. Δv to orbit: 9.5 km/s in 02, 9.4 km/s in 04 (low)

Where it is stated:
- 02:
  - (near 203) "Last, the requirement: 9.5 km/s of ideal Δv."
  - (near 203) "I've allowed a little more as margin, and I couldn't defend the exact amount."
  - 02's split is 3.2 + 6.3 = 9.5 km/s.
- 04:
  - (near 49) "spend their propellant on 9.4 km/s of climb"
  - (near 52) "That's 9.4 km/s to reach orbit plus 3.6 km/s"
  - (near 58) "The 9.4 km/s launch is paid for by the booster and the ship"
  - (near 95) "(about 6.3 km/s in the architecture lesson), but less than the 9.4 km/s needed to reach orbit"
- AUTHORING §9: "Δv to low Earth orbit: **≈ 9.4 km/s** including losses."

Both are defensible: 9.4 is §9's general figure, and 9.5 is 02's Starship figure with margin. But a learner meets two numbers for the same climb. The sentence at 04 near 95 is the one that clashes outright, because it compares with 02's split, which sums to 9.5.

Smallest fix:
- 04 (near 95): "but less than the 9.4 km/s needed to reach orbit, as it must be" → "but less than the 9.5 km/s the architecture lesson budgeted for reaching orbit, as it must be"
- Optional, 04 (near 49): "spend their propellant on 9.4 km/s of climb" → "spend their propellant on 9.4 km/s or so of climb (the architecture lesson allowed 9.5, with margin)"
- The think box (9.4 + 3.6 = 13, e^3.6 ≈ 37) can stay.

Confidence: high that they differ; which to use is an editorial choice.

### 6. The full-size ship's payload inside 02: 130 t in the scaling model, 115 t in the baseline (low)

Where it is stated:
- 02 (near 147): "A reusable ship with an eighth of Starship's propellant delivers about 9 t instead of 130 t"
- figure `starship-architecture-reuse-scale.svg`: "about 8.8, 57, 130 and 285 tons"
- problem `reuse-scale` solution (near 182): "it gives about 130 t, or 10.8%"
- 02 (near 227): "So the baseline puts about 115 t into orbit"

Both use the same mass ratio, 5.8, and the same 250 t at burnout:
- The model gives 1,200/4.8 = 250 t.
- The baseline's mass ratio is 1,450/250 = 5.8.
- They differ only by the 15 t of landing propellant the baseline carries: 250 − 120 − 15 = 115, against 250 − 120 = 130.

Neither is wrong, but a reader meets "Starship delivers 130 t" and then "115 t" with nothing linking them. Confidence: high.

Replacement (near 147): "A reusable ship with an eighth of Starship's propellant delivers about 9 t, where the full-size ship in the same model delivers 130 t (115 t once its landing propellant is aboard, as in the baseline below), so an eighth of the vehicle gets you less than a tenth of the payload."

### 7. Tower-catch precision: "about a meter" in 03, "a few meters" in booster recovery (low)

Where it is stated:
- `03-starship-flight.md`:
  - (near 137) "to within roughly a meter (the real tolerances aren't public)"
  - (near 172) "There's a sideways position to hit, to about a meter"
  - (near 430) "position within about a meter"
- `content/11-gnc/08-booster-recovery.md`:
  - (near 345) "the booster has to stop within a few meters of a pair of arms"
  - (near 372) "demand precision to within meters"

The real tolerance is not published, and both passages hedge. But a learner reads "a few meters" in part 11 and "about a meter" in part 14 for the same catch.

Replacement in 08, to match 03's fuller treatment:
- "the booster has to stop within about a meter of a pair of arms"
- "demand precision to about a meter"

Confidence on the real value: low.

### 8. The ship's 1,500 t of propellant credited to the first version (low; real-world)

Where it is stated:
- `content/14-capstone/glossary-capstone-1.yaml` (near 42): "For the first version, flown in 2023 and 2024: stack about 5,000 t" … "ship about 1,200 to 1,500 t of propellant and six Raptors"
- AUTHORING §9 (line 720): "Ship: ≈ 1,200–1,500 t propellant", inside "close to the first version of 2023–24"
- `04-orbital-refilling.md` (near 71): "| Propellant a ship holds | 1,200 to 1,500 t |" (it states no version and points to 02 for the caveats)

The real figures:
- The first-version ship held about 1,200 t.
- About 1,500 t is the second version (Block 2, first flown on Flight 7, 16 January 2025).
- The third version holds about 1,600 t.

Source: https://en.wikipedia.org/wiki/SpaceX_Starship (its specification table, citing SpaceX). SpaceX's own page would not load here. Confidence: medium.

As a working range for problems, 1,200–1,500 t is fine; only the label "first version" is wrong.

Replacement in the glossary: "ship about 1,200 t of propellant (about 1,500 t on the second version, flown in 2025) and six Raptors (three sea-level, three vacuum)". §9's sentence would need the same note; that is for the coordinator to decide.

## Notation

1. **`e` has two meanings in 03.**
   - It is the base of natural logarithms:
     - (near 132) "$$250\left(e^{2000/3207} - 1\right) \approx 220\,\text{t}$$"
     - (near 230) "and $e$ the base of natural logarithms"
     - (near 232) "$$a_{max} = \frac{v_E^2\sin\gamma}{2\,e\,H}"
   - It is also the catch's sideways error:
     - (near 145) "Say the vehicle is a distance $e$ to one side of where it should be"
     - (near 157) "That has to equal $e$, so the acceleration we need at the start is"
     - (near 159) "$$a_0 = \frac{6e}{t_{go}^2}$$"
     - problem `catch-divert` (near 219) "$$a = \frac{6\,e}{t_{go}^2} = \frac{6 \times {{e}}}{ {{tgo}}^2 }"
   - The landing-guidance lesson writes the same offset as Δx: "from $+6\Delta x/t_{go}^2$" (11-gnc/05, near 345).
   - Replacements:
     - "Say the vehicle is a distance $\Delta x$ to one side of where it should be"
     - "That has to equal $\Delta x$, so the acceleration we need at the start is"
     - "$$a_0 = \frac{6\,\Delta x}{t_{go}^2}$$"
     - "$$a = \frac{6\,\Delta x}{t_{go}^2} = \frac{6 \times {{e}}}{ {{tgo}}^2 } = {{a:3}}\,\text{m/s}^2$$" (the parameter name `e` can stay)
2. **`P` has two meanings in 04.**
   - It is the tanker load: (near 146) "Each tanker carries a load $P$", and in the problems and the glossary entry tanker-flight.
   - In problem `campaign-reliability` it is a probability: (near 439) "$$P = {{p}}^{ {{n}} } = {{all:3}}\,\%$$".
   - Replacement: "$$p^n = {{p}}^{ {{n}} } = {{all:3}}\,\%$$"
3. **`p` is a probability in 04, beside Δp for a pressure.**
   - (near 408) "succeeds with probability $p$, all of them succeed with probability $p^N$"
   - (near 365) "$$v = \sqrt{\frac{2\,\Delta p}{\rho}}$$"
   - §9 reserves p for pressure, but this use is conventional and hard to misread. Mentioned only.
4. **The tank radius is `L` and also `R` in 04.**
   - The text, recap and glossary use L:
     - (near 311) "with $L$ taken as the tank radius"
     - recap (near 467) "Bond number $\rho a L^2/\sigma \gg 1$"
     - glossary bond-number "$\text{Bo} = \rho a L^2/\sigma$"
   - Problem `settling-thrust` uses R:
     - (near 343) "Solve $\text{Bo} = \rho a R^2/\sigma$ for the acceleration $a$."
     - (near 348) "$$a = \frac{\text{Bo}\,\sigma}{\rho R^2}"
   - §9 keeps R for a planet's radius.
   - Replacements:
     - "Solve $\text{Bo} = \rho a L^2/\sigma$ for the acceleration $a$, with $L$ the tank radius."
     - "$$a = \frac{\text{Bo}\,\sigma}{\rho L^2} = \frac{ {{Bo}} \times {{st}} }{ {{rho}} \times {{R}}^2 } = {{a:3}}\,\text{m/s}^2$$"
5. **The tanker interval is `T_c` and also `T` in 04.**
   - The text and glossary write $T_c$:
     - (near 146) "Tankers arrive $T_c$ days apart"
     - (near 148) "$$r = (1-b)^{T_c}$$"
     - (near 289) "$r = (1-b)^{T_c}$"
   - Problem `boiloff-ceiling` writes T:
     - (near 216) "tankers arrive every `T` days"
     - (near 220 and 223) "with $r = (1-b)^T$"
   - The learner types the answer in `T`, so the least risky fix is to the prompt only: "tankers arrive every `T` days (the $T_c$ of the text)".
6. **`R` for the mass ratio** in 01 and 02, e.g. 02 (near 54) "$$R = \frac{m_p + m_d + P}{m_d + P}$$". §9 uses R for a planet's radius, but this never clashes inside one lesson. Mentioned only.
7. **`M` for the target mass** in 04 (near 232) "To find how many tankers it takes to reach a target $M$", and in the glossary entry tanker-flight. §9 uses M for Mach number, but there is no Mach number in 04. Mentioned only.
8. **03 does not say which version it means.** §9: "Say which you mean."
   - (near 40) "a stack of about 5,000 t lifts off on 33 engines", in a description of "the kind flown before the first flight to orbit in September 2026".
   - That kind of flight includes the third-version suborbital Flights 12 and 13 (May and July 2026). Their stack carries about 3,650 + 1,600 t of propellant and weighs over 5,500 t.
   - Replacement: "a stack of about 5,000 t (the first version's figure; the third is heavier) lifts off on 33 engines"

## Checked and consistent

Each line gives the fact, its value and the number of places compared.

**Masses and sizes**
- **Booster propellant, 3,400 t.** §9, 02 (table, text, example, problem), glossary starship, the widget's model and caption. 7 places.
- **Ship propellant, 1,200 t (working range 1,200–1,500 t).** §9, 02 (table, example, problems), 04 (table, example, recap, problem range 1,000–1,500), glossary, widget. 10 places.
- **Booster dry mass, 250 t (range 200–275).** §9, 02 (table, reserve, problem), the 03 boostback, widget. 5 places.
- **Ship dry mass, 120 t (range 100–130).** §9, 02, 04 (table, example), 05-structures/05 "roughly 100 to 130 t dry", widget, problems. 7 places.
- **Stack of 5,000 t, 121 m tall, 9 m across.** §9, 02, 03, glossary, the to-scale SVG "≈ 121 m · 5,000 t", and the 9 m in 03, 05 and 08-reentry. 8 places. 02's computed lift-off mass of 5,100 t is the same figure to rounding.
- **Ship about 50 m long.** 03 (9 × 50), 05-structures/05, the SVG (48 m plus a 2 m ring), problem `bellyflop-terminal` (L 46–54). 4 places.
- **Third version: 124 m, 3,650 t and 1,600 t, flown from May 2026.** §9, the 02 warning, glossary. 3 places. This matches Flight 12 (22 May 2026, B19/S39, the first V3) and the published 124 m.

**Engines and lift-off**
- **33 Raptors at about 2,300 kN, about 75 MN.** §9, 02 (text, T/W, problem `liftoff-tw`), glossary super-heavy-booster and raptor-engine, 03, 01-mechanics/05 (33 × 3.69 GW ≈ 120 GW). 8 places.
- **Ship engines: 3 sea-level + 3 vacuum at 350/380 s; booster 327/350 s, averaged to 335 s.** §9, 02, the 04 table, glossary raptor-engine, `_cap2-vehicle.ts` (isp1Max 335, isp2Max 380). 6 places.
- **The ship's blended I_sp, 365 s (after the 21:01 edit).** 02 (table, text, problem `ship-payload-for-dv`), widget, 04 (text, example, problem `tankers-no-losses`). 6 places. 05's "$v_e$ is about 3.6 km/s" (367 s) fits it. The problem ranges of 355–375 s (02) and 360–380 s (04 and 05) bracket it.
- **Lift-off T/W about 1.5.** 02 gives 75,000/(5,100 × 9.807) = 1.50; `liftoff-tw` gives 75,900/(5,000 × 9.807) = 1.55; 03. 3 places.
- **"Roughly twice" the Saturn V's lift-off thrust.** 02. 75/33.9 = 2.2 and 75/35 = 2.1. 1 place.

**Staging and the booster's return**
- **Hot staging at about 2½ min, about 70 km, about 1.5 km/s.** 02, 03 (table, coast, boostback). 4 places. Real flights stage at about 2:40, 65–75 km and 1.5–1.6 km/s.
- **About 2 km/s for the booster's return needs 250(e^{2000/3207} − 1) = 216 ≈ 220 t.** 02, 03, widget. 3 places.

**Payload and its sensitivities**
- **Baseline: 115 t of payload, 3.2 + 6.3 km/s, ship m0 1,450 t, booster 1,920 t at staging.** 02 (example, recap), 04 "about 6.3 km/s in the architecture lesson", widget. 4 places. The model gives 115.1 t, 3,209 m/s and 6,292 m/s.
- **Sensitivities.**
  - The figures: −1 t per ton of ship dry mass; −0.08 t per ton of booster dry mass; +1.3 t per second of ship I_sp; −7.6 t per +100 m/s; 0.13 t per ton kept at staging.
  - Where: 02 (table, text, the derivation's 7.7 / 0.083 / 1.33, problem), 03 (three times "about 8 t" per 100 m/s, and "0.08"), glossary dry-mass-sensitivity "about 0.1", widget. 10 places.
  - The model reproduces −1.00, −0.083, +1.34, −7.6 for +100 m/s (+7.9 for −100 m/s) and 0.13.
- **0.079 t of payload per m/s in problem `coast-loss-payload`.** The model gives 0.078–0.079 t per m/s for removing a loss of 20–100 m/s. 1 place, plus 03's "about 8 t" per 100 m/s.
- **A payload goal of order 100 t.** 02 (twice), glossary starship, the 04 think box, 03 "a payload of about 100 t". 5 places.

**Refilling**
- **Tanker counts.**
  - The figures: 100–150 t per tanker; 12 tankers without losses.
  - With 2% transfer loss, 0.5% a day of boil-off and weekly launches: d = 98, r = 0.995⁷ = 0.9655, a ceiling of 2,840 t, N = ⌈15.6⌉ = 16, over 105 days.
  - At 1% a day with a launch every two weeks: 98/(1 − 0.99¹⁴) = 748, about 750 t.
  - Where: 04 (text, example, problems), widget defaults (1200, 100, 0.5%, 7, 2%), glossaries tanker-flight and propellant-depot. 6 places.
- **"From under ten to about twenty" launches to fill one lunar-landing ship.** 04. 1 place. This matches public estimates: Musk in 2021, four to eight; GAO in 2021, 16 launches including 14 tankers; Precourt of the ASAP in October 2026, up to 22. Sources: https://satnews.com/2026/11/03/nasa-graphic-outlines-artemis-iv-starship-refueling-architecture-as-launch-estimates-vary/ and https://en.wikipedia.org/wiki/Starship_HLS.
- **No ship-to-ship cryogenic transfer as of December 2026.** 04 (near 372). 1 place. A ship-to-ship demonstration is planned for 2027; Flight 3 (March 2024) moved propellant within one ship.
- **Docking hardware on the ships' sides in 2026, tail-to-tail in early illustrations.** 04 text and figure caption. 2 places. Third-version ships carry their docking drogues on their sides.

**Mars mission**
- **The mission's figures.**
  - The figures:
    - 6.7 km/s after refilling (04's example and recap and 05 near 34, all at 365 s since the 21:01 edit)
    - trans-Mars injection 3.6 km/s; 259 days ("eight and a half months"); about 0.1 km/s of corrections
    - entry at about 5.6 km/s; a landing burn of 0.7–1 km/s
    - ascent about 6 km/s; Earth entry 11.5 km/s; 454 days on the surface
    - about 1,000 t of return propellant, needing 230 kW ideal: CH₄ 217 t, O₂ 783 t, CO₂ ≈ 600 t, H₂O ≈ 490 t
  - Where: 05 text, both 05 SVGs, glossary-capstone-2 (ISRU, and conjunction-class "roughly 450" / "about 454"). 12 places.
  - Re-derived: √(2.65² + 4.94²) = 5.6 and √(2.94² + 11.08²) = 11.5.
  - Return propellant for 6 km/s at 3.6 km/s with m_f = 150 t is about 640 t, so "a full load of around 1,000 t gives some margin" holds.
- **A faster transit of 200 days.** The v∞ at Mars is 3.96 in 05 (tangent family) and 3.94 in 10-orbits/13 (Lambert). 2 places; the difference is explained by the different transfer families.

**Flight history**
- **What the lessons state.** 11 places:
  - the first booster catch in October 2024 (11-gnc/08, glossary-gnc-2)
  - the third version from May 2026 (§9, 02, glossary)
  - the first flight to orbit in September 2026 (03, twice)
  - the first ship caught by the tower in November 2026 (03)
  - Flight 15 on 13 November 2026: the booster's catch was called off for low propellant, then a green plume and the FTS over the Gulf (11b, twice)
  - SN8 on 9 December 2020: about 12.5 km, and a landing lost to low header-tank pressure (03, 11b)
- **The record agrees.**
  - Flight 5 caught B12 on 13 October 2024.
  - Flight 12, on 22 May 2026, was the first V3.
  - Flight 14, on 28 September 2026, was the first orbital flight, and its ship splashed down near Hawaii.
  - Flight 15 launched on 13 November 2026. B22 was lost in the Gulf, and S42 was caught on 14 November after about 22.5 h.
- **Sources:**
  - https://aerospaceamerica.aiaa.org/spacex-achieves-first-starship-tower-catch/
  - https://spaceq.ca/starship-flight-15-ship-catch-booster-lost/
  - https://www.opb.org/article/2026/09/28/spacexs-starship-launches-on-first-orbital-mission-from-texas/
  - https://spaceflightnow.com/2026/05/23/musk-praises-epic-super-heavy-starship-launch/

**Descent and landing**
- **The belly-first descent.**
  - The figures:
    - 70–90 m/s near the ground, and 75 m/s at about 600 m
    - a flip of 4.4 s on 2 × 60% × 2,300 kN = 2,760 kN, with I = 140,000 × 50²/12 = 2.9 × 10⁷ kg·m²
    - 330 m + 280 m ≈ 600 m for the flip and the braking burn
  - Where: 03 text, `starship-flight-last-600-m.svg`, glossary belly-flop-maneuver, glossary flip-and-burn ("of order 10⁷"). 5 places.
  - β = 280 gives 67, 74 and 87 m/s at 0, 2 and 5 km.
- **Four flaps.** 03, glossary belly-flop-maneuver, 11-gnc/09-entry-guidance. 3 places.

**Materials, propellant and place**
- **Methane and oxygen.**
  - The figures: densities 423 and 1,141 kg/m³; about 830 kg/m³ in bulk at O/F 3.6; boiling points 112 K and 90 K; O/F about 3.6.
  - Where: 02, 04, 03-propulsion/03 and 10, 05-structures/05, 06-thermal/05, `_cap2-vehicle.ts`, 03-propulsion/09. 8 places.
- **Qualitative points.**
  - The points: the switch from carbon fibre to steel at the end of 2018 (steel at 1.7:1 on mass), the hot-staging ring, autogenous pressurization, hexagonal tiles on steel, and Soyuz's hot staging.
  - Where: 05-structures/05 and 09, glossary-struct-2, 03-propulsion/11, glossary-prop-2, 06-thermal/06, 03. 8 places.
- **Starbase latitude.** 26.0° N in 01-mechanics/02 and 06 and 03-propulsion/04; 25.99° N, −97.15° in 04-flight/09. 4 places.
- **Bond number: "tens of millions" in 04 against "in the millions" in the glossary.** 04 is for Starship's tank: 1,141 × 9.81 × 4.5²/0.013 = 1.7 × 10⁷. The glossary entry bond-number is for a generic rocket tank. 2 places; different tanks, so not a disagreement.

## Single-place errors noticed

- **Tower-catch glossary entry covers only the booster.**
  - Where: `content/11-gnc/glossary-gnc-2.yaml` (near 178), "Recovering a booster by having arms on the launch tower grab it".
  - That is right for the booster link at 03 near 137, but the course now also has an upper stage caught (03 near 395).
  - Optional addition at the end of the entry: "In November 2026 a Starship upper stage returning from orbit was caught the same way for the first time."
- **Saturn V figures in 02** (out of my slice; for whoever has the Saturn V).
  - Someone edited 02 at 21:00 today. Its table row now reads "| Saturn V | ≈ 33,900 (5 × F-1) | ≈ 2,970 | ≈ 1.16 | ≈ 1.6 |", which matches §9's "≈ 2,970 t" and the to-scale SVG's "≈ 111 m · 2,970 t".
  - The same lesson's problem `liftoff-tw` (near 374) still has "{vehicle: Saturn V, n: 5, Fe: 6770, mb: 2950}". That is a 0.7% difference and harmless.
  - §9's own row, "| Saturn V | ≈ 2,970 t | ≈ 35 MN (5 × F-1) |", disagrees by 3% with its F-1 "≈ 6.8 MN at sea level" (5 × 6.77 = 33.9 MN).
- **Rounding nit in 04's new example.**
  - 04 (near 85) reads "$v_e = I_{sp}\,g_0 = 365 \times 9.807 = 3{,}579\,\text{m/s}$", but 365 × 9.807 = 3,579.6. 3,579 is 365 × 9.80665.
  - The cleanest fix is "365 \times 9.80665 = 3{,}579". 6,675 and 733 are right either way: 3,579.6 × 1.8648 = 6,675.

## Could not settle

- **The ship's real entry mass, side area and C_D belly-first (item 1).** None is published, so β ≈ 300 is the course's own choice. A SpaceX or peer-reviewed aerodynamic figure would be needed.
- **The real tower-catch tolerance (item 7).** Not published.
- **Which engines fire on long burns in space (item 2).** Not published. The course now uses the blend for all six engines, 365 s, which is the defensible default.
- **The real flight-path angle at hot staging (item 4).** Not published. Flight telemetry overlays of altitude and speed against time would give it.
- **Propellant loads by version (item 8 and the V3 figures in §9).** spacex.com/vehicles/starship returned an empty page and a 522 error to the fetcher. So the ship's 1,200 / 1,500 / 1,600 t and the booster's 3,400 / 3,650 t rest on Wikipedia's specification table and press coverage. Confirm them from SpaceX's page in a browser.
