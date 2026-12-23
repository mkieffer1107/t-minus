# thermal-2

Lessons: `radiators-heat-rejection`, `cryogenics`, `thermal-protection`. All three finished. `check` 0 errors and 0 warnings, `try.ts` nothing to fix, `voice-lint` 0 flags, `spelling` clean, `arith.ts` clean for every new problem. Every new numeric and formula problem was solved again from its prompt in a spec, with the likely wrong ways.

## radiators-heat-rejection (33 → 95 min)

**Stops.** (1) The panel area from load, faces, emissivity and two temperatures. (2) The least heat a radiator must reject behind an ideal heat pump, Q·Th/Tc (the text used to state only the 14%). (3) The fraction of the flux lost for a small drop dT.

**Practice.**
1. `panel-for-a-box`, half-done: panel area for a box behind a joint and heat pipes (needs thermal-circuits).
2. `radiator-temperature`, existing: temperature a panel of fixed size must run at.
3. `heat-pump-or-not`, steps: load with a real pump, radiator saved, then area saved once the extra solar array is counted (sign decides).
4. `one-loop-or-two`, engineering call: mass saved by a second coolant loop, negative if one is lighter.
5. `panel-offer`, written: reply about a catalog panel that claims more than a black body could shed.
6. `cold-end-of-the-panel`, steps: dT/dA along a radiator, integrate, size it, compare with the isothermal estimate (first-order-odes).
7. `running-hot`, diagnosis: has the paint darkened or has the path to the panel failed? Rise in α, 0 if the paint isn't to blame (radiation-space). Zero in about half the variants.

**Objective changed.** "Describe heat pipes and pumped fluid loops" now asks for the temperature the panel can run at.

**Other.** One section went over 700 words with its new stop, so I added a heading, "The temperature lost on the way", in front of "However good the links are". Existing headings are unchanged. `loop-flow` moved up a few paragraphs so that it stays in "Carrying heat to the radiator".

## cryogenics (36 → 95 min)

**Stops.** (1) Sum the reflections in one gap: the fraction absorbed by the far surface. (2) The flux through N shields in terms of that through one gap. (3) The fraction of a spherical tank's load that boils each second.

**Practice.**
1. `layers-for-the-coast`, half-done: number of shields for a boil-off allowance, with struts and real seams counted.
2. `fraction-per-day`, existing: daily loss of a spherical tank.
3. `chill-both-tanks`: extra propellant a stage can burn when both propellants are densified by different amounts (combustion). Either tank can be the limit.
4. `struts-or-blanket`, test record: two boil-off tests at different wall temperatures, share of the leak that comes along the struts (thermal-circuits).
5. `one-restart`: thruster propellant for settling plus oxygen boiled by the warm pump (vectors-kinematics, thrust).
6. `vent-or-cool`, steps: break-even time of a cryocooler, in days for hydrogen, then mass saved for a given stay (sign decides).
7. `blanket-on-the-pad`, written: reply to "leave the foam off, the blanket is 168 times better".

**Objectives changed.** "Describe chill-down, settling and the problems of long-duration storage" became two: estimate what a restart costs, and decide between venting and a cryocooler.

**Other.** The hydrogen `:::think` no longer says where to look for its answer.

**Not done.** The boil-off rate Q/h is still handed over: the sentence before it is the derivation. The Carnot minimum for a refrigerator is still quoted with its link, because the radiators lesson now derives it.

## thermal-protection (32 → 95 min)

**Stops.** (1) The wall temperature in radiative equilibrium. (2) Recession from heat load, heat of ablation and density. (3) Depth the heat reaches in a time t. Plus an ordinary think: why steel under the tiles, when it's three times as dense?

**Practice.**
1. `smallest-nose`, half-done: smallest nose radius for tiles or carbon-carbon (reentry).
2. `is-the-margin-enough`: kelvin left when the flux estimate and the emissivity both go against you, negative if past the limit.
3. `ablator-mass`, existing: triangular pulse with a margin.
4. `how-thick-a-tile`, steps: thickness formula, aluminum skin, then kg/m² saved by a steel skin, sign decides (thermal-circuits).
5. `fly-it-again`: a shield measured after one flight, millimeters to spare on a lunar return. H_eff has to come from the first flight. Negative in about a third.
6. `thicker-tiles`, written: reply to "use Shuttle tiles from the Moon, only thicker".
7. `gouged-tile`, diagnosis: depth of a gouge from skin temperatures behind sound and damaged tiles.

**Objectives changed.** The ablator and tile objectives now ask for a size as well as an explanation, and the last one asks for a choice.

**Other.** `radiation-space` came out of `exercises`: nothing in the seven needs more of it than this lesson teaches again. `thermal-circuits` went in. `wall-temperature-expr` has symbols, `lhs` and two catches.

## For somebody else

- `thermal-circuits` isn't a prerequisite of `thermal-protection`, though its text and two of its practice problems use it. It comes earlier in the course, so nothing breaks, but it would be right to add it to `prereqs`. I didn't, because that changes what is unlocked for the learner.
- `heat-transfer-modes`, problem `radiation-vs-conduction`, mentions ε/(2−ε) in its solution. That's close to what the first stop in cryogenics asks for. Fine by me, but whoever has that file may want to drop it.

## Not sure of

- `how-thick-a-tile` and `gouged-tile` ignore the heat stored in the tile, which for a thick tile is about as much as the aluminum skin stores. The prompts say so, and for the thickness it errs on the safe side. In `gouged-tile` it adds to the uncertainty of the depth.
- The masses per watt of a cryocooler system (0.15 to 0.3 kg/W), the heat pump's 35 to 50% of Carnot, and the 70 to 150 kg for a second loop are plausible round figures of mine, not sourced. They're given in the prompts as the problem's own data.
- `gouged-tile` accepts ±10%, so that a reader who takes the skin's rise as a straight line is accepted too.
