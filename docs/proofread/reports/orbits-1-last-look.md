# orbits-1: the last look (21 December 2026)

Finished on 21 December 2026: all eight lessons, their drawings, every practice problem and both glossaries are read, on desktop and phone pages.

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

## keplers-equation

Read: all, with the seven problems and the three figures. Every number in the text worked again with a script; the count of Newton steps in the text and in the figure holds.

Changed:

- The paragraph on hyperbolas: "The result is $M_h = e\sinh F - F$, Kepler's equation in a mirror …" → "… where $F$ plays the part of $E$ and $M_h$ is the clock, now $\sqrt{\mu/|a|^3}\,(t - t_p)$. It's Kepler's equation in a mirror …". Neither letter was explained.
- `position-at-time`, end of the solution: "is well over that fraction of the way around" → "is more than that fraction of the way around". In one variant in seven the two fractions are within 15% of each other (0.447 against 0.423, for example).

The display that was too wide for a desktop page (line 201) was already split when I came to it.

Left: in the drawing of Kepler's construction, the $a$ in "auxiliary circle, radius a" is upright; the other symbols are italic.

## orbital-maneuvers

Read: all, with the eight problems and the three figures.

Changed:

- `raise-apoapsis`, second wording: "at 200 km … puts the apoapsis at 4,000 km" → "at an altitude of 200 km … at an altitude of 4,000 km". Around the Moon or Mars such a number could be taken for a radius.
- "Take the square roots of the speeds we just found" → "of $v_p^2$ and $v_a^2$". What had been found were squares.
- "the circular speed in front, which is a lot bigger down low than up high" → "which is bigger down low than up high". Between 400 and 500 km it differs by 0.7%, and the sentence says "always".
- Aside on Hohmann: "decades before anything had been launched into space" → "three decades before anything had been put into orbit". The first rocket reached space in the 1940s, less than twenty years after 1925.
- Bi-elliptic transfer: "cheaper for **any** intermediate radius once …, and for a large enough intermediate radius once …" → "for **any** $r_b$ beyond the target once …, and for a large enough $r_b$ once …". The words "intermediate radius" had not been used before, and $r_b$ lies outside both circles.
- Recap: "Radial burns mainly turn the orbit and are inefficient" → "A radial burn raises one side, lowers the other and hardly changes the size; it's wasteful for nearly anything but small corrections". The lesson never says that the orbit turns.

Left: the hints of `raise-apoapsis` call the two altitudes $z_1$ and $z_2$, which the question does not; it is clear which is which.

## oberth-plane-changes

Read: all, with the seven problems and the two drawings.

Changed:

- "it leaves the nozzle at about 10.85 − 3 km/s" → "at about $10.85 - 3 \approx 8\,\text{km/s}$". It read like a range, and broke at the minus sign on a phone.
- "Two practical things follow from that" → "Two practical points go with it". The first of them (where you can burn at all) follows from the geometry of the two planes, not from the speed in front of the sine.
- The rule of thumb was titled "Rule of thumb", so the page said it twice. Now "A degree in low orbit".
- Drawing `oberth-plane-changes-squares.svg`: the small capitals turned "v = 10.85 km/s" into "V = 10.85 KM/S". The heading now says only "at periapsis" ($v = 10.85$ stands inside the square, the unit in the note below), and $v \approx 0$ is set as a symbol beside "far away".
- Drawing `oberth-plane-changes-triangles.svg`: the dashed line touched the label $\Delta i$. The label is 5 units lower.

Left: nothing.

## launch-windows

Read: all, with the six problems, the drawing and the globe.

Changed:

- "the tilt of the orbit's *normal*, the direction perpendicular to the plane, away from the Earth's axis" → "of the orbit's *normal* (the direction perpendicular to the plane) away from the Earth's axis". With commas, "away from the Earth's axis" seemed to belong to the plane.
- Stop and think: "at the moment of injection" → "of insertion", the word the rest of the lesson uses.
- Before the globe: "inside a brass hoop holding …" → "inside a brass hoop (the one hinged on two posts) holding …". The drawing has two rings, and I took the wrong one first. Also "pass through the hoop" → "pass under the hoop", as the figure's own caption says.
- "a few minutes' delay quickly adds up to more than a spacecraft carries" → "can spare". Five minutes cost 131 m/s on the way to the ISS, and a crew or cargo spacecraft carries more than that.
- "whether the range is free" → "whether the launch range is free". "Range" in this sense is first met further down.
- Direct ascent: "and the whole window is set by the time of launch" → "and the moment of launch alone decides which way it points in space". A launch window is a time of launch, so the sentence said nothing. The same in the points to look for in `parking-orbit-choice`: "ties the burn location and the window to the launch time" → "ties the place of the burn to the time of launch, which narrows the window".
- `window-spacing`, solution: "A real range often has only one of the two" → "A real launch site".
- Drawing `launch-windows-azimuth-triangle.svg`: the letter $\beta$ stood on its arc. It is now clear of it.

Left: in the drawing (as in all the course's drawings) the latitude is the looped φ, and in the text the straight ϕ.

## The two glossaries

Read: all 38 entries of `glossary-orbits-1.yaml` and the one of `glossary-lab-orbits.yaml`; every number worked again.

Changed, all for symbols that someone who comes from another lesson cannot know:

- `specific-angular-momentum`: "In this part $h$ is reserved for angular momentum" → "In the lessons on orbits". A glossary entry is not in a part.
- `orbital-elements`: $\mathbf r_{pf}$ is now explained ("the position in the orbit's own axes, $x$ toward periapsis").
- `ground-track`: $T_\text{sid}$ is now explained ("the sidereal day").
- `keplers-equation`: $F$ and $M_h$ are now explained, as in the lesson.

Left: nothing.

## What the first four lessons promise of these four

All kept.

- Molniya's hours near apogee: 8.8 h of every 12, in the opening and in the rule "Dwell near apoapsis" of keplers-equation. That 120° past perigee is far less than a third of the period (52.6 min of 10.5 h) is not said in those words, but shown: 19% of the period takes the satellite 41% of the way around.
- The Earth's radius changes from 6,371 to 6,378 km: said, with the reason, in the worked example "Low Earth orbit to geostationary orbit" of orbital-maneuvers.
- The combined apogee burn from 28.5°: 1.82 km/s in oberth-plane-changes for a perigee at 400 km, and 1.83 km/s for the 250 km of vis-viva; both are "about 1.8".
- When the site passes through the plane: "The time of launch" in launch-windows (twice a day, once or never). The azimuth $\beta$ is connected with $A_z$ in its first section.
- `orbital-plane` in the glossary has the site in the plane at launch, out of it straight afterward, and brought back by the rotation.

## The phone pages

Looked at all 71 pages of the four lessons, taken at 22:17, before the last edits to oberth-plane-changes and launch-windows (none of which adds a formula on a line of its own). Nothing is cut off or too small; the formulas that break at their equals signs read well. The seven drawings scroll sideways and say so.

## For other files

- `src/widgets/orbits/hohmann-transfer.tsx`, line 95, caption: "(the climb pays for it)" → "(the climb costs speed)". It is the speed that pays for the climb.
- `src/widgets/orbits/launch-window-globe.tsx`, caption: "inside the hoop, which holds" → "inside the hoop on two posts, which holds" (there are two rings); "Press play, drag the globe" → "Let it turn, drag the globe" (it is already playing, and its button says "Pause").
- `src/app/content/typeset.tsx`: "(34.7° N)" breaks between ° and N (launch-windows, desktop page 6). To keep a latitude together: `.replace(/° (?=[NSEW](?![\p{L}\p{N}]))/gu, "°\u00A0")`. On desktop page 1 of the same lesson "T-minus" breaks at its hyphen, which the titles already prevent.
- `content/10-orbits/glossary-orbits-2.yaml`, `launch-window`: "limited by lighting, weather and the availability of the range" → "limited by lighting, the weather and whether the launch range is free".
