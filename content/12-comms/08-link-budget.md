---
id: link-budget
title: The Link Budget
summary: Adding up every gain and loss between transmitter and receiver, in decibels, to find whether the bits arrive and how fast they can come.
minutes: 95
prereqs:
  - antennas
  - channel-capacity
exercises:
  - antennas
  - channel-capacity
objectives:
  - Derive the Friis transmission equation, and say what distance, frequency and dish size do to the received power
  - Build a link budget from EIRP to $E_b/N_0$, and work out its margin and the highest data rate
  - Run a budget backward, from the data that must get through to a dish or a transmitter
  - Say which term of a budget is cheapest to improve, and which is at fault when a link falls short
practice:
  - finish-the-ground-dish
  - full-budget
  - mars-near-and-far
  - dish-or-amplifier
  - power-for-the-pass
  - weak-since-tuesday
  - higher-band-higher-loss
terms:
  - link-budget
  - friis-equation
  - eirp
  - free-space-path-loss
  - g-over-t
  - link-margin
  - carrier-to-noise-density
notes: "Three worked budgets: LEO downlink, GEO broadcast, Voyager 1 at ~160 AU (≈ 160 bit/s into a 70 m
  dish). Widget: full link-budget calculator with presets, showing a dB waterfall chart. Widget link-budget-calculator (comms)."
---

A small Earth-observation satellite passing 1,700 km from a ground station can send it 100 million bits every second. Voyager 1, more than 160 times farther from the Sun than the Earth is, sends 160.

The gap in distance is far bigger than the gap in rate. Voyager is about 14 million times farther away, and a radio signal thins out as the square of the distance, so on that account alone the power arriving from it is weaker by a factor of about $2\times10^{14}$. Nobody can build a dish $10^{14}$ times bigger to make up for that.

Both links work all the same, and both are designed with the same piece of bookkeeping, a [[link-budget]]. It lists every gain and every loss between the transmitter's bits and the receiver's decoder, in decibels, so that the whole chain becomes a sum. Its last line is one number, the margin. If it's positive the bits arrive, and if it's negative something has to be redesigned. We have every piece of it from the last four lessons, and by the end we'll be able to account for that factor of $2\times10^{14}$, decibel by decibel.

## Friis: spreading, then catching

We want the power that arrives at the receiver, and it's easiest to get in two steps: how thinly the transmitter's power has been spread by the time it arrives, and how much of that thin flow the receiving antenna catches.

The spreading is geometry. Picture an antenna that radiates equally in every direction, an isotropic one, putting out $P_t$ watts. At a distance $d$ that power is spread evenly over a sphere of area $4\pi d^2$, so each square meter of the sphere gets $P_t/4\pi d^2$ watts. A real antenna doesn't spread its power evenly. It sends more along its beam and less everywhere else, and its gain $G_t$ is, by definition, the factor by which it beats the isotropic antenna along the beam. So at distance $d$ along the beam, the power crossing each square meter, the flux density, is

$$S = \frac{P_t\,G_t}{4\pi d^2}$$

in watts per square meter.

The catching is just as easy to picture. A receiving antenna acts like a patch of area held up across the flow: it collects the power falling on its [[effective-aperture]] $A_e$, and no more, so it takes in $P_r = S\,A_e$. And in [the antenna lesson](lesson:antennas) we found that an antenna's aperture is tied to its gain by the wavelength,

$$A_e = \frac{G_r\lambda^2}{4\pi}$$

The figure shows both steps.

::figure[Spreading, then catching. The beam's power is spread over part of a sphere of area $4\pi d^2$; the receiving dish intercepts only the patch of area $A_e$ that it holds across the flow.]{src="figures/link-budget-spread-catch.svg" alt="A transmitting antenna on the left sends its beam outward; at distance d the power is spread over part of a sphere of area 4 pi d squared, giving a flux density S equal to the transmitter's power times its antenna's gain, over 4 pi d squared. A receiving dish on the sphere at the right intercepts a small patch, its effective aperture, and collects S times that area."}

:::think
Put the two steps together: multiply the flux density by the aperture, and tidy up.

```formula
lhs: P_r
answer: Pt * Gt * Gr * (lam / (4 * pi * d)) ^ 2
vars: [Pt, Gt, Gr, lam, d]
symbols: {Pt: P_t, Gt: G_t, Gr: G_r, lam: \lambda}
catch:
  - answer: Pt * Gt * Gr * lam ^ 2 / (4 * pi * d ^ 2)
    say: Count the factors of 4π. The sphere brings one, and the aperture brings another.
  - answer: Pt * Gt / (4 * pi * d ^ 2)
    say: That's the flux density, in watts per square meter. How many square meters does the receiver catch?
```

---

Multiply, then gather the two factors of $4\pi$ in the denominator and put the $\lambda^2$ over the $d^2$:

$$P_r = \frac{P_t G_t}{4\pi d^2}\cdot\frac{G_r\lambda^2}{4\pi} = P_t\,G_t\,G_r\,\frac{\lambda^2}{(4\pi)^2 d^2} = P_t\,G_t\,G_r\left(\frac{\lambda}{4\pi d}\right)^2$$

Apart from the power and the two gains, what's left over is the bracket $\lambda/4\pi d$, squared. A wavelength divided by a distance has no units, so it's a pure number, and when the distance is many kilometers and the wavelength a few centimeters it's a very small one.
:::

How small? Take an X-band link at 8.2 GHz, where the wavelength is $c/f = 3.66\,\text{cm}$, over 1,700 km:

$$\frac{\lambda}{4\pi d} = \frac{0.0366\,\text{m}}{4\pi\times1.7\times10^{6}\,\text{m}} \approx 1.7\times10^{-9}$$

The received power carries the square of that, about $3\times10^{-18}$. Notice how neatly the equation has sorted itself out: everything about the antennas is in the two gains, and everything about the geometry is in that one dimensionless bracket. This is the [[friis-equation|Friis transmission equation]], published by Harald Friis of Bell Labs in 1946 (he wrote it with the two antennas' apertures where we have their gains, which comes to the same thing), and the inverse of the squared bracket, $(4\pi d/\lambda)^2$, is the [[free-space-path-loss]] $L_{fs}$.

In practice link engineers work in decibels, with distances in kilometers and frequencies in gigahertz, so let's put the path loss in that form. Write $\lambda = c/f$:

$$L_{fs} = \left(\frac{4\pi d}{\lambda}\right)^2 = \left(\frac{4\pi d f}{c}\right)^2$$

Now take ten times its logarithm. The square comes out in front as a factor of 2, which turns each 10 into a 20, and the logarithm of a product splits into a sum:

$$10\log_{10}L_{fs} = 20\log_{10}d + 20\log_{10}f + 20\log_{10}\frac{4\pi}{c}$$

That's with $d$ in meters and $f$ in hertz. To switch to kilometers and gigahertz, write $d = 10^3\,d_\text{km}$ and $f = 10^9\,f_\text{GHz}$. The powers of ten come out of the first two logarithms and get swept into the constant, which becomes

$$20\log_{10}\frac{4\pi\times10^{3}\times10^{9}}{2.998\times10^{8}} = 20\log_{10}\left(4.192\times10^{4}\right) = 92.45$$

So the odd-looking 92.45 carries no physics beyond $4\pi/c$ and our choice of units.

:::key[The Friis transmission equation]
$$P_r = P_t\,G_t\,G_r\left(\frac{\lambda}{4\pi d}\right)^2$$

The factor $(4\pi d/\lambda)^2$ is the free-space path loss $L_{fs}$. In decibels, with $d$ in km and $f$ in GHz:

$$L_{fs} = 92.45 + 20\log_{10}d_{\text{km}} + 20\log_{10}f_{\text{GHz}}\quad[\text{dB}]$$
:::

Now let's read it. Double the distance and the loss goes up by $20\log_{10}2$, which is 6 dB: the inverse-square law, in decibels. Double the frequency and it goes up another 6 dB, and that term is easy to misread as a penalty for high frequencies, as though space soaked up more of the signal. Nothing here is absorbed. The $\lambda^2$ came from the receiving antenna's aperture, $G_r\lambda^2/4\pi$, so if you hold the *gain* fixed while you raise the frequency, the aperture has to shrink as $\lambda^2$, and a smaller patch catches less of the flow.

But real dishes keep their *size*, not their gain. A dish of diameter $D$ and efficiency $\eta$ has, from the antenna lesson,

$$G = \eta\left(\frac{\pi D}{\lambda}\right)^2$$

:::think
Put a dish at each end, one $D_t$ across and the other $D_r$, and take both efficiencies as 1 to save writing. What does the Friis equation say now?

```formula
lhs: P_r
answer: Pt * (pi * Dt * Dr / (4 * lam * d)) ^ 2
vars: [Pt, Dt, Dr, lam, d]
symbols: {Pt: P_t, Dt: D_t, Dr: D_r, lam: \lambda}
catch:
  - answer: Pt * (pi * Dt * Dr / (4 * d)) ^ 2
    say: The wavelength doesn't cancel altogether. Each gain has it squared underneath, and there are two of them.
  - answer: Pt * (pi * Dt * Dr * lam / (4 * d)) ^ 2
    say: Count the wavelengths again. The path loss puts two on top, and the gains put four underneath.
```

---

Put both gains into $P_r = P_tG_tG_r(\lambda/4\pi d)^2$. Everything is squared, so it all goes into one bracket:

$$P_r = P_t\left(\frac{\pi D_t}{\lambda}\cdot\frac{\pi D_r}{\lambda}\cdot\frac{\lambda}{4\pi d}\right)^2 = P_t\left(\frac{\pi D_t D_r}{4\lambda d}\right)^2$$

The wavelength has ended up *underneath*. Between two dishes of a given size, the shorter wave delivers more.
:::

You can also see it by counting. At a fixed $D$ a dish's gain grows as $1/\lambda^2$, which is $f^2$. With a dish at each end that's two factors of $f^2$ against the one in the path loss, and the received power rises as $f^2$ overall. That's why deep-space missions have moved from S-band to X-band and then to Ka-band.

The path losses themselves are enormous: 175 dB over the 1,695 km of the X-band link we'll budget below, at 8.2 GHz, which is a factor of $3\times10^{17}$, and 318.5 dB out to 160 AU at 8.4 GHz.

```problem
id: fspl
level: 1
quick: true
params:
  d: {log: [500, 400000], sig: 2}
  fg: {choice: [2.2, 8.4, 12, 20, 32]}
derived:
  a: 20 * log10(d)
  b: 20 * log10(fg)
  L: 92.45 + a + b
prompt: |
  What is the free-space path loss, in dB, over ${{d}}\,\text{km}$ at ${{fg}}\,\text{GHz}$?
answer: L
unit: dB
abs: 0.55
hints:
  - The decibel form takes the distance in kilometers and the frequency in gigahertz just as they are, $L = 92.45 + 20\log_{10}d_{\text{km}} + 20\log_{10}f_{\text{GHz}}$.
solution: |
  The decibel form of the path loss wants the distance in kilometers and the frequency in gigahertz, which is how they're given, so they go straight in. Each gets a 20 rather than a 10 because the loss goes as the square of both:

  $$L = 92.45 + 20\log_{10}({{d}}) + 20\log_{10}({{fg}}) = 92.45 + {{a:.2f}} + {{b:.2f}} \approx {{L:4}}\,\text{dB}$$
```

```problem
id: freq-choice
level: 2
params:
  f1: {choice: [2.2, 8.4, 12]}
  f2: {choice: [20, 26, 32]}
derived:
  dgain: 20 * log10(f2 / f1)
prompt: |
  A link uses a dish of fixed size at each end, with the same efficiency and the same distance. If the carrier moves from ${{f1}}\,\text{GHz}$ to ${{f2}}\,\text{GHz}$, by how many dB does the received carrier power $C$ change? (Ignore the atmosphere, rain, pointing and noise.)
answer: dgain
unit: dB
abs: 0.2
hints:
  - Both gains go as $f^2$, and the path loss goes as $f^2$ the other way. How many factors of $f^2$ are left over?
solution: |
  Count the factors of frequency. The dishes keep their size, so each gain, $G = \eta(\pi D/\lambda)^2$, goes up as $1/\lambda^2$, which is $f^2$. The path loss $L_{fs} = (4\pi d f/c)^2$ goes as $f^2$ too, but it divides the power instead of multiplying it. So

  $$C \propto \frac{f^2 \times f^2}{f^2} = f^2$$

  and in decibels the change is

  $$\Delta C = 20\log_{10}\frac{f_2}{f_1} = 20\log_{10}\frac{ {{f2}} }{ {{f1}} } = {{dgain:3}}\,\text{dB}$$

  In practice you don't get all of that. Rain and the atmosphere take more at Ka-band and above, which eats into the gain, and the narrower beams need better pointing.
```

```problem
id: higher-band-higher-loss
type: self
level: 2
prompt: |
  A deep-space mission with a dish on the spacecraft and a dish on the ground is choosing between $8.4\,\text{GHz}$ and $32\,\text{GHz}$. A colleague has looked up the path loss and writes: "At $32\,\text{GHz}$ the path loss is $11.6\,\text{dB}$ higher, so we'd receive less than a tenth of the power. We should stay with the lower band."

  Write the reply. Say how the received power would really change and why the path loss misleads, describe a link for which the colleague would be right, and name two things you'd check before you committed to the higher band.
rubric:
  - With dishes of fixed size at both ends the received power goes up by 11.6 dB, because each gain rises by 11.6 dB and the path loss takes only one of them back
  - The frequency in the path loss comes from holding the receiving antenna's gain fixed, which makes its aperture shrink. Nothing is absorbed on the way
  - The colleague is right when both gains are fixed, for example when both antennas have to cover a wide angle
  - Checks two of rain and atmosphere, noise temperature, pointing with the narrower beams, surface accuracy of the dishes, the power and efficiency of the transmitter in the new band
solution: |
  With the same two dishes we'd receive $11.6\,\text{dB}$ *more* at $32\,\text{GHz}$, about 14 times the power. It's true that the path loss rises by $20\log_{10}(32/8.4) = 11.6\,\text{dB}$. But a dish of a given size has a gain that goes as $f^2$, so each of the two gains rises by $11.6\,\text{dB}$ as well. That's two up and one down.

  The name "path loss" is what misleads. Space doesn't absorb the higher frequency. The $f^2$ in it is there because the formula compares antennas of equal gain, and an antenna of a given gain gets smaller as the wavelength does, so it catches less.

  You'd be right about two antennas whose gain can't change. Think of a small satellite that tumbles, talking to a handheld set: both have to listen in nearly all directions, so both have a gain near 1 whatever the band, and there the lower frequency wins by the full $11.6\,\text{dB}$.

  Before committing I'd check the weather at the station, because rain and wet air cost several decibels at $32\,\text{GHz}$ and add noise as well, and I'd check the pointing, because both beams get 3.8 times narrower. After that I'd ask how much power we can get from a transmitter in that band.
```

```problem
id: friis-expression
type: expression
level: 2
vars: {Pt: [1, 100], Gt: [1, 1000], Gr: [1, 100000], lam: [0.01, 0.2], d: [1000, 100000]}
symbols: {Pt: P_t, Gt: G_t, Gr: G_r, lam: \lambda}
lhs: P_r
catch:
  - {answer: Pt * Gt * Gr * lam ^ 2 / (4 * pi * d ^ 2), say: "Count the factors of 4π. The sphere brings one, and the aperture brings another."}
  - {answer: Pt * Gt * Gr * (4 * pi * d / lam) ^ 2, say: "That bracket is the path loss, and a loss divides."}
prompt: |
  Write the Friis equation for the received power $P_r$ in terms of the transmit power $P_t$, the gains $G_t$ and $G_r$ as plain ratios (not in dB), the wavelength $\lambda$ and the distance $d$.
answer: Pt * Gt * Gr * (lam / (4 * pi * d)) ^ 2
answerTex: P_t\,G_t\,G_r\left(\frac{\lambda}{4\pi d}\right)^2
solution: |
  Do it in the two steps. Spreading over a sphere, with the transmitting antenna's gain concentrating the power along the beam, gives a flux density $P_tG_t/4\pi d^2$. A receiving antenna of gain $G_r$ catches whatever falls on its effective aperture, $G_r\lambda^2/4\pi$. Multiply the two, and the two factors of $4\pi$ and the $\lambda^2/d^2$ gather into one bracket:

  $$P_r = P_t\,G_t\,G_r\left(\frac{\lambda}{4\pi d}\right)^2$$
```

## The ledger: from EIRP to margin

Now we put the whole chain together, in the order the signal travels it: out of the transmitter, across the gap, into the receiver, and then up against the noise.

Start at the transmitter. Its power and its antenna's gain always turn up together, as a product, so it's handy to roll them into one number, the [[eirp|EIRP]] or effective isotropic radiated power: the power an isotropic antenna would have to radiate to give the same flux density along the beam. In decibels the product is a sum, less whatever the cable and feed lose on the way to the antenna:

$$\text{EIRP} = P_t + G_t - L_t\quad[\text{dBW}]$$

Here $P_t$ is in dBW (decibels relative to one watt), $G_t$ is in dBi, and $L_t$ is the feed and line loss in dB. A 5 W transmitter is $10\log_{10}5 = 7\,\text{dBW}$. Feed it through a line that loses 1 dB into an 8 dBi antenna and the EIRP is $7 + 8 - 1 = 14\,\text{dBW}$, which is to say that along its beam it looks like an isotropic radiator of 25 W.

Next, the gap. Take ten times the logarithm of the Friis equation, $P_r = P_t G_t G_r/L_{fs}$, and the product turns into a sum:

$$P_r = P_t + G_t + G_r - L_{fs}\quad[\text{dBW}]$$

The first two terms, less the line loss, are the EIRP. Friis knows only about spreading through empty space, so we add a term $L_{\text{other}}$ for everything else a real link loses: absorption in the atmosphere, rain, error in pointing the antennas, a mismatch between their polarizations, and the modulation, since a real modulator and demodulator fall a decibel or two short of ideal ones (that's called implementation loss). What arrives at the receiver is the carrier power. It's the $P$ of [the capacity lesson](lesson:channel-capacity), but link engineers write it $C$, so from here on $C$ is a power and no longer a capacity:

$$C = \text{EIRP} - L_{fs} - L_{\text{other}} + G_r\quad[\text{dBW}]$$

Now the noise, from the same lesson. Every warm thing the antenna looks at, and every warm conductor in the receiver, adds random noise, and the noise power in each hertz of bandwidth, the noise spectral density, is

$$N_0 = k\,T_{\text{sys}}$$

where $k$ is Boltzmann's constant and $T_{\text{sys}}$ is the *system noise temperature*, which lumps together the sky, the antenna and the electronics behind it. In decibels $10\log_{10}k = -228.6\,\text{dBW/K/Hz}$, so

$$N_0 = -228.6 + 10\log_{10}T_{\text{sys}}\quad[\text{dBW/Hz}]$$

What decides whether the signal can be read is how strong it is compared with the noise, so we divide $C$ by $N_0$. In decibels, dividing is subtracting:

$$\frac{C}{N_0} = \left(\text{EIRP} - L_{fs} - L_{\text{other}} + G_r\right) - \left(-228.6 + 10\log_{10}T_{\text{sys}}\right)$$

Open the second bracket and two things happen. The $-228.6$ flips to $+228.6$. And the $-10\log_{10}T_{\text{sys}}$ lands right next to $G_r$, which is convenient, because both describe the receiving station and we can keep them together as one number, $G_r/T_{\text{sys}}$. That gives the [[carrier-to-noise-density]],

$$\frac{C}{N_0} = \text{EIRP} - L_{fs} - L_{\text{other}} + \frac{G_r}{T_{\text{sys}}} + 228.6\quad[\text{dB-Hz}]$$

measured in dB-Hz because watts divided by watts per hertz leaves hertz.

That $G_r/T_{\text{sys}}$, written [[g-over-t|G/T]] and quoted in dB/K (the gain in dBi minus the temperature in dBK), packs the whole sensitivity of a receiving station into one figure. You raise it with a bigger dish, which raises $G$, or with a better amplifier, which lowers $T$.

The decoder, though, doesn't care about power as such. It needs enough energy in each bit to tell the bit apart from the noise. At a data rate of $R_b$ bits per second each bit lasts $1/R_b$ seconds, and the carrier delivers $C$ joules every second, so each bit gets

$$E_b = \frac{C}{R_b}$$

joules (watts divided by bits per second leaves joules per bit). The faster you send, the less energy each bit gets. Divide both sides by $N_0$ and take decibels, and dividing by $R_b$ becomes subtracting $10\log_{10}R_b$:

$$\frac{E_b}{N_0} = \frac{C}{N_0} - 10\log_{10}R_b$$

The hertz in the dB-Hz cancels the "per second" in the rate, and what's left is a plain ratio, in dB.

Last, the modulation and code we chose, in [the modulation](lesson:modulation) and [error-correction](lesson:error-correction) lessons, need a certain $E_b/N_0$ to reach the error rate we're after. The [[link-margin]] is how far above that requirement we are:

$$M = \frac{E_b}{N_0} - \left(\frac{E_b}{N_0}\right)_{\text{req}}$$

How much margin is enough? About 3 dB is a common minimum, to cover what nobody can predict, and links that have to work through rain are given more.

Read backward, the same ledger answers the other question a designer asks: how fast can this link go? Write the margin out with the rate showing,

$$M = \frac{C}{N_0} - 10\log_{10}R_b - \left(\frac{E_b}{N_0}\right)_{\text{req}}$$

and turn it around.

:::think
What rate can the link have if we want to keep a margin $M$? To save writing, use $x$ for $C/N_0$ (in dB-Hz) and $y$ for the required $E_b/N_0$ (in dB). We want the rate itself, in bits per second.

```formula
lhs: R_b
answer: 10 ^ ((x - y - M) / 10)
vars: [x, y, M]
catch:
  - answer: x - y - M
    say: That's the rate in decibels. How do you get back to bits per second?
  - answer: 10 ^ (x - y - M)
    say: A decibel is a tenth of a power of ten.
  - answer: 10 ^ ((x - y + M) / 10)
    say: The more margin you keep, the faster this link goes. Should it?
```

---

Solve for the rate term first,

$$10\log_{10}R_b = \frac{C}{N_0} - \left(\frac{E_b}{N_0}\right)_{\text{req}} - M$$

then undo the decibels by raising 10 to a tenth of each side:

$$R_b = 10^{\left[C/N_0 - (E_b/N_0)_{\text{req}} - M\right]/10}\ \text{bit/s}$$
:::

Setting $M = 0$ gives the most the link can carry at all, $R_{\max} = 10^{(C/N_0 - (E_b/N_0)_{\text{req}})/10}$ bit/s, and a real design keeps a few decibels of $M$ in the exponent.

:::rule[Bookkeeping habits]
Keep every line in decibels, so the budget stays a sum. Keep the units straight: dBW for power, dBi for gain, dBK for temperature, dB-Hz for $C/N_0$. Next to each number, write down where it came from and how uncertain it is. A link budget is only as good as its least certain line, and that's often the line nobody measured.
:::

```problem
id: eirp-calc
level: 1
quick: true
params:
  pt: {choice: [1, 5, 10, 20, 50, 100]}
  gt: {range: [3, 40], step: 1}
  lt: {choice: [0.5, 1, 1.5, 2]}
derived:
  ptdb: 10 * log10(pt)
  eirp: ptdb + gt - lt
prompt: |
  A ${{pt}}\,\text{W}$ transmitter feeds an antenna of gain ${{gt}}\,\text{dBi}$ through a line that loses ${{lt}}\,\text{dB}$ on the way. What is the EIRP in dBW?
answer: eirp
unit: dBW
abs: 0.1
solution: |
  First put the power in decibels relative to one watt: ${{pt}}\,\text{W}$ is $10\log_{10}({{pt}}) = {{ptdb}}\,\text{dBW}$.

  Now every term is in decibels, so the antenna's gain adds and the feed's loss subtracts: $\text{EIRP} = {{ptdb}} + {{gt}} - {{lt}} = {{eirp}}\,\text{dBW}$.
```

```problem
id: cn0-calc
level: 2
params:
  eirp: {range: [10, 60], step: 1}
  lfs: {range: [170, 290], step: 2}
  lo: {choice: [1, 2, 3, 4]}
  gt: {range: [15, 65], step: 1}
derived:
  cn0: eirp - lfs - lo + gt + 228.6
prompt: |
  A link has EIRP $= {{eirp}}\,\text{dBW}$, free-space path loss ${{lfs}}\,\text{dB}$, other losses ${{lo}}\,\text{dB}$ and a receiving station with $G/T = {{gt}}\,\text{dB/K}$. What is $C/N_0$ in dB-Hz?
answer: cn0
unit: dB-Hz
abs: 0.55
hints:
  - Everything is already in decibels, so add the gains, subtract the losses, and remember the $+228.6$ that Boltzmann's constant contributes.
solution: |
  Everything is already in decibels, so we go down the ledger adding gains and subtracting losses, with the $G/T$ standing in for the whole receiving station:

  $$\frac{C}{N_0} = {{eirp}} - {{lfs}} - {{lo}} + {{gt}} + 228.6 = {{cn0}}\,\text{dB-Hz}$$

  The $+228.6$ is $-10\log_{10}k$, where $k = 1.38\times10^{-23}\,\text{J/K}$. It's there because dividing by $N_0 = kT_{\text{sys}}$ put the $k$ underneath.
```

```problem
id: max-rate
level: 2
params:
  cn0: {range: [25, 90], step: 1}
  req: {choice: [1, 2, 3, 4.5, 6]}
  m: {choice: [0, 2, 3, 6]}
derived:
  db: cn0 - req - m
  r: 10 ^ (db / 10)
prompt: |
  A link has $C/N_0 = {{cn0}}\,\text{dB-Hz}$. The modulation and code need $E_b/N_0 = {{req}}\,\text{dB}$, and we want to keep a margin of ${{m}}\,\text{dB}$. What is the maximum data rate, in bit/s?
answer: r
unit: bit/s
tolerance: 0.03
hints:
  - The margin is $C/N_0 - 10\log_{10}R_b - (E_b/N_0)_{\text{req}}$. Solve it for $10\log_{10}R_b$, then convert out of decibels.
solution: |
  Write the margin out with the rate showing, $M = C/N_0 - 10\log_{10}R_b - (E_b/N_0)_{\text{req}}$, and solve it for the rate term:

  $$10\log_{10}R_b = \frac{C}{N_0} - \left(\frac{E_b}{N_0}\right)_{\text{req}} - M = {{cn0}} - {{req}} - {{m}} = {{db}}\,\text{dB}$$

  That's the rate in decibels relative to one bit per second. Undo the decibels by raising 10 to a tenth of it:

  $$R_b = 10^{ {{db}}/10 } = {{r:4}}\,\text{bit/s}$$
```

```problem
id: finish-the-ground-dish
level: 1
params:
  E: {range: [9, 15], step: 1}
  d: {choice: [1500, 1700, 2000, 2300]}
  Rm: {choice: [50, 100, 150, 200]}
  req: {choice: [2, 3, 4]}
  T: {choice: [100, 120, 150, 200]}
  clight: 299792458
derived:
  rdb: 10 * log10(Rm * 1e6)
  need: rdb + req + 3
  Lfs: 92.45 + 20 * log10(d) + 20 * log10(8.2)
  gt: need - E + Lfs + 3 - 228.6
  tdb: 10 * log10(T)
  G: gt + tdb
  lam: clight / 8.2e9
  Gl: 10 ^ (G / 10)
  D: lam / pi * sqrt(Gl / 0.6)
require: [D > 1.2, D < 9]
prompt: |
  This one is half done, and you finish it.

  A satellite with an EIRP of ${{E}}\,\text{dBW}$ is to send ${{Rm}}\,\text{Mbit/s}$ at $8.2\,\text{GHz}$ to a ground station up to ${{d}}\,\text{km}$ away. The code needs $E_b/N_0 = {{req}}\,\text{dB}$, we want $3\,\text{dB}$ of margin, and we allow $3\,\text{dB}$ for losses other than the path loss. How big a dish does the station need?

  **First,** go up the ledger from the bottom. The rate is $10\log_{10}({{Rm}}\times10^6) \approx {{rdb:.1f}}\,\text{dB}$, so we need

  $$\frac{C}{N_0} = {{rdb:.1f}} + {{req}} + 3 \approx {{need:.1f}}\,\text{dB-Hz}$$

  **Second,** the path loss over ${{d}}\,\text{km}$ is ${{Lfs:.1f}}\,\text{dB}$. Put it all into $C/N_0 = \text{EIRP} - L_{fs} - L_{\text{other}} + G/T + 228.6$, and what the station has to bring is

  $$\frac{G}{T} \approx {{gt:.1f}}\,\text{dB/K}$$

  **Third,** the station's system noise temperature is ${{T}}\,\text{K}$ and its dish will have an efficiency of $0.6$. Find the diameter.
answer: D
unit: m
tolerance: 0.04
hints:
  - $G/T$ in decibels is the gain in dBi less $10\log_{10}T$.
  - Then turn the gain into a plain ratio and use $G = \eta(\pi D/\lambda)^2$, from [the antenna lesson](lesson:antennas).
solution: |
  The noise temperature is $10\log_{10}{{T}} \approx {{tdb:.1f}}\,\text{dBK}$, so the dish needs a gain of

  $$G = {{gt:.1f}} + {{tdb:.1f}} \approx {{G:.1f}}\,\text{dBi}, \qquad\text{which is } 10^{ {{G:.2f}}/10 } \approx {{Gl:3}}$$

  The wavelength is $0.0366\,\text{m}$. Turn $G = \eta(\pi D/\lambda)^2$ around:

  $$D = \frac{\lambda}{\pi}\sqrt{\frac{G}{\eta}} = \frac{0.0366}{\pi}\sqrt{\frac{ {{Gl:3}} }{0.6}} \approx {{D:3}}\,\text{m}$$

  You'd buy the next size up that somebody makes. Every line above it in the ledger has an uncertainty, and the $3\,\text{dB}$ has to cover them all.
```

```problem
id: power-for-the-pass
level: 3
params:
  V: {range: [60, 200], step: 10}
  n: {choice: [4, 5, 6]}
  mins: {choice: [6, 7, 8]}
  d: {choice: [1400, 1700, 2000]}
  Gt: {choice: [6, 8, 10]}
  gt: {choice: [22, 24, 26]}
  req: {choice: [2, 3, 4]}
  eff: {choice: [0.2, 0.25, 0.3]}
derived:
  secs: n * mins * 60
  R: V * 1e9 / secs
  Rm: R / 1e6
  rdb: 10 * log10(R)
  need: rdb + req + 3
  Lfs: 92.45 + 20 * log10(d) + 20 * log10(8.2)
  eirp: need - 228.6 - gt + Lfs + 3
  pdb: eirp - Gt
  Pt: 10 ^ (pdb / 10)
  Pe: Pt / eff
  effp: 100 * eff
require: [Pe > 1.5, Pe < 45]
prompt: |
  You're responsible for the radio of a small satellite in a low orbit, and the engineer who sizes the batteries wants a number from you: how many watts does your transmitter draw while it's sending?

  The camera fills ${{V}}\,\text{Gbit}$ a day, and all of it has to reach one ground station. The satellite goes around the Earth 15 times a day, but the station sees only ${{n}}$ of those passes, for ${{mins}}$ usable minutes each, and during those minutes the satellite is at most ${{d}}\,\text{km}$ away. The transmitter always sends at the same rate.

  It works at $8.2\,\text{GHz}$ into an antenna of ${{Gt}}\,\text{dBi}$, and turns ${{effp}}\%$ of the electrical power it draws into radio waves. The station has $G/T = {{gt}}\,\text{dB/K}$. The code needs $E_b/N_0 = {{req}}\,\text{dB}$. Allow $3\,\text{dB}$ for losses other than the path loss, and keep a margin of $3\,\text{dB}$.
answer: Pe
unit: W
tolerance: 0.05
hints:
  - The budget needs a bit rate, and nobody has given you one. What is it?
  - The power has to be enough at the worst moment of the pass. Go up the ledger from the bottom to the transmitter.
solution: |
  Everything hangs on the rate, so that comes first. There are ${{n}} \times {{mins}} \times 60 = {{secs}}\,\text{s}$ of contact a day for ${{V}}\,\text{Gbit}$, so the link has to run at ${{Rm}}\,\text{Mbit/s}$, which is ${{rdb:.1f}}\,\text{dB}$.

  With the code's ${{req}}\,\text{dB}$ and the margin, the station needs $C/N_0 = {{rdb:.1f}} + {{req}} + 3 \approx {{need:.1f}}\,\text{dB-Hz}$. The path loss at the greatest distance is

  $$L_{fs} = 92.45 + 20\log_{10}({{d}}) + 20\log_{10}(8.2) \approx {{Lfs:.1f}}\,\text{dB}$$

  Now $C/N_0 = \text{EIRP} - L_{fs} - 3 + G/T + 228.6$ gives the EIRP, and taking off the antenna's gain leaves the transmitter:

  $$\text{EIRP} = {{need:.1f}} + {{Lfs:.1f}} + 3 - {{gt}} - 228.6 \approx {{eirp:.1f}}\,\text{dBW}, \qquad P_t = {{eirp:.1f}} - {{Gt}} \approx {{pdb:.1f}}\,\text{dBW}$$

  That's ${{Pt:3}}\,\text{W}$ of radio waves, and the transmitter draws ${{Pt:3}}/{{eff}} \approx {{Pe:3}}\,\text{W}$ to make them.

  The 15 orbits didn't matter, only the passes that the station sees. That's also where I'd look for savings: a second ground station that sees as many passes would halve the rate, and the power with it.
```

## Three budgets

Let's run the ledger on three links, from the comfortable to the extreme. The first is a downlink from low Earth orbit. A small Earth-observation satellite at 500 km altitude is talking to a ground station that sees it $10^\circ$ above the horizon, at a slant range of 1,695 km. It transmits in X-band at 8.2 GHz, sending 5 W into an 8 dBi antenna, and the ground station has a 3 m dish with $\eta = 0.6$ and $T_{\text{sys}} = 150\,\text{K}$.

:::example[LEO to ground, 100 Mbit/s]
Complete the budget for 100 Mbit/s with a modulation and code that need $E_b/N_0 = 4\,\text{dB}$. Take 3 dB of losses besides the path loss (1 dB in the line, and 2 dB for the atmosphere, pointing and implementation).

---

Two lines need working out before we can fill in the table. The path loss at 1,695 km and 8.2 GHz is $92.45 + 20\log_{10}1{,}695 + 20\log_{10}8.2 = 92.45 + 64.58 + 18.28 = 175.3\,\text{dB}$. The dish's gain comes from $G = \eta(\pi D/\lambda)^2$ with $\lambda = 3.66\,\text{cm}$: $\pi D/\lambda = \pi\times3/0.0366 = 258$, so $G = 0.6\times258^2 = 4.0\times10^4$, which is 46.0 dBi. The rest goes straight down the ledger:

| Line | Value |
|---|--:|
| Transmit power, 5 W | +7.0 dBW |
| Transmit gain | +8.0 dBi |
| Losses | −3.0 dB |
| Path loss, 1,695 km at 8.2 GHz | −175.3 dB |
| Receive gain, 3 m dish ($\eta = 0.6$) | +46.0 dBi |
| **Carrier power $C$** | **−117.3 dBW** |
| Noise density, $-228.6 + 10\log_{10}150$ | −206.8 dBW/Hz |
| **$C/N_0$** | **89.5 dB-Hz** |
| Data rate, $10\log_{10}10^8$ | −80.0 dB |
| **$E_b/N_0$** | **9.5 dB** |
| Required | −4.0 dB |
| **Margin** | **+5.5 dB** |

The link works, with 5.5 dB to spare. How fast could it go? With the margin set to zero it would carry $10^{(89.5-4)/10} = 3.5\times10^{8}\,\text{bit/s}$, or 350 Mbit/s, and keeping a 3 dB margin, about 180 Mbit/s. In practice, though, it would run out of bandwidth before it ran out of power. A $C/N_0$ of 89.5 dB-Hz is $9\times10^{8}\,\text{Hz}$, so in any channel narrower than about 900 MHz the signal is stronger than the noise, and that's the bandwidth-limited regime of [the capacity lesson](lesson:channel-capacity), where spectrum is the scarce thing.
:::

The drawing shows the same budget as a staircase, each step a line of the table drawn to scale in decibels. Look at the proportions. The few decibels won at the transmitter barely show beside the 175 dB fall of the path loss, and the ground dish's 46 dB climbs back only about a quarter of it. Dividing by the data rate takes the carrier power down another 80 dB to the energy per bit, and in the end all that matters is the small gap between that level and the noise floor.

::figure[The low-orbit downlink as a staircase in decibels: blue steps are gains, orange steps losses. What decides whether the link works is the last 9.5 dB between the energy per bit and the noise density.]{src="figures/link-budget-ledger.svg" alt="The low-orbit downlink budget drawn as a staircase on a decibel scale. Starting at 0 dBW, the 5 W transmitter climbs to +7, the antenna gain to +15, the losses bring it to +12, then the path loss drops it 175 dB to −163, and the 3 m dish lifts it 46 dB to the carrier power of −117 dBW. Dividing by the data rate drops another 80 dB to the energy per bit, −197 dBJ, which sits 9.5 dB above the noise density of −207 dBW/Hz: 4 dB needed and 5.5 dB of margin."}

## Broadcast and deep space

The second link is a television broadcast from geostationary orbit, 35,786 km up, in Ku-band at 12 GHz. A home at the edge of the coverage sees the satellite at a slant range of about 38,000 km. Typical figures are 100 W (20 dBW) into a beam of 31 dBi, which is an EIRP of 51 dBW before the line loss, and at the other end a 60 cm home dish with $\eta = 0.65$ and a gain of 35.7 dBi. The low-noise block receiver at the dish's focus and the sky together give $T_{\text{sys}} \approx 130\,\text{K}$, which is 21.1 dBK, so $G/T \approx 35.7 - 21.1 = 14.6\,\text{dB/K}$.

| Line | Value |
|---|--:|
| Transmit power, 100 W | +20.0 dBW |
| Transmit gain | +31.0 dBi |
| Losses (lines, atmosphere, pointing, polarization) | −3.0 dB |
| Path loss, 38,000 km at 12 GHz | −205.6 dB |
| Receive gain, 60 cm dish | +35.7 dBi |
| $C$ | −121.9 dBW |
| Noise density, 130 K | −207.5 dBW/Hz |
| **$C/N_0$** | **85.5 dB-Hz** |
| Rate 40 Mbit/s | −76.0 dB |
| **$E_b/N_0$** | **9.5 dB** |
| Required (QPSK with strong coding, with implementation allowance) | −3.0 dB |
| **Margin** | **+6.5 dB** |

(The table works with unrounded numbers and rounds each line only to print it, which is why $-121.9 - (-207.5)$ comes to 85.6, a tenth more than the 85.5 it shows for $C/N_0$.)

The margin here is big on purpose. A rain fade at Ku-band can cost several decibels, and the margin is what keeps the picture on the screen during a downpour. And look at how little the receiving end costs: a 60 cm dish and a few dozen dollars of electronics. The home gets away with that because the *satellite* supplies the EIRP, and it's a single machine shared by every dish under its beam.

The third link is Voyager 1 at about 160 AU, the extreme case, and every number in it is approximate. I'll say which ones are soft as we go.

The spacecraft transmits in X-band at 8.42 GHz, from a traveling-wave tube amplifier putting out about 23 W, or 13.6 dBW. That's the figure usually quoted, so I'll use it, but it's soft: it belongs to the higher of the amplifier's two settings, and for its everyday telemetry the spacecraft runs on the lower one, about 12 W. The amplifier feeds a 3.7 m dish with $\eta \approx 0.6$, about 48 dBi. For the distance I'll take a round 160 AU, which is $2.39\times10^{13}\,\text{m}$; Voyager 1 is already farther than that, and moving out at about 3.6 AU a year.

On the Earth the signal is caught by a 70 m dish of the Deep Space Network, with $\eta \approx 0.7$ and a gain of 74.3 dBi, feeding a cooled receiver that gives $T_{\text{sys}} \approx 20\,\text{K}$ (these stations are the subject of [the next lesson](lesson:deep-space-network)). The other losses, from the modulation, the atmosphere, pointing and the lines, I'll lump together as 4 dB, and that figure is soft. The code is a convolutional one needing $E_b/N_0 \approx 4.5\,\text{dB}$, also approximate.

| Line | Value |
|---|--:|
| Transmit power | +13.6 dBW |
| Transmit gain | +48.1 dBi |
| Other losses | −4.0 dB |
| Path loss, $2.39\times10^{10}\,\text{km}$ at 8.42 GHz | −318.5 dB |
| Receive gain, 70 m | +74.3 dBi |
| **$C$** | **−186.5 dBW** ($2.2\times10^{-19}\,\text{W}$) |
| Noise density, 20 K | −215.6 dBW/Hz |
| **$C/N_0$** | **29.1 dB-Hz** |

At zero margin the link allows $R_{\max} = 10^{(29.1-4.5)/10} \approx 290\,\text{bit/s}$, and with a 3 dB margin about 144 bit/s. The spacecraft actually sends about 160 bit/s. I wouldn't make much of how close that is, because several of the inputs above are uncertain by a decibel or two, the transmitter's power by nearly three, and one decibel is 26% in rate. What the budget does tell us is the *order of magnitude*, and why the rate is what it is. This link is also the opposite case from the low-orbit one: 29.1 dB-Hz is only about 800 Hz, so in any channel wider than that the signal is weaker than the noise. That's deep in the power-limited regime, where received power is the scarce thing.

Now we can settle the puzzle from the start. Put the two budgets side by side:

| In dB | Low orbit | Voyager 1 | Difference |
|---|:--:|:--:|:--:|
| Transmit power | +7.0 | +13.6 | +6.6 |
| Transmit gain | +8.0 | +48.1 | +40.1 |
| Other losses | −3.0 | −4.0 | −1.0 |
| Path loss | −175.3 | −318.5 | −143.2 |
| Receive gain | +46.0 | +74.3 | +28.3 |
| Noise density, sign reversed | +206.8 | +215.6 | +8.8 |
| **$C/N_0$**, in dB-Hz | **89.5** | **29.1** | **−60.4** |

Voyager's path loss is 143 dB worse, the factor of $2\times10^{14}$ we started with. About 83 dB of it is won back, mostly by the two antennas (40 dB from the spacecraft's dish, 28 from the ground's) and the rest by the colder receiver and the stronger transmitter, less a decibel of extra loss. The remaining 60 dB, a factor of a million, is paid for in rate, and that's why one link carries 100 million bits per second and the other 160.

```problem
id: full-budget
level: 3
params:
  pt: {choice: [35, 50, 100]}
  gt: {range: [40, 47], step: 1}
  dm: {range: [80, 380], step: 20}
  rb: {choice: [0.1, 0.25, 0.5, 1, 2]}
derived:
  ptdb: 10 * log10(pt)
  dkm: dm * 1e6
  lfs: 92.45 + 20 * log10(dkm) + 20 * log10(8.4)
  c: ptdb + gt - 3 - lfs + 68
  n0: -228.6 + 10 * log10(25)
  cn0: c - n0
  ebn0: cn0 - 10 * log10(rb * 1e6)
  margin: ebn0 - 2
  Pd: round(ptdb, 2)
  Ld: round(lfs, 2)
  Cd: round(Pd + gt - 3 - Ld + 68, 2)
  Nd: round(n0, 2)
  Kd: round(Cd - Nd, 2)
  Ed: round(Kd - 10 * log10(rb * 1e6), 2)
  Md: round(Ed - 2, 2)
prompt: |
  A Mars orbiter transmits in X-band ($8.4\,\text{GHz}$) from ${{dm}}$ million km away. Its transmitter puts out ${{pt}}\,\text{W}$ into an antenna of gain ${{gt}}\,\text{dBi}$, and the other losses come to $3\,\text{dB}$. The receiving station is a 34 m dish with a gain of $68\,\text{dBi}$ and a system noise temperature of $25\,\text{K}$. The link runs at ${{rb}}\,\text{Mbit/s}$ and needs $E_b/N_0 = 2\,\text{dB}$. What is the link margin, in dB? (A negative answer means the link fails.)
answer: margin
unit: dB
abs: 0.3
hints:
  - Work down the ledger in order, starting with the path loss, with the distance in kilometers, $d = {{dkm}}\,\text{km}$.
  - The noise density is $-228.6 + 10\log_{10}25\,\text{dBW/Hz}$.
solution: |
  Start at the transmitter, with its power in decibels, $P_t = 10\log_{10}{{pt}} = {{Pd}}\,\text{dBW}$. Then the path loss, with the distance in kilometers:

  $$L_{fs} = 92.45 + 20\log_{10}({{dkm}}) + 20\log_{10}8.4 = {{Ld:.2f}}\,\text{dB}$$

  Add the gains and subtract the losses to get the carrier power at the station:

  $$C = {{Pd}} + {{gt}} - 3 - {{Ld:.2f}} + 68 = {{Cd:.2f}}\,\text{dBW}$$

  The noise density at 25 K is $N_0 = -228.6 + 10\log_{10}25 = {{Nd:.2f}}\,\text{dBW/Hz}$, so $C/N_0 = {{Cd:.2f}} - ({{Nd:.2f}}) = {{Kd:.2f}}\,\text{dB-Hz}$.

  Now take off the data rate, in bits per second, to get the energy per bit:

  $$\frac{E_b}{N_0} = {{Kd:.2f}} - 10\log_{10}({{rb}}\times10^6) = {{Ed:.2f}}\,\text{dB}$$

  The margin is what's left above the 2 dB the code needs, ${{Ed:.2f}} - 2 = {{Md:.2f}}\,\text{dB}$.
```

```problem
id: mars-near-and-far
level: 3
params:
  R1: {choice: [3, 4, 5, 6]}
  V: {range: [10, 24], step: 2}
  H: {choice: [8, 10, 12]}
  df: {choice: [2.4, 2.5, 2.6]}
derived:
  need: V * 1000 / (H * 3600)
  q: R1 / need
  dm: 0.5 * sqrt(q)
  Rf: R1 * (0.5 / df) ^ 2
  x: need / Rf
  nd: ceil(x)
  fr: x - floor(x)
require: [dm > 0.8, dm < 2, x > 1.2, fr > 0.12, fr < 0.88]
prompt: |
  An orbiter at Mars sends its data to a single 34 m dish. The spacecraft, the code and the margin stay the same all through the mission. What changes is the distance, from about $0.4\,\text{AU}$ when Mars is on our side of the Sun to about $2.6\,\text{AU}$ when it's on the far side.
steps:
  - ask: |
      At a distance $d_1$ the link can carry $R_1$ bits per second. What rate can it carry at a distance $d$?
    lhs: R
    answer: R1 * (d1 / d) ^ 2
    vars: {R1: [1, 10], d1: [0.4, 1], d: [0.4, 2.6]}
    symbols: {R1: R_1, d1: d_1}
    catch:
      - {answer: R1 * d1 / d, say: "Received power doesn't fall in proportion to the distance. How does it fall?"}
      - {answer: R1 * (d / d1) ^ 2, say: "Try it at twice the distance. Should the link get faster?"}
    hints:
      - The margin stays the same, so each bit has to arrive with the same energy.
    solution: |
      The code needs a certain energy in each bit, $E_b = C/R_b$, and with the same margin that energy stays the same. So the rate has to follow the received power, and by the Friis equation that goes as $1/d^2$:

      $$R = R_1\left(\frac{d_1}{d}\right)^2$$
  - ask: |
      At $0.5\,\text{AU}$ the link carries ${{R1}}\,\text{Mbit/s}$. The instruments produce ${{V}}\,\text{Gbit}$ a day, and the dish listens for ${{H}}$ hours a day. Up to what distance does the link keep up with the instruments?
    answer: dm
    unit: AU
    tolerance: 0.03
    hints:
      - How many bits a second does it take to get a day's data down in the hours there are?
    solution: |
      To get ${{V}}\,\text{Gbit}$ down in ${{H}}$ hours the link has to run at

      $$\frac{ {{V}} \times 1{,}000 }{ {{H}} \times 3{,}600 } \approx {{need}}\,\text{Mbit/s}$$

      Set $R$ equal to that and solve for the distance:

      $$d = d_1\sqrt{\frac{R_1}{R}} = 0.5 \times \sqrt{\frac{ {{R1}} }{ {{need}} }} \approx {{dm:3}}\,\text{AU}$$
  - ask: |
      Beyond that the data pile up on board. One way out is to point several 34 m dishes at Mars and add their signals, so that they act as one dish with their total area and the same noise temperature. How many does it take to keep up at ${{df}}\,\text{AU}$?
    answer: nd
    abs: 0.4
    hints:
      - What rate does one dish give at that distance?
      - What does twice the collecting area do to the received power, and to the rate?
    solution: |
      At ${{df}}\,\text{AU}$ one dish gives

      $$ {{R1}} \times \left(\frac{0.5}{ {{df}} }\right)^2 \approx {{Rf}}\,\text{Mbit/s}$$

      and we need ${{need}}$. Received power goes as the collecting area, and the rate goes as the power, so we need ${{need}}/{{Rf}} \approx {{x:3}}$ times the area, which means ${{nd}}$ dishes.

      The Deep Space Network does combine its antennas in this way, but every other mission wants them too. A planner would first ask whether the instruments could record less for those months, or whether the antennas could listen for longer each day.
```

## Which decibel is cheapest?

Once everything is in decibels, improving a link turns into comparing prices, because a decibel is worth the same whichever line it comes from. Each change in the table but the last buys the same $+3\,\text{dB}$:

| Change | Gives | Typical cost |
|---|:--:|---|
| Double the transmit power | +3 dB | More solar array, more heat to reject, a bigger amplifier |
| Double the antenna *area* at one end (diameter ×1.41) | +3 dB | A bigger dish, or more array elements |
| Halve $T_{\text{sys}}$ | +3 dB | Cryogenic cooling, a better amplifier |
| Halve the data rate | +3 dB | Fewer bits |
| Move 29% closer ($d$ ÷ 1.41) | +3 dB | Not usually an option |
| A better code (see [error correction](lesson:error-correction)) | up to several dB | Decoder complexity; nothing in space |

:::think
A Mars mission finds that its link is 4 dB short. Everything on the spacecraft is already at its limit of mass and power. Where could the missing 4 dB come from, and which would you try first?

---

I'd look on the ground first, because almost anything *on the ground* is cheaper than anything in space. There's a bigger ground antenna, or [several dishes arrayed together](lesson:deep-space-network), which gives +2 to +3 dB. There's a lower-noise receiver, or a better code. You could drop the data rate for that pass, at +3 dB for each halving, or schedule the high-rate download for when the planet is closer. Mass and power in flight are the most expensive decibels there are, and that's why the Deep Space Network's dishes are as big as they are.
:::

```problem
id: dish-or-amplifier
level: 2
params:
  D1: {choice: [3, 3.7, 4.5, 5]}
  k: {range: [1.2, 1.6], step: 0.05}
  Ts: {range: [30, 70], step: 5}
  Ta: {range: [70, 130], step: 10}
  Tb: {range: [25, 45], step: 5}
derived:
  D2: round(D1 * k, 1)
  T1: Ts + Ta
  T2: Ts + Tb
  gd: 20 * log10(D2 / D1)
  ga: 10 * log10(T1 / T2)
  ans: gd - ga
require: abs(ans) > 0.35
prompt: |
  A ground station's link has too little margin, and there's money for one improvement. The station has a ${{D1}}\,\text{m}$ dish and works at $8.2\,\text{GHz}$. Of its noise temperature, ${{Ts}}\,\text{K}$ comes from the sky, the ground and the feed line, and ${{Ta}}\,\text{K}$ from the amplifier behind them. There are two offers:

  - a new ${{D2:.1f}}\,\text{m}$ dish, just as efficient, onto which the old amplifier would be moved
  - a better amplifier for the old dish, with a noise temperature of ${{Tb}}\,\text{K}$

  Which helps the link more? Answer with how many decibels more the dish gives than the amplifier, and make it negative if the amplifier gives more.
answer: ans
unit: dB
abs: 0.15
hints:
  - Which one number of the budget sums up the whole station?
  - The amplifier isn't the only source of noise. What's the total before, and what's the total after?
solution: |
  The station enters the budget only through $G/T$, so work out what each offer does to that.

  The dish's gain goes as $D^2$, and the noise stays the same, so the new dish gives $20\log_{10}({{D2:.1f}}/{{D1}}) \approx {{gd:.2f}}\,\text{dB}$.

  The amplifier changes $T$, and here it's easy to be too hopeful. The other ${{Ts}}\,\text{K}$ stay whatever we do, so the total falls from ${{Ts}} + {{Ta}} = {{T1}}\,\text{K}$ to ${{Ts}} + {{Tb}} = {{T2}}\,\text{K}$, and that gives $10\log_{10}({{T1}}/{{T2}}) \approx {{ga:.2f}}\,\text{dB}$.

  The difference is ${{gd:.2f}} - {{ga:.2f}} \approx {{ans:.2f}}\,\text{dB}$, and if that's negative it's the amplifier that wins. When the two come out within a few tenths of a decibel I'd take the amplifier. It fits in a box, and a bigger dish wants a new foundation and points less easily.
```

```problem
id: weak-since-tuesday
level: 3
cases:
  - {off: 1, verdict: "So the crew are right, and that's the angle to take out."}
  - {off: 1, verdict: "So the crew are right, and that's the angle to take out."}
  - {off: 0, verdict: "So the noise accounts for the whole of it and the dish is pointing where it should. I'd take the new amplifier out again."}
params:
  Kp: {range: [84, 91], step: 0.5}
  Tp: {choice: [110, 130, 150]}
  D: {choice: [3, 3.7, 5]}
  xo: {range: [0.3, 0.7], step: 0.05}
  mild: {choice: [1, 1.15, 1.3]}
  hot: {range: [1.6, 3], step: 0.1}
  clight: 299792458
derived:
  Tm: round(Tp * if(off > 0.5, mild, hot))
  tn: 10 * log10(Tm / Tp)
  Km: round(Kp - tn - off * 12 * xo ^ 2, 1)
  short: Kp - Km
  rest: short - tn
  lam: clight / 8.2e9
  th: 70 * lam / D
  ans: off * th * sqrt(abs(rest) / 12)
prompt: |
  On Tuesday the crew of a ground station took their ${{D}}\,\text{m}$ dish off its mount for painting, put it back, and fitted a new amplifier while they were at it. Since then the $8.2\,\text{GHz}$ signal of a satellite they've received for years has been weak. The satellite reports that its transmitter is healthy, and the sky is clear. They've measured what they can:

  | | Before Tuesday | Now |
  |:--|:--:|:--:|
  | $C/N_0$ on the same part of the pass | ${{Kp:.1f}}\,\text{dB-Hz}$ | ${{Km:.1f}}\,\text{dB-Hz}$ |
  | System noise temperature | ${{Tp}}\,\text{K}$ | ${{Tm}}\,\text{K}$ |

  They think the dish has gone back on crooked. By how many degrees is it pointing away from the satellite? Answer 0 if, to within the tenth of a decibel they can measure, the dish isn't the trouble.
answer: ans
unit: °
abs: 0.035
hints:
  - $C/N_0$ can fall because $C$ fell or because $N_0$ rose. How much of the change does the noise explain?
  - Whatever is left over is signal that the dish no longer catches. [The antenna lesson](lesson:antennas) has the loss for a pointing error.
solution: |
  $C/N_0$ has fallen by ${{Kp:.1f}} - {{Km:.1f}} \approx {{short:.1f}}\,\text{dB}$. Two things could have done it, and the second line of the table lets us separate them. The noise density is $N_0 = kT_{\text{sys}}$, so the noise has gone up by

  $$10\log_{10}\frac{ {{Tm}} }{ {{Tp}} } \approx {{tn:.2f}}\,\text{dB}$$

  That leaves ${{rest:.2f}}\,\text{dB}$ for the signal itself, where anything under a tenth of a decibel counts as nothing.

  What angle would lose that much? [The antenna lesson](lesson:antennas) gives a pointing loss of $12\,(e/\theta_{3\,\text{dB}})^2$ decibels, and the beam of this dish is $\theta_{3\,\text{dB}} = 70^\circ\lambda/D = 70 \times 0.0366/{{D}} \approx {{th:3}}^\circ$ wide. Solve for the error:

  $$e = \theta_{3\,\text{dB}}\sqrt{\frac{\text{loss}}{12}} \approx {{ans:2}}^\circ$$

  {{verdict}}

  Two things were changed on one day, which is why anybody has to work this out. If they'd changed one, measured, and then changed the other, they'd have known.
```

The calculator below has the whole chain in it. Change any one number and follow the change down the waterfall to the margin.

::widget{name="link-budget-calculator"}

```problem
id: spend-the-db
type: self
level: 3
prompts:
  - |
    A relay spacecraft's link to a ground station has a margin of $-3\,\text{dB}$ at the planned data rate. You can (a) double the transmitter power, (b) buy a ground antenna with 1.5 times the diameter, (c) halve the data rate, or (d) cool the ground receiver, which brings $T_{\text{sys}}$ down from 50 K to 25 K. Work out how many dB each option buys, say which combination you'd choose, and say what you'd want to know before deciding.
  - |
    Explain, with numbers, why a bigger dish on the ground is a cheaper source of the dB you need than the same relative increase on the spacecraft, even though both dish gains enter the same equation.
rubric:
  - (For the relay link) Doubling power = +3 dB; diameter ×1.5 = $20\log_{10}1.5 \approx 3.5$ dB; half the rate = +3 dB; halving $T_{\text{sys}}$ = +3 dB
  - (For the ground and spacecraft dishes) Both dish gains enter the ledger the same way, so the same relative increase in diameter buys the same dB at either end, for example ×1.5 gives $20\log_{10}1.5 \approx 3.5$ dB
  - Weighs cost and risk, not dB alone, noting that ground-segment changes are far cheaper than flight hardware, where a bigger dish costs mass, stowage and pointing
  - (For the relay link) Mentions what is unknown, such as uncertainty in the other terms or whether the lower data rate is acceptable
solution: |
  Take a relay link that's 3 dB short and four ways to make that up. (a) Doubling the transmitter power gives $10\log_{10}2 = +3.0\,\text{dB}$. (b) A dish's gain goes as $D^2$, so a ground antenna with 1.5 times the diameter gives $20\log_{10}1.5 = +3.5\,\text{dB}$. (c) Halving the data rate lowers the $10\log_{10}R_b$ term by $3.0\,\text{dB}$, which raises $E_b/N_0$ by the same amount. (d) Cooling the ground receiver takes $T_{\text{sys}}$ from 50 K to 25 K, which halves it and gives $+3.0\,\text{dB}$.

  So any one of them brings the link up to at least zero margin on its own, and (b) leaves half a decibel to spare. But they don't cost the same. Both dish gains enter the ledger in the same way, so 1.5 times the diameter buys 3.5 dB at either end, but on the ground it's a bigger structure on a concrete pad, while on the spacecraft it's mass, stowage and pointing on flight hardware. Options (b) and (d) are changes on the ground, which cost far less than a bigger transmitter on the spacecraft, and (c) costs science return. A cautious choice is (b) and (d) together, for $+6.5\,\text{dB}$, which leaves a healthy 3.5 dB of margin. Before deciding I'd want to know how confident each line of the budget is, and how much margin the project requires.
```

:::recap
- The Friis equation is $P_r = P_t G_t G_r(\lambda/4\pi d)^2$. The path loss $L_{fs} = 92.45 + 20\log_{10}d_{\text{km}} + 20\log_{10}f_{\text{GHz}}$ dB describes spreading; nothing is absorbed.
- The ledger: EIRP $-$ path loss $-$ other losses $+$ $G/T$ $+$ 228.6 gives $C/N_0$ in dB-Hz. Subtracting $10\log_{10}R_b$ gives $E_b/N_0$, and subtracting the requirement gives the margin.
- The maximum rate at a given margin is $R_b = 10^{(C/N_0 - (E_b/N_0)_{\text{req}} - M)/10}$. For Voyager 1 this gives about 140 to 290 bit/s, close to its actual 160, from inputs that are known only approximately.
- Links from LEO and GEO work with margin to spare; deep-space links live at the edge, in the power-limited regime.
- Halving the rate, doubling the power and halving $T_{\text{sys}}$ each give 3 dB, and the ground end is usually the cheapest place to find them.
:::
