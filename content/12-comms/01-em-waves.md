---
id: em-waves
title: Electromagnetic Waves and the Radio Spectrum
summary: Wavelength and frequency, photons, polarization, the named bands and inverse-square spreading, and the decibel arithmetic every radio and laser link is worked out in.
minutes: 34
prereqs:
  - oscillations
objectives:
  - Relate wavelength, frequency and photon energy
  - Name the radio and optical bands used in spaceflight and give the reasons for each
  - Compute the power flux density at a distance from a transmitter
  - Work with power levels in dBW and dBm
terms:
  - electromagnetic-wave
  - wavelength
  - frequency-band
  - polarization
  - power-flux-density
  - decibel-watt
  - atmospheric-window
notes: "Physics background: go quickly from Maxwell to waves and spend the time on engineering conventions:
  band names (L, S, C, X, Ku, Ka, V, optical 1550 nm), dB arithmetic, 1/r² spreading. Widget: spectrum ruler
  with bands, typical uses and atmospheric attenuation."
---

The radio transmitter on Voyager 1 can put out about 23 W, roughly what the light bulb in a refrigerator uses. The spacecraft is now more than 160 times farther from the Sun than the Earth is, and we still receive its signal. There's no single trick behind that. It's the product of a long list of small advantages, each worth a few decibels (a unit we'll get to at the end of this lesson), and the lessons that follow find them one at a time.

Before any of them we need the wave itself, which carries every link we'll study, and the logarithmic arithmetic engineers use to track how much of it survives the distance. You know the physics of waves, so I'll take it quickly and spend the time on the engineers' conventions, which are probably new.

## The wave, in one page

Maxwell's equations in empty space, with no charges or currents anywhere, still have solutions, and the ones that matter here are waves: an electric field and a magnetic field, both across the direction of travel, each one made by the other's change in time. The pair needs nothing else to keep it going, and it moves off at $c = 299{,}792{,}458\,\text{m/s}$. That's an [[electromagnetic-wave|electromagnetic wave]], and radio, light and X-rays are all the same thing at different frequencies.

Take the simplest kind, a sinusoid. Stand at one place and the field there swings back and forth $f$ times a second, which is the frequency, in hertz. Freeze the wave at one instant instead and look along it, and the pattern repeats every $\lambda$ meters, which is the [[wavelength]]. The speed ties the two together. One cycle takes $1/f$ seconds, and in that time the pattern moves on by exactly one wavelength, so $\lambda = c/f$, or

$$c = f\,\lambda$$

For radio there's a form of this worth carrying in your head. A gigahertz is $10^9$ cycles a second, so at 1 GHz the wavelength is $3\times10^8/10^9 = 0.3\,\text{m}$, and everything else scales from there: $\lambda = 30\,\text{cm}/f_{\text{GHz}}$, so 1 GHz is 30 cm and 10 GHz is 3 cm.

Of the two numbers, the wavelength is the one to watch, because it sets the scale of everything geometric in a link: how big an antenna has to be, how wide a beam it makes, how far the wave bends around something in its way.

Quantum mechanics adds one more fact. The energy doesn't arrive smoothly; it comes in photons, each carrying $E = hf$. At $8.4\,\text{GHz}$, the frequency deep-space probes transmit on, that's $(6.626\times10^{-34}\,\text{J·s})(8.4\times10^{9}\,\text{Hz}) = 5.6\times10^{-24}\,\text{J}$ per photon. At $1{,}550\,\text{nm}$, the wavelength of the laser links we'll meet later, a photon carries $1.28\times10^{-19}\,\text{J}$, which is 0.80 eV.

:::think
How many times more energy does a 1,550 nm photon carry than an 8.4 GHz photon? Why might that ratio decide how we count what a receiver hears?

---

Photon energy is proportional to frequency, so the ratio of the energies is just the ratio of the frequencies. The laser's frequency is $c/\lambda = 2.998\times10^{8}/(1.55\times10^{-6}) = 1.934\times10^{14}\,\text{Hz} = 193.4\,\text{THz}$, against $8.4\,\text{GHz}$ for the radio, a ratio of about $2.3\times10^{4}$.

That changes how you should think about the signal. At radio frequencies even a modest signal delivers an enormous number of photons every second, so many that nobody thinks of them one at a time, and it behaves as a smooth classical wave with Gaussian noise added. At optical frequencies each photon is a noticeable lump of energy, and a faint signal is a trickle of individual photons that the receiver counts one by one. That's why the optical-communications lessons measure a signal in photons per bit.
:::

The last property is which way the electric field points, its [[polarization]]. In the simplest wave the field swings back and forth along one fixed line across the direction of travel, and that's *linear* polarization. But the field can also keep a constant length and turn, once per cycle, and that's *circular* polarization, right- or left-handed depending on which way it turns.

Why should anyone care which way the field points? Look at what a receiving antenna does with it. The simplest antenna is a straight wire, a dipole, and it responds only to the part of the electric field that lies along it. If a linearly polarized field makes an angle $\phi$ with the wire, the part along the wire is $E\cos\phi$, and power goes as the square of the field, so the dipole receives a fraction $\cos^2\phi$ of the power it would get if it were lined up. Turn it to $\phi = 90^\circ$ and it receives nothing at all.

::figure[The tip of the electric field, seen looking down the direction of travel, at eight moments in one cycle. A receiving wire turned across a linearly polarized wave can miss it entirely; a circularly polarized wave gives the same power at any angle.]{src="figures/em-waves-polarization.svg" alt="The tip of the electric field vector at eight moments in one cycle, seen looking along the direction of travel. In linear polarization the field swings up and down along one line, so a receiving dipole turned at right angles to it picks up nothing. In circular polarization the field keeps its length and turns once per cycle, so a dipole at any angle receives the same power."}

A circularly polarized field has no such blind angle. It turns through every direction once per cycle, so a dipole at any angle is lined up with it for part of the cycle and crossed with it for part, and what it receives is $\cos^2$ averaged over a whole turn, which is one half. Half the power, whatever the angle. An antenna built to match the circular wave collects all of it.

That's exactly the property a spacecraft wants. Its orientation relative to a ground antenna is never fixed, and if it's tumbling it isn't even steady, but a circularly polarized wave is received equally well however the antenna is turned about its axis. So space links very often use circular polarization. It gives one more thing for free: two circular polarizations of opposite handedness are independent of each other, so a satellite can send two separate streams on the same frequency, one right-handed and one left-handed.

## The bands and their uses

Engineers rarely say "8.4 GHz". They say "X-band". The radio spectrum is divided into named [[frequency-band|bands]], and the letters are a historical convention that the IEEE later wrote into a standard. They don't even run in alphabetical order, so they just have to be learned. The limits below are the IEEE ones, and you'll see slightly different ones quoted. Radio services also keep a band's letter for allocations that stray a little past its limits: the deep-space X-band uplink sits near 7.2 GHz, and satellite TV and Starlink terminals receive their Ku-band from 10.7 GHz up.

| Band | Frequency | Wavelength | Typical space use |
|:--|:--|:--|:--|
| L | 1–2 GHz | 15–30 cm | [GNSS](term:gnss) (GPS L1 at 1.575 GHz), mobile satellite phones |
| S | 2–4 GHz | 7.5–15 cm | Launch-vehicle and small-satellite telemetry and command, near-Earth links |
| C | 4–8 GHz | 3.75–7.5 cm | Older geostationary communications, links that must work through heavy rain |
| X | 8–12 GHz | 2.5–3.75 cm | Deep space (downlink near 8.4 GHz, uplink near 7.2 GHz), Earth observation |
| Ku | 12–18 GHz | 1.7–2.5 cm | Satellite TV and broadband; Starlink user terminals |
| Ka | 27–40 GHz | 0.75–1.1 cm | High-throughput satellites and their [gateways](term:gateway-station), deep space (near 32 GHz) |
| Optical | about 193 THz (1,550 nm) | 1.55 µm | Laser links between satellites and, increasingly, to the ground |

So how does a mission choose one? It's a trade among four things: how much spectrum is available, which is roughly a fixed fraction of the carrier frequency; how big an antenna has to be for a given beam; how much the atmosphere and rain absorb; and who else is already using the band.

The first three move with frequency, so read the table as a slope. Going up in frequency, three things get better. A dish of a fixed diameter makes a narrower beam, because the wave leaving it spreads by an angle of about the wavelength over the diameter, and a narrower beam puts more of the transmitted power where it's wanted (the [antennas lesson](lesson:antennas) puts a number on this). There's more absolute spectrum, because a 1% slice of 30 GHz is 300 MHz wide while a 1% slice of 1.5 GHz is only 15 MHz, twenty times less room for data. And the components get smaller.

Against all that, two things get worse. Rain and cloud absorb more as the frequency rises. And the narrow beam that put the power where you wanted it now has to be pointed more accurately, or it misses.

Those costs are why the low bands are still in use. GPS sits at L-band because a handheld receiver needs a wide-angle antenna and a signal that rain barely touches, and its navigation message needs only a few tens of bit/s, so it doesn't miss the extra spectrum of the higher bands. Rockets, and the small satellites called cubesats, use S-band for telemetry and commands because a small antenna with a wide beam still reaches the ground station while the vehicle is tumbling.

:::rule[The atmospheric window]
The atmosphere is nearly transparent to radio from roughly 1 GHz to about 10 GHz. The quiet region is somewhat wider than that, but this is the range you can count on for a ground link in any weather. Above it, the trouble comes in specific places. Water vapor has an absorption line near 22 GHz, rain attenuation grows quickly above about 10 GHz, and oxygen absorbs strongly around 60 GHz. That last one has a use: a 60 GHz crosslink between satellites can't be heard from the ground. Light in the near infrared gets through a clear sky but is blocked by cloud, so optical ground stations are put at dry sites with clear skies. Because of this [[atmospheric-window]], the ground end of every link comes with two choices, a band and a site.
:::

The laser links use 1,550 nm for a reason that has nothing to do with space. It's the wavelength of telecommunications fiber, so high-quality lasers, modulators and optical amplifiers for it are inexpensive and mature, and at modest powers it's relatively safe for the eye. The short wavelength pays off in the beam: by the same wavelength-over-diameter rule, even an aperture a few centimeters across makes a beam only tens of microradians wide ($1.55\,\mu\text{m}/4\,\text{cm} \approx 40\,\mu\text{rad}$). We come back to lasers in [optical comms](lesson:optical-comms), later in this part.

```problem
id: wavelength-from-band
level: 1
quick: true
params:
  c: 299792458
cases:
  - {band: "L-band (GPS L1)", f: 1.575}
  - {band: "S-band", f: 2.2}
  - {band: "X-band (deep-space downlink)", f: 8.4}
  - {band: "Ku-band", f: 12}
  - {band: "Ka-band (deep-space downlink)", f: 32}
derived:
  lam: c / (f * 1e9) * 100
prompts:
  - |
    A link works in {{band}}, at ${{f}}\,\text{GHz}$. What's its wavelength, in centimeters?
  - |
    Find the free-space wavelength, in cm, of a carrier at ${{f}}\,\text{GHz}$, in {{band}}.
answer: lam
unit: cm
hint: Use $\lambda = c/f$, with $c = 3\times10^{8}\,\text{m/s}$ and $f$ in hertz, not gigahertz. That gives meters, so multiply by 100 at the end.
solution: |
  The wavelength is the speed of light divided by the frequency. Put the frequency in hertz so that the answer comes out in meters, then multiply by 100 to get centimeters:

  $$\lambda = \frac{c}{f} = \frac{2.998\times10^{8}\,\text{m/s}}{ {{f}}\times10^{9}\,\text{Hz}} \times 100\,\frac{\text{cm}}{\text{m}} = {{lam:4}}\,\text{cm}$$

  As a check, the shortcut $30/f_{\text{GHz}}$ cm gives the same answer to within rounding.
```

```problem
id: band-choice
type: self
level: 2
prompts:
  - |
    GPS satellites broadcast at L-band (about 1.2 to 1.6 GHz), while a high-throughput broadband satellite uses Ku and Ka band. Give two reasons for each choice.
  - |
    Why would a small launch vehicle use S-band for telemetry and command, while a high-throughput data relay uses Ka-band? Give two reasons for each.
rubric:
  - Low bands suit small, inexpensive antennas with wide beams and are little affected by rain and cloud
  - Low-rate services need little spectrum, so a low band is enough
  - High bands give narrow beams from a given dish and far more absolute spectrum, which high data rates require
  - The price of high bands is rain fade and tighter pointing
solution: |
  The low bands (L, S) suit services that need wide coverage, simple antennas and reliability in any weather. A handheld receiver or a tumbling rocket can't point a dish, so it needs an antenna with a wide beam, and at these frequencies rain hardly affects the signal. The data rates are low, so the small amount of spectrum available down there is enough.

  The high bands (Ku, Ka) give narrow beams from a given aperture and much more absolute bandwidth, and a high data rate needs that bandwidth. What they cost is rain fade and the need for accurate pointing, which ground terminals and satellites with large antennas can afford.
```

## Spreading

How much of the transmitted power actually reaches a receiver far away? What we want is the [[power-flux-density]] $S$, the power per square meter crossing a surface that faces the source, at a distance $r$. Before working anything out, we know it has to be proportional to the transmitted power, and it has to fall with distance as the wave spreads out.

Take the simplest transmitter there is, one that radiates a power $P_t$ equally in all directions. Nothing real does that, but this *isotropic* source is the reference every real antenna is measured against. Picture the wave going out from it as a series of spherical shells, as in the drawing, and ask how much power crosses each one. Empty space absorbs nothing, and once things are steady, energy can't pile up between one shell and the next, so whatever crosses a small shell also crosses a big one. Every shell carries the same $P_t$, whatever its radius. A shell of radius $r$ has area $4\pi r^2$, and by symmetry the power is shared equally over it, so each square meter gets

$$S = \frac{P_t}{4\pi r^2}$$

::figure[A narrow cone from the source cuts a patch from each shell. The patch at twice the distance has four times the area and the same power goes through it, so each square meter there gets a quarter as much.]{src="figures/em-waves-shells.svg" alt="A point source. Its wave spreads as a series of spherical shells, drawn here in section. A narrow cone from the source cuts a patch of area A from the shell at distance r and a patch of area 4A from the shell at distance 2r. The same power P passes through both patches, so the flux at 2r is a quarter of the flux at r."}

So the flux is the transmitted power divided by the area it's had to cover. The square of $r$ is there because the area of a sphere grows as the square of its size, the $4\pi$ is the solid angle of the whole sphere, and the units come out as watts per square meter. Double the distance and the flux falls to a quarter. Notice that nothing has been absorbed on the way. The same energy is just spread more thinly.

A real antenna sends more power one way than another, so you might worry that the argument is lost. It isn't, because it never needed the power to be the same in every direction. It works just as well inside any narrow cone from the source, which is what the drawing shows, and that's all the [antennas lesson](lesson:antennas) will need.

At the far end, a receiving antenna collects the flux that falls on its effective area $A_e$, so the power it captures is $S\,A_e$. This inverse-square spreading is the largest loss in every space link.

```problem
id: flux-symbolic
type: expression
level: 1
vars: {P: [1, 100], r: [1000, 1000000]}
prompt: |
  Write an expression for the power flux density $S$ at a distance `r` from an isotropic transmitter of power `P` (type `pi` for $\pi$).
answer: P / (4 * pi * r^2)
answerTex: \frac{P}{4\pi r^2}
solution: |
  The transmitter sends its power $P$ out equally in all directions, so by the time it's a distance $r$ away it's spread over a sphere of area $4\pi r^2$. The flux is the power divided by that area, $S = P/(4\pi r^2)$.
```

## The decibel

The numbers are getting awkward. A satellite at geostationary height putting 100 W into an isotropic antenna lands several times $10^{-15}\,\text{W/m}^2$ on the ground (we'll work it out below), and a real link is a long chain of gains and losses like that, all multiplied together. Engineers take logarithms instead, so that they only have to add.

The unit is the [[decibel]], which puts a ratio of two powers on a logarithmic scale:

$$\text{ratio in dB} = 10\log_{10}\frac{P_2}{P_1}$$

You may have met it in [the filters lesson](lesson:ac-impedance-filters), measuring how much a filter cuts. Why the 10 in front? The original unit, the bel (after Alexander Graham Bell), was the plain base-10 logarithm of the ratio, so a factor of 10 was one bel. That proved too coarse, and the decibel is a tenth of a bel, which is where the factor of 10 comes from.

A decibel figure is a ratio, so to state an absolute power you need something to compare it with. Divide by a reference power first and the ratio becomes a level. With 1 W as the reference the unit is the [[decibel-watt|dBW]]; with 1 mW it's the dBm. A watt is a thousand milliwatts, and $10\log_{10}1{,}000 = 30$, so $0\,\text{dBW} = 1\,\text{W} = 30\,\text{dBm}$.

Since the log of a product is the sum of the logs, the chain of gains and losses becomes a column of numbers to add. Four anchors are enough to do most of it in your head:

| Ratio | dB |
|:--:|:--:|
| 2 | +3 (3.01) |
| 10 | +10 |
| 4 | +6 |
| 1/2 | −3 |

And they aren't really four facts. The first is $10\log_{10}2 = 3.01$, which everyone rounds to 3. Four is two times two, so it's $3 + 3 = 6$. A half is two turned upside down, and the log of a reciprocal is minus the log, so it's $-3$. Everything else is built from them in the same way. Twenty watts is $2\times 10$ watts, so it's $3 + 10 = 13\,\text{dBW}$, and a thousandth of a watt is $10^{-3}$, which is $-30\,\text{dBW}$.

Now put the spreading law into decibels. The flux goes as $1/r^2$, and the logarithm turns the square into a factor of 2 out in front:

$$10\log_{10}\frac{1}{r^2} = -20\log_{10} r$$

So the spreading loss grows as $20\log_{10} r$, and the 20 instead of 10 is the inverse square showing through.

:::think
A spacecraft is at 1.5 AU and its signal is just strong enough to be received. It moves out to 3 AU with nothing else changed. By how many dB does the received power fall? What if it goes to 15 AU?

---

From 1.5 to 3 AU the distance doubles, and that costs $20\log_{10}2 = 6\,\text{dB}$, a factor of 4 in power. From 1.5 to 15 AU is a factor of ten in distance, so it costs $20\log_{10}10 = 20\,\text{dB}$, a factor of 100 in power.

Only the ratio of the distances mattered, never where the spacecraft started, so every doubling of distance costs 6 dB and every factor of ten costs 20 dB, wherever you begin.
:::

:::example[A geostationary downlink]
A satellite transmits $100\,\text{W}$ through an isotropic antenna toward the ground, which lies $35{,}786\,\text{km}$ directly below it at geostationary altitude. What flux reaches the ground, in dBW/m²?

---

First in watts per square meter, straight from the spreading formula, with the distance in meters:

$$S = \frac{100}{4\pi\,(3.5786\times10^{7})^2} = 6.2\times10^{-15}\,\text{W/m}^2$$

Now the same thing in decibels. Taking $10\log_{10}$ of $P_t/(4\pi r^2)$ splits it into one term for each factor. The power gives a plus, the $4\pi$ a minus, and the $r^2$ gives minus 20 times the log of the distance:

$$
\begin{aligned}
10\log_{10}100 &= +20\,\text{dBW}\\
-10\log_{10}(4\pi) &= -11.0\,\text{dB}\\
-20\log_{10}(3.5786\times10^{7}) &= -151.1\,\text{dB}
\end{aligned}
$$

Add the column and $S = -142.1\,\text{dBW/m}^2$, which agrees with the direct calculation, since $10\log_{10}(6.2\times10^{-15}) = -142.1$. If the power or the distance changes, only one line changes, and the link budgets later in this part are laid out the same way.

A real satellite concentrates its power with a directional antenna, so the actual flux on the ground is higher than this. The antennas lesson shows by how much.
:::

```problem
id: watts-to-dbm
level: 1
quick: true
params:
  P: {log: [0.01, 3000], sig: 2}
derived:
  dbw: 10 * log10(P)
  dbm: dbw + 30
prompt: |
  A radio transmits ${{P}}\,\text{W}$. What's that in dBm?
answer: dbm
unit: dBm
abs: 0.2
hint: First find $10\log_{10}P$, which is the power in dBW, then add 30 to move the reference from 1 W to 1 mW.
solution: |
  Start with the power measured against one watt: $10\log_{10}({{P}}) = {{dbw:3}}\,\text{dBW}$. Now change the reference. One watt is 1,000 mW, which is $+30\,\text{dB}$ relative to 1 mW, so the same power reads 30 dB higher when it's measured against a milliwatt:

  $${{dbw:3}} + 30 = {{dbm:3}}\,\text{dBm}$$
```

```problem
id: flux-density
level: 2
params:
  P: {range: [5, 200], step: 5}
  r: {choice: [550, 2000, 35786, 384400]}
derived:
  S: P / (4 * pi * (r * 1000)^2)
  dB: 10 * log10(S)
prompt: |
  An isotropic transmitter radiates ${{P}}\,\text{W}$. What's the power flux density at a distance of ${{r}}\,\text{km}$? Give the answer in dBW/m².
answer: dB
unit: dBW/m²
abs: 0.3
hints:
  - Convert the distance to meters before you square it.
  - Find $S = P/(4\pi r^2)$ in W/m² first, then take $10\log_{10}$ of it.
solution: |
  Put the distance in meters, ${{r}}\times10^{3}\,\text{m}$, and the spreading formula gives the flux in watts per square meter:

  $$S = \frac{ {{P}} }{4\pi\,( {{r}}\times10^{3} )^2} = {{S:3}}\,\text{W/m}^2$$

  In decibels, measured against 1 W/m²:

  $$10\log_{10}S = {{dB:4}}\,\text{dBW/m}^2$$

  You'd get the same by adding the three terms in dB, as in the geostationary example.
```

```problem
id: spreading-loss-db
level: 2
params:
  r1: {range: [1, 3], step: 0.5}
  r2: {range: [4, 12], step: 0.5}
derived:
  loss: 20 * log10(r2 / r1)
  n1: floor(log2(r2 / r1))
  n2: n1 + 1
prompt: |
  A probe's received power falls as $1/r^2$. By how many dB does it drop when the probe moves from ${{r1}}\,\text{AU}$ to ${{r2}}\,\text{AU}$ from the receiver, with everything else unchanged?
answer: loss
unit: dB
abs: 0.15
hint: The power falls by the factor $(r_2/r_1)^2$, and the dB value of a power ratio is $10\log_{10}$ of it.
solution: |
  The power goes as $1/r^2$, so it falls by the square of the distance ratio. Take $10\log_{10}$ of that, and the square comes out in front of the logarithm as a factor of 2:

  $$10\log_{10}\!\left(\frac{ {{r2}} }{ {{r1}} }\right)^{2} = 20\log_{10}\!\left(\frac{ {{r2}} }{ {{r1}} }\right) = {{loss:3}}\,\text{dB}$$

  We can check this against the anchors. Each doubling of distance costs 6 dB, and ${{r2}}/{{r1}}$ lies between ${{n1}}$ and ${{n2}}$ doublings, so the loss should land between ${{n1}}$ and ${{n2}}$ times 6 dB.
```

```problem
id: dish-received-power
level: 3
params:
  P: {range: [10, 50], step: 5}
  rAU: {range: [20, 200], step: 10}
  D: {choice: [34, 70]}
derived:
  r: rAU * AU
  S: P / (4 * pi * r^2)
  A: 0.6 * pi * D^2 / 4
  Pr: S * A
  Sdb: 10 * log10(S)
  Adb: 10 * log10(A)
  dB: 10 * log10(Pr)
prompt: |
  A deep-space probe radiates ${{P}}\,\text{W}$ equally in all directions (an unrealistic isotropic antenna; a real antenna adds gain). A ${{D}}\,\text{m}$ ground dish with an aperture efficiency of 0.6 (its effective area is 0.6 of its physical area) collects the signal from ${{rAU}}\,\text{AU}$ away. What power does it receive, in dBW?
answer: dB
unit: dBW
abs: 0.4
hints:
  - Find the flux first, with $r$ in meters ($1\,\text{AU} = 1.496\times10^{11}\,\text{m}$). The dish's effective area is then $0.6\,\pi D^2/4$.
  - You can add the dB values of the flux and the area instead of multiplying watts.
solution: |
  First the flux arriving at the Earth. Put the distance in meters, $r = {{rAU}}\times1.496\times10^{11}\,\text{m}$, and $S = P/(4\pi r^2)$ gives ${{S:3}}\,\text{W/m}^2$, or ${{Sdb:.2f}}\,\text{dBW/m}^2$.

  Next the area that collects it. The dish's physical area is $\pi D^2/4$, and only 0.6 of that is effective, so $A_e = 0.6\,\pi ({{D}})^2/4 = {{A:4}}\,\text{m}^2$, or ${{Adb:.2f}}\,\text{dB}$ relative to 1 m².

  The received power is the flux times the effective area, and in decibels a product is a sum:

  $$P_r = S A_e \;\Rightarrow\; {{Sdb:.2f}} + {{Adb:.2f}} \approx {{dB:4}}\,\text{dBW}$$

  That's a vanishingly small power, far below a picowatt. It's the reason deep-space receivers are built to be the quietest in the world, and the reason a real spacecraft concentrates its power into a beam.
```

:::recap
- A wave obeys $c = f\lambda$, and each photon carries $hf$, so an optical photon carries about $2\times10^4$ times the energy of an X-band photon.
- The band letters (L, S, C, X, Ku, Ka) and optical 1,550 nm trade beam width, available spectrum, atmospheric loss and pointing difficulty. Higher bands give narrower beams and more spectrum, at the price of rain fade and harder pointing.
- Isotropic spreading gives $S = P_t/(4\pi r^2)$, and every doubling of distance costs 6 dB.
- Decibels turn multiplication into addition. A ratio is $10\log_{10}$ of the power ratio; dBW is relative to 1 W, dBm to 1 mW, and $0\,\text{dBW} = 30\,\text{dBm}$.
- Next comes [what bandwidth means](lesson:signals-bandwidth), and after it how much information a channel can carry.
:::
