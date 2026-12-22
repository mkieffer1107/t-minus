---
id: fourier
title: Fourier Series and Transforms
summary: Any signal can be written as a sum of sinusoids. We work out the recipe, build a square wave with it, and see what spectra, harmonics and the trade between duration and bandwidth tell an engineer.
minutes: 45
prereqs:
  - complex-numbers
objectives:
  - Compute and interpret the Fourier series of a simple periodic signal
  - Read a spectrum and identify the fundamental and harmonics
  - State the trade between duration and spectral width qualitatively
  - Explain filtering as shaping a spectrum
terms:
  - fourier-series
  - fourier-transform
  - spectrum
  - harmonic
  - fundamental-frequency
  - time-frequency-tradeoff
notes: 'Widget: build a square wave from harmonics (slider for number of terms); second view shows pulse width
  ↔ spectral width. This is the foundation for "bandwidth" in Comms and for vibration spectra in Structures.'
---

Bolt an accelerometer to the turbopump of a rocket engine and look at what it records. Plotted against time, the trace is a mess. It looks like noise, and you could stare at it all afternoon without learning anything about the pump.

Now pass the same data through a spectrum analyzer. What comes out is a handful of sharp peaks: one at the shaft speed, a few more at its multiples, and maybe one at 3 kHz that nobody expected. Each of those peaks has a physical cause, and once you know the cause you can usually do something about it.

Nothing about the data changed between the two pictures. We only stopped asking how strong the signal is at each moment and asked how strong it is at each frequency. That change of view is Fourier's idea. The word **bandwidth** comes from it, and bandwidth sets the cost of every radio link in the Communications part. It's also how we'll understand a structure that carries a steady load without complaint and is then shaken apart by a load that varies in rhythm.

## Signals as sums of sinusoids

Why sinusoids, and not some other family of shapes? We met the reason in [forced response](lesson:forced-response): feed a sinusoid into a linear system and what comes out is a sinusoid of the same frequency, with only its amplitude and its phase changed. A linear system can't change the shape of a sinusoid. So if we can write an input as a sum of sinusoids, we can work out what the system does to each one separately, which is easy, and add up the results.

Which sinusoids do we need? Start with a signal that repeats every $T$ seconds. Whatever we build it from had better repeat every $T$ seconds too, and a sinusoid does that only if a whole number of its cycles fits into $T$. One cycle in $T$ is a frequency of $1/T$, two cycles is $2/T$, and so on. That leaves us a short list of candidates: a constant, and sinusoids at the multiples of the [[fundamental-frequency]] $f_0 = 1/T$. We take each one as both a cosine and a sine, because a mix of the two can make a sinusoid of any phase. Adding them all up with weights we haven't found yet,

$$x(t) = a_0 + \sum_{k=1}^{\infty}\Big[a_k\cos(2\pi k f_0 t) + b_k\sin(2\pi k f_0 t)\Big]$$

This is the [[fourier-series]]. The term with $k=1$ is the fundamental, which also counts as harmonic number 1, and the terms with $k = 2, 3, \dots$ are the higher [[harmonic]]s, at $2f_0, 3f_0, \dots$ It isn't at all obvious that a sum like this can reproduce any periodic signal. That it can, for any signal an engineer meets, is Fourier's theorem. Its proof belongs to analysis and I won't give it, but in the next section we'll watch it work on one signal.

So how do we find the weights? Say we want $b_3$, the amount of $\sin(2\pi\,3f_0 t)$ in the signal. The trick is to multiply the whole signal by that same sine and integrate over one period. To see why that works we need to know what the product of two of these sinusoids does over a period. Write $\theta = 2\pi f_0 t$ to keep the lines short, so $\theta$ goes through one full turn in one period. The product of two sines is

$$\sin k\theta\,\sin m\theta = \tfrac12\big[\cos\big((k-m)\theta\big) - \cos\big((k+m)\theta\big)\big]$$

Look at the two cosines on the right. If $k$ and $m$ are different whole numbers, each cosine goes through a whole number of cycles in one period, with as much area above the axis as below, so each integrates to zero. If $k = m$ the first cosine is $\cos 0 = 1$, which doesn't average away, and the product averages to $\tfrac12$. (That's the familiar fact that $\sin^2$ averages one half.) A sine times a cosine works the same way, $\sin k\theta\cos m\theta = \tfrac12[\sin((k+m)\theta) + \sin((k-m)\theta)]$, and this time even $k = m$ gives nothing, because $\sin 0 = 0$. The constant $a_0$ times a sine is a plain sine and integrates to zero as well.

So multiply the series by $\sin(2\pi k f_0 t)$ and integrate from 0 to $T$. Every term on the right dies except the one that has that same sine in it, and that one gives $b_k$ times the average $\tfrac12$ times the length $T$:

$$\int_0^T x(t)\sin(2\pi k f_0 t)\,dt = b_k\,\frac{T}{2}$$

Multiply both sides by $2/T$ and we have $b_k$. The cosines go the same way.

$$\begin{aligned} b_k &= \frac{2}{T}\int_0^T x(t)\sin(2\pi k f_0 t)\,dt \\[10pt] a_k &= \frac{2}{T}\int_0^T x(t)\cos(2\pi k f_0 t)\,dt \end{aligned}$$

The constant is easier still. Every sinusoid averages to zero over a period, so $a_0$ is just the average value of the signal.

If this reminds you of taking the component of a vector along an axis, it should. The sinusoids behave like perpendicular vectors, the integral of a product plays the part of the dot product, and each coefficient is a projection. The $2/T$ is only there to undo the $\tfrac12$ and the length of the period.

With Euler's formula from [complex numbers](lesson:complex-numbers), $e^{j\theta} = \cos\theta + j\sin\theta$, the cosine and the sine at each frequency can be packed into one complex exponential, and the two real coefficients into one complex one, $c_k = \frac1T\int_0^T x\,e^{-j2\pi k f_0 t}dt$. Its magnitude $|c_k|$ measures the strength of harmonic $k$ (for $k \ge 1$ it's half the amplitude) and its angle is the phase. Engineers use whichever form is handier, and we'll want the complex one for the transform.

## Building a square wave

Let's try the recipe on a signal that looks as little like a sinusoid as we can manage. A square wave sits at $+A$ for the first half of each period $T$ and at $-A$ for the second half, with a vertical jump between them.

:::think
Take $t = 0$ at one of the upward jumps, so the wave is $+A$ just after and $-A$ just before. That makes it an *odd* function, $x(-t) = -x(t)$. Before computing anything, which of the coefficients $a_0$, $a_k$ and $b_k$ would you expect to be zero?

---

The constant $a_0$ is the average, and the wave spends half its time at $+A$ and half at $-A$, so that's zero.

All the cosine coefficients $a_k$ are zero as well. A cosine is even, and an odd function times an even one is odd. The integral over a period can be taken from $-T/2$ to $T/2$ just as well as from 0 to $T$, and an odd function integrated over a range that's symmetric about zero gives nothing, because the left half cancels the right. So only sines are left.
:::

That leaves the $b_k$, and for those we have to do the integral. Split it at the jump. In the first half-period the wave is $+A$, so we need $A$ times the integral of the sine, and the integral of $\sin(ct)$ is $-\cos(ct)/c$ with $c = 2\pi k/T$. At the upper limit $t = T/2$ the cosine is $\cos\pi k$, and at the lower limit it's $\cos 0 = 1$:

$$A\int_0^{T/2}\sin\!\Big(\frac{2\pi k t}{T}\Big)\,dt = \frac{AT}{2\pi k}\big(1 - \cos\pi k\big)$$

In the second half the wave is $-A$. The integral of the sine from $T/2$ to $T$ comes out as $\frac{T}{2\pi k}(\cos\pi k - 1)$, the first half's result with its sign flipped, and multiplying by $-A$ flips it back. So the second half contributes exactly what the first did, and the whole integral is twice the line above. Now multiply by the $2/T$ from the recipe, and use the fact that $\cos\pi k$ is $+1$ for even $k$ and $-1$ for odd $k$, which is $(-1)^k$:

$$b_k = \frac{2}{T}\cdot\frac{2AT}{2\pi k}\big(1 - (-1)^k\big) = \frac{2A}{\pi k}\big(1 - (-1)^k\big)$$

The bracket is 2 when $k$ is odd and 0 when $k$ is even, so

$$b_k = \frac{2A}{\pi k}\big(1 - (-1)^k\big) = \begin{cases}\dfrac{4A}{\pi k} & k \text{ odd}\\[2mm] 0 & k \text{ even}\end{cases}$$

The even harmonics have dropped out too, and I wouldn't have guessed that before doing the integral. Here's the reason. The second half of the square wave is the first half turned upside down. An odd harmonic does the same thing, since half a period later it has gone through a whole number of cycles plus a half, which flips its sign. An even harmonic has gone through a whole number of cycles and is back where it started, so it has the wrong symmetry and can't help.

:::key[The square wave]
$$x(t) = \frac{4A}{\pi}\left[\sin\omega_0 t + \tfrac13\sin 3\omega_0 t + \tfrac15\sin 5\omega_0 t + \cdots\right]$$

Each odd harmonic $k$ has amplitude $4A/(\pi k)$. The fundamental has amplitude $1.27A$, and the harmonics decrease only as $1/k$.
:::

Here $\omega_0 = 2\pi f_0$ is the fundamental as an angular frequency. Look at that $1.27A$. The fundamental is *taller* than the square wave it's part of, which seems wrong until you look at what the other terms do at the middle of the flat top. That's a quarter of the way through the period, where $\omega_0 t = \pi/2$. There the fundamental is at its peak, $+1$, the third harmonic is at $\sin(3\pi/2) = -1$, the fifth is back at $+1$, and so on, alternating. So the series at that instant is

$$\frac{4A}{\pi}\left[1 - \tfrac13 + \tfrac15 - \tfrac17 + \cdots\right] = \frac{4A}{\pi}\cdot\frac{\pi}{4} = A$$

because that alternating sum is a well-known one and equals $\pi/4$. The fundamental overshoots, the third harmonic pulls the top back down too far, the fifth pushes it up again, and they close in on $A$.

The figure stacks the first three terms and adds them. Each new term raises the sum where it was too low and lowers it where it was too high, and you can see the corners starting to form.

::figure[The first three terms of the square wave's series, drawn one above another, and their sum below, with the square wave dashed. Between them the third and fifth harmonics flatten the top and steepen the edges.]{src="figures/fourier-stacked-harmonics.svg" alt="Three sines stacked, at one, three and five times the fundamental frequency, with heights in the ratio 1 to a third to a fifth; below them their sum, a wave with flattened tops and steep edges, over a dashed square wave."}

::widget{name="fourier-harmonics"}

Now add terms yourself, and watch for two things. The first is how soon the sum looks like a square wave and how late the corners arrive. A few terms give you the general shape, but the edges only get sharp when there are a lot of harmonics. The second is the little overshoot beside each jump. You'd expect it to shrink away as terms are added, and it doesn't. It stays at about 9% of the height of the jump however many terms you use, and only gets narrower. That's called the Gibbs phenomenon. Both are telling you that a sharp edge takes a great deal of high-frequency content.

```problem
id: square-amplitude
level: 1
quick: true
params:
  A: {range: [1, 10], step: 0.5}
  k: {choice: [1, 3, 5, 7, 9]}
derived:
  amp: 4 * A / (pi * k)
prompts:
  - |
    A square wave switches back and forth between $+{{A}}\,\text{V}$ and $-{{A}}\,\text{V}$. What's the amplitude of its harmonic number ${{k}}$, counting the fundamental as number 1?
  - |
    A clock signal is a square wave with a peak amplitude of ${{A}}\,\text{V}$. What's the peak amplitude, in volts, of its harmonic number ${{k}}$?
answer: amp
unit: V
hint: For odd $k$ the square wave's coefficient is $b_k = 4A/(\pi k)$.
solution: |
  ${{k}}$ is odd, so this harmonic is one of the ones the square wave has, and its amplitude is the fundamental's $4A/\pi$ divided by ${{k}}$:

  $$b_{ {{k}} } = \frac{4A}{\pi k} = \frac{4\times{{A}}}{\pi\times{{k}}} = {{amp:3}}\,\text{V}$$
```

## Where the power is

The edges need the high harmonics, but how much of the signal is actually up there? The usual measure is power, which for a signal means its mean-square value.

A sinusoid of amplitude $b$ has a mean square of $b^2/2$, since $\sin^2$ averages one half. And when we square the whole series and average it, every cross term between two different harmonics averages to zero, as we found when we were after the coefficients. So the powers of the harmonics simply add, which is Parseval's theorem.

Now the numbers. A $\pm A$ square wave is always at $+A$ or $-A$, so its square is always $A^2$ and its total mean square is $A^2$. The fundamental alone, with amplitude $4A/\pi$, carries $(4A/\pi)^2/2 = 8A^2/\pi^2 \approx 0.81A^2$.

So **81% of the power is in the fundamental**, and all the other harmonics, out to infinity, share the remaining 19%. A channel that loses the high harmonics still delivers most of the power, and none of the sharp edges.

```problem
id: power-fraction
level: 2
params:
  K: {choice: [1, 3, 5, 7]}
derived:
  s: 1 + if(K >= 3, 1/9, 0) + if(K >= 5, 1/25, 0) + if(K >= 7, 1/49, 0)
  pct: 100 * 8 / pi^2 * s
prompt: |
  A square wave goes through a filter that keeps its harmonics up to number ${{K}}$ and removes everything above that. What percentage of the original signal's power is left?
answer: pct
unit: "%"
hints:
  - A sinusoid of amplitude $b$ has power $b^2/2$, so odd harmonic $k$ has $\tfrac12\big(4A/(\pi k)\big)^2$. The whole wave has power $A^2$.
solution: |
  A sinusoid of amplitude $b$ has a mean square of $b^2/2$, so the power in harmonic $k$ is $\frac{1}{2}\left(\frac{4A}{\pi k}\right)^2 = \frac{8A^2}{\pi^2 k^2}$. The powers of the harmonics just add, and only the odd ones are there, so we sum over the odd $k$ up to ${{K}}$ and divide by the whole wave's power, $A^2$:

  $$\frac{P}{A^2} = \frac{8}{\pi^2}\left(1 + \dots\right) = \frac{8}{\pi^2}\times{{s}} = {{pct:3}}\,\%$$

  Here the bracket is $\sum 1/k^2 = 1 + 1/9 + 1/25 + \dots$, carried up to $k={{K}}$. Notice how quickly the power piles up. The shape of the edges is much slower to arrive, because it's the high harmonics that make them.
```

## Spectra

Plot the strength of each harmonic against its frequency and you have the signal's [[spectrum]]. For the square wave it's a row of peaks at $f_0, 3f_0, 5f_0, \dots$ with heights that fall off as $1/k$, and nothing in between.

The turbopump trace we started with isn't exactly periodic, and real vibration data seldom is. So engineers use a continuous version, the [[fourier-transform]]:

$$X(f) = \int_{-\infty}^{\infty} x(t)\,e^{-j2\pi f t}\,dt$$

It's what the series becomes when the period gets infinitely long. Take the complex coefficient, over a period centered on zero this time,

$$c_k = \frac1T\int_{-T/2}^{T/2} x(t)\,e^{-j2\pi k f_0 t}\,dt$$

and let $T$ grow. Two things happen. The harmonics sit $f_0 = 1/T$ apart, so they crowd closer and closer together. And each $c_k$ shrinks as $1/T$. But the product $T c_k$ stays finite. It's the integral without the $1/T$ in front, and in the limit it becomes $X(f)$, evaluated at $f = kf_0$. So $X(f)$ is a strength *per unit of frequency*, and the row of separate peaks has merged into a continuous curve $|X(f)|$.

In practice a computer takes a finite record of samples and returns a discrete spectrum, using an algorithm called the fast Fourier transform (FFT).

Reading a spectrum takes some practice, but a few patterns cover most cases. The first is a row of peaks at $f_0, 2f_0, 3f_0, \dots$, which means something is periodic without being a pure sinusoid. A shaft turning at 18,000 rpm makes $18{,}000/60 = 300$ revolutions per second, so its imbalance shows up at 300 Hz, with harmonics at 600 and 900 Hz if the force it makes isn't purely sinusoidal.

A peak that isn't at any multiple of the shaft frequency is telling you about some other mechanism: a structural resonance being excited, say, or electrical hum. And a broad hump with no sharp peak in it means the forcing is random or turbulent, like combustion noise or aerodynamic buffeting.

:::warning[Sampling hides frequencies]
A sensor sampled $f_s$ times per second can represent only frequencies below $f_s/2$ (the Nyquist limit). A faster vibration doesn't disappear. It's *aliased*: it folds down to $|f - n f_s|$, for the integer $n$ that brings it into range. You can see why from the sample instants, $t = m/f_s$ for whole numbers $m$. At those instants the waves $\cos(2\pi f t)$ and $\cos\big(2\pi (f - nf_s) t\big)$ differ in phase by $2\pi nm$, a whole number of turns, so their samples are identical. A 700 Hz vibration sampled at 1,000 Hz shows up as a perfectly plausible 300 Hz one, as the figure below shows. So engineers put an analog low-pass filter in front of the sampler, to remove whatever is above the limit before it can fold down.
:::

::figure[A 700 Hz vibration sampled 1,000 times a second. The samples (dots) lie exactly on a 300 Hz wave too, and from the samples alone you can't tell which of the two was there.]{src="figures/fourier-aliasing.svg" alt="A 700 hertz cosine over six milliseconds with dots at the samples, one per millisecond; a dashed 300 hertz cosine passes through every dot."}

```problem
id: shaft-harmonic
level: 1
params:
  rpm: {choice: [12000, 18000, 24000, 30000]}
  k: {int: [2, 5]}
derived:
  f0: rpm / 60
  fk: k * f0
prompt: |
  A turbopump shaft turns at ${{rpm}}\,\text{rpm}$. Its imbalance pushes on the bearings once per revolution. At what frequency, in Hz, would you look for harmonic number ${{k}}$ of that force?
answer: fk
unit: Hz
solution: |
  The force repeats once per revolution, so its fundamental is the shaft rate in revolutions per second. There are 60 seconds in a minute, so $f_0 = {{rpm}}/60 = {{f0}}\,\text{Hz}$. Harmonic ${{k}}$ is at ${{k}}$ times that, ${{k}}f_0 = {{fk}}\,\text{Hz}$.
```

```problem
id: alias
level: 3
cases:
  - {fs: 1000, f: 700, al: 300}
  - {fs: 1000, f: 1300, al: 300}
  - {fs: 2000, f: 1700, al: 300}
  - {fs: 2000, f: 2600, al: 600}
  - {fs: 500, f: 420, al: 80}
derived:
  n: round(f / fs)
  alias: abs(f - n * fs)
prompt: |
  An accelerometer with no anti-aliasing filter is sampled at ${{fs}}\,\text{Hz}$, and a vibration at ${{f}}\,\text{Hz}$ reaches it. At what frequency, in Hz, does that vibration show up in the recorded spectrum?
answer: alias
unit: Hz
abs: 0.5
hint: Subtract whichever multiple of the sample rate brings the frequency below $f_s/2$, and take the absolute value.
solution: |
  The Nyquist limit is $f_s/2 = {{fs}}/2$, and ${{f}}\,\text{Hz}$ is above it, so the recording can't show this vibration where it really is. It folds down by a whole number of sample rates. The multiple of $f_s$ nearest to it is $n f_s = {{n}}\times{{fs}}$, so the alias is at
  $$|f - n f_s| = |{{f}} - {{n}}\times{{fs}}| = {{alias}}\,\text{Hz}.$$
```

## Narrow in time, wide in frequency

When a pyrotechnic device fires to separate two stages, the structure nearby gets a sharp knock that's over almost at once. What frequencies are in a thing like that? Take a rough model of it, a single rectangular pulse of height 1 and width $w$, centered on $t = 0$, and work out its transform.

The pulse is 1 between $-w/2$ and $w/2$ and zero everywhere else, so the integral only runs over that stretch, and all that's left inside it is the exponential:

$$\begin{aligned} X(f) &= \int_{-w/2}^{w/2} e^{-j2\pi f t}\,dt = \frac{e^{j\pi f w} - e^{-j\pi f w}}{j2\pi f} \\[10pt] &= w\,\frac{\sin(\pi f w)}{\pi f w} \end{aligned}$$

There are two steps in that. The integral of $e^{-j2\pi f t}$ is the same exponential divided by $-j2\pi f$, and putting in the two limits (with the minus sign used to swap their order) gives the middle expression. Then Euler's formula turns the difference of exponentials into a sine, $e^{j\theta} - e^{-j\theta} = 2j\sin\theta$ with $\theta = \pi f w$, which leaves $\sin(\pi f w)/(\pi f)$. Multiplying top and bottom by $w$ puts it in the last form, and $\sin(u)/u$ has a shape worth knowing: it's 1 at $u = 0$ and falls away in shrinking ripples on either side.

Let's read it. At $f = 0$ the fraction is 1 and $X = w$, which is the area of the pulse. As $f$ goes up the spectrum falls, and it first hits zero when $\pi f w = \pi$, that is at $f = 1/w$. At that frequency exactly one cycle of the sinusoid fits inside the pulse, and its positive and negative halves cancel in the integral.

Now make the pulse narrower. A whole cycle only fits inside it at a higher frequency, so the first zero moves out. Halve the width of the pulse and the spectrum gets twice as wide.

Is that special to rectangles? It isn't, and showing it takes one substitution. Take any signal $x(t)$ and squeeze it in time by a factor $a$, which means replacing it with $x(at)$: for $a = 2$, everything happens twice as fast. Its transform is $\int x(at)\,e^{-j2\pi f t}\,dt$. Put $u = at$, so $t = u/a$ and $dt = du/a$, and

$$\begin{aligned} \int_{-\infty}^{\infty} x(at)\,e^{-j2\pi f t}\,dt &= \frac1a\int_{-\infty}^{\infty} x(u)\,e^{-j2\pi (f/a) u}\,du \\[10pt] &= \frac1a\,X\!\Big(\frac fa\Big) \end{aligned}$$

The squeezed signal's spectrum is the old one evaluated at $f/a$, so whatever used to be at 1 kHz is now at $a$ kHz. The spectrum has been stretched by the same factor the signal was squeezed by. That means a width in time multiplied by a width in frequency doesn't change when we squeeze. It's a pure number, set by the shape of the signal and by what exactly we choose to call "width".

:::key[The trade between duration and bandwidth]
$$\Delta t\,\cdot\,\Delta f \;\sim\; 1$$

The duration of a signal and the width of its spectrum are inversely related. A short event necessarily contains high frequencies, and a signal confined to a narrow band of frequencies necessarily lasts a long time. The value of the constant depends on how the widths are defined. This is the [[time-frequency-tradeoff]], and it rests on the same mathematics as Heisenberg's uncertainty principle.
:::

For our rectangle, with $\Delta t = w$ and $\Delta f$ taken as the distance out to the first zero, $1/w$, the product is exactly 1. Go back to the interactive figure in the square-wave section, switch it to its second view and drag the pulse width.

This is where the idea of **bandwidth** comes from. The range of frequencies a signal occupies is its bandwidth, and how fast the signal changes is what sets it. A stream of bits, each lasting $T_b$, has spectral content out to about $1/T_b$. So sending bits faster takes a wider piece of the radio spectrum, which is the subject of [Signals, Spectra and Bandwidth](lesson:signals-bandwidth).

:::rule[Sizing a sensor]
To record a transient lasting about $w$, the sensor and its recorder have to pass frequencies up to at least a few times $1/w$. A shock lasting $0.1\,\text{ms}$ has content out to $10\,\text{kHz}$ and beyond, and a sensor limited to 2 kHz will record a pulse that's broader, lower and wrong.
:::

```problem
id: pulse-bandwidth
level: 2
params:
  w: {range: [0.05, 2], step: 0.05}
derived:
  fnull: 1 / w
  bw: 2 / w
prompt: |
  A rectangular shock pulse lasts ${{w}}\,\text{ms}$. The test team's rule is to record up to twice the frequency of the first null in its spectrum. What recording bandwidth, in kHz, does that rule give?
answer: bw
unit: kHz
hints:
  - The first null is at $1/w$. If you leave $w$ in milliseconds, $1/w$ comes out in kHz.
solution: |
  The spectrum of a rectangular pulse first drops to zero at the frequency whose cycle just fits inside the pulse, $1/w = 1/{{w}}\,\text{ms} = {{fnull:3}}\,\text{kHz}$ (one over a millisecond is a kilohertz). The rule asks for twice that, $2/{{w}} = {{bw:3}}\,\text{kHz}$.
```

## Filtering as shaping the spectrum

A linear system only changes a sinusoid's amplitude and phase. Say it multiplies the amplitude of a sinusoid at frequency $f$ by a gain $|H(f)|$. Then, since any signal is a sum of sinusoids, the system takes the signal's spectrum and multiplies it by that gain, harmonic by harmonic. That's all a filter does.

The first-order low-pass filter of the [complex-numbers lesson](lesson:complex-numbers) responds to a sinusoid of angular frequency $\omega$ with $H(j\omega) = 1/(1 + j\omega\tau)$, where $\tau$ is its time constant. We want the size of that. The magnitude of a complex number $1 + jy$ is $\sqrt{1 + y^2}$, and the magnitude of one over it is one over that. To get from $\omega$ to ordinary frequency, use $\omega = 2\pi f$, so $\omega\tau = 2\pi f\tau$, and if we give the name $f_c$ to $1/(2\pi\tau)$ this is just $f/f_c$:

$$|H(f)| = \frac{1}{\sqrt{1 + (f/f_c)^2}}, \qquad f_c = \frac{1}{2\pi\tau}$$

Try some values. Well below the cutoff $f_c$ the ratio $f/f_c$ is small, the square root is nearly 1, and nearly everything passes. At $f = f_c$ the gain is $1/\sqrt2$, about 0.71. Far above it the 1 under the root stops mattering and the gain is close to $f_c/f$, so each doubling of the frequency halves what comes out.

Now send a square wave through. Its fundamental and low harmonics pass almost untouched, and the high harmonics, the ones that made the corners, are cut down. So the edges round off into the exponential curves of the [first-order response](lesson:first-order-odes). Send noise through instead and its fast fluctuations are removed while the slow ones stay. Rounding an edge and smoothing noise are the same operation, done to two different spectra.

This matters when you design a filter. You might want one with a low cutoff, to take out as much noise as possible, that also responds quickly to a sudden change in the signal. You can't have both. With $f_c = 1/(2\pi\tau)$, a low cutoff *is* a long time constant. A narrow passband and a slow response are one property looked at two ways, and that's the trade of the last section again: narrow in frequency, long in time.

```problem
id: lowpass-harmonic
level: 2
params:
  A: {range: [1, 5], step: 0.5}
  f0: {choice: [50, 100, 200]}
  fc: {range: [200, 1000], step: 100}
  k: {choice: [3, 5, 7]}
derived:
  fk: k * f0
  gain: 1 / sqrt(1 + (fk / fc)^2)
  amp_in: 4 * A / (pi * k)
  amp_out: amp_in * gain
prompt: |
  A ${{f0}}\,\text{Hz}$ square wave of amplitude $\pm{{A}}\,\text{V}$ goes through a first-order low-pass filter with its cutoff at ${{fc}}\,\text{Hz}$. What's the amplitude of harmonic number ${{k}}$ at the output, in volts?
answer: amp_out
unit: V
hints:
  - Start with the harmonic going in. Its frequency is $k f_0$ and its amplitude is $4A/(\pi k)$.
  - Then multiply by the filter's gain at that frequency, $1/\sqrt{1 + (f/f_c)^2}$.
solution: |
  The filter treats each harmonic on its own, so we only need to follow this one. Harmonic ${{k}}$ is at ${{k}}\times{{f0}} = {{fk}}\,\text{Hz}$, and it goes in with amplitude $4A/(\pi k) = {{amp_in:4}}\,\text{V}$.

  The filter's gain at that frequency is $1/\sqrt{1+(f/f_c)^2} = 1/\sqrt{1+({{fk}}/{{fc}})^2} = {{gain:4}}$.

  So it comes out with amplitude ${{amp_in:4}}\times{{gain:4}} \approx {{amp_out:3}}\,\text{V}$.
```

```problem
id: sharp-edges
type: self
level: 2
prompt: |
  A flight computer sends a $\pm 5\,\text{V}$ square-wave clock down a long cable, and the cable behaves like a low-pass filter with its cutoff close to the clock's fundamental frequency. In a few sentences, say what arrives at the far end and why. What does that tell you about the bandwidth it takes to carry sharp edges?
rubric:
  - The edges are made of high harmonics; the filter removes them, so the output is rounded and its amplitude reduced
  - What survives looks close to a sine wave at the fundamental
  - Sharp edges need a bandwidth many times the fundamental (the harmonics fall only as $1/k$)
solution: |
  Only the fundamental and a little of the third harmonic get through. The corners were made by the higher harmonics, and those are gone, so what arrives is a rounded, smaller wave at the clock frequency that looks nearly like a sine. A square wave's harmonics fall off only as $1/k$, so a channel that's going to carry sharp edges has to pass many multiples of the fundamental. Digital designers often quote five to ten times the clock frequency.
```

:::recap
- A periodic signal is a sum of sinusoids at the fundamental $f_0 = 1/T$ and its harmonics. Each coefficient is a projection: multiply by the sinusoid, integrate over a period, multiply by $2/T$. A square wave has only odd harmonics, with amplitude $4A/(\pi k)$.
- A spectrum plots strength against frequency. Peaks at multiples of one frequency mean periodic forcing. A signal sampled at $f_s$ can't represent frequencies above $f_s/2$, and anything faster is aliased.
- A signal that's narrow in time is wide in frequency, $\Delta t\,\Delta f \sim 1$. This is what bandwidth means, and it limits how fast a link can send data and how fast a sensor has to respond.
- Filtering multiplies each harmonic by the filter's gain, which rounds sharp edges and removes fast noise.
:::
