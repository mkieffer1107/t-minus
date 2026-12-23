---
id: antennas
title: "Antennas: Gain, Beams and Phased Arrays"
summary: How an antenna directs power without creating it, how aperture sets gain and beamwidth, and how a phased array steers a beam with no moving parts.
minutes: 100
prereqs:
  - em-waves
  - complex-numbers
exercises:
  - em-waves
objectives:
  - Relate antenna gain to effective aperture and wavelength, and size a dish for a gain
  - Estimate a dish's beamwidth, the patch of ground it lights up and how brightly
  - Work out the loss from a pointing error, and choose a dish that suits how well it can be pointed
  - Steer a phased array by the phases of its elements, and say how far it can be steered and how many elements that takes
practice:
  - finish-the-coarse-steps
  - dish-size-for-gain
  - light-the-islands
  - dish-against-pointing
  - ghost-beam
  - fewest-elements
  - same-dish-higher-band
terms:
  - antenna-gain
  - beamwidth
  - effective-aperture
  - phased-array
  - parabolic-dish
  - isotropic-radiator
  - pointing-loss
  - side-lobe
  - grating-lobe
notes: "G = η (π D / λ)²; θ ≈ 70° λ/D. Phased array: sum of phasors (callback); steering angle from phase step.
  Starlink user terminal as the example. Widget: N-element array factor with steering-angle and spacing
  sliders (shows grating lobes). Widget array-factor (comms)."
---

The transmitter on Voyager 1 can put out about 23 watts, no more than the bulb in a refrigerator takes, and it can still be heard from across the solar system. Nothing on the way made the signal any stronger. What the spacecraft did was refuse to waste it. Instead of letting those 23 W spread out in every direction, it gathered them with a dish 3.7 m across into a beam less than a degree wide, and pointed that beam at the Earth.

That's what an antenna is for. It doesn't make power; it decides where the power goes.

Which leaves a puzzle. A Starlink user terminal is a flat panel roughly half a meter across, and it keeps a beam a few degrees wide on satellites that cross the whole sky in a few minutes, without the panel turning to follow them. How do you steer a beam when nothing moves? We'll come to that at the end.

## Gain comes from focusing, and focusing needs aperture

To say how good an antenna is we need something to compare it with, and the standard is an antenna that can't actually be built. An [[isotropic-radiator]] is an imaginary source that sends its power out equally in every direction. Feed it a power $P$ and stand a distance $r$ away, and that power has spread evenly over a sphere of area $4\pi r^2$, so the [[power-flux-density|power flux density]] where you stand is

$$S = \frac{P}{4\pi r^2}$$

in watts per square meter, as we found in [the radio-spectrum lesson](lesson:em-waves). No real antenna behaves this way (even a plain wire is deaf along its own length), but it makes a clean yardstick.

A real antenna sends more power in some directions and less in others. Its [[antenna-gain]] $G$ says how much more it manages in its best direction: the power density it delivers there, divided by the density an isotropic radiator fed with the same power would deliver at the same distance. It's a ratio, and like most ratios in radio it's quoted in [[decibel|decibels]], here relative to the isotropic radiator, which is written dBi.

:::intuition[Gain is not amplification]
The power that leaves an antenna is the power fed into it, less a little lost as heat. Gain doesn't add to that; it only moves it around. A flashlight's reflector doesn't make the bulb any brighter. It makes the light brighter in one direction by taking it from every other direction. So a gain of 30 dBi, a factor of 1,000, means a thousand times the isotropic density along the axis, and all of it taken from somewhere else.
:::

What decides how much gain an antenna can have? The question is easier to answer the other way around, for an antenna that's receiving. A receiving antenna behaves as if it caught all the power crossing a certain area of the incoming wave and none from outside it. That area is its [[effective-aperture]], $A_e$, and the power it collects is just the flux times the area,

$$P_r = S\,A_e$$

For a dish you'd guess that the effective aperture is simply the area of the dish, $A = \pi D^2/4$, and you'd be somewhat high. In practice $A_e = \eta A$, where the efficiency $\eta$ is typically between 0.5 and 0.75. Part of the shortfall is spillover, easiest to picture when the dish transmits: whatever the feed sends past the rim is wasted. Part is blockage, the shade cast by the feed and its struts in front of the dish. And part comes from errors in the surface, which knock pieces of the wave out of step with the rest.

Reciprocity takes us from receiving to transmitting: an antenna's pattern is the same whether it transmits or receives, so the area that collects a wave is also the area that launches one. How much gain, then, does an aperture of area $A_e$ give? We can get a long way before doing any physics. Gain is a pure number, and the only other length in the problem is the [wavelength](lesson:em-waves) $\lambda$, so the gain can only depend on $A_e/\lambda^2$, the aperture measured in square wavelengths. And it ought to grow as that grows.

The physics behind it is diffraction. A wave leaving an opening of width $D$ can't stay perfectly parallel; it spreads by an angle of about $\lambda/D$. It spreads that way in both directions across the beam, side to side and up and down, so the beam fills a patch of sky, a solid angle, of about

$$\Omega \approx \left(\frac{\lambda}{D}\right)^2 \approx \frac{\lambda^2}{A_e}$$

where in the last step I've let $D^2$ stand in for the area, which is fair enough for an estimate. An isotropic radiator spreads the same power over the whole sphere, $4\pi$ steradians. Our antenna squeezes it into $\Omega$ instead.

:::think
So what's the gain, in terms of $A_e$ and $\lambda$?

```formula
lhs: G
answer: 4 * pi * Ae / lam ^ 2
vars: [Ae, lam]
symbols: {Ae: A_e, lam: \lambda}
catch:
  - answer: lam ^ 2 / (4 * pi * Ae)
    say: That gets smaller as the antenna gets bigger. Which of the two solid angles is the larger?
  - answer: Ae / lam ^ 2
    say: That compares the beam with one steradian. How many steradians does the isotropic radiator fill?
```

---

The same power goes into a smaller solid angle, so the density goes up by the ratio of the two, and that ratio is the gain:

$$G \approx \frac{4\pi}{\Omega} \approx \frac{4\pi A_e}{\lambda^2}$$
:::

I'd expect an estimate this rough to be off by some factor, but it isn't. Antenna theory shows that for any antenna at all, the effective solid angle of its beam times its effective aperture is exactly $\lambda^2$. One proof puts the antenna in a closed box at a uniform temperature and insists that it absorb exactly as much radiation as it emits, since otherwise it would warm up or cool down by itself. So the estimate is exact:

$$G = \frac{4\pi}{\Omega} = \frac{4\pi A_e}{\lambda^2}$$

The $4\pi$ is the solid angle of the whole sphere, and the $\lambda^2$ measures the aperture in the only units that matter to a wave. Try it on the yardstick. Set $G = 1$ and solve for the aperture, and you get $A_e = \lambda^2/4\pi$. That's the effective aperture of the isotropic radiator, so a gain is really a comparison of apertures, ours against that one.

For a dish we know the aperture, $A_e = \eta\,\pi D^2/4$. Put it in:

$$G = \frac{4\pi}{\lambda^2}\cdot\frac{\eta\,\pi D^2}{4} = \eta\,\frac{\pi^2 D^2}{\lambda^2}$$

The factors of 4 cancel, and what's left is a perfect square.

:::key[Gain of a dish]
$$G = \eta\left(\frac{\pi D}{\lambda}\right)^2$$

Gain grows as the *square* of the diameter measured in wavelengths. Doubling either the diameter or the frequency adds 6 dB.
:::

The 6 dB is quick to check. Doubling $D$, or doubling the frequency, which halves $\lambda$, doubles $\pi D/\lambda$ and so multiplies the gain by 4, and $10\log_{10}4 = 6.0$.

## The parabolic dish

The standard way to build a big aperture is a [[parabolic-dish]], a reflector shaped as a paraboloid with a small feed horn at its focus. Think about it receiving. A wave from a distant source arrives as a flat wavefront, and for the dish to work, every part of that wavefront has to reach the feed in step, so that all the pieces add. Different parts of the wavefront strike the dish at different places and bounce from there to the focus, and the parabola is exactly the curve for which all those paths, from the flat wavefront to the dish and on to the focus, have the same length. Run the same geometry backward and the feed's wave leaves the dish as a flat wavefront, which is what we want for transmitting.

::figure[A dish in section. Parallel rays from a distant source reflect from the paraboloid to one point, the focus, where the feed horn sits; all paths from the wavefront to the focus are equal in length.]{src="figures/antennas-dish-section.svg" alt="A parabolic dish antenna in cross-section. A plane wavefront arrives from a distant source on the right; parallel rays strike the paraboloid reflector and all reflect to a single point, the focus, where a small feed horn faces back into the dish. Every ray travels the same distance from the wavefront to the focus, so all the contributions arrive in step. The aperture diameter D and focal length F are marked."}

:::example[The 70 m dish at X-band]
A 70 m antenna of the Deep Space Network works at $8.4\,\text{GHz}$ with $\eta = 0.7$. What is its gain?

---

First the wavelength, from $c = f\lambda$: $\lambda = c/f = (2.998\times10^{8})/(8.4\times10^{9}) = 0.0357\,\text{m}$. So the dish is about 2,000 wavelengths across, and since gain goes as the square of that, I'd expect something in the tens of millions, around 70 dBi. The number that goes into the formula is $\pi D/\lambda$, which is the dish's circumference in wavelengths: $\pi \times 70 / 0.0357 = 6{,}160$. Square it and multiply by the efficiency:

$$G = 0.7 \times 6{,}160^2 = 2.66\times10^{7} \quad\Rightarrow\quad 10\log_{10}(2.66\times10^{7}) \approx 74.2\,\text{dBi}$$

A little above the guess. The network's smaller dishes are 34 m across, and at the same frequency one of them has $G = 0.7(\pi \times 34/0.0357)^2 \approx 6.3\times10^{6}$, or 68 dBi. Here's a check. Gain goes as the area, and the ratio of areas is $(70/34)^2 = 4.2$, which is 6.3 dB, and that's the difference between the two answers, give or take the rounding.
:::

```problem
id: dish-gain
level: 1
quick: true
params:
  D: {choice: [1.2, 3, 3.7, 10, 34, 70]}
  fg: {choice: [2.2, 8.4, 12, 32]}
  eta: {range: [0.5, 0.75], step: 0.05}
  clight: 299792458
derived:
  lam: clight / (fg * 1e9)
  x: pi * D / lam
  G: 10 * log10(eta * x ^ 2)
prompt: |
  A parabolic dish ${{D}}\,\text{m}$ across, with an efficiency of $\eta = {{eta}}$, works at ${{fg}}\,\text{GHz}$. What is its gain, in dBi?
answer: G
unit: dBi
tolerance: 0.01
hints:
  - Find the wavelength first, then use $G = \eta(\pi D/\lambda)^2$, and turn the ratio into dBi with $10\log_{10}$.
solution: |
  First the wavelength, $\lambda = c/f = {{lam:5}}\,\text{m}$, so the dish's circumference in wavelengths is $\pi D/\lambda \approx {{x:4}}$.

  The gain is the efficiency times the square of that, $G = {{eta}} \times {{x:4}}^2$, and in decibels it's $10\log_{10} G = {{G:3}}\,\text{dBi}$.
```

```problem
id: dish-size-for-gain
level: 2
params:
  G: {range: [30, 60], step: 2}
  fg: {choice: [2.2, 8.4, 12, 32]}
  eta: {choice: [0.55, 0.6, 0.65, 0.7]}
  clight: 299792458
derived:
  lam: clight / (fg * 1e9)
  Glin: 10 ^ (G / 10)
  D: lam / pi * sqrt(Glin / eta)
prompt: |
  A link needs a transmitting antenna with a gain of ${{G}}\,\text{dBi}$ at ${{fg}}\,\text{GHz}$. If it's a dish with an efficiency of $\eta = {{eta}}$, what diameter, in meters, does it need?
answer: D
unit: m
tolerance: 0.03
hints:
  - Turn the gain from dB into a plain ratio, then solve $G = \eta(\pi D/\lambda)^2$ for $D$.
solution: |
  The formula wants the gain as a plain ratio, so convert it from decibels first: $G = 10^{ {{G}}/10 } = {{Glin}}$. The wavelength is $\lambda = {{lam:4}}\,\text{m}$.

  Now turn $G = \eta(\pi D/\lambda)^2$ around: divide by $\eta$, take the square root, and multiply by $\lambda/\pi$:

  $$D = \frac{\lambda}{\pi}\sqrt{\frac{G}{\eta}} = \frac{ {{lam:4}} }{\pi}\sqrt{\frac{ {{Glin}} }{ {{eta}} }} \approx {{D:3}}\,\text{m}$$
```

## Beamwidth

The 70 m dish gets its 74 dBi by putting all its power into a very small patch of sky. How small? The usual measure is the half-power [[beamwidth]], the angle between the two directions on either side of the axis in which the gain has fallen by 3 dB, to half its peak. For a dish with typical illumination it is

$$\theta_{3\,\text{dB}} \approx 70^\circ\,\frac{\lambda}{D}$$

This is the same diffraction that limits how fine a detail any telescope can see, and a picture gets us most of the way to it. Look at the dish from a direction at an angle $\theta$ off its axis. The waves from the two edges of the aperture now have paths to you that differ by $D\sin\theta$. When that difference is one whole wavelength, split the aperture into two halves. Every point in one half has a partner in the other half, $D/2$ away, whose path is longer by $(D/2)\sin\theta$, which is half a wavelength. Half a wavelength puts the two exactly out of step, so each pair cancels, and the beam goes dark. That's the first null, near $\theta \approx \lambda/D$, since the angle is small.

The half-power points sit a little less than halfway out to the nulls on either side, so the full width between them comes to about $\lambda/D$ radians. A radian is 57.3°, so that's some 60° λ/D, and a uniformly lit circular dish has 59°. Real feeds deliberately light the rim more weakly than the center, to keep spillover down, and that widens the beam to about 70° λ/D.

Past the first null the diffraction pattern doesn't simply stay dark. The pieces of the aperture drift partly back into step, then out again, and they leave weaker beams around the main one, the [[side-lobe|side lobes]]. They matter because the antenna hears through them too: interference from other transmitters, and noise from the warm ground, which a receiver looking at cold sky would rather not hear. A uniformly lit aperture that's a line or a rectangle has its first side lobe about 13 dB below the peak, and a uniformly lit circle about 17.6 dB below. Tapering the illumination toward the edge pushes the side lobes down further, at the cost of a slightly wider main beam, and that's why the coefficient in the beamwidth formula depends on how the dish is lit.

::figure[The pattern of a uniformly lit circular dish, in decibels below its peak. The main beam is about one λ/D wide at half power, the first nulls are at 1.22 λ/D, and beyond them come the side lobes.]{src="figures/antennas-beam-pattern.svg" alt="Gain in decibels against angle off the axis in units of wavelength over diameter. A main beam 1.03 units wide at the half-power level, nulls at 1.22 units on either side, a first side lobe 17.6 decibels down and a second about 24 decibels down."}

:::think
Gain goes as $(D/\lambda)^2$ and beamwidth as $\lambda/D$. Multiply the gain by the square of the beamwidth. What's left, and what does it tell you about how a given power can be spent?

---

Put the two formulas together and the $D/\lambda$ goes away:

$$G\,\theta^2 \approx \eta\left(\frac{\pi D}{\lambda}\right)^2 \times \left(70^\circ\,\frac{\lambda}{D}\right)^2 = \eta\,\pi^2 \times 70^2\ \text{deg}^2 \approx 48{,}000\,\eta\ \text{deg}^2$$

With $\eta \approx 0.6$ that's about $29{,}000\,\text{deg}^2$, whatever the size of the dish and whatever the frequency. A beam needn't be round, so allow it different widths $\theta_x$ and $\theta_y$ in the two directions across it, and

$$G \approx \frac{30{,}000}{\theta_x\,\theta_y}$$

with both widths in degrees. This is $G = 4\pi/\Omega$ again, in units you can read off a beam pattern: a dish gets gain only by shrinking the patch of sky its beam covers. (The whole sphere is $41{,}253\,\text{deg}^2$, so a gain of 1 would mean a beam covering the entire sky.) So there's no dish with 74 dBi and a forgiving beam. At X-band the 70 m dish's beam is only $70 \times 0.0357/70 \approx 0.036^\circ$ wide.
:::

```problem
id: dish-beamwidth
level: 1
quick: true
params:
  D: {choice: [0.6, 1.2, 3.7, 10, 34, 70]}
  fg: {choice: [2.2, 8.4, 12, 32]}
  clight: 299792458
derived:
  lam: clight / (fg * 1e9)
  th: 70 * lam / D
prompts:
  - |
    Estimate the half-power beamwidth, in degrees, of a ${{D}}\,\text{m}$ dish at ${{fg}}\,\text{GHz}$.
  - |
    A ${{D}}\,\text{m}$ parabolic antenna transmits at ${{fg}}\,\text{GHz}$. How wide is its $-3\,\text{dB}$ beam, in degrees?
answer: th
unit: °
tolerance: 0.03
solution: |
  The wavelength is $\lambda = {{lam:4}}\,\text{m}$. The beamwidth is about $70^\circ$ times the wavelength over the diameter:

  $$\theta_{3\,\text{dB}} \approx 70^\circ \times \frac{\lambda}{D} = 70 \times \frac{ {{lam:4}} }{ {{D}} } \approx {{th:3}}^\circ$$
```

```problem
id: light-the-islands
level: 3
params:
  P: {choice: [50, 100, 150, 200]}
  W: {range: [600, 1500], step: 100}
  eta: {choice: [0.6, 0.65]}
  fg: {choice: [4, 12, 20]}
  clight: 299792458
derived:
  r: 35786
  lam: clight / (fg * 1e9)
  th: deg(W / r)
  D: 70 * lam / th
  G: eta * (pi * D / lam) ^ 2
  flux: P * G / (4 * pi * (r * 1000) ^ 2)
  mid: flux * 1e12
  edge: mid / 2
prompt: |
  A group of islands lies on the equator, straight below a television satellite in geostationary orbit at an altitude of $35{,}786\,\text{km}$. The islands fit in a circle ${{W}}\,\text{km}$ across. The satellite has ${{P}}\,\text{W}$ to send at ${{fg}}\,\text{GHz}$ and one round dish to send it with, which will have an efficiency of ${{eta}}$. The dish is to be as large as it can be without leaving anybody in the circle with less than half of what the middle gets.

  What power flux density reaches the homes at the edge of the circle, in picowatts per square meter? ($1\,\text{pW} = 10^{-12}\,\text{W}$. Ignore the atmosphere and the curve of the Earth.)
answer: edge
unit: pW/m²
tolerance: 0.05
hints:
  - Seen from the satellite, how wide is the circle, in degrees? And how wide does the beam have to be?
  - The beamwidth gives you the dish, the dish gives you the gain, and [the radio-waves lesson](lesson:em-waves) has the flux density at a distance from a transmitter.
solution: |
  "Half of what the middle gets" is how the beamwidth is defined, so the circle has to fit the half-power beam exactly. Seen from the satellite it's

  $$\theta_{3\,\text{dB}} = \frac{ {{W}} }{35{,}786}\,\text{rad} \approx {{th}}^\circ$$

  across. The wavelength is ${{lam}}\,\text{m}$, so $D = 70^\circ\lambda/\theta_{3\,\text{dB}} \approx {{D}}\,\text{m}$, and its gain is

  $$G = \eta\left(\frac{\pi D}{\lambda}\right)^2 = {{eta}} \times \left(\frac{\pi \times {{D}} }{ {{lam}} }\right)^2 \approx {{G}}$$

  An isotropic radiator would spread the power over a sphere ([radio waves](lesson:em-waves)), and the dish does $G$ times better along its axis:

  $$S = \frac{P\,G}{4\pi r^2} = \frac{ {{P}} \times {{G}} }{4\pi\,(3.5786\times10^{7})^2} \approx {{flux:3}}\,\text{W/m}^2$$

  That's ${{mid:3}}\,\text{pW/m}^2$ in the middle and half of it, ${{edge:3}}\,\text{pW/m}^2$, at the edge.

  The frequency went in and came out again. Once the size of the patch is fixed, a shorter wavelength only makes the dish smaller, which on a satellite is worth having.
```

## The cost of pointing

A beam that narrow has to be aimed, and that's where its price is paid. If the antenna points off the target by an angle $e$, the target is no longer in the middle of the beam and the signal falls. By how much?

Near its peak the beam has very nearly the shape of a Gaussian. Measure the error in beamwidths, $x = e/\theta_{3\,\text{dB}}$, and we can write the gain as

$$G = G_0\,e^{-ax^2}$$

with a constant $a$ that we choose to give the curve the right width.

:::think
You know where the gain has to be half its peak. Use that to find $a$, and write the gain as a fraction of its peak, with nothing in it but $x$.

```formula
lhs: \frac{G}{G_0}
answer: exp(-4 * ln(2) * x ^ 2)
vars: [x]
catch:
  - answer: exp(-ln(2) * x ^ 2)
    say: That falls to half when the error is a whole beamwidth. The beamwidth is measured from one half-power point to the other. How far is each from the axis?
  - answer: exp(-2 * ln(2) * x ^ 2)
    say: You've put the half-power point at the right place. Did the one half get squared?
```

---

The beamwidth runs from one half-power point to the other, so each is half a beamwidth from the axis, and at $x = \tfrac12$ the gain has to be $G_0/2$:

$$\exp\!\left[-a\left(\tfrac12\right)^2\right] = \tfrac12 \quad\Longrightarrow\quad \frac{a}{4} = \ln 2 \quad\Longrightarrow\quad a = 4\ln 2$$

So $G/G_0 = e^{-4\ln 2\,x^2}$, which you could also write as $2^{-4x^2}$.
:::

So with the angles put back, the Gaussian is $G(e) = G_0\exp[-4\ln 2\,(e/\theta_{3\,\text{dB}})^2]$. Now turn the drop into decibels. The loss is $-10\log_{10}(G/G_0)$, and the logarithm of an exponential is easy, since $\log_{10}(\exp(-x)) = -x/\ln 10$. So the loss in decibels is the exponent times $10/\ln 10 = 4.34$. The exponent carries the factor $4\ln 2 = 2.77$, and $4.34 \times 2.77 = 12.0$, which gives the standard formula:

$$L_{\text{point}} \approx 12\left(\frac{e}{\theta_{3\,\text{dB}}}\right)^2\ \text{dB}$$

Check it at the half-power point, $e = \theta_{3\,\text{dB}}/2$, where it gives $12 \times \tfrac14 = 3\,\text{dB}$, as it has to. The more useful reading goes the other way. Point to within a tenth of a beamwidth and you lose $12 \times 0.01 = 0.12\,\text{dB}$. So as a rule, holding the [[pointing-loss]] to a few tenths of a decibel means pointing to within about one *tenth* of a beamwidth.

:::rule[Point to a tenth of a beamwidth]
Voyager's 3.7 m dish at $8.4\,\text{GHz}$ has $\theta_{3\,\text{dB}} \approx 70 \times 0.0357/3.7 \approx 0.7^\circ$, so the spacecraft has to hold its attitude within a small fraction of a degree of the direction to the Earth, and it has done that for decades. A 70 m ground dish has to be pointed to a few thousandths of a degree. High gain means precise pointing. That's why a small dish on a CubeSat is easy to point, while a large one becomes a problem in attitude control (see [spacecraft attitude hardware](lesson:attitude-actuators)).
:::

```problem
id: pointing-loss
level: 2
cases:
  - {D: 3.7, e: 0.1}
  - {D: 3.7, e: 0.2}
  - {D: 3.7, e: 0.3}
  - {D: 34, e: 0.01}
  - {D: 34, e: 0.02}
  - {D: 34, e: 0.03}
  - {D: 70, e: 0.005}
  - {D: 70, e: 0.01}
  - {D: 70, e: 0.015}
params:
  clight: 299792458
derived:
  lam: clight / (8.42e9)
  th: 70 * lam / D
  frac: e / th
  L: 12 * frac ^ 2
prompt: |
  A ${{D}}\,\text{m}$ antenna works at $8.42\,\text{GHz}$ and is mispointed by ${{e}}^\circ$. Using the beamwidth estimate and $L \approx 12\,(e/\theta_{3\,\text{dB}})^2$, how much gain, in dB, does the pointing error cost?
answer: L
unit: dB
tolerance: 0.03
hints:
  - Find the beamwidth first, $\theta_{3\,\text{dB}} = 70\lambda/D$.
solution: |
  Start with the beamwidth. The wavelength is $\lambda = c/f = {{lam:4}}\,\text{m}$, so $\theta_{3\,\text{dB}} = 70 \lambda / D \approx {{th}}^\circ$.

  The error is about {{frac:2}} of a beamwidth, and the loss goes as its square:

  $$L \approx 12\left(\frac{e}{\theta_{3\,\text{dB}}}\right)^2 = 12\left(\frac{ {{e}} }{ {{th}} }\right)^2 = {{L:3}}\,\text{dB}$$
```

```problem
id: dish-against-pointing
level: 3
cases:
  - {fg: 8.4, es: 1}
  - {fg: 32, es: 0.25}
params:
  ei: {choice: [0.4, 0.5, 0.6, 0.8]}
  k1: {range: [0.55, 0.85], step: 0.05}
  k2: {range: [1.2, 1.45], step: 0.05}
  clight: 299792458
derived:
  er: ei * es
  lam: clight / (fg * 1e9)
  cc: 4 * ln(2) * (er / (70 * lam)) ^ 2
  best: 1 / sqrt(cc)
  D1: round(k1 * best, 1)
  D2: round(k2 * best, 1)
  t1: 70 * lam / D1
  t2: 70 * lam / D2
  L1: 12 * (er / t1) ^ 2
  L2: 12 * (er / t2) ^ 2
  up: 20 * log10(D2 / D1)
  more: L2 - L1
  net: up - more
require: [abs(net) > 0.4, D2 > D1]
prompt: |
  A spacecraft far from home can hold its dish on the Earth to within a certain angle $e$ and no better. A bigger dish has more gain, but its beam is narrower, so the same error costs more of it. Let's find out where to stop.
steps:
  - ask: |
      The gain on the axis goes as $D^2$. The beamwidth goes as $1/D$, so the Gaussian that takes off the pointing loss has $D^2$ in its exponent. Together, the gain toward the Earth is $G = K D^2 e^{-cD^2}$, where $K$ and $c$ hold everything that doesn't depend on the size of the dish. Which diameter gives the most?
    lhs: D_{\text{best}}
    answer: 1 / sqrt(c)
    vars: {c: [0.05, 2]}
    catch:
      - {answer: 1 / c, say: "That's the square of the diameter."}
      - {answer: 1 / sqrt(2 * c), say: "Differentiate again. The factor in front is D squared, not D."}
    hints:
      - Differentiate with respect to $D$, or save yourself some work and treat $D^2$ as the variable.
    solution: |
      Call $D^2 = u$. Then $G = K u\,e^{-cu}$, and

      $$\frac{dG}{du} = K e^{-cu}\,(1 - cu) = 0 \quad\Longrightarrow\quad u = \frac1c, \qquad D_{\text{best}} = \frac{1}{\sqrt c}$$

      Below that, a bigger dish helps. Above it, the narrower beam loses more than the area gains.
  - ask: |
      This spacecraft transmits at ${{fg}}\,\text{GHz}$ and its pointing error can reach ${{er}}^\circ$. With a beamwidth of $70^\circ\lambda/D$, what's the best diameter, in meters?
    answer: best
    unit: m
    tolerance: 0.03
    hints:
      - The lesson's Gaussian is $\exp[-4\ln 2\,(e/\theta_{3\,\text{dB}})^2]$. Put the beamwidth in and see what multiplies $D^2$.
    solution: |
      Put $\theta_{3\,\text{dB}} = 70^\circ\lambda/D$ into the Gaussian, and what multiplies $D^2$ is

      $$c = 4\ln 2\left(\frac{e}{70^\circ\lambda}\right)^2 = 2.773 \times \left(\frac{ {{er}} }{70 \times {{lam}} }\right)^2 \approx {{cc}}\,\text{m}^{-2}$$

      with $\lambda = {{lam}}\,\text{m}$. So $D_{\text{best}} = 1/\sqrt{ {{cc}} } \approx {{best:3}}\,\text{m}$.
  - ask: |
      Two dishes are on offer that have flown before, one ${{D1:.1f}}\,\text{m}$ across and the other ${{D2:.1f}}\,\text{m}$, equally efficient. When the pointing is at its worst, how many decibels more does the larger one send toward the Earth than the smaller? Make it negative if the smaller one does better.
    answer: net
    unit: dB
    abs: 0.2
    hints:
      - One of them is below the best size and the other above, so you'll have to work out both.
      - The larger gains $20\log_{10}(D_2/D_1)$ on the axis. What does each lose to pointing?
    solution: |
      On its axis the larger dish is ahead by $20\log_{10}({{D2:.1f}}/{{D1:.1f}}) \approx {{up:.2f}}\,\text{dB}$.

      Their beams are $70 \times {{lam}}/{{D1:.1f}} \approx {{t1}}^\circ$ and $70 \times {{lam}}/{{D2:.1f}} \approx {{t2}}^\circ$ wide, so with $L = 12\,(e/\theta_{3\,\text{dB}})^2$ an error of ${{er}}^\circ$ costs the smaller one ${{L1:.2f}}\,\text{dB}$ and the larger one ${{L2:.2f}}\,\text{dB}$, which is ${{more:.2f}}\,\text{dB}$ more.

      $$ {{up:.2f}} - {{more:.2f}} \approx {{net:.2f}}\,\text{dB}$$

      (The Gaussian flatters the larger dish a little, because a real beam falls off faster this far from its axis.) Even where the larger dish wins, I'd ask what else those kilograms could do. Near the best size the curve is flat, so a dish that's a fifth smaller gives up less than half a decibel and is a good deal easier to point.
```

```problem
id: same-dish-higher-band
type: self
level: 2
prompt: |
  A 34 m ground dish has been receiving at $8.4\,\text{GHz}$, and it points with an error of up to $0.01^\circ$. It's being fitted with a second receiver for $32\,\text{GHz}$. Before the test, the project manager writes in the plan: "Same dish, so by the formula the gain will be $11.6\,\text{dB}$ higher in the new band."

  Write down what you predict the test will show when the pointing is at its worst, with a number, and what you'd want to have improved, and by how much, before the manager's figure could be reached.
rubric:
  - The manager's $20\log_{10}(32/8.4) = 11.6$ dB is right for the gain on the axis
  - The beam shrinks from about 0.074° to about 0.019°, so an error of 0.01° goes from about 0.2 dB of loss to about 3.2 dB, and the improvement is only about 8.6 dB
  - The pointing has to improve to about a tenth of the new beam, 0.002°
  - (Bonus) Errors in the dish's surface matter more at the shorter wavelength too, so the efficiency may drop
solution: |
  I'd predict about $8.6\,\text{dB}$ at worst, and not $11.6$. The manager's figure is right for the gain along the axis: the dish is the same size, so the gain goes as $f^2$, and $20\log_{10}(32/8.4) = 11.6\,\text{dB}$. But the beam gets narrower by the same factor of 3.8 that raises $\pi D/\lambda$.

  At $8.4\,\text{GHz}$, with $\lambda = 3.57\,\text{cm}$, the beam is $70 \times 0.0357/34 \approx 0.074^\circ$ wide, and an error of $0.01^\circ$ costs $12\,(0.01/0.074)^2 \approx 0.2\,\text{dB}$. Nobody would have noticed. At $32\,\text{GHz}$, with $\lambda = 0.937\,\text{cm}$, it's $0.0193^\circ$, the same error is half a beamwidth, and it costs $12\,(0.01/0.0193)^2 \approx 3.2\,\text{dB}$. So $11.6 - 3.2 + 0.2 = 8.6\,\text{dB}$.

  To get within a tenth of a decibel or so of the manager's number the pointing has to come down to a tenth of the new beam, about $0.002^\circ$, five times better than now. I'd also have the surface measured. Bumps that were a small fraction of a 3.6 cm wave are a much larger fraction of a 0.9 cm one, and they come off the efficiency.
```

## Steering a beam with no moving parts

A dish is aimed by turning it, which for a big one means gears, motors and a great deal of steel. A [[phased-array]] is aimed without moving at all. It's a flat sheet of many small antenna elements, each fed through its own phase shifter, and the beam goes wherever the fields from all the elements arrive in step. "In step" is a statement about phases, so the tool for this is the [[phasor|phasor]] of [the complex-numbers lesson](lesson:complex-numbers). A sinusoid is the real part of a turning complex number, $A\cos(\omega t + \varphi) = \text{Re}\,[A e^{j\varphi} e^{j\omega t}]$, and sinusoids of the same frequency add by adding their phasors $Ae^{j\varphi}$ as arrows.

Take the simplest array, $N$ identical elements in a row, a distance $d$ apart, numbered $n = 0, 1, \ldots, N-1$. A receiver far away sits at an angle $\theta$ from broadside, which is the direction straight out of the array, perpendicular to the row. Say the receiver is off toward the end where $n$ increases. It's so far away that the paths from all the elements are parallel. Even so, some of them are shorter than others.

:::think
We want the waves from all the elements to reach a receiver at the angle $\theta_0$ in step. Draw two neighbors and their parallel paths. By how much phase, in radians, must each element lag the one before it?

```formula
lhs: \beta
answer: 2 * pi * d * sin(th0) / lam
vars: [d, th0, lam]
symbols: {th0: \theta_0, lam: \lambda}
catch:
  - answer: 2 * pi * d * cos(th0) / lam
    say: Try it straight ahead, at an angle of zero. There all the paths are the same length. The angle is measured from broadside, not from the row.
  - answer: d * sin(th0)
    say: That's the difference in path, in meters. What phase does a wave go through in that distance?
  - answer: d * sin(th0) / lam
    say: That's the phase in turns. We want it in radians.
```

---

Drop a perpendicular from one element onto its neighbor's path, and you have a right triangle with the spacing $d$ as its longest side. The next element along is nearer to the receiver by the short side, $d\sin\theta_0$. A head start of a whole wavelength is a full turn of phase, $2\pi$, so this one is a phase lead of $2\pi\,d\sin\theta_0/\lambda$. To take the lead away, the element has to start that much late:

$$\beta = \frac{2\pi d}{\lambda}\sin\theta_0$$
:::

That puts the waves in step in one direction. What does the array send in all the others? In a direction $\theta$, element $n$ is nearer to the receiver than element 0 by $n\,d\sin\theta$, which gives it a phase lead of $k\,n\,d\sin\theta$, where $k = 2\pi/\lambda$ is the wavenumber. Against that, we've fed it with a lag of $n\beta$. At the receiver, element $n$'s phasor is then turned by $n(kd\sin\theta - \beta)$, and with every element equally strong, so that each phasor has unit length, the total field is

$$\text{AF}(\theta) = \sum_{n=0}^{N-1} e^{\,j\,n\,(k d \sin\theta - \beta)} = \sum_{n=0}^{N-1} e^{\,j n \psi}, \qquad \psi = k d \sin\theta - \beta$$

AF stands for array factor. Before we sum it, look at what it is: $N$ arrows of unit length, each turned by $\psi$ from the one before. If $\psi = 0$ they all point the same way and add to an arrow of length $N$, as long as it can be. For other values of $\psi$ they fan out around a circle and nearly cancel. So the beam is wherever $\psi = 0$.

For the shape of the beam we need the sum itself. It's a geometric series, each term the one before times $r = e^{j\psi}$, and the way to sum one is to multiply it by $r$ and subtract, which kills every term except the two ends. If $\text{AF} = 1 + r + \cdots + r^{N-1}$, then $r\,\text{AF} - \text{AF} = r^N - 1$, and

$$\text{AF} = \frac{r^N - 1}{r - 1} = \frac{e^{jN\psi} - 1}{e^{j\psi} - 1}$$

We only want its size, and a small trick makes that plain. Take $e^{jN\psi/2}$ out of the numerator and $e^{j\psi/2}$ out of the denominator:

$$\text{AF} = \frac{e^{jN\psi/2}\left(e^{jN\psi/2} - e^{-jN\psi/2}\right)}{e^{j\psi/2}\left(e^{j\psi/2} - e^{-j\psi/2}\right)} = e^{j(N-1)\psi/2}\;\frac{2j\sin(N\psi/2)}{2j\sin(\psi/2)}$$

where each bracket became a sine by [[eulers-formula|Euler's formula]], in the form $e^{jx} - e^{-jx} = 2j\sin x$. The factor in front has magnitude 1 (it only turns the whole sum), and the $2j$'s cancel, so

$$|\text{AF}| = \left|\frac{\sin(N\psi/2)}{\sin(\psi/2)}\right|$$

Check it at $\psi \to 0$. Both sines are small there, $\sin x \approx x$, so the ratio goes to $(N\psi/2)/(\psi/2) = N$, the $N$ lined-up arrows we expected.

:::key[Electronic steering]
The beam points where $\psi = 0$, that is, where $k d \sin\theta_0 = \beta$:

$$\beta = \frac{2\pi d}{\lambda}\sin\theta_0$$

To steer the beam to $\theta_0$, feed each element lagging the one before it by $\beta$. Changing the angle means changing the phase-shifter settings, which takes microseconds instead of seconds.
:::

::figure[Steering by phase. Each element lags its neighbor by the same step $\beta$, so its wavelet has traveled a little less far; the wavelets line up along a tilted wavefront, and the beam leaves at $\theta_0$ from broadside.]{src="figures/antennas-array-steering.svg" alt="A row of eight antenna elements, a distance d apart, each fed through a phase shifter. Each element lags its left-hand neighbor by the same phase step beta, so its wavelet, drawn as an arc, has traveled a little less far. The wavelets touch a common straight wavefront that is tilted, so the beam leaves at the steering angle from broadside, the direction straight out of the array. Between neighbors the wavefront is set back by d times the sine of that angle, which is what the phase step makes up."}

The drawing says the same thing without the algebra. A wavefront leaving at $\theta_0$ is a tilted line, and each element sits a distance $d\sin\theta_0$ nearer to it than the element before. If each element starts its wave a little later than its neighbor, late by the time light takes to cross $d\sin\theta_0$, which is a fraction $d\sin\theta_0/\lambda$ of a cycle and so a phase $\beta$, then all the wavelets touch that line together.

More elements make a narrower beam, just as a bigger dish does. The array's beamwidth is about $51^\circ\,\lambda/(N d\cos\theta_0)$. $Nd$ is the length of the array, so this is the $\lambda/D$ law of the dish with $D = Nd$, with its own number in front, 51° for a row of equally fed elements. The $\cos\theta_0$ is new. Steer the beam off to one side and the array, seen from the direction of the beam, looks shorter, foreshortened to $Nd\cos\theta_0$, and a shorter aperture makes a wider beam. The gain falls by about $\cos\theta_0$ for the same reason, which is why practical arrays limit how far they scan. At 60° the panel looks half its real size.

::widget{name="array-factor"}

```problem
id: phase-step
level: 2
params:
  dl: {choice: [0.4, 0.45, 0.5]}
  th0: {range: [10, 60], step: 5}
derived:
  beta: 360 * dl * sind(th0)
prompt: |
  A linear array has an element spacing of $d = {{dl}}\lambda$. What phase difference between adjacent elements, in degrees, steers the beam to ${{th0}}^\circ$ from broadside?
answer: beta
unit: °
tolerance: 0.02
hints:
  - $\beta = (2\pi d/\lambda)\sin\theta_0$, and a full turn of $2\pi$ is $360^\circ$.
solution: |
  The phase step is $\beta = (2\pi d/\lambda)\sin\theta_0$. We want it in degrees, so write the full turn $2\pi$ as $360^\circ$:

  $\beta = 360^\circ \times \dfrac{d}{\lambda} \times \sin\theta_0 = 360 \times {{dl}} \times \sin({{th0}}^\circ) = {{beta:3}}^\circ$ per element.
```

```problem
id: finish-the-coarse-steps
level: 1
params:
  dl: {choice: [0.4, 0.45, 0.5, 0.55]}
  th0: {range: [15, 55], step: 5}
  q: {choice: [22.5, 45]}
derived:
  full: 360 * dl
  beta: full * sind(th0)
  set: round(beta / q) * q
  sn: set / full
  ang: deg(asin(sn))
  prop: th0 * set / beta
require: [abs(ang - th0) > 1, abs(ang - prop) > 0.45, sn > 0.1, dl * (1 + sn) < 0.98]
prompt: |
  This one is half done, and you finish it.

  A small array on a CubeSat has its elements ${{dl}}\lambda$ apart, and it should send its beam ${{th0}}^\circ$ from broadside. The electronics behind it are cheap: the lag from one element to the next can only be set to a multiple of ${{q}}^\circ$. Where will the beam really go?

  **First,** the lag we'd like, with a full turn written as $360^\circ$:

  $$\beta = 360^\circ \times {{dl}} \times \sin {{th0}}^\circ \approx {{beta:.1f}}^\circ$$

  **Second,** the nearest multiple of ${{q}}^\circ$ is ${{set}}^\circ$, so that's what we set.

  **Third,** find the direction in which the waves are in step with this lag.
answer: ang
unit: °
abs: 0.4
hints:
  - The waves are in step where $360^\circ\,(d/\lambda)\sin\theta$ equals the lag that was set.
solution: |
  The beam goes where the head start of each element just cancels its lag, $360^\circ \times {{dl}} \times \sin\theta = {{set}}^\circ$. So

  $$\sin\theta = \frac{ {{set}} }{360 \times {{dl}} } \approx {{sn}} \quad\Longrightarrow\quad \theta \approx {{ang:.1f}}^\circ$$

  instead of ${{th0}}^\circ$. Whether that matters depends on how wide the beam is. For a small array with a beam 20 or 30 degrees wide, an error of three or four degrees costs only a fraction of a decibel.
```

```problem
id: gain-beam-trade
type: self
level: 2
prompts:
  - |
    A mission planner doubles the diameter of a spacecraft's high-gain dish. In a few sentences, say what happens to (a) the gain in dB, (b) the beamwidth and (c) the pointing requirement, and explain why the extra gain doesn't create any power.
  - |
    Explain why a flat array of the Starlink type can follow a fast-moving LEO satellite with a beam a few degrees wide and no moving parts, while a 70 m deep-space dish needs a precision pointing system even to track a spacecraft that barely moves across the sky.
rubric:
  - (For the doubled dish) Gain scales as $D^2$, so doubling $D$ adds 6 dB (a factor of 4)
  - (For the doubled dish) Beamwidth scales as $1/D$, so it halves, and the pointing must be twice as precise
  - (For the doubled dish) Power is concentrated, not created, because the beam covers a smaller solid angle (gain × beam area is roughly constant)
  - (For the array and the 70 m dish) An array steers by changing phases electronically in microseconds; a very narrow beam needs pointing to thousandths of a degree and a large structure
solution: |
  **If you were asked about the doubled dish.** Doubling $D$ quadruples the gain, which is $+6\,\text{dB}$, and halves the beamwidth, so the pointing tolerance gets twice as tight. The total power radiated hasn't changed. The same watts are squeezed into a beam with a quarter of the solid angle, so the density on the axis is four times higher and the density off the axis is lower.

  **If you were asked about the array and the 70 m dish.** The array steers its beam by changing its phase-shifter settings, which takes microseconds and moves nothing, and a beam a few degrees wide is forgiving. The 70 m dish's beam is hundredths of a degree wide, so the antenna has to be pointed to a small fraction of that. That takes a heavy, stiff structure and precise servomotors, even though the target barely moves.
```

## Grating lobes and real arrays

The arrows line up when $\psi = 0$, but that isn't the only time. They line up again when $\psi = 2\pi$, or $4\pi$, or any whole number of turns, $\psi = 2\pi m$, because then each arrow is turned a full circle from the one before and points the same way again. The array can't tell a full turn from no turn at all. If such a direction exists, the array sends a beam there just as strong as the main one, a [[grating-lobe]]. Where is it? Put $\beta = kd\sin\theta_0$ into $\psi = 2\pi m$ and solve for $\sin\theta$, using $k = 2\pi/\lambda$:

$$kd\sin\theta - kd\sin\theta_0 = 2\pi m \quad\Longrightarrow\quad \sin\theta = \sin\theta_0 + m\,\frac{\lambda}{d}$$

A sine can't go above 1 or below −1, so a grating lobe only exists in real space if this lands between −1 and 1. With the elements close together $\lambda/d$ is large, every $m \neq 0$ throws $\sin\theta$ out of range, and there's no lobe. Spread the elements out and $\lambda/d$ shrinks until one of them gets in. For a beam steered to a positive $\theta_0$ the first to get in is $m = -1$, at $\sin\theta = \sin\theta_0 - \lambda/d$.

:::think
So how far apart can the elements be before that lobe gets in?

```formula
lhs: d_{\max}
answer: lam / (1 + sin(th0))
vars: [lam, th0]
symbols: {th0: \theta_0, lam: \lambda}
catch:
  - answer: lam / (1 - sin(th0))
    say: That's the spacing that lets in the lobe on the other side, m = +1. This one comes in at a sine of −1.
  - answer: lam / sin(th0)
    say: With that spacing the lobe is already at broadside. Where does it first come into sight?
```

---

It stays out as long as $\sin\theta_0 - \lambda/d$ is below −1, which means $\lambda/d > 1 + \sin\theta_0$. Turn both sides over, and the largest spacing is

$$d_{\max} = \frac{\lambda}{1 + \sin\theta_0}$$
:::

Allowing for steering either way, to keep grating lobes out of real space at a scan angle $\theta_0$ we need

$$d < \frac{\lambda}{1 + |\sin\theta_0|}$$

At broadside, $d < \lambda$ is enough. The farther you want to scan, the tighter the condition gets, closing in on $\lambda/2$ as the scan angle approaches 90°, and that's why half a wavelength is the standard spacing.

:::example[A Ku-band array, steered]
An array at $12\,\text{GHz}$ has its elements spaced half a wavelength apart. What phase step steers the beam to $30^\circ$? And how far apart *could* the elements be before a grating lobe appears at that angle?

---

First the wavelength, $\lambda = (3\times10^{8})/(12\times10^{9}) = 0.025\,\text{m}$, or $2.5\,\text{cm}$, so the elements are $d = 1.25\,\text{cm}$ apart and $d/\lambda = 0.5$. The phase step is then

$$\beta = 2\pi \times 0.5 \times \sin 30^\circ = \frac{\pi}{2} = 90^\circ$$

Each element lags the one before it by $90^\circ$, so the lags along the row run $0^\circ, 90^\circ, 180^\circ, 270^\circ$, then $360^\circ$, which is $0^\circ$ again, and the pattern repeats.

For the limit, $d/\lambda < 1/(1 + \sin 30^\circ) = 1/1.5 = 0.667$, so the spacing could go up to $0.667 \times 2.5 = 1.67\,\text{cm}$, and half a wavelength leaves plenty of room at this angle. But ask the same array to reach $60^\circ$ and the limit drops to $\lambda/(1 + 0.866) = 0.536\lambda$, barely above the half wavelength we chose.
:::

The array most people have seen is the Starlink user terminal. The figures I can give for it come from public descriptions and differ between generations of the terminal, so take them as approximate. It's a flat panel about half a meter across, carrying a large array (a thousand elements or more) behind a protective cover called a radome, and it receives in the Ku band, near 10.7 to 12.7 GHz. Its beam is perhaps a few degrees wide, and the dish rule agrees: with a wavelength of about 2.5 cm, $70 \times 0.025/0.5 \approx 3.5^\circ$. That beam is steered electronically to follow a satellite across the sky, which takes a few minutes, and then to hand over to the next one, with no gimbal doing the fine tracking. So that's the answer to the puzzle we started with. The panel doesn't need to turn, because the beam turns, by phase alone.

:::note
One practical catch: a phase shift is not the same as a time delay. The phase step that points the beam at $\theta_0$ is $\beta = (2\pi d/\lambda)\sin\theta_0$, so a fixed $\beta$ points it at a slightly different angle for each wavelength, and the beam of a wide-bandwidth signal "squints", shifting slightly in angle as the frequency varies. Arrays carrying very wide bandwidths use true time delays instead.
:::

```problem
id: grating-limit
level: 2
params:
  th0: {range: [20, 70], step: 5}
derived:
  dmax: 1 / (1 + sind(th0))
prompt: |
  What is the largest element spacing, as a fraction of the wavelength $d/\lambda$, that keeps grating lobes out of real space when a linear array is steered to ${{th0}}^\circ$ from broadside?
answer: dmax
tolerance: 0.02
hints:
  - The first grating lobe to appear, $m = -1$, is at $\sin\theta = \sin\theta_0 - \lambda/d$. It exists if this is $\ge -1$.
solution: |
  The lobe that gets in first is $m = -1$, at $\sin\theta = \sin\theta_0 - \lambda/d$. It lies in real space if $\sin\theta_0 - \lambda/d \ge -1$, which rearranges to $\lambda/d \le 1 + \sin\theta_0$. To keep it out we need the opposite, and turning the fraction over,

  $$\frac{d}{\lambda} < \frac{1}{1 + \sin({{th0}}^\circ)} = {{dmax:3}}$$
```

```problem
id: ghost-beam
level: 3
params:
  ld: {range: [1.15, 1.65], step: 0.05}
  th0: {range: [30, 60], step: 5}
derived:
  sg: ld - sind(th0)
  gh: round(deg(asin(min(sg, 0.99))), 1)
  s0: sind(th0)
  s1: sind(gh)
  ratio: s0 + s1
  lim: ratio - 1
  ans: deg(asin(lim))
require: [sg < 0.96, sg > 0.3]
prompt: |
  A supplier has sent you a flat array antenna for $12\,\text{GHz}$. The data sheet says the beam can be steered $60^\circ$ to either side. On the test range it behaves perfectly when it looks straight ahead. Then you steer it ${{th0}}^\circ$ to the right and find a second beam, about as strong as the first, ${{gh:.1f}}^\circ$ to the *left* of straight ahead.

  The panel is sealed, and the supplier isn't answering. How far to either side can you steer this antenna before a second beam appears?
answer: ans
unit: °
abs: 0.4
hints:
  - What makes an array send a second beam at full strength, and what does the position of that beam depend on?
  - The two directions give you $\lambda/d$, with the angle to the left counted as negative.
solution: |
  A second beam as strong as the first is a grating lobe, which means that the elements are too far apart. We don't know the spacing, but the two beams tell us. The first lobe to come in is at $\sin\theta = \sin\theta_0 - \lambda/d$, and with left counted as negative

  $$\frac{\lambda}{d} = \sin\theta_0 - \sin\theta = \sin {{th0}}^\circ + \sin {{gh:.1f}}^\circ \approx {{ratio}}$$

  The lobe is just out of sight when $\sin\theta_0 - \lambda/d = -1$, so the farthest we can steer is

  $$\sin\theta_0 = \frac{\lambda}{d} - 1 \approx {{lim}} \quad\Longrightarrow\quad \theta_0 \approx {{ans:.1f}}^\circ$$

  To reach the $60^\circ$ on the data sheet, $\lambda/d$ would have to be $1.87$. The frequency wasn't needed, except that it has to be the one the antenna will be used at: at a lower one $\lambda/d$ is larger and the second beam stays away for longer.
```

```problem
id: array-gain
level: 3
params:
  N: {choice: [100, 256, 400, 1000, 1600]}
  eta: {choice: [0.5, 0.6, 0.7]}
  scan: {choice: [0, 30, 45, 60]}
derived:
  G0: eta * pi * N
  cs: cosd(scan)
  Gs: 10 * log10(G0 * cs)
prompt: |
  A flat array has $N = {{N}}$ elements on a half-wavelength grid, so each element takes up an area $\lambda^2/4$ of the panel. Its overall aperture efficiency is $\eta = {{eta}}$. Using $G = 4\pi\eta A/\lambda^2$, and a scan loss that makes the aperture look smaller by a factor $\cos\theta_0$, what is the gain, in dBi, when the beam is steered to ${{scan}}^\circ$ from the normal?
answer: Gs
unit: dBi
tolerance: 0.02
hints:
  - The total area is $A = N\lambda^2/4$. Put it in, and notice that $\lambda$ cancels.
solution: |
  Each element takes $\lambda^2/4$, so the panel's area is $A = N\lambda^2/4$, and at broadside

  $G = 4\pi\eta (N\lambda^2/4)/\lambda^2 = \pi\eta N = {{G0:4}}$.

  Steering to ${{scan}}^\circ$ multiplies the effective area by $\cos\theta_0 = {{cs}}$, so

  $G = {{G0:4}} \times {{cs}}$, which is ${{Gs:3}}\,\text{dBi}$.

  Notice that the frequency never came into it. On a half-wavelength grid the gain depends only on the *number* of elements, which is why arrays are made bigger by adding elements.
```

```problem
id: fewest-elements
level: 3
params:
  G: {range: [30, 35], step: 1}
  th: {choice: [40, 45, 50, 55, 60]}
  eta: {choice: [0.5, 0.6, 0.7]}
derived:
  lam: 2.5
  Gl: 10 ^ (G / 10)
  cs: cosd(th)
  sn: sind(th)
  A: Gl * lam ^ 2 / (4 * pi * eta * cs)
  sp: 1 + sn
  d: lam / sp
  cell: d ^ 2
  N: A / cell
  half: A / (lam / 2) ^ 2
prompt: |
  You're laying out a flat array that will sit on a roof and follow satellites across the sky at $12\,\text{GHz}$, where the wavelength is $2.5\,\text{cm}$. It has to steer as far as ${{th}}^\circ$ from straight up in any direction, and wherever it points it must have a gain of at least ${{G}}\,\text{dBi}$, with no second beam. The panel can be as large as you like. What costs money is the elements, each with its own chip behind it.

  The elements will sit on a square grid that fills the panel, and the panel's efficiency as an aperture is ${{eta}}$. What's the smallest number of elements that will do? (Treat each row of the grid as a linear array.)
answer: N
tolerance: 0.04
hints:
  - In which direction is it hardest to have enough gain? Find the area of panel that takes.
  - Fewer elements on a given area means larger gaps. What stops you from making them larger still?
solution: |
  Two things decide it, the area of the panel and how thinly it can be covered, and both are worst at the edge of the scan.

  First the area. Tilted by ${{th}}^\circ$ the panel looks smaller by $\cos {{th}}^\circ = {{cs}}$, and $G = 4\pi\eta A\cos\theta_0/\lambda^2$ still has to be $10^{ {{G}}/10} \approx {{Gl}}$. So

  $$A = \frac{G\lambda^2}{4\pi\eta\cos\theta_0} = \frac{ {{Gl}} \times 2.5^2}{4\pi \times {{eta}} \times {{cs}} } \approx {{A}}\,\text{cm}^2$$

  Then the spacing. To keep the grating lobe out at ${{th}}^\circ$,

  $$d < \frac{\lambda}{1 + \sin\theta_0} = \frac{2.5}{ {{sp}} } \approx {{d}}\,\text{cm}$$

  Each element then covers ${{d}}^2 \approx {{cell}}\,\text{cm}^2$, and the panel needs ${{A}}/{{cell}} \approx {{N:3}}$ of them. On the usual half-wavelength grid it would have taken about ${{half:3}}$.

  I wouldn't build it right at the limit. The lobe doesn't switch on at one angle, its skirt comes in a little earlier, so a real design gives some of that saving back.
```

:::recap
- Gain says how much an antenna concentrates power: $G = 4\pi A_e/\lambda^2$, which for a dish is $\eta(\pi D/\lambda)^2$. It's quoted in dBi, and it redistributes power without amplifying anything.
- The beamwidth is about $70^\circ\lambda/D$, so $G \approx 30{,}000/(\theta_x\theta_y)$ with the angles in degrees. High gain means a narrow beam and demanding pointing; a pointing error $e$ costs about $12(e/\theta_{3\,\text{dB}})^2$ dB.
- A phased array adds up the phasors of its elements. A phase step $\beta = (2\pi d/\lambda)\sin\theta_0$ per element steers the beam to $\theta_0$ with no moving parts, and more elements make a narrower beam.
- Spacing larger than about $\lambda/(1 + |\sin\theta_0|)$ lets in grating lobes, full-strength copies of the beam, so arrays use spacings of about half a wavelength.
- The next lesson, the [link budget](lesson:link-budget), puts antenna gains, distance and noise together in one calculation.
:::
