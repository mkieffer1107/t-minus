# Shuttle and Hubble: reference numbers for the model

Collected for `scripts/craft/shuttle.ts` (not yet written). Every number says where it came from:

- **[src]** read from a page fetched in the session (URLs at the end);
- **[mem]** recalled from the orbiter's aerodynamic design data and operations documents, not confirmed against a fetched page, but cross-checked where a check is given;
- **[der]** derived here by arithmetic from the others;
- **[est]** an estimate read off drawings or photographs. Change freely if a render looks wrong.

## Body frame used below

Metres. `x` aft from the nose tip, `y` to starboard, `z` up from the centreline of the payload bay. From the orbiter's own station numbers (inches): `x = (Xo − 236) × 0.0254`, `y = Yo × 0.0254`, `z = (Zo − 400) × 0.0254`. The nose tip is at Xo 236 **[src]**.

## Orbiter

### Overall

| | value | |
|---|---|---|
| Length, nose tip to the tip of the tail's trailing edge | 37.24 m (122.17 ft) | [src] |
| Wingspan | 23.79 m (936.68 in) | [src] |
| Payload bay | 18.3 m long, 4.6 m across (60 × 15 ft) | [src] |
| Mid fuselage | 60 ft long, 17 ft wide (5.18 m), 13 ft high | [src] |
| Aft fuselage | 18 ft long, 22 ft wide (6.71 m), 20 ft high (6.10 m) | [src] |
| Wing | double delta, 81° inboard and 45° outboard leading edges; about 60 ft long at the fuselage, 5 ft (1.52 m) thick at most | [src] |
| Vertical tail | leading edge swept 45° | [src] |

### Fuselage stations

| x (m) | Xo | what |
|---|---|---|
| 0 | 236 | nose tip; z ≈ −1.57 (the nose droops about 1.5 m below the bay centreline) [mem, approximate] |
| 3.61 | 378 | forward bulkhead of the crew cabin [src] |
| ≈ 4.0 | ≈ 395 | base of the windshield, z ≈ +0.9 [est] |
| ≈ 5.7 | ≈ 460 | top of the windshield, z ≈ +2.25 [est] |
| 8.79 | 582 | front of the payload bay (aft cabin bulkhead with the two aft windows is at 576) [src] |
| 27.20 | 1307 | aft bulkhead of the payload bay [src] |
| ≈ 32.74 | ≈ 1525 | base of the aft fuselage, body-flap hinge line [mem: body reference length 1290.3 in from Xo 235] |
| 32.9 … 34.98 | 1532 … 1613 | body flap: about 6.5 m wide, 2.06 m chord [mem: 256 in × 81 in] |
| 37.24 | 1702 | tip of the tail's trailing edge [der, equals 236 + 122.17 ft] |

Cross-section of the mid body **[mem/der]**: flat bottom at z ≈ −3.1 (Zo about 275 to 282), vertical sides at y = ±2.67 (105 in), the doors a circular arc of radius 2.67 about the bay centreline, top at z = +2.67 (Zo 505). Door hinge line on the sill at about (y ±2.62, z +0.51) (Zo 420). The wing's upper surface meets the fuselage side at about z = −2.0, so about 2.5 m of white side wall shows between wing and sill. Inside, the bay is a trough about 2.3 m in radius.

Forward fuselage, a first table to loft through **[est]** (top line `zt`, bottom line `zb`, half-width `w`). The nose is blunt: for x ≤ 3.6 use `w = 2.15 (x/3.6)^0.52`, `zt = −1.57 + 2.32 (x/3.6)^0.60`, `zb = −1.57 − 1.53 (x/3.6)^0.42`.

| x | 3.6 | 4.0 | 4.45 | 4.9 | 5.3 | 5.7 | 6.1 | 6.6 | 7.2 | 7.8 | 8.3 | 8.79 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| zt | 0.75 | 0.90 | 1.26 | 1.62 | 1.94 | 2.25 | 2.38 | 2.50 | 2.60 | 2.65 | 2.67 | 2.67 |
| w | 2.15 | 2.25 | 2.34 | 2.42 | 2.47 | 2.51 | 2.55 | 2.59 | 2.63 | 2.66 | 2.67 | 2.67 |
| zb | −3.10 | −3.12 | −3.13 | −3.14 | −3.15 | −3.15 | → | | | | | −3.15 |

The slope of the top line is about 21° ahead of the windshield, 38° on it, then flattens to the roof: there is a shallow concave corner at the windshield's base, so the forward fuselage is not quite convex. The section is widest low down (near z = −1.9 at x = 3.6, rising to z = 0 at the bay), flat underneath, rounded on top. The aft fuselage widens from 2.67 to 3.35 m half-width at its base and its top is at about z = +2.55.

### Windows and hatch [src]

Six forward windshields round the front of the cabin (outer panes 42 in on the diagonal), two overhead windows (20 × 20 in) on the roof behind them, two aft windows (14.5 × 11 in) in the bulkhead facing the bay, and the side hatch on the **port** side (40 in across, with a 10 in window), at about x 7.2, z −1.3 **[est]**.

### Wing planform

Reference trapezoid **[mem]**: span 936.68 in, root chord at the centreline 689.24 in, tip chord 137.85 in, leading edge 45°, trailing edge swept **forward** 10.056°, dihedral 3.5°, quarter chord of the mean chord at Xo 1136.83, Yo 182.13, Zo 290.58. A search hit gave the same span and chords in feet (78.056, 57.44, 11.48). From these **[der]**: the 45° edge is `Xo = 836.0 + |Yo|`, the trailing edge `Xo = 1525.2 − 0.1773 |Yo|`.

Glove **[mem]**: its 81° edge leaves the fuselage side at Xo 500 and meets the 45° edge at Xo 1024.1. Check: 1024.1 − 836.0 = 188.1 in out, and 188.1 − (1024.1 − 500) × tan 9° = 105.1 in, the fuselage half-width. Elevon hinge line at Xo 1387, unswept **[mem]**. Check: it gives an outboard elevon chord of 55.2 in at the tip, which is the chord I remember for it (55.19 in); both are from memory, so this only shows the numbers agree with each other.

| point | x (m) | y (m) |
|---|---|---|
| glove leaves the fuselage | 6.71 | ±2.67 |
| glove meets the 45° edge | 20.02 | ±4.78 |
| tip, leading edge | 27.13 | ±11.90 |
| tip, trailing edge | 30.64 | ±11.90 |
| trailing edge at the fuselage | 32.27 | ±2.67 |
| elevon hinge line | 29.24 | from the fuselage to the tip |
| split between inboard and outboard elevon | 29.24 … trailing edge | ±7.94 (Yo 312.5) [mem] |

Chord plane at z ≈ −2.90 at the root, rising to −2.33 at the tip. The planform has one concave corner (where glove meets wing), so it is two convex pieces, or one mesh.

### Vertical tail

**[mem]**: root chord 268.50 in, tip chord 108.47 in, height 315.72 in, leading edge 45°, trailing edge 26.25°, root at Zo 500, quarter chord of the mean chord at Xo 1463.35, Zo 635.52. From these **[der]**: root leading edge Xo 1277.9, tip trailing edge Xo 1702.1. Check: 1702.1 − 236 = 1466 in = 122.17 ft, the published overall length.

| corner | x (m) | z (m) |
|---|---|---|
| root, leading edge | 26.46 | 2.54 |
| root, trailing edge | 33.28 | 2.54 |
| tip, leading edge | 34.48 | 10.56 |
| tip, trailing edge | 37.24 | 10.56 |

The root's leading edge as given is ahead of the aft bulkhead; on the real orbiter the fin meets the fuselage at the end of the doors, so start it at x ≈ 27.25 (cut the corner). Thickness about 0.6 m at the root, 0.25 m at the tip **[est]**. Rudder and speed brake: about the aft 40% of the chord **[est]**.

### OMS pods

21.8 ft (6.64 m) long, 11.37 ft (3.47 m) wide at the back, 8.41 ft (2.56 m) at the front **[src]**; about 1.9 m deep **[mem]**. They sit on the shoulders of the aft fuselage either side of the fin, from x ≈ 27.3 to 33.9, tops at about z = +3.7 (a metre above the line of the doors), outer flanks at about y = ±3.5 **[est]**. Each ends in an OMS engine bell about 1.2 m across at y ≈ ±2.24, z ≈ +2.34 **[mem]**.

### Main engines

Three, one above and two below **[src]**. **[mem, unverified]**: gimbal points at Xo 1445, Yo 0, Zo 443 (upper) and Xo 1468, Yo ±53, Zo 342.6 (lower); the upper engine is installed pitched up 16°, the lower two 10° up and 3.5° outboard; engine about 4.27 m long from gimbal to exit, bell about 2.3 to 2.4 m across at the exit. Exits then at about **[der]**:

| engine | x | y | z |
|---|---|---|---|
| upper | 34.81 | 0 | 2.27 |
| lower | 35.50 | ±1.61 | −0.72 |

About 2.3 to 2.8 m of each bell stands out of the base. A bell's contour is steep at the throat and shallow at the exit, which is a convex `lathe` profile, for example `[[0, 0.25], [0.5, 0.62], [1.2, 0.9], [2.0, 1.08], [2.9, 1.19]]` with smooth corners.

### Payload bay doors and radiators

Two doors, each the length of the bay, about 10 ft across the chord, five segments, hinged on the sill, opening 175.5° **[src]**. Four radiator panels on the inside of each door; the forward two can be raised 35.5° off the door (usually left down) **[src]**.

Open door in section **[der]** (starboard; mirror for port), in (y, z): closed, it is the arc of radius 2.67 about (0, 0) from the hinge (2.62, 0.51) to the top (0, 2.67). Turned 175.5° outboard about the hinge, its centre of curvature goes to (5.29, 1.22) and its free edge to (5.49, −1.44). So the open door does not lie flat: it drops steeply beside the fuselage wall and curves out to horizontal about 1.9 m below the sill and 2.9 m outboard, a quarter pipe whose hollow (radiator) side faces up and outboard. Its free edge clears the wing by about 0.75 m.

What that means in the kit's view (orbiter's long axis along a model axis, so sight lines cross the section at 45°): the near door shows its whole radiator face; of the far door only the outer quarter shows beyond the far sill; of the bay's inside, the far wall and part of the floor show, the near wall is hidden.

### Robot arm (RMS)

15.2 m long, 0.38 m across, six joints in this order: shoulder yaw, shoulder pitch, elbow pitch, wrist pitch, wrist yaw, wrist roll **[src]**. Boom tubes about 5 m and 5.8 m, 0.33 m across; cameras at elbow and wrist; white insulation blanket **[src]**. Joint to joint **[mem]**: shoulder to elbow 6.38 m, elbow to wrist pitch 7.06 m, then 0.46 m, 0.76 m and the 0.66 m end effector (total 15.3 m). On the **port** sill, shoulder near the front of the bay at about Xo 679.5, Yo −108, Zo 444.8, that is (11.27, −2.74, 1.14) **[mem, unverified]**. Because the shoulder turns about the vertical and the three pitch joints are parallel, the arm lies in one vertical plane through the shoulder.

## Hubble Space Telescope

Overall 13.2 m × 4.2 m **[src]**. From front to back **[src, the SM3B media guide]**:

| part | length | diameter |
|---|---|---|
| aperture door | a disc | about 3 m; opens at most 105° |
| light shield | 4 m | 3 m |
| forward shell | 4 m | 3 m |
| equipment section (a ring of bays) | 1.5 m (the guide calls the bays "5 feet (1.5 m) deep"; I read that as the ring's length, which makes the parts add up to 13 m) | 4.3 m |
| aft shroud | 3.5 m | 4.3 m |

So: a tube of radius 1.53 m for the forward 8 m and 2.14 m for the aft 5 m, with a square shoulder between.

Axes **[src]**: V1 along the tube toward the aperture; the solar array masts along ±V2; the high-gain antenna masts along ±V3. From the guide's figures the aperture door is hinged on the +V3 side. The aft trunnions are on ±V2, so in the bay V2 lay across the bay and +V3 pointed out of it **[der]**.

Solar arrays as launched (ESA, flexible): two wings, each 2.4 × 12.1 m **[src]**. Each is two blankets unrolled either way from a drum on the mast, held by thin booms along the long edges **[mem]**; in their usual position the long side is parallel to the tube; they turn about the mast. Mast root on the forward shell just ahead of the equipment section; gap between tube and blanket about 1.8 m, outer edge about 6 m from the axis **[est from the guide's figures]**. (The rigid arrays fitted in 2002 are 7.1 × 2.6 m; do not draw those with a 1990s Discovery.)

High-gain antennas: two dishes, about 1.3 m **[mem]**, on masts about 4.3 m long **[est]** hinged at the aft end of the forward shell, standing out along ±V3. Two grapple fixtures on the forward shell next to the antenna drives **[src]**.

### The release

- 25 April 1990, STS-31: the arm (operated by Steve Hawley) lifted Hubble out of the bay and held it above the crew cabin with the aperture door facing forward and away from the Sun; the arrays were unrolled, then the antennas swung out; release at 3:37 pm EDT; Discovery then pulsed its thrusters twice and drew away **[src]**.
- **The aperture door was shut at that release.** It was opened on 27 April 1990, two days later **[src: a search result quoting the Roanoke Times of that day]**.
- At the releases after servicing that I checked, the door was opened first: in December 1993 (ESA's press release said it would be opened just before release); on 25 December 1999 (STS-103, Discovery again, same style of flexible arrays) about 35 minutes before release; in May 2009 a few minutes before **[src: search results quoting ESA and Spaceflight Now]**. The 1997 and 2002 releases were not checked. On servicing flights Hubble stood upright on a platform at the back of the bay and was lifted off it upright **[mem]**.

## The kit's camera, worked out once

`camera(45, 35.264, scale)`: screen right R = (−0.707, −0.707, 0), screen up U = (0.408, −0.408, 0.816), toward the viewer V = (−0.577, 0.577, 0.577), light L = (0.287, 0.452, 0.845). So per metre on the page: +x goes (−0.707, +0.408), +y goes (−0.707, −0.408), +z goes (0, +0.816). Facing the light: +z 0.845, +y 0.45, +x 0.29, −x −0.29, −y −0.45. A straight move of `d` metres along a model direction is a page translation of `scale × (d·R, −d·U)`.

## Pages read

- https://en.wikipedia.org/wiki/Space_Shuttle_orbiter
- NASA shuttle reference manual, orbiter structure (a text copy): https://discmaster.textfiles.com/view/10606/Space%20and%20Astronomy%20(October%201993).iso/pc/text/shuttle/shutstrc.txt
- https://en.wikipedia.org/wiki/Canadarm
- https://ewh.ieee.org/reg/7/millennium/canadarm/canadarm_technical.html
- https://en.wikipedia.org/wiki/Hubble_Space_Telescope
- NASA, Hubble Servicing Mission 3B media guide, section 5, "HST Systems" (dimensions, axes and exterior drawings of the telescope; the best single reference, look at its figures 5-1 to 5-6): https://lhea.gsfc.nasa.gov/archive/sm3b/art/pdf/media-guide/sec5.pdf
- https://space.skyrocket.de/doc_sdat/hst.htm
- https://science.nasa.gov/mission/hubble/observatory/design/electrical-power/
- https://science.nasa.gov/mission/hubble/observatory/missions-to-hubble/deployment
- https://www.americaspace.com/2024/04/25/somebody-get-a-camera-remembering-the-deployment-of-hubble-otd-in-1990-2/
- Seen only as search-result summaries, not opened: https://scholar.lib.vt.edu/VA-news/ROA-Times/issues/1990/rt9004/900427/04270965.htm (door opened 27 April 1990), https://esahubble.org/about/history/sm3a_update10/ (door opened before the 1999 release), https://spaceflightnow.com/shuttle/sts125/090519fd9/index.html (2009).
- Not reachable when tried: the archived NASA pages `sts_coord.html` and `shutref/structure` on webarchive.library.unt.edu (they returned empty text). They would be the place to confirm the [mem] station numbers.
