---
id: gnss
title: How GPS Works
summary: How a receiver finds its position and time from four satellites, with clocks good enough that relativity becomes a line in the error budget.
minutes: 45
prereqs:
  - channel-capacity
  - orbit-zoo
exercises:
  - probability-noise
  - linear-algebra
  - orbit-zoo
objectives:
  - Explain pseudoranges, and why it takes four satellites to find a position
  - Explain how a spread-spectrum code lets a receiver pick up a signal that arrives below the noise
  - Set up the linearized least-squares solution for position and clock bias
  - Name the main error sources, including relativity, and explain dilution of precision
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

## Hearing a signal below the noise

The signal is very weak. A GPS satellite is a modest transmitter some 20,000 km away, and by the time its signal reaches a small antenna on the ground the power is about $-158\,\text{dBW}$, roughly $10^{-16}\,\text{W}$. That's the level specified for the civil signal (L1 C/A, at 1,575.42 MHz); in practice it varies by a few dB.

Compare it with the noise. From [the noise and capacity lesson](lesson:channel-capacity), the [[thermal-noise]] power in a bandwidth $B$ at temperature $T$ is $N = kTB$. The signal occupies about 2 MHz (we'll see why shortly), so at 290 K, adding $10\log_{10}$ of $k$, $T$ and $B$ gives $N = -228.6 + 24.6 + 63.0 = -141\,\text{dBW}$. The signal is 17 dB *below* the noise at the antenna, about a fiftieth of its power. On a spectrum analyzer you wouldn't see it at all.

It can be received because it was made wide on purpose. Each satellite has only 50 bits per second of data to send, and it multiplies that slow data by a fast sequence of $+1$s and $-1$s that looks random but is completely known, a [[pseudorandom-noise-code]]: 1,023 *chips* (elements of the code), repeating every millisecond, so 1.023 million chips a second. Chopping the signal that fast is what spreads it over 2 MHz.

The receiver makes its own copy of the code, slides it along the incoming signal until the two line up, multiplies them chip by chip and adds up the products. Lined up, the copy matches the satellite's code chip for chip, so multiplying strips the code off and leaves the data bit, with the same sign every time, and over $N$ chips (a count here, not the noise power) the sum grows as $N$. The noise knows nothing about the code. Its products are positive and negative at random, and their sum grows only as $\sqrt N$.

We can add up all the chips in one data bit, since the data doesn't change sign within a bit, so $N = R_\text{chip}/R_\text{data}$. The signal amplitude grows as $N$ and the noise amplitude as $\sqrt N$, and power goes as amplitude squared, so the ratio of signal power to noise power improves by $N^2/N = N$. That's the *processing gain*, the chip rate over the data rate:

$$G_p = \frac{R_\text{chip}}{R_\text{data}} = \frac{1.023\times10^{6}}{50} = 20{,}460 \approx 43\,\text{dB}.$$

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
prompt: |
  Write the processing gain, in dB, of a spread-spectrum signal with chip rate `Rc` and data rate `Rd`.
answer: 10 * log10(Rc / Rd)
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

## From pseudoranges to a position

Now we have four or more pseudoranges, and we want $x$, $y$, $z$ and $b$ out of them. The equations are

$$\rho_i = |\mathbf{s}_i - \mathbf{x}| + c\,b$$

and they're awkward because the distance $|\mathbf{s}_i - \mathbf{x}|$ is the square root of a sum of squares. The equations are nonlinear in $\mathbf{x}$, and no tidy formula hands us the answer. So we do what the lessons on [linearization](lesson:nonlinear-linearization) and [optimization](lesson:optimization) taught: guess, pretend the problem is linear near the guess, solve that, and repeat.

Write $b_c = c\,b$ for the clock bias as a length, so that all four unknowns are in meters, and start from a guess $(\mathbf{x}_0, b_{c0})$. It needn't be a good one; the center of the Earth will do. The guess predicts each pseudorange,

$$\hat\rho_i = |\mathbf{s}_i - \mathbf{x}_0| + b_{c0},$$

and we want the small corrections $\Delta\mathbf{x}$ and $\Delta b_c$ that make them match the measurements, to first order.

The clock is easy: $b_c$ is added to every pseudorange, so it enters with a coefficient of 1. The position needs a picture. Split a small step $\Delta\mathbf{x}$ into a part along the line to satellite $i$ and a part sideways. To first order the sideways part doesn't change the distance and the part along the line changes it one for one, and a step *toward* the satellite makes the range shorter, which gives a minus sign. With $\mathbf{e}_i$ the unit vector from the receiver toward satellite $i$,

$$\rho_i - \hat\rho_i \approx -\mathbf{e}_i\cdot\Delta\mathbf{x} + \Delta b_c, \qquad \mathbf{e}_i = \frac{\mathbf{s}_i - \mathbf{x}_0}{|\mathbf{s}_i - \mathbf{x}_0|}.$$

(In calculus terms, $-\mathbf{e}_i$ is the gradient of $|\mathbf{s}_i - \mathbf{x}|$, and this is its [[linearization]] about $\mathbf{x}_0$.) Stacking one such row per satellite gives a linear system:

$$\underbrace{\begin{bmatrix} -\mathbf{e}_1^\top & 1 \\ \vdots & \vdots \\ -\mathbf{e}_n^\top & 1 \end{bmatrix}}_{G}\begin{bmatrix}\Delta\mathbf{x}\\ \Delta b_c\end{bmatrix} = \begin{bmatrix}\rho_1-\hat\rho_1\\ \vdots \\ \rho_n - \hat\rho_n\end{bmatrix}.$$

Each row of $G$ is minus the unit vector toward a satellite, then a 1 for the clock. With $n = 4$ the system is square and we just solve it. With more satellites the equations, each with a little noise in it, won't all agree, so we take the [[least-squares]] solution, the one with the smallest sum of squared misfits, from the normal equations of [the probability lesson](lesson:probability-noise):

$$\boldsymbol\delta = (G^\top G)^{-1}G^\top\,\Delta\boldsymbol\rho.$$

Add $\boldsymbol\delta$ to the guess, recompute the predictions and $G$, and go around again. Because the satellites are so far away, the problem is only mildly nonlinear, and 3 to 5 rounds from a rough start bring the corrections down to millimeters. [The lab after this lesson](lesson:lab-gps-solver) does exactly this calculation numerically.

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
Take the simplest case: a plane, a perfect clock, and two satellites whose lines of sight $\mathbf{e}_1, \mathbf{e}_2$ make an angle $\varphi$. What happens to the position error as $\varphi \to 0$? Guess before you compute.

---

You'd expect it to blow up. As $\varphi$ shrinks the two range circles cross at an ever shallower angle, and the crossing point becomes poorly fixed across the lines of sight, sideways to the direction in which both satellites lie.

Now compute it. With no clock, $G$ has just the rows $-\mathbf{e}_1$ and $-\mathbf{e}_2$, and the minus signs can go, since flipping a whole row doesn't change $G^\top G$. The determinant of two unit vectors at an angle $\varphi$ is their 2-D cross product, $\det G = \sin\varphi$. A symmetric $2\times2$ matrix $M$ with entries $a, b, b, d$ has the inverse $\begin{bmatrix} d & -b \\ -b & a\end{bmatrix}/\det M$, so the trace of the inverse is $(a + d)/\det M = \operatorname{tr}M/\det M$. For $M = G^\top G$ the trace is the sum of the squares of all the entries of $G$, which is 2 for two unit rows, and the determinant is $(\det G)^2 = \sin^2\varphi$. So the two position variances add up to $2/\sin^2\varphi$, and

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

The two pull in opposite directions, and gravity wins by a factor of about six. The net effect is about +38 µs per day: the satellite clock runs fast by 4.5 parts in $10^{10}$. That sounds negligible until you multiply by $c$. Thirty-eight microseconds of light travel is 11.4 km, and that much ranging error would pile up every day if nothing corrected it. (I've ignored the Earth's rotation, which moves the ground clock too; it changes the answer by only about a tenth of a microsecond a day.)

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

:::recap
- GPS is one-way ranging. Each satellite broadcasts its position and the time of sending, and the receiver forms pseudoranges $\rho_i = |\mathbf{s}_i - \mathbf{x}| + c\,b$ against its own inexpensive clock.
- Four unknowns ($x,y,z,b$) need four satellites. One nanosecond of clock error is 30 cm of range.
- Spread-spectrum codes (C/A: 1,023 chips at 1.023 Mchip/s) leave the signal about 17 dB below the noise at the antenna, and correlation recovers it with ≈ 43 dB of processing gain. The same codes let the satellites share one frequency (CDMA), and they measure the range.
- The fix is an iterated, linearized least-squares solution, $\boldsymbol\delta = (G^\top G)^{-1}G^\top\Delta\boldsymbol\rho$. The position error is ≈ PDOP × UERE, so geometry matters as much as the quality of the ranging.
- Relativity: −7.2 µs/day (speed) + 45.7 µs/day (gravity) gives about +38 µs/day, or 11 km/day of range if ignored. It is corrected before launch.

Now [solve a fix yourself in the GPS lab](lesson:lab-gps-solver).
:::
