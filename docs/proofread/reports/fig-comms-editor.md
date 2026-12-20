# fig-comms: editor's settlement of the comms figures

Files edited (all on my list): `_comms2-link.ts`, `link-budget-calculator.tsx`, `array-factor.tsx`,
`network-model.tsx`, `_network-model-truth.ts`, `_laser-terminal-model.ts`, `laser-terminal.tsx` (all in
`src/widgets/comms/`). New test file: `tests/comms-figures.test.tsx`. I did not edit `latency-by-route.tsx` (another editor
is changing its formula; see below), any lesson, `src/widgets/lib` or any existing test.

## The proofreader's "For the editor" items

### 1. Plot tick labels with hyphens (`src/widgets/lib/Plot.tsx`)
Not mine, and I left lib alone. A server render of array-factor in the current working tree already shows real minus signs on
both axes ("−40 … −10", "−80 … 80"), so it looks fixed by whoever owns lib.

### 2. network-model caption: "about 270 s" against a 260 s handover
Confirmed. PASS = 269.3 s is the time above the 25° mask (2λc = 16.92° of a 5,730 s orbit). The terminal serves the most
advanced satellite still above the mask, so it hands over once per spacing: SPACING / RATE = 16.36° / 0.0628°/s = 260.5 s.
The "Next handover" read-out tops out at 4 min 20 s. The next satellite rises 0.55°, or 8.8 s, before the old one sets.
The lesson only claims the 270 s pass ("t ≈ 270 s ≈ 4.5 minutes"), which is still true. So the caption was the only thing
wrong.
- `_network-model-truth.ts`: added `export const HANDOVER = SPACING / RATE;` (260 s). Also corrected three code comments
  that disagreed with the code: λc "(8.42)" → "(8.46)"; header "= 8.4 deg" → "8.5 deg"; "the 16.8 deg window" → "16.9 deg"
  (plus a note on the 9 s overlap and the 260 s handover); `Route.serving` "(-8.0 to +8.4 deg)" → "(-7.9 to +8.5 deg)".
  None of these comments is shown to the reader.
- `network-model.tsx` caption, old: "The two stops on the rail mark the 25° elevation mask, so each satellite serves the
  house for about {PASS} s before a handover."
  New: "The two stops on the rail mark the 25° elevation mask. Each satellite stays above it for about
  {Math.round(PASS / 10) * 10} s, and the next one follows {Math.round(HANDOVER / 10) * 10} s behind, so it has already
  risen when the old one sets and the terminal hands over." This renders as 270 s and 260 s. It agrees with the lesson's
  270 s pass, its make-before-break handover, and the read-out's 4 min 20 s.

### 3. Crosslink 1,977 km (arc, laser-terminal) against 1,970 km (chord, network-model)
The laser path is the chord: 2 (6371 + 550) sin(π/22) = 1,969.9 km. The arc is 1,976.6 km.
- `_laser-terminal-model.ts`: the shell now comes from `_network-model-truth` (`R_E`, `ALT`, `MU`, `PER_PLANE`), so both
  figures use one shell. `isl.km: 1_977` → `isl.km: CROSSLINK_KM`, so both figures show one number by construction. This also
  drops the 6378.137 km radius the speed used to be computed with.
  - The reader now sees "LEO crosslink, 1,970 km". At a 10 cm aperture the crosslink spot is 38.9 m (was 39.0 m).
  - v⊥ is still 2.2 km/s (2.160) and the point-ahead is still 14 µrad.
- Lesson problem that quotes the old number (I did not edit it): `content/12-comms/11-optical-comms.md` line 137, problem
  `photons-per-bit`:
  `  - {where: two LEO satellites in the same orbital plane, R: 1977, rate: 100}` →
  `  - {where: two LEO satellites in the same orbital plane, R: 1970, rate: 100}`.
  No prose in any lesson quotes 1,977 km, 39 m or the crosslink speed.

### 4. link-budget caption: "The path-loss bar usually dwarfs everything else"
Confirmed false. The "÷ N₀" bar (+206.8, +207.5, +215.6) is larger than the path loss in LEO (175.3), about equal in GEO
(205.6), and two-thirds of it for Voyager (318.5). Among the losses, though, the path loss is always the largest, for any
slider setting: at least 142.0 dB (300 km, 1 GHz), against at most 90 dB for "÷ bit rate", 14 for Required, 12 for Losses
and 10 for Tx power.
- Old: "The path-loss bar usually dwarfs everything else, which is why distance dominates."
- New: "Of the losses, the path loss is always by far the largest, which is why distance dominates."

### 5. "−0.0" (and the text-patched minus signs in link-budget and array-factor)
Both now go through the toolkit's `formatNumber`, which prints a real minus sign and never −0.
- `_comms2-link.ts`: new `fmtDb(v, plus)`, which is `formatNumber(v, ".1f")` with a "+" on gains. It never prints "−0.0"
  or "+0.0"; the old code could show "+0.0", for example for a 1.01 W transmitter.
- `link-budget-calculator.tsx`:
  - The EIRP, Path loss, G/T, C/N₀ and Margin read-outs all use `fmtDb`.
  - The bar labels in both layouts use one `valText` → `fmtDb`. The wide layout had its own duplicate expression, which is
    gone.
- `array-factor.tsx`: `String(Math.round(x)).replace("-", "−")` → `formatNumber(x, "int")`, for the phase step and the
  grating lobes. Rendered at spacing 2, steer 30°: phase step "0", lobes "−90°, −30°, 0°, 90°". At steer −30°: "−90".
- Same defect found in `network-model.tsx`: `fmt` was `toFixed().replace("-", "−")`. The Satellite position slider steps
  from −7.905° in 0.1° steps, so it reaches −0.005° and showed "−0.0 °". The animation and the screen-reader text could
  show it too. `fmt` is now `formatNumber(v, \`.${digits}f\`)`.

### 6. LEO EIRP: 15.0 dBW in the figure, 14 dBW in the lesson
- **The numbers.** From the lesson's numbers, P_t = 5 W = 6.99 dBW and G_t = 8 dBi.
  - The figure shows P_t + G_t = 14.99 → "15.0".
  - The lesson defines EIRP = P_t + G_t − L_t. Its LEO satellite has a 1 dB line ("3 dB of other losses (1 dB of line loss,
    and 2 dB …)"), so its EIRP is 13.99 → 14 dBW.
- **Which is right.** The lesson is right by its own definition, and both sums are done correctly. The figure books the line
  loss under "Other losses", as all three of the lesson's tables do ("Losses −3.0 dB"; GEO "lines, rain, …"; Voyager "…
  and the lines"). So its read-out is the EIRP before the line loss.
- **Why only the label changed.** Moving the line loss into the EIRP would change the waterfall away from the lesson's
  tables, or would need a new hidden input. So the label now says what the number is: `label="EIRP"` →
  `label="EIRP before line loss"`. The value is unchanged: LEO 15.0, GEO 51.0 (the lesson's 51), Voyager 61.7.
- No lesson change is needed.

### 7. `fmtRate` e-notation
Confirmed: "1.07e-13 bit/s" at the extreme corner. Same defect in another place: `toPrecision(3)` also prints "1.00e+3"
for any rate in [999.5, 1000) of a unit, for example 999,700 bit/s → "1.00e+3 kbit/s".
- `fmtRate` now rounds to 3 significant figures first, then picks the unit and formats with `formatNumber(…, "3")`:
  - "1.07 × 10⁻¹³ bit/s"
  - "1.00 Mbit/s"
  - the presets are unchanged: 356 Mbit/s, 179 Mbit/s, 286 bit/s.
- I also found and fixed a reachable defect: the Transmitter power slider printed "1.00e+3 W" at its 1000 W end. Its
  format is now `formatNumber(v, "3")` → "1000".
- `fmtTime` has the same pattern, but its window (299,642 to 299,792 km) cannot be reached: the distance slider only gives
  3-figure values (299,000 → 997 ms; 300,000 → 1.00 s). I left it.

## The proofreader's wording changes (re-read)
I kept all of them:
- hamming "WRONG" → "wrong"; s₁/s₂/s₄ subscripts.
- link-budget "Gains (green) add, losses (red) subtract". This is true in both layouts.
- laser-pump "just matches"; "all the extra pumping goes into laser light". Right for the model's slope of one laser photon
  per extra excitation.
- laser-terminal "Fraction of the beam on a 40 cm receiver". This is the lesson's phrase "the fraction of the beam that
  lands on the receiving telescope".
- latency-by-route "Slide the ground distance".
- network-model "with the gateway near, it usually goes up …". The near gateway gets a bent pipe 66% of the time.

Two of the text patches were replaced by the toolkit's formatting (item 5): array-factor's minus signs and link-budget's.

## Taste items
- **link-budget "Tx/Rx antenna gain".** Changed. The DSN lesson tells the reader to "set the receive gain to 68 dBi", and
  "Rx" is used nowhere in the book.
  - `"Tx antenna gain"` → `"Transmit antenna gain"`, `"Rx antenna gain"` → `"Receive antenna gain"`.
  - The waterfall's bar labels stay "Tx power / Tx gain / Rx gain": twelve columns leave no room for more.
- **Title "A link budget, add by add"** → "A link budget, line by line". It now matches the caption's "every bar is one line
  of the budget". The title is quoted nowhere else.
- **"System noise temp T_s"** → `System noise temperature <M>{"T_{\\text{sys}}"}</M>`, following the coordinator's T_sys
  note. This is the only T_s label in my figures.
- **latency-by-route "a fixed 4h of climbing"** (can read as four hours). Not touched: the coordinator says the
  satellite-networks editor is changing this formula and the caption numbers that follow from it (4h → 2h). Suggestion for
  them: write it `<M>{"2h"}</M>` in the caption so it cannot read as hours.
- **laser-terminal "quad-cell detector".** Changed to the lesson's term, "quadrant detector", in the caption (twice) and the
  aria-label.
- **laser-terminal "2v sin(φ/2)" with v and φ undefined.** The crosslink's `why` is now computed from the shell: "2v sin(φ/2)
  for two neighbors φ = 16.4° apart in one orbital plane, each moving at v = 7.6 km/s".
- **comms1-capacity unit "dB min".** Left: it is correct (the least E_b/N_0 at which that capacity can be reached), and only
  terse.
- **optical-comms lesson "then add a pointing error"** while the figure starts at 6 µrad. I kept the figure's default, which
  shows the −3.2 dB cost straight away. Suggested lesson wording is below.

## Lesson sentences that need changing (I did not edit lessons)
1. `content/12-comms/11-optical-comms.md` line 137 (problem `photons-per-bit`):
   `R: 1977` → `R: 1970` (item 3).
2. `content/12-comms/10-laser-physics.md` line 161, the sentence before the pump figure. Same overstatement as the old
   caption: the quantum defect, and the lesson's own later "with an efficiency that depends on the design".
   Old: "Then, at one particular pump rate, it stops filling, and every extra bit of pump comes out as laser light instead."
   New: "Then, at one particular pump rate, it stops filling, and every extra bit of pumping goes into laser light instead."
3. Optional. `content/12-comms/11-optical-comms.md` line 249:
   Old: "…; then add a pointing error, and switch on tracking to watch the steering mirror take it out."
   New: "…; then raise the pointing error, and switch on tracking to watch the steering mirror take it out."

No lesson quotes the changed figure numbers or labels otherwise:
- The network-model's 260 s is new. Its 270 s is the lesson's pass.
- EIRP's value is unchanged. The DSN lesson's "rate at 0 dB margin" and "light time" labels are unchanged, and its
  "receive gain" now matches the slider.

## Tests run
- `bun run typecheck`: exit 0, no errors (tests included).
- 147 pass, 0 fail across these tests:
  - `bun test tests/widgets.test.tsx tests/qa-widgets-a.test.tsx tests/qa-widgets-b.test.tsx`
  - `tests/laser-terminal.test.ts tests/network-model.test.ts`
  - the new `tests/comms-figures.test.tsx`
- No existing test pinned the old behavior.
- New `tests/comms-figures.test.tsx` (8 tests) covers:
  - `fmtDb`: no −0.0 or +0.0, real minus signs.
  - `fmtRate`: no e-notation, rounding across unit boundaries, preset rates.
  - The caption's path-loss claim at the slider extremes.
  - The EIRP labelling (15.0 before the line loss, 14.0 after it).
  - One crosslink in both figures (1,970 km chord).
  - The 270 s pass, the 260 s handover, the read-out's maximum and the 9 s overlap.
  - The array-factor read-outs at steer −30° and at spacing 2.
  - A render of link-budget at all three presets, with no badly formed number anywhere.
- `bun run check --part comms`: 0 errors, 0 warnings.
- Server renders of every edited figure: no hyphen-minus number, "−0.0", "+0.0" or e-notation in any visible text.
