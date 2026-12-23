---
id: pressure-vessels
title: Pressure Vessels and Propellant Tanks
summary: The stress in the wall of a thin tank, found by cutting the tank in half, how thick that makes the wall, and what a tank has to weigh for what it holds.
minutes: 100
prereqs:
  - stress-strain
  - fluids
  - thermo-gases
  - rocket-equation
exercises:
  - stress-strain
  - fluids
  - thermo-gases
  - rocket-equation
objectives:
  - Derive the hoop and axial stresses in a thin-walled cylinder and sphere
  - Size a tank wall for a given pressure, radius and material
  - Work out what a tank has to weigh, from what it holds, its pressure and its metal
  - Judge from a test, or from how a tank failed, whether it's good enough
  - Explain why pressure-fed vehicles carry heavier tanks, and decide when the pumps are worth having
practice:
  - thinnest-wall-they-make
  - price-of-helium
  - split-around
  - bottom-of-the-tank
  - pumps-or-pressure
  - pressure-fed-dv-loss
  - a-little-more-pressure
terms:
  - hoop-stress
  - pressure-vessel
  - thin-wall-approximation
  - specific-strength
  - copv
  - burst-pressure
  - proof-test
  - meop
notes: "σ_hoop = p r / t (derive by cutting the cylinder). m_tank ≈ (3/2 or 2) pV ρ/σ. Falcon 9 tank walls
  ~4.7 mm on a 3.66 m tank. Ties to engine-cycles (pump-fed lets tanks run at ~3 bar). Widget: tank sizing:
  pressure, radius, material → wall thickness and mass (tank-sizing)."
---

A Falcon 9 first-stage tank is 3.66 m across, and its wall is roughly 4.7 mm thick. Shrink it to the size of a soda can, 66 mm across, and keep the proportions, and the wall comes out at 0.085 mm. The wall of a real can is about a tenth of a millimeter. So as a structure, a rocket tank is a very large soda can.

That isn't a coincidence. Both are [[pressure-vessel|pressure vessels]], thin shells that have to hold pressure in with as little metal as possible, and the same short calculation tells you how thick to make either one. We'll do that calculation by cutting a tank in half, twice. Then I want to ask what a tank weighs, because the answer has something odd in it, and it explains why big rockets go to all the trouble of [pumps](lesson:engine-cycles).

## Cutting the cylinder

Take a long cylinder of radius $r$ with a wall of thickness $t$, and fill it with gas or liquid at a gauge pressure $p$. Gauge pressure, you'll remember from [fluids](lesson:fluids), is the pressure above whatever is outside, and it's the one the wall feels. The pressure pushes the wall outward everywhere, and the wall holds by being in tension, stretched like the skin of a balloon. We want the stress in that skin.

Before we calculate anything, what should the answer look like? More pressure has to mean more stress. A bigger radius should too, since there's more area for the pressure to push on, and a thicker wall should mean less, since there's more metal to share the load. The length of the tank shouldn't matter at all, because every ring of the cylinder is in the same situation as the ring next to it.

:::think
Slice the cylinder lengthwise, right through its axis, and keep the upper half over some length $\ell$. Draw it seen end-on, an arch of wall cut at both feet. The pressure pushes this half upward, and the metal you cut through holds it down, with a stress $\sigma_h$. Set the two forces equal and find $\sigma_h$.

For the push, take the pressure times the flat rectangle you'd see looking straight down at the cut. That's on trust for a moment, and we'll come back to it.

```formula
lhs: \sigma_h
answer: p * r / t
vars: [p, r, t, l]
symbols: {l: \ell}
catch:
  - answer: 2 * p * r / t
    say: Count the places where you cut through the wall. Each one pulls.
  - answer: p * r / (2 * t)
    say: How wide is that rectangle? It goes right across the tank.
  - answer: p * r * l / t
    say: The wall you cut through is that long too, so its area has a length in it as well.
```

---

The flat rectangle is $2r$ wide and $\ell$ long, so the pressure pushes with

$$F_{\text{pressure}} = p \cdot 2r\ell$$

What holds the half down is the metal we cut through. There are two cut edges, one on each side, each a strip $t$ thick and $\ell$ long, and each carries the stress $\sigma_h$ over its area $t\ell$:

$$F_{\text{wall}} = 2\,\sigma_h\, t\ell$$

The half isn't going anywhere, so these are equal, $2\sigma_h t\ell = 2pr\ell$. Divide both sides by $2t\ell$. The length cancels, as we said it would, and

$$\sigma_h = \frac{p\,r}{t}$$
:::

Now the step we took on trust. The pressure doesn't push straight up on the half. It pushes at right angles to the curved wall, so every patch of wall gets a push in a different direction. Let's add them up. The sideways parts cancel in pairs, the push on a patch to the left of center against the push on its mirror image on the right, and only the upward parts are left. Take a narrow strip of wall at an angle $\theta$ around from the cut. Its width along the arc is $r\,d\theta$ and its length is $\ell$, so its area is $r\,d\theta\,\ell$. The pressure pushes on it with $p\,r\,d\theta\,\ell$, of which the upward part is $p \sin\theta\, r\,d\theta\,\ell$. Sum that over the half, from $\theta = 0$ to $\pi$. The integral of $\sin\theta$ over that range is 2, so the total is $p \cdot 2r\ell$, the pressure times the flat rectangle.

That shortcut works for a surface of any shape: the net push of a uniform pressure in some direction is the pressure times the area you'd see looking along that direction. We'll use it again in a minute.

::figure[The two cuts. Cut lengthwise (left), the pressure on a half-cylinder is held by the hoop stress in the two cut edges. Cut across (right), the pressure on the end is held by the axial stress in a ring of wall. The wall is drawn much thicker than it is.]{src="figures/pressure-vessels-two-cuts.svg" alt="Left: a pressurized cylinder cut lengthwise, seen end-on. The pressure pushes the upper half outward with a net force p times 2r times the length; the two cut edges of the wall pull it back, each with the hoop stress times the wall's cut area t times the length. Right: the cylinder cut across, seen from the side. The pressure on the end cap pushes with p times pi r squared; the ring of wall, of area 2 pi r t, pulls back with the axial stress."}

The stress $\sigma_h$ runs around the circumference, the way a hoop runs around a barrel, and it's called the *hoop stress*.

Look at what $pr/t$ is made of. It's a pressure, which has the units of a stress already, multiplied by the pure number $r/t$. For a thin tank that number is in the hundreds, and that's how a few bar of pressure, hardly more than a car tire holds, turns into a hundred megapascals or more in the metal.

## The cut across, and the sphere

The wall is also being pulled along the length of the tank, because the pressure is trying to blow the ends off. To find that stress, cut the cylinder the other way, straight across its axis, and keep one end (the right side of the figure).

Our shortcut works again: whatever shape the end cap is, domed or flat, what counts is the circle you see looking along the axis. Holding the end on is the wall we cut through, which this time is a thin ring.

:::think
Guess first whether the stress along the tank will come out bigger or smaller than the hoop stress. Then balance the forces on the end and find it.

```formula
lhs: \sigma_a
answer: p * r / (2 * t)
vars: [p, r, t]
catch:
  - answer: p * r / t
    say: That's the hoop stress again. Write down the area of this circle and the area of this ring, and divide one by the other.
  - answer: 2 * p * r / t
    say: Check the division. The circle has an area of pi times r squared, and the ring is its own circumference long.
```

---

The pressure pushes on the end with a force $p\,\pi r^2$. The ring is $2\pi r$ around and $t$ thick, so its area is $2\pi r t$, and if it carries a stress $\sigma_a$ then

$$p\,\pi r^2 = \sigma_a\,2\pi r t \qquad\Longrightarrow\qquad \sigma_a = \frac{p\,r}{2t}$$

after dividing both sides by $2\pi r t$.
:::

That's exactly half the hoop stress, and it's worth seeing where the half comes from. In each cut, the stress is the pressure times a ratio: the area the pressure pushes on, over the area of metal that holds it.

| Cut | Area the pressure pushes on | Area of wall that holds | Ratio |
|---|:--:|:--:|:--:|
| Lengthwise | $2r\ell$ | $2t\ell$ | $r/t$ |
| Across | $\pi r^2$ | $2\pi r t$ | $r/2t$ |

A sphere costs us no new work. Cut it through its center in any direction you like and you see the second picture: a disk of area $\pi r^2$ for the pressure, held by a ring of area $2\pi r t$. So the stress in the wall of a sphere is $pr/2t$, and it's the same in every direction.

:::key[Thin-wall stresses]
$$\begin{aligned} \text{Cylinder: } & \sigma_{\text{hoop}} = \frac{p\,r}{t}, \quad \sigma_{\text{axial}} = \frac{p\,r}{2t} \\ \text{Sphere: } & \sigma = \frac{p\,r}{2t} \end{aligned}$$

The [[hoop-stress]] in a cylinder is twice the axial stress, which is why a hot dog splits along its length and not around it. A sphere needs half the wall thickness of a cylinder of the same radius.
:::

So the stress did what we guessed it would. It goes up with the pressure, and up with the radius, because a bigger tank gives the pressure more area to push on for each meter of wall that holds it, and it goes down with the thickness. Notice that the radius and the thickness only ever appear as the ratio $r/t$. Double the radius of a tank and double its wall, and the stress doesn't change.

I've been assuming all along that the wall is thin, $t \ll r$. When I wrote the force in the cut edge as $\sigma_h$ times its area, I took the stress to be the same all the way through the thickness, and that's only true of a thin wall. I also left out the pressure pressing directly on the wall's inner face. That squeeze is at most $p$, which is tiny next to $pr/t$ when $r/t$ is large. This is the [[thin-wall-approximation]], and it's good for $r/t$ above about 10. For the Falcon 9, $r/t = 1{,}830/4.7 \approx 390$, so we have nothing to worry about.

:::note
The wall of a closed cylinder is pulled in two directions at once, around and along, and a proper check against yielding has to combine them. The usual way is the von Mises criterion, which for a closed cylinder gives an equivalent stress of about $0.87\,\sigma_{\text{hoop}}$. Using $\sigma_{\text{hoop}}$ on its own is the conventional first estimate, it errs slightly on the safe side, and it's what we'll do here.
:::

```problem
id: hoop-stress
level: 1
quick: true
params:
  p: {range: [1, 10], step: 0.5}
  r: {range: [0.5, 2.5], step: 0.1}
  t: {range: [2, 8], step: 0.5}
derived:
  sigma: p * r * 100 / t
  axial: sigma / 2
require: sigma <= 600
prompts:
  - |
    A cylindrical tank of radius ${{r}}\,\text{m}$ with a wall ${{t}}\,\text{mm}$ thick holds a gauge pressure of ${{p}}\,\text{bar}$. What is the hoop stress in the wall?
  - |
    What is the hoop stress in a thin-walled cylinder with $r = {{r}}\,\text{m}$ and $t = {{t}}\,\text{mm}$ at ${{p}}\,\text{bar}$ gauge?
answer: sigma
unit: MPa
hint: $1\,\text{bar} = 10^5\,\text{Pa}$. Put everything in pascals and meters first, then convert the stress to MPa at the end.
solution: |
  The hoop stress is $pr/t$. Put the pressure in pascals and both lengths in meters, so the answer comes out in pascals:

  $$\sigma_{\text{hoop}} = \frac{p\,r}{t} = \frac{ {{p}}\times10^5\,\text{Pa} \times {{r}}\,\text{m} }{ {{t}}\times10^{-3}\,\text{m} } = {{sigma:4}}\times10^6\,\text{Pa} = {{sigma:4}}\,\text{MPa}$$

  The axial stress in the same wall is half of that, ${{axial:3}}\,\text{MPa}$.
```

## Sizing a wall

A designer usually has the question the other way around. The pressure and the radius are given, and what's wanted is the wall. So turn $\sigma = pr/t$ around: pick the stress we're willing to let the metal carry, call it $\sigma_{\text{allow}}$, and the thickness is

$$t = \frac{p\,r}{\sigma_{\text{allow}}}$$

The pressure is the [[meop|MEOP]], the maximum expected operating pressure. It plays the part that limit load played in the [lesson on stress and strain](lesson:stress-strain), and the stress comes from the same two factors of safety we met there: the wall mustn't yield at $1.25\,p_{\text{MEOP}}$, and it mustn't burst at $1.4\,p_{\text{MEOP}}$. Since the stress is proportional to the pressure, we can say the same thing about the stress at MEOP itself. It can't be more than $\sigma_y/1.25$, and it can't be more than $\sigma_u/1.4$, so $\sigma_{\text{allow}}$ is whichever of those two is lower. (Pressure-vessel standards often ask for somewhat more than this, so take the factors as representative.)

The pressure at which the hoop stress reaches the ultimate strength is the [[burst-pressure]], and we get it by solving $\sigma_u = pr/t$ for $p$, so $p_{\text{burst}} = \sigma_u\,t/r$. And nobody flies a tank on the strength of a calculation alone. Each flight tank gets a [[proof-test]]: it's pumped up once to a pressure above MEOP, which a sound tank survives and a tank with a bad weld or a crack in it may not. How far above depends on the tank: by a factor of about 1.05 to 1.1 for a propellant tank, and about 1.25 for a high-pressure gas bottle.

:::example[What pressure alone asks of a Falcon 9 tank]
Suppose the first-stage tank runs at $3.5\,\text{bar}$ gauge. That figure is mine, for illustration. It's plausible, but it isn't a published one. The radius is $r = 1.83\,\text{m}$ and the metal is Al–Li 2195, with $\sigma_y = 550\,\text{MPa}$ and $\sigma_u = 590\,\text{MPa}$. How thick does the wall have to be to hold the pressure?

---

First the working stress. The yield limit is $550/1.25 = 440\,\text{MPa}$ and the ultimate limit is $590/1.4 = 421\,\text{MPa}$. The lower one governs, so $\sigma_{\text{allow}} = 421\,\text{MPa}$. Then, with the pressure in pascals,

$$t = \frac{p\,r}{\sigma_{\text{allow}}} = \frac{3.5\times10^5 \times 1.83}{421\times10^6} \approx 1.5\times10^{-3}\,\text{m} = 1.5\,\text{mm}$$

But the real wall is about 4.7 mm, three times that. Holding the pressure accounts for only about a third of the metal.
:::

:::think
Why would anyone put three times more metal into a tank wall than the pressure needs? Think about what else the wall of a tall tank, standing at the bottom of a rocket, has to do.

---

Holding pressure is only one of its jobs. The tank is also the body of the rocket, so the same wall carries the weight of everything stacked above it and the thrust of the engines pushing up from below, and both of those squeeze it along its length. It gets bent by the wind and by the engines when they gimbal. The pressure at the bottom of the tank is higher than at the top by the weight of the liquid. And it has to survive being welded, lifted and trucked around.

The squeezing is the one that matters most. A thin cylinder under compression doesn't fail by yielding at all. It buckles, and it does that at a stress far below its yield strength. Buckling is the subject of the [next lesson](lesson:buckling), and it's usually what sets the thickness of a launch-vehicle tank. Oddly, the pressure is on our side there, and helps the wall instead of loading it.
:::

```problem
id: wall-thickness
level: 2
cases:
  - {mat: "aluminum–lithium 2195", sy: 550, su: 590}
  - {mat: "titanium Ti-6Al-4V", sy: 880, su: 950}
  - {mat: "annealed 304L stainless", sy: 210, su: 560}
  - {mat: "cold-rolled 301 stainless", sy: 965, su: 1275}
params:
  p: {range: [2, 40], step: 1}
  r: {range: [0.5, 2], step: 0.1}
derived:
  sw: min(sy / 1.25, su / 1.4)
  t: p * 1e5 * r / (sw * 1e6) * 1000
  rt: r * 1000 / t
prompt: |
  A cylindrical tank of radius ${{r}}\,\text{m}$ is made of {{mat}} ($\sigma_y = {{sy}}\,\text{MPa}$, $\sigma_u = {{su}}\,\text{MPa}$) and runs at ${{p}}\,\text{bar}$ gauge (MEOP). With factors of safety of 1.25 on yield and 1.4 on ultimate, what wall thickness does the pressure alone call for?
answer: t
unit: mm
hints:
  - The stress at MEOP can't be more than the lower of $\sigma_y/1.25$ and $\sigma_u/1.4$.
  - Then $t = p\,r/\sigma_{\text{allow}}$.
solution: |
  First the working stress, which is the lower of the two limits: $\min({{sy}}/1.25,\ {{su}}/1.4) = {{sw:4}}\,\text{MPa}$.

  Then the thickness, with the pressure in pascals and the stress in pascals:

  $$t = \frac{p\,r}{\sigma_{\text{allow}}} = \frac{ {{p}}\times10^5 \times {{r}} }{ {{sw:4}}\times10^6 }\,\text{m} \approx {{t:3}}\times10^{-3}\,\text{m} = {{t:3}}\,\text{mm}$$

  Here $r/t \approx {{rt:2}}$. The thin-wall approximation is fine as long as that's well above 10.
```

```problem
id: burst-pressure
level: 2
cases:
  - {mat: "aluminum–lithium 2195", su: 590}
  - {mat: "titanium Ti-6Al-4V", su: 950}
  - {mat: "cold-rolled 301 stainless", su: 1275}
params:
  r: {range: [1, 4.5], step: 0.25}
  t: {range: [2, 8], step: 0.5}
derived:
  pb: su * t / (r * 100)
  pmeop: pb / 1.4
prompt: |
  A thin-walled cylindrical tank of {{mat}} ($\sigma_u = {{su}}\,\text{MPa}$) has a mean radius of ${{r}}\,\text{m}$ and a wall ${{t}}\,\text{mm}$ thick. At what gauge pressure does the hoop stress in the wall reach the ultimate strength (the burst pressure)?
answer: pb
unit: bar
hints:
  - Solve $\sigma = pr/t$ for $p$, and put $\sigma = \sigma_u$.
solution: |
  The wall bursts when the hoop stress $pr/t$ reaches $\sigma_u$. Solve for $p$, with the stress in pascals and the thickness in meters:

  $$p_{\text{burst}} = \frac{\sigma_u\,t}{r} = \frac{ {{su}}\times10^6 \times {{t}}\times10^{-3} }{ {{r}} } = {{pb:4}}\times10^{5}\,\text{Pa} = {{pb:4}}\,\text{bar}$$

  With a burst factor of 1.4, the operating pressure (MEOP) that goes with it is about ${{pmeop:3}}\,\text{bar}$.
```

```problem
id: split-around
level: 3
cases:
  - {mat: "aluminum–lithium 2195", sy: 550, su: 590}
  - {mat: "titanium Ti-6Al-4V", sy: 880, su: 950}
  - {mat: "cold-rolled 301 stainless", sy: 965, su: 1275}
params:
  r: {range: [0.4, 1.8], step: 0.1}
  t: {range: [2, 5], step: 0.5}
  f: {range: [0.28, 0.46], step: 0.02}
  len: {range: [3, 6], step: 0.5}
derived:
  pb: round(20 * su * t * f / (1000 * r), 1)
  sa: pb * r * 100 / (2 * t)
  sh: 2 * sa
  weld: 100 * sa / su
  half: 100 * sh / su
  pfull: su * t / (100 * r)
require: sh < 0.98 * sy
prompt: |
  A test tank has been pumped up with water until it failed, at ${{pb:.1f}}\,\text{bar}$ gauge. It was a closed cylinder ${{len}}\,\text{m}$ long and ${{r}}\,\text{m}$ in radius, welded together from ${{t}}\,\text{mm}$ sheet of {{mat}} with an ultimate strength of ${{su}}\,\text{MPa}$. The tear goes all the way around the tank, along the weld that joins the barrel to one of its domes. The sheet on both sides is undamaged.

  The welding shop would like to know how good its weld was. What percentage of the sheet's strength did it have? Leave out the weight of the water.
answer: weld
unit: "%"
tolerance: 0.03
hints:
  - The tear is a cut, and you know how to balance the forces across a cut. Which of the two cuts is it?
solution: |
  The tear tells us which stress did it. It goes around the tank, so what pulled the weld apart was the pull along the tank, trying to take the dome off. That's the axial stress, $pr/2t$, and at the moment of failure it was

  $$\sigma_a = \frac{p\,r}{2t} = \frac{ {{pb:.1f}} \times 10^5 \times {{r}} }{2 \times {{t}} \times 10^{-3} } = {{sa:4}} \times 10^6\,\text{Pa} = {{sa:4}}\,\text{MPa}$$

  The weld gave way there, so that was its strength, and as a share of the sheet's it's

  $$\frac{ {{sa:4}} }{ {{su}} } \approx {{weld:3}}\,\%$$

  The hoop stress was twice as large, ${{half:3}}\,\%$ of the sheet's strength, and the sheet held. A sound tank would have gone on to ${{pfull:3}}\,\text{bar}$ and then split along its length. A weld around a tank only has to be half as strong as the sheet to outlast it, and this one wasn't, so I'd have it cut up and looked at under a microscope. (The wall also bends a little where it meets a dome. We've left that out, and I'd check it before blaming the welder.)
```

```problem
id: bottom-of-the-tank
level: 3
params:
  pu: {range: [1.5, 3], step: 0.25}
  r: {range: [1.5, 2.6], step: 0.1}
  h1: {range: [16, 26], step: 1}
  n1: {range: [1.25, 1.6], step: 0.05}
  k: {choice: [0.45, 0.55, 0.6, 0.65, 0.7]}
  n2: {range: [1.9, 3], step: 0.1}
derived:
  h2: round(h1 * k)
  d1: 1141 * 9.81 * n1 * h1 / 100000
  d2: 1141 * 9.81 * n2 * h2 / 100000
  p1: pu + d1
  p2: pu + d2
  pm: max(p1, p2)
  sw: 590 / 1.4
  t: pm * 100000 * r / (sw * 1000)
  tu: pu * 100000 * r / (sw * 1000)
  tk: t / 1000
require: abs(d1 / d2 - 1) > 0.12
prompt: |
  A rocket has a core stage with solid boosters strapped to its sides, and the core's engines and the boosters all light on the pad. The core's liquid-oxygen tank is a cylinder of radius ${{r}}\,\text{m}$. Liquid oxygen has a density of $1{,}141\,\text{kg/m}^3$, and the gas above it is kept at ${{pu:.2f}}\,\text{bar}$ gauge all through the flight. Two moments have been picked out from the trajectory:

  | | Liquid above the barrel's lower end (m) | g-load |
  |:--|:--:|:--:|
  | Leaving the pad | {{h1}} | {{n1:.2f}} |
  | Just before the boosters burn out | {{h2}} | {{n2:.1f}} |

  The metal is aluminum–lithium 2195, $\sigma_y = 550\,\text{MPa}$ and $\sigma_u = 590\,\text{MPa}$, with the usual factors of 1.25 and 1.4. How thick does the pressure need the barrel to be at its lower end?
answer: t
unit: mm
tolerance: 0.03
hints:
  - The wall at the bottom feels more than the gas pressure. What else is pressing there?
  - At a g-load of $n$ a liquid of depth $h$ adds $\rho\,n g_0 h$. ([Fluids](lesson:fluids) has the argument.) Work it out at both moments.
solution: |
  The wall at the bottom has the gas pressure on it and the weight of the liquid as well, and in flight the liquid presses harder by the g-load. So the first job is to find the highest pressure the bottom ever sees, and it isn't obvious when that is, because the depth goes down while the g-load goes up. (In a first stage that flies by itself at a steady thrust, the depth falls faster than the g-load climbs, and the pad is the worst of it. Here the boosters do most of the pushing, and what they burn doesn't come out of this tank.) So we work out both:

  $$\rho\,n_1 g_0 h_1 = 1{,}141 \times {{n1:.2f}} \times 9.81 \times {{h1}} \approx {{d1:3}} \times 10^5\,\text{Pa}, \qquad \rho\,n_2 g_0 h_2 = 1{,}141 \times {{n2:.1f}} \times 9.81 \times {{h2}} \approx {{d2:3}} \times 10^5\,\text{Pa}$$

  That's ${{d1:3}}$ and ${{d2:3}}\,\text{bar}$. Take the larger and add the ${{pu:.2f}}\,\text{bar}$ of gas, and the wall has to hold ${{pm:3}}\,\text{bar}$.

  The working stress is the lower of $550/1.25 = 440$ and $590/1.4 \approx 421\,\text{MPa}$, so

  $$t = \frac{p\,r}{\sigma_{\text{allow}}} = \frac{ {{pm:3}} \times 10^5 \times {{r}} }{421 \times 10^6} \approx {{tk:3}}\,\text{m}, \qquad \text{which is } {{t:3}}\,\text{mm}$$

  The gas pressure alone would have asked for ${{tu:3}}\,\text{mm}$. That's enough near the top of the tank, and it's why some tanks are made with walls that get thicker toward the bottom.
```

```problem
id: a-little-more-pressure
type: self
level: 3
prompt: |
  A flight tank of aluminum–lithium 2195 ($\sigma_y = 550\,\text{MPa}$, $\sigma_u = 590\,\text{MPa}$) has a radius of $1.83\,\text{m}$ and a wall $2.0\,\text{mm}$ thick. Its MEOP is $3.5\,\text{bar}$, and it passed its proof test at $3.85\,\text{bar}$. Now the engine's pumps are short of inlet pressure, and a colleague writes:

  "Let's run the tank at 4.2 bar. It passed the proof test, and it doesn't burst until 6.4 bar, so there's plenty of room."

  Write your reply. Check the wall against the usual factors at the new pressure, say whether the proof test helps your colleague's case, and say what you'd want done before you agreed.
rubric:
  - At 4.2 bar the hoop stress is about 384 MPa, which leaves factors of about 1.43 on yield and 1.54 on ultimate, so on paper the wall meets 1.25 and 1.4
  - The proof test was at 3.85 bar, below the new pressure, so it shows nothing about a flaw that would fail at 4.2
  - Asks for a new proof test above the new MEOP, about 4.4 to 4.6 bar for a factor of 1.05 to 1.1
  - (Bonus) Something else also sees the pressure or the change, such as domes, welds, fittings and valves, or the liquid's weight at the bottom of the tank
solution: |
  "The wall can take it, I think. At 4.2 bar the hoop stress is

  $$\sigma = \frac{p\,r}{t} = \frac{4.2 \times 10^5 \times 1.83}{2.0 \times 10^{-3} } \approx 384 \times 10^6\,\text{Pa} = 384\,\text{MPa}$$

  and $550/384 \approx 1.43$ on yield and $590/384 \approx 1.54$ on ultimate are both above the 1.25 and 1.4 we have to meet. The limit would be about $6.4/1.4 \approx 4.6\,\text{bar}$, so there's less room than 6.4 makes it sound.

  But the proof test doesn't help us. The calculation is for sound metal, and the test is there to find the tank whose metal isn't sound. We stopped at 3.85 bar. If there's a crack that lets go at 4.0, we haven't met it yet, and we'd meet it in flight.

  So before I agree I'd want this tank proof-tested again, to about $1.1 \times 4.2 \approx 4.6\,\text{bar}$. That puts the wall at about 420 MPa, still well below yield, so the test won't hurt a good tank. I'd also want somebody to check everything else that sees the pressure, the domes, the welds, the valves and the lines, and to say whether the 4.2 is at the top of the tank or at the bottom, where the liquid adds to it."
```

## Tank mass depends on pressure times volume

Now for what a tank weighs. Take the cylindrical wall of a tank of length $L$, and leave the ends off for the moment. Unrolled, the wall is a sheet $2\pi r$ wide and $L$ long, so its area is $2\pi r L$. Its thickness is whatever the pressure demands, $t = pr/\sigma$, where from here on I'll write $\sigma$ for the working stress $\sigma_{\text{allow}}$.

:::think
The metal has density $\rho$. Write the mass of the wall. Then get rid of the length: nobody orders a tank by its length, they order it by the volume $V$ it has to hold. Tidy up what's left.

```formula
lhs: m
answer: 2 * rho * p * V / sigma
vars: [p, V, r, rho, sigma]
symbols: {rho: \rho, sigma: \sigma}
catch:
  - answer: rho * p * V / sigma
    say: A factor has gone missing. The way around the wall is twice pi times r.
  - answer: 2 * pi * rho * p * V / sigma
    say: There's a pi too many. The volume has one in it already.
```

---

The mass is the density times the area times the thickness:

$$m = \rho\,(2\pi r L)\,\frac{p\,r}{\sigma} = 2\,\frac{\rho}{\sigma}\,p\,(\pi r^2 L) = 2\,\frac{\rho}{\sigma}\,pV$$

In the middle step I've collected the $r$ from the area and the $r$ from the thickness into $\pi r^2 L$, and that's the volume $V$ of the cylinder.
:::

Look at what happened to the radius. It dropped out. All that's left of the tank's shape is its volume, so a short, wide tank and a tall, narrow one that hold the same amount at the same pressure have walls of the same mass. I wouldn't have guessed that. The reason is that two effects pull against each other and cancel exactly. A wider tank needs less wall area to enclose the same volume, but its wall has to be thicker, in the same proportion. The figure shows it for a factor of two in diameter.

::figure[Two tanks of equal volume at the same pressure. Doubling the diameter halves the wall area for the same volume and doubles the thickness the pressure demands, so the amount of metal comes out the same.]{src="figures/pressure-vessels-same-volume.svg" alt="Two cylindrical tanks of the same volume at the same pressure, cut lengthwise. The wide one is twice the diameter and a quarter of the length, so its wall has half the area but must be twice as thick. The narrow one has twice the wall area at half the thickness. The two walls contain the same amount of metal."}

Does a sphere do any better? Its wall is half as thick, $t = pr/2\sigma$, and its area is $4\pi r^2$, so

$$m_{\text{sphere}} = \rho \cdot 4\pi r^2 \cdot \frac{p\,r}{2\sigma} = 2\pi r^3\,\frac{\rho}{\sigma}\,p$$

To get the volume in, remember that a sphere's volume is $V = \tfrac43\pi r^3$. Then $2\pi r^3$ is $\tfrac32 \times \tfrac43\pi r^3 = \tfrac32 V$, and

$$m_{\text{sphere}} = \frac{3}{2}\,\frac{\rho}{\sigma}\,pV$$

So it's the same law with $\tfrac32$ in place of 2. A sphere saves a quarter of the metal, which is less than you might have hoped from a wall half as thick. That's because, at the same radius, a sphere has more wall for the volume it holds: its area $4\pi r^2$ is $3V/r$, where a cylinder's is $2\pi r L = 2V/r$.

:::key[Tank mass]
$$m_{\text{tank}} \approx k\,\frac{\rho}{\sigma_{\text{allow}}}\;pV$$

Here $k$ is 2 for a cylinder and $\tfrac32$ for a sphere. Tank mass is proportional to the product of pressure and volume, and inversely proportional to the material's specific strength $\sigma_{\text{allow}}/\rho$, the working stress it can take per unit of density.
:::

```problem
id: tank-mass-expr
type: expression
level: 2
vars: {p: [1e5, 3e6], V: [1, 400], rho: [2500, 8000], sigma: [1.5e8, 9e8]}
prompt: |
  A cylindrical tank of volume $V$ is sized so that the hoop stress at pressure $p$ equals the working stress $\sigma$. Its material has density $\rho$. Write the mass of the cylindrical wall, leaving out the end caps, in terms of these.
lhs: m
symbols: {rho: \rho, sigma: \sigma}
answer: 2 * p * V * rho / sigma
catch:
  - {answer: 1.5 * p * V * rho / sigma, say: "That's a sphere. This one is a cylinder."}
answerTex: \frac{2\,p\,V\,\rho}{\sigma}
solution: |
  The wall has to be $t = pr/\sigma$ thick, and its area is $2\pi r L$. Multiply the density by the area and the thickness, and collect $\pi r^2 L$ into the volume:

  $$m = \rho\,(2\pi r L)\,\frac{p r}{\sigma} = \frac{2\rho p}{\sigma}\,(\pi r^2 L) = \frac{2\,p\,V\,\rho}{\sigma}$$

  The radius cancels, so the mass depends only on $pV$ and the material.
```

```problem
id: sphere-tank-mass
level: 2
cases:
  - {mat: "aluminum–lithium 2195", rho: 2700, sy: 550, su: 590}
  - {mat: "titanium Ti-6Al-4V", rho: 4430, sy: 880, su: 950}
  - {mat: "cold-rolled 301 stainless", rho: 7900, sy: 965, su: 1275}
params:
  V: {range: [5, 100], step: 5}
  p: {range: [2, 30], step: 1}
derived:
  sw: min(sy / 1.25, su / 1.4)
  r: cbrt(3 * V / (4 * pi))
  t: p * 1e5 * r / (2 * sw * 1e6)
  m: 4 * pi * r^2 * t * rho
prompt: |
  A spherical tank of {{mat}} (density ${{rho}}\,\text{kg/m}^3$, $\sigma_y = {{sy}}\,\text{MPa}$, $\sigma_u = {{su}}\,\text{MPa}$) holds ${{V}}\,\text{m}^3$ at ${{p}}\,\text{bar}$ gauge. Size the wall with factors of safety of 1.25 on yield and 1.4 on ultimate. What is the mass of the wall?
answer: m
unit: kg
hints:
  - Get the radius from $V = \tfrac43\pi r^3$, then the thickness from $t = pr/(2\sigma_{\text{allow}})$, then the mass as area × thickness × density.
  - Check it with the shortcut $m = \tfrac32\,pV\rho/\sigma_{\text{allow}}$.
solution: |
  Start with the working stress, the lower of the two limits: $\sigma_{\text{allow}} = \min({{sy}}/1.25,\ {{su}}/1.4) = {{sw:4}}\,\text{MPa}$.

  The radius comes from the volume, $V = \tfrac43\pi r^3$, so $r = (3V/4\pi)^{1/3} = {{r:5}}\,\text{m}$.

  A sphere's wall carries $pr/2t$, so the thickness is $t = \dfrac{p\,r}{2\sigma_{\text{allow}}} \approx {{t:4}}\,\text{m}$.

  The mass is the sphere's area times the thickness times the density:

  $$m = 4\pi r^2\,t\,\rho \approx {{m:3}}\,\text{kg}$$

  The shortcut gives the same thing: $\tfrac32\,pV\rho/\sigma_{\text{allow}} \approx {{m:3}}\,\text{kg}$.
```

```problem
id: thinnest-wall-they-make
level: 2
params:
  mp: {choice: [80, 100, 150, 200, 250, 300, 400, 500, 600]}
  p: {range: [20, 28], step: 1}
  tm: {choice: [0.6, 0.7, 0.8]}
derived:
  V: 1.1 * mp / 1005
  r: cbrt(3 * V / (4 * pi))
  sw: 950 / 1.4
  t: p * 1e5 * r / (2 * sw * 1e6) * 1000
  tu: max(t, tm)
  m: 4 * pi * r^2 * tu / 1000 * 4430
  area: 4 * pi * r^2
  short: 1.5 * p * 1e5 * V * 4430 / (sw * 1e6)
require: abs(t / tm - 1) > 0.08
prompt: |
  This one is half done, and you finish it.

  A satellite needs ${{mp}}\,\text{kg}$ of hydrazine ($1{,}005\,\text{kg/m}^3$) in a spherical titanium tank at ${{p}}\,\text{bar}$. The titanium has $\sigma_y = 880\,\text{MPa}$, $\sigma_u = 950\,\text{MPa}$ and a density of $4{,}430\,\text{kg/m}^3$. What will the tank's wall weigh?

  **First,** allow a tenth more volume than the liquid fills, for the gas that pushes it out:

  $$V = 1.1 \times \frac{ {{mp}} }{1{,}005} \approx {{V:4}}\,\text{m}^3, \qquad r = \left(\frac{3V}{4\pi}\right)^{1/3} \approx {{r:4}}\,\text{m}$$

  **Second,** the working stress is the lower of $880/1.25 = 704$ and $950/1.4 \approx 679\,\text{MPa}$.

  **Third,** find the wall. The shop that makes these can't form a half-sphere of this alloy thinner than ${{tm}}\,\text{mm}$.
answer: m
unit: kg
tolerance: 0.03
hints:
  - A sphere's wall carries $pr/2t$. What thickness does the pressure ask for?
  - Compare that with what the shop can make before you work out the mass.
solution: |
  A sphere's wall carries $pr/2t$, so the pressure asks for

  $$t = \frac{p\,r}{2\,\sigma_{\text{allow}}} = \frac{ {{p}} \times 10^5 \times {{r:4}} }{2 \times 679 \times 10^6}\,\text{m} \approx {{t:3}} \times 10^{-3}\,\text{m} = {{t:3}}\,\text{mm}$$

  The shop can't go below ${{tm}}\,\text{mm}$, so the wall will be the larger of the two, ${{tu:3}}\,\text{mm}$. The area is $4\pi r^2 \approx {{area:4}}\,\text{m}^2$, and

  $$m = {{area:4}} \times {{tu:3}} \times 10^{-3} \times 4{,}430 \approx {{m:3}}\,\text{kg}$$

  The shortcut $\tfrac32\,pV\rho/\sigma$ gives ${{short:3}}\,\text{kg}$. It assumes the pressure decides the wall, and for a small tank at a low pressure it often doesn't. The smallest wall somebody can make does.
```

## What the metal is worth

Look first at the $pV$ in that formula. A pressure times a volume has the dimensions of an energy (pascals times cubic meters are joules), and if the tank holds a gas, it sets the scale of the energy stored there. So you can read the formula as a price: so many kilograms of tank for every joule of $pV$ contained.

The property of the material that sets the price is $\sigma_{\text{allow}}/\rho$. It's called the [[specific-strength|specific strength]], and its units are joules per kilogram, as they'd have to be. Strong isn't enough for a tank wall, and light isn't enough either. What counts is how much stress the material carries for each unit of its density. Here are the materials this course uses, with the working stress worked out as above, the lower of $\sigma_y/1.25$ and $\sigma_u/1.4$ (these are typical values only):

| Material | Working stress (MPa) | $\sigma_{\text{allow}}/\rho$ (kJ/kg) |
|---|:--:|:--:|
| Al–Li 2195 | 421 | 156 |
| Ti-6Al-4V | 679 | 153 |
| Stainless 304L, annealed | 168 | 21 |
| Stainless 301, cold-rolled | 772 | 98 |
| CFRP laminate | 429 | 268 |

Check one against the formula. For Al–Li, $421\times10^6\,\text{Pa}$ divided by $2{,}700\,\text{kg/m}^3$ is $156{,}000\,\text{J/kg}$, the 156 in the table.

Titanium is much stronger than the aluminum alloy and much heavier, and the two come out almost level. Annealed stainless does badly, because it yields so early. But the same kind of steel strengthened by cold rolling is back in the running, and how these metals behave at cryogenic temperatures shifts the comparison again, which the [materials lesson](lesson:materials) goes into.

The carbon-fiber laminate tops the table, and that's why bottles for high-pressure gas, such as helium at hundreds of bar, are so often built as a [[copv|COPV]], a composite overwrapped pressure vessel. It's a thin metal liner, there to keep the gas in, wound with carbon fiber that carries the load. The fibers themselves have ten times or more the specific strength of a structural metal.

The figure below does this whole sizing for you. Set a pressure, a radius, a volume and a material, and it gives the wall thickness and the wall's mass. Try changing the radius with everything else held: the thickness moves and the mass doesn't, just as $2\,pV\rho/\sigma$ says.

::widget{name="tank-sizing"}

```problem
id: price-of-helium
level: 3
params:
  T: {range: [285, 300], step: 5}
  mg: {range: [20, 90], step: 5}
derived:
  sw: 679e6
  k: 1.5 * 4430 * 2077 * T / sw
  mb: k * mg
  kc: 1.5 * 4430 * 2077 * 90 / sw
  mbc: kc * mg
  save: mb - mbc
  spec: sw / 4430 / 1000
prompt: |
  A stage pushes the propellant out of its tanks with helium, and carries the helium in spherical bottles at a few hundred bar. Before anybody designs a bottle, you'd like to know what a kilogram of helium costs in bottle.
steps:
  - ask: |
      Treat the helium as an ideal gas at a temperature $T$, with its own gas constant $R$. The bottle's metal has density $\rho$ and is worked at a stress $\sigma$. Find the mass of the bottle for each kilogram of gas in it. (At this pressure you needn't worry about the difference between gauge and absolute.)
    lhs: \frac{m_{\text{bottle}} }{m_{\text{gas}} }
    answer: 1.5 * rho * R * T / sigma
    vars: [rho, sigma, R, T, p]
    symbols: {rho: \rho, sigma: \sigma}
    catch:
      - {answer: 2 * rho * R * T / sigma, say: "That's the factor for a cylinder. These bottles are spheres."}
      - {answer: 1.5 * rho / (sigma * R * T), say: "A warmer gas takes up more room, so it should need more bottle. This says less."}
      - {answer: 1.5 * rho * p / sigma, say: "That's the bottle for each cubic meter. How many kilograms are in a cubic meter?"}
    hints:
      - The bottle's mass goes as $pV$, and the ideal gas law has something to say about $pV$.
      - For a gas with its own gas constant, $pV = m_{\text{gas}} R T$. ([Gases](lesson:thermo-gases) has it.)
    solution: |
      The bottle is a sphere, so its mass is $\tfrac32\,pV\rho/\sigma$. And the ideal gas law gives that same product, $pV = m_{\text{gas}} R T$. Put one into the other:

      $$\frac{m_{\text{bottle}} }{m_{\text{gas}} } = \frac32\,\frac{\rho\,R\,T}{\sigma}$$

      The pressure has gone. Squeeze the gas into half the volume and the bottle needs a wall for twice the pressure, and it weighs the same.
  - ask: |
      The stage needs ${{mg}}\,\text{kg}$ of helium ($R = 2{,}077\,\text{J/(kg·K)}$), stored at ${{T}}\,\text{K}$. The bottles are titanium, $\rho = 4{,}430\,\text{kg/m}^3$, worked at $679\,\text{MPa}$. What do they weigh?
    answer: mb
    unit: kg
    solution: |
      Each kilogram of helium needs

      $$\frac32 \times \frac{4{,}430 \times 2{,}077 \times {{T}} }{679 \times 10^6} \approx {{k:4}}\,\text{kg}$$

      of bottle, so ${{mg}}\,\text{kg}$ of it needs ${{mg}} \times {{k:4}} \approx {{mb:3}}\,\text{kg}$. That's a good deal more than the helium itself, and it's why these bottles are usually wound with carbon fiber.
  - ask: |
      Somebody suggests putting the bottles inside the liquid-oxygen tank, where the helium would sit at $90\,\text{K}$. How many kilograms of bottle would that save? Leave the working stress as it is.
    answer: save
    unit: kg
    tolerance: 0.03
    hints:
      - Look at what your formula does with $T$.
    solution: |
      The formula is proportional to $T$, so the bottles shrink to $90/{{T}}$ of what they were:

      $${{mb:4}} \times \frac{90}{ {{T}} } \approx {{mbc:4}}\,\text{kg}, \qquad \text{which saves } {{mb:4}} - {{mbc:4}} \approx {{save:3}}\,\text{kg}$$

      Metals get stronger in the cold, so the real saving is a little larger still. The Saturn V's first stage and the Falcon 9 both keep helium bottles in the oxygen tank for this reason. It has a price: titanium can catch fire in liquid oxygen if it's struck, so the bottles in there have to be made of something else, and a leak in one of them is a leak into your oxygen tank.
```

## Why pump-fed tanks are light

Now let's put propellant in the tank, and ask the question that matters to a rocket: how heavy is the tank compared with what it carries?

A typical pair of liquid propellants has an average density (its [[bulk-density|bulk density]], $\rho_\text{bulk}$) of about $1{,}000\,\text{kg/m}^3$, so a tank of volume $V$ holds a mass $m_p = \rho_\text{bulk}V$ of propellant. Divide the tank mass $k\,pV\rho/\sigma$ by that, and the volume cancels:

$$\frac{m_{\text{tank}}}{m_p} = \frac{k\,pV\rho/\sigma}{\rho_\text{bulk}V} = \frac{k\,p\,\rho}{\sigma\,\rho_\text{bulk}}$$

So the tank is a fixed fraction of its propellant, whatever its size, and the only thing in that fraction a designer is free to choose, once the metal is picked, is the pressure. Put in a cylinder of Al–Li ($k = 2$, $\rho = 2{,}700\,\text{kg/m}^3$, $\sigma = 421\,\text{MPa}$) at $3.5\,\text{bar}$: that's $2 \times 3.5\times10^5 \times 2{,}700/(421\times10^6 \times 1{,}000) = 0.0045$. And since the fraction is proportional to the pressure, the others follow from it:

| Tank pressure | Wall mass over propellant mass |
|:--:|:--:|
| 3.5 bar | 0.45% |
| 25 bar | 3% |
| 300 bar | more than a third |

At a few bar the wall is a rounding error. At 300 bar no stage could afford it.

Which pressure you get depends on how the propellant is pushed into the engine, and this is the structural reason behind a choice that the [engine-cycles](lesson:engine-cycles) and [feed-system](lesson:turbopumps-feed) lessons come at from the engine's side. A pressure-fed engine has no pump. The only thing driving propellant into the combustion chamber is the pressure in the tank, so the tank has to sit above the chamber pressure plus everything lost in the feed lines on the way, and that typically means tens of bar. A pump-fed engine has a turbopump between the tank and the chamber to raise the pressure. Then the tank needs only a few bar, enough to keep the pump from cavitating and to stiffen the structure.

Tank mass goes as $p$, so the pump-fed tanks are several times lighter, and on any large stage that saving more than pays for the pumps. Pressure feeding keeps its place where simplicity matters more than mass, in small stages and spacecraft thrusters. (And I've been kind to the pressure-fed system. It also has to carry the gas that keeps the tanks pressurized, and the COPV bottle that gas is stored in.)

:::example[The wall of a Falcon 9 first stage]
The first stage carries about $411\,\text{t}$ of propellant, at an average density of roughly $1{,}020\,\text{kg/m}^3$ (that's kerosene at about 810 and liquid oxygen at about 1,140, mixed about 1 to 2.4 by mass; chilling them below their usual temperatures, as Falcon 9 does, raises it by about 7%). Estimate the mass of its cylindrical wall, taking $r = 1.83\,\text{m}$, $t = 4.7\,\text{mm}$ and $\rho = 2{,}700\,\text{kg/m}^3$.

---

We need the area of the wall, and we aren't told the length of the tank. But we know how much it holds: the propellant volume is $V = 411{,}000/1{,}020 \approx 400\,\text{m}^3$. For a cylinder $V = \pi r^2 L$, so the wall area $2\pi r L$ is the same thing as $2V/r$, and the length never has to be found:

$$2\pi r L = \frac{2V}{r} = \frac{2 \times 400}{1.83} \approx 437\,\text{m}^2$$

Area times thickness times density gives the mass, $437 \times 0.0047 \times 2{,}700 \approx 5{,}500\,\text{kg}$, or $5.5\,\text{t}$.

The stage's dry mass is $25.6\,\text{t}$, so that's a fifth of it in the cylindrical wall alone, before the domes, the stiffeners and everything else. If the wall were only the 1.5 mm that the pressure asks for, it would weigh $1.8\,\text{t}$. Where the other 3.7 metric tons go is the subject of the buckling lesson.
:::

```problem
id: pressure-fed-penalty
type: self
level: 2
prompts:
  - |
    Two vehicles carry the same volume of the same propellants in tanks of the same aluminum alloy. One is pump-fed, with a tank pressure of about 3 bar, and the other is pressure-fed at about 20 bar. Roughly how do the masses of the tank walls compare, and why? Name one reason the pressure-fed design might still be chosen.
  - |
    Explain, in a few sentences, why a pressure-fed rocket stage carries heavier tanks than a pump-fed one of the same size.
rubric:
  - Tank wall mass is proportional to $pV$ for a given material, so a tank at about 20 bar is about 20/3, roughly 7, times heavier than one at about 3 bar
  - A pressure-fed engine needs tank pressure above its chamber pressure plus feed losses, while pump-fed tanks only need enough for the pump inlet
  - (Bonus) Pressure-fed engines avoid turbopumps (simpler, fewer parts, easy restart), and pressurant gas storage adds further mass
solution: |
  For a fixed volume, material and shape, the wall mass is $m \approx k\,pV\rho/\sigma$, so it goes up in proportion to the tank pressure, and a pressure-fed tank at about 20 bar is $20/3 \approx 7$ times heavier than a pump-fed one at about 3 bar. The pressure has to be that high because the pressure-fed engine has no pump to raise it, so the tank itself has to supply the pressure at the injector inlet.

  A pressure-fed design can still be the better choice at small scale, where the tanks are a small part of the vehicle and a turbopump would be a large, complicated and costly thing to add. Spacecraft engines and some small stages are pressure-fed for this reason.
```

```problem
id: pumps-or-pressure
level: 3
params:
  mp: {choice: [1, 1.5, 2, 3, 4, 5, 6, 8]}
  pc: {range: [8, 14], step: 1}
  dl: {choice: [3, 4, 5]}
  mu: {range: [60, 180], step: 10}
derived:
  pf: pc + dl
  dp: pf - 3
  wall: 2 * 1e5 * 2700 / 421e6
  per: wall + 1.1
  a: per * pf * mp
  b: per * 3 * mp + mu
  gain: a - b
  wa: wall * pf * mp
  wb: wall * 3 * mp
  ha: 1.1 * pf * mp
  hb: 1.1 * 3 * mp
  even: mu / (per * dp)
require: abs(gain) > 0.25 * mu
prompt: |
  You're laying out a small upper stage that will carry ${{mp}}\,\text{t}$ of propellant, with an average density of $1{,}000\,\text{kg/m}^3$. Its engine runs at a chamber pressure of ${{pc}}\,\text{bar}$, and the lines, valves and injector between tank and chamber lose another ${{dl}}\,\text{bar}$.

  One proposal has no pumps. The other has pumps that weigh ${{mu}}\,\text{kg}$, with everything that drives them, and needs only $3\,\text{bar}$ in the tanks. Either way the tanks are cylinders of aluminum–lithium ($2{,}700\,\text{kg/m}^3$, worked at $421\,\text{MPa}$), and the helium that keeps them at pressure, with its bottle, weighs $1.1\,\text{kg}$ for each bar in each cubic meter of tank.

  How much lighter does the stage get if you choose the pumps? Answer in kilograms, negative if the pumps make it heavier. (Count the tank walls, the helium and the pumps. Take the tanks as just big enough for the propellant, and treat all pressures as gauge.)
answer: gain
unit: kg
tolerance: 0.04
hints:
  - Without pumps, what pushes the propellant into the chamber? So what pressure does that tank need?
  - Both the wall and the helium go as pressure times volume, so work out what one bar in one cubic meter costs.
solution: |
  Without pumps the tank itself has to push the propellant into the chamber, so it must sit at ${{pc}} + {{dl}} = {{pf}}\,\text{bar}$, against $3\,\text{bar}$ with pumps. Everything else follows from pressure times volume, so find out what one bar in one cubic meter costs. The wall takes

  $$2\,\frac{\rho}{\sigma}\,pV = \frac{2 \times 2{,}700 \times 10^5}{421 \times 10^6} \approx {{wall:4}}\,\text{kg}$$

  and the helium $1.1\,\text{kg}$. The propellant fills ${{mp}}\,\text{m}^3$. So

  | | Tank walls (kg) | Helium and bottle (kg) | Pumps (kg) | Total (kg) |
  |:--|:--:|:--:|:--:|:--:|
  | No pumps | {{wa:3}} | {{ha:3}} | 0 | {{a:4}} |
  | Pumps | {{wb:3}} | {{hb:3}} | {{mu}} | {{b:4}} |

  and the pumps change the stage by ${{a:4}} - {{b:4}} \approx {{gain:3}}\,\text{kg}$, in their favor if that's positive.

  The pumps weigh what they weigh, and what they save grows with the tanks. They break even here at about ${{even:2}}\,\text{t}$ of propellant. Close to that I'd leave them out, because a stage without pumps has much less in it that can go wrong.
```

```problem
id: pressure-fed-dv-loss
level: 3
params:
  mp: {range: [10, 40], step: 5}
  mo: {range: [1, 4], step: 0.5}
  p2: {range: [15, 35], step: 5}
  ve: {range: [2800, 3300], step: 100}
derived:
  mt1: 2 * 3e5 * mp * 2700 / 421e6 / 1000
  mt1k: mt1 * 1000
  mt2: 2 * p2 * 1e5 * mp * 2700 / 421e6 / 1000
  dv1: ve * ln((mp + mt1 + mo) / (mt1 + mo))
  dv2: ve * ln((mp + mt2 + mo) / (mt2 + mo))
  loss: dv1 - dv2
require: mo >= 0.1 * mp
prompt: |
  A stage has ${{mp}}\,\text{t}$ of propellant of density $1{,}000\,\text{kg/m}^3$, and ${{mo}}\,\text{t}$ of everything else (engine, payload, and structure other than the tank wall). Its tanks are cylindrical Al–Li (density $2{,}700\,\text{kg/m}^3$, working stress $421\,\text{MPa}$), and $v_e = {{ve}}\,\text{m/s}$. Compare a pump-fed version with tanks at $3\,\text{bar}$ and a pressure-fed one at ${{p2}}\,\text{bar}$, counting only the difference in tank-wall mass. By how much is the pressure-fed version's $\Delta v$ lower?
answer: loss
unit: m/s
hints:
  - The propellant volume is $V = m_p/\rho_\text{bulk}$, which is ${{mp}}\,\text{m}^3$ here. The tank wall mass is $2\,pV\rho/\sigma$ in each case.
  - Use the [[rocket-equation|rocket equation]], $\Delta v = v_e\ln(m_0/m_f)$, on each version, with $m_0 = m_p + m_{\text{tank}} + m_o$ and $m_f = m_{\text{tank}} + m_o$.
solution: |
  At $1{,}000\,\text{kg/m}^3$ the propellant fills $V = {{mp}}\,\text{m}^3$. The wall mass is $2\,pV\rho/\sigma$, so for the two pressures

  $$m_{t,3} = \frac{2 \times 3\times10^5 \times {{mp}} \times 2{,}700}{421\times10^6}\,\text{kg} \approx {{mt1k:4}}\,\text{kg} = {{mt1:4}}\,\text{t}\qquad m_{t,{{p2}} } \approx {{mt2:4}}\,\text{t}$$

  Now the [[rocket-equation|rocket equation]], $\Delta v = v_e\ln(m_0/m_f)$. Each version starts at $m_0 = m_p + m_t + m_o$ and burns down to $m_f = m_t + m_o$, so $\Delta v = v_e\ln\dfrac{m_p + m_t + m_o}{m_t + m_o}$. That gives ${{dv1:int}}\,\text{m/s}$ for the pump-fed version and ${{dv2:int}}\,\text{m/s}$ for the pressure-fed one, and the difference is

  $$\Delta v_{\text{lost}} \approx {{loss:int}}\,\text{m/s}$$

  The walls alone already cost a noticeable share of the stage's performance. The pressurant gas, its bottles and the thicker walls that the real loads call for make the penalty bigger.
```

:::recap
- Cutting a cylinder gives a hoop stress $\sigma = pr/t$ and an axial stress $pr/2t$, half as large. A sphere has $pr/2t$ in every direction. All of it assumes a thin wall ($r/t$ above about 10).
- The wall thickness is $t = pr/\sigma_{\text{allow}}$, with $\sigma_{\text{allow}}$ the lower of yield/1.25 and ultimate/1.4 at the maximum expected operating pressure. The burst pressure is $\sigma_u t/r$.
- Tank mass is $\approx 2\,pV\rho/\sigma$ for a cylinder and $1.5\,pV\rho/\sigma$ for a sphere. It depends on pressure × volume and on specific strength, not on the radius or proportions of the tank.
- A pump-fed vehicle runs its tanks at a few bar and a pressure-fed one at tens of bar, so the pressure-fed tanks are several times heavier.
- Pressure alone accounts for about a third of the wall of a Falcon 9 tank. Compression and buckling decide the rest.
:::
