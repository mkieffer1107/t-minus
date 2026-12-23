---
id: fatigue-fracture
title: Fatigue, Fracture and Reuse
summary: How a part breaks at a stress it has already survived, through repeated loading and the slow growth of cracks, and what it takes to fly the same booster many times.
tier: deep
minutes: 95
prereqs:
  - materials
  - first-order-odes
exercises:
  - pressure-vessels
  - first-order-odes
objectives:
  - Go from one fatigue test to the life at another stress, or to the stress that a required life allows
  - Decide how much stress concentration a part can stand
  - Find a critical crack size from fracture toughness, and work back from a broken part to the stress that broke it
  - Size a wall so that it leaks before it breaks, and decide whether a stronger alloy makes it lighter
  - Set an inspection interval for a part that flies again, and defend it
practice:
  - finish-the-fillet
  - broken-strut
  - what-the-proof-test-says
  - fatigue-self
  - stronger-alloy
  - when-to-look
  - one-more-flight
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

For many metals the middle stretch of that plot is a straight line sloping downward. A straight line on logarithmic axes is a power law. If the line is $\log N = -m\log\sigma_a + \text{const}$, then moving the $\sigma_a$ term to the left and undoing the logarithm gives

$$N\,\sigma_a^{\,m} = \text{const}$$

That's Basquin's relation. The constant is a nuisance, because nobody ever quotes it. What we usually have is one test: specimens of this metal lasted $N_1$ cycles at an amplitude $\sigma_1$.

:::think
From that one test, how many cycles $N_2$ would you expect at some other amplitude, $\sigma_2$?

```formula
lhs: N_2
answer: N1 * (s1 / s2)^m
vars: [N1, s1, s2, m]
symbols: {N1: N_1, s1: \sigma_1, s2: \sigma_2}
catch:
  - answer: N1 * (s2 / s1)^m
    say: Try it on a case. If the second stress is the smaller one, does your part last longer or shorter?
  - answer: N1 * s1 / s2
    say: That's what you'd get if the life went as one over the stress. It goes as a power of it.
```

---

The constant is the same at both amplitudes, so $N_1\sigma_1^{\,m} = N_2\sigma_2^{\,m}$. Divide both sides by $\sigma_2^{\,m}$ and it's gone:

$$N_2 = N_1\left(\frac{\sigma_1}{\sigma_2}\right)^{m}$$

If $\sigma_2$ is the smaller stress, the bracket is above 1 and the part lasts longer, as it should.
:::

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

```problem
id: finish-the-fillet
level: 2
params:
  fl: {range: [20, 50], step: 5}
  cyc: {range: [200, 1000], step: 100}
  m: {choice: [8, 10, 12]}
  s: {range: [90, 160], step: 5}
derived:
  Nd: 4 * fl * cyc
  sl: 250 * (1e5 / Nd)^(1 / m)
  kt: sl / s
require: [kt > 1.5, kt < 3]
prompt: |
  This one is half done, and you finish it.

  An aluminum bracket holds a valve on a booster that's meant to fly ${{fl}}$ times. On each flight the stress in the bracket's arm swings through ${{cyc}}$ full cycles, with an amplitude of ${{s}}\,\text{MPa}$ in the plain, straight part of the arm. Smooth test specimens of this metal last $10^5$ cycles at an amplitude of $250\,\text{MPa}$, and the exponent of the S–N curve is $m = {{m}}$. The drawing shows a sharp inside corner where the arm meets the base, and you have to say how much it must be rounded.

  **First,** identical parts have very different fatigue lives, so we design for four times the cycles we need: $4 \times {{fl}} \times {{cyc}} = {{Nd}}$.

  **Second,** Basquin's relation gives the amplitude at which the bare metal lasts that long:

  $$\sigma = 250 \times \left(\frac{10^5}{ {{Nd}} }\right)^{1/{{m}} } \approx {{sl:4}}\,\text{MPa}$$

  **Third,** ask yourself where in the bracket that stress is allowed to occur. What's the largest stress concentration factor $K_t$ the corner may have?
answer: kt
tolerance: 0.03
hints:
  - The crack will start wherever the metal is worst off. What's the stress there, in terms of $K_t$?
solution: |
  The test specimens were smooth, so ${{sl:4}}\,\text{MPa}$ is what the metal itself can take, at the worst spot in the part. In the bracket the worst spot is the corner, and the stress there is $K_t$ times the ${{s}}\,\text{MPa}$ in the arm. So

  $$K_t = \frac{ {{sl:4}} }{ {{s}} } \approx {{kt:3}}$$

  Published charts give $K_t$ for a rounded corner from its radius and the thickness of the arm, so this number goes straight to a radius on the drawing. A truly sharp corner has a $K_t$ well above it. And notice how little the number of flights matters here: ask for ten times the life and the allowed $K_t$ only drops by a factor of $10^{1/{{m}} }$.
```

## Why a long crack is dangerous

Fatigue tells us a crack grows. It doesn't tell us when the part finally breaks. And we can't design for no cracks, because real parts have defects in them from the day they're made: weld flaws, scratches, machining marks. So the useful question is how big a crack the structure can put up with.

The subject that answers it is fracture mechanics, and its central quantity is the stress intensity factor, which measures how hard the stress field is concentrated at the tip of a crack. Before I write it down, let's work out what has to be in it, with an energy argument.

A crack can't carry load across its faces, since the two faces aren't joined. So the material just above and just below the crack isn't being pulled on anymore. It has relaxed, over a region about as big as the crack itself, as the next figure shows, and the load it used to carry has been pushed out to the tips.

::figure[A crack of length 2a in a plate under tension. The material beside the crack carries almost no load, over a region about the size of the crack, and the load it would have carried is pushed out to the two tips.]{src="figures/fatigue-fracture-crack.svg" alt="A plate under a uniform tensile stress sigma with a crack of length 2a across its middle. Above and below the crack the material is unloaded, in a region roughly as large as the crack itself; the load that this region no longer carries is diverted around the crack and concentrates at its two tips."}

Stretched material stores energy, like a spring. The energy in each unit of volume is half the stress times the strain, and in the elastic range the strain is $\sigma/E$ ([Young's modulus $E$](lesson:stress-strain) is the stiffness), so that's $\sigma^2/2E$. When the region beside the crack relaxes, it gives that energy up. For a crack of half-length $a$ the relaxed region has an area of order $a^2$ on the face of the plate, so for each unit of plate thickness the energy released is of order

$$\frac{\sigma^2}{E}\,a^2$$

where I've dropped the factors of 2 and the like, because all we're after is how things scale.

So a crack that grows lets more energy out. But growing isn't free. To make new crack surface the material has to be torn apart, and that costs a fixed amount of energy for each unit of area, a number that belongs to the material.

:::think
Take two cracks in the same plate under the same stress, one of them ten times as long as the other, and let each grow by the same small amount $da$. Compare the energy each one gets back, and compare what each one has to pay. What do you expect to happen to a short crack, and to a long one?

---

The energy released goes as $a^2$, and the change in $a^2$ is $2a\,da$, so about $\sigma^2 a\,da/E$ more energy comes out. Notice the $a$ in that. For the same millimeter of growth, the crack that's ten times as long gets ten times as much energy back.

The cost for a growth $da$ is a constant times $da$. It's the same for both.

So a short crack gets back less than it would have to pay, and it stays put. Past the length where the two are equal, every bit of growth releases more energy than it uses, and nothing stops the crack. It runs.
:::

The condition for a crack to run, then, is that $\sigma^2 a/E$ reaches a value set by the material, and for a given material that means a critical value of $\sigma\sqrt{a}$. The stress and the square root of the crack length come in together, as one quantity.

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

An inspector wants it the other way around: this metal, this stress, so how long a crack can I live with? That length is called the [[critical-crack-size]], $a_c$.

:::think
Find $a_c$, the length at which a crack runs, for a part that carries a stress $\sigma$.

```formula
lhs: a_c
answer: (K / (Y * s))^2 / pi
vars: [K, Y, s]
symbols: {K: "K_{Ic}", s: \sigma}
catch:
  - answer: (K / (Y * s))^2
    say: Nearly. The π is under the root with the length, so it has to come out with it.
  - answer: K / (Y * s * sqrt(pi))
    say: That's the square root of the length. The units will tell you.
  - answer: (Y * s / K)^2 / pi
    say: That's upside down. A tougher metal should put up with a longer crack.
```

---

The crack runs when $K = K_{Ic}$, so set $Y\sigma\sqrt{\pi a_c} = K_{Ic}$. Divide both sides by $Y\sigma$ to get $\sqrt{\pi a_c} = K_{Ic}/Y\sigma$, square it, and divide by $\pi$:

$$a_c = \frac{1}{\pi}\left(\frac{K_{Ic}}{Y\,\sigma}\right)^{2}$$
:::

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
symbols: {K: "K_{Ic}", s: \sigma}
lhs: a_c
prompt: |
  Starting from $K = Y\sigma\sqrt{\pi a}$, write the critical crack size $a_c$ in terms of the fracture toughness $K_{Ic}$, the geometry factor $Y$ and the stress $\sigma$.
answer: (K / (Y * s))^2 / pi
answerTex: \frac{1}{\pi}\left(\frac{K_{Ic}}{Y\sigma}\right)^2
catch:
  - {answer: (K / (Y * s))^2, say: "The π is under the root with the length, so it has to come out with it."}
  - {answer: K / (Y * s * sqrt(pi)), say: "That's the square root of the length."}
solution: |
  The crack is critical when the stress intensity equals the toughness, so set $K = K_{Ic}$ in $K = Y\sigma\sqrt{\pi a}$. Divide by $Y\sigma$, square both sides to get rid of the root, and divide by $\pi$:

  $$a_c = \frac{1}{\pi}\left(\frac{K_{Ic}}{Y\sigma}\right)^2$$
```

```problem
id: broken-strut
level: 3
cases:
  - {mat: titanium, K: 60, over: 1, verdict: "So the loads group was wrong. Something on that flight, or on every flight, pulled much harder on the strut than anyone had calculated, and it has to be found before the replacement flies, because a new strut would go the same way."}
  - {mat: titanium, K: 60, over: 0, verdict: "So the loads group was right, to within the accuracy of all this. The strut broke at an ordinary load because a crack had been allowed to grow to its critical depth. What failed was the inspection, and the other struts of the same age need looking at now."}
  - {mat: aluminum–lithium, K: 30, over: 1, verdict: "So the loads group was wrong. Something on that flight, or on every flight, pulled much harder on the strut than anyone had calculated, and it has to be found before the replacement flies, because a new strut would go the same way."}
  - {mat: aluminum–lithium, K: 30, over: 0, verdict: "So the loads group was right, to within the accuracy of all this. The strut broke at an ordinary load because a crack had been allowed to grow to its critical depth. What failed was the inspection, and the other struts of the same age need looking at now."}
params:
  s0: {range: [140, 220], step: 10}
  kf: {range: [1.35, 1.8], step: 0.05}
  fl: {range: [11, 19], step: 1}
derived:
  s: s0 * if(K == 60, 2, 1)
  st: s * if(over == 1, kf, 1)
  af: sig((K / (1.12 * st))^2 / pi * 1000, 3)
  afm: af / 1000
  sr: K / (1.12 * sqrt(pi * afm))
  ratio: sr / s
prompt: |
  A strut on a reusable stage, a flat bar of {{mat}} 150 mm wide, snapped on its ${{fl}}$th flight, in the middle of an ordinary burn. You have the two halves on your desk. The broken face has two parts. A smooth, dull crescent starts at one edge and reaches ${{af}}\,\text{mm}$ into the metal, and everything beyond it is bright and rough.

  The loads group calculated that the strut never carries more than ${{s}}\,\text{MPa}$. The people who made the strut say that can't be right, since it's far below what the metal can stand ($K_{Ic} = {{K}}\,\text{MPa}\sqrt{\text{m}}$, and a yield strength of several hundred MPa).

  By what factor was the real stress in the strut, when it snapped, greater than the loads group's figure? (An answer of 1 means they had it right.)
answer: ratio
tolerance: 0.03
hints:
  - The two parts of the broken face were made in two different ways. Which part was there before the last flight?
  - The smooth crescent is a fatigue crack, at the length it had when it ran. What do you know about $K$ at that moment? For a crack that starts at an edge, $Y = 1.12$.
solution: |
  Read the broken face first. The smooth crescent is a fatigue crack that crept in from the edge over many flights, and the rough part tore in one go at the end. So ${{af}}\,\text{mm}$ is how deep the crack was when it became critical, and at that moment $K = K_{Ic}$. We know the crack and the toughness, and that leaves the stress:

  $$\sigma = \frac{K_{Ic}}{Y\sqrt{\pi a}} = \frac{ {{K}} }{1.12\sqrt{\pi \times {{afm}}}} \approx {{sr:3}}\,\text{MPa}$$

  Against the calculated ${{s}}\,\text{MPa}$ that's a factor of ${{ratio:3}}$. {{verdict}}

  Being far below the yield strength proves nothing here. With a crack that deep in it, the strut couldn't get anywhere near yield.
```

```problem
id: what-the-proof-test-says
level: 3
params:
  p: {range: [58, 66], step: 2}
  t: {range: [12.5, 14], step: 0.5}
  K: {range: [90, 110], step: 5}
  f: {choice: [1.1, 1.12, 1.15, 1.2]}
  g: {range: [0.004, 0.01], step: 0.001}
derived:
  s: p / 10 * 1850 / t
  sp: s * f
  ac: 1000 * (K / (1.12 * s))^2 / pi
  ap: 1000 * (K / (1.12 * sp))^2 / pi
  room: ac - ap
  n: room / g
  ok: n / 4
prompt: |
  A steel motor case, about the size of one of the Space Shuttle's solid boosters, has come back from the sea and is to be fired again. It's a cylinder of radius $1.85\,\text{m}$ with a wall ${{t}}\,\text{mm}$ thick, and the gas inside reaches ${{p}}\,\text{bar}$ in flight. The steel has $K_{Ic} = {{K}}\,\text{MPa}\sqrt{\text{m}}$. This morning the case was filled with water and pumped up to ${{f}}$ times the flight pressure, and it held.

  The ultrasonic scanner is out of order. The project manager says that doesn't matter: the case passed its proof test, so it has no cracks. You know better, but you also know that the test told you something.

  The cracks to worry about run lengthwise and start at the surface ($Y = 1.12$), and the lab says that one of about the critical size deepens by ${{g}}\,\text{mm}$ each time the case is brought up to flight pressure. On the strength of the proof test alone, how many firings would you clear the case for? Use a scatter factor of 4, and don't round to a whole number.
answer: ok
unit: firings
tolerance: 0.07
hints:
  - Suppose there was a crack in the case this morning. How deep could it have been, if the case held?
  - That's the deepest crack the case could still have. How much deeper would it have to get before it ran at flight pressure?
solution: |
  The test doesn't say there are no cracks. It says there's none deep enough to run at the proof pressure, because if there had been, the case would have burst this morning. So the worst crack that could still be in there is the one that's critical at the proof stress, and what we're living on is the difference between that and the one that's critical in flight.

  Start with [the hoop stress](lesson:pressure-vessels) in flight, with $p$ in MPa and the radius in millimeters:

  $$\sigma = \frac{pr}{t} = \frac{({{p}}/10) \times 1{,}850}{ {{t}} } \approx {{s:4}}\,\text{MPa}$$

  In flight a crack runs at a depth of

  $$a_c = \frac{1}{\pi}\left(\frac{ {{K}} }{1.12 \times {{s:4}}}\right)^2 \approx {{ac:4}}\times10^{-3}\,\text{m}$$

  At the proof pressure the stress was ${{f}}$ times as high, so the critical depth was smaller by ${{f}}^2$, and that's ${{ap:4}}\,\text{mm}$. A crack that just survived the test has

  $${{ac:4}} - {{ap:4}} \approx {{room:3}}\,\text{mm}$$

  left to grow. At ${{g}}\,\text{mm}$ a time it takes about ${{n:3}}$ firings to do that, and the scatter factor of 4 leaves ${{ok:3}}$.

  A higher proof pressure would clear it for longer. It would also be more likely to burst a case that had a few good flights left in it.
```

## Leak before break

A pressure vessel with a crack in its wall can end in two ways. The crack is growing in two directions, along the wall and through it. Suppose it gets through the wall while it's still shorter than $a_c$. Then gas escapes through it, the pressure drops, the stress in the wall drops with it, and the crack stops. The vessel leaks. Now suppose the crack reaches the critical length first. Then the wall tears open along it, and the vessel bursts.

Designers want the leak, and they can arrange to get it. The criterion is called [[leak-before-break]]: choose the material and the working stress so that the critical length of a crack that goes through the wall is several times the wall thickness $t$. A crack that has only just broken through is about twice as long as the wall is thick (a crack that starts at the surface tends to grow as a half-disk, twice as long as it is deep), so it's still well short of critical, and a leak detector finds it before anything dangerous has happened.

:::example[Leak or burst?]
An aluminum–lithium tank wall ($K_{Ic} = 30\,\text{MPa}\sqrt{\text{m}}$) of thickness $t = 4.7\,\text{mm}$ and radius $1.83\,\text{m}$ holds $3.5\,\text{bar}$. The [[hoop-stress|hoop stress]] in a thin-walled cylinder is $\sigma = pr/t$ ([derived here](lesson:pressure-vessels)), so with the pressure as $0.35\,\text{MPa}$ and the radius in millimeters to match the wall, it's $0.35\times1{,}830/4.7 = 136\,\text{MPa}$. What is the critical crack length (the full length $2a_c$)?

---

What decides between a leak and a burst is how the critical length compares with the thickness of the wall, so that's the number to go after. A crack through the wall has two tips and a length of $2a$. That's Griffith's own geometry, not an edge crack, so here $Y = 1$. First the half-length, $a_c = \dfrac{1}{\pi}\left(\dfrac{30}{136}\right)^2 = 0.0155\,\text{m} = 15.5\,\text{mm}$, so the full critical length is $2a_c = 31.0\,\text{mm}$. Divide by the wall, $31.0/4.7$, and that's $6.6\,t$. A crack that breaks through the wall has to open up to more than six wall thicknesses before it can run, so the leak gets noticed first.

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

```problem
id: stronger-alloy
level: 3
params:
  p: {range: [2.5, 6], step: 0.5}
  r: {range: [1.2, 1.9], step: 0.1}
  q: {choice: [3, 4]}
  KA: {range: [38, 46], step: 2}
  sA: {range: [320, 360], step: 10}
  KB: {range: [32, 40], step: 2}
  sB: {range: [400, 440], step: 10}
derived:
  pr: p / 10 * r
  tAs: 1000 * pr / sA
  tAl: 1000 * q * pi * pr^2 / (2 * KA^2)
  tA: max(tAs, tAl)
  tBs: 1000 * pr / sB
  tBl: 1000 * q * pi * pr^2 / (2 * KB^2)
  tB: max(tBs, tBl)
  gain: 2.7 * (tA - tB)
  win: abs(gain)
require: [win > 0.25, KA - KB > 3, tBs > 1, pr < 1.05]
prompt: |
  You're picking the alloy for a pressurized cylinder of radius $r$ that works at a pressure $p$. Two groups have a say in how thick its wall is. The strength group wants the hoop stress kept under the alloy's working stress. The safety group wants it to leak before it breaks, and their rule is that a crack right through the wall must be able to reach a full length of $q$ wall thicknesses, tip to tip, before it runs. (Leave buckling out of it. This one never flies empty.)
steps:
  - ask: |
      Take the safety group's rule first. Find the thinnest wall that meets it, in terms of $q$, $p$, $r$ and the toughness $K_{Ic}$. Use $Y = 1$.
    lhs: t
    answer: q * pi * p^2 * r^2 / (2 * K^2)
    vars: {q: [3, 6], p: [0.2, 0.8], r: [1, 3], K: [20, 60]}
    symbols: {K: "K_{Ic}"}
    catch:
      - {answer: q * pi * p^2 * r^2 / K^2, say: "That lets the half-length a reach q thicknesses. The rule is about the crack from tip to tip."}
      - {answer: 2 * q * pi * p^2 * r^2 / K^2, say: "The factor of 2 has gone in the wrong way. The full length is twice a."}
    hints:
      - The stress in the wall depends on the thickness you're looking for. Write it as $pr/t$.
      - The rule says $2a_c = q\,t$.
    solution: |
      The critical half-length is $a_c = \frac1\pi(K_{Ic}/\sigma)^2$, and the stress in the wall is $\sigma = pr/t$, so

      $$2a_c = \frac{2}{\pi}\left(\frac{K_{Ic}\,t}{p\,r}\right)^2$$

      The rule wants that to be at least $q\,t$. One power of $t$ cancels, and what's left is

      $$t = \frac{q\,\pi\,p^2 r^2}{2K_{Ic}^2}$$

      Compare it with the strength group's wall, $t = pr/\sigma_{\text{allow}}$. That one grows in proportion to $pr$ and this one as its square, so on a tank with enough pressure and enough radius, the safety group ends up in charge.
  - ask: |
      The cylinder has $r = {{r}}\,\text{m}$ and $p = {{p}}\,\text{bar}$, and the safety group has set $q = {{q}}$. The alloy you've been using has a working stress of ${{sA}}\,\text{MPa}$ and $K_{Ic} = {{KA}}\,\text{MPa}\sqrt{\text{m}}$. How thick does the wall have to be?
    answer: tA
    unit: mm
    tolerance: 0.03
    hints:
      - There are two groups to satisfy. In your formula $p$ goes in MPa and $r$ in meters, and $t$ comes out in meters.
    solution: |
      Both rules have to be met, so work out both walls and take the thicker. With $p = {{p}}/10\,\text{MPa}$, $pr = {{pr:4}}\,\text{MPa·m}$. For strength,

      $$t = \frac{ {{pr:4}} }{ {{sA}} } \approx {{tAs:3}}\times10^{-3}\,\text{m}$$

      and for the leak,

      $$t = \frac{ {{q}} \times \pi \times ({{pr:4}})^2 }{2 \times {{KA}}^2} \approx {{tAl:3}}\times10^{-3}\,\text{m}$$

      So the wall has to be ${{tA:3}}\,\text{mm}$.
  - ask: |
      A supplier offers a stronger temper of the same alloy, at the same density of $2{,}700\,\text{kg/m}^3$. Its working stress is ${{sB}}\,\text{MPa}$, and its toughness is ${{KB}}\,\text{MPa}\sqrt{\text{m}}$. How much mass would each square meter of wall save if you switched? Make it negative if the wall gets heavier.
    answer: gain
    unit: kg/m²
    abs: 0.1
    hints:
      - The new alloy has to satisfy both groups too.
    solution: |
      Do the same two sums for the new temper. Strength asks for ${{pr:4}}/{{sB}}$, which is ${{tBs:3}}\,\text{mm}$, and the leak rule, with $K_{Ic} = {{KB}}$, asks for ${{tBl:3}}\,\text{mm}$. The thicker of those is ${{tB:3}}\,\text{mm}$, against ${{tA:3}}\,\text{mm}$ before. One millimeter of this metal weighs $2.7\,\text{kg}$ per square meter, so the switch saves

      $$2.7 \times ({{tA:4}} - {{tB:4}}) \approx {{gain:.2f}}\,\text{kg/m}^2$$

      If that's negative, the stronger alloy makes the heavier tank. Metals usually give up toughness when they're made stronger, so I'd ask for the toughness before I got excited about the strength.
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
id: when-to-look
level: 3
params:
  s: {range: [140, 200], step: 10}
  a0: {range: [1, 2], step: 0.25}
  cyc: {range: [100, 250], step: 25}
  x: {choice: [8, 10, 12, 20, 25]}
derived:
  B: sig(1e-10 * (1.12 * s * sqrt(pi))^3, 3)
  Bm: B * 1000
  a0m: a0 / 1000
  ac: 1000 * (30 / (1.12 * s))^2 / pi
  acm: ac / 1000
  i0: 1 / sqrt(a0m)
  ic: 1 / sqrt(acm)
  N: 2 / B * (i0 - ic)
  fl: N / 2 / cyc
  ip: 1 / sqrt(a0m / 2)
  Np: 2 / B * (ip - ic)
  flp: Np / 2 / cyc
  y: 1 - x / 100
  icx: ic * y
  Bx: B * y^3
  Bxm: 1000 * Bx
  Nx: 2 / Bx * (i0 - icx)
  flx: Nx / 2 / cyc
  gain: flp - flx
  rel: abs(gain) / fl
require: rel > 0.2
prompt: |
  An aluminum–lithium fitting on a booster can't be made without small flaws in it, so it will be inspected at intervals for as long as the booster flies. You have to say how often.

  The Paris law for this metal has $n = 3$. The stress in the fitting swings between zero and $\sigma$ on every cycle, so $\Delta K = Y\sigma\sqrt{\pi a}$. Everything in there that doesn't change as the crack grows can be put into one constant, $B$, and then the law reads

  $$\frac{da}{dN} = B\,a^{3/2}$$
steps:
  - ask: |
      A crack starts at length $a_0$. How many cycles does it take to reach the critical length $a_c$?
    lhs: N
    answer: 2 / B * (1 / sqrt(a0) - 1 / sqrt(ac))
    vars: {B: [1, 5], a0: [0.5, 1.5], ac: [3, 9]}
    symbols: {a0: a_0, ac: a_c}
    catch:
      - {answer: 2 / B * (1 / sqrt(ac) - 1 / sqrt(a0)), say: "This comes out negative. Look at the sign you get when you integrate a to the power −3/2."}
      - {answer: (ac - a0) / (B * a0^1.5), say: "That lets the crack grow at its starting speed all the way. It speeds up as it gets longer."}
      - {answer: 1 / B * (1 / sqrt(a0) - 1 / sqrt(ac)), say: "Close. Differentiate your answer with respect to a and see whether you get the integrand back."}
    hints:
      - Get everything with $a$ in it on one side and $dN$ on the other, then integrate both.
    solution: |
      Separate the two variables, as we did with [first-order equations](lesson:first-order-odes), and add up the cycles from $a_0$ to $a_c$:

      $$N = \int_{a_0}^{a_c} \frac{da}{B\,a^{3/2}} = \frac{1}{B}\left[-\frac{2}{\sqrt a}\right]_{a_0}^{a_c} = \frac{2}{B}\left(\frac{1}{\sqrt{a_0}} - \frac{1}{\sqrt{a_c}}\right)$$

      The short crack counts for much more than the long one. Most of the life is spent while the crack is still small.
  - ask: |
      The stress swings up to $\sigma = {{s}}\,\text{MPa}$, and the metal has $K_{Ic} = 30\,\text{MPa}\sqrt{\text{m}}$. Treat the flaws as edge cracks, $Y = 1.12$. The lab gives $B = {{Bm:3}}\times10^{-3}$ per cycle, for lengths in meters. The scanner misses anything shorter than ${{a0}}\,\text{mm}$, and a flight puts ${{cyc}}$ of these cycles on the fitting. You want two chances to catch any crack before it runs. How many flights may go by between inspections?
    answer: fl
    unit: flights
    tolerance: 0.04
    hints:
      - Assume the worst. How long is the longest crack that could be there after an inspection that found nothing?
      - You aren't given the critical length, but you have what it takes to find it.
      - Two chances means that two intervals have to fit into the time the crack takes to grow.
    solution: |
      The worst crack that could be left is the one the scanner only just misses, so $a_0 = {{a0}}\,\text{mm}$. The one that runs is

      $$a_c = \frac{1}{\pi}\left(\frac{30}{1.12 \times {{s}}}\right)^2 \approx {{ac:4}}\times10^{-3}\,\text{m}$$

      In meters, $1/\sqrt{a_0} \approx {{i0:4}}$ and $1/\sqrt{a_c} \approx {{ic:4}}$, so the crack needs

      $$N = \frac{2}{ {{Bm:3}}\times10^{-3} } \times ({{i0:4}} - {{ic:4}}) \approx {{N:3}}\,\text{cycles}$$

      Two inspections have to fit into that, so the interval is half of it, and at ${{cyc}}$ cycles a flight that's ${{fl:3}}$ flights.
  - ask: |
      The operator would like to look less often, and has two offers. One is a better scanner, which finds cracks half as long. The other is a thicker fitting, which brings the stress down by ${{x}}\%$. How many more flights between inspections would the scanner give than the thicker fitting? Make it negative if the fitting does better.
    answer: gain
    unit: flights
    tolerance: 0.06
    hints:
      - The scanner changes $a_0$ and nothing else.
      - The stress is in two places. It decides the critical length, and it's inside $B$, which goes as $(\Delta K)^3$.
    solution: |
      The scanner halves $a_0$, so $1/\sqrt{a_0}$ goes up to ${{ip:4}}$ and the rest stays. By the same steps as before, that gives ${{flp:3}}$ flights.

      The thicker fitting changes two things. The stress is multiplied by ${{y}}$, and $B$ has the stress in it to the third power, so $B$ falls to ${{Bm:3}}\times10^{-3} \times {{y}}^3 \approx {{Bxm:3}}\times10^{-3}$. The critical length grows as $1/\sigma^2$, which takes $1/\sqrt{a_c}$ down to ${{icx:4}}$. That gives ${{flx:3}}$ flights.

      So the scanner less the fitting comes to ${{gain:3}}$ flights. If that's negative, buy the metal and not the scanner, as long as the booster can carry the extra mass.
```

```problem
id: one-more-flight
type: self
level: 3
prompt: |
  A booster has flown 10 times. The part of it that will wear out first is a weld in one of its tanks. Test pieces of that weld, cycled to failure in a lab, lasted 1,200 pressure cycles on average, and one flight puts 25 cycles on it. Nobody has inspected the weld since the booster was built.

  Five more flights have been sold. The program manager writes: "Ten flights without a problem. Every one of them is more evidence that this weld is sound. An inspection takes the booster away from us for two weeks, so let's fly the five and look at it afterward."

  Write your recommendation. Say how many more flights you'd allow before somebody looks at the weld and how you got the number, what's wrong with the manager's reasoning, and what the inspection has to be able to find.
rubric:
  - With a scatter factor of about 4 the weld is good for 300 cycles, or 12 flights, so at most two more (and not five) before it's inspected
  - Successful flights use up the weld's life and don't prove anything about what's left; a fatigue crack grows without any sign and faster as it gets longer
  - The inspection has to be able to find cracks well below the critical size, small enough that a missed one can't become critical before the next look
solution: |
  I'd allow two more flights and then an inspection. The test pieces lasted 1,200 cycles on average, but this weld may not be an average one, so I divide by 4 and count on 300. At 25 cycles a flight that's 12 flights, and 10 of them are gone. Fifteen flights would be 375 cycles. The weld would probably survive that. Probably isn't what we promised the customers.

  Ten good flights don't show that the weld is sound. They show that it hadn't broken yet, and each of them used up some of what it had. If there's a crack in it, it has been growing on every flight without giving any sign, and it grows faster the longer it gets, so the last flight before the failure looks as good as all the others.

  The inspection has to find cracks well below the critical size at the tank's working stress. It isn't enough to find the one that's about to go. If it finds nothing, we assume that a crack just too small to see is there, work out how many flights that one needs to become critical, and look again well before then. So the two weeks don't only answer the question about this flight. They buy the next set of flights too.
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
