---
id: channel-capacity
title: Noise and Channel Capacity
summary: Thermal noise sets a floor and Shannon's theorem sets a ceiling, the highest bit rate any channel can carry without error.
minutes: 36
prereqs:
  - information-entropy
  - signals-bandwidth
exercises:
  - information-entropy
  - signals-bandwidth
objectives:
  - Compute thermal noise power from temperature and bandwidth
  - Apply the Shannon–Hartley theorem
  - Distinguish power-limited from bandwidth-limited links
  - Use $E_b/N_0$ and state the Shannon limit
terms:
  - channel-capacity
  - shannon-hartley-theorem
  - signal-to-noise-ratio
  - thermal-noise
  - eb-n0
  - noise-temperature
  - spectral-efficiency
  - shannon-limit
notes: "N = k T B (−228.6 dBW/K/Hz). C = B log2(1 + S/N). In the power-limited regime C ≈ 1.44 S/N0, and more
  bandwidth stops helping: deep space operates here. Shannon limit −1.59 dB. Widget: capacity vs bandwidth and
  SNR with the two regimes shaded."
---

Voyager 1 is more than 160 times as far from us as the Sun is, and it's still sending data home. Its transmitter puts out roughly 23 W, and what reaches a dish on the Earth is extraordinarily faint. The ground decodes it anyway, at a hundred or two bits per second.

Whether a link like that can work at all comes down to two things. One is how much noise the receiver has to dig the signal out of, and thermodynamics gives a simple answer to that. The other is the best rate anyone could get with that much noise and that much signal, and Shannon's best-known result answers it. His answer has a feature I wouldn't have guessed: beyond a certain point, giving a link more bandwidth hardly helps it at all.

## Noise: the floor

Start with the noise, because it's there whether anyone is transmitting or not. The electrons in every conductor at a temperature $T$ jostle about at random, and every warm object radiates, so any receiver picks up a small, fluctuating power from all that motion. How much?

We can guess the shape of the answer. Hotter things jostle harder, so it should grow with the temperature. It should grow with the bandwidth too, since a receiver that admits a wider range of frequencies admits more of the jostling. And the natural scale of thermal energy is $kT$, so the noise power ought to be $kT$ times something with the units of a frequency.

Statistical mechanics supplies the something. In [the signals lesson](lesson:signals-bandwidth) we saw that a waveform of bandwidth $B$ is completely described by $2B$ independent values per second, its samples; that's the [[sampling-theorem|sampling theorem]]. So the noise getting through the receiver has $2B$ independent degrees of freedom every second, and equipartition says that in thermal equilibrium each one holds an average energy of $\tfrac12 kT$. Multiply the two, and thermal agitation delivers

$$2B \times \tfrac12 kT = kTB$$

joules every second. I'll admit that's quick, and it takes some faith to apply equipartition to samples. Nyquist did it properly in 1928, by counting the modes of a transmission line running between two resistors, and got the same result. A receiver matched to its antenna, so that it takes all the power on offer, sees a noise power

$$N = k\,T\,B$$

where $k = 1.380649\times10^{-23}\,\text{J/K}$ is Boltzmann's constant (the $k_B$ of the earlier parts; link engineers drop the subscript), $T$ is the temperature in kelvin and $B$ the bandwidth in hertz.

That counting is classical, and it holds only while the energy of one photon, $hf$, is small beside $kT$. At radio frequencies it is: at 8.4 GHz, a band deep-space probes use, $hf/k$ comes to only 0.4 K, far colder than any receiver. For light it fails completely, and [the optical lessons](lesson:optical-comms) count photons instead.

This [[thermal-noise]] is white, meaning flat across frequency, which is why its power goes up in proportion to the bandwidth. Sample by sample, its amplitude is Gaussian, the bell curve of [the probability lesson](lesson:probability-noise). The power in each hertz of bandwidth is called the **noise spectral density**, and dividing $N = kTB$ by $B$ gives it at once:

$$N_0 = kT$$

in watts per hertz.

Link engineers do all of this in decibels, where multiplying becomes adding. Boltzmann's constant in decibels is $10\log_{10}k = -228.6\,\text{dBW/K/Hz}$, and that's a number worth memorizing. Add $10\log_{10}T$ and you have the noise density, $N_0 = -228.6 + 10\log_{10}T\ \text{dBW/Hz}$. Add $10\log_{10}B$ to that and you have the noise power in a bandwidth $B$.

Which temperature, though? Not the room's. The receiver's **[[noise-temperature]]** $T_{\text{sys}}$ is the temperature a resistor would have to be at to make as much noise as the whole receiving system does, and it gathers up every source: radiation from the sky and the ground coming in through the antenna, losses in the feed, and the first amplifier, called the low-noise amplifier (LNA). Amplifiers are often rated by a noise figure $F$ instead, related to it by $T = 290\,(F - 1)$ kelvin with $F$ as a plain ratio, so an LNA with a 1 dB noise figure, $F = 10^{0.1} = 1.26$, adds $290 \times 0.26 \approx 75$ K. A cooled receiver on a good dish, of the kind the [Deep Space Network](lesson:deep-space-network) uses, gets the whole system down to a few tens of kelvin. Much below that, the sky itself sets the limit.

:::example[The noise floor of a 1 MHz channel]
A receiver has $T_{\text{sys}} = 50\,\text{K}$ and a bandwidth $B = 1\,\text{MHz}$. How much noise power does it see?

---

In decibels it's two additions. Adding $10\log_{10}T$ to Boltzmann's constant gives the density:

$$N_0 = -228.6 + 10\log_{10}(50) = -228.6 + 17.0 = -211.6\,\text{dBW/Hz}$$

Then add the bandwidth. A megahertz is $10^6$ Hz, which is 60 in decibels:

$$N = N_0 + 10\log_{10}(10^{6}) = -211.6 + 60 = -151.6\,\text{dBW}$$

Back in watts that's $6.9\times10^{-16}\,\text{W}$. For comparison, a receiver at room temperature, $T = 290\,\text{K}$, would see $-144.0\,\text{dBW}$ in the same bandwidth. That's $-114\,\text{dBm}$ (decibels relative to a milliwatt, 30 more than in dBW), and it's the standard figure people quote for a 1 MHz channel. Whatever signal arrives at our receiver has to be measured against $-151.6\,\text{dBW}$.
:::

```problem
id: noise-power
level: 1
quick: true
cases:
  - {T: 290, B: 1e6}
  - {T: 100, B: 10e6}
  - {T: 50, B: 1e6}
  - {T: 20, B: 100e3}
  - {T: 150, B: 36e6}
  - {T: 30, B: 1e3}
derived:
  N: kB * T * B
  dbw: 10 * log10(N)
prompt: |
  A receiver has a system noise temperature of ${{T}}\,\text{K}$ and a bandwidth of ${{B}}\,\text{Hz}$. What is its thermal noise power $N = kTB$, in dBW?
answer: dbw
unit: dBW
abs: 0.3
hint: You can work in watts and convert at the end, or stay in decibels and add, $-228.6 + 10\log_{10}T + 10\log_{10}B$.
solution: |
  Multiply it out in watts first, with Boltzmann's constant, the temperature and the bandwidth:

  $$N = kTB = (1.3806\times10^{-23})({{T}})({{B}}) = {{N:3}}\,\text{W}$$

  Then convert to decibels relative to a watt:

  $$10\log_{10}N = {{dbw:4}}\,\text{dBW}$$
```

## The Shannon–Hartley theorem: the ceiling

Now put a signal on top of the noise. A channel of bandwidth $B$ receives a signal of power $S$, buried in noise of power $N$. What's the highest rate at which bits can get through it, if we insist that the chance of an error can be made as small as we like? Shannon answered this in 1948, building on earlier work by Hartley, and we can reach the form of his answer by counting.

Before any algebra, let's guess how it should go. The bandwidth decides how many numbers we get to send: by the sampling theorem, a signal of bandwidth $B$ is described by $2B$ independent numbers per second, and each one is a fresh chance to say something. So the capacity should be proportional to $B$. It should grow with the signal power as well, but I'd expect more slowly, because more power doesn't give us more numbers. It only lets each number carry more, and what one number can carry depends on how many of its values the receiver can tell apart through the noise.

So let's count the values. The receiver sees signal plus noise, and since the two are independent their powers add, so a received sample swings over a range of about $\sqrt{S+N}$ (an amplitude goes as the square root of a power). The noise blurs every value by about $\sqrt N$, and two values closer together than that get confused. The number of levels the receiver can tell apart is then about the range divided by the blur,

$$M \approx \frac{\sqrt{S+N}}{\sqrt N} = \sqrt{1 + \frac SN}$$

and that's what the drawing below shows. A choice among $M$ equally likely levels is worth $\log_2 M$ bits, as in [the last lesson](lesson:information-entropy), so each sample carries

$$\log_2\sqrt{1+\frac SN} = \tfrac12\log_2\!\left(1+\frac SN\right)\ \text{bits}$$

With $2B$ samples every second the rate is $2B \times \tfrac12\log_2(1+S/N)$ bits per second. The 2 and the ½ cancel, and that's Shannon's result.

::figure[The same noise blurs every level. Raising $S/N$ from 3 to 15 doubles the received range, $\sqrt{S+N}$, so twice as many levels fit and each sample carries one more bit.]{src="figures/channel-capacity-levels.svg" alt="Two received signals drawn as levels on a vertical amplitude axis, each level blurred by the same noise, shown as a bell-shaped spread about the level. On the left the total received range, about the square root of S plus N, holds two levels that can be told apart: 1 bit per sample. On the right the signal power is five times larger, the range is twice as tall, and four levels fit: 2 bits per sample. The number of levels is about the square root of 1 plus S over N."}

:::key[The Shannon–Hartley theorem]
$$C = B\log_2\!\left(1 + \frac{S}{N}\right)\quad\text{bit/s}$$

$C$ is the [[channel-capacity]]. At any rate below it, a suitable code can make errors as rare as we like; above it, no scheme, however clever, can.
:::

Check it. $S/N$ is a pure number, so $C$ comes out in bits per second, as it should. Turn the signal off and the logarithm is $\log_2 1 = 0$: no signal, no bits, which is the job of the 1 inside.

## Why the count comes out exact

Taken literally, the count of levels in the last section is only a heuristic. Gaussian noise doesn't stay politely inside a band of width $\sqrt N$. Every so often it throws a sample across to the next level, and that sample is read wrong. Shannon's way out was to stop looking one sample at a time. Code many samples together, and the noise, which is wild from sample to sample, becomes very predictable in total. For long blocks the "about" goes away. Here is his picture of why.

::figure[Shannon's picture, drawn in two dimensions. Each message is a point; noise moves it to somewhere on a small sphere around it; messages whose noise spheres do not overlap can be told apart.]{src="figures/channel-capacity-spheres.svg" alt="Shannon's picture in two dimensions standing for many. A block of samples is one point in space. Every received block lies inside a large sphere whose radius is set by signal plus noise power. Noise moves each transmitted point to somewhere on a small sphere around it, of radius set by the noise power. Messages can be told apart if their small noise spheres do not overlap, so the number of messages is about the ratio of the two volumes."}

:::derivation[Spheres in many dimensions]
Take a block of $n = 2BT$ samples, lasting a time $T$ (here, and only here, $T$ is a duration and not a temperature). Treat the whole block as a single point in $n$-dimensional space, one coordinate per sample. The sum of the squares of its coordinates, its squared distance from the origin, is then $n$ times the block's average power.

Now send it. The noise adds an independent Gaussian number to each coordinate, each with a mean square of $N$, so the squared distance the noise moves the point is the sum of $n$ of those squares. For large $n$ the law of large numbers makes that sum very nearly $nN$, with a spread that gets tiny beside $nN$ itself. So the received point lies almost exactly at a distance $\sqrt{nN}$ from the point that was sent: on the surface of a small sphere around it. The same reasoning applied to signal plus noise says that every received block lies within a sphere of radius $\sqrt{n(S+N)}$.

Messages can be told apart if their noise spheres don't overlap, as in the figure. How many can we fit? At most the ratio of the big volume to the small one, and volume in $n$ dimensions goes as the radius to the power $n$:

$$M \approx \left(\frac{\sqrt{n(S+N)}}{\sqrt{nN}}\right)^{n} = \left(1+\frac{S}{N}\right)^{n/2}$$

Take $\log_2$ to turn messages into bits, and that's $\tfrac{n}{2}\log_2(1+S/N)$ bits in a time $T$. Divide by $T$, and since $n/2T = B$, the rate is $B\log_2(1+S/N)$ bits per second, the same answer the count gave.

That's a bound from above, because we can't pack in more messages than the volumes allow. The other half, that the bound can actually be reached, was Shannon's real surprise. He showed that codewords chosen *at random* are, for long enough blocks, almost always far enough apart that the error rate goes to zero at any rate below $C$.
:::

## Reading the theorem

Say the [[shannon-hartley-theorem|Shannon–Hartley theorem]], $C = B\log_2(1+S/N)$, back in words: the capacity is the bandwidth times a *logarithm* of the [[signal-to-noise-ratio]]. It grows **linearly with bandwidth** but only **logarithmically with power**. At high SNR, where the 1 inside the logarithm hardly matters, doubling the power ($+3\,\text{dB}$) adds $\log_2 2 = 1$ to the logarithm, which buys one more bit per second for each hertz of bandwidth, and no more. Doubling the bandwidth at a fixed $S/N$ doubles the capacity, but keeping $S/N$ fixed while widening the band is harder than it sounds.

Dividing out the bandwidth leaves the capacity per hertz, $\eta = C/B = \log_2(1+S/N)$, called the [[spectral-efficiency]] and measured in bit/s/Hz. Two values make good landmarks. At 0 dB, where the signal and noise are equally strong, $\eta = \log_2 2 = 1$ bit/s/Hz. At 30 dB, where the signal is a thousand times stronger ($S/N = 1{,}000$), $\eta \approx 10$. A thousand times the power has bought ten times the rate. None of this says what to send to reach these rates. That takes a modulation, which is the next lesson, and error-correcting codes, which come [later in this part](lesson:error-correction).

:::think
A link has $S/N = 1$ (0 dB) in a bandwidth of 1 MHz, so its capacity is $(1\,\text{MHz})\log_2 2 = 1.00\,\text{Mbit/s}$. You may double *either* the bandwidth or the signal power. Which gives the larger capacity? Guess first, then work it out.

---

Doubling the power takes $S/N$ to 2, and $C = (1\,\text{MHz})\log_2 3 = 1.58\,\text{Mbit/s}$.

Doubling the bandwidth looks at least as good at first, since $C$ is proportional to $B$. But the noise power is $N = N_0B$ (that's $kTB$ again), so a 2 MHz receiver lets in twice as much noise, and the same signal now has $S/N = 0.5$. Then $C = (2\,\text{MHz})\log_2 1.5 = 1.17\,\text{Mbit/s}$. Here the power wins. The extra bandwidth brought extra noise in with it, and when the SNR is low that noise eats most of what the extra hertz had to offer.
:::

```problem
id: shannon-capacity
level: 1
quick: true
params:
  B: {choice: [1, 5, 10, 36, 100]}
  snr_db: {range: [0, 30], step: 2}
derived:
  snr: 10 ^ (snr_db / 10)
  C: B * log2(1 + snr)
prompts:
  - |
    A channel has ${{B}}\,\text{MHz}$ of bandwidth and an SNR of ${{snr_db}}\,\text{dB}$. What is its Shannon capacity, in Mbit/s?
  - |
    What is the capacity in Mbit/s of a ${{B}}\,\text{MHz}$ channel received at a signal-to-noise ratio of ${{snr_db}}\,\text{dB}$?
answer: C
unit: Mbit/s
hint: The formula wants $S/N$ as a plain ratio, not in decibels, so convert it first, $S/N = 10^{\text{dB}/10}$.
solution: |
  The SNR is given in decibels and the formula needs a plain ratio, so convert first:

  $$\frac{S}{N} = 10^{ {{snr_db}}/10 } = {{snr}}$$

  Now put it into the Shannon–Hartley theorem. With $B$ in MHz, the capacity comes out directly in Mbit/s:

  $$C = B\log_2(1 + S/N) = {{B}}\times\log_2({{snr}} + 1) = {{C:3}}\,\text{Mbit/s}$$
```

```problem
id: required-snr
level: 2
params:
  eta: {range: [0.5, 8], step: 0.5}
derived:
  snr: 2 ^ eta - 1
  dB: 10 * log10(snr)
prompt: |
  What is the minimum SNR, in dB, at which a channel can support a spectral efficiency of ${{eta}}\,\text{bit/s/Hz}$?
answer: dB
unit: dB
abs: 0.15
hint: Turn $\eta = \log_2(1 + S/N)$ around to get the ratio, then convert that to dB.
solution: |
  The spectral efficiency is $\eta = \log_2(1 + S/N)$. Undo the logarithm by raising 2 to the power of each side, then take away the 1:

  $$\frac{S}{N} = 2^{\eta} - 1 = 2^{ {{eta}} } - 1 = {{snr}}$$

  In decibels that's

  $$10\log_{10}({{snr}}) = {{dB:3}}\,\text{dB}$$

  At high rates, each additional bit/s/Hz costs about 3 dB more SNR, a doubling of the power.
```

## Two regimes

The question above about doubling the bandwidth showed the trap in writing the capacity with $S/N$ in it: change the bandwidth and $S/N$ changes too. So let's pull the bandwidth out where we can see it. Write the noise as $N = N_0B$ and call the received signal power $P$. Then

$$C = B\log_2\!\left(1 + \frac{P}{N_0 B}\right)$$

Everything the transmitter, the two antennas and the distance between them decide is now gathered into one combination, $P/N_0$, the **received signal-to-noise density**. It's a power divided by a power per hertz, so it has units of hertz, and engineers usually quote it in decibels relative to one hertz, written dB-Hz. The bandwidth has become a separate knob, and turning it shows two limits, depending on whether $P/N_0B$ is large or small.

When $P/N_0 B \gg 1$, the signal is much stronger than the noise in the band, and the link is **bandwidth-limited**. The 1 hardly matters, so $C \approx B\log_2(P/N_0B)$. As $B$ grows the logarithm only creeps down while the $B$ in front multiplies it, so the capacity is nearly proportional to the bandwidth. Cable modems, Wi-Fi and the user link of a broadband satellite work in this regime. They have plenty of signal, and what they're short of is spectrum.

When $P/N_0 B \ll 1$, the signal is buried under the noise in the band, and the link is **power-limited**. Now we can use the small-argument form of the logarithm, $\ln(1+x)\approx x$ for small $x$, from [the approximations lesson](lesson:approximations). Our logarithm is base 2, so switch bases first with $\log_2 y = \ln y/\ln 2$:

$$C = \frac{B}{\ln 2}\ln\!\left(1+\frac{P}{N_0B}\right) \;\longrightarrow\; \frac{B}{\ln 2}\,\frac{P}{N_0 B} = \frac{1}{\ln2}\,\frac{P}{N_0} \approx 1.443\,\frac{P}{N_0}$$

Look at what happened to the bandwidth. It canceled. Widening the channel lets in just enough extra noise to cancel what the extra width would have gained, and the capacity levels off at a ceiling of $1.443\,P/N_0$ that **no amount of bandwidth** can get past. The only way to raise the ceiling is to raise $P/N_0$, with more received power or a colder receiver, and there the dependence is linear: double $P/N_0$ and the ceiling doubles.

::widget{name="comms1-capacity"}

The boundary between the two regimes is where $P/N_0B = 1$, that is, at a bandwidth $B = P/N_0$, where the signal and the noise in the band are equally strong. Put that in and $C = (P/N_0)\log_2 2 = P/N_0$, which is already $\log_2 2/1.443 = 69\%$ of the ceiling. (In the figure, $P/N_0 = 60$ dB-Hz puts the boundary at 1 MHz; slide the bandwidth there and the share of the ceiling reads 69%.) Beyond a few times that bandwidth, additional spectrum is wasted.

The power-limited regime is where deep-space links live. A signal from the outer planets arrives with $S/N \ll 1$ in any bandwidth anyone would choose, so asking for more spectrum gets nowhere. What deep-space engineers chase instead is $P/N_0$: large dishes, cold receivers, higher frequencies (a dish of a given size gives more antenna gain at a higher frequency) and lasers. That's the twist promised at the start, and it holds on any link where the signal is scarce: to double the rate, double the received power.

:::example[Which regime is the link in?]
Go back to the receiver of the first example, with $T_{\text{sys}} = 50\,\text{K}$ and so $N_0 = -211.6\,\text{dBW/Hz}$. It now picks up a signal of $P = -150\,\text{dBW}$ through a $1\,\text{MHz}$ channel. What is the capacity, and how much would unlimited bandwidth add?

---

First $P/N_0$. In decibels a ratio is a difference, so $P/N_0 = -150 - (-211.6) = 61.6\,\text{dB-Hz}$, which is $1.45\times10^{6}\,\text{Hz}$. In a 1 MHz band the signal-to-noise ratio is that divided by the bandwidth, $S/N = 1.45\times10^{6}/10^{6} = 1.45$ (1.6 dB). That's close to the boundary between the regimes, and

$$C = (1\,\text{MHz})\log_2(1 + 1.45) = 1.29\,\text{Mbit/s}$$

With unlimited bandwidth the ceiling would be $1.443\times1.45\times10^{6} = 2.09\times10^{6}\,\text{bit/s}$, or $2.09\,\text{Mbit/s}$, so this channel already delivers 62% of it. What would ten times the spectrum buy? At 10 MHz, $S/N$ drops tenfold to 0.145, and the capacity rises only to about $1.95\,\text{Mbit/s}$: a gain of 50% for ten times the bandwidth. For a bigger step we have to raise $P/N_0$, and 3 dB more received power, a doubling, would double the ceiling.
:::

```problem
id: regime-fraction
level: 2
params:
  cn0: {range: [40, 80], step: 5}
  Bm: {choice: [0.01, 0.1, 1, 10, 100]}
derived:
  pn0: 10 ^ (cn0 / 10)
  B: Bm * 1e6
  C: B * log2(1 + pn0 / B)
  Cinf: pn0 / ln(2)
  pct: 100 * C / Cinf
prompt: |
  A link has a received $P/N_0 = {{cn0}}\,\text{dB-Hz}$ and is given ${{Bm}}\,\text{MHz}$ of bandwidth. What percentage of the infinite-bandwidth capacity limit, $1.443\,P/N_0$, does its capacity reach?
answer: pct
unit: "%"
tolerance: 0.03
hints:
  - Turn $P/N_0$ into hertz with $10^{\text{dB}/10}$. Then work out the actual capacity from the Shannon–Hartley theorem, with the bandwidth in hertz, and the limit as $1.443\,P/N_0$.
solution: |
  First turn $P/N_0$ from dB-Hz into hertz: $P/N_0 = 10^{ {{cn0}}/10 } = {{pn0:4}}\,\text{Hz}$.

  Next the actual capacity, from the Shannon–Hartley theorem with $N = N_0B$ and the bandwidth in hertz: $C = B\log_2(1 + P/N_0B) = {{C:4}}\,\text{bit/s}$.

  The ceiling it's heading for is $P/(N_0\ln2) = {{Cinf:4}}\,\text{bit/s}$.

  So the link reaches ${{pct:3}}\%$ of it. A bandwidth far below $P/N_0$ captures little of the ceiling, and one far above it captures almost all of it.
```

```problem
id: capacity-meaning
type: self
level: 2
prompts:
  - |
    A deep-space mission has a data rate set by its received power. An engineer proposes "give the downlink ten times the bandwidth". Explain, using the Shannon–Hartley theorem, why this will not help much, and name two things that would.
  - |
    Explain what is meant by the "power-limited regime" and why bandwidth stops helping in it.
rubric:
  - In the power-limited regime $S/N \ll 1$, so $C \approx 1.443\,P/N_0$, independent of bandwidth
  - More bandwidth admits proportionally more noise, which cancels the benefit
  - Capacity rises in proportion to received power, so the remedy is to raise $P/N_0$ (larger antennas, lower noise temperature, more transmit power, shorter distance, higher frequency, an optical link)
solution: |
  Start from the regime. A link is power-limited when $S/N \ll 1$ in its band, as a deep-space downlink is, and then the approximation $\ln(1+x)\approx x$ turns the Shannon–Hartley theorem into $C \approx 1.443\,P/N_0$, and the bandwidth has dropped out of it. The reason is that the noise is $N = N_0B$: widening the channel lets in more noise in exact proportion to the extra spectrum, so ten times the bandwidth gives a tenth of the SNR, and the two cancel. Widening the band gains very little.

  What helps is raising $P/N_0$, because in this regime the capacity is directly proportional to it. That means larger antennas at either end (more gain), a colder receiver (a lower $N_0$), more transmit power, a shorter distance, or a move to a higher frequency or to an optical link, where an aperture of a given size makes a much narrower beam.
```

```problem
id: ultimate-ceiling
level: 3
params:
  P: {range: [-195, -180], step: 1}
  T: {choice: [15, 20, 25, 30, 40]}
derived:
  N0: -228.6 + 10 * log10(T)
  cn0: P - N0
  Cinf: 10 ^ (cn0 / 10) / ln(2)
prompt: |
  A probe's signal arrives at a ground station with a received power of ${{P}}\,\text{dBW}$. The receiver has a system noise temperature of ${{T}}\,\text{K}$. Whatever bandwidth and modulation are used, what is the largest data rate, in bit/s, that can ever be sent reliably?
answer: Cinf
unit: bit/s
tolerance: 0.05
hints:
  - First find $N_0$ in dBW/Hz, then $P/N_0$ in dB-Hz.
  - With no limit on bandwidth, the capacity tends to $1.443\,P/N_0$.
solution: |
  Whatever we do with the bandwidth, the most we can get is the power-limited ceiling, so what we need is $P/N_0$. Start with the noise density, from Boltzmann's constant in decibels and the temperature:

  $N_0 = -228.6 + 10\log_{10}({{T}}) = {{N0:5}}\,\text{dBW/Hz}$.

  The ratio is a subtraction in decibels: $P/N_0 = {{P}} - ({{N0:5}}) = {{cn0:4}}\,\text{dB-Hz}$, that is, $10^{ {{cn0:4}}/10 }$ Hz.

  $$C_\infty = 1.443\,\frac{P}{N_0} \approx {{Cinf:3}}\,\text{bit/s}$$

  That's an absolute ceiling, reached only by an ideal code at vanishing spectral efficiency. Real systems get a fraction of it, and keep a margin besides.
```

## Energy per bit and the Shannon limit

Comparing two links by their received power isn't quite fair, because a link that sends ten times as many bits per second needs more power just to keep up. What matters to each bit is how much signal energy it gets to fight the noise with. So engineers divide the received power by the information rate: if bits go out at $R_b$ per second, each one gets an energy $E_b = P/R_b$ (watts are joules per second, and dividing by bits per second leaves joules per bit). The noise density $N_0$ is in watts per hertz, which is joules too, so the ratio of the two is a pure number:

$$\frac{E_b}{N_0} = \frac{P}{N_0 R_b}$$

This ratio, [[eb-n0]], is the common measure in link design, and it's tied to the quantities we already have. Multiply and divide by $B$, and the first factor is the signal-to-noise ratio in the band while the second is one over the spectral efficiency the link runs at, $\eta = R_b/B$:

$$\frac{E_b}{N_0} = \frac{P}{N_0B}\cdot\frac{B}{R_b} = \frac{S/N}{\eta}$$

Now we can ask how little energy per bit could possibly do. Run the link right at capacity, $R_b = C$. Then $\eta = C/B = \log_2(1+S/N)$, and raising 2 to the power of each side turns that around to $S/N = 2^\eta - 1$. Put that into $E_b/N_0 = (S/N)/\eta$:

$$\frac{E_b}{N_0}\bigg|_{\min} = \frac{2^{\eta} - 1}{\eta}$$

Here is what that gives at a few spectral efficiencies.

| $\eta$ (bit/s/Hz) | Minimum $E_b/N_0$ |
|:--:|:--:|
| 0.1 | −1.44 dB |
| 0.5 | −0.82 dB |
| 1 | 0 dB |
| 2 | 1.76 dB |
| 4 | 5.74 dB |
| 8 | 15.0 dB |

Packing more bits into each hertz costs energy per bit: going from 1 to 8 bit/s/Hz costs 15 dB, about thirty times the energy for every bit. Going the other way, spreading each bit over many hertz, is economical in energy. How economical can it get? As $\eta \to 0$ the numerator goes to zero as well, so we have zero over zero. Write $2^\eta = e^{\eta\ln2}$, and for small $\eta$ use $e^x \approx 1 + x$:

$$\frac{2^{\eta} - 1}{\eta} \approx \frac{(1 + \eta\ln 2) - 1}{\eta} = \ln 2 = 0.693$$

In decibels, $10\log_{10}0.693$ is

$$-1.59\,\text{dB}$$

This is the **[[shannon-limit]]**. Below $E_b/N_0 = -1.59\,\text{dB}$ no coding scheme can communicate reliably, at any rate and in any bandwidth. It's the power-limited ceiling of the last section again, written per bit: that ceiling said $R_b \le C_\infty = 1.443\,P/N_0 = P/(N_0\ln 2)$, and turned around that's $P/(N_0R_b) = E_b/N_0 \geq 0.693$. Modern codes (turbo and LDPC codes) operate within about a decibel of the limit for their code rate, which at low rates is close to this one, and that's how a probe with very little signal can still send its data home.

```problem
id: ebn0-from-cn0
level: 2
cases:
  - {cn0: 40, Rb: 1000}
  - {cn0: 45, Rb: 2000}
  - {cn0: 50, Rb: 10000}
  - {cn0: 60, Rb: 100000}
  - {cn0: 70, Rb: 1000000}
  - {cn0: 55, Rb: 250000}
derived:
  lrb: 10 * log10(Rb)
  ebn0: cn0 - lrb
prompt: |
  A link delivers $P/N_0 = {{cn0}}\,\text{dB-Hz}$ and its data rate is ${{Rb}}\,\text{bit/s}$. What $E_b/N_0$ does it achieve, in dB?
answer: ebn0
unit: dB
abs: 0.15
hint: $E_b/N_0 = (P/N_0)/R_b$, and dividing becomes subtracting in decibels, so take $10\log_{10}R_b$ away from $P/N_0$ in dB-Hz.
solution: |
  Since $E_b/N_0 = (P/N_0)/R_b$, the division turns into a subtraction in decibels. The data rate in decibels is $10\log_{10}({{Rb}}) = {{lrb}}$, so

  $$\frac{E_b}{N_0} = {{cn0}} - 10\log_{10}({{Rb}}) = {{cn0}} - {{lrb}} = {{ebn0:3}}\,\text{dB}$$
```

```problem
id: shannon-min-ebn0
level: 2
params:
  eta: {choice: [0.25, 0.5, 1, 2, 3, 4, 6]}
derived:
  v: (2 ^ eta - 1) / eta
  dB: 10 * log10(v)
prompt: |
  What is the smallest $E_b/N_0$, in dB, at which any scheme can operate reliably at a spectral efficiency of ${{eta}}\,\text{bit/s/Hz}$?
answer: dB
unit: dB
abs: 0.1
solution: |
  Put the spectral efficiency into the minimum we derived for a link running right at capacity, then convert to decibels:

  $$\left.\frac{E_b}{N_0}\right|_{\min} = \frac{2^{\eta} - 1}{\eta} = \frac{2^{ {{eta}} } - 1}{ {{eta}} } = {{v}} \;\Rightarrow\; {{dB:.2f}}\,\text{dB}$$

  Even a perfect code needs this much energy per bit at this spectral efficiency. As $\eta\to0$ it falls toward $-1.59\,\text{dB}$.
```

:::recap
- Thermal noise is $N = kTB$, with $N_0 = kT$ and $10\log_{10}k = -228.6\,\text{dBW/K/Hz}$. The system noise temperature $T_{\text{sys}}$ combines the sky, the feed losses and the first amplifier.
- The Shannon–Hartley theorem gives $C = B\log_2(1+S/N)$, linear in bandwidth and logarithmic in power.
- At high SNR a link is bandwidth-limited. At low SNR it is power-limited: $C\to1.443\,P/N_0$, and more bandwidth does not help. Deep-space links operate there.
- $E_b/N_0 = (P/N_0)/R_b$. The minimum for spectral efficiency $\eta$ is $(2^\eta-1)/\eta$, which falls to the Shannon limit of $-1.59\,\text{dB}$.
- The next lesson covers [modulation](lesson:modulation), the practical way of putting bits on a carrier, and how close it comes to these limits.
:::
