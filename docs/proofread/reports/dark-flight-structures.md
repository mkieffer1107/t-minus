# dark-flight-structures: the dark theme (21 December 2026)

Fifteen figures (`fig-flight-structures`) and the 62 drawings of the parts 04-flight, 05-structures, 06-thermal and 14-capstone.

**Result:** the dark theme holds. One fault fixed (the crack in `fatigue-fracture-crack`). One clear fault left for whoever has `thermal-protection` (the "black coating" that is white). Nothing is unreadable, and there is no white box, white halo or patch of the light page anywhere.

## How I looked

- **Figures:** 118 dark pictures at 1280 px: the first state, both ends of every slider, every option, and the extra states named below.
- **Drawings:** all 62 in dark, on contact sheets. I opened the nine that raised a question larger, eight of them in both themes.
- **Measured:** the contrast of every label (1,826) and every line (1,620) in the first state against what is painted under it, in both themes. The weakest label that isn't a disabled control is 3.3:1 in dark and 2.8:1 in light. No label under 6.4:1 in dark is weaker there than in light. The lines under 2:1 are grid lines and the page-colored edges of markers, faint on purpose in both themes.
- **Searched:** no hard-coded color in the widgets of this group or in the 62 drawings.

## Fixed

**`content/05-structures/figures/fatigue-fracture-crack.svg`.** The crack is a gap, and in the light theme it is black. It was drawn with `solid`, so in the dark theme it became the whitest and heaviest thing in the picture, like a sliver of something put into the plate. Now it is near-black with a light outline there, and its two faces show.

- Old: `<path d="M290,164 L340,161 L390,164 L340,167 Z" class="solid"/>`
- New: `<path d="M290,164 L340,161 L390,164 L340,167 Z" fill="light-dark(var(--text), var(--bg-2))" stroke="light-dark(transparent, var(--text))" stroke-width="0.8" stroke-linejoin="round"/>`

`light-dark()` is new in this repository. It follows the reader's choice of theme, not the system's, because `tokens.css` sets `color-scheme` with each theme; I tried a dark system with the light theme chosen. In the light theme the drawing by itself is unchanged, pixel for pixel; in the page, 48 pixels on the plate's edge, away from the crack, differ by 1 step in 255. An older browser (Chrome before 123, Safari before 17.5) doesn't know `light-dark()` and should paint the crack plain black in both themes; I didn't test one.

`bun run check --lesson fatigue-fracture` is clean, and `tests/figures.test.ts` and `tests/qa-build.test.ts` pass. The server on port 5190 shows the old crack until the content is built again; I tested the new path inside the real page by putting it there by hand.

## Changes wanted in files that aren't mine

### 1. `content/06-thermal/figures/thermal-protection-tile.svg`, lines 12 and 13: a real fault

The label says "black coating", but in the dark theme the coating is a near-white bar. Tried on a copy in both themes: it reads as black in dark, and the light theme is unchanged, pixel for pixel.

- Old: `<rect x="60" y="80" width="230" height="4" class="solid"/>` and `<rect x="300" y="80" width="230" height="4" class="solid"/>`
- New, for both: replace `class="solid"` with `fill="light-dark(var(--text), var(--bg-2))" stroke="light-dark(transparent, var(--text))" stroke-width="0.8"`

### 2. `content/06-thermal/figures/thermal-protection-ablator.svg`, line 13: optional

The char is carbon. In light it is the darkest layer; in dark it is the lightest. No label names a color, so nothing is wrong as it stands. Tried on a copy: the char turns near-black in dark, and light is unchanged, pixel for pixel.

- Old: `<rect x="60" y="140" width="440" height="60" class="tone2"/>`
- New: `<rect x="60" y="140" width="440" height="60" fill="light-dark(var(--surface-3), var(--bg-2))"/>`

### 3. `src/widgets/lib/Plot.tsx`, the box under the pointer: a layout fault in both themes

The box is always 150 px wide, room for 22 characters. A longer axis name runs out of it: "Days since the first tanker docked 50.17" in `tanker-campaign`, "Fraction of the sea-level value …" in `atmosphere-profile`. On a narrow plot the box also flips past the left edge and is cut off: in the temperature plot of `atmosphere-profile` it starts at −44 px. I tried the arithmetic below on those two figures by moving the boxes by hand in the page; the code itself hasn't been run.

```tsx
const X = sx(hoverRows[0]!.p[0]);
const head = `${x.label ? x.label.split(" (")[0] : "x"} ${xf(Number(hoverRows[0]!.p[0].toPrecision(4)))}`;
// The header is 10 px mono, 6 px a character, with 9 px of room at each side.
const boxW = Math.min(width - 2, Math.max(150, head.length * 6 + 18));
const boxH = 22 + hoverRows.length * 16;
// On a narrow plot neither side has room: keep the box inside the drawing.
const bx = Math.max(1, X + 12 + boxW > m.l + pw ? X - 12 - boxW : X + 12);
```

The `<text className="w-tip-head">` then holds just `{head}`.

### 4. If other parts have the same trouble

A class would be tidier than the attributes, for anything that is dark in both themes (soot, black paint, the inside of a crack). In `src/app/styles/prose.css`, beside `.solid` (not tried):

```css
.figure-svg .black { fill: light-dark(var(--text), var(--bg-2)); stroke: light-dark(transparent, var(--text)); stroke-width: 0.8; stroke-linejoin: round; }
```

## Seen on the way, not a matter of the theme, not changed

**`src/widgets/flight/_atmo.ts`, `powerOfTen`.** `atmosphere-profile` uses it for the axis and so also for the box under the pointer, where it rounds to a whole power of ten. With the pointer at 3.2 × 10⁻⁵ the box says 10⁻⁴, three times too much. Only this figure uses the function. The version below leaves every tick from 10⁻⁹ to 10³ as it is and prints "3.2 × 10⁻⁵" there (run by itself, not in the figure):

```ts
export function powerOfTen(v: number): string {
  const near = Math.round(Math.log10(v));
  const onTick = Math.abs(v / 10 ** near - 1) < 1e-6;
  const [factor, power] = v.toExponential(1).split("e");
  const e = onTick ? near : Number(power);
  if (e === 0) return onTick ? "1" : factor!;
  if (onTick && e === 1) return "10";
  const sup = String(Math.abs(e))
    .split("")
    .map((ch) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[Number(ch)]!)
    .join("");
  return `${onTick ? "" : `${factor} × `}10${e < 0 ? "⁻" : ""}${sup}`;
}
```

## Figures looked at and right

- **atmosphere-profile:** the sweep, and the pointer on both plots. The four tinted layers and their names stay apart.
- **ballistic-entry:** the sweep.
- **cp-cg-stability:** the sweep, and zero margin (CG 11.65, span 1.40). The green, amber and red verdicts stay clear of the orange force.
- **gravity-turn-ascent:** the sweep, with the impact.
- **max-q-ascent:** the sweep, the real rocket throttled to 70%, and the pointer on both plots.
- **terminal-fall:** the sweep, in `aero-forces` and in `starship-flight`.
- **beam-diagrams:** the sweep.
- **bending-modes:** the sweep, and playing.
- **material-chart:** the sweep.
- **stress-strain-curve:** the sweep, the broken bar with the zoom off, and the pointer. Four materials compared with the light theme.
- **tank-sizing:** the sweep.
- **falcon9-dv-workbook:** the sweep. The numbers on the bars turn dark on the light bars, and the dashed line can be followed across the blue bar.
- **starship-payload-sensitivity:** the sweep.
- **tanker-campaign:** the sweep, and the pointer.
- **vehicle-workbook:** the sweep, and stainless tanks at 12 m. The ✓, ! and ✕ lines keep their green, amber and red.

In the dark theme `--good` is almost the same green as `--w-3`, and `--warn` almost the same amber as `--w-4`. No figure here asks the reader to tell such a pair apart.

## Drawings looked at and right

The weakest label is the quiet gray on the page, 4.4:1 in dark (3.5:1 in light), unless a line says otherwise.

**Flight (16)**
- aero-forces
- aero-forces-air-swept
- ascent-trajectories-gravity-turn
- ascent-trajectories-horizon: 3.8:1 on the Earth
- atmosphere-slab-balance: 3.3:1, "slab, enlarged" on its tone
- atmosphere-to-scale: 3.8:1; the station's dotted orbit is thin but visible
- max-q-crosswind
- reentry-allen-eggers
- reentry-corridor: 3.8:1 on the planet
- reentry-straight-path
- reference-frames-eci-ecef: 3.8:1, "north pole" on the globe
- reference-frames-meridian
- rocket-stability-cp-cg: the center-of-gravity mark keeps two light and two dark quarters
- supersonic-shocks-mach-cone
- supersonic-shocks-oblique: 3.3:1, "wedge" on its tone
- supersonic-shocks-two-noses: 3.8:1, "capsule" on its tone

**Structures (18, and the crack above)**
- beams-bending-cut-cantilever
- beams-bending-slice
- buckling-end-conditions
- buckling-shell-strip: the strip still stands out from the wall
- buckling-stiffened-skins
- fatigue-fracture-hole: the hole shows the page
- materials-skin-sections
- materials-temperature-range
- mechanisms-landing-leg
- mechanisms-separation: 3.8:1 on the stages
- pressure-vessels-same-volume
- pressure-vessels-two-cuts
- stress-strain-cut-bar
- stress-strain-wires
- vehicle-loads-free-body
- vehicle-loads-wind-alpha
- vibrations-modes-pogo-loop
- vibrations-modes-slosh

**Thermal (10, and the two of `thermal-protection` above)**
- cryogenics-shields
- cryogenics-tank
- heat-transfer-modes-film
- heat-transfer-modes-slab
- radiation-space-osr: the silver film turns bright, which suits silver
- radiation-space-sphere: one tone in both themes, with no night side drawn
- radiators-heat-rejection-panel
- radiators-heat-rejection-path
- thermal-circuits-contact: the gaps between the plates show the page
- thermal-circuits-wall

**Capstone (15)**
- capstone-design-closure-loop
- capstone-design-tank-wall
- falcon9-case-study-mass-stack
- falcon9-case-study-return-paths
- mars-mission-dv-chain
- mars-mission-propellant-plant: 3.8:1 on the boxes
- orbital-refilling-bond-number
- orbital-refilling-transfer
- starship-architecture-reuse-scale
- starship-architecture-to-scale
- starship-flight-flip-torque
- starship-flight-hot-staging
- starship-flight-last-600-m: the dotted path is as faint as in the light theme
- where-next-motor-classes
- where-next-tvc-model

## Not reached

- The phone width in dark. All of this was at 1280 px.
- Contrast was measured in the first state only; in the other states I judged it by eye.
- The labs' simulators, as asked. The four figures of the thermal lessons (`heat-modes`, `wall-profile`, `equilibrium-temperature`, `radiator-sizing`) belong to `fig-electronics`, so I didn't judge them.
- The type-check and the widget tests weren't run, because no code changed.
