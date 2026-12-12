# Handoff: the lesson `injection-ignition`

Paused before any lesson text was written. Nothing under `content/` was changed. The whole-book `bun run check` shows 0 errors and 0 warnings in this state.

## The brief

Write a new Propulsion lesson in `content/03-propulsion/11b-injection-ignition.md`:

- id `injection-ignition`, title roughly "Inside the Chamber: Injection, Mixing and Ignition", `tier: core`, `prereqs: [combustion, turbopumps-feed]`, 35 to 40 minutes.
- It sits between `turbopumps-feed` and `engine-cooling`. Afterwards, run `bun scripts/content.ts graph` to check the prerequisite graph.
- The voice is AUTHORING.md §3. Read it twice, then `content/02-math/05-first-order-odes.md`, `content/03-propulsion/03-specific-impulse.md` and `docs/rewrite/EDITOR-NOTES.md`.
- Do not edit lessons 09 to 15. Their prose is in the old voice, so do not imitate it.
- Content: derivations in full, with numbers in every formula. 2 to 4 `:::think` blocks, 1 or 2 `:::example`s, one `:::rule`, one `:::recap`.
- Problems: 6 to 8, at levels 1 to 3. At least one `self` problem, and one or two `quick` ones.
- New glossary terms go in a `content/03-propulsion/glossary-prop-*.yaml` file, with `formula:` lines. The terms `injector`, `pintle-injector`, `combustion-instability` and `hypergolic-propellant` already exist: link them, do not redefine them.
- Two or three static drawings in the house style (AUTHORING §7). Look at each in both themes and at 390 px with the anatomy `capture.mjs` command given in AUTHORING §7, using `--select 'figure[data-figure="<name>"]'`.
- The owner's anecdote to build toward: a Super Heavy booster running short of fuel went oxygen-rich, closer to stoichiometric and hotter, burned its copper liner and made a green flame.

The story has seven parts:

1. Stay time, from L* and c*.
2. Injector elements.
3. Atomization (Weber number) and evaporation (the d² law).
4. Mixing and c* efficiency, plus the fuel-rich layer at the wall.
5. Combustion instability (the F-1).
6. Ignition and the start sequence (the hard start).
7. The green flame: TEA-TEB at startup is normal; later, it is copper burning (SN8, and the November 2026 flight).

## Outline settled on (not yet written)

Use the Merlin-like chamber from `nozzle-performance` throughout: R = 378 J/(kg·K), T_c = 3,500 K, γ = 1.2, Γ = 0.649, c* = 1,770 m/s, throat about 0.26 m across.

0. **Opening, no heading.** Two cold liquids reach the injector face, and the gas they become leaves through the throat about 1.5 ms later. Four jobs have to fit into that time: break the liquid up, evaporate it, mix it, burn it.

1. **A millisecond in the chamber.**
   - The stay time is the chamber mass over the mass flow. The chamber holds m = ρV with ρ = p_c/(R T_c), and the flow out is ṁ = p_c A_t/c* (link `nozzle-performance`).
   - So t_s = L* c*/(R T_c) = L*/(Γ² c*), with L* = V_c/A_t.
   - Numbers: L* = 1.1 m and c* = 1,770 m/s give about 1.48 ms. Hydrogen with L* = 0.8 m and c* = 2,300 m/s gives about 0.8 ms.
   - Typical L* (Sutton's table, as remembered; check before stating): LOX/RP-1 1.02–1.27 m, LOX/LH2 0.76–1.02 m, NTO/MMH 0.76–0.89 m.
   - Think block: the naive guess, 0.3 m at sound speed, gives 0.3 ms. It is too short because the gas in the chamber moves at Mach 0.1–0.3.
   - Worked example: ṁ = 300 kg/s, p_c = 97 bar, c* = 1,770 m/s. Then A_t = ṁc*/p_c = 0.0547 m² (D_t = 0.264 m, which matches lesson 08). With L* = 1.1 m, V = 0.060 m³, and a 0.45 m chamber diameter gives a cylinder about 0.38 m long.
   - The chamber-zones drawing goes here.

2. **Injector elements.** Showerhead, like doublet, unlike doublet, shear coaxial, swirl coaxial, pintle (verified examples below). Point back to `turbopumps-feed` for ṁ = C_d A √(2ρΔp) and v = √(2Δp/ρ).

3. **Breaking the liquid up.**
   - Weber number We = ρ_g u² d/σ, with breakup above a critical We of about 12, so d_max = We_c σ/(ρ_g u²).
   - Example: 100 bar, 2,500 K, M = 22 g/mol gives ρ_g = 10.6 kg/m³. With σ = 0.02 N/m (hot kerosene) and u = 40 m/s, d_max is about 14 µm.

4. **A droplet's lifetime.**
   - Derive the d² law. Steady conduction to a sphere gives Q = 2πk d ΔT, which is proportional to d, not d². With ṁ = Q/L and m = ρ_l πd³/6, d(d²)/dt = −8kΔT/(ρ_l L) = −K.
   - Say honestly that the vapor blowing out of the droplet shields it. The proper result is K = 8k ln(1+B)/(ρ_l c_p), several times smaller than the simple estimate. Measured K is about 1 mm²/s, to within a factor of a few (at high pressure the picture breaks down).
   - t = d0²/K: 30 µm lasts about 0.9 ms, 100 µm about 10 ms, against a 1.5 ms stay time. So the drops must be tens of µm.
   - Hydrogen usually arrives as gas, which is why hydrogen chambers can have a smaller L*.

5. **Mixing and what imperfect mixing costs.**
   - η_c* = c*_measured/c*_ideal, about 95–99% (link 08).
   - Streaks of the wrong mixture ratio.
   - The film fuel leaves the core richer in oxygen: r_core = r/(1 − f). Methane at 3.6 with f = 0.1 gives 4.0, exactly stoichiometric. Link `engine-cooling`.
   - `:::rule` for injector design: Δp_inj 15–20% of p_c, L* by propellant, droplets of tens of µm, a fuel-rich outer ring, axial momentum balance in each element, bomb tests.

6. **Combustion instability.**
   - The Rayleigh criterion: heat released in phase with the pressure pumps energy into the wave.
   - Modes: longitudinal f ≈ a/2L; tangential f ≈ 1.84a/(πD), from lesson 11. A 1.4 kHz mode has a period of about 0.7 ms, comparable to droplet lifetimes (think block).
   - Feedback, as in pogo: link `oscillations`, the section "Slosh and pogo in launch vehicles".
   - Damage: the cool boundary layer at the wall is scoured away.
   - Cures: baffles, acoustic cavities, a stiff injector (δṁ/ṁ = −δp_c/(2Δp_inj), from lesson 11).
   - The F-1 story, keeping to the verified facts below.

7. **Lighting it.**
   - Hypergolics need no igniter. TEA-TEB gives a green flash from the boron (F-1, Merlin). Spark-lit torch igniters are used on the RS-25, J-2 and RL10, and on Raptor according to SpaceX. Soyuz uses pyrotechnic igniters pushed up into each chamber.
   - Start sequence: the flame must be established before the main propellant arrives.
   - Hard start: unburned propellant collecting is m_acc = f ṁ τ, against a chamber that normally holds ṁ t_s, so Δp/p_c ≈ fτ/t_s. Example: 10% flow for 30 ms gives about 2× p_c. Hedge it both ways: some of the gas vents, and pooled liquid can detonate.
   - The start-timeline drawing goes here.

8. **What a green flame means.**
   - The TEA-TEB flash at startup is normal.
   - Later in a burn, green means copper is burning. When the fuel flow falls (its feed pressure collapses while the LOX flow carries on), O/F rises through stoichiometric and beyond.
   - Be careful here. Lesson 09's own data show T_c almost flat between O/F 3.6 (3,678 K) and 4.0 (3,675 K). So the harm is not "the core gets much hotter". It is at the wall: less fuel in the cooling channels, the fuel-rich film gone, and the gas now oxidizing. Copper burns in hot oxygen.
   - SN8, then Flight 15. Tie back to `combustion`, "Why engines run fuel-rich", and its `:::rule` that copper exposed to hot oxygen burns.
   - `:::recap` closes the lesson.

## Problems planned (none written)

| id | level | content |
|---|---|---|
| `stay-time` | 1, quick | t_s = L*/(Γ²c*) in ms; cases kerolox (c* 1,770) and hydrolox (2,300); L* 0.6–1.3 m |
| `chamber-length` | 2 | A_t = ṁc*/p_c, V = L*A_t, cylinder length = V/(πD²/4), converging part ignored |
| `doublet-angle` | 2 | unlike doublet with an axial resultant: sin α_o = sin α_f √(ρ_o/ρ_f)/r, at equal Δp (kerolox r = 2.36: α_f = 30° gives α_o ≈ 14.6°; NTO/MMH r = 1.65, ρ 1,440/880) |
| `breakup-size` | 2 | d_max = We_c σ/(ρ_g u²), with ρ_g = pM/(R_u T); answer in µm |
| `droplet-lifetime` | 1, quick | t_ms = d0[µm]²/K[mm²/s]/1000; compare with the stay time |
| `film-core-ratio` | 2 | r_core = r/(1 − f); cases methane 3.6/3.99, kerosene 2.36/3.4, hydrogen 6.0/7.94; f 0.03–0.10 |
| `hard-start-spike` | 3 | peak/p_c ≈ fτ/t_s, with t_s from L* and c* |
| `green-flame` | 2, self | explain a green plume late in a landing burn |

## Glossary planned (none written)

Planned for a new file `content/03-propulsion/glossary-prop-inj.yaml`. On 15 Nov 2026 every one of these ids was free:

- `characteristic-length`: formula L* = V_c/A_t
- `stay-time`: formula t_s = L*/(Γ²c*)
- `atomization`
- `weber-number`: formula We = ρ_g u² d/σ
- `d-squared-law`: formula d² = d0² − Kt
- `impinging-injector`
- `coaxial-injector`, covering both shear and swirl
- `combustion-efficiency`: formula η_c* = c*_meas/c*_ideal
- `rayleigh-criterion`
- `injector-baffle`, whose `long` also covers acoustic cavities
- `torch-igniter`
- `tea-teb`
- `hard-start`

Existing terms to link: `characteristic-velocity`, `film-cooling`, `engine-restart`, `stoichiometric-ratio`, `mixture-ratio`, `fuel-rich`, `resonance`, `speed-of-sound`, `latent-heat`, `thermal-conductivity`.

## Drawings: drafts, not yet looked at

They are in `docs/handoff/lesson-injection-ignition/figures/`. They were moved out of `content/` because none has been rendered and checked yet. No screenshots were taken.

- `injection-ignition-elements.svg`, 680×440. Six panels in two rows. It is generated by `elements.gen.mjs` (`node elements.gen.mjs <out.svg>`). Fuel is drawn in c1/t1 and oxidizer in c2/t2, as in `turbopumps-feed-injector.svg`. Things to check: whether the captions, about 35 characters each, fit in 220 px; the labels above the plates; the spray dots.
- `injection-ignition-chamber.svg`, 680×340. The zones from face to throat, the fuel-rich dotted layer, and a time ruler from 0 to 1.5 ms with bars for droplets of 30 µm (0.9 ms) and 100 µm (10 ms).
- `injection-ignition-start.svg`, 680×330. A clean start against a hard start, with the pressure traces, the igniter bars and the shaded unburned propellant.

To continue: move them back to `content/03-propulsion/figures/` before referencing them. Then capture each at `--width 900` in light and dark, and at `--width 390`. Look for collisions, above all the spike label and the event labels in the start drawing. Run `grep -oh 'id="[^"]*"' content/*/figures/*.svg | sort | uniq -d` to check that the ids are unique; the prefixes used are `iie-` and `iic-`.

## Facts checked on the web

**Super Heavy, November 2026.** This is confirmed, with the date corrected: it was Starship Flight 15, launched on **13 November 2026** (22:47 UTC), not the 14th or 15th.

- Source: https://en.wikipedia.org/wiki/Starship_flight_15
  - Booster 22, a Block 3 Super Heavy.
  - The booster's onboard checks called off the tower catch. It diverted to splash down in the Gulf of Mexico and was destroyed.
  - The abort was "preliminarily due to engine underperformance and low propellant".
  - The ship was caught successfully.
- Musk's own post on X, 14 Nov 2026, quoted in the search-result title: https://x.com/elonmusk/status/2121648438144024943. It says: "Yes, the green flame is caused by burning copper from depleting fuel in the regenerative cooling circuit and going oxygen-rich (closer to stoichiometric temperature) in the main combustion chamber. Slight underperformance of engines on this flight is the reason. The booster is me[ant to land with tiny residuals]…"
  - Per Wikipedia, the same post gives the fix: Raptor V3.2 performance and consistency, and flight software that does "MECO1 about one second earlier".
- Secondary coverage: https://teslanorth.com/2026/11/14/musk-starship-flight-15-booster-low-fuel/ and https://hotair.com/john-s-2/2026/11/14/heres-why-the-flight-15-booster-catch-was-abandoned-n3821015.
  - The second quotes SpaceX's Dan Huot: the booster aborted for a GNC issue, hovered, cut its engines, and the flight termination system triggered.
- What can be said: this is Musk's account, not a published investigation.
- What not to say: that it was "the three center engines". That detail came only from a social-media description.

**SN8, 9 December 2020.** Musk said the fuel header tank pressure was low during the landing burn, the touchdown velocity was too high, and the vehicle was destroyed (rapid unscheduled disassembly).
- Sources: https://everydayastronaut.com/starship-sn8-12-5-kilometer-hop-post-launch-review/ ("Fuel header tank pressure was too low during the landing burn"), and https://www.teslarati.com/spacex-starship-nearly-sticks-landing-high-altitude-debut (the green plume "likely explained by extremely oxygen-rich combustion").
- For SN8, the copper explanation comes from commentators, not from a SpaceX statement. Say so, and let the 2026 post carry the explicit claim.

**F-1.**
- https://www.nasa.gov/history/solving-combustion-instability-and-saving-americas-first-trips-to-the-moon
  - The solution took "more than three years".
  - Instability could "burn through the thrust chamber in milliseconds".
  - The plate was flat, and it was too late to redesign it, so copper baffles were added between the injector holes to make compartments.
  - A small bomb was set off in the chamber at ignition to provoke instability.
  - From 1967 to 1973, "65 F-1 engines propelled 13 Saturn V rockets" without instability.
- https://enginehistory.org/Rockets/RPE08.11/RPE08.12.shtml (McCutcheon): a flat face with about 31 rings, split into 13 compartments by 2 circular and 12 radial baffles. Fuel rings are drilled as fuel-on-fuel doublets and oxidizer rings as ox-on-ox doublets, so the F-1 uses **like** doublets.
- No authoritative count of tests was found. "About 2,000 full-scale tests" is widely quoted (Oefelein & Yang 1993), and lesson 11 already says "on the order of two thousand". Hedge it or leave it out.

**RD-170 and RD-180.** https://www.yang.gatech.edu/publications/Journal/C&F%20(2018,%20Wang)%20RD170%20injector.pdf: gas-centered swirl coaxial elements. Hot oxygen-rich gas goes down the center post, and liquid kerosene enters the annulus tangentially and swirls.
- **The brief was wrong here:** in the RD-170, only the oxidizer is gas.
- Raptor (full flow) is the engine where both propellants arrive as gas. Its element design is not published, so do not call Raptor's elements "swirl".

**Soyuz.** Pyrotechnic igniters are inserted into each chamber through the nozzle before launch.
- Sources: https://www.paulkienitz.net/rockets/o/soyuz (an informal page) and the Wikipedia RD-107 article ("ignited with a pyrotechnic ignition system").
- The "wooden frame" detail is not confirmed. Leave it out.

**From memory, not re-checked this session** (all standard, but cite carefully):
- J-2 shear coaxial, about 614 elements; RS-25 shear coaxial, 600 elements.
- Pintle on the LM descent engine (TRW) and on Merlin. Lesson 11 states this too.
- TEA-TEB on the F-1 (hypergol cartridge) and on Merlin; its green comes from boron.
- Augmented spark igniters on the J-2, RS-25 and RL10.
- Raptor's spark torch, per SpaceX (lesson 15 says so).

## Facts still in doubt

- The numerical values of Sutton's L* table.
- The constant K, about 1 mm²/s, and a critical Weber number of about 12. Both are order-of-magnitude only.
- Naming an engine for the unlike doublet. The draft drawing says only "many small thrusters".
- Which propellant is the central one in the Merlin and LMDE pintles. The drawing is generic.
- Whether instability multiplies the heat flux "several times". Hedge it.
- Which propellant leads in each engine's start. Keep the start sequence generic.

## Overlaps for the later rewrite of the old lessons

These passages should become pointers to this lesson:

- **Lesson 11** (`turbopumps-feed`), section "Injectors": element types and engines. Section "Instability and other hazards": instability, the F-1, the start-sequence sentence. Keep there the orifice equation and injector stiffness, which this lesson cites.
- **Lesson 15** (`throttling-gimbaling`), "Restarting in flight", the paragraph "What ignites it?": TEA-TEB, torch igniters, hypergolics.
- **Lesson 12** (`engine-cooling`): the film-cooling paragraph and the hot-oxygen/copper remark. This lesson adds the core mixture-ratio shift.
- **Lesson 09** (`combustion`): the `:::rule` "copper wall exposed to hot oxygen will burn". This lesson's green-flame section is the worked case.
- **Lesson 08** (`nozzle-performance`): the c* efficiency bullet.

## Next steps, in order

1. Read the AUTHORING sections and the sample lessons listed in the brief.
2. Write the lesson in one pass. Keep each section under about 900 words, and split sections if needed.
3. Write the glossary file.
4. Move the drawings back into `content/03-propulsion/figures/` and add the `::figure` lines.
5. Run `bun run check --lesson injection-ignition` until it shows 0 errors and 0 warnings.
6. Run `bun scripts/content.ts sample injection-ignition --problem <id> --n 2` for each problem, and check the arithmetic by hand.
7. Run `bun scripts/voice-lint.ts injection-ignition`. Read its list of short last sentences and make sure none is a moral.
8. Capture each drawing in both themes and at phone width, and fix any label collisions. Keep up to three small screenshots in this folder.
9. Run `bun scripts/content.ts graph`, then `bun run check`, `bun test` and `bun run build`.
