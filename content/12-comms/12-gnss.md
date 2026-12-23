---
id: gnss
title: How GPS Works
summary: How a receiver finds its position and time from four satellites, with clocks good enough that relativity becomes a line in the error budget.
minutes: 100
prereqs:
  - channel-capacity
  - orbit-zoo
exercises:
  - channel-capacity
  - probability-noise
objectives:
  - Explain pseudoranges, and why it takes four satellites to find a position
  - Work out how weak a signal a spread-spectrum code can recover from below the noise
  - Set up one round of the linearized solution for position and clock bias, and solve it
  - Turn ranging errors and the geometry of the satellites into a position error, and say what would reduce it
  - Work out how an orbiting clock has to be set before launch
practice:
  - finish-the-fix
  - bad-clock
  - inside-the-building
  - second-beacon
  - second-frequency
  - atomic-clock-for-the-rocket
  - clock-for-a-low-orbit
terms:
  - gnss
  - pseudorange
  - trilateration
  - receiver-clock-bias
  - dilution-of-precision
  - pseudorandom-noise-code
  - atomic-clock
  - code-division-multiple-access
  - relativistic-clock-correction
notes: "1 ns = 30 cm. Relativity -7 us/day special + 45 us/day general = +38 us/day, about 11 km/day if ignored. C/A processing gain about 43 dB. Iterative least squares (callback to optimization / linearization). The follow-up lab (lab-gps-solver) solves a fix numerically. Widget gnss-clock-bias: 2-D, three beacons, clock-bias slider."
---

A phone can tell you where it is to within a few meters, anywhere on Earth, and it does it without transmitting anything. It only listens. Around the Earth there are about 30 satellites, 20,200 km up, and each of them repeats the same message over and over: *here is where I am, and the time is now exactly this.*

That message is the whole basis of a [[gnss]], a global navigation satellite system, of which GPS is the best known. The spreading codes, the least squares, even the correction from relativity, are all there to turn the question "when did that signal arrive?" into the answer "here", to within the length of a car. Position is built out of clocks, and the clocks are read in nanoseconds, because in one nanosecond light travels 30 cm.

That raises a puzzle straight away. The satellites carry atomic clocks, but the clock in a phone is a quartz crystal costing a few cents. How can a clock like that time anything to a nanosecond?

## Ranging with a clock that is wrong

Start with one satellite. It broadcasts where it is (strictly, a few orbit parameters from which the receiver works out where it is) and the time it sent the signal, $t_\text{tx}$, by its onboard [[atomic-clock]]. The receiver notes the arrival time $t_\text{rx}$ on its own clock, and multiplying the time in flight by $c$ turns it into a distance:

$$\rho_i = c\,(t_\text{rx} - t_{\text{tx},i}).$$

If the receiver's clock were perfect, $\rho_i$ would be the true distance $r_i = |\mathbf{s}_i - \mathbf{x}|$ from the satellite at $\mathbf{s}_i$ to the receiver at $\mathbf{x}$, and finding $\mathbf{x}$ would be a bit of geometry called [[trilateration]]. One distance puts the receiver somewhere on a sphere of radius $r_1$ around satellite 1. A second puts it on a sphere around satellite 2 as well, and two spheres meet in a circle. A third sphere cuts that circle in at most two points, and one of those is out in space, so we'd throw it away. With three satellites we'd be finished.

The trouble is the receiver's clock. The satellites carry cesium and rubidium standards; a phone has a quartz crystal good to perhaps one part per million. That sounds good until you work out what it means. The clock can wander by a microsecond for every second it runs unchecked, and in a microsecond light goes 300 m. So the receiver's clock is off by some unknown amount $b$, the [[receiver-clock-bias]], and since every arrival time is read on the same wrong clock, every measured range carries the same extra length $c\,b$:

$$\rho_i = |\mathbf{s}_i - \mathbf{x}| + c\,b.$$

These are [[pseudorange|*pseudo*ranges]]. Now there are four unknowns, $x$, $y$, $z$ and $b$, and each satellite supplies one equation, so we need four satellites.

That answers the puzzle. The receiver doesn't need a good clock, because it never trusts the one it has. It treats the clock error as a fourth unknown, a coordinate in time, and solves for it along with the three in space, so it comes away knowing the time as well as its position.

The drawing shows how the extra measurement catches the clock. It's in a plane, where the unknowns are two coordinates and the bias, so three beacons are needed. With a perfect clock the range circles all pass through the receiver. With the clock off, every circle is too big by the same $c\,b$, and the three leave a small triangle around the true position. Only one common amount of shrinking brings them back through a single point, and that amount is the bias. Two circles, on the other hand, would still cross somewhere with the clock wrong, so a clock error only shows itself when there's one measurement more than there are coordinates.

::figure[Trilateration in a plane. With a perfect clock the three range circles meet at the receiver; with the clock off by $b$ every range is too long by the same $cb$, and the circles meet only after all are shrunk by that amount.]{src="figures/gnss-clock-circles.svg" alt="Three beacons in a plane and a receiver. On the left, with a perfect clock, the three measured ranges are circles that all pass through the receiver. On the right, the receiver clock is off, so every measured range is too long by the same amount c b: the three circles no longer share a point and enclose a small triangle around the receiver. Shrinking all three by the same amount until they meet gives both the position and the clock bias."}

:::think
Every measured range is too long by exactly the same $c\,b$, so if you subtract one pseudorange from another, $b$ drops out. Why can't we use that to get a position from three satellites and forget the clock?

---

Subtracting does get rid of $b$, but it costs an equation too. Three pseudoranges give only two independent differences, and there are still three unknowns in position, $x$, $y$ and $z$. We've traded one unknown for one equation and are no better off. With four satellites we'd have three differences for the three unknowns, and the count balances. However you do the bookkeeping, four unknowns need four satellites.
:::

Here is the same plane to play with, along with a second, bunched arrangement of the beacons that we'll come back to under geometry.

::widget{name="gnss-clock-bias"}

```problem
id: ns-to-metres
level: 1
quick: true
params:
  dt: {range: [5, 200], step: 5}
derived:
  d: dt * 1e-9 * 299792458
prompts:
  - |
    A receiver's clock is off by ${{dt}}\,\text{ns}$. By how many meters is each pseudorange wrong?
  - |
    A satellite's clock is off by ${{dt}}\,\text{ns}$, and nobody corrects it. How large a range error, in meters, does that cause?
answer: d
unit: m
hint: The range error is $c$ times the time error.
solution: |
  A time error turns into a range error at the speed of light, so multiply, with the nanoseconds written in seconds:

  $$\Delta r = c\,\Delta t = 2.998\times10^{8} \times {{dt}}\times10^{-9} = {{d:3}}\,\text{m}$$

  A figure worth remembering is that 1 ns is about 30 cm.
```

```problem
id: need-four-satellites
type: self
level: 2
prompt: |
  A receiver on a ship at sea level knows its altitude, and it has a good quartz clock but not an atomic one. How many satellites does it need? And what changes if instead its clock is perfect and its altitude unknown? Explain by counting unknowns.
rubric:
  - The unknowns are x, y, z and the clock bias b, so four satellites are needed in general
  - Known altitude removes one unknown (z, or a surface constraint), leaving three unknowns and three satellites
  - A perfect clock removes b, which also leaves three unknowns and three satellites
  - (Bonus) Extra satellites over-determine the solution and are used in a least-squares fit
solution: |
  Count the unknowns. In general there are four, $x$, $y$, $z$ and the clock bias $b$, and each pseudorange gives one equation, so four satellites are needed.

  The ship knows its altitude, which removes one unknown, so three satellites are enough. That's why altitude aiding is used at sea, and in aircraft when the receiver is checking the integrity of its own fix. A perfect clock would remove $b$ instead, with the same result: three unknowns, three satellites. Extra satellites add equations without adding unknowns, so with five or more the system is over-determined, and a least-squares solution uses the spare equations to average down the noise.
```

```problem
id: bad-clock
level: 2
cases:
  - {i1: 1, i2: 0, i3: 0, i4: 0, i5: 0, who: G05}
  - {i1: 0, i2: 1, i3: 0, i4: 0, i5: 0, who: G12}
  - {i1: 0, i2: 0, i3: 1, i4: 0, i5: 0, who: G17}
  - {i1: 0, i2: 0, i3: 0, i4: 1, i5: 0, who: G24}
  - {i1: 0, i2: 0, i3: 0, i4: 0, i5: 1, who: G29}
params:
  common: {range: [12000, 60000], step: 7}
  off: {range: [45, 180], step: 1}
  sg: {choice: [-1, 1]}
  n1: {choice: [-1, -0.5, 0, 0.5, 1]}
  n2: {choice: [-1, -0.5, 0, 0.5, 1]}
  n3: {choice: [-1, -0.5, 0, 0.5, 1]}
  n4: {choice: [-1, -0.5, 0, 0.5, 1]}
  n5: {choice: [-1, -0.5, 0, 0.5, 1]}
derived:
  d1: common + n1 + i1 * sg * off
  d2: common + n2 + i2 * sg * off
  d3: common + n3 + i3 * sg * off
  d4: common + n4 + i4 * sg * off
  d5: common + n5 + i5 * sg * off
  bad: i1 * d1 + i2 * d2 + i3 * d3 + i4 * d4 + i5 * d5
  mean: (d1 + d2 + d3 + d4 + d5 - bad) / 4
  diff: bad - mean
  us: mean / 299.792458
  ns: -diff / 0.299792458
  absns: abs(ns)
prompt: |
  A ground station keeps watch on the GPS satellites. Its antenna has been surveyed to a few centimeters, so for each satellite it can take the measured pseudorange, already corrected for the delay in the air and for the clock error the satellite itself reports, and subtract the true distance. The station's receiver runs on an ordinary quartz crystal. This morning the differences are:

  | Satellite | Pseudorange less true distance |
  |:--:|:--:|
  | G05 | ${{d1:.1f}}\,\text{m}$ |
  | G12 | ${{d2:.1f}}\,\text{m}$ |
  | G17 | ${{d3:.1f}}\,\text{m}$ |
  | G24 | ${{d4:.1f}}\,\text{m}$ |
  | G29 | ${{d5:.1f}}\,\text{m}$ |

  One of the satellites isn't keeping time with the others. By how many nanoseconds is its clock ahead of theirs? Make the answer negative if it's behind.
answer: ns
unit: ns
abs: 8
hints:
  - Tens of kilometers is a lot of error. Which clock would put the same amount into every line?
  - A satellite stamps the sending time by its own clock. If that clock is ahead, is the time in flight that the receiver works out too long or too short?
solution: |
  Every line is off by about the same ${{mean:.1f}}\,\text{m}$. An error shared by all the satellites belongs to the station's own clock, which must be ahead by about ${{us:3}}\,\mu\text{s}$. That's what a quartz crystal does, and it's harmless, because a receiver solves for it.

  {{who}} is the one that stands out. Next to the average of the other four, its pseudorange is off by

  $${{bad:.1f}} - {{mean:.1f}} \approx {{diff:.1f}}\,\text{m}$$

  and light goes 0.2998 m in a nanosecond, so that's a timing error of about ${{absns:3}}\,\text{ns}$.

  The sign needs a moment. The receiver works out the flight time as $t_\text{rx} - t_\text{tx}$. A satellite whose clock is ahead writes a sending time that's too late, and the flight comes out too short. So a clock that's ahead makes the pseudorange short, and the sign turns over: {{who}}'s clock is ahead by ${{ns:3}}\,\text{ns}$ (a negative number means it's behind).

  A receiver can't solve this one away, because it isn't shared. That's why stations like this exist. They measure each satellite's clock, and a fresh correction goes up for the satellite to broadcast.
```

```problem
id: atomic-clock-for-the-rocket
type: self
level: 2
prompt: |
  You're choosing a GPS receiver for the test rocket. A colleague writes: "We need the position to a meter. A phone can get away with a quartz crystal, but we can't. Let's spend a few thousand dollars on a small atomic clock that's good to 3 parts in $10^{11}$. Then our ranges will be real ranges."

  Write the reply you'd send. Say what the receiver already does about its own clock, work out how long the new clock would stay good enough to matter, and say where you'd rather spend the money.
rubric:
  - The clock error is the same in every pseudorange, and the receiver solves for it with a fourth satellite, so a quartz clock doesn't spoil the ranges
  - One meter is 3.3 ns, and a clock good to 3 parts in $10^{11}$ drifts that far in about 110 s, after somebody has set it to a few nanoseconds
  - What the clock would buy is one unknown fewer (a fix from three satellites, or better geometry) for those minutes
  - Names a better use for the money, aimed at the errors that aren't shared, such as a second frequency or corrections from a station nearby
solution: |
  "The crystal isn't what limits us. Whatever error it has goes into every pseudorange by the same amount, and the receiver solves for that amount each time, along with the position. That's what the fourth satellite is for.

  "To use the ranges as they come, we'd have to know the time to a meter's worth of light, which is $1/(3\times10^8)\,\text{s} \approx 3.3\,\text{ns}$. A clock that's good to 3 parts in $10^{11}$ drifts by that much in $3.3\times10^{-9}/(3\times10^{-11}) = 110\,\text{s}$, and somebody would have to set it to within a few nanoseconds just before liftoff. If all that went well, then for two minutes we'd have three unknowns and not four. We could get a fix from three satellites, and with four the height would be steadier. That's worth something if we expect to lose satellites, and very little under an open sky.

  "The errors that keep us from one meter are the ones that differ from satellite to satellite, and the biggest is the ionosphere, at about 4 m. A second frequency takes most of that out. So would a second receiver standing at a surveyed point beside the pad, which could tell us the error of each satellite as it happens. I'd buy one of those."
```

## Hearing a signal below the noise

The signal is very weak. A GPS satellite is a modest transmitter some 20,000 km away, and by the time its signal reaches a small antenna on the ground the power is about $-158\,\text{dBW}$, roughly $10^{-16}\,\text{W}$. That's the level specified for the civil signal (L1 C/A, at 1,575.42 MHz); in practice it varies by a few dB.

Compare it with the noise. From [the noise and capacity lesson](lesson:channel-capacity), the [[thermal-noise]] power in a bandwidth $B$ at temperature $T$ is $N = kTB$. The signal occupies about 2 MHz (we'll see why shortly), so at 290 K, adding $10\log_{10}$ of $k$, $T$ and $B$ gives $N = -228.6 + 24.6 + 63.0 = -141\,\text{dBW}$. The signal is 17 dB *below* the noise at the antenna, about a fiftieth of its power. On a spectrum analyzer you wouldn't see it at all.

It can be received because it was made wide on purpose. Each satellite has only 50 bits per second of data to send, and it multiplies that slow data by a fast sequence of $+1$s and $-1$s that looks random but is completely known, a [[pseudorandom-noise-code]]: 1,023 *chips* (elements of the code), repeating every millisecond, so 1.023 million chips a second. Chopping the signal that fast is what spreads it over 2 MHz.

The receiver makes its own copy of the code, slides it along the incoming signal until the two line up, multiplies them chip by chip and adds up the products. Lined up, the copy matches the satellite's code chip for chip, so multiplying strips the code off and leaves the data bit, with the same sign every time, and over $N$ chips (a count here, not the noise power) the sum grows as $N$. The noise knows nothing about the code. Its products are positive and negative at random, and their sum grows only as $\sqrt N$.

We can add up all the chips in one data bit, since the data doesn't change sign within a bit. The next bit may have the opposite sign, so there we have to stop.

:::think
The chips come at a rate $R_\text{chip}$ and the data bits at a rate $R_\text{data}$. By what factor does adding up one bit's worth of chips improve the ratio of signal power to noise power?

```formula
lhs: G_p
answer: Rc / Rd
vars: [Rc, Rd]
symbols: {Rc: 'R_\text{chip}', Rd: 'R_\text{data}'}
catch:
  - answer: sqrt(Rc / Rd)
    say: That's how much the ratio of the amplitudes improves. The question is about powers.
  - answer: (Rc / Rd)^2
    say: The signal's power does grow by that much. What has the noise's power done in the meantime?
  - answer: Rd / Rc
    say: That's less than one, so the signal would get harder to hear. How many chips are there in a bit?
```

---

One bit holds $N = R_\text{chip}/R_\text{data}$ chips. Over those the signal's amplitude grows as $N$ and the noise's as $\sqrt N$. Power goes as amplitude squared, so the signal's power has grown by $N^2$ and the noise's by $N$, and their ratio has improved by $N^2/N = N$:

$$G_p = N = \frac{R_\text{chip}}{R_\text{data}}$$
:::

This factor is called the *processing gain*. For GPS it's

$$G_p = \frac{1.023\times10^{6}}{50} = 20{,}460 \approx 43\,\text{dB}.$$

To see how much room that leaves, do it the way a [link budget](lesson:link-budget) would. The [[carrier-to-noise-density]], $C/N_0$, is the received power divided by the noise per hertz, $N_0 = kT$, and in decibels dividing is subtracting. With the specified $-158.5\,\text{dBW}$, and $10\log_{10}(kT) = -228.6 + 24.6 = -204\,\text{dBW/Hz}$ at 290 K,

$$
\begin{aligned}
C/N_0 &= P - 10\log_{10}(kT) \\
&= -158.5 + 204 = 45.5\,\text{dB-Hz}.
\end{aligned}
$$

For the energy in each bit we divide by the bit rate, which in decibels means subtracting $10\log_{10}50 = 17$. That gives $E_b/N_0$, the [[eb-n0|energy per bit over the noise density]], for the 50 bit/s message:

$$E_b/N_0 = 45.5 - 17 = 28.5\,\text{dB},$$

far above the roughly 10 dB that a [[binary-phase-shift-keying|BPSK]] link needs. I've assumed an ideal receiver there. Real ones lose several dB to noise figure, implementation loss and a sky partly blocked by trees or buildings, and typical $C/N_0$ lies nearer 35 to 50 dB-Hz, but there's still comfortable room. The signal is below the noise *before* despreading and well above it *after*, and the room was bought by sending the data very slowly.

The spreading code does two more jobs. It lets every satellite share one frequency. Each satellite has its own code from a family called Gold codes, chosen so that correlating one code against a different one gives a result at least about 24 dB below the peak of a code lined up with itself. The receiver picks out satellite 7 by correlating with code 7, and the other satellites, multiplied by the wrong code, add little more than noise. That's [[code-division-multiple-access]] (CDMA).

And it measures range, which is the point of the whole system. The correlation peaks when the copy lines up with the received code, so finding the peak is finding the arrival time. One chip lasts 0.98 µs, in which light goes about 293 m, so a receiver that locates the peak to about a percent of a chip measures the range to a few meters. The newer signals use ten times the chip rate, with a corresponding gain in precision.

```problem
id: processing-gain-expr
type: expression
level: 1
quick: true
vars: {Rc: [1.0e6, 1.0e7], Rd: [10, 200]}
symbols: {Rc: R_c, Rd: R_d}
lhs: G_p
prompt: |
  Write the processing gain, in dB, of a spread-spectrum signal with chip rate $R_c$ and data rate $R_d$.
answer: 10 * log10(Rc / Rd)
catch:
  - {answer: Rc / Rd, say: "That's the gain as a plain ratio. Put it in decibels."}
  - {answer: 20 * log10(Rc / Rd), say: "The 20 is for a ratio of amplitudes. This is a ratio of powers."}
answerTex: 10\log_{10}\frac{R_c}{R_d}
solution: |
  The processing gain is the factor by which the code widens the signal, the chip rate over the data rate, and in decibels that's

  $$G_p = 10\log_{10}\frac{R_c}{R_d}$$

  For the GPS C/A code it comes to $10\log_{10}(1.023\times10^6/50) = 43.1\,\text{dB}$.
```

```problem
id: gps-ebn0
level: 2
params:
  P: {range: [-161, -155], step: 0.5}
  T: {range: [150, 350], step: 25}
  Rd: 50
derived:
  N0: 10 * log10(kB * T)
  cn0: P - N0
  ebn0: cn0 - 10 * log10(Rd)
prompt: |
  A GPS receiver sees a signal power of ${{P}}\,\text{dBW}$, and its system noise temperature is ${{T}}\,\text{K}$. The navigation message runs at ${{Rd}}\,\text{bit/s}$. What is $E_b/N_0$ for the data, in dB?
answer: ebn0
unit: dB
abs: 0.3
hints:
  - The noise density is $N_0 = kT$. Put it in dBW/Hz first.
  - Then $C/N_0 = P - N_0$ in dB-Hz, and $E_b/N_0 = C/N_0 - 10\log_{10}R_d$.
solution: |
  First the noise density, $N_0 = kT$, in decibels:

  $$N_0 = 10\log_{10}(kT) = 10\log_{10}(1.38\times10^{-23}\times {{T}}) = {{N0:4}}\,\text{dBW/Hz}$$

  Dividing the signal power by it is a subtraction in decibels, and gives the carrier-to-noise density:

  $$C/N_0 = {{P}} - ({{N0:4}}) = {{cn0:3}}\,\text{dB-Hz}$$

  Each bit gets $1/R_d$ seconds' worth of that, so subtract $10\log_{10}R_d$:

  $$E_b/N_0 = {{cn0:3}} - 10\log_{10}({{Rd}}) = {{ebn0:3}}\,\text{dB}$$

  That's well above the roughly 10 dB a BPSK link needs. The margin comes from the very low data rate: GPS gives up speed in exchange for the ability to work below the noise.
```

```problem
id: inside-the-building
level: 2
params:
  P: {range: [-160, -157], step: 0.5}
  T: {range: [250, 400], step: 25}
  Q: {range: [12, 16], step: 1}
  ms: {choice: [100, 200, 400, 1000]}
derived:
  N0: 10 * log10(kB * T)
  cn0: P - N0
  gt: 10 * log10(ms / 1000)
  open: cn0 + gt
  loss: open - Q
  bw: 10 * log10(1.023e6)
  chips: 1023 * ms
  before: cn0 - bw
prompt: |
  An emergency caller's phone has to find itself indoors. Outside, the GPS signal reaches its antenna at ${{P}}\,\text{dBW}$. The receiver's system noise temperature is ${{T}}\,\text{K}$, and its filter lets through a bandwidth equal to the chip rate, $1.023\,\text{MHz}$. The phone network sends the 50 bit/s navigation data ahead, so the receiver knows the sign of every bit and doesn't have to stop at the end of one. It can go on adding up chips for ${{ms}}\,\text{ms}$. After that the drift of its own crystal spoils the sum.

  It trusts a correlation peak only if the signal's power, after the adding up, is at least ${{Q}}\,\text{dB}$ above the noise's. How many decibels can the roof and walls take away before the phone loses the satellites?
answer: loss
unit: dB
abs: 0.4
hints:
  - Take the case with no walls first. How far above the noise is the signal once the chips have been added up?
  - With $N$ chips added, the ratio of the powers improves by $N$. How many chips are there in ${{ms}}\,\text{ms}$?
  - The noise to begin with is $kTB$, as in [the noise and capacity lesson](lesson:channel-capacity).
solution: |
  Find out how strong the signal would be with no walls, and see how much of that can be spared.

  The noise comes from [the capacity lesson](lesson:channel-capacity), $N = kTB$. Per hertz it's $10\log_{10}(1.38\times10^{-23}\times{{T}}) = {{N0:.1f}}\,\text{dBW}$, and the filter's bandwidth adds $10\log_{10}(1.023\times10^6) = 60.1\,\text{dB}$. So before any adding up the signal stands at ${{P}} - ({{N0:.1f}}) - 60.1 \approx {{before:.1f}}\,\text{dB}$, well below the noise.

  In ${{ms}}\,\text{ms}$ there are ${{chips}}$ chips, and adding them up is worth $10\log_{10}({{chips}})$ decibels. That brings the signal to ${{open:.1f}}\,\text{dB}$ above the noise. The receiver needs ${{Q}}$ of those, so the building may take

  $${{open:.1f}} - {{Q}} \approx {{loss:.1f}}\,\text{dB}$$

  Look at what the chip rate did. It let in 60.1 dB of noise and then gave the same 60.1 dB back in chips per second, so all that's left is the signal's power, the noise per hertz and the time spent listening. The ordinary receiver, which has to stop at 20 ms, would do worse by $10\log_{10}({{ms}}/20)$ decibels.
```

## From pseudoranges to a position

Now we have four or more pseudoranges, and we want $x$, $y$, $z$ and $b$ out of them. The equations are

$$\rho_i = |\mathbf{s}_i - \mathbf{x}| + c\,b$$

and they're awkward because the distance $|\mathbf{s}_i - \mathbf{x}|$ is the square root of a sum of squares. The equations are nonlinear in $\mathbf{x}$, and no tidy formula hands us the answer. So we do what the lessons on [linearization](lesson:nonlinear-linearization) and [optimization](lesson:optimization) taught: guess, pretend the problem is linear near the guess, solve that, and repeat.

Write $b_c = c\,b$ for the clock bias as a length, so that all four unknowns are in meters, and start from a guess $(\mathbf{x}_0, b_{c0})$. It needn't be a good one; the center of the Earth will do. The guess predicts each pseudorange,

$$\hat\rho_i = |\mathbf{s}_i - \mathbf{x}_0| + b_{c0},$$

and we want the small corrections $\Delta\mathbf{x}$ and $\Delta b_c$ that make them match the measurements, to first order.

Try it with one satellite first. We nudge the guess in two ways at once. The position moves by a small step of length $s$, in a direction that makes an angle $\alpha$ with the line to the satellite. And the clock term grows by $\Delta b_c$.

:::think
By how much does the predicted pseudorange change? The step is a few kilometers and the satellite is 20,000 km off, so first order in $s$ will do.

```formula
lhs: \Delta\hat\rho
answer: db - s * cos(alpha)
vars: {db: [1, 5], s: [1, 5], alpha: [0.2, 1.4]}
symbols: {db: \Delta b_c, alpha: \alpha}
catch:
  - answer: db + s * cos(alpha)
    say: Try alpha = 0, a step straight toward the satellite. Does the distance get longer?
  - answer: db - s * sin(alpha)
    say: This gives nothing at all for a step straight at the satellite. Which part of the step changes the distance?
  - answer: db - s
    say: That's right for a step straight at the satellite. What does a step sideways do?
```

---

The clock is easy: $b_c$ is added to every pseudorange, so it enters with a coefficient of 1. For the position, split the step into a part along the line to the satellite, $s\cos\alpha$, and a part sideways, $s\sin\alpha$. To first order the sideways part doesn't change the distance and the part along the line changes it one for one, and a step *toward* the satellite makes the range shorter, which gives a minus sign:

$$\Delta\hat\rho = -s\cos\alpha + \Delta b_c$$
:::

Now let $\mathbf{e}_i$ be the unit vector from the receiver toward satellite $i$, and call the step $\Delta\mathbf{x}$. Then $s\cos\alpha$ is the dot product $\mathbf{e}_i\cdot\Delta\mathbf{x}$. We want the change to make up the difference between what was measured and what was predicted, so

$$\rho_i - \hat\rho_i \approx -\mathbf{e}_i\cdot\Delta\mathbf{x} + \Delta b_c, \qquad \mathbf{e}_i = \frac{\mathbf{s}_i - \mathbf{x}_0}{|\mathbf{s}_i - \mathbf{x}_0|}.$$

(In calculus terms, $-\mathbf{e}_i$ is the gradient of $|\mathbf{s}_i - \mathbf{x}|$, and this is its [[linearization]] about $\mathbf{x}_0$.) Stacking one such row per satellite gives a linear system:

$$\underbrace{\begin{bmatrix} -\mathbf{e}_1^\top & 1 \\ \vdots & \vdots \\ -\mathbf{e}_n^\top & 1 \end{bmatrix}}_{G}\begin{bmatrix}\Delta\mathbf{x}\\ \Delta b_c\end{bmatrix} = \begin{bmatrix}\rho_1-\hat\rho_1\\ \vdots \\ \rho_n - \hat\rho_n\end{bmatrix}.$$

Each row of $G$ is minus the unit vector toward a satellite, then a 1 for the clock. With $n = 4$ the system is square and we just solve it. With more satellites the equations, each with a little noise in it, won't all agree, so we take the [[least-squares]] solution, the one with the smallest sum of squared misfits, from the normal equations of [the probability lesson](lesson:probability-noise):

$$\boldsymbol\delta = (G^\top G)^{-1}G^\top\,\Delta\boldsymbol\rho.$$

Add $\boldsymbol\delta$ to the guess, recompute the predictions and $G$, and go around again. Because the satellites are so far away, the problem is only mildly nonlinear, and 3 to 5 rounds from a rough start bring the corrections down to millimeters. [The lab after this lesson](lesson:lab-gps-solver) does exactly this calculation numerically.

```problem
id: finish-the-fix
level: 1
params:
  el: {range: [25, 50], step: 5}
  rn: {range: [-500, 500], step: 10}
  rs: {range: [-500, 500], step: 10}
  re: {range: [-500, 500], step: 10}
derived:
  C: cosd(el)
  db: (rn + rs) / 2
  dn: (rs - rn) / (2 * C)
  de: (db - re) / C
  dist: hypot(dn, de)
  noclock: hypot(rn / C, re / C)
require: [abs(db) > 40, abs(dn) > 40, abs(de) > 40, dist < 900]
prompt: |
  This one is half done, and you finish it.

  A survey ship knows its height, so its receiver has three unknowns left: how far east and north the ship is from where the receiver guessed, $\Delta E$ and $\Delta N$, and the clock correction $\Delta b_c$. It hears three satellites, all ${{el}}°$ above the horizon, one due north, one due south and one due east. The measured pseudoranges, less the ones predicted from the guess, are

  | North | South | East |
  |:--:|:--:|:--:|
  | ${{rn}}\,\text{m}$ | ${{rs}}\,\text{m}$ | ${{re}}\,\text{m}$ |

  **First,** write one row for each satellite. The ship can only move level, so only the fraction $\cos {{el}}° = {{C:4}}$ of a step toward a satellite lies along the line of sight:

  $$ {{rn}} = -{{C:4}}\,\Delta N + \Delta b_c, \quad {{rs}} = {{C:4}}\,\Delta N + \Delta b_c, \quad {{re}} = -{{C:4}}\,\Delta E + \Delta b_c $$

  **Second,** add the first two rows. The step north drops out, and the clock is left:

  $$ \Delta b_c = \frac{ {{rn}} + ({{rs}}) }{2} = {{db}}\,\text{m} $$

  **Third,** find the other two. How far is the ship from where the receiver guessed, in meters?
answer: dist
unit: m
hints:
  - Put $\Delta b_c$ back into the row for the northern satellite and into the one for the eastern satellite.
  - The two steps are at right angles.
solution: |
  With the clock known, the northern and the eastern rows have one unknown each:

  $$ \Delta N = \frac{ {{db}} - ({{rn}}) }{ {{C:4}} } \approx {{dn:.1f}}\,\text{m}, \qquad \Delta E = \frac{ {{db}} - ({{re}}) }{ {{C:4}} } \approx {{de:.1f}}\,\text{m} $$

  They're at right angles, so the ship is $\sqrt{\Delta N^2 + \Delta E^2} \approx {{dist:3}}\,\text{m}$ from the guess.

  Look at what the clock did. Its ${{db}}\,\text{m}$ was sitting in all three numbers, and a receiver that took them for plain distances would have put the ship somewhere else. The real receiver now moves its guess, works out the directions again and goes around once more.
```

## How geometry spreads the error

The matrix $G$ also tells us how good the answer is. Suppose each pseudorange has an independent random error $\varepsilon_i$ with standard deviation $\sigma$. The solution is $\boldsymbol\delta = W\Delta\boldsymbol\rho$ with $W = (G^\top G)^{-1}G^\top$, so its error is $W\boldsymbol\varepsilon$, and its [[covariance-matrix]] is the average of $W\boldsymbol\varepsilon\boldsymbol\varepsilon^\top W^\top$. The errors are independent and alike, so the average of $\boldsymbol\varepsilon\boldsymbol\varepsilon^\top$ is $\sigma^2$ times the identity, and the covariance is $\sigma^2WW^\top$. Since $G^\top G$ is symmetric, so is its inverse, and $W^\top = G\,(G^\top G)^{-1}$:

$$
\begin{aligned}
WW^\top &= (G^\top G)^{-1}\,G^\top G\,(G^\top G)^{-1} \\
&= (G^\top G)^{-1},
\end{aligned}
$$

with the $G^\top G$ in the middle canceling one of its inverses. So the covariance of the fix is $\sigma^2(G^\top G)^{-1}$.

That splits neatly in two. $\sigma^2$ is all about the ranging (the clocks, the atmosphere, the receiver), and $(G^\top G)^{-1}$ is about nothing but the directions to the satellites. Its first three diagonal entries are the variances of $x$, $y$ and $z$ in units of $\sigma^2$, and the fourth is the clock's. The square root of the sum of the first three is the factor by which the geometry magnifies the ranging error into a 3-D position error. That's the [[dilution-of-precision]] (DOP), here the PDOP. Writing $Q$ for $(G^\top G)^{-1}$,

$$
\begin{aligned}
\text{PDOP} &= \sqrt{Q_{11} + Q_{22} + Q_{33}} \\
\sigma_\text{pos} &\approx \text{PDOP}\times\sigma.
\end{aligned}
$$

:::think
Take the simplest case: a plane, a perfect clock, and two satellites whose lines of sight $\mathbf{e}_1, \mathbf{e}_2$ make an angle $\varphi$. What happens to the position error as $\varphi \to 0$? Guess first.

Then compute the factor. With no clock and two coordinates, $G$ has just the rows $-\mathbf{e}_1^\top$ and $-\mathbf{e}_2^\top$, and what we want is the horizontal DOP, $\text{HDOP} = \sqrt{Q_{11} + Q_{22}}$. (You needn't write out the inverse. For a $2\times2$ matrix the diagonal of $M^{-1}$ adds up to $\operatorname{tr}M/\det M$.)

```formula
lhs: \text{HDOP}
answer: sqrt(2) / sin(phi)
vars: {phi: [0.2, 1.4]}
symbols: {phi: \varphi}
catch:
  - answer: 2 / sin(phi)^2
    say: That's the sum of the two variances. The DOP is its square root.
  - answer: 1 / sin(phi)
    say: Check the trace. It adds up the squares of all four entries of G, and G has two rows of length one.
  - answer: sqrt(2) / sin(phi)^2
    say: The determinant of a product is the product of the determinants, so sin² sits under the square root.
```

---

You'd expect it to blow up. As $\varphi$ shrinks the two range circles cross at an ever shallower angle, and the crossing point becomes poorly fixed across the lines of sight, sideways to the direction in which both satellites lie.

Now compute it. The minus signs in $G$ can go, since flipping a whole row doesn't change $G^\top G$. The determinant of two unit vectors at an angle $\varphi$ is their 2-D cross product, $\det G = \sin\varphi$. A symmetric $2\times2$ matrix $M$ with entries $a, b, b, d$ has the inverse $\begin{bmatrix} d & -b \\ -b & a\end{bmatrix}/\det M$, so the trace of the inverse is $(a + d)/\det M = \operatorname{tr}M/\det M$. For $M = G^\top G$ the trace is the sum of the squares of all the entries of $G$, which is 2 for two unit rows, and the determinant is $(\det G)^2 = \sin^2\varphi$. So the two position variances add up to $2/\sin^2\varphi$, and

$$\text{HDOP} = \frac{\sqrt2}{\sin\varphi}.$$

At $\varphi = 90°$ it's $\sqrt2 = 1.41$; at $30°$ it's 2.8; at $10°$ it's 8.1, so the same ranging noise comes out as a position error eight times larger. The real three-dimensional problem with a clock behaves the same way, and the lab lets you move satellites and watch it happen.
:::

The drawing gets the same answer without the matrix. Each range pins the receiver to a band about $\pm\sigma$ wide lying across its line of sight, and the position is wherever the bands cross: a small square when the lines of sight are at right angles, a long, thin diamond when they're close together. To see how long, measure the position along the bisector of the two lines of sight and across it. Each $\mathbf{e}_i$ makes an angle $\varphi/2$ with the bisector, so the sum of the two ranges measures the along component times $2\cos(\varphi/2)$, and their difference measures the across component times $2\sin(\varphi/2)$. A sum or difference of two independent errors of $\sigma$ has a spread of $\sqrt2\,\sigma$, so the across component spreads by $\sigma/(\sqrt2\sin(\varphi/2))$, which grows as $1/\sin(\varphi/2)$ as the angle closes, and the along component by $\sigma/(\sqrt2\cos(\varphi/2))$. Add the variances, using $\sin\varphi = 2\sin(\varphi/2)\cos(\varphi/2)$:

$$
\begin{aligned}
&\frac{\sigma^2}{2\sin^2(\varphi/2)} + \frac{\sigma^2}{2\cos^2(\varphi/2)} \\
&\quad = \frac{\sigma^2}{2\sin^2(\varphi/2)\cos^2(\varphi/2)} = \frac{2\sigma^2}{\sin^2\varphi}
\end{aligned}
$$

That's exactly $\text{HDOP}^2\,\sigma^2$. Nothing about the ranging has changed, only the angle at which the bands meet.

::figure[Each range pins the receiver to a band across its line of sight. Widely spread satellites give a small square of uncertainty; satellites close together give a long diamond, much larger when the angle $\varphi$ between them is small.]{src="figures/gnss-dop-geometry.svg" alt="Why geometry matters. Each range measurement fixes the receiver to a band a few meters wide across its line of sight. On the left, with lines of sight 90 degrees apart, the two bands cross in a small square. On the right, with lines of sight only 20 degrees apart, the same bands cross in a long, thin diamond: the same ranging noise gives a position error about three times larger, along the direction across the lines of sight."}

That's why the GPS constellation is laid out so that most places on Earth see four satellites well spread in azimuth, with at least one high in the sky. Satellites bunched on one side of the sky give a large DOP, and the fix you get from them is perfectly valid, just imprecise. You can see it in the figure with the three beacons. Set its slider 2 units short of the bias, and with the beacons spread out the best fit is only 0.17 units from the true position; switch to the clustered beacons and it's 2.1 units away.

```problem
id: hdop-toy
level: 2
params:
  phi: {range: [15, 90], step: 5}
  sg: {range: [2, 6], step: 0.5}
derived:
  hdop: sqrt(2) / sind(phi)
  err: hdop * sg
prompt: |
  In a 2-D fix with a known clock, two satellites have lines of sight ${{phi}}°$ apart, and each pseudorange has an independent error of ${{sg}}\,\text{m}$ (1σ). Using $\text{HDOP} = \sqrt2/\sin\varphi$, what is the horizontal position error in meters?
answer: err
unit: m
hints:
  - The position error is the DOP times the range error.
solution: |
  First the geometry factor for lines of sight ${{phi}}°$ apart:

  $$\text{HDOP} = \frac{\sqrt2}{\sin {{phi}}°} \approx {{hdop}}$$

  The position error is the range error magnified by that factor:

  $$\sigma_\text{pos} = \text{HDOP}\times\sigma = {{hdop}}\times{{sg}} \approx {{err:3}}\,\text{m}$$

  As $\varphi$ gets small the error grows without limit, even though the ranging itself is no worse.
```

```problem
id: second-beacon
level: 3
params:
  L: {range: [200, 500], step: 25}
  sg: {range: [0.5, 1.2], step: 0.1}
  E: {range: [1.2, 2.5], step: 0.1}
  cable: {range: [100, 800], step: 25}
derived:
  sn: sqrt(2) * sg / E
  phi: asind(sn)
  x: L * tand(phi)
  spare: cable - x
require: [sn > 0.45, sn < 0.88, abs(spare) > 25, abs(spare) < 400]
prompt: |
  A test rocket finds its position over the landing pad from two radio beacons on the ground. Its clock is set to theirs just before the flight and holds well enough to be taken as perfect, and its height comes from a radar, so only the horizontal position is wanted. Near the ground, each beacon's range has an independent error of ${{sg}}\,\text{m}$ (1σ).

  The first beacon stands ${{L}}\,\text{m}$ due north of the pad, beside a road that runs east and west. The second has to stand on the same road, and a cable laid along the road will join the two. There are ${{cable}}\,\text{m}$ of cable. The horizontal error at the pad, east and north together, must be no more than ${{E}}\,\text{m}$ (1σ).

  Put the second beacon as near to the first as the requirement allows. How many meters of cable are left over? Make the answer negative if the cable is too short.
answer: spare
unit: m
abs: 6
hints:
  - The ranging error is fixed. What else decides the position error, and how does moving the beacon change it?
  - Find the smallest angle between the two lines of sight that will do, and then draw the pad, the first beacon and the road.
solution: |
  The ranges are what they are, so the only thing we can choose is the angle $\varphi$ at which the two lines of sight meet at the pad. The error is $\sigma\sqrt2/\sin\varphi$, and it mustn't be more than ${{E}}\,\text{m}$:

  $$\sin\varphi \ge \frac{\sqrt2\times{{sg}}}{ {{E}} } = {{sn:4}} \qquad\Longrightarrow\qquad \varphi \ge {{phi:.1f}}°$$

  Now the drawing. The pad, the first beacon and the second make a right triangle, with the right angle at the first beacon. The side to the north is ${{L}}\,\text{m}$, and the angle at the pad is $\varphi$, so the beacons have to be at least

  $$x = L\tan\varphi = {{L}}\times\tan {{phi:.1f}}° \approx {{x:.0f}}\,\text{m}$$

  apart. With ${{cable}}\,\text{m}$ of cable that leaves ${{spare:.0f}}\,\text{m}$. If that's negative, no amount of care in placing it will meet the requirement. You'd buy more cable, or move the first beacon closer to the pad, since the distance needed goes down in proportion to $L$.
```

## Where the meters go

So far $\sigma$ has just been a number. Here is what goes into it: the errors in each pseudorange besides the receiver clock, at their usual sizes for a civil receiver listening on a single frequency.

| Source | Typical 1σ error (m) |
|:--|:--:|
| Ionosphere (after the broadcast correction model) | 4 |
| Satellite clock and orbit (broadcast values) | 1 |
| Multipath (reflections near the antenna) | 1 |
| Troposphere (after a model) | 0.5 |
| Receiver noise | 0.3 |

The ionosphere is by far the biggest. High in the atmosphere sunlight has knocked electrons off their atoms, and the free electrons delay the signal; the broadcast model takes out only part of the delay. What rescues us is that the delay depends on frequency, so a receiver that listens on two frequencies can measure it and remove most of it.

Independent errors don't simply add. They add in quadrature, as the [[root-sum-square]]: square each, add the squares, take the square root. The result is called the *user equivalent range error* (UERE), and it's the $\sigma$ in $\sigma_\text{pos} \approx \text{PDOP}\times\sigma$.

:::example[A position error budget]
Using the table, what is the UERE, and what is the 3-D position error when PDOP = 2?

---

Before working it out, notice that one line is four times the size of any other, so the answer shouldn't be much more than 4 m.

$$
\begin{aligned}
\text{UERE} &= \sqrt{4^2 + 1^2 + 1^2 + 0.5^2 + 0.3^2} \\
&= \sqrt{18.3} = 4.3\,\text{m}
\end{aligned}
$$

The four smaller lines together added only 0.3 m. Now multiply by the geometry:

$$\sigma_\text{pos} \approx \text{PDOP}\times\text{UERE} = 2\times4.3 = 8.6\,\text{m}$$

Of the 18.3 under the square root, 16 is the ionosphere, so it accounts for 87% of the variance. A dual-frequency receiver that cuts it to 0.5 m brings the UERE down to about 1.6 m and the position error to about 3 m. These numbers change with the receiver, the sky and the day, so read them as a scale and not as a specification.
:::

```problem
id: uere-budget
level: 2
params:
  iono: {range: [2, 8], step: 0.5}
  clk: {range: [0.5, 2.5], step: 0.5}
  mp: {range: [0.5, 3], step: 0.5}
  trop: {range: [0.3, 1], step: 0.1}
  pdop: {range: [1.5, 3.5], step: 0.5}
derived:
  uere: sqrt(iono^2 + clk^2 + mp^2 + trop^2 + 0.3^2)
  err: pdop * uere
prompt: |
  A receiver has independent 1σ range errors of ${{iono}}\,\text{m}$ (ionosphere), ${{clk}}\,\text{m}$ (satellite clock and orbit), ${{mp}}\,\text{m}$ (multipath), ${{trop}}\,\text{m}$ (troposphere) and $0.3\,\text{m}$ (receiver noise). The geometry has PDOP $= {{pdop}}$. What is the 3-D position error in meters?
answer: err
unit: m
hints:
  - Independent errors add as the root sum of squares.
solution: |
  The errors are independent, so they combine as the root sum of squares:

  $$\text{UERE} = \sqrt{ {{iono}}^2 + {{clk}}^2 + {{mp}}^2 + {{trop}}^2 + 0.3^2 } \approx {{uere}}\,\text{m}$$

  The geometry then multiplies that by the PDOP:

  $$\sigma_\text{pos} = {{pdop}}\times{{uere}} \approx {{err:3}}\,\text{m}$$
```

```problem
id: second-frequency
level: 3
params:
  D: {range: [3, 12], step: 0.2}
  sn: {range: [0.4, 1.6], step: 0.1}
  si: {range: [1, 5], step: 0.5}
derived:
  g: (1575.42 / 1176.45)^2
  a: g / (g - 1)
  b: 1 / (g - 1)
  extra: D * b
  k: sqrt(a^2 + b^2)
  two: k * sn
  one: sqrt(sn^2 + si^2)
  gain: one - two
require: abs(gain) > 0.25
prompt: |
  The free electrons in the ionosphere hold a radio signal back, and they hold a low frequency back more than a high one. The extra length they put into a pseudorange is $\kappa/f^2$, where $f$ is the frequency and $\kappa$ depends on how many electrons there are along the way, which nobody knows. The newer GPS satellites send on two civil frequencies, $f_1 = 1{,}575.42\,\text{MHz}$ and $f_2 = 1{,}176.45\,\text{MHz}$, so one receiver can measure two pseudoranges, $\rho_1$ and $\rho_2$, to the same satellite at the same moment.
steps:
  - ask: |
      Find the pseudorange $\rho$ you'd have measured if there were no electrons.
    lhs: \rho
    answer: (f1^2 * r1 - f2^2 * r2) / (f1^2 - f2^2)
    vars: {r1: [20, 25], r2: [26, 30], f1: [1.5, 1.7], f2: [1.1, 1.3]}
    symbols: {r1: \rho_1, r2: \rho_2, f1: f_1, f2: f_2}
    catch:
      - {answer: (r1 + r2) / 2, say: "That lies between the two. Both measured ranges are too long."}
      - {answer: (f1^2 * r1 + f2^2 * r2) / (f1^2 + f2^2), say: "That lies between the two measured ranges, and both of them are too long."}
      - {answer: (f2^2 * r1 - f1^2 * r2) / (f2^2 - f1^2), say: "The weights have changed places. Which of the two ranges was closer to the truth?"}
    hints:
      - Write one equation for each frequency, $\rho_1 = \rho + \kappa/f_1^2$ and the same for $\rho_2$. You have two unknowns.
      - Multiply each equation by its own $f^2$ and subtract.
    solution: |
      There are two unknowns, $\rho$ and $\kappa$, and two equations:

      $$\rho_1 = \rho + \frac{\kappa}{f_1^2}, \qquad \rho_2 = \rho + \frac{\kappa}{f_2^2}$$

      Multiply the first by $f_1^2$ and the second by $f_2^2$, so that $\kappa$ stands alone in both, and subtract. It drops out:

      $$f_1^2\rho_1 - f_2^2\rho_2 = (f_1^2 - f_2^2)\,\rho \qquad\Longrightarrow\qquad \rho = \frac{f_1^2\rho_1 - f_2^2\rho_2}{f_1^2 - f_2^2}$$
  - ask: |
      The receiver finds $\rho_2$ longer than $\rho_1$ by ${{D}}\,\text{m}$. By how many meters is $\rho_1$ too long?
    answer: extra
    unit: m
    hints:
      - Take your formula away from $\rho_1$ and see what's left.
    solution: |
      Subtract the formula from $\rho_1$. The $f_1^2\rho_1$ cancels, and

      $$\rho_1 - \rho = \frac{f_2^2}{f_1^2 - f_2^2}\,(\rho_2 - \rho_1)$$

      The ratio $f_1^2/f_2^2$ is $(1{,}575.42/1{,}176.45)^2 = {{g:5}}$, so the fraction is $1/({{g:5}} - 1) \approx {{b:4}}$, and

      $$\rho_1 - \rho = {{b:4}}\times{{D}} \approx {{extra:3}}\,\text{m}$$
  - ask: |
      It isn't free. Each measured pseudorange also has its own independent error from noise and reflections, ${{sn}}\,\text{m}$ (1σ) on either frequency. A receiver with one frequency has that error once. It takes the ionosphere from the broadcast model, which tonight leaves an independent error of ${{si}}\,\text{m}$ (1σ).

      How much smaller is the ranging error with two frequencies, in meters? Make the answer negative if it's larger.
    answer: gain
    unit: m
    abs: 0.1
    hints:
      - Your formula is a weighted sum of two noisy numbers. What are the two weights?
      - Independent errors add as squares, each multiplied by its weight squared. [Probability and noise](lesson:probability-noise) has the rule.
    solution: |
      The formula multiplies $\rho_1$ by $f_1^2/(f_1^2 - f_2^2) = {{a:4}}$ and $\rho_2$ by $-{{b:4}}$. Independent errors add in variance, each with its weight squared, as in [the probability lesson](lesson:probability-noise), so the noise comes out multiplied:

      $$\sqrt{ {{a:4}}^2 + {{b:4}}^2 }\times{{sn}} = {{k:4}}\times{{sn}} \approx {{two:3}}\,\text{m}$$

      With one frequency it's $\sqrt{ {{sn}}^2 + {{si}}^2 } \approx {{one:3}}\,\text{m}$. The second frequency makes the error smaller by ${{gain:.2f}}\,\text{m}$, and if that's negative it makes things worse.

      It pays when the ionosphere is the big error, and costs something when it isn't, because taking out the electrons makes the noise more than two and a half times as large. Good receivers average the difference $\rho_2 - \rho_1$ over some minutes before they use it. The ionosphere changes slowly and the noise doesn't.
```

## The clock that must be adjusted

Last comes the satellite clock itself. It's a very good clock, but it's in orbit, and a clock in orbit doesn't keep the same rate as one on the ground, for two reasons a physicist will recognize.

Special relativity makes a moving clock run slow by the factor $\sqrt{1 - v^2/c^2}$. For $v \ll c$, the first-order expansion $\sqrt{1-u} \approx 1 - u/2$ makes that $1 - v^2/2c^2$, so the clock loses the fraction $v^2/2c^2$ of every second. A GPS satellite is at $r = 20{,}200 + 6{,}371 = 26{,}571\,\text{km}$, where the [[circular-orbit-speed]] from [the gravitation lesson](lesson:gravitation) is $v = \sqrt{\mu/r} = 3.87\,\text{km/s}$, so its clock loses

$$\frac{v^2}{2c^2} = 8.35\times10^{-11} \quad\Rightarrow\quad 7.2\,\mu\text{s/day},$$

the second figure being the fraction times the 86,400 seconds in a day.

General relativity makes a clock higher in a gravitational potential run fast. In a weak field a clock at potential $\Phi$ ticks at a rate proportional to $1 + \Phi/c^2$, so two clocks differ in rate by the fraction $\Delta\Phi/c^2$. The potential is the [[gravitational-potential-energy]] per kilogram, $\Phi = -\mu/r$, so from the ground to the orbit it rises by $\Delta\Phi = \mu(1/R_E - 1/r)$, which is positive: the satellite sits higher in the well, and its clock gains by

$$
\begin{aligned}
\frac{\mu}{c^2}\left(\frac{1}{R_E} - \frac{1}{r}\right) &= 5.29\times10^{-10} \\
&\Rightarrow\ 45.7\,\mu\text{s/day}.
\end{aligned}
$$

The two pull in opposite directions, and gravity wins by a factor of about six.

:::think
Put them together into one formula: the fraction of every second by which the satellite's clock gains on one on the ground. Get rid of the speed, so that only $\mu$, $c$ and the two radii are left.

```formula
lhs: \frac{\Delta t}{t}
answer: mu / c^2 * (1 / R - 3 / (2 * r))
vars: {mu: [2, 5], c: [2, 4], R: [1, 1.5], r: [3, 6]}
symbols: {mu: \mu, R: R_E}
catch:
  - answer: mu / c^2 * (1 / R - 1 / (2 * r))
    say: The moving clock loses time. You've counted that as a gain.
  - answer: mu / c^2 * (1 / R - 2 / r)
    say: Nearly. There's a factor of two under the speed term.
  - answer: mu / c^2 * (1 / R - 1 / r)
    say: That's the gravity part on its own. The satellite is also moving.
```

---

On a circular orbit $v^2 = \mu/r$, so the loss from the speed is $v^2/2c^2 = \mu/2rc^2$. It has the same $\mu/c^2$ in front as the gain from gravity, and taking it off,

$$\frac{\Delta t}{t} = \frac{\mu}{c^2}\left(\frac{1}{R_E} - \frac{1}{r}\right) - \frac{\mu}{2rc^2} = \frac{\mu}{c^2}\left(\frac{1}{R_E} - \frac{3}{2r}\right)$$

So the speed counts for exactly half as much as the $1/r$ that was there already.
:::

For GPS the net effect is about +38 µs per day: the satellite clock runs fast by 4.5 parts in $10^{10}$. That sounds negligible until you multiply by $c$. Thirty-eight microseconds of light travel is 11.4 km, and that much ranging error would pile up every day if nothing corrected it. (I've ignored the Earth's rotation, which moves the ground clock too; it changes the answer by only about a tenth of a microsecond a day.)

So the correction is built in. Each satellite's oscillator is deliberately set slightly slow on the ground, by exactly this fractional offset, so that it keeps the right rate in orbit; this is the [[relativistic-clock-correction]]. A small remaining term, due to the slight eccentricity of each orbit, is applied by the receiver.

That's why GPS is often described as a daily test of relativity: if the theory were wrong, the satellites' clocks would be off by kilometers' worth of light travel after a single day. (A receiver wouldn't wander by quite that much, because an error shared by every satellite mostly lands in its own clock-bias unknown, but the system's time and the differences between satellites would go wrong quickly.)

```problem
id: relativity-drift
level: 3
params:
  alt: {range: [15000, 36000], step: 1000}
  hrs: {range: [6, 48], step: 6}
  mu: 3.986004418e14
  cl: 299792458
derived:
  r: alt * 1000 + 6371000
  v: sqrt(mu / r)
  sp: -v ^ 2 / (2 * cl ^ 2) * 86400 * 1e6
  gr: mu / cl ^ 2 * (1 / 6371000 - 1 / r) * 86400 * 1e6
  net: sp + gr
  err: net * 1e-6 * hrs / 24 * cl / 1000
prompt: |
  A navigation satellite is in a circular orbit at an altitude of ${{alt}}\,\text{km}$. Neglect the Earth's rotation and use $R_E = 6{,}371\,\text{km}$. If its clock were left uncorrected for ${{hrs}}$ hours, how large a ranging error, in km, would build up?
answer: err
unit: km
hints:
  - Special relativity makes the clock run slow by the fraction $v^2/2c^2$, with $v = \sqrt{\mu/r}$.
  - General relativity makes it run fast by the fraction $\frac{\mu}{c^2}\left(\frac{1}{R_E}-\frac{1}{r}\right)$. Take the difference, turn the net fractional rate into a time over ${{hrs}}$ hours, and multiply by $c$.
solution: |
  Start with the orbit. Its radius is measured from the Earth's center, so $r = {{r:5}}\,\text{m}$, and the circular speed is $v = \sqrt{\mu/r} = {{v:4}}\,\text{m/s}$.

  Special relativity changes the clock's rate by $-v^2/2c^2$, a loss. Multiplied by the seconds in a day and written in microseconds, that's ${{sp:3}}\,\mu\text{s/day}$.

  General relativity changes it by $+\frac{\mu}{c^2}(1/R_E - 1/r)$, a gain, which comes to ${{gr:4}}\,\mu\text{s/day}$.

  Add the two and the net rate is about ${{net:3}}\,\mu\text{s/day}$. Over ${{hrs}}$ hours the clock gains ${{net:3}}\times{{hrs}}/24\,\mu\text{s}$, and multiplying that time by $c$ gives the range error:

  $${{err:3}}\,\text{km}.$$

  As a check, at GPS altitude (20,200 km) the net rate comes out at about +38 µs/day and the daily error at about 11 km, as in the text.
```

```problem
id: clock-for-a-low-orbit
level: 3
params:
  h: {choice: [600, 800, 1000, 1200, 1400, 7000, 8000, 10000]}
  X: {range: [3, 15], step: 1}
derived:
  k: 3.986004418e14 / 299792458^2
  r: 6371 + h
  a1: 1e10 * k / 6371000
  a2: 1e10 * 1.5 * k / (r * 1000)
  net: a1 - a2
  netus: net * 1e-10 * 86400 * 1e6
  set: -netus
  dus: abs(set + 38.5)
  rate: dus * 1e-6 * 299792458 / 86400
  t: X / rate
prompt: |
  A company is planning navigation satellites that fly at ${{h}}\,\text{km}$, much lower than GPS, so that their signals arrive stronger. Each clock has to be set in the factory so that it keeps the same time as clocks on the ground once it's in its circular orbit. Neglect the Earth's rotation.
steps:
  - ask: |
      At one altitude the clock would need no setting at all. Find it, in terms of the Earth's radius $R_E$.
    lhs: h
    answer: R / 2
    vars: {R: [1, 10]}
    symbols: {R: R_E}
    catch:
      - {answer: 3 * R / 2, say: "That's the radius of the orbit, measured from the Earth's center."}
      - {answer: R, say: "That would do if the speed term were as big as the 1/r of the gravity term. Look at the factor on it."}
    hints:
      - Gravity makes the clock gain and speed makes it lose. When do the two cancel?
      - Both can be written as $\mu/c^2$ times one over a length.
    solution: |
      The satellite's clock gains the fraction $\dfrac{\mu}{c^2}\left(\dfrac{1}{R_E} - \dfrac{3}{2r}\right)$. It's zero when $r = \tfrac32 R_E$, and that's a radius, so the altitude is

      $$h = r - R_E = \tfrac12 R_E$$

      or about 3,190 km. Neither $\mu$ nor $c$ is in it. Above that altitude an orbiting clock gains, as GPS does. Below it the speed wins and the clock loses.
  - ask: |
      How many microseconds a day must the clock at ${{h}}\,\text{km}$ gain while it's still on the ground? Make the answer negative if it has to lose. Take $R_E = 6{,}371\,\text{km}$ and $\mu/c^2 = 4.435\,\text{mm}$.
    answer: set
    unit: µs
    tolerance: 0.03
    hints:
      - First ask what the clock will do in orbit if nobody touches it. The setting has to undo that.
    solution: |
      The orbit has $r = 6{,}371 + {{h}} = {{r}}\,\text{km}$. Left alone, the clock there would gain the fraction

      $$\frac{\mu}{c^2}\left(\frac{1}{R_E} - \frac{3}{2r}\right) = ({{a1:4}} - {{a2:4}})\times10^{-10} \approx {{net:3}}\times10^{-10}$$

      Times the $8.64\times10^{10}\,\mu\text{s}$ in a day, that's ${{netus:3}}\,\mu\text{s}$ a day. The factory has to undo it, so on the ground the clock must gain ${{set:3}}\,\mu\text{s}$ a day.
  - ask: |
      The clocks come from a supplier who builds them for GPS, and one is delivered with the GPS setting, which makes it lose $38.5\,\mu\text{s}$ a day on the ground. If nobody corrects it, how many seconds after it's compared with the ground is the range to this satellite wrong by ${{X}}\,\text{m}$?
    answer: t
    unit: s
    tolerance: 0.04
    hints:
      - What counts is the difference between the setting it has and the setting it needs.
      - One microsecond is about 300 m of range.
    solution: |
      It needs ${{set:3}}\,\mu\text{s}$ a day and it has $-38.5$, so in orbit it goes wrong by ${{dus:3}}\,\mu\text{s}$ in a day. Turn that into meters each second:

      $$\frac{ {{dus:3}}\times10^{-6}\times2.998\times10^{8} }{86{,}400} \approx {{rate:3}}\,\text{m/s}$$

      and ${{X}}\,\text{m}$ goes by in ${{X}}/{{rate:3}} \approx {{t:3}}\,\text{s}$. A clock like this could still be used. It goes wrong at a steady rate, so once the ground has measured the rate, the satellite can broadcast it and every receiver can take it off.
```

:::recap
- GPS is one-way ranging. Each satellite broadcasts its position and the time of sending, and the receiver forms pseudoranges $\rho_i = |\mathbf{s}_i - \mathbf{x}| + c\,b$ against its own inexpensive clock.
- Four unknowns ($x,y,z,b$) need four satellites. One nanosecond of clock error is 30 cm of range.
- Spread-spectrum codes (C/A: 1,023 chips at 1.023 Mchip/s) leave the signal about 17 dB below the noise at the antenna, and correlation recovers it with ≈ 43 dB of processing gain. The same codes let the satellites share one frequency (CDMA), and they measure the range.
- The fix is an iterated, linearized least-squares solution, $\boldsymbol\delta = (G^\top G)^{-1}G^\top\Delta\boldsymbol\rho$. The position error is ≈ PDOP × UERE, so geometry matters as much as the quality of the ranging.
- Relativity: −7.2 µs/day (speed) + 45.7 µs/day (gravity) gives about +38 µs/day, or 11 km/day of range if ignored. It is corrected before launch.

Now [solve a fix yourself in the GPS lab](lesson:lab-gps-solver).
:::
