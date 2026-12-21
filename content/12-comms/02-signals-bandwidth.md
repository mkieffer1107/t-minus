---
id: signals-bandwidth
title: Signals, Spectra and Bandwidth
summary: What bandwidth means, why short pulses need wide spectra, how many symbols a channel can carry, and how fast a signal must be sampled.
minutes: 35
prereqs:
  - fourier
  - em-waves
exercises:
  - fourier
objectives:
  - Define bandwidth for baseband and passband signals
  - Explain the trade between pulse width and bandwidth
  - State and apply the sampling theorem
  - Explain how a carrier shifts a baseband signal up in frequency
terms:
  - bandwidth
  - sampling-theorem
  - baseband-signal
  - carrier-wave
  - passband
  - symbol
notes: 'Readers ask directly "what does bandwidth mean?", so the lesson answers it plainly first, then rigorously.
  Widget: pulse-train generator showing time signal and spectrum side by side as the pulse narrows; second
  mode shows a carrier shifting the spectrum.'
---

A telephone line passes frequencies from about 300 Hz to 3,400 Hz, and not much outside that range. A voice still comes through it well enough to recognize. Play an orchestra down the same line, though, and it sounds thin, because its high notes don't get through. That range of frequencies the line will carry, a little over 3 kHz of it, is the line's [[bandwidth]], and every link to a spacecraft has a bandwidth of its own.

"Bandwidth" is also one of the most loosely used words in engineering. You'll hear it used for data rates, for capacity, for almost anything that means "how much", so here's the plain answer first.

:::key[Bandwidth, plainly]
Bandwidth is a **width in frequency**, measured in hertz. It's the range of frequencies a signal occupies, or that a channel lets through. A signal spread over a wider range can change faster, and so it can carry more symbols each second. Bandwidth isn't a data rate, even though everyday speech uses it that way ("my broadband bandwidth is 100 megabit"). In this course bandwidth is always in Hz, and a speed in bits per second is a *bit rate*.
:::

## Occupying frequency

A signal's [[spectrum]], from [the Fourier lesson](lesson:fourier), says how much of each sinusoid it contains, and bandwidth is a statement about where that spectrum lives. There are two situations to tell apart.

The first is a signal whose spectrum sits around zero frequency. A voice is like that, and so is the voltage coming out of a sensor, and so is a stream of 1s and 0s sent down a wire as high and low voltages. These are [[baseband-signal|baseband]] signals. Since the spectrum starts at zero, the only question is how high it reaches, so the bandwidth $B$ is just the highest frequency in it, and the signal occupies the range from $0$ to $B$.

The second is a signal whose spectrum sits around some high frequency $f_c$, which is where a radio signal lives. A spacecraft transmitting a signal 10 MHz wide at 8.4 GHz occupies the stretch from 8.395 to 8.405 GHz: a [[passband]] of width $B = 10\,\text{MHz}$, centered on $f_c$. The 8.4 GHz is the frequency of the [[carrier-wave]], a steady sinusoid that on its own carries no message. Its only job is to move the signal up to a frequency an antenna can radiate (the last section of this lesson shows how). So a passband signal comes with two numbers, where it sits and how wide it is, and only the second is its bandwidth.

Both definitions quietly assume that the spectrum has an edge, a frequency where it stops, and real spectra don't have one. They fade away gradually, often in ripples that go on and on, so every figure for a bandwidth hides a choice of where to call the edge. Engineers make that choice in several ways:

| Definition | Meaning |
|:--|:--|
| Null-to-null | Distance between the first spectral zeros on either side of the peak |
| 3 dB | Where the power falls to half the peak ($-3\,\text{dB}$) |
| Occupied | The band holding, say, 99% of the power |
| Noise-equivalent | The width of an ideal rectangular filter that passes the same noise power |

They usually differ by a modest factor, which is enough to matter, so when someone quotes you a bandwidth it's worth asking which one they mean. Regulators, who share the radio spectrum out among its users, care most about the occupied bandwidth, since that's the stretch a signal actually takes away from its neighbors.

## Pulse width and bandwidth

Why should a signal that changes fast need a wide range of frequencies? Let's take the simplest fast thing there is, a single rectangular pulse: the voltage jumps up, stays there for a time $\tau$, and drops back. A bit sent down a wire looks roughly like that. How much of a sinusoid of frequency $f$ does it contain?

The Fourier transform answers by multiplying the pulse by the sinusoid and integrating over the pulse, and you can see how that will come out before doing any algebra. At a low frequency the sinusoid hardly changes across the width of the pulse, so the product keeps one sign and the integral is large. As $f$ rises, more of a cycle fits inside the pulse, and its positive and negative parts start to cancel. At $f = 1/\tau$ exactly one whole cycle fits, the positive half cancels the negative half completely, and the integral is zero. So we expect a spectrum that's big at low frequencies and has its first zero at $1/\tau$.

Now the algebra, which we did once in the Fourier lesson for a pulse of height 1. The integral of $e^{-j2\pi f t}$ is the same exponential divided by $-j2\pi f$. Put in the limits $\pm\tau/2$, then use Euler's formula in the form $e^{j\theta} - e^{-j\theta} = 2j\sin\theta$ to turn the difference of exponentials into a sine:

$$X(f) = \int_{-\tau/2}^{\tau/2} e^{-j2\pi f t}\,dt = \frac{e^{j\pi f\tau} - e^{-j\pi f\tau}}{j2\pi f} = \frac{\sin(\pi f \tau)}{\pi f} = \tau\,\frac{\sin(\pi f\tau)}{\pi f\tau}$$

The last step only multiplies top and bottom by $\tau$, to bring out the shape $\sin u/u$, which is called the sinc function. It's 1 at $u = 0$, so the spectrum starts at $\tau$, the area of the pulse. It first reaches zero when $\pi f\tau = \pi$, which is at $f = 1/\tau$, just where the argument about one whole cycle put it.

::figure[A pulse and the magnitude of its spectrum, side by side. Halving the pulse width moves the first zero of the spectrum from $1/\tau$ out to $2/\tau$: the shorter pulse needs twice the range of frequencies.]{src="figures/signals-bandwidth-pulse-spectrum.svg" alt="Two rectangular pulses and their spectra, side by side. On the left, a pulse of width tau and, below it, a pulse half as wide. On the right, the magnitude of each spectrum: the wide pulse has a narrow spectrum whose first zero is at 1 over tau; the narrow pulse has a spectrum twice as wide, with its first zero at 2 over tau."}

Squeeze the pulse and the spectrum spreads out; stretch it and the spectrum pulls in. The drawing shows two widths, and in the figure below you can try any width you like.

::widget{name="comms1-pulse-spectrum"}

So **the bandwidth is about $1/\tau$**, a plain reciprocal, and that's the reason fast signals are wide ones. If I had to keep one thing from this page it would be that. It's the [[time-frequency-tradeoff]] from the Fourier lesson, the same mathematics that sits under Heisenberg's uncertainty principle, and it doesn't depend on the pulse being a rectangle. Whatever the shape, the duration times the bandwidth stays of order one, with the exact number depending on how you choose to measure the two widths.

:::think
Suppose we want to send bits twice as fast down a wire, so we halve the width of each pulse. What does that do to the bandwidth the wire has to carry? And what happens to the bits if the wire can't carry it?

---

Halving $\tau$ doubles the bandwidth, since it goes as $1/\tau$. Now suppose the wire, or the filter at the front of the receiver, is narrower than that. It strips off the high-frequency part of each pulse, and without its high frequencies a pulse can't keep its sharp edges, so it smears out in time. Neighboring pulses start to overlap and each bit leaks into the ones beside it. This is called *intersymbol interference*, and where the receiver should see a clean row of separate bits, it sees a blur.
:::

```problem
id: null-bandwidth
level: 1
quick: true
params:
  tau: {range: [0.1, 5], step: 0.1}
derived:
  B: 1 / tau
prompts:
  - |
    A rectangular pulse is ${{tau}}\,\mu\text{s}$ wide. At what frequency, in MHz, is the first null of its spectrum? (That's its first-null baseband bandwidth.)
  - |
    A transmitter sends rectangular pulses ${{tau}}\,\mu\text{s}$ wide. What is the first-null bandwidth of one pulse, in MHz?
answer: B
unit: MHz
hint: The spectrum first reaches zero at $1/\tau$. With $\tau$ in microseconds, one over it comes out in megahertz.
solution: |
  The spectrum first reaches zero at the frequency whose cycle just fits inside the pulse, $f = 1/\tau$. One over a microsecond is a megahertz, so

  $$B \approx \frac{1}{\tau} = \frac{1}{ {{tau}}\,\mu\text{s} } = {{B:3}}\,\text{MHz}$$
```

## How many symbols a channel can carry

Nyquist turned that blur into a limit. He showed that a baseband channel of bandwidth $B$ can carry at most **$2B$ symbols per second** without them interfering with each other, and that the limit is reached with a carefully shaped pulse, not with a rectangle.

The word "symbol" will be everywhere from here on, so let me pin it down. A [[symbol]] is one of the distinct waveforms a transmitter can send in one signaling interval. On a wire it might be a pulse of $+1$ volt or $-1$ volt; on a radio link, later in the course, it might be a burst of carrier at one of four phases. The symbol rate is counted in symbols per second, also called baud.

Where does the $2B$ come from? We can find it by running the rectangle and the sinc the other way around. A moment ago the rectangle was in time and the sinc came out in frequency. Now put the rectangle in frequency: a spectrum that's flat from $-B$ to $B$ and zero outside. That's the most a channel of bandwidth $B$ can pass, every one of its frequencies at full strength and nothing beyond. What pulse has that spectrum? Getting back from frequency to time is the same kind of integral with the sign of the exponent flipped, and over a symmetric range the flip makes no difference. So it's the integral we just did, with $t$ and $f$ trading places and the width $\tau$ replaced by $2B$:

$$\int_{-B}^{B} e^{j2\pi f t}\,df = \frac{\sin(2\pi B t)}{\pi t} = 2B\,\frac{\sin(2\pi Bt)}{2\pi Bt}$$

The $2B$ in front only sets the height, so the pulse we want is $\sin(2\pi Bt)/(2\pi Bt)$, a sinc in time.

At first sight it looks like a poor choice. Its ripples go on forever on both sides, so every pulse overlaps every other one. But look at where it's zero. The sine vanishes whenever $2\pi Bt$ is a whole multiple of $\pi$, which happens at every multiple of $1/2B$, all except $t = 0$, where the fraction is 1. So suppose we launch one of these pulses every $1/2B$ seconds, each multiplied by its symbol. At the center of any one pulse, all the others are passing through zero. A receiver that looks only at those instants reads each symbol on its own, with nothing from its neighbors, and it gets a new one every $1/2B$ seconds. That's $2B$ symbols per second.

Why can't we go faster? Here I have to borrow a result from the next section: a signal of bandwidth $B$ has only $2B$ independent values per second, so there's no room in it for more independent symbols than that.

The ideal pulse is no good in real hardware, though. Its ripples die away slowly, only as $1/t$, so if the receiver's clock is a little off and it samples just beside the zero crossings, a small piece of each of many neighbors leaks in, and those pieces add up. Practical systems use raised-cosine pulses instead. Their spectrum doesn't stop dead at the edge but fades out gently, and in return the pulse's ripples die away much faster. How far the spectrum spreads beyond the minimum is set by a roll-off factor $\alpha$, between 0 and 1. At $\alpha = 0$ we're back to the ideal sinc, and at $\alpha = 1$ the spectrum is twice as wide as the minimum. A baseband stream of these pulses at a symbol rate $R_s$ occupies

$$B_{\text{base}} = \frac{R_s}{2}\,(1+\alpha)$$

instead of the $R_s/2$ that Nyquist's limit allows. Put on a carrier, the same stream takes twice as much. Multiplying by a carrier copies the spectrum onto both sides of $f_c$ (the last section of this lesson shows why), so the band runs from $f_c - B_{\text{base}}$ to $f_c + B_{\text{base}}$, and its width is

$$B_{\text{pass}} = R_s\,(1+\alpha)$$

Satellite standards typically use values of $\alpha$ between 0.2 and 0.35. A satellite sending 10 million symbols a second with $\alpha = 0.35$ therefore needs $10 \times 1.35 = 13.5\,\text{MHz}$.

Look at what $R_s(1+\alpha)$ depends on, and what it doesn't. **The bandwidth is set by the symbol rate**, and the bit rate doesn't appear in it at all. How many bits each symbol carries is a separate question, and it's the subject of the [modulation lesson](lesson:modulation).

```problem
id: nyquist-rate
level: 1
params:
  B: {range: [10, 5000], step: 10}
derived:
  Rs: 2 * B
prompt: |
  A baseband channel passes frequencies from $0$ to ${{B}}\,\text{kHz}$. With ideal Nyquist signaling, what's the highest symbol rate, in kilosymbols per second, it can carry without intersymbol interference?
answer: Rs
unit: ksym/s
hint: A baseband channel of bandwidth $B$ carries at most $2B$ symbols per second.
solution: |
  Ideal sinc pulses, one every $1/2B$ seconds, each passing through zero at the centers of all the others, give the most a baseband channel allows. With $B$ in kilohertz the rate comes out in thousands of symbols per second:

  $$R_s = 2B = 2\times{{B}} = {{Rs}}\,\text{ksym/s}$$
```

```problem
id: raised-cosine-bw
level: 2
params:
  Rs: {choice: [1, 5, 10, 20, 50]}
  alpha: {choice: [0.2, 0.25, 0.35]}
derived:
  B: Rs * (1 + alpha)
prompt: |
  A satellite sends ${{Rs}}\,\text{Msym/s}$ using raised-cosine pulses with a roll-off of $\alpha = {{alpha}}$. How much passband bandwidth, in MHz, does the signal occupy?
answer: B
unit: MHz
hint: On a carrier, the signal occupies $R_s(1+\alpha)$.
solution: |
  In baseband the pulses would take $R_s(1+\alpha)/2$, and the carrier copies that onto both sides of $f_c$, which doubles it. With the symbol rate in millions per second, the width comes out in megahertz:

  $$B = R_s(1+\alpha) = {{Rs}}\times(1 + {{alpha}}) = {{B}}\,\text{MHz}$$
```

```problem
id: bandwidth-explain
type: self
level: 1
prompts:
  - |
    A colleague says "we have a 100 MHz bandwidth link, so it carries 100 megabits per second". In three or four sentences, say what's right about that statement and what's wrong with it.
  - |
    Explain to a friend, in your own words, what the "bandwidth" of a radio signal means, and why speeding up a signal makes it need more of it.
rubric:
  - Bandwidth is a width in frequency (Hz), not a bit rate
  - A faster symbol rate means shorter pulses, and shorter pulses have wider spectra (width about $1/\tau$)
  - Bits per second also depend on how many bits each symbol carries, which is a choice of modulation
  - Bandwidth limits the symbol rate (about $B$ symbols per second in a passband), so together with the bits per symbol it sets the ceiling on the bit rate
solution: |
  Bandwidth is a width in frequency, measured in hertz. What it limits is how many symbols per second you can send, because a faster signal is made of shorter pulses, and shorter pulses have proportionally wider spectra. A 100 MHz passband, for example, carries at most about 100 million symbols a second. So the bandwidth does set a ceiling on the rate. But the bit rate is the symbol rate multiplied by the number of bits each symbol carries, so a 100 MHz link might carry anything from tens of megabits per second to several hundred, depending on the modulation and the noise. The everyday shorthand "100 MHz means 100 Mbit/s" mixes up a width with a rate.
```

## Sampling: how often to look

Bandwidth also tells us how often we have to *look* at a signal. A pressure transducer or an accelerometer on a rocket puts out a voltage that varies continuously, and the computer recording it can only read it so many times a second. How often must it look so as not to miss anything?

Suppose the signal is band-limited to $B$, which means there's nothing in its spectrum above $B$. The [[sampling-theorem]] of Nyquist and Shannon says that we can rebuild it **exactly**, every value in between the samples included, from samples taken at a rate

$$f_s > 2B$$

The minimum rate, $2B$, is called the Nyquist rate.

"Exactly" sounds too good. Between two samples, you'd think, the signal could do whatever it liked. But a band-limited signal can't vary quickly enough between samples to hide anything there, and we've already met the pieces it's built from. Any signal of bandwidth $B$ can be written as a sum of the pulses $\sin(2\pi Bt)/(2\pi Bt)$ from the last section, spaced $1/2B$ apart, each one weighted by the signal's value at its center:

$$x(t) = \sum_{n} x\!\left(\frac{n}{2B}\right)\frac{\sin\big(2\pi B t - \pi n\big)}{2\pi Bt - \pi n}$$

(Shifting the pulse to center on $t = n/2B$ turns $2\pi Bt$ into $2\pi B(t - n/2B) = 2\pi Bt - \pi n$.) Each pulse is zero at all the other centers, so the sum passes through every sample, and between the samples it's fixed by them. Those values, $2B$ of them per second, are all there is to know about the signal.

That's why an audio CD samples at 44.1 kHz. Human hearing stops near 20 kHz, twice that is $2\times20 = 40$ kHz, and the extra leaves room for the roll-off of the filter in front of the sampler, since no real filter can go from passing everything to passing nothing at a single frequency.

What happens if the signal does contain something above half the sample rate? It gets misrepresented, and it's worth seeing exactly how. At the sampling instants $t_n = n/f_s$, a tone of frequency $f$ has the values $\cos(2\pi f n/f_s)$. Now replace $f$ by $f - kf_s$, for any whole number $k$. Each argument changes by $2\pi k f_s \cdot n/f_s = 2\pi kn$, a whole number of turns, so every sample comes out exactly the same. From the samples alone there's no telling $f$ from $f - f_s$, or from $f - 2f_s$, or any of the rest. A cosine doesn't care about the sign of its frequency either, so what the data will seem to show is the lowest of them, the **alias** frequency

$$f_{\text{alias}} = \left| f - k f_s \right|, \quad k = \text{round}(f/f_s)$$

Try it on sound. A 30 kHz tone sampled at 44.1 kHz has $f/f_s = 0.68$, which rounds to $k = 1$, so it shows up at $|30 - 44.1| = 14.1$ kHz. That's an ordinary audible frequency, and in the recording it can't be told apart from a real 14.1 kHz tone. Nothing you do to the data afterward can remove it, because the information that would tell the two apart was never recorded. So the protection has to come before the sampler, as an analog *anti-aliasing filter* that removes everything above $f_s/2$ before it can fold down.

:::example[Vibration on a rocket]
A flight accelerometer is sampled at $f_s = 1{,}200\,\text{Hz}$. The engine has a strong vibration at $f = 1{,}500\,\text{Hz}$. What does the telemetry show?

---

A sample rate of 1,200 Hz can only represent frequencies up to $f_s/2 = 600\,\text{Hz}$, and 1,500 Hz is well above that, so we know it will fold down somewhere below 600. To find where, take the multiple of $f_s$ nearest the vibration. $1{,}500/1{,}200 = 1.25$, which rounds to $k = 1$, so the nearest multiple is $1\times1{,}200$ and

$$f_{\text{alias}} = |1{,}500 - 1{,}200| = 300\,\text{Hz}$$

The engineers on the ground see a clean 300 Hz vibration, with the full amplitude of the real one, at a frequency where nothing is vibrating. The cure is to filter out everything above 600 Hz in analog hardware *before* the sampler (or to sample faster and filter digitally), and to know the bandwidth of the sensor itself.
:::

::figure[A 1,500 Hz vibration sampled at 1,200 Hz. Between samples the real wave completes one and a quarter cycles, so each sample catches it a quarter-cycle further on, exactly as it would catch a 300 Hz wave.]{src="figures/signals-bandwidth-alias.svg" alt="A 1,500 hertz vibration, drawn as a fast wave, sampled 1,200 times a second. The sample points, marked as dots, fall exactly on a slow 300 hertz wave, drawn in color. From the samples alone the two cannot be told apart."}

The sampling theorem can also be read the other way around, and that reading is the one we'll lean on later. A signal of bandwidth $B$ is completely described by $2B$ numbers per second: that's how many independent degrees of freedom it has per unit time. It's also the reason Nyquist's $2B$ symbols per second is a ceiling, since you can't fit more independent symbols into a signal than it has independent values. The idea comes back in [the channel capacity lesson](lesson:channel-capacity), where we ask how many bits each of those numbers can carry once there's noise on top.

```problem
id: alias-frequency
level: 2
params:
  fs: {range: [800, 2000], step: 100}
  f: {range: [600, 4000], step: 50}
require:
  - f > fs / 2
  - abs(f - round(f / fs, 0) * fs) > 30
derived:
  k: round(f / fs, 0)
  fa: abs(f - k * fs)
  nyq: fs / 2
prompt: |
  A sensor signal containing a pure ${{f}}\,\text{Hz}$ tone is sampled at ${{fs}}\,\text{Hz}$ with no anti-aliasing filter. At what frequency, in Hz, does the tone show up in the sampled data?
answer: fa
unit: Hz
abs: 1
hints:
  - Find the whole-number multiple $k f_s$ of the sample rate that's closest to the tone.
solution: |
  The multiple of $f_s = {{fs}}\,\text{Hz}$ closest to ${{f}}\,\text{Hz}$ has $k = {{k}}$, so
  $$f_{\text{alias}} = |{{f}} - {{k}}\times{{fs}}| = {{fa}}\,\text{Hz}$$
  The tone is above the Nyquist frequency $f_s/2 = {{nyq}}\,\text{Hz}$, so the samples can't show it where it really is, and it folds down to ${{fa}}\,\text{Hz}$.
```

```problem
id: telemetry-bandwidth
level: 3
params:
  N: {range: [4, 24], step: 2}
  Bs: {range: [50, 500], step: 50}
  n: {choice: [10, 12, 14, 16]}
derived:
  fs: 2 * Bs
  Rb: N * fs * n
  B: Rb / 2 / 1000
prompt: |
  A vehicle samples ${{N}}$ sensor channels, each band-limited to ${{Bs}}\,\text{Hz}$, at the Nyquist rate, with ${{n}}$ bits per sample. The bits go out as a baseband stream of binary symbols (one bit per symbol) through an ideal Nyquist channel. What's the smallest channel bandwidth, in kHz, that this stream needs?
answer: B
unit: kHz
hints:
  - Each channel is sampled at $2B_s$, and the total bit rate is channels × samples per second × bits per sample.
  - An ideal baseband channel carries $2B$ symbols per second, so $B = R_b/2$.
solution: |
  Each channel has to be sampled at twice its bandwidth, $2\times{{Bs}} = {{fs}}\,\text{Hz}$, and every sample becomes ${{n}}$ bits. So the total bit rate is

  $$R_b = {{N}}\times{{fs}}\times{{n}} = {{Rb}}\,\text{bit/s}$$

  With one bit per symbol the symbol rate is also $R_b$, and an ideal baseband channel of bandwidth $B$ carries $2B$ symbols per second, so

  $$B = \frac{R_b}{2} = {{B}}\,\text{kHz}$$

  Put the pieces together and $B = N\,n\,B_s$, for $N$ channels of bandwidth $B_s$ at $n$ bits per sample. The $N$ would be there in any case, since every channel needs its own share. The $n$ is the price of a digital stream, and it's why the later lessons work so hard to carry more than one bit per symbol.
```

## Carriers: moving the spectrum

A baseband signal can't be radiated well. An antenna only works efficiently when its size is a good fraction of a wavelength, and from $\lambda = c/f$ in [the last lesson](lesson:em-waves), a 1 kHz signal has a wavelength of $3\times10^8/10^3\,\text{m}$, which is 300 km. Even if you could build that antenna, every transmitter would be sending in the same stretch of spectrum, on top of every other. So instead the signal is *multiplied* by a sinusoid at a carrier frequency $f_c$, chosen high enough for a reasonable antenna.

Why multiply? Take a single message tone at $f_m$ and see what happens to it. Write out $\cos(a-b)$ and $\cos(a+b)$ and add them: the $\sin a\sin b$ terms cancel, leaving $2\cos a\cos b$. That's the product-to-sum identity of trigonometry, and with the tone and the carrier in it, it reads

$$\cos(2\pi f_m t)\,\cos(2\pi f_c t) = \tfrac12\cos\!\big(2\pi (f_c - f_m)t\big) + \tfrac12\cos\!\big(2\pi (f_c + f_m)t\big)$$

The tone at $f_m$ is gone. In its place are two tones of half the size, one a distance $f_m$ below the carrier and one the same distance above it.

:::think
A message that contains frequencies from 0 to $B$ is multiplied by a carrier at $f_c \gg B$. Apply the identity above to each frequency in the message. Where does the spectrum end up, and how wide is it?

---

Each message frequency $f_m$ becomes two, $f_c - f_m$ and $f_c + f_m$. So the whole spectrum is copied upward to sit around $f_c$: above the carrier it's the message spectrum as it was, and below the carrier it's a mirror image. Together they run from $f_c - B$ to $f_c + B$, a total width of $2B$. (Thriftier schemes keep only one side, or send two independent messages on carriers 90° apart, which share the same band; the [modulation lesson](lesson:modulation) does the second.)
:::

You can watch this happen in the carrier mode of the pulse figure earlier in the lesson. Each copy has exactly the shape and the width of the original spectrum, and nothing about them depends on $f_c$: the carrier moves the signal, and how far up it moves it has no effect on the width. Bandwidth belongs to the information, and we can center the information on whatever frequency we like, so a signal 10 MHz wide can sit at X-band or at Ka-band equally well. That's also how different services share the spectrum: each one takes a different slot, an arrangement called frequency-division multiplexing.

Put numbers on it and you see how thin a real signal is next to its carrier. A signal 10 MHz wide on an 8.4 GHz carrier is $10/8{,}400$ of it, a 0.12% sliver. The carrier is very nearly a pure tone, and all the information lies in the narrow sidebands on either side of it.

```problem
id: fractional-bandwidth
level: 2
params:
  B: {choice: [2, 5, 10, 20, 50]}
  fc: {choice: [2.2, 8.4, 12, 32]}
derived:
  W: 2 * B
  frac: 100 * (W * 1e6) / (fc * 1e9)
prompt: |
  A baseband signal of bandwidth ${{B}}\,\text{MHz}$ is multiplied by a carrier at ${{fc}}\,\text{GHz}$ (double-sideband, as in the product-to-sum identity), so the passband it occupies is $2B$ wide. What percentage of the carrier frequency is that?
answer: frac
unit: "%"
tolerance: 0.03
solution: |
  Multiplying by the carrier makes two sidebands, so the passband is $2\times{{B}} = {{W}}\,\text{MHz}$ wide. As a fraction of the carrier, with both in hertz,

  $$\frac{ {{W}}\times10^{6} }{ {{fc}}\times10^{9} }\times100\,\% = {{frac:3}}\,\%$$

  Even a wide signal is a thin sliver of its carrier frequency. The carrier decides where the signal sits and has no bearing on how wide it is.
```

:::recap
- Bandwidth is a width in hertz. A baseband signal occupies $0$ to $B$; a passband signal occupies a width $B$ around a carrier. Real spectra have no sharp edge, so always ask which definition of the edge is being used.
- A pulse of width $\tau$ has a bandwidth of about $1/\tau$, so a fast signal is a wide one.
- An ideal baseband channel of bandwidth $B$ carries at most $2B$ symbols per second; with roll-off $\alpha$, a passband signal occupies $R_s(1+\alpha)$.
- Sampling faster than $2B$ captures a band-limited signal exactly; sampling slower makes tones alias to $|f - kf_s|$.
- A carrier copies the spectrum onto both sides of $f_c$, so a message of bandwidth $B$ fills a passband $2B$ wide, wherever $f_c$ is.
- The next lesson asks [how much information](lesson:information-entropy) a symbol can actually hold.
:::
