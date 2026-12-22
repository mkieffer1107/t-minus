---
id: fatigue-fracture
title: Fatigue, Fracture and Reuse
summary: How a part breaks at a stress it has already survived, through repeated loading and the slow growth of cracks, and what it takes to fly the same booster many times.
tier: deep
minutes: 38
prereqs:
  - materials
objectives:
  - Read an S–N curve and estimate fatigue life
  - Use stress concentration factors
  - Apply fracture toughness to find a critical crack size
  - Explain leak-before-break and inspection-driven reuse
terms:
  - fatigue
  - s-n-curve
  - stress-concentration
  - fracture-toughness
  - critical-crack-size
  - leak-before-break
notes: "K = Y σ sqrt(π a). Comet airliner windows as the history aside. Reuse: Falcon 9 Block 5 design goals,
  engine thermal cycling. Problems: critical crack length, cycles to failure from a Basquin fit."
---

In 1954 two de Havilland Comets broke up in flight within three months of each other. The Comet was the first jet airliner in passenger service, and nobody could say why it was coming apart. So the investigators took a complete fuselage, sank it in a tank of water, and pumped it up and let it down again, over and over, the way a cabin is pressurized on every flight. After some 1,800 of these cycles, on top of about 1,200 real flights it had already made, it burst. The tear started at the corner of a window, and the stress in the skin when it let go was well below the strength of the metal.

That ought to bother you. Buckling aside, everything we've done with structures so far says a part is safe if the stress in it stays below the [[yield-strength|yield strength]], with a factor of safety on top. The Comet's skin passed that test on every flight, and then it failed at a load it had carried thousands of times before.

A booster that flies twenty times gets pressurized, heated and shaken twenty times over, so it's in the Comet's position. We need to know how a load that does no harm once can break a part when it's repeated, and then how anybody decides that a used booster is safe to fly again.

## Cycles: fatigue and the S–N curve

The damage that repeated loading does is called [[fatigue]], and what's going on is a crack. Somewhere in the part, at the spot where the stress is highest, there's a microscopic flaw. Each time the load comes on, the flaw opens a little and its tip tears forward by a tiny amount, and this happens even when the stress in the part as a whole is far below yield. One cycle does almost nothing, but the crack doesn't heal in between, so the advances add up, and after enough of them the crack has gone right through the part.

How many cycles is enough has to be measured, and the test is about as simple as a test gets. Take a specimen of the metal and load it back and forth, with a stress that swings between $+\sigma_a$ and $-\sigma_a$, until it breaks. ($\sigma_a$ is called the stress amplitude.) Count the cycles, $N$, and do it again with fresh specimens at other amplitudes. Plot the points with both axes logarithmic and you have the [[s-n-curve]], stress against number of cycles.

For many metals the middle stretch of that plot is a straight line sloping downward. A straight line on logarithmic axes is a power law. If the line is $\log N = -m\log\sigma_a + \text{const}$, then moving the $\sigma_a$ term to the left and undoing the logarithm gives $N\sigma_a^{\,m} = \text{const}$. That's Basquin's relation. To use it we don't need the constant: write it for two amplitudes, $N_1\sigma_1^{\,m} = N_2\sigma_2^{\,m}$, and divide by $\sigma_2^{\,m}$.

$$N\,\sigma_a^{\,m} = \text{const}\qquad\text{i.e.}\qquad N_2 = N_1\left(\frac{\sigma_1}{\sigma_2}\right)^{m}$$

I should say what kind of equation this is. It isn't derived from any physics. It's a fit to the test points, and the exponent $m$ comes from the slope of the line. For metals $m$ usually comes out around 8 to 12. (You'll also see the relation written the other way around, $\sigma_a = \sigma_f'(2N)^b$, where $\sigma_f'$ is a constant of the metal and the exponent is $b = -1/m \approx -0.1$.)

An exponent of ten is a large one, and it's the thing to remember from this section. Try it. With $m = 10$, suppose we cut the stress by 20%. The ratio $\sigma_1/\sigma_2$ is $1/0.8 = 1.25$, and the life is multiplied by $1.25^{10} = 9.3$. A fifth off the stress, and the part lasts nine times as long.

Some steels have a knee in the curve, a stress called the endurance limit below which the part seems to last forever. Aluminum has no such limit. Its curve keeps sloping down, so aerospace designs don't count on one.

Fatigue comes in two kinds, with different causes on a rocket. High-cycle fatigue means $N$ above $10^4$ to $10^5$, and it comes from vibration: small stresses, well below yield, repeated an enormous number of times. Low-cycle fatigue is failure after a few hundred to a few thousand cycles, and it comes from big swings of temperature or pressure that push some of the metal past yield into plastic strain on every cycle. That's what happens to an engine's chamber and its turbine blades each time the engine starts and stops.

```problem
id: basquin-life
level: 2
params:
  s2: {range: [100, 190], step: 10}
  m: {choice: [8, 10, 12]}
derived:
  N: 1e5 * (250 / s2)^m
prompt: |
  A test shows that an aluminum part survives $10^5$ cycles at a stress amplitude of $250\,\text{MPa}$. In this region its S–N curve follows $N\sigma_a^{\,m} = \text{const}$ with $m = {{m}}$. How many cycles does it survive at ${{s2}}\,\text{MPa}$?
answer: N
unit: cycles
tolerance: 0.03
hints:
  - Use $N_2 = N_1(\sigma_1/\sigma_2)^m$, with the tested point as point 1.
solution: |
  We know one point on the curve, $10^5$ cycles at 250 MPa, and Basquin's relation carries us from it to any other stress:

  $$N_2 = 10^5\left(\frac{250}{ {{s2}} }\right)^{ {{m}} } = {{N:3}}\ \text{cycles}$$

  Lowering the stress amplitude from 250 to {{s2}} MPa raises the life by a factor of $(250/{{s2}})^{ {{m}} }$. That's what an exponent of {{m}} does: a small change in stress makes a large change in life.
```

## Holes and corners

So far I've talked as if a part had one stress in it. It doesn't. The stress piles up around holes, corners and any sudden change of shape. The number that says how much is the [[stress-concentration]] factor $K_t$, the peak local stress divided by the nominal stress you'd calculate if the feature weren't there:

$$\sigma_{\max} = K_t\,\sigma_{\text{nom}}$$

The standard case is a round hole in a wide plate that's being pulled. There $K_t = 3$ (exactly 3, for an infinite plate), and the figure shows why there's any concentration at all.

::figure[Load flowing through a plate with a hole. The lines that would have run straight through the hole have to bend around it, and they crowd together at its sides, where the stress reaches about three times what it is far away. Schematic, not to scale.]{src="figures/fatigue-fracture-hole.svg" alt="A plate with a round hole, pulled from top and bottom by a uniform stress. Lines tracing how the load flows through the plate run straight far from the hole but crowd together as they pass around its sides, where the stress rises to about three times the nominal value."}

Think of the load as flowing through the plate along lines. The lines that would have gone through the hole can't, so they swing around it and squeeze in next to the lines already passing on either side. More load through the same area of metal is more stress. I can't get the exact factor of 3 out of this picture. It comes from the theory of elasticity, which this course doesn't develop. But the picture does tell you where the peak is, at the two sides of the hole, across the direction of the pull. And it makes it plausible that a sharp corner is worse than a round hole, because the load has to turn more abruptly to get around it.

Now put this together with the S–N curve. Fatigue starts at the most highly stressed spot, so the stress that sets the life is the local one, $K_t\,\sigma_{\text{nom}}$, and life goes as $\sigma^{-m}$. A round hole with $K_t = 3$ and $m = 10$ divides the life by $3^{10} \approx 59{,}000$. The Comet's windows were nearly square, with tightly rounded corners, and those corners raised the local stress to more than twice the nominal stress in the skin, so the cabin's fatigue life was used up in a few thousand flights. Airliner windows have had generous round corners ever since, welds are ground smooth, and the cutouts in a rocket's skin are rounded and its fillets smooth.

```problem
id: kt-life
level: 2
params:
  kt: {choice: [1.5, 2, 2.5, 3]}
  m: {choice: [8, 10]}
derived:
  fac: kt^m
prompt: |
  A smooth plate and an identical plate with a hole that concentrates stress carry the same nominal stress amplitude. The hole gives $K_t = {{kt}}$. With an S–N exponent $m = {{m}}$, by what factor is the fatigue life of the plate with the hole shorter?
answer: fac
unit: ×
tolerance: 0.03
hints:
  - The local stress is $K_t$ times the nominal stress, and life scales as $\sigma^{-m}$.
solution: |
  At the edge of the hole the stress is higher by the factor $K_t = {{kt}}$, and that's where the fatigue crack starts. Life goes as $\sigma^{-m}$, so it falls by

  $$K_t^{\,m} = {{kt}}^{ {{m}} } = {{fac}}$$

  The plate with the hole lasts about $1/{{fac:3}}$ as long as the plain plate.
```

## Why a long crack is dangerous

Fatigue tells us a crack grows. It doesn't tell us when the part finally breaks. And we can't design for no cracks, because real parts have defects in them from the day they're made: weld flaws, scratches, machining marks. So the useful question is how big a crack the structure can put up with.

The subject that answers it is fracture mechanics, and its central quantity is the stress intensity factor, which measures how hard the stress field is concentrated at the tip of a crack. Before I write it down, let's work out what has to be in it, with an energy argument.

A crack can't carry load across its faces, since the two faces aren't joined. So the material just above and just below the crack isn't being pulled on anymore. It has relaxed, over a region about as big as the crack itself, as the next figure shows, and the load it used to carry has been pushed out to the tips.

::figure[A crack of length 2a in a plate under tension. The material beside the crack carries almost no load, over a region about the size of the crack, and the load it would have carried is pushed out to the two tips.]{src="figures/fatigue-fracture-crack.svg" alt="A plate under a uniform tensile stress sigma with a crack of length 2a across its middle. Above and below the crack the material is unloaded, in a region roughly as large as the crack itself; the load that this region no longer carries is diverted around the crack and concentrates at its two tips."}

Stretched material stores energy, like a spring. The energy in each unit of volume is half the stress times the strain, and in the elastic range the strain is $\sigma/E$ ([Young's modulus $E$](lesson:stress-strain) is the stiffness), so that's $\sigma^2/2E$. When the region beside the crack relaxes, it gives that energy up. For a crack of half-length $a$ the relaxed region has an area of order $a^2$ on the face of the plate, so for each unit of plate thickness the energy released is of order

$$\frac{\sigma^2}{E}\,a^2$$

where I've dropped the factors of 2 and the like, because all we're after is how things scale.

Now let the crack grow by a little, $da$. The relaxed region grows with it. The change in $a^2$ is $2a\,da$, so about $\sigma^2 a\,da/E$ more energy comes out. Notice the $a$ in that. A long crack releases more energy per millimeter of growth than a short one does.

Growing isn't free, though. To make new crack surface the material has to be torn apart, and that costs a fixed amount of energy for each unit of area, a number that belongs to the material. So for a growth $da$ the cost is a constant times $da$, the same whether the crack is short or long.

Compare the two. For a short crack the energy released by growing is less than the cost, and the crack stays put. Past the length where they're equal, every bit of growth releases more energy than it uses, and nothing stops the crack. It runs. The condition for that is that $\sigma^2 a/E$ reaches a value set by the material, and for a given material that means a critical value of $\sigma\sqrt{a}$. The stress and the square root of the crack length come in together, as one quantity.

The exact calculation for a crack of length $2a$ in a wide plate is due to A. A. Griffith. It gives the energy released per unit of crack growth as $\pi\sigma^2 a/E$, the same as our estimate except for the factor $\pi$, which a rough argument can't supply. Multiply that by $E$ and take the square root and you get $\sigma\sqrt{\pi a}$, and this is what the stress intensity factor is built on:

$$K = Y\,\sigma\sqrt{\pi a}$$

Here $\sigma$ is the stress far from the crack, as if the crack weren't there. $Y$ is a geometry factor of about 1, which covers shapes other than Griffith's. For a crack that starts at an edge it's 1.12, and then $a$ is the crack's full depth from the edge. The units are odd-looking, $\text{MPa}\sqrt{\text{m}}$, a stress times the square root of a length.

## Cracks: fracture toughness and the critical size

Each material has a limit on $K = Y\sigma\sqrt{\pi a}$, its [[fracture-toughness]] $K_{Ic}$, the stress intensity at which a crack runs unstably. Toughness varies a good deal with heat treatment, thickness and temperature, so take these as orders of magnitude and no better:

| Material | $K_{Ic}$, $\text{MPa}\sqrt{\text{m}}$ |
|:--|:--:|
| Aluminum–lithium | about 30 |
| Titanium Ti-6Al-4V | about 60 |
| Ductile 300-series stainless steel | 100 or more |

The stainless stays tough even at cryogenic temperatures.

The crack runs when $K = K_{Ic}$, so set $Y\sigma\sqrt{\pi a} = K_{Ic}$ and solve for $a$. Divide both sides by $Y\sigma$ to get $\sqrt{\pi a} = K_{Ic}/Y\sigma$, square it, and divide by $\pi$. The length that comes out is the [[critical-crack-size]]:

$$a_c = \frac{1}{\pi}\left(\frac{K_{Ic}}{Y\,\sigma}\right)^{2}$$

The critical length goes as the square of the toughness and the inverse square of the stress, which is just $\sigma\sqrt{a}$ being the quantity that matters, said the other way around. A crack shorter than $a_c$ is stable at that load. At $a_c$ it runs, at a good fraction of the speed of sound in the metal.

:::think
Suppose the working stress in a tank wall is raised by 50%, say by running at a higher pressure. By what factor does the crack length you can tolerate change?

---

$a_c$ goes as $\sigma^{-2}$, so it's multiplied by $1/1.5^2 = 0.44$. Half as much stress again, and the tolerable crack is less than half as long as it was. Cracks that the inspectors were entitled to ignore last week are now critical. That's the reason a vehicle's proof pressure and operating pressure get fixed early in a program and defended from then on.
:::

The slow growth of a crack that's still shorter than $a_c$ has its own empirical law, the Paris law, $da/dN = C\,(\Delta K)^n$: the crack's advance per cycle goes as a power of the swing in stress intensity during the cycle, with material constants $C$ and $n$, and $n$ near 3 for metals. This joins the two halves of the lesson: fatigue grows a crack, cycle by cycle, until it reaches $a_c$.

:::example[Crack in an aluminum–lithium tank wall]
A tank wall carries a hoop stress of $200\,\text{MPa}$. For an edge crack ($Y = 1.12$) in aluminum–lithium with $K_{Ic} = 30\,\text{MPa}\sqrt{\text{m}}$, how long can the crack get before it runs?

---

Put the numbers into $a_c = \frac{1}{\pi}(K_{Ic}/Y\sigma)^2$. With $K_{Ic}$ in $\text{MPa}\sqrt{\text{m}}$ and $\sigma$ in MPa, the megapascals cancel inside the bracket and the answer comes out in meters:

$$a_c = \frac{1}{\pi}\left(\frac{30}{1.12\times200}\right)^2 = \frac{1}{\pi}(0.134)^2 = 0.0057\,\text{m} = 5.7\,\text{mm}$$

Is that big or small? The wall of such a tank might be 4 to 5 mm thick, so a crack 6 mm deep can't even exist in it. It would have gone right through the wall first, and the tank would leak before it broke, which is an idea we'll come back to below. In a thicker part at the same stress, a fitting or the thickened strip along a weld, a crack of about 6 mm is a large defect, and one that an inspection will find. That's what reuse rests on. If the part is inspected often enough that no crack can grow to 5.7 mm between one inspection and the next, it never fails.
:::

```problem
id: critical-crack
level: 1
quick: true
cases:
  - {mat: aluminum–lithium, K: 30}
  - {mat: titanium Ti-6Al-4V, K: 60}
  - {mat: ductile stainless steel, K: 100}
params:
  s: {range: [100, 300], step: 20}
derived:
  ac: (K / (1.12 * s))^2 / pi * 1000
  acm: ac / 1000
prompt: |
  A part made of {{mat}} ($K_{Ic} = {{K}}\,\text{MPa}\sqrt{\text{m}}$) carries a stress of ${{s}}\,\text{MPa}$. Take $Y = 1.12$. What is the critical crack length, in mm?
answer: ac
unit: mm
hints:
  - $a_c = \dfrac{1}{\pi}\left(\dfrac{K_{Ic}}{Y\sigma}\right)^2$. The answer comes out in meters, so convert it.
solution: |
  The crack runs when $K = K_{Ic}$, which gives $a_c = \frac{1}{\pi}(K_{Ic}/Y\sigma)^2$. The bracket comes out in $\sqrt{\text{m}}$, so the result is in meters, and we multiply by 1,000 for millimeters:

  $$a_c = \frac{1}{\pi}\left(\frac{ {{K}} }{1.12\times{{s}}}\right)^2 = {{acm:3}}\ \text{m} = {{ac:3}}\ \text{mm}$$
```

```problem
id: crack-expression
type: expression
level: 2
vars: {K: [20, 120], Y: [0.8, 1.3], s: [50, 400]}
prompt: |
  Starting from $K = Y\sigma\sqrt{\pi a}$, write the critical crack size $a_c$ in terms of the fracture toughness `K`, the geometry factor `Y` and the stress `s`.
answer: (K / (Y * s))^2 / pi
answerTex: \frac{1}{\pi}\left(\frac{K}{Y\sigma}\right)^2
solution: |
  The crack is critical when the stress intensity equals the toughness, so set $K = K_{Ic}$ in $K = Y\sigma\sqrt{\pi a}$. Divide by $Y\sigma$, square both sides to get rid of the root, and divide by $\pi$:

  $$a_c = \frac{1}{\pi}\left(\frac{K_{Ic}}{Y\sigma}\right)^2$$
```

## Leak before break

A pressure vessel with a crack in its wall can end in two ways. The crack is growing in two directions, along the wall and through it. Suppose it gets through the wall while it's still shorter than $a_c$. Then gas escapes through it, the pressure drops, the stress in the wall drops with it, and the crack stops. The vessel leaks. Now suppose the crack reaches the critical length first. Then the wall tears open along it, and the vessel bursts.

Designers want the leak, and they can arrange to get it. The criterion is called [[leak-before-break]]: choose the material and the working stress so that the critical length of a crack that goes through the wall is several times the wall thickness $t$. A crack that has only just broken through is about twice as long as the wall is thick (a crack that starts at the surface tends to grow as a half-disk, twice as long as it is deep), so it's still well short of critical, and a leak detector finds it before anything dangerous has happened.

:::example[Leak or burst?]
An aluminum–lithium tank wall ($K_{Ic} = 30\,\text{MPa}\sqrt{\text{m}}$) of thickness $t = 4.7\,\text{mm}$ and radius $1.83\,\text{m}$ holds $3.5\,\text{bar}$. The [[hoop-stress|hoop stress]] in a thin-walled cylinder is $\sigma = pr/t$ ([derived here](lesson:pressure-vessels)), so with the pressure as $0.35\,\text{MPa}$ and the radius in millimeters to match the wall, it's $0.35\times1{,}830/4.7 = 136\,\text{MPa}$. What is the critical crack length (the full length $2a_c$)?

---

A crack through the wall has two tips and a length of $2a$. That's Griffith's own geometry, not an edge crack, so here $Y = 1$. First the half-length, $a_c = \dfrac{1}{\pi}\left(\dfrac{30}{136}\right)^2 = 0.0155\,\text{m} = 15.5\,\text{mm}$, so the full critical length is $2a_c = 31.0\,\text{mm}$. Divide by the wall, $31.0/4.7$, and that's $6.6\,t$. A crack that breaks through the wall has to open up to more than six wall thicknesses before it can run, so the leak gets noticed first.

This is a screening estimate and I wouldn't lean on its second digit. A real analysis corrects for the way a curved shell bulges outward around a crack, and uses a toughness measured at the actual thickness.
:::

```problem
id: lbb-ratio
level: 3
params:
  p: {range: [2, 5], step: 0.5}
  r: {range: [1.0, 2.0], step: 0.25}
  t: {range: [3, 6], step: 0.5}
derived:
  hs: (p / 10) * r * 1000 / t
  ac: (30 / hs)^2 / pi * 1000
  acm: ac / 1000
  ratio: 2 * ac / t
prompt: |
  A tank of radius ${{r}}\,\text{m}$ and wall ${{t}}\,\text{mm}$ holds ${{p}}\,\text{bar}$ (gauge). Its aluminum–lithium wall has $K_{Ic} = 30\,\text{MPa}\sqrt{\text{m}}$; take $Y = 1$ for a crack through the wall. What is the full critical crack length $2a_c$, as a multiple of the wall thickness?
answer: ratio
tolerance: 0.03
hints:
  - Find the hoop stress $\sigma = pr/t$ first, in MPa (with $p$ in MPa, and $r/t$ dimensionless).
  - Then find $a_c$, and then $2a_c/t$.
solution: |
  We need the stress in the wall before we can say anything about a crack in it. That's the hoop stress, with the pressure in MPa (1 bar is 0.1 MPa) and the radius in millimeters so that $r/t$ is a pure number:

  $$\sigma = \frac{p r}{t} = \frac{ ({{p}}/10)({{r}}\times1{,}000) }{ {{t}} } = {{hs:5}}\ \text{MPa}$$

  Now the critical half-length at that stress, with $Y = 1$, and then the full length $2a_c$ compared with the wall:

  $$a_c = \frac{1}{\pi}\left(\frac{30}{ {{hs:5}} }\right)^2 \approx {{acm:4}}\ \text{m} = {{ac:4}}\ \text{mm}$$

  $$\frac{2a_c}{t} = \frac{2\times{{ac:4}}}{ {{t}} } \approx {{ratio:3}}$$

  A ratio of a few or more favors leak-before-break. A ratio of 2 or less doesn't, because a crack that has only just broken through is already about $2t$ long.
```

## Flying again

Reuse, then, is a budget of fatigue cycles and of inspections. Start with the cycles. Every flight puts a reusable booster through a set of them: the tanks are pressurized, the cryogenic propellant gives the structure a thermal shock, the engines start and stop, the stage hits the ground at landing, and then it's handled and transported. A test gives the fatigue life of a part in cycles. To turn that into a number of flights you divide twice. First you divide by a scatter factor, commonly 4, because fatigue life varies widely between parts that are nominally identical, and the one on your vehicle may be from the short-lived end. Then you divide what's left by the number of cycles each flight uses up.

The second half of the budget is inspection, and it works with the critical crack size. Ultrasound, dye penetrant, X-ray and eddy-current testing can each find cracks above some detectable size. Assume the worst, that a crack just under that size is sitting in the part and was missed. The Paris law says how fast it grows. The inspection schedule is then set so that such a crack can't reach $a_c$ before the next inspection comes around, when it will have grown big enough to be caught.

According to SpaceX's public statements, the Falcon 9 Block 5 was designed for about ten flights with minimal refurbishment and many more with inspection and replacement of parts, and individual boosters have since flown more than thirty times. Engines are reused on the same principle. Their turbine blades and chamber liners are the parts that suffer low-cycle fatigue, so those are watched most closely.

```problem
id: flights-allowed
level: 2
params:
  Nf: {range: [2000, 40000], step: 2000}
  cyc: {range: [4, 20], step: 2}
  sf: {choice: [3, 4, 5]}
derived:
  allow: Nf / sf
  flights: allow / cyc
prompt: |
  A tank weld has a mean fatigue life of ${{Nf}}$ pressure cycles. Each flight puts ${{cyc}}$ cycles on it (fills, pressurizations and so on). With a scatter factor of ${{sf}}$, for how many flights is it cleared?
answer: flights
unit: flights
tolerance: 0.03
hints:
  - The allowable number of cycles is $N_f/SF$. Divide it by the cycles per flight.
solution: |
  The mean life isn't what we're allowed to use, because this particular weld may be a short-lived one. Dividing by the scatter factor gives the allowable cycles, and dividing those by the cycles each flight uses gives the flights:

  $$\frac{N_f}{SF} = \frac{ {{Nf}} }{ {{sf}} } = {{allow:4}}\ \text{cycles}$$

  $$\frac{ {{allow:4}} }{ {{cyc}} } = {{flights:3}}\ \text{flights}$$

  If that isn't a whole number, round it down: the weld isn't cleared for part of a flight.
```

```problem
id: fatigue-self
type: self
level: 2
prompts:
  - |
    Why was a square window a poor choice on the Comet, and what does the same lesson say about a hole or a sharp notch cut into the skin of a rocket tank? If that tank flies again and again, why does it need inspecting even when it shows no visible damage, and what does the inspection look for?
  - |
    A booster has flown ten times and shows no visible damage. Explain why it still needs inspection before an eleventh flight and what the inspection looks for, and why the holes and sharp corners of its tanks are where cracks are most likely to start.
rubric:
  - A stress concentration raises the local stress by a factor $K_t$ at corners and holes (about 3 for a round hole, more for a sharp corner)
  - Life scales as $\sigma^{-m}$ with $m$ around 10, so a modest concentration cuts fatigue life by orders of magnitude, and repeated pressurization grows cracks from the corners
  - Fatigue cracks grow invisibly each cycle; inspections look for cracks below the critical size $a_c$, and are timed so none can reach it before the next check
solution: |
  Holes and corners concentrate stress, a square corner most of all, and at the Comet's window corners the local stress was more than twice the nominal stress in the skin. Fatigue life depends on the stress raised to a power near ten, so that local stress cut the life from effectively unlimited to a few thousand pressurizations, and cracks grew from the corners until the skin tore. The same goes for any hole or notch in a pressurized tank: it should be rounded, reinforced with an extra layer of metal around it, and inspected.

  A fatigue crack grows a little on every cycle, and you can't see it by eye until it's long. So a tank that shows no visible damage after many flights can still have cracks in it. The inspection finds cracks above the detectable size, and if the interval is set so that a crack just below that size can't reach the critical size $a_c$ by the next inspection, the booster is safe to fly.
```

:::recap
- Repeated loads break parts below yield. Basquin's relation, $N\sigma_a^{\,m} = \text{const}$ with $m \approx 8$ to $12$, says that life is extremely sensitive to stress.
- A stress concentration $K_t$ multiplies the local stress and so divides the life by $K_t^{\,m}$, which is why corners are rounded.
- The stress intensity is $K = Y\sigma\sqrt{\pi a}$, and a crack runs when $K = K_{Ic}$, at $a_c = \frac{1}{\pi}(K_{Ic}/Y\sigma)^2$.
- Leak-before-break needs a critical through-crack several wall thicknesses long, so that a leak is seen before a burst.
- Reuse is a budget of cycles (with a scatter factor, commonly 4) and of inspections that catch cracks before they reach $a_c$.
:::
