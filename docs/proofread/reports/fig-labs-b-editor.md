# fig-labs-b: editor's report

Files edited (all on my list): `src/widgets/labs/` ascent-lab, gps-solver, hopper-lab, landing-by-guidance, landing-by-hand, landing-by-rule, landing-dispersion, landing-optimiser, orbit-mission-planner, orbit-sandbox, pid-lab (`.tsx`). Not edited: `_pid-sim.ts`, `gps-flatland.tsx`, any lesson, lib, test or other file. No simulator, model or layout changed. Only number formatting and three strings changed (the hopper verdict, the Fire button, "setpoint").

Summary: every number the reader sees in the batch now goes through `formatNumber`, which gives a real minus, never "−0" or "−0.000", and no e-notation. The ascent lab now opens on "Perigee × apogee: −2,741 × 640 km". The hopper's in-flight tilt failure has its own true message. Fire is a plain word. Reader-visible "set-point" is now "setpoint". Two lesson sentences need changing (GPS recap; ascent "Nelder-Mead"), plus two optional ones (a hopper table row, the 3,857 m/s rounding). The landing ellipse sentence has already been changed by someone else and now agrees.

---

## 1. Hyphen-minus, "−0" and e-notation in displayed numbers: fixed

Every change below is `x.toFixed(n)` → `formatNumber(x, ".nf")`, `Math.round(x).toLocaleString("en-US")` → `formatNumber(x, "int")`, or one of the cases listed. The digits are the same except where a line says otherwise.

**ascent-lab.tsx** (import `formatNumber`)
- Helpers:
  - `commas = (v) => Math.round(v).toLocaleString("en-US")` → `formatNumber(v, "int")`.
  - `fix1 = (v) => (Math.abs(v) < 0.05 ? "0.0" : v.toFixed(1))` → `formatNumber(v, ".1f")`.
- `orbitText()`: old `` `${p.toLocaleString("en-US")} × ${a}` `` → new `` `${commas(km(f.perigee))} × ${a}` ``, with the apogee through `commas` too.
  - The lab opens (kick=0) on **"−2,741 × 640"**. Before, it was "-2,741 × 640".
- Line under the picture:
  - old `` h ${(now.h / 1000).toFixed(0)} km · v ${(now.v / 1000).toFixed(2)} km/s · γ ${fix1(…)}° · ${now.gload.toFixed(1)} g ``
  - new `` h ${commas(now.h / 1000)} km · v ${formatNumber(now.v / 1000, ".2f")} km/s · γ ${fix1(…)}° · ${formatNumber(now.gload, ".1f")} g ``
  - A crash ends below −1 m, which used to print "h -0 km". γ is negative on every descent.
- Slider formats (`v.toFixed(n)` → `formatNumber(v, ".nf")`):
  - Mission time (0)
  - Pitch kick (2)
  - Upper-stage pitch θ₂ (1), whose range is −10…50°
  - Level-off time (0)
  - Payload (1)
- Goal chip `Losses < ${(LOW_LOSS_TARGET / 1000).toFixed(1)} km/s` → `formatNumber(…, ".1f")`. It still reads "1.6".
- Ledger table: `fmt = (v) => Math.round(v).toLocaleString("en-US")` → `fmt = commas`. The kick-4 crash's "-110" and "-1,537" now print with a real minus.
- MECO note:
  - `Math.round(meco.t)` and `Math.round(meco.h / 1000)` → `commas(…)`.
  - `(meco.v / 1000).toFixed(2)` → `.2f`.
  - Unused propellant `.toFixed(1)` → `.1f`.
- Sweep tooltips:
  - old `` kick ${c.kick}°, θ₂ ${c.pitch2}°: perigee ${Math.round(c.perigee / 1000)} km, losses ${Math.round(c.loss)} m/s ``
  - new `` kick ${formatNumber(c.kick)}°, θ₂ ${formatNumber(c.pitch2)}°: perigee ${commas(c.perigee / 1000)} km, losses ${commas(c.loss)} m/s ``
  - These now read "θ₂ −10°", "perigee −1,234 km" and "losses 1,927 m/s", grouped the way the ledger groups numbers. The same change applies to the "hits the ground" tooltip.
- Sweep axis labels: `k.toFixed(1)` → `.1f`, and `` `${p}°` `` → `` `${formatNumber(p)}°` ``, so the first one reads "−10°".
- Note under the sweep: the loss range `${Math.round(lossLo)}–${Math.round(lossHi)}` → `commas`, and the payload `.toFixed(1)` → `.1f`.

**pid-lab.tsx** (import `formatNumber`)
- `fmt = (v, d = 1) => (Number.isFinite(v) ? v.toFixed(d) : "—")` → `formatNumber(v, `.${d}f`)`.
  - This covers every `fmt` readout, including the broom's Tilt and Hand speed, which went negative and could show "-0.0".
- Broom clock `` `t = ${t.toFixed(1)} s` `` → `` `t = ${fmt(t)} s` ``.

**hopper-lab.tsx** (import `formatNumber`)
- `fmt` changed the same way as in pid-lab. Added `int = (v) => formatNumber(v, "int")`.
- These now print a real minus: the pole list ("−0.85 ± 0.69j"), the wind label, the Tilt θ readout and the Gimbal δ readout.
- Ground scale labels: `` `${gx} m` `` → `` `${int(gx)} m` ``, so they read "−10 m" and so on.
- Mass readout: `fmt(mass, 0)` → `int(mass)`, which reads "2,000".
- Gain table: "at {mKey} kg" → `{int(mKey)}`, which reads "2,000 kg".
- The Monte-Carlo sentence also changed (see item 3).

**orbit-sandbox.tsx** (import `formatNumber`)
- Drift line:
  - old `` energy drift since last burn: ${drift < 1e-12 ? "< 1e-12" : drift.toExponential(1)} ``
  - new `` energy drift since last burn: ${drift < 1e-12 ? "< 10⁻¹²" : formatNumber(drift, "e1")} ``
  - It now reads "1.9 × 10⁻¹" for Euler at 20 s and "1.0 × 10⁻⁹" for RK4 (the lesson's "one part in 10⁹"). `drift` is an absolute value, so it is never negative.
- Energy readout:
  - old `` `${el.energy < 0 ? "−" : ""}${Math.abs(el.energy / 1e6).toFixed(4)}` ``
  - new `formatNumber(el.energy / 1e6, ".4f")`
  - It still reads "−29.4344" but can no longer print "−0.0000".
- Speed readout `.toFixed(3)` → `.3f`. Relative speed `.toFixed(2)` → `.2f`. Hohmann percentage `.toFixed(1)` → `.1f`.

**landing-optimiser.tsx** (import `formatNumber`)
- Corner label `loss ${view.loss.toPrecision(3)}` → `formatNumber(view.loss, "3")`. "loss 4.95e+5" now reads "loss 495,000".
- Miss / speed readout: `.toFixed(2)` → `.2f`.
- Best guidance readout: `` `${best.prop.toFixed(1)} kg (${best.T} s)` `` → `` `${formatNumber(best.prop, ".1f")} kg (${formatNumber(best.T)} s)` ``.
- Fuel-weight labels: `w.toLocaleString("en-US")` → `formatNumber(w, "int")`.

The same pattern also appeared in files the proofreader did not name, and I fixed it there too:
- **landing-by-hand.tsx**:
  - The verdict speed (`.1f`/`.0f`) and heights (`int`).
  - The hints: "First lit at …", "must start by about …" and "From … m a free fall ends at … m/s".
  - The propellant hint (`.2f`).
  - The caption: "2,500 m up, falling at 200 m/s" (`int`).
- **landing-by-rule.tsx**: the outcome texts (`.1f`, `int`) and the Burn / propellant readout (`.1f`, `.2f`).
- **landing-by-guidance.tsx**: the verdict ("Landed … m off at … m/s" / "Hit … m off …") and the corner label (start offset, height, t).
- **landing-dispersion.tsx**:
  - 1-σ ellipse readout `` `${stats.e.a.toFixed(2)} × ${stats.e.b.toFixed(2)} m` `` → `.2f`.
  - Scale label `` `r = ${view} m` `` → `` `r = ${formatNumber(view, "int")} m` ``, which reads "r = 1,000 m".
- **orbit-mission-planner.tsx**:
  - `fmtMkm`: `(km / 1e6).toFixed(2)` / `Math.round(km).toLocaleString(…)` → `formatNumber(…, ".2f")` / `formatNumber(km, "int")`.
  - The "Mars leads Earth by" readout and the arrival v∞ readout.
  - The departure-day slider text (day, φ) and the v∞ slider.
  - The φ label in the drawing.
  - The "Ideal Hohmann" line.
  - The digits are unchanged: "577,000 km", "2.94 km/s", "44.3°".
- **gps-solver.tsx**: the matrix cells used `(v < 0 ? "−" : "+") + Math.abs(v).toFixed(3)`. That printed "−0.000" for an entry that rounds to zero, which happens when a satellite is dragged to azimuth 0/90/180/270° or elevation 90°. It now uses a new `signed3(v)`: `formatNumber(v, ".3f")` with a "+" in front unless the number is negative or zero, so those entries read "0.000".

Left as they are:
- `gps-flatland.tsx`: every number already goes through Readout.
- `_pid-sim.ts`: has no visible text.
- Day counts in the mission planner ("day 1200"): they match the slider and the plot axis, which also write four-digit integers without a comma (formatNumber's default).

Outside my list (fig-labs-a owns `_orbit-ui.ts`):
- `fmtKm` takes the sign before rounding, so a value between −0.5 m and 0 prints "−0 m". This could happen with a periapsis a fraction of a meter below the surface. It is unlikely but possible.
- `fmtInt` in `_orbit-core.ts` is correct.

Check: I rendered every figure in the batch with 28 prop sets (`renderToString`, script `docs/proofread/reports/fig-labs-b-ed/render.tsx`). The visible text contains no hyphen before a digit, no "e+"/"e-" exponent, no "−0", no NaN or Infinity, and no "set-point".

## 2. Hopper "Landed tilted 2° and tipped over": fixed

hopper-lab.tsx, `landingVerdict()`:
- old:
  ```ts
  if (Math.abs(td.tilt) >= LANDING_SPEC.tilt || td.maxTilt >= LANDING_SPEC.maxTilt) return `Landed tilted ${fmt(Math.abs(td.tilt) / DEG, 0)}° and tipped over`;
  ```
- new:
  ```ts
  if (Math.abs(td.tilt) >= LANDING_SPEC.tilt) return `Landed tilted ${fmt(Math.abs(td.tilt) / DEG, 0)}° and tipped over`;
  // Upright at touchdown, but it swung past the in-flight limit on the way: say that, not a touchdown tilt.
  if (td.maxTilt >= LANDING_SPEC.maxTilt) return `Landed, but tilted past ${int(LANDING_SPEC.maxTilt / DEG)}° in flight`;
  ```

Notes:
- A flight past 60° is already "Lost control and tipped over", so the new message covers a swing between 30° and 60° that recovered.
- `judge()` still fails such a flight, so the status stays red.
- The case is real. In the Monte-Carlo with K_pθ 4, K_dθ 1.5 and a 140 ms delay, one flight touched down at 4.6° after reaching 48.7°. The old text would have called it "Landed tilted 5° and tipped over".
- No lesson or test quotes the verdict.

## 3. Hopper Monte-Carlo sentence and gain table: fixed

- Mass range and gain table now use thousands separators: "mass (1,600–2,000 kg)" and "at 2,000 kg".
- The sentence now names the one randomized quantity it left out:
  - old "with its own tilt (σ {MC_SPREAD.tiltSigma}°), mass (…)"
  - new "with its own tilt (σ {MC_SPREAD.tiltSigma}°) and tilt rate (σ {MC_SPREAD.rateSigma}°/s), mass (…)"
  - The tilt rate is drawn in `_hopper-jax.ts` line 182 as `omega0: MC_SPREAD.rateSigma * D * rnd()`.

**Lesson, optional:** content/09-control/13-lab-tvc-hopper.md, the "What varies" table (line ~366). After the row `| Initial tilt | σ = 4° |`, add the row `| Initial tilt rate | σ = 3°/s |`.

## 4. PID lab: setpoint spelling and formatting only (simulator unchanged, per the coordinator)

- "set-point" → "setpoint" in the five places the reader sees it:
  - the caption ("Step setpoint")
  - the button ("Step setpoint ↑ 5 m")
  - the drawing's aria-label
  - the label on the dashed line in the drawing
  - the plot series legend
- Variables and ids are unchanged. The two "set-point"s in `_pid-sim.ts` are code comments and were left.
- Number formatting: see item 1.
- Caption "limited to ±2 g": the code uses 20 m/s² (2.04 g), so I left it as a fair round figure.

**For the PID lesson's editor.** These facts come from `_pid-sim.ts` as it stands: a 50 Hz zero-order-hold controller and 12–30 kN of thrust at 2,000 kg, so the engine can give at most +5.19 m/s² up and −3.81 m/s² down. Periods were measured between zero crossings of z − r, from rest.
- Default step size is 5 m. The button steps up by that size, then changes to "↓ back".
- K_p 0.5, P only:
  - The period is 8.89 s.
  - The swing grows slowly, from 5 m to 5.21 m over 30 s, because the zero-order hold adds a little energy each cycle.
- K_p 2 from rest, by step size:

  | Step | Period | Clipping |
  |---|---|---|
  | 1–1.8 m | 4.44 s | none |
  | 2 m | 4.46 s at first, 4.6 s after 30 s | slight, at the top (asks 4 m/s² against 3.8) |
  | 5 m | 6.5 s at first, 6.8 s later | throttle at a limit 78 % of the time |
  | 20 m | 13.1 s | |

  The proofreader got 4.75 s at 2 m and 63 % at 5 m by averaging over a different window. Their 6.8–7.0 s at 5 m agrees with mine.
- Raising K_p from 0.5 to 2 mid-swing in the 5 m oscillation (the lesson's procedure):
  - The period is 4.9–6.7 s, depending on the phase at the switch.
  - It grows by about 0.1 s per swing.
- Windup step (feed-forward off, K_p 1, K_d 1.6, K_i 0.3, 20 m):

  | | Pinned at 100 % | Then at the 40 % floor | Overshoot | Settling |
  |---|---|---|---|---|
  | Without anti-windup | 1.86 s (t = 1.02–2.88 s) | 3.04 s | 57.7 % | 14.5 s |
  | With anti-windup | 1.28 s | | 22.3 % | 9.8 s |

## 5. 🔥 on the Fire button: fixed

landing-by-hand.tsx: `🔥 Fire (hold)` → `Fire (hold)`. The lesson's "hold **Fire**" still matches.

## 6. Lesson sentences against the figures

Exact replacements. I edited no lesson.

1. **content/12-comms/13-lab-gps-solver.md, recap, line 402.** The figure, with the clock left out, puts the fix 89.1 km away (83.9 km down, 30.1 km horizontal) for every noise seed.
   - Old: "Leaving the clock out puts the fix nearly 100 km away, mostly downward, and leaves residuals that no position can explain."
   - New: "Leaving the clock out puts the fix about 90 km away, most of it downward, and leaves residuals that no position can explain."
2. **content/04-flight/07-lab-ascent-sim.md, "Nelder-Mead" → "Nelder–Mead".** The figure's tooltip and `_ascent-model.ts` use the en dash, and the course writes "Gauss–Newton" the same way.
   - Line 271:
     - Old: "The optimizer is a Nelder-Mead search."
     - New: "The optimizer is a Nelder–Mead search."
   - Line 20 (frontmatter notes), optional:
     - Old: "The optimizer is Nelder-Mead (derivative-free), not gradient-based."
     - New: "The optimizer is Nelder–Mead (derivative-free), not gradient-based."
3. **content/11-gnc/07-lab-landing.md, stage 5, line 426.** Already changed in the working tree by another editor to "roughly $70 \times 55\,\text{m}$". Five seeds of `runBatch` agree:
   - Open loop: 63–70 × 53–57 m, centered 71–77 m short.
   - Closed loop: 0.56–0.64 × 0.48–0.52 m, with 11–15 % of landings faster than 2 m/s ("one landing in eight").

   No change needed.
4. **content/10-orbits/16-lab-orbit-sandbox.md, line 175. Optional.** The three numbers are correct roundings of the figure's `hohmann()`: 2,399.35 + 1,457.23 = 3,856.58 m/s. Only the parts' sum (3,856) looks off. If the editor wants it to add up:
   - Old: "From 400 km to GEO that's 3,857 m/s, made of 2,399 m/s for the first burn and 1,457 m/s for the second, with about 5 h 17 min of coasting in between."
   - New: "From 400 km to GEO that's 3,857 m/s, made of 2,399.4 m/s for the first burn and 1,457.2 m/s for the second, with about 5 h 17 min of coasting in between."
   - The coast is 5.289 h = 5 h 17 min, as written.
5. **PID lesson (content/09-control/05-lab-pid-tuning.md).** Handed to its own editor. The facts are in item 4.
6. **Same orbit lesson, problem cases, lines 135–136. Optional nit.** `name: a 1000 km circular orbit` and `name: a 5000 km circular orbit` would read "a 1,000 km circular orbit" and "a 5,000 km circular orbit", as the figure's target buttons do ("1,000 km", "5,000 km"). These are problem data strings, so only the `name` text would change, not the ids or values.

No sentence in any of these lessons quotes a number in the old format (I checked "e+", "1e-12", "r = 1000", "2000 kg", "-0", "set-point").

## 7. Other items in the report

- **gps-solver legend "— measured 1σ" / "– – predicted …":** the dashes are line swatches, not punctuation. Left.
- **orbit-sandbox uses R = 6,371 km, while AUTHORING §9 says orbit geometry uses 6,378 km:** the lesson's problems state R = 6371 km, so figure and lesson agree. Left. This is for whoever keeps §9 consistent.
- **ascent sweep status "loading numerical engine…" (lowercase):** left. Every status in that line is a lowercase fragment ("flying 399 ascents at once…", "81 of 399 reach orbit · click a cell to fly it"). The two overlays the proofreader capitalized are sentences.

## 8. Proofreader's wording changes (`git diff`): all kept

I re-read every change. None made the text worse, and I checked the one that changes a claim (landing-by-guidance) by running the model.
- ascent-lab: "the 3 s coast".
- gps-solver: "Solve for clock bias"; tick "1,000 km".
- hopper-lab:
  - "Gust".
  - aria-label "The test rocket, its plume, …".
  - The goal line now ends "… and a sideways speed under 1 m/s", which `judge()` does check.
- landing-by-guidance: the caption "…; from the Late divert start, lengthen it until the plan dives below the ground, …" is true.
  - Divert lands for t_go from 17 to 40 s, and its plan never goes underground.
  - Late divert lands from 14.5 to 25 s, fails from 25.5 s, and its plan is underground from 27.5 s.
- landing-by-hand: "midair".
- landing-by-rule: the nudge buttons "−10 m" and "−1 m".
- landing-dispersion: "Every vehicle starts"; "Loading numerical engine…".
- landing-optimiser: "Loading numerical engine…".
- orbit-mission-planner: "Sun-centered" ×2; "on day N of the transfer".

## Tests

- `bun run typecheck` (`tsc --noEmit`): clean, no output.
- `bun test tests/widgets.test.tsx tests/qa-widgets-a.test.tsx tests/qa-widgets-b.test.tsx tests/ascent-lab.test.ts tests/control-labs.test.ts tests/gps-lab.test.ts tests/landing-lab.test.ts tests/orbit-lab.test.ts tests/qa-labs.test.tsx tests/figures.test.ts`: **201 pass, 0 fail**. These are the widget tests, every lab test file, and the two files that name these figures (`grep -ln` found figures.test.ts and control-labs.test.ts).
- No test quotes a string I changed. I grepped for "tipped over", "Fire (hold)", "🔥", "energy drift", "Step set" and "set-point", and no test pins the old behavior.
- No test added. `landingVerdict` is private to a figure file, and figure files export only their default component. The new branch was checked against the Monte-Carlo touchdowns described in item 2.
- `bun run check` not run, because no content was changed.
