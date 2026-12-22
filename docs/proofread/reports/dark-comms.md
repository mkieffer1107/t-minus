# dark-comms: the dark theme (21 December 2026)

The 11 interactive figures of `fig-comms`, the 33 drawings of the part 12-comms, and the app's own pages on a desktop and at 390 px.

**Result:** the dark theme holds. No figure and no drawing has a fault in it, so nothing was edited. On the app's pages everything can be read in the dark, but six things are plainly wrong there in **both** themes. The files are not mine; the exact changes are below.

## How I looked

- **Figures:** 72 dark pictures at 1280 px (the first state, both ends of every slider, every option), and the first state again at 390 px.
- **Drawings:** all 33 in dark, opened at full size at 1280 px and looked at again at 390 px. `link-budget-spread-catch` and `satellite-networks-capacity` were changed by their readers while I worked (22:17 and 22:19); I looked at both again in both themes.
- **Measured:** the contrast of all text in the 14 lessons, and of every stroke and fill in the 13 that have figures of this group, in both themes at 1280 px. Under 3:1 in dark are only disabled buttons and the position numbers 5 and 7 in `error-correction-venn` (2.7:1), and all of these are weaker still on paper. No line is lost.
- **Searched:** no fixed color and no `light-dark()` in the group. Shapes filled with ink are arrowheads, points, mirrors and the small reflectors of the dishes. None stands for something black or for a shadow, so the new classes `black` and `shade` are not needed here.

## Looked at and right

Interactive figures:

- **comms1-pulse-spectrum:** baseband and on a carrier; shortest and longest pulse.
- **comms1-capacity:** both ends of both sliders; the green and the violet region stay apart.
- **comms1-constellation:** BPSK, QPSK, 16-QAM, 64-QAM; least and most noise.
- **hamming-syndrome:** no flip, one, two and four; "it turns red" is true.
- **array-factor:** both ends of its three sliders.
- **link-budget-calculator:** all three presets and both ends of its nine sliders in `deep-space-network`; the first state in `link-budget`.
- **laser-pump-threshold:** at rest, below and far above the threshold.
- **laser-terminal:** all four links, both ends of both sliders, tracking off and on; the metal's faces checked at three times the size.
- **gnss-clock-bias:** beacons spread out and clustered; both ends of the trial bias.
- **latency-by-route:** both ends of its three sliders; the three routes stay apart.
- **network-model:** both gateways, both ends of the pass, and playing.

Drawings:

- **em-waves-polarization**
- **em-waves-shells**
- **signals-bandwidth-pulse-spectrum**
- **signals-bandwidth-alias**
- **information-entropy-questions**
- **information-entropy-huffman**
- **channel-capacity-levels**
- **channel-capacity-spheres**
- **modulation-bpsk-tail**
- **modulation-noise-clouds**
- **error-correction-cube**
- **error-correction-venn**
- **antennas-dish-section**
- **antennas-beam-pattern** (see "Small things")
- **antennas-array-steering**
- **link-budget-spread-catch**
- **link-budget-ledger:** the caption's blue gains and orange losses are blue and orange.
- **deep-space-network-dish-scale**
- **deep-space-network-doppler-ranging**
- **deep-space-network-delta-dor**
- **laser-physics-levels:** the caption's orange laser and blue pump are orange and blue.
- **laser-physics-cavity**
- **laser-physics-gaussian-beam**
- **optical-comms-spot-scale**
- **optical-comms-point-ahead**
- **optical-comms-ppm**
- **gnss-clock-circles**
- **gnss-dop-geometry**
- **satellite-networks-reuse:** the four bands differ, and each cell also carries its number.
- **satellite-networks-footprint**
- **satellite-networks-handover**
- **satellite-networks-routes**
- **satellite-networks-capacity**

`lab-gps-solver` has no drawings.

The app's pages, at both widths unless noted:

- **Pages:** contents, map (graph, zoomed in, list), glossary with an entry open, figures, practice, progress, part page, review, home, a lesson.
- **A practice:** right, right on the second try, self-graded, both result pages ("Mastered" and "Not yet"); mixed practice with vocabulary questions right and wrong. Green, ochre and red stay apart.
- **At 1280 px only:** a fresh question, its hint, the first and the second miss; a term's box, notes, search, a lesson picked on the map; settings; the whole of `error-correction` with every answer open.

## Changes wanted in files that aren't mine

All six are in both themes. Numbers 1, 4 and 5 were tried by putting the style into the open page. Numbers 2 and 3 were type-checked in a scratch copy of `src/`, but not seen running. Number 6 is only a proposal.

### 1. `src/app/styles/practice.css`, line 5: on a phone the bar of a practice slides under the top bar

In mixed practice and in "Practice more" (`drill/…`), scrolling hides "Leave" and "3 of 10" behind the T-MINUS bar. Measured at 390 px: the top bar covers 0 to 48 px, and "Leave" sits at 25 to 45. A lesson's own practice is not affected, because it has no top bar. Review uses the same screen, so by the code it is affected too.

- Old: `  top: 0;` (in `.session-bar`)
- New: `  top: var(--topbar-h, 0px);`

On a desktop `--topbar-h` is zero, so nothing changes there.

### 2. `src/app/pages/Practice.tsx`, line 242: the result list shows a formula's code

After a practice of `modulation`, the list says "The price: spacing, noise and E_b/N_0". Three more section titles hold a formula: in `second-order-odes`, `nozzle-performance` and `beams-bending`. By the code, two of those would show `\zeta` and `\sigma`.

- Old: `{r.label ?? sec?.title ?? meta?.title}`
- New: `{r.label ?? (sec ? <SectionTitle s={sec} /> : meta?.title)}`

`SectionTitle` is already imported there.

### 3. `src/app/pages/Lesson.tsx`, lines 254 and 337: with Free roam on, the lesson says practice is closed

At the end of `antennas`, "Practice opens once the lessons this builds on are mastered." stands right above a "Start practice" button that works. The head of the lesson says the same ("practice opens once they are mastered").

- Line 254, old: `: missing.length === meta.prereqs.length`
- New, one line put before it: `: learner.settings.freeRoam ? "."`
- Line 337, old: `missing={missing}`
- New: `missing={learner.settings.freeRoam ? [] : missing}`

### 4. `src/app/styles/map.css`, line 56: names run into each other on the zoomed map

16 pairs of neighboring names touch or overlap. The worst: "Noise and Least…" covers the start of "and Transforms", and "Complex Numbers" loses its C. With the new size none overlap.

- Old: `.node-label { font: 500 7.5px var(--font-ui);`
- New: `.node-label { font: 500 6.75px var(--font-ui);`

Optional and not tried: `LABEL_ZOOM` in `src/app/pages/Course.tsx` (line 129) from `1.4` to `1.55`, so that names first appear at the size they have today.

### 5. `src/app/styles/map.css`, next to `.part-head h1` (line 224): "Map › Part 13" has no style

`Course.tsx` line 511 uses the class `crumbs`, which no style file defines. The line stands large and bright on top of the small "PART 13". New rules:

```css
.crumbs { display: flex; align-items: center; gap: 0.35em; margin-bottom: 0.9rem; font: 400 0.8125rem/1.4 var(--font-ui); color: var(--text-3); }
.crumbs a { color: var(--text-2); }
```

### 6. `src/app/pages/Course.tsx`, line 405: the map's hint names only keys that a phone doesn't have

On a phone the + and − buttons are the only way to zoom (by the code there is no pinch), and the hint doesn't mention them.

- Old: `Drag or scroll to move; ⌘ or Ctrl and scroll to zoom in for names.`
- New: `Drag or scroll to move; for names, zoom in with + or with ⌘ or Ctrl and scroll.`

## Small things, not about the dark theme

- **`content/12-comms/figures/antennas-beam-pattern.svg`**, lines 8 to 11, 16, 18 and 20: the negative numbers on the axes use a hyphen (`-10`), where 18 other drawings use a true minus (`−10`). It is the only drawing that does. I left it, since it isn't a fault of the dark theme.
- **`src/app/pages/Glossary.tsx`**, line 90: the filter says "All 1024" under a sentence that says "1,024 terms". Old: `{counts[k.id] ?? 0}`. New: `{(counts[k.id] ?? 0).toLocaleString()}`. Type-checked in the same copy.
- **Subscripts min and max** are set in two ways across the lessons and glossaries: 116 times in italics (`_{min}`, `_{max}`, in 23 files, among them `error-correction`) and 131 times upright (`_{\min}`, `_{\max}`). One for whoever keeps the style of formulas.

## Not reached

- Every figure and drawing of the group was looked at.
- A review question and a part review were not opened while running. By the code they use the same screen as the practices above.
- Nothing in the repository was edited except this report, so `bun run typecheck` and the tests were not run there.
- Whole-page pictures (`--full`) of the glossary and of the figures page mislead: the figures page draws only what is near the window, and a very long picture starts to repeat after 16,384 pixels. For those two I used pictures of the window at several scroll positions.
- Several of my early runs took 71 to 83 seconds, over the minute that was asked for.
