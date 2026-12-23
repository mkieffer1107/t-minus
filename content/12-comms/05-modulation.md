---
id: modulation
title: "Modulation: Putting Bits on a Wave"
summary: Varying the amplitude, frequency or phase of a carrier to send bits, the constellation diagrams that show how many bits each symbol carries, and what packing in more of them costs.
minutes: 95
prereqs:
  - channel-capacity
  - complex-numbers
exercises:
  - complex-numbers
  - channel-capacity
objectives:
  - Write a symbol as a complex number $I + jQ$, and show how a receiver separates $I$ from $Q$ and what a phase error does to them
  - Read I/Q constellation diagrams for BPSK, QPSK and QAM, and tell a fault from its picture
  - Relate bandwidth, symbol rate, bits per symbol and bit rate
  - Go from $E_b/N_0$ to a bit-error rate and back
  - Work out what a denser constellation costs in $E_b/N_0$ and in power, and choose one for the link at hand
practice:
  - finish-the-bench-test
  - transponder-rate
  - what-moved-the-dots
  - reference-out-of-step
  - after-the-rain
  - same-channel-more-bits
  - bpsk-is-safer
terms:
  - modulation
  - binary-phase-shift-keying
  - quadrature-phase-shift-keying
  - quadrature-amplitude-modulation
  - constellation-diagram
  - symbol-rate
  - bit-error-rate
  - iq-modulation
notes: "A symbol is a complex number (callback). Noise as a cloud around each constellation point. Deep space
  uses BPSK/QPSK; Starlink uses up to high-order QAM/APSK when SNR allows (adaptive coding and modulation).
  Widget: constellation with noise slider and live bit-error rate."
---

A radio transmitter, at bottom, makes a sine wave, and there isn't much you can do to a sine wave. You can change how big it is, how fast it oscillates, and where in its cycle it starts: its amplitude, its frequency and its phase. So every scheme for sending bits by radio, from the faint downlink of Voyager to a Starlink user terminal receiving up to hundreds of megabits per second, is a rule for varying those three things so that a receiver can read them back through the noise.

A rule like that is called [[modulation]]. The [last lesson](lesson:channel-capacity) gave us a ceiling, the [[shannon-hartley-theorem|Shannon–Hartley theorem]], which says how many bits per second the noise allows and nothing about how to send them. Modulation is what the transmitter actually puts on the air, and the thing we want to know is how close it comes to that ceiling.

## A symbol is a complex number

Write the carrier as $A\cos(2\pi f_c t + \varphi)$, with the three things we can vary in plain sight. Vary the amplitude $A$ in step with a message and you have amplitude modulation, AM; vary the frequency $f_c$ and it's frequency modulation, FM; vary the phase $\varphi$ and it's phase modulation, PM. Those are the analog names, from radio where the message is a voice and the setting moves smoothly. Digital data jumps instead. The transmitter holds one of a few fixed settings for a short interval, the [[symbol]] interval, then picks again, and the same three schemes are called **keying**: amplitude-shift keying (ASK), frequency-shift keying (FSK) and phase-shift keying (PSK).

There's a neater way to describe all of them, and it's the one engineers use. An amplitude and a phase are a length and an angle, which is a complex number in polar form. In the [complex-numbers lesson](lesson:complex-numbers) we used [[eulers-formula|Euler's formula]], $e^{j\theta} = \cos\theta + j\sin\theta$, to write a sinusoid as the real part of a turning arrow, a [[phasor]]: $A\cos(\omega t + \varphi) = \mathrm{Re}\{A e^{j\varphi}e^{j\omega t}\}$. Write the fixed part, $Ae^{j\varphi}$, the other way, as a real part plus an imaginary part, $I + jQ$ with $I = A\cos\varphi$ and $Q = A\sin\varphi$, and the transmitted signal is

$$s(t) = \mathrm{Re}\{(I + jQ)\,e^{j2\pi f_c t}\} = I\cos(2\pi f_c t) - Q\sin(2\pi f_c t)$$

To get the second form, call the angle $\theta = 2\pi f_c t$ and multiply out $(I + jQ)(\cos\theta + j\sin\theta)$. Two of the four products are real: $I\cos\theta$, and $jQ \times j\sin\theta$, which is $-Q\sin\theta$ because $j^2 = -1$.

So the transmitter never has to think about amplitude or phase. It takes two ordinary real numbers, multiplies one by a cosine and the other by a sine, and adds. $I$ stands for "in-phase" and $Q$ for "quadrature", the engineer's word for a quarter cycle out of step. The complex number $I + jQ$ is the symbol: its magnitude $\sqrt{I^2+Q^2}$ is the carrier's amplitude and its angle is the phase.

Can the receiver pull the two apart again? They go out at the same frequency, at the same moment, added into one wave, so it doesn't look promising. But try this. The receiver makes a cosine of its own, in step with the transmitter's, multiplies whatever arrives by it, and averages the product over the many carrier cycles in one symbol.

:::think
What arrives is $I\cos\theta - Q\sin\theta$, with $\theta = 2\pi f_c t$. Multiply it by $\cos\theta$ and average over many cycles. What comes out?

```formula
lhs: \text{average}
answer: I / 2
vars: [I, Q]
catch:
  - answer: I
    say: Close. What does the square of a cosine average to over a full cycle?
  - answer: (I - Q) / 2
    say: Look again at the product of a sine and a cosine. How much of a cycle does it spend above zero, and how much below?
```

---

Multiply out:

$$(I\cos\theta - Q\sin\theta)\cos\theta = I\cos^2\theta - Q\sin\theta\cos\theta$$

In the second term, $\sin\theta\cos\theta = \tfrac12\sin 2\theta$ swings positive and negative equally, so it averages to zero. In the first, $\cos^2\theta = \tfrac12(1 + \cos 2\theta)$. The $\cos 2\theta$ averages away too, and the ½ stays. So out comes $I/2$, with no trace of $Q$.
:::

The cosine and the sine are *orthogonal*, which is the name for two waves whose product averages to zero, and that's why the receiver can tell them apart. Multiply by $-\sin\theta$ instead and you get $-I\cos\theta\sin\theta + Q\sin^2\theta$, which averages to $Q/2$ with no trace of $I$. That's [[iq-modulation]]: two independent real numbers sent in the same band at the same time, and separated perfectly.

Plot each symbol on the complex plane, $I$ across and $Q$ up, and every symbol the transmitter is allowed to send is a dot. The whole picture is the scheme's [[constellation-diagram]].

:::think
The receiver's oscillator is out of step with the transmitter's by a phase $\delta$, so every received symbol comes out multiplied by $e^{-j\delta}$. Suppose $\delta = 90^\circ$. What does that do to the constellation, and what does it mean for the design of the receiver?

---

Multiplying by $e^{-j\delta}$ turns every point through $-\delta$, so the whole constellation **rotates**, a quarter turn for 90°. A constellation with one dot in each quadrant, like the QPSK of the next section, looks exactly the same afterward. But each dot now sits where a different one used to be and stands for a different pair of bits, so the data come out wrong with nothing in the picture to show it.

So the receiver needs a *carrier recovery* loop that locks onto the transmitter's phase, often helped by known pilot symbols, and the signal has to be arranged so that any remaining ambiguity in the rotation can be resolved. Differential coding, which puts the bits in the change of phase from one symbol to the next, is one way.
:::

## Reading a constellation

The simplest constellation, [[binary-phase-shift-keying|BPSK]] (binary phase-shift keying), has two points on the $I$ axis, $+1$ and $-1$. A carrier multiplied by $-1$ is the same carrier shifted by half a cycle, so these are phases of 0° and 180°, and each symbol carries one bit.

BPSK leaves the $Q$ axis empty, though, and $Q$ is a second channel in the same band. Put a $\pm1$ on it too, and the four combinations $\pm1 \pm j$ (scaled to suit) sit one in each quadrant, at phases of 45°, 135°, 225° and 315°. That's [[quadrature-phase-shift-keying|QPSK]], quadrature phase-shift keying, with two bits per symbol, one on $I$ and one on $Q$.

Why stop at two levels per axis? With four, $\pm1$ and $\pm3$, the points make a 4×4 square grid. They now sit at different distances from the origin as well as at different angles, so both the amplitude and the phase vary, and the scheme is called [[quadrature-amplitude-modulation|QAM]], quadrature amplitude modulation. 16-QAM carries 4 bits per symbol, and 64-QAM, an 8×8 grid, carries 6. In general a symbol is a choice of one point out of $M$, and as we found in the [information lesson](lesson:information-entropy), a choice among $M$ equally likely possibilities is worth $k = \log_2 M$ bits.

Which bits go on which point matters, because nearly all of the receiver's mistakes are of one kind: the noise nudges a symbol just over into a neighbor's territory. So the points are labeled so that neighbors differ in exactly one bit, which is called **Gray coding**, and the commonest error costs one bit and no more. Around the four points of QPSK, the labels 00, 01, 11, 10 do it. Plain binary order, 00, 01, 10, 11, would put 01 beside 10, and one slip between them would cost both bits.

Now for the reason anyone bothers with more points. In the [signals lesson](lesson:signals-bandwidth) we found that the bandwidth a signal occupies is set by how fast its pulses come, the [[symbol-rate]] $R_s$, in symbols per second, or baud. With raised-cosine pulses of roll-off factor $\alpha$ (typically 0.2 to 0.35 in satellite standards), a signal on a carrier takes up

$$B \approx R_s(1+\alpha)$$

and the bits per symbol don't appear in it anywhere. They do appear in the bit rate:

$$R_b = R_s\log_2 M$$

Put the two side by side. More bits in each symbol raise the bit rate *without widening the signal*, and that's what QAM is for: in the same slice of spectrum, 64-QAM carries three times what QPSK does. The measure of this is the [[spectral-efficiency]], the bits per second you get out of each hertz:

$$\eta = \frac{R_b}{B} = \frac{\log_2 M}{1+\alpha}$$

In the figure you can switch between four constellations. Each dot is a received symbol with noise added, and the slider, which sets the energy per bit against that noise, is the next section's business.

::widget{name="comms1-constellation"}

```problem
id: symbol-phase
level: 1
quick: true
params:
  I: {choice: [1, 3, 5, 7]}
  Q: {choice: [1, 3, 5, 7]}
derived:
  mag: hypot(I, Q)
  ph: deg(atan2(Q, I))
prompt: |
  A QAM symbol is $s = {{I}} + {{Q}}j$, on the usual scale where the levels along each axis are the odd numbers $\pm1, \pm3, \ldots$. What is the phase of the transmitted carrier for this symbol, in degrees?
answer: ph
unit: deg
abs: 0.3
hint: The phase is the angle of the complex number, $\arctan(Q/I)$. Its length, the magnitude, is the amplitude.
solution: |
  The carrier's phase is the angle of the symbol in the $I$–$Q$ plane. Both parts are positive, so the point is in the first quadrant and the plain arctangent gives the right angle:

  $$\varphi = \arg(s) = \arctan\frac{ {{Q}} }{ {{I}} } = {{ph}}^\circ$$

  The amplitude is the length of the same arrow, $|s| = \sqrt{ {{I}}^2 + {{Q}}^2 } = {{mag:4}}$. Move to another point of the grid and, in general, both of them change. That's the difference between QAM and PSK, where only the phase moves.
```

```problem
id: bit-rate
level: 1
quick: true
params:
  Rs: {choice: [1, 2, 5, 10, 20, 50]}
  M: {choice: [2, 4, 8, 16, 64, 256]}
derived:
  k: log2(M)
  Rb: Rs * k
prompts:
  - |
    A transmitter sends ${{Rs}}\,\text{Msym/s}$ using a constellation of ${{M}}$ points. What is the raw bit rate, in Mbit/s?
  - |
    A modulation with ${{M}}$ points in its constellation runs at ${{Rs}}\,\text{Msym/s}$. How many Mbit/s is that?
answer: Rb
unit: Mbit/s
hint: Each symbol is a choice of one point out of $M$, which is worth $\log_2 M$ bits.
solution: |
  Each symbol picks one of ${{M}}$ points, so the number of bits it carries is $\log_2 {{M}} = {{k}}$. With ${{Rs}}$ million symbols going out every second,

  $$R_b = R_s\log_2 M = {{Rs}}\times{{k}} = {{Rb}}\,\text{Mbit/s}$$
```

```problem
id: bandwidth-for-rate
level: 2
params:
  Rb: {choice: [20, 50, 100, 200, 400]}
  M: {choice: [4, 16, 64, 256]}
  alpha: {choice: [0.2, 0.25, 0.35]}
derived:
  k: log2(M)
  Rs: Rb / k
  B: Rs * (1 + alpha)
  a1: 1 + alpha
prompt: |
  A link has to carry ${{Rb}}\,\text{Mbit/s}$ using ${{M}}$-QAM with raised-cosine pulses of roll-off $\alpha = {{alpha}}$. What passband bandwidth does it need, in MHz?
answer: B
unit: MHz
hints:
  - The bandwidth depends on the symbol rate, not the bit rate. Find the symbol rate from the bit rate and the bits per symbol, then use $B = R_s(1+\alpha)$.
solution: |
  The bandwidth is set by the symbol rate, so that's what we need first. ${{M}}$-QAM carries $\log_2 {{M}} = {{k}}$ bits per symbol, so the symbol rate is the bit rate divided by ${{k}}$, $R_s = {{Rb}}/{{k}} = {{Rs}}\,\text{Msym/s}$. The roll-off then widens the signal by the factor $1 + \alpha$:

  $$B = R_s(1+\alpha) = \frac{ {{Rb}} }{ {{k}} }\times{{a1}} = {{B}}\,\text{MHz}$$
```

```problem
id: transponder-rate
level: 2
params:
  B: {choice: [36, 54, 72]}
  alpha: {choice: [0.2, 0.25, 0.35]}
  k: {choice: [2, 3, 4, 5]}
  r: {choice: [0.5, 0.75, 0.9]}
derived:
  Rs: B / (1 + alpha)
  a1: 1 + alpha
  Rb: Rs * k * r
prompt: |
  A satellite channel is ${{B}}\,\text{MHz}$ wide and uses pulse shaping with $\alpha = {{alpha}}$. It sends ${{k}}$ bits per symbol, protected by an error-correcting code of rate $r = {{r}}$ (a fraction $r$ of the transmitted bits carry user data, and the rest are check bits). What user data rate does it deliver, in Mbit/s?
answer: Rb
unit: Mbit/s
solution: |
  The bandwidth fixes the symbol rate. Turn $B = R_s(1+\alpha)$ around to get $R_s = B/(1+\alpha) = {{B}}/{{a1}} = {{Rs}}\,\text{Msym/s}$.

  Each symbol carries ${{k}}$ bits, so the transmitted bit rate is $R_s k = {{Rs}}\times{{k}}$, and only a fraction $r = {{r}}$ of those are data:

  $$R_b = {{Rs}}\times{{k}}\times{{r}} = {{Rb:3}}\,\text{Mbit/s}$$
```

```problem
id: what-moved-the-dots
level: 2
cases:
  - {sgn: 1, turn: 1, verdict: "So the receiver's phase reference is off, and its carrier recovery loop is where I'd look."}
  - {sgn: -1, turn: 1, verdict: "So the receiver's phase reference is off, and its carrier recovery loop is where I'd look."}
  - {sgn: 1, turn: 0, verdict: "Nothing has turned, so the phase reference is fine. The farther out a dot belongs, the more it has been pulled in, and that's what an amplifier does when it's driven too hard and can't follow the big symbols."}
params:
  p: {range: [4, 14], step: 1}
  s: {range: [0.14, 0.26], step: 0.02}
derived:
  phi: turn * sgn * p
  sq: (1 - turn) * s
  ga: 1 - sq * 2 / 18
  gb: 1 - sq * 10 / 18
  gc: 1 - sq
  ax: ga * (cosd(phi) - sind(phi))
  ay: ga * (cosd(phi) + sind(phi))
  bx: gb * (3 * cosd(phi) - sind(phi))
  by: gb * (3 * sind(phi) + cosd(phi))
  cx: gc * 3 * (cosd(phi) - sind(phi))
  cy: gc * 3 * (cosd(phi) + sind(phi))
  aa: deg(atan2(ay, ax))
  ba: deg(atan2(by, bx))
  ca: deg(atan2(cy, cx))
  am: hypot(ax, ay)
  bm: hypot(bx, by)
  cm: hypot(cx, cy)
prompt: |
  A 16-QAM link that worked last week is now making errors all the time, although the signal is as strong as it ever was. Every so often the satellite sends symbols that the ground knows in advance. You collect a few thousand of each and average them, so that the noise drops out.

  | Sent | $I$ received, average | $Q$ received, average |
  |:--:|:--:|:--:|
  | $1 + 1j$ | ${{ax:.2f}}$ | ${{ay:.2f}}$ |
  | $3 + 1j$ | ${{bx:.2f}}$ | ${{by:.2f}}$ |
  | $3 + 3j$ | ${{cx:.2f}}$ | ${{cy:.2f}}$ |

  A colleague suspects the receiver's phase reference has slipped. By how many degrees has the constellation been turned? Count counterclockwise as positive, and answer 0 if it hasn't been turned and something else is wrong.
answer: phi
unit: deg
abs: 0.6
hints:
  - A phase error does the same thing to every symbol. What would it leave unchanged, and what would it change?
  - Each symbol is a complex number, with a length and an angle. Find both for what was sent and for what arrived.
solution: |
  A wrong phase reference turns every dot through the same angle and leaves its distance from the center alone, so what we need is each symbol's angle and length, before and after.

  | Sent | Angle sent | Angle received | Length sent | Length received |
  |:--:|:--:|:--:|:--:|:--:|
  | $1 + 1j$ | $45.0^\circ$ | ${{aa:.1f}}^\circ$ | $1.41$ | ${{am:.2f}}$ |
  | $3 + 1j$ | $18.4^\circ$ | ${{ba:.1f}}^\circ$ | $3.16$ | ${{bm:.2f}}$ |
  | $3 + 3j$ | $45.0^\circ$ | ${{ca:.1f}}^\circ$ | $4.24$ | ${{cm:.2f}}$ |

  The angles have changed by ${{phi}}^\circ$, the same for all three. {{verdict}}

  One symbol wouldn't have been enough to say so. It takes a near one and a far one to tell a turn from a squeeze.
```

## The price: spacing, noise and $E_b/N_0$

Then why not put 1,024 points on every link? Ten bits per symbol would be five times what QPSK carries in the same bandwidth.

The trouble is power. The signal's average power is proportional to the average of $I^2 + Q^2$, so with the power fixed, the points have to share a fixed patch of the plane, and the more of them there are, the closer they sit. Meanwhile noise adds a random nudge to every symbol, so what arrives is a cloud scattered around each point. The receiver decides on whichever allowed point is *nearest*, which puts a boundary halfway between each pair of neighbors, and a symbol is read wrong whenever the noise carries it across one.

For BPSK we can work the error rate out exactly, and the rest of the lesson is built on it. First we need the noise on the same scale as the points. Scale the axes so that a point's squared distance from the origin is the energy of that symbol, in joules. On that scale the thermal noise of the [last lesson](lesson:channel-capacity) is an independent [[gaussian-distribution|Gaussian]] nudge on each axis, with variance $N_0/2$, a [[standard-deviation]] of $\sqrt{N_0/2}$, where $N_0 = kT$ is the noise power per hertz. I'll take the factor of a half as given; it comes from counting the noise at negative frequencies as well as positive ones.

BPSK sends one bit per symbol, so each symbol's energy is the energy per bit, $E_b$, and the two points sit at $\pm\sqrt{E_b}$ on the $I$ axis. The receiver only needs the sign of what it gets, so the decision boundary is the $Q$ axis, a distance $\sqrt{E_b}$ from each point. Say we sent $+\sqrt{E_b}$. It's read wrong if the noise on $I$ comes out more negative than $-\sqrt{E_b}$, which is the shaded tail of the bell in the drawing.

::figure[BPSK along the $I$ axis. Noise spreads each symbol into a bell; when $+\sqrt{E_b}$ is sent, the shaded part of its bell that lies beyond the boundary at zero is the probability of a wrong bit.]{src="figures/modulation-bpsk-tail.svg" alt="BPSK seen along the I axis. The two allowed symbols sit at minus and plus the square root of the energy per bit, and the receiver's noise spreads each into a bell-shaped distribution whose standard deviation is the square root of half the noise density. The decision boundary is at zero. When the plus symbol is sent, an error happens if the noise carries the received value across zero; the shaded tail of its bell, the part beyond the boundary, is the bit-error probability."}

How likely is that? For a Gaussian it depends on one thing only, how many standard deviations away the boundary is.

:::think
How many is it here, in terms of $E_b$ and $N_0$?

```formula
lhs: x
answer: sqrt(2 * Eb / N0)
vars: [Eb, N0]
symbols: {Eb: E_b, N0: N_0}
catch:
  - answer: sqrt(Eb / N0)
    say: That takes the variance to be the whole of N₀. How much of it falls on one axis?
  - answer: sqrt(Eb / (2 * N0))
    say: Watch the fraction under the fraction. The standard deviation is small, so there should be more of them, not fewer.
  - answer: 2 * Eb / N0
    say: That's energy over variance. You want a distance over a standard deviation.
```

---

The boundary is a distance $\sqrt{E_b}$ away and one standard deviation is $\sqrt{N_0/2}$, so

$$x = \frac{\sqrt{E_b}}{\sqrt{N_0/2}} = \sqrt{\frac{2E_b}{N_0}}$$

Put more energy into each bit and the boundary moves out, but only as the square root. Four times the energy doubles the distance.
:::

Write $Q(x)$ for the Gaussian tail probability, the probability that a standard normal variable comes out larger than $x$. (The letter clashes with the $Q$ axis, but the context always says which is meant.) Then the [[bit-error-rate]], the fraction of bits received wrong, is

$$\text{BER}_{\text{BPSK}} = Q\!\left(\sqrt{\frac{2E_b}{N_0}}\right)$$

Neither the power nor the bit rate appears in it on its own, only their combination [[eb-n0|$E_b/N_0$]]: with received power $P$ and bit rate $R_b$, each bit gets $E_b = P/R_b$ joules, so $E_b/N_0 = P/(N_0R_b)$. That's why the last lesson made so much of it.

Try it on numbers. At $E_b/N_0 = 9.6\,\text{dB}$, a ratio of 9.12, the argument is $\sqrt{2\times9.12} = 4.27$, and the tail out there is about $10^{-5}$: one bit in a hundred thousand wrong. Cut the energy per bit roughly in half, to 6.8 dB, a ratio of 4.786, and the argument falls to $\sqrt{2\times4.786} = 3.09$, where the tail is $10^{-3}$. Halving the energy has multiplied the errors by a hundred, because the tail of a Gaussian falls away so steeply.

QPSK is the same calculation done twice. Its four points sit at $(\pm\sqrt{E_b}, \pm\sqrt{E_b})$, two bits and an energy of $2E_b$ per symbol, half on each axis. The receiver reads one bit from the sign on $I$ and the other from the sign on $Q$, and since the noise on the two axes is independent, each decision is exactly the BPSK problem. So **QPSK's bit-error rate, as a function of $E_b/N_0$, is identical to BPSK's**.

:::think
Say we have to send 10 Mbit/s at some given $E_b/N_0$, and we can use BPSK or QPSK. Compare the symbol rate, the bandwidth and the bit-error rate of the two.

---

BPSK needs 10 Msym/s and about 10 MHz (more with roll-off). QPSK, with two bits per symbol, needs 5 Msym/s and half the bandwidth, and at the same $E_b/N_0$ it has the same bit-error rate. So QPSK matches BPSK in energy and beats it in bandwidth, and it's preferred whenever bandwidth has any cost. BPSK is still used where bandwidth is no constraint, in some of the lowest-rate deep-space links, where its simplicity and its robust carrier tracking are attractive.
:::

```problem
id: ber-to-ebn0
level: 2
cases:
  - {ex: 3, x: 3.090}
  - {ex: 4, x: 3.719}
  - {ex: 5, x: 4.265}
  - {ex: 6, x: 4.753}
  - {ex: 7, x: 5.199}
derived:
  eb: x ^ 2 / 2
  dB: 10 * log10(eb)
prompt: |
  For BPSK (or QPSK), $\text{BER} = Q\!\left(\sqrt{2E_b/N_0}\right)$. A target BER of $10^{-{{ex}}}$ needs $\sqrt{2E_b/N_0} = {{x}}$. What $E_b/N_0$ is needed, in dB?
answer: dB
unit: dB
abs: 0.1
hint: Square the argument and halve it to get $E_b/N_0$ as a plain ratio, then convert that to dB.
solution: |
  Undo the square root first. Squaring ${{x}}$ gives $2E_b/N_0$, and halving that gives the ratio we want:

  $$\frac{E_b}{N_0} = \frac{ {{x}}^2 }{2} = {{eb:4}} \;\Rightarrow\; 10\log_{10}({{eb:4}}) = {{dB:3}}\,\text{dB}$$

  Because the BER curve is so steep, each further factor of ten in BER costs only about a decibel more: about 1.6 dB going from $10^{-3}$ to $10^{-4}$, and under 0.8 dB going from $10^{-6}$ to $10^{-7}$.
```

```problem
id: finish-the-bench-test
level: 1
cases:
  - {ex: 4, x: 3.719}
  - {ex: 5, x: 4.265}
  - {ex: 6, x: 4.753}
params:
  Rb: {choice: [5, 10, 20, 25]}
  t: {choice: [20, 40, 60]}
  loss: {range: [0.6, 2.6], step: 0.1}
derived:
  sent: Rb * t
  n: round(Rb * 1e6 * t * 10 ^ (-ex))
  eb: x ^ 2 / 2
  ideal: 10 * log10(eb)
  meas: round(ideal + loss, 1)
  ans: meas - ideal
prompt: |
  This one is half done, and you finish it.

  A new QPSK receiver is on the bench. A test set feeds it known bits at ${{Rb}}\,\text{Mbit/s}$ with a known amount of noise added, so that $E_b/N_0$ is ${{meas:.1f}}\,\text{dB}$, and counts the bits that come out wrong: ${{n}}$ of them in ${{t}}$ seconds. No real receiver is perfect. How many decibels is this one losing, compared with an ideal one?

  **First,** the count gives the error rate. In ${{t}}$ seconds ${{sent}}$ million bits went by, so

  $$\text{BER} = \frac{ {{n}} }{ {{sent}} \times 10^6 } = 10^{-{{ex}}}$$

  **Second,** a table of the Gaussian tail says that $Q(x) = 10^{-{{ex}}}$ at $x = {{x}}$.

  **Third,** find the $E_b/N_0$ at which an ideal receiver would make this many errors, and compare it with what this one was given.
answer: ans
unit: dB
abs: 0.12
hints:
  - For QPSK, as for BPSK, the $x$ inside $Q$ is $\sqrt{2E_b/N_0}$.
solution: |
  For QPSK $x = \sqrt{2E_b/N_0}$, the same as for BPSK. Undo the root, and an ideal receiver makes this many errors at

  $$\frac{E_b}{N_0} = \frac{x^2}{2} = \frac{ {{x}}^2 }{2} \approx {{eb}} \quad\Rightarrow\quad 10\log_{10}({{eb}}) \approx {{ideal:.2f}}\,\text{dB}$$

  Ours was given ${{meas:.1f}}\,\text{dB}$ and did no better than that, so it's wasting ${{meas:.1f}} - {{ideal:.2f}} \approx {{ans:.2f}}\,\text{dB}$. This is called implementation loss, and a decibel or two of it is ordinary. It gets a line of its own when we draw up a link budget.
```

```problem
id: bpsk-is-safer
type: self
level: 2
prompt: |
  A probe sends QPSK at a fixed bit rate, and its transmitter is already at full power. At the ground $E_b/N_0$ is $6.8\,\text{dB}$, which is a bit-error rate of about $10^{-3}$. The team needs $10^{-5}$, which takes $9.6\,\text{dB}$.

  A colleague writes: "Let's switch to BPSK. With only two dots instead of four, they're farther apart for the same power, so there will be fewer errors. We have bandwidth to spare."

  Write the reply you'd send. Say what the switch would really do to the error rate and why the argument about the dots goes wrong, and then say what you'd change, by how much.
rubric:
  - At the same power and bit rate the energy per bit is the same, so BPSK gives the same bit-error rate, about $10^{-3}$
  - The BPSK dots are farther apart for the same energy per symbol, but QPSK symbols come at half the rate and so have twice the energy each, which makes up the difference
  - The link is 2.8 dB short, a factor of about 1.9, so the bit rate has to come down to a little over half (or a code, a bigger dish or a colder receiver has to supply the 2.8 dB)
solution: |
  Switching wouldn't change the error rate. The power and the bit rate stay the same, so each bit still gets $E_b = P/R_b$, and BPSK and QPSK both have a bit-error rate of $Q(\sqrt{2E_b/N_0})$. It would stay at about $10^{-3}$, in twice the bandwidth.

  You're right that two dots are farther apart than four if every symbol has the same energy. But to keep the bit rate, BPSK has to send twice as many symbols a second. Each one gets half the energy, and that brings its dots in to exactly the distance that QPSK has along each axis.

  What we're short of is energy per bit: $9.6 - 6.8 = 2.8\,\text{dB}$, a factor of $10^{0.28} \approx 1.9$. With the transmitter at its limit, we could send the bits about 1.9 times slower, a little over half the present rate. I'd rather put an error-correcting code on it. We have the bandwidth for the extra bits, and an ordinary code is worth several decibels, as [the next lesson](lesson:error-correction) shows.
```

## Denser constellations

Now crowd the points together. The figure puts QPSK and 16-QAM side by side, at the same average power and with the same noise.

::figure[QPSK and 16-QAM at the same average power, with the same noise. The 16-QAM points are packed less than half as far apart ($d$ is the spacing when the average symbol energy is 1), so the noise clouds crowd the dashed decision boundaries.]{src="figures/modulation-noise-clouds.svg" alt="Two constellations with the same average power and the same noise, drawn on the I–Q plane. QPSK has four points, one in each quadrant, with the decision boundaries along the axes; each point's cloud of noisy received symbols sits well inside its own quadrant. 16-QAM has sixteen points on a four-by-four grid, less than half as far apart; the same noise clouds now come close to the dashed decision boundaries between neighbors, so errors are much more likely."}

To say how much worse 16-QAM is, we need the spacing of a square grid with a given average energy. Take one axis first. It has $L = \sqrt M$ levels, a distance $d$ apart and symmetric about zero, at $\pm d/2$, $\pm 3d/2$, and so on out to $\pm(L-1)d/2$: $d/2$ times the odd numbers. The squares of the first $n$ odd numbers add up to $n(4n^2-1)/3$, and there are $n = L/2$ of them, so their average is $(L^2-1)/3$. (For $L = 4$ the squares are 1 and 9, averaging 5, and $(16-1)/3 = 5$.) So the mean square of the levels on one axis is

$$\left(\frac d2\right)^2\frac{L^2-1}{3} = \frac{d^2(L^2-1)}{12}$$

That's for one axis, in terms of the number of levels. What we want is the whole grid, in terms of the number of points.

:::think
A symbol's energy is $I^2 + Q^2$. Call its average over the grid $E_s$, and find the spacing $d$ from $E_s$ and the number of points $M$.

```formula
lhs: d
answer: sqrt(6 * Es / (M - 1))
vars: [Es, M]
symbols: {Es: E_s}
catch:
  - answer: sqrt(12 * Es / (M - 1))
    say: That gives one axis all of the energy. There are two of them.
  - answer: sqrt(6 * Es / (M ^ 2 - 1))
    say: L is the number of levels along one side of the grid. How many points does a grid of side L have?
```

---

The two axes are alike, so $E_s$ is twice the mean square of one of them. A grid of side $L$ has $L^2$ points, so put in $L^2 = M$ as well, and turn it around for the spacing:

$$E_s = 2 \times \frac{d^2(L^2-1)}{12} = \frac{d^2(M-1)}{6} \qquad\Longrightarrow\qquad d = \sqrt{\frac{6E_s}{M-1}}$$
:::

Check it on QPSK: $M = 4$ gives $d = \sqrt{2E_s}$, and the points at $(\pm\sqrt{E_s/2}, \pm\sqrt{E_s/2})$ are indeed $\sqrt{2E_s}$ apart.

:::example[Closer points, higher cost]
At the same average power, how much closer together are the points of 16-QAM than those of QPSK, and what does that cost in decibels?

---

Only the ratio matters, so take $E_s = 1$ in $d = \sqrt{6E_s/(M-1)}$. QPSK ($M=4$) has $d = \sqrt2 = 1.414$, and 16-QAM has $d = \sqrt{6/15} = 0.632$. The ratio is $0.447$, a little under half.

The receiver's margin against the noise is the distance from a point to its boundary, and power goes as distance squared, so the noise margin per symbol changes by $20\log_{10}0.447 = -7.0\,\text{dB}$. The loss is $10\log_{10}\frac{M-1}{3}$ with $M=16$.

Per *bit* the loss is smaller, because 16-QAM carries four bits per symbol where QPSK carries two, so at the same energy per bit its symbols have twice the energy. That gives back 3.0 dB, and the net cost is $7.0 - 3.0 = 4.0\,\text{dB}$ in $E_b/N_0$.
:::

Now we can write down the error rate of any square QAM, and every piece comes from the BPSK argument, where what sat inside $Q$ was the distance from a point to its boundary over the noise's standard deviation, $\sqrt{N_0/2}$.

:::think
Work out what sits inside $Q$ for a grid of $M$ points with the spacing $d = \sqrt{6E_s/(M-1)}$. We'll want it per bit, so write it with $E_b$, and call the bits per symbol $k$, short for $\log_2 M$.

```formula
lhs: x
answer: sqrt(3 * k * Eb / ((M - 1) * N0))
vars: [k, M, Eb, N0]
symbols: {Eb: E_b, N0: N_0}
catch:
  - answer: sqrt(12 * k * Eb / ((M - 1) * N0))
    say: You've used the whole spacing. Where does the boundary between two neighbors lie?
  - answer: sqrt(3 * Eb / ((M - 1) * N0))
    say: That treats a symbol as if it had the energy of one bit. How many bits does it carry?
  - answer: sqrt(3 * Eb / (k * (M - 1) * N0))
    say: Which is bigger, the energy of a symbol or the energy of a bit?
```

---

The boundary lies halfway to the neighbor, at $d/2$, so with $d^2 = 6E_s/(M-1)$ we get

$$x = \frac{d/2}{\sqrt{N_0/2}} = \sqrt{\frac{d^2}{2N_0}} = \sqrt{\frac{3E_s}{(M-1)N_0}}$$

Each symbol carries $k$ bits and so has $k$ bits' worth of energy, $E_s = kE_b$:

$$x = \sqrt{\frac{3k}{M-1}\,\frac{E_b}{N_0}}$$
:::

Two factors go in front. A point inside the grid has four neighbors whose boundaries it can cross, a point on an edge has three and a corner two, and averaged over the grid that's $4(1 - 1/\sqrt M)$. And with Gray coding a symbol error usually spoils just one of its $\log_2 M$ bits, so we divide by $\log_2 M$. For square QAM with Gray coding, then,

$$\text{BER} \approx \frac{4}{\log_2 M}\left(1 - \frac{1}{\sqrt M}\right)Q\!\left(\sqrt{\frac{3\log_2 M}{M-1}\,\frac{E_b}{N_0}}\right)$$

It's approximate because it counts only crossings into the nearest neighbors, but at the low error rates anyone designs for that's nearly everything. Try it on QPSK: with $M = 4$ the factor in front becomes 1 and the fraction under the root becomes 2, which gives back $Q(\sqrt{2E_b/N_0})$, as it should.

The cost of density is in that fraction, $3\log_2 M/(M-1)$. Its top grows only as the logarithm of $M$ and its bottom as $M$ itself, so it shrinks as the grid fills up: 2 for QPSK, 0.8 for 16-QAM. To keep the same argument inside $Q$, $E_b/N_0$ has to rise by the factor the fraction fell, 2.5, and $10\log_{10}2.5$ is the 4.0 dB of the example.

```problem
id: qam-loss
level: 2
params:
  M: {choice: [16, 64, 256]}
derived:
  dB: 10 * log10((M - 1) / 3)
  dd: sqrt(3 / (M - 1))
prompt: |
  Square ${{M}}$-QAM and QPSK are sent with the same average symbol energy. The points of ${{M}}$-QAM are closer together than those of QPSK by the factor $\sqrt{3/(M-1)}$. By how many dB does that reduce the noise margin per symbol?
answer: dB
unit: dB
abs: 0.15
hint: The margin against noise is a matter of power, and power goes as the square of the distance.
solution: |
  The distance ratio is $\sqrt{3/({{M}}-1)} = {{dd:4}}$. Against the noise what counts is power, which goes as the square of the distance, so the margin falls by the square of that ratio, a factor of $({{M}}-1)/3$. In decibels:

  $$10\log_{10}\frac{ {{M}}-1 }{3} = {{dB:3}}\,\text{dB}$$

  Per bit the loss is smaller, by $10\log_{10}(k/2)$ with $k = \log_2 {{M}}$ bits per symbol, because the symbol's energy is shared among $k$ bits where QPSK's is shared between two.
```

```problem
id: reference-out-of-step
level: 3
params:
  dg: {range: [5, 20], step: 1}
  L: {choice: [4, 8]}
derived:
  M: L ^ 2
  top: L - 1
  bound: L - 2
  keep: cosd(dg) - sind(dg)
  lossdb: -20 * log10(keep)
  want: bound / top
  arg: want / sqrt(2)
  ac: deg(acos(arg))
  dmax: ac - 45
prompt: |
  A receiver separates $I$ from $Q$ with a cosine and a sine of its own, and they have to be in step with the transmitter's. No oscillator is perfect, so let's see how much a phase error costs, and how much of one we can stand.
steps:
  - ask: |
      What arrives is $I\cos\theta - Q\sin\theta$. The receiver should multiply it by $\cos\theta$, but its oscillator runs ahead by an angle $\delta$, so it multiplies by $\cos(\theta + \delta)$. Then it averages over many cycles and doubles the result, so that with $\delta = 0$ it would get $I$ exactly. What does it get?
    lhs: I'
    answer: I * cos(delta) + Q * sin(delta)
    vars: {I: [0.5, 3], Q: [0.5, 3], delta: [0.1, 0.7]}
    symbols: {delta: \delta}
    catch:
      - {answer: I * cos(delta), say: "That's the part that belongs there. Does the sine still average to zero against a cosine that's out of step?"}
      - {answer: I * cos(delta) - Q * sin(delta), say: "Two minus signs meet in the Q term. Go through it once more."}
      - {answer: (I * cos(delta) + Q * sin(delta)) / 2, say: "That's the average. The receiver doubles it."}
    hints:
      - Write $\cos(\theta + \delta) = \cos\theta\cos\delta - \sin\theta\sin\delta$ and multiply out.
      - Over many cycles $\cos^2\theta$ and $\sin^2\theta$ each average to ½, and $\sin\theta\cos\theta$ to zero.
    solution: |
      Expand the receiver's cosine, $\cos(\theta + \delta) = \cos\theta\cos\delta - \sin\theta\sin\delta$, and multiply. Of the four products only the ones with $\cos^2\theta$ and $\sin^2\theta$ survive the averaging, at ½ each. The second comes from $-Q\sin\theta$ times $-\sin\theta\sin\delta$, so it's positive:

      $$I' = 2\left(\tfrac12 I\cos\delta + \tfrac12 Q\sin\delta\right) = I\cos\delta + Q\sin\delta$$

      So $I$ shrinks a little and some of $Q$ leaks in. In the same way the other arm gives $Q' = Q\cos\delta - I\sin\delta$, and the two together say that the constellation has turned through $-\delta$.
  - ask: |
      The link runs QPSK, with $I$ and $Q$ each $+a$ or $-a$, and the receiver goes by their signs. The phase error is ${{dg}}^\circ$. By how many decibels has the margin against noise shrunk for the worst-placed bits?
    answer: lossdb
    unit: dB
    tolerance: 0.03
    hints:
      - The leak helps when $I$ and $Q$ have the same sign. When does it hurt?
      - The margin is the distance to the boundary at zero, and power goes as distance squared.
    solution: |
      The boundary is at zero, and the distance to it used to be $a$. When $I = +a$ and $Q = -a$ the leak works against us, and the distance comes down to

      $$I' = a(\cos\delta - \sin\delta) = a(\cos {{dg}}^\circ - \sin {{dg}}^\circ) \approx {{keep}}\,a$$

      Power goes as the square of a distance, so that's a loss of $-20\log_{10}({{keep}}) \approx {{lossdb:.2f}}\,\text{dB}$. The bits on the other arm of the same symbol gain a little, but the errors come from the weak ones.
  - ask: |
      Now the link switches to {{M}}-QAM, with levels at the odd numbers from $-{{top}}$ to $+{{top}}$ on each axis and the boundaries halfway between them. Leave the noise out altogether. How large can the phase error get, in degrees, before some symbol is read wrong?
    answer: dmax
    unit: deg
    tolerance: 0.025
    hints:
      - A turn moves a dot by an amount proportional to its distance from the center. Which dots move most?
      - For the corner dot, $\cos\delta - \sin\delta = \sqrt2\cos(\delta + 45^\circ)$ turns this into one cosine.
    solution: |
      A turn moves the outermost dots farthest, so look at a corner, $I = Q = {{top}}$. One of its two coordinates shrinks to ${{top}}(\cos\delta - \sin\delta)$, and the symbol is misread once that falls below the last boundary, at ${{bound}}$:

      $$\cos\delta - \sin\delta = \sqrt2\,\cos(\delta + 45^\circ) = \frac{ {{bound}} }{ {{top}} }$$

      So $\cos(\delta + 45^\circ) \approx {{arg}}$, which gives $\delta + 45^\circ \approx {{ac}}^\circ$ and $\delta \approx {{dmax:.1f}}^\circ$. (Try the dots next to the corner and you'll find they last slightly longer.)

      QPSK could be turned by $45^\circ$ before that happened to it. A dense constellation asks for a steadier oscillator as well as more power.
```

```problem
id: same-channel-more-bits
level: 3
cases:
  - {f: 2, times: "twice", M: 16, k: 4, req: 13.4}
  - {f: 3, times: "three times", M: 64, k: 6, req: 17.8}
  - {f: 4, times: "four times", M: 256, k: 8, req: 22.5}
params:
  m: {range: [8, 26], step: 1}
  b: {choice: [2, 2.5, 3]}
  Rb: {choice: [40, 60, 80, 120]}
derived:
  new: f * Rb
  rate: 10 * log10(f)
  up: req - 9.6
  left: m - b - rate - up
  space: 10 * log10((M - 1) / 3)
require: [abs(left) > 1.2, abs(left) < 8]
prompt: |
  An imaging satellite sends ${{Rb}}\,\text{Mbit/s}$ in uncoded QPSK, which just fills the channel it's licensed to use. The ground station gets $E_b/N_0$ to spare: ${{m}}\,\text{dB}$ more than it needs for a bit-error rate of $10^{-5}$. The customer now wants {{times}} the data, ${{new}}\,\text{Mbit/s}$, through the same channel, and offers no money for a new transmitter or a bigger dish.

  The transmitter's amplifier runs flat out today. Give it a signal whose amplitude changes from symbol to symbol, and its output has to be turned down by ${{b}}\,\text{dB}$ so that it stays faithful.

  How many decibels would the ground station have to spare after the change? If the link would fail, answer with a negative number.
answer: left
unit: dB
abs: 0.6
hints:
  - The channel fixes the number of symbols a second. So how many bits does each one have to carry now?
  - The same power is now shared among more bits, and the denser constellation asks for more energy in each.
solution: |
  The channel is full, so the symbol rate can't go up, and {{times}} the data means {{times}} the bits in each symbol: from 2 to ${{k}}$, which is ${{M}}$-QAM.

  That costs us in three places. The amplifier is turned down by ${{b}}\,\text{dB}$. The power that's left is shared among ${{f}}$ times as many bits, so each gets $10\log_{10}{{f}} \approx {{rate:.1f}}\,\text{dB}$ less. And each bit now needs more: ${{req}}\,\text{dB}$ by the table under "How far from Shannon?", against $9.6$ for QPSK, which is ${{up:.1f}}\,\text{dB}$ more.

  $$ {{m}} - {{b}} - {{rate:.1f}} - {{up:.1f}} \approx {{left:.1f}}\,\text{dB}$$

  You can check it without the table. The symbol rate and the energy per symbol haven't changed, so the last two terms together are what the closer spacing costs, $10\log_{10}\frac{ {{M}}-1 }{3} \approx {{space:.1f}}\,\text{dB}$, and they do come to about that.

  If the answer is negative, I'd tell the customer that an error-correcting code would win back several decibels, but its check bits would need room in a channel that's already full.
```

## How far from Shannon?

The fair way to judge a modulation is against the limit from the [last lesson](lesson:channel-capacity): at spectral efficiency $\eta$, no scheme of any kind can work reliably with less energy per bit than

$$\left.\frac{E_b}{N_0}\right|_{\min} = \frac{2^{\eta} - 1}{\eta}$$

With zero roll-off the bandwidth equals the symbol rate, so an $M$-point constellation runs at $\eta = \log_2 M$. The table gives the $E_b/N_0$ each scheme needs to reach a BER of $10^{-5}$ without an error-correcting code, from the error-rate formulas above, together with the Shannon minimum for the same spectral efficiency (taking $\alpha = 0$):

| Scheme | $\eta$ (bit/s/Hz) | Required $E_b/N_0$ (uncoded) | Shannon minimum | Gap |
|:--|:--:|:--:|:--:|:--:|
| BPSK | 1 | 9.6 dB | 0 dB | 9.6 dB |
| QPSK | 2 | 9.6 dB | 1.8 dB | 7.8 dB |
| 16-QAM | 4 | 13.4 dB | 5.7 dB | 7.7 dB |
| 64-QAM | 6 | 17.8 dB | 10.2 dB | 7.6 dB |
| 256-QAM | 8 | 22.5 dB | 15.0 dB | 7.5 dB |

Read down the third column. The step from QPSK to 16-QAM costs 3.8 dB, close to the 4.0 dB we got from spacing alone (the rest is the change in the factor in front of $Q$), and the next two cost 4.4 and 4.7 dB. So each additional two bits per symbol costs roughly another 4 to 5 dB of energy per bit. That's the trade of the Shannon limit from the previous lesson, showing up in hardware: the more bits you push through each hertz, the more energy each bit needs.

The last column is the disappointing one. Uncoded, every scheme sits 7.5 to 9.6 dB above the limit, spending between about six and nine times the energy per bit that Shannon says is necessary. BPSK is the worst, because it needs the same 9.6 dB as QPSK at half the spectral efficiency, where Shannon's minimum is lower: it wastes the $Q$ axis. Closing that gap is the work of error-correcting codes, the subject of the [next lesson](lesson:error-correction).

```problem
id: shannon-gap
level: 3
cases:
  - {M: 4, k: 2, req: 9.59}
  - {M: 16, k: 4, req: 13.43}
  - {M: 64, k: 6, req: 17.79}
  - {M: 256, k: 8, req: 22.50}
derived:
  eta: k
  shannon: 10 * log10((2 ^ eta - 1) / eta)
  gap: req - shannon
prompt: |
  Uncoded ${{M}}$-QAM needs $E_b/N_0 = {{req}}\,\text{dB}$ to reach a bit-error rate of $10^{-5}$. Taking the roll-off as zero, so that the spectral efficiency is $\eta = \log_2 {{M}}$ bit/s/Hz, how many dB is that above the Shannon minimum? That's the most any coding could gain.
answer: gap
unit: dB
abs: 0.2
hints:
  - The Shannon minimum, as a plain ratio, is $(2^\eta - 1)/\eta$.
solution: |
  With zero roll-off the bandwidth equals the symbol rate, so $\eta = {{eta}}$ bit/s/Hz, and Shannon's minimum energy per bit at that efficiency is

  $$\frac{2^{ {{eta}} } - 1}{ {{eta}} } \;\Rightarrow\; {{shannon:.2f}}\,\text{dB}$$

  The gap is the difference, ${{req:.2f}} - {{shannon:.2f}} = {{gap:.2f}}\,\text{dB}$. Practical codes win most of it back, getting to within about a decibel or two of the limit at the bit-error rates people design for.
```

## Adaptive coding and modulation

So which constellation is best? None in general. There's a best one for *the SNR available at the moment*, and it depends on which of the last lesson's two regimes the link is in. Both come out of the capacity, $C = B\log_2(1 + S/N)$. When signal is plentiful, as for a user terminal under a clear sky or on a short link, $S/N$ is large and the logarithm grows only slowly with power, so the link is bandwidth-limited, and the right move is to turn spare SNR into rate with higher-order QAM. When signal is scarce, as for a deep-space probe, $S/N$ is small and the capacity tends to $1.443\,P/N_0$ whatever the bandwidth. That link is power-limited, and the right choice is a low-order constellation, BPSK or QPSK, with a strong [[error-correcting-code|error-correcting code]] that works near the Shannon limit. For this reason deep-space standards have mostly relied on the BPSK and QPSK families.

The SNR of a real link doesn't sit still. It changes with rain fade, with the satellite's elevation angle and with distance, so modern systems adjust as they go. In **adaptive coding and modulation** (ACM) the receiver reports its measured SNR, and the transmitter picks, frame by frame, the densest combination of constellation and code that the link can support with a small margin. (A code adds check bits so that errors can be fixed, and its [[code-rate]] is the fraction of transmitted bits that carry data.) The satellite broadcast standard DVB-S2 and its extension S2X define a ladder of these combinations, from QPSK at low code rates up to constellations of 64 points and more. When a rainstorm moves over the ground terminal, the link drops a few rungs and keeps working at a lower rate. Broadband satellite networks such as Starlink are built on the same principle, but their exact waveforms aren't public, so treat any specific figure for them as approximate.

One more thing keeps QAM off some links, and it's in the transmitter's power amplifier. An amplifier is most efficient run at full output, where it no longer amplifies faithfully: push the input harder and the output hardly grows. PSK doesn't mind, because all its symbols have the same amplitude, a *constant envelope*, so a satellite can run its amplifier flat out. A QAM signal's amplitude changes from symbol to symbol, and an amplifier that squashes the big ones pulls the outer points of the grid inward. So it has to be "backed off" a few decibels to stay linear, which wastes some of the power the design was trying to use. Ring-shaped APSK constellations, with the points on concentric circles, are a compromise designed for this problem.

:::rule[Matching the constellation to the link]
In the power-limited regime, use BPSK or QPSK with the strongest code you can afford. In the bandwidth-limited regime, spend spare SNR on more constellation points. Check each rung of the ladder against the measured $E_b/N_0$ and keep a margin of a decibel or two.
:::

```problem
id: acm-explain
type: self
level: 2
prompts:
  - |
    A Ka-band link is running 64-QAM under a clear sky when a thunderstorm cuts the received SNR by 10 dB. Describe what an adaptive coding and modulation system does, what happens to the user's data rate, and why.
  - |
    Why does a probe at Neptune use a low-order modulation with a strong code, while a nearby broadband satellite terminal uses a high-order one? Answer in terms of the power-limited and bandwidth-limited regimes.
rubric:
  - Higher-order constellations need a much higher $E_b/N_0$ because their points are closer together
  - (For the thunderstorm) ACM measures the SNR and moves to a lower-order modulation, a lower code rate or both, keeping the link working at a reduced rate
  - (For Neptune and the broadband terminal) Power-limited links (little signal) gain nothing from bandwidth and so use BPSK or QPSK with coding near the Shannon limit; bandwidth-limited links convert spare SNR into bits per symbol
solution: |
  **If you were asked about the thunderstorm.** With 10 dB less SNR, 64-QAM would fail: its points are too close together for that much noise. The ACM system sees the drop in the receiver's SNR reports and steps down to a lower-order constellation, a lower code rate or both. The link stays up, but each symbol carries fewer bits (perhaps 2 or 3 instead of 6), so the user's data rate falls to what the remaining SNR can support, and climbs back when the storm has passed.

  **If you were asked about Neptune and the broadband terminal.** A probe at Neptune is power-limited. Almost no signal arrives, there's essentially no SNR to spend, and more bandwidth wouldn't help, so the best use of what does arrive is a low-order constellation with a strong code that works close to the Shannon limit. A broadband satellite terminal is bandwidth-limited. It has SNR to spare, and it turns that into data rate by putting more bits in every symbol.
```

```problem
id: after-the-rain
level: 3
params:
  B: {choice: [36, 72]}
  pn: {range: [89, 93], step: 0.5}
  fade: {range: [1, 14], step: 0.5}
derived:
  Rs: B / 1.2
  rs: 10 * log10(Rs * 1e6)
  now: pn - fade
  es: now - rs
  r1: Rs
  r2: 2 * Rs
  r3: 3 * Rs
  r4: 4 * Rs
  e1: es
  e2: es - 10 * log10(2)
  e3: es - 10 * log10(3)
  e4: es - 10 * log10(4)
  m1: e1 - 1.0
  m2: e2 - 3.6
  m3: e3 - 5.4
  m4: e4 - 7.6
  n: if(m4 > 2, 4, if(m3 > 2, 3, if(m2 > 2, 2, if(m1 > 2, 1, 0))))
  ans: n * Rs
require: [abs(m1 - 2) > 0.25, abs(m2 - 2) > 0.25, abs(m3 - 2) > 0.25, abs(m4 - 2) > 0.25]
prompt: |
  A satellite sends data to a ground terminal through a channel ${{B}}\,\text{MHz}$ wide. The pulses have a roll-off of $0.2$ and the symbols always come as fast as the channel lets them. The link can run in any of four modes:

  | Mode | Bits per symbol | Code rate | Needs $E_b/N_0$ |
  |:--|:--:|:--:|:--:|
  | QPSK | 2 | 1/2 | $1.0\,\text{dB}$ |
  | 8-PSK | 3 | 2/3 | $3.6\,\text{dB}$ |
  | 16-APSK | 4 | 3/4 | $5.4\,\text{dB}$ |
  | 32-APSK | 5 | 4/5 | $7.6\,\text{dB}$ |

  ($E_b$ is the energy per bit of user data. The code rate is the fraction of the transmitted bits that are user data.)

  Under a clear sky the terminal receives $P/N_0 = {{pn}}\,\text{dB-Hz}$. Now a storm has moved in and taken ${{fade}}\,\text{dB}$ off it. The operator insists on at least $2\,\text{dB}$ more than a mode needs. What's the fastest user data rate the terminal can have, in Mbit/s? Answer 0 if no mode will do.
answer: ans
unit: Mbit/s
abs: 0.6
hints:
  - Start with the symbol rate, which is the same for every mode, and get the user data rate of each.
  - You have $P/N_0$ and the table wants $E_b/N_0$. [The capacity lesson](lesson:channel-capacity) connects them through the bit rate, $E_b/N_0 = (P/N_0)/R_b$, and each mode has its own bit rate.
solution: |
  The table wants energy per bit, and what we have is a power, $P/N_0 = {{pn}} - {{fade}} = {{now}}\,\text{dB-Hz}$. From [the capacity lesson](lesson:channel-capacity) $E_b/N_0 = (P/N_0)/R_b$, so we need the bit rate of each mode first.

  The symbol rate is $R_s = B/(1+\alpha) = {{B}}/1.2 = {{Rs}}\,\text{Msym/s}$ in all of them. The user bits per symbol are the bits per symbol times the code rate, which comes to 1, 2, 3 and 4. Then in decibels $E_b/N_0 = {{now}} - 10\log_{10}R_b$, with $R_b$ in bit/s:

  | Mode | User rate, Mbit/s | $E_b/N_0$ it gets | Needed, with 2 dB to spare |
  |:--|:--:|:--:|:--:|
  | QPSK | ${{r1}}$ | ${{e1:.1f}}\,\text{dB}$ | $3.0\,\text{dB}$ |
  | 8-PSK | ${{r2}}$ | ${{e2:.1f}}\,\text{dB}$ | $5.6\,\text{dB}$ |
  | 16-APSK | ${{r3}}$ | ${{e3:.1f}}\,\text{dB}$ | $7.4\,\text{dB}$ |
  | 32-APSK | ${{r4}}$ | ${{e4:.1f}}\,\text{dB}$ | $9.6\,\text{dB}$ |

  Going down the table each bit gets less and needs more. The last mode that still gets what it needs gives ${{ans}}\,\text{Mbit/s}$ (0 if even QPSK falls short), and that's where an adaptive link would settle until the storm has passed.
```

:::recap
- A symbol is a complex number $I + jQ$, whose magnitude is the carrier's amplitude and whose angle is its phase. $I$ and $Q$ ride on a cosine and a sine, which are orthogonal, so they share one band without interfering.
- A constellation diagram shows the allowed symbols: BPSK has 2 points, QPSK 4, and $M$-QAM $M$. Each symbol carries $\log_2 M$ bits.
- The bandwidth follows the symbol rate, $B\approx R_s(1+\alpha)$, and the bit rate is $R_s\log_2 M$, so higher-order modulation gains spectral efficiency.
- Noise spreads each point into a cloud. BPSK and QPSK have $\text{BER} = Q(\sqrt{2E_b/N_0})$; each additional two bits per symbol costs roughly 4 to 5 dB, and uncoded schemes sit about 7.5 to 9.6 dB above the Shannon limit.
- Power-limited links use BPSK or QPSK with strong codes, bandwidth-limited links use high-order QAM, and adaptive coding and modulation moves between them as the SNR changes.
:::
