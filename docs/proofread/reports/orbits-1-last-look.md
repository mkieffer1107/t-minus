# orbits-1: the last look (21 December 2026)

## Where I stopped

Paused on 21 December 2026 at 18:10, with four of the eight lessons done. Every file I touched is whole: `bun run check --part orbits` gave 0 errors and 0 warnings at 18:07, after the last edit.

| Lesson or file | State |
|---|---|
| two-body-problem, conic-orbits, vis-viva, orbital-elements | read to the end: desktop pages, figures, phone pages, every problem |
| keplers-equation, orbital-maneuvers, oberth-plane-changes, launch-windows | not read, from their first line on; their seven drawings not looked at |
| `glossary-orbits-1.yaml` | not read; only the two ♈︎ signs in `vernal-equinox` changed |
| `glossary-lab-orbits.yaml` | not read, not touched |

**Next step:** `content/10-orbits/05-keplers-equation.md`, line 201, in the worked example of "Solving the equation with Newton's method". The display is 749 px wide in a 704 px column, so its end is cut off on a desktop page. Not changed yet. I was going to split it in two:

```
$$f = 1.8704 - 0.7286 \times 0.9554 - 1.1932 = -0.0189$$

$$f' = 1 + 0.7286 \times 0.2952 = 1.2151$$
```

It is the only display still too wide in the eight lessons. Then read that lesson from its first line, and go on in order. The task is `docs/proofread/briefs/9-last-look.md`, batch `orbits-1`.

**What the first four lessons promise of the next four**, to be checked there:

- keplers-equation: how long a Molniya satellite spends near apogee (promised in two-body-problem); and that the transfer-orbit satellite 120° past perigee is far less than a third of the way through its period (conic-orbits). I get E = 1.203 rad and M = 0.523 rad, one twelfth of the period.
- orbital-maneuvers: has to say that the Earth's radius changes from 6,371 to 6,378 km from here on.
- oberth-plane-changes: the combined apogee burn from 28.5°, given as about 1.8 km/s in vis-viva. I get 1.834 km/s.
- launch-windows: when a launch site passes through an orbital plane, up to twice a day (two-body-problem); and the sentence that connects the azimuth β with the A_z of the Flight part.
- glossary: see whether `orbital-plane` says that the site is in the plane only at launch, which I corrected in two-body-problem.

**Tools that may be gone:** the page pictures and my script that measures the formulas (`last-look/orbits-1/widths.ts`, run from the repository root with lesson ids) are in the session's scratch folder, <scratch>/.

## How I read

Read as finished pages (desktop, then phone), every step worked again, then one variant of every problem worked before its solution was read. I also measured all 634 displayed formulas of the eight lessons (eight variants of each problem) against the box they sit in at desktop width; three were too wide, and they are listed under their lessons.

## two-body-problem

Read: all, with the seven problems and the three figures.

Changed:

- "Two bodies become one", the display that solves for $\mathbf r_1$ and $\mathbf r_2$: 712 px wide in a 704 px column, so its last letter, $\mathbf r$, was cut off on a desktop page. `\qquad\Longrightarrow\qquad` is now `\quad\Longrightarrow\quad`, and it fits.
- "The angular momentum": "Only at that moment, though, because the plane stays fixed …" → "Not for long, though, because …". The site comes back into the plane, up to twice a day, which is the whole subject of the launch-windows lesson that the next sentence points to. The same words in the solution of `plane-through-centre`: "(The site is in the plane only at that moment, since …)" → "(The site doesn't stay in the plane, since …)".
- "The energy", the 400 km orbit: "$= 29.4$ and … $= 58.9$, so $\varepsilon = -29.4$" does not add up as printed (29.4 − 58.9 = −29.5). Now "$29.44$ … $58.87$, so $\varepsilon = 29.44 - 58.87 = -29.43$, which is the $-29.4$ MJ/kg we had in gravitation".

Left: nothing.

## conic-orbits

Read: all, with the six problems and the three figures.

Changed:

- "The eccentricity decides the shape": "If $e \ge 1$ the denominator reaches zero … Those are the directions of the escape path's asymptotes" → "On a hyperbola those are the directions of the asymptotes". A parabola, which the sentence included, has none (the caption of the drawing says it correctly).
- Same paragraph: "The drawing puts four orbits with the same periapsis side by side" → "The drawing shows four orbits that share a periapsis". They are drawn over one another, not side by side.
- "The working geometry of an ellipse", last paragraph: "For a hyperbola the same formulas still work if you let $a$ be negative" → "the formulas for $r_p$ and $p$ still work". It follows the box of five formulas, and $b = a\sqrt{1-e^2}$ is imaginary for $e > 1$.
- Worked example: "A launch vehicle leaves its upper stage on a geostationary transfer orbit … when the satellite is 120° past perigee" → "leaves a satellite on". No satellite had been mentioned.
- `radius-at-anomaly`, solution: the display was 652 px wide in a 647 px card whenever the apoapsis has five figures, so the "m" of "km" was cut off. One `\qquad` is now `\quad`.
- Drawing `conic-orbits-ellipse.svg`: the dashed line below periapsis ran through the word "spacecraft". It now stops above the word and goes on below it.

Left: nothing.

## vis-viva

Read: all, with the seven problems and the three figures.

Changed:

- Key idea "Hyperbolic excess velocity": the formula ended in the words "at any radius", and a phone cut them to "at". They now stand in the sentence below: "The second form holds at any radius. It's the vis-viva equation with …". The formula then fits on a phone.
- Table "Reference orbits": "86,164 s, one sidereal day" → "86,164 s". On a phone the cell broke into four lines and pushed the table past the edge ("siderea"); the text right under the table explains the sidereal day.
- Recap, last bullet: "the burn point becomes an apsis of the new orbit" → "becomes the nearest or the farthest point of the new orbit". The word "apsis" is not explained in this lesson or before it: conic-orbits only has the linked name "line of apsides", and here only the practice problem `speed-up-or-slow-down` uses it.

Left: nothing.

## orbital-elements

Read: all, with the six problems and the three figures.

Changed:

- The sign ♈ stood in the text as a purple emoji tile, six times (and twice in the glossary entry `vernal-equinox`). It now carries the invisible character U+FE0E, which asks for the plain sign. The interactive figure on the same page already does this, and its sign prints plain. I have not seen the lesson's own pages drawn again since the change.
- "The node and three angles", solution of `singular-elements`: "can move the node most of the way around the equator" → "a quarter of the way around the equator, and from 12° back to 287° is only 85°". Two points on a circle are never more than half way around from each other, and an equal tilt added to the first turns the node by 90° at most.
- "Three rotations": "So the singular elements of the last section are a case of gimbal lock" → "So the trouble we met at $i = 0$ in the last section is a case of gimbal lock". The last section also had $e = 0$, which has nothing to do with gimbal lock; the recap had it right.
- Same section: the rotation matrices were written $R_x(a)$, $R_z(a)$ "by an angle $a$", and $a$ is the semi-major axis in this lesson. The angle is now $\alpha$.
- "From a state vector to elements": "Each element is carried by a vector we can build" → "Each element except the semi-major axis is carried by a vector". The semi-major axis comes from the energy, as the derivation says further down.
- End of the derivation: cut "All three quadrant checks are there because arccos only returns angles between 0° and 180°", which the same derivation had already said. "handles the singular cases ($i \approx 0$, $e \approx 0$) explicitly" → the same without the bracket, which stood alone at the end of a line.

Left:

- "north-east" here, "northeast" elsewhere: the course has about thirty of the first kind and five of the second.
- In tables a plain hyphen is drawn too wide ("Semi - major axis" here, "long - period comets" in conic-orbits). That is the app's table type, not the lesson; I did not look for the cause.
