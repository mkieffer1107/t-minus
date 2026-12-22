# dark-electronics: the dark theme (21 December 2026)

The fourteen interactive figures of `fig-electronics` that aren't circuits, and the 39 drawings of the parts 07-electronics and 13-systems.

**Result:** the dark theme holds. Four faults in it, all fixed: shadows that shone (two drawings and `power-system-sizer`) and an engine bell brighter than its flame. On the way, plots that give a wrong number under the pointer, in both themes: fixed in four of my figures, and **one change is wanted in `src/widgets/lib/Plot.tsx`** for four figures of other parts (below).

## How I looked

- **Figures:** more than a hundred dark pictures at 1280 px, in the states named below, beside the light theme wherever something was in doubt.
- **Drawings:** all 39, dark beside light.
- **Asked of each:** can everything be read; is light still lighter than dark; is there a white box, a halo or a patch of the light page (there is none); do the colors that have to be told apart still differ; do the captions' and lessons' words for them still hold ("the gray staircase", "a dot turns red", "the red arrow", "the input is gray and the output in color"). They do.

## Fixed: the dark theme

**`content/13-systems/figures/space-power-eclipse.svg` and `orbital-data-centers-dawn-dusk.svg`.** The Earth's shadow was filled with `tone2`, which in the dark theme is lighter than the page and than the Earth itself, so the shadow shone. Now it is black there; the light theme is as it was.

- Old: `class="tone2"` on the shadow's `<rect>` (one in the first drawing, two in the second)
- New: `class="shade"`

**`src/widgets/systems/power-system-sizer.tsx`, the shadow and the Earth's night side.** Both were a transparent gray, which darkens a light page and lightens a dark one. In the dark theme the page is 19 (of 255), the shadow was 43 and the night side 66 against a day side of 33. Now 4 and 7. In the light theme the shades are the same to the last digit.

- Old: `fill={C.faint} opacity={0.22}` and `fill={C.faint} opacity={0.35}`
- New: `fill={shade(22)}` and `fill={shade(35)}`, with `shade` defined above the figure: gray in the light theme, black in the dark one

**`src/widgets/electronics/servo-gimbal-rig.tsx`, the engine bell.** It was solid ink, so in the dark theme it was off-white and outshone the flame under it. Now it is dark with a light outline there, like the rocket's body. The light theme is as it was.

- Old: `fill={C.fg}`
- New: ``fill={`light-dark(${C.fg}, ${C.surface2})`} stroke={`light-dark(transparent, ${C.fg})`} strokeWidth={1.5}``

Of my files only these two use `light-dark()`.

## Fixed: the three small things left open in the light theme

- **"active" in `bjt-load-line`:** the name lay on the load line once the dot was past 72% of the width. It is now drawn up and to the right of the dot, the one side with no line, and near the right-hand edge it is pushed back inside. Seen at seven operating points, wide and at 390 px, in both themes.
- **"read-outs" in `filter-response`:** now "readouts". No other text that a reader sees has the hyphen.
- **"limit" in `servo-gimbal-rig`:** nothing to do. It is clear of the trace, wide and on a phone.

## Fixed: wrong in both themes, found on the way

**`power-system-sizer`, the shadow's edges.** The lesson calls the shadow a cylinder, but at β = 0 its edges ran together by 3 units in 100, because the outline was sampled in even steps of height. It is now sampled in even steps of angle, and the edges are parallel (0.1 in 100).

**The box under the pointer.** A plot's box reads the nearest *given point* of each line, not the line. Where the points are far apart, it gave wrong numbers:

- **`bjt-load-line`:** the load line had only its two ends, so the box said 10.64 mA or 0. At 2.134 V it now says 6.099 mA ((5 − 2.134) V / 470 Ω = 6.098). The line has the same voltages as the curves now.
- **`adc-sampler`:** for the first half of every hold the box gave the sample before: 2.784 V at 0.406 s, where the output drawn is 2.991. Each step now ends 10⁻⁹ s before the next begins.
- **`servo-gimbal-rig`:** the same in the staircase of δ_c. With a slow loop the crosshair also stuck to the corners of the steps, up to a quarter of a second from the pointer. The staircase now has a point every 10 ms.
- **`equilibrium-temperature`:** the heading was rounded to two digits and the value to four, so "1.2" AU stood over the 249.8 K of 1.24 AU. Three digits now; the marks on the axis are the same.

The drawings of these four plots have not changed.

## Change wanted in a file that isn't mine: `src/widgets/lib/Plot.tsx`

The same fault is in four figures of other parts, and the cure belongs in the plot. I rendered every figure in its first state and compared the box with the line drawn, at 24 places in each plot (3,038 readings). 110 are off by more than 3% of the axis:

| Figure (lesson) | Line | The box | Drawn |
|---|---|---|---|
| `starship-payload-sensitivity` (`starship-architecture`) | all three, at 130 t | 155.2, 195.3, 175.1 t | 85.3, 125.3, 105.2 t |
| `kepler-anomalies` (`keplers-equation`) | circular orbit, at M = 180° | 0° | 180° |
| `stress-strain-curve` (`stress-strain`) | CFRP, at 0.54% | 0 MPa | 299 MPa |
| `ode-first-order-response` (`first-order-odes`) | the dashed tangent, at 0.757 | 80 | 50.3 |

In the first two the heading and the crosshair stick to one end as well: with the pointer near 117 t the box says "Ship dry mass 60". (`tanker-campaign`, `pid-step-explorer` and `ins-drift-growth` are off by up to 7% of the axis between their points.) I saw the four on the served pages.

With the change below none of the 3,038 is off. I tried it on a private copy: it type-checks and all 117 figures render. No plot has an axis that counts whole things, so nothing will read "2.4 stages". My own fixes above stay right with it.

In `hoverRows`, old:

```ts
        for (const p of s.points) {
          // Skip what the curve skips: a point a log axis cannot show would put the dot at NaN.
          if (!Number.isFinite(p[1]) || (y.log && p[1] <= 0)) continue;
          const u = along(p[0]);
          from = Math.min(from, u);
          to = Math.max(to, u);
          const d = Math.abs(u - at);
          if (d < bestD) {
            bestD = d;
            best = p;
          }
        }
        if (at < from - slack || at > to + slack) return null;
```

New:

```ts
        // The straight piece of the line that passes the pointer; where a curve turns back, the one with the nearest end.
        let prev: readonly [number, number] | null = null;
        let piece: readonly [readonly [number, number], readonly [number, number]] | null = null;
        let pieceD = Infinity;
        for (const p of s.points) {
          // Skip what the curve skips: a point a log axis cannot show would put the dot at NaN.
          if (!Number.isFinite(p[0]) || !Number.isFinite(p[1]) || (x.log && p[0] <= 0) || (y.log && p[1] <= 0)) {
            prev = null;
            continue;
          }
          const u = along(p[0]);
          from = Math.min(from, u);
          to = Math.max(to, u);
          const d = Math.abs(u - at);
          if (d < bestD) {
            bestD = d;
            best = p;
          }
          if (prev && !s.scatter) {
            const w = along(prev[0]);
            const near = Math.min(d, Math.abs(w - at));
            if (w !== u && (w - at) * (u - at) <= 0 && near < pieceD) {
              pieceD = near;
              piece = [prev, p];
            }
          }
          prev = p;
        }
        if (at < from - slack || at > to + slack) return null;
        // A line given by its two ends, or a staircase, may have no point near the pointer: read the piece itself.
        if (piece) {
          const [a, b] = piece;
          const w = (at - along(a[0])) / (along(b[0]) - along(a[0]));
          best = [hoverX, y.log ? a[1] * (b[1] / a[1]) ** w : a[1] + w * (b[1] - a[1])];
        }
```

The comment above `hoverRows` then reads: "where each line stands at the pointer's x (for scattered points, the nearest one), for the curves that reach that far."

## Looked at and right

Interactive figures, apart from what is fixed above. In the eight with plots, the box under the pointer too.

- **adc-sampler:** first state; aliasing; the coarsest converter at the highest rate; 60 Hz sampled at 4 Hz.
- **bjt-load-line:** seven operating points, from cutoff to saturation.
- **breadboard-map:** bare; a strip and a rail lit; the LED circuit and the mistake, each with a hole tapped. The black jumper is black, with a light edge.
- **filter-response:** low-pass and high-pass; both ends of R, C and the marker.
- **imu-bench:** level; at 60° while shaken; at −90°; the bias measured and subtracted.
- **logic-playground** (twice on its page): the adder with 0 + 0, 1 + 0 and 1 + 1; the latch holding, set, reset, forbidden and oscillating.
- **serial-waveforms** (twice on its page): UART, SPI and I²C, stepped; the pull-up at both ends. The red dots are further from the orange ones in the dark than in the light (color difference 23 against 19).
- **servo-gimbal-rig:** first state, swinging, the bump, tuned, the slowest loop.
- **equilibrium-temperature:** every shape; white paint, polished gold and the optical solar reflector; 0.3, 1 and 10 AU.
- **heat-modes:** first state; both temperatures at both ends.
- **radiator-sizing:** first state; the smallest and largest panels; sinks at 3 K and 250 K.
- **wall-profile:** every material; two and three layers; still air, breeze and wind.
- **orbital-datacenter:** first state; both ends of all five sliders.
- **power-system-sizer:** β at 0, 10, 20, 45, 66, 70 and 90°; 550 and 2,000 km.

Drawings of 07-electronics (31):

- charge-voltage-current-water, charge-voltage-current-resistor
- kirchhoff-dividers-potential, circuit-analysis-thevenin
- capacitors-rc-plates, inductors-rlc-lc-cycle
- ac-impedance-filters-phasors, ac-impedance-filters-square
- diodes-junction, diodes-bias
- transistors-bjt-carriers, transistors-bjt-energy, transistors-mosfet-channel, transistors-mosfet-pwm-paths
- opamps-lever, opamps-virtual-short
- digital-logic-inverter, digital-logic-nand
- microcontrollers-blocks, microcontrollers-timer-pwm
- serial-buses-wiring, serial-buses-uart-frame
- sensors-mems-accelerometer, sensors-coriolis-gyro
- lab-imu-tilt, lab-servo-gimbal-loop
- actuators-power-servo, actuators-power-brushless
- flight-computers-voting, flight-computers-igniter, e6-flight-states

Drawings of 13-systems (6, besides the two fixed):

- space-environment-belts, space-environment-bumper
- space-power-path, orbital-data-centers-scale
- systems-engineering-blocks, systems-engineering-fault-tree

The drawings of the four lessons that others are reading need no change.

## Left as they are

- **imu-bench:** the chip on the board is ink, so it is off-white in the dark. Nothing calls it black.
- **power-system-sizer:** the shade covers the inner half of the Earth's orange outline on the night side, so the line is thinner there. It has no gap.
- **wall-profile:** "frost 37%" on its gray bar is the weakest label, at about 3.2:1. It can be read.
- **filter-response, servo-gimbal-rig:** in the upper of the two plots the box's heading says "x", because the axis has its name only under the lower one.

## Not reached

- **At 390 px in the dark:** only `bjt-load-line`. The colors are the same at both widths.
- **The circuits** (`circuit-lab`, `_schematic.tsx`, `_scope.tsx`): two other readers have them.

## Checks

`bun run typecheck` is clean. The widget tests and the five test files that name these figures or the drawings pass (158 tests). `bun run check` gives 0 errors and 0 warnings for `space-power`, `orbital-data-centers` and `lab-servo-gimbal`.
