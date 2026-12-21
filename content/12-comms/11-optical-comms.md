---
id: optical-comms
title: Laser Communications
summary: A small telescope makes a laser beam tens of thousands of times narrower than a radio dish of the same size makes its beam, which buys an enormous gain, provided a beam a few kilometers wide can be kept on a moving target.
minutes: 42
prereqs:
  - laser-physics
  - link-budget
  - modulation
exercises:
  - link-budget
  - laser-physics
objectives:
  - Build an optical link budget and compare it with radio, in photons per bit
  - Explain pointing, acquisition and tracking, and work out the point-ahead angle
  - Explain photon-counting detection and pulse-position modulation
  - Describe laser inter-satellite links, ground-station diversity and deep-space optical demonstrations
terms:
  - optical-communication
  - pointing-acquisition-tracking
  - point-ahead-angle
  - pulse-position-modulation
  - photon-counting
  - inter-satellite-link
  - optical-ground-station
notes: Spot size at range R is about theta R. Point-ahead is about 2 v/c. Photons per bit as the natural unit. Examples hedged as publicly described - LLCD (lunar, 2013), LCRD, DSOC on Psyche, Starlink inter-satellite lasers. Clouds lead to ground-station diversity. Widget laser-terminal (the terminal on an optical bench, in the PAT section); static drawings of the spot to scale, point-ahead geometry and PPM slots.
---

In 2013 a NASA spacecraft in orbit around the Moon sent data back to the Earth at 622 megabits per second. That was faster than most people's home broadband at the time, it came from 384,000 km away, and the transmitter was a laser putting out about half a watt. A radio transmitter of about the same size and power couldn't have come anywhere close.

Half a watt is very little power. What made it enough is the number we got at the end of the [last lesson](lesson:laser-physics). A [[gaussian-beam|Gaussian beam]] leaving a telescope with waist radius $w_0$ spreads at the half-angle

$$\theta = \frac{\lambda}{\pi w_0}$$

so a 10 cm telescope ($w_0 \approx 5\,\text{cm}$) at 1,550 nm sends out a beam that spreads by only about 10 µrad, and light that spreads that little is still concentrated when it arrives.

That narrowness is why [[optical-communication]] works, and it's also what makes it hard. By the time the beam has come back from the Moon it's only a few kilometers wide. Somewhere inside those few kilometers is a receiving telescope a few tens of centimeters across, and the beam has to be kept on it by a spacecraft that drifts and vibrates.

## The gain of a laser beam

Light doesn't need a new kind of link budget. The one we built for radio in [the link-budget lesson](lesson:link-budget) rests on the [[friis-equation|Friis equation]],

$$P_r = P_t\,G_t\,G_r\left(\frac{\lambda}{4\pi R}\right)^2$$

which says the received power is the transmitted power, times the gain of each antenna, times the free-space loss (it was written there with $d$ for the distance; here it's $R$). Nothing in it cares whether the wave is a radio wave or light, so we need the same three ingredients as before. The transmit gain is the interesting one, and for a laser we can work it out from scratch, because we know exactly what shape the beam has.

Gain is a comparison. It asks how much brighter the middle of our beam is than it would be if the same power were sprayed equally in every direction by an [[isotropic-radiator|isotropic source]]. The isotropic source is easy: its power $P$ spreads over a sphere of area $4\pi R^2$, so at distance $R$ the intensity is $P/(4\pi R^2)$.

For the beam we need the intensity in the middle. From the last lesson, a Gaussian beam's intensity falls off across its width as

$$I(r) = I_0\,e^{-2r^2/w^2}$$

where $r$ is the distance from the axis and $w$ is the beam radius, and far from the telescope the radius grows in proportion to the distance, $w = \theta R$. What we don't have yet is $I_0$, the intensity on the axis, in terms of the power $P$ the beam carries. So let's add up the power. Cut the cross-section of the beam into thin rings. A ring of radius $r$ and width $dr$ has area $2\pi r\,dr$, and the power going through it is $I(r)$ times that area, so

$$P = \int_0^\infty I_0\,e^{-2r^2/w^2}\,2\pi r\,dr$$

The $r\,dr$ is asking for a substitution. Let $u = 2r^2/w^2$. Then $du = 4r\,dr/w^2$, which means $2\pi r\,dr = (\pi w^2/2)\,du$, and

$$P = I_0\,\frac{\pi w^2}{2}\int_0^\infty e^{-u}\,du = I_0\,\frac{\pi w^2}{2}$$

because the last integral is just 1. Turn that around and the intensity on the axis is $I_0 = 2P/(\pi w^2)$. It's as if the whole power were spread evenly over a disc of area $\pi w^2/2$.

Now divide the beam's intensity by the isotropic one:

$$G_t = \frac{2P/(\pi w^2)}{P/(4\pi R^2)} = \frac{8R^2}{w^2} = \frac{8R^2}{\theta^2R^2}$$

The power cancels, which it had to, since gain is a property of the antenna and not of how hard we drive it. The $R^2$ cancels too, because the area of the beam and the area of the sphere both grow as the square of the distance. What's left depends only on the divergence:

$$G_t \approx \frac{8}{\theta^2}$$

For our 10 cm telescope, with $\theta = 9.9\,\mu\text{rad}$, that's $G_t = 8/(9.9\times10^{-6})^2 = 8.2\times10^{10}$, or 109 dBi. A radio dish of the same diameter, 10 cm, at X-band would have about 19 dBi. That's a difference of about 90 dB, a factor of about a billion, between two apertures of the same size, and it comes from the wavelength.

The receiving end is an ordinary aperture. In [the antenna lesson](lesson:antennas) the gain of a dish of diameter $D$ was $G = \eta(\pi D/\lambda)^2$. For a perfect aperture ($\eta = 1$) of area $A_r = \pi D^2/4$ that's the same thing as

$$G_r = \frac{4\pi A_r}{\lambda^2}$$

A 40 cm telescope has $A_r = \pi\,(0.2\,\text{m})^2 = 0.126\,\text{m}^2$, and at 1,550 nm that gives $G_r = 6.6\times10^{11}$, or 118 dBi. The third ingredient is the [[free-space-path-loss|free-space loss]], $(\lambda/4\pi R)^2$, the same as for radio, and at the Moon's distance it's $-310\,\text{dB}$.

## The link budget, in photons

We have the three pieces of the [[friis-equation|Friis equation]], $P_r = P_t\,G_t\,G_r\,(\lambda/4\pi R)^2$: the beam's gain $8/\theta^2$, the receiving telescope's $4\pi A_r/\lambda^2$, and the path loss. Multiply them together, and watch how much of it cancels:

$$P_r = P_t\cdot\frac{8}{\theta^2}\cdot\frac{4\pi A_r}{\lambda^2}\cdot\frac{\lambda^2}{16\pi^2R^2} = P_t\,\frac{2A_r}{\pi\,\theta^2R^2}$$

The $\lambda^2$ in the receiving gain cancels the one in the path loss, and the numbers in front come down to $8 \times 4\pi/16\pi^2 = 2/\pi$. What's left is something we could have written straight from the picture. The beam arrives with radius $w = \theta R$, and the receiving telescope is tiny compared with that, so it sits in the bright middle, where the intensity is $2P_t/(\pi w^2)$, and collects that intensity times its own area. Everything else that takes a share of the light (the rim of the telescope cutting off the edge of the beam, the optics, the pointing, the atmosphere, a detector that misses some of the photons) goes into one efficiency factor $\eta$:

$$P_r = \eta\,P_t\,\frac{2A_r}{\pi w^2}, \qquad w = \theta R$$

So the received power is the transmitted power times the fraction of the beam that lands on the receiving telescope. That fraction is tiny. The drawing shows how tiny at the Moon's distance, and how much bigger the spot from a radio dish would be.

::figure[Beams from the Moon to scale at the Earth (the two dots only mark places; to scale they'd be too small to see). A 1 m X-band dish lights an area larger than the planet; a 10 cm laser telescope lights a spot 7.6 km across, and the 40 cm receiver in its middle still catches only about $6\times10^{-9}$ of the power.]{src="figures/optical-comms-spot-scale.svg" alt="Beams from the Moon drawn to scale at the Earth. On the left, the Earth is 12,742 km across and the spot of a 1 m X-band dish is about 17,000 km across, larger than the planet; the spot of a 10 cm laser telescope is a point at its center. On the right, that point enlarged about 1,800 times: the laser spot is about 7.6 km across, and the 40 cm receiving telescope at its center is far too small to draw."}

Out at the receiver, though, I'd stop counting in watts and count photons, because there turn out to be very few of them. At 1,550 nm each photon carries $h\nu = hc/\lambda = 1.28\times10^{-19}\,\text{J}$, so dividing the received power by that gives the number of photons arriving each second, and dividing again by the bit rate $R_b$ gives the number that carry each bit:

$$
\begin{aligned}
\text{photon rate} &= \frac{P_r}{h\nu} \\
n_b &= \frac{P_r}{h\nu\,R_b}\ \text{photons per bit}
\end{aligned}
$$

In the radio lessons the figure that decided whether a link worked was [[eb-n0|$E_b/N_0$]], built on the energy per bit, $E_b = P_r/R_b$. Photons per bit are that same energy per bit, counted in quanta.

:::example[A lunar laser link]
A lunar orbiter transmits $P_t = 0.5\,\text{W}$ at 1,550 nm through a 10 cm telescope (waist 5 cm). A ground telescope 40 cm in diameter receives at $R = 384{,}400\,\text{km}$. Take $\eta = 0.25$ (−6 dB) for all other losses. What are the received power and the number of photons per bit at 622 Mbit/s? These numbers follow the spirit of the publicly described lunar demonstration, not its exact figures.

---

We already have the divergence, which to two more figures is $\theta = 9.868\,\mu\text{rad}$, so start with the size of the spot. At the Moon's distance its radius is $w = \theta R = 3.793\,\text{km}$. The telescope sits in the middle of that spot, and with $w$ in meters it catches

$$
\begin{aligned}
P_r &= 0.25 \times 0.5 \times \frac{2 \times 0.1257}{\pi \times (3{,}793)^2} \\
&= 6.95\times10^{-10}\,\text{W}
\end{aligned}
$$

As a check, let's do it the radio engineer's way and add up decibels. The half watt is $-3.0\,\text{dBW}$, and to it we add the two gains, the path loss and the 6 dB of other losses:

$$-3.0 + 109.1 + 118.2 - 309.9 - 6 = -91.6\,\text{dBW}$$

That's $10^{-9.16}\,\text{W} = 6.9\times10^{-10}\,\text{W}$, the same answer to rounding.

Now count the photons. Dividing the power by the energy of one,

$$\frac{6.95\times10^{-10}}{1.28\times10^{-19}} = 5.4\times10^{9}\ \text{photons/s}$$

which sounds like a lot until we share them out among 622 million bits a second:

$$n_b = \frac{5.4\times10^{9}}{6.22\times10^{8}} \approx 8.7\ \text{photons per bit}$$

Eight or nine photons per bit is comfortable. A good receiver with a good code can work with fewer, as we'll see when we get to detection.
:::

Look at what the data rate depends on. A receiver needs some fixed number of photons per bit, so the bit rate it can support is proportional to the received power, and that goes as $P_tA_r/w^2$. The spot radius is $w = \theta R = \lambda R/(\pi w_0)$, and the waist $w_0$ is about half the transmitting telescope's diameter $D_t$, so at a fixed wavelength $1/w^2$ goes as $D_t^2/R^2$. Put together,

$$R_b \propto \frac{P_t\,A_r}{w^2} \propto \frac{P_t\,A_r\,D_t^2}{R^2}$$

Double the transmitting telescope and you get four times the data rate; double the distance and you get a quarter of it. It's the same $1/R^2$ that rules the [Deep Space Network](lesson:deep-space-network), with a far bigger gain in front of it.

```problem
id: photons-per-bit
level: 2
cases:
  - {where: a lunar orbiter and Earth, R: 384400, rate: 0.622}
  - {where: a LEO satellite and a geostationary relay, R: 40000, rate: 1}
  - {where: two LEO satellites in the same orbital plane, R: 1970, rate: 100}
params:
  Pt: {range: [0.5, 4], step: 0.5}
  Dt: {range: [5, 15], step: 1}
  Dr: {range: [10, 40], step: 5}
derived:
  w0: Dt / 200
  th: 1.55e-6 / (pi * w0)
  w: th * R * 1000
  Ar: pi * (Dr / 200) ^ 2
  Pr: 0.3 * Pt * 2 * Ar / (pi * w ^ 2)
  Eph: h_planck * 299792458 / 1.55e-6
  nb: Pr / (Eph * rate * 1e9)
prompt: |
  A 1,550 nm optical link between {{where}} spans ${{R}}\,\text{km}$. The transmitter sends ${{Pt}}\,\text{W}$ through a telescope ${{Dt}}\,\text{cm}$ across (waist radius equal to half the diameter), and the receiving telescope is ${{Dr}}\,\text{cm}$ across. All other losses together give $\eta = 0.3$. How many photons arrive per bit at ${{rate}}\,\text{Gbit/s}$?
answer: nb
unit: photons/bit
hints:
  - Find the divergence $\theta = \lambda/\pi w_0$, then the spot radius $w = \theta R$, then the received power $P_r = \eta P_t\,2A_r/(\pi w^2)$.
  - Divide the power by the photon energy $hc/\lambda$ to get photons per second, then by the bit rate.
solution: |
  The waist is half the telescope's diameter, $w_0 = {{w0}}\,\text{m}$, so the beam diverges at $\theta = {{th:3}}\,\text{rad}$, and by the time it has covered the distance its radius is $w = \theta R = {{w:4}}\,\text{m}$.

  The receiving telescope's area is $A_r = \pi({{Dr}}/200)^2 = {{Ar:4}}\,\text{m}^2$ (half the diameter, turned into meters, squared). It sits in the middle of the spot and collects

  $$
  \begin{aligned}
  P_r &= 0.3 \times {{Pt}} \times \frac{2 \times {{Ar:4}}}{\pi \times {{w:4}}^2} \\
  &\approx {{Pr:3}}\,\text{W}
  \end{aligned}
  $$

  One photon carries ${{Eph:4}}\,\text{J}$, so dividing by that gives photons per second, and dividing again by ${{rate}}\,\text{Gbit/s}$ shares them out among the bits:

  $$
  \begin{aligned}
  n_b &= \frac{ {{Pr:3}} }{ {{Eph:4}} \times {{rate}}\times10^{9}} \\
  &\approx {{nb:2}}\ \text{photons per bit}
  \end{aligned}
  $$

  How many does a receiver need? Somewhere between one and ten, depending on how it detects them and what code it uses. If your answer is much bigger than that, the link has margin to spend on pointing error, and on weather if it passes through the air. If it's well below one, the link can't carry this bit rate.
```

```problem
id: deep-space-rate
level: 3
params:
  Rm: {range: [10, 100], step: 10}
  nreq: {choice: [3, 6, 10]}
derived:
  w0: 0.11
  th: 1.55e-6 / (pi * w0)
  w: th * Rm * 1e9
  Ar: pi * 2.5 ^ 2
  Pr: 0.1 * 4 * 2 * Ar / (pi * w ^ 2)
  Eph: h_planck * 299792458 / 1.55e-6
  rate: Pr / (Eph * nreq) / 1e6
prompt: |
  A deep-space terminal sends $P_t = 4\,\text{W}$ at 1,550 nm through a 22 cm telescope (waist 11 cm) to a ground telescope 5 m in diameter. Assume $\eta = 0.1$ for all other losses and that the receiver needs ${{nreq}}$ photons per bit. What is the highest bit rate, in Mbit/s, at a range of ${{Rm}}$ million km? (The parameters are illustrative, in the spirit of the publicly described demonstration.)
answer: rate
unit: Mbit/s
hints:
  - Find the received power from $P_r = \eta P_t\,2A_r/\pi w^2$ with $w = \theta R$.
  - The photon rate is $P_r/h\nu$; divide it by the required photons per bit.
solution: |
  Start with the beam. The divergence is $\theta = \lambda/\pi w_0 = {{th:3}}\,\text{rad}$, so at ${{Rm}}\times10^9\,\text{m}$ the spot radius is $w = \theta R = {{w:3}}\,\text{m}$.

  The 5 m telescope has $A_r = \pi(2.5)^2 = {{Ar:3}}\,\text{m}^2$ and sits in the middle of that spot, so $P_r = 0.1\times4\times2A_r/(\pi w^2) = {{Pr:3}}\,\text{W}$.

  Dividing by the photon energy gives the photon rate, $P_r/h\nu = {{Pr:3}}/{{Eph:3}}$ photons per second, and each bit needs ${{nreq}}$ of them, so the most bits per second the link can carry is

  $$R_b = {{rate:3}}\,\text{Mbit/s}.$$

  Double the distance and the rate falls by four; double the transmitting telescope and it goes up by four.
```

## Pointing, acquisition and tracking

Ten microradians is a very small angle. It's one centimeter at a distance of a kilometer, about the angle a coin makes when you look at it from two kilometers away. And the spacecraft that has to aim a beam that narrow knows its own orientation only to something like 100 µrad, or worse, and it vibrates.

So what does a pointing error cost? Say the beam is aimed off by a small angle $\delta$. Then at range $R$ the receiver isn't in the middle of the spot anymore. It's a distance $\delta R$ from the middle of a spot of radius $\theta R$. Put $r = \delta R$ and $w = \theta R$ into the Gaussian profile:

$$\frac{I}{I_0} = e^{-2r^2/w^2} = e^{-2\delta^2R^2/\theta^2R^2} = e^{-2\delta^2/\theta^2}$$

The range has canceled again, so the loss depends only on how far off we are compared with the beam's own width. In decibels the exponential turns into a plain square. Write $x = \delta/\theta$; the logarithm brings the exponent down, so $10\log_{10}e^{-2x^2} = -2x^2 \times 10\log_{10}e = -2x^2\times 4.343 = -8.7\,x^2$, and a pointing error costs

$$L_\text{point} = e^{-2\delta^2/\theta^2} \quad\Longleftrightarrow\quad 8.7\,(\delta/\theta)^2\ \text{dB}.$$

Try it. Off by half the divergence angle, $x = 1/2$, you lose $8.7/4 = 2.2\,\text{dB}$. Off by a whole $\theta$ you lose 8.7 dB, and only $e^{-2}$, about 13.5%, of the power is left. Because the loss goes as the square, small errors are cheap and big ones get expensive fast. A good rule is to hold the rms pointing error to about a third of $\theta$ or better, which costs about $8.7/9 \approx 1\,\text{dB}$; for a 10 µrad beam that means a few microradians.

You may have seen this rule before. In [the antenna lesson](lesson:antennas) a dish mispointed by an angle $e$ lost about $12\,(e/\theta_{3\,\text{dB}})^2$ dB, with $\theta_{3\,\text{dB}}$ the full width of the beam at half power. Our Gaussian is down to half where $e^{-2\delta^2/\theta^2} = 1/2$, at $\delta = \theta\sqrt{\ln 2/2} = 0.59\,\theta$, so its full width at half power is $\theta_{3\,\text{dB}} = 1.18\,\theta$. Put that in and $8.7\,(\delta/\theta)^2$ becomes $8.7 \times 1.18^2\,(\delta/\theta_{3\,\text{dB}})^2 = 12\,(\delta/\theta_{3\,\text{dB}})^2$, the radio rule again, with the width of the beam measured a different way.

```problem
id: pointing-loss
level: 1
quick: true
params:
  th: {range: [8, 30], step: 1}
  dl: {range: [2, 12], step: 1}
derived:
  loss: 8.686 * (dl / th) ^ 2
prompt: |
  A laser beam has a divergence half-angle $\theta = {{th}}\,\mu\text{rad}$, and the terminal's pointing is off by $\delta = {{dl}}\,\mu\text{rad}$. Using $I \propto e^{-2\delta^2/\theta^2}$, how many dB of received power are lost?
answer: loss
unit: dB
tolerance: 0.03
hint: Convert the factor to dB with $10\log_{10}$, noting that $10\log_{10}e = 4.343$.
solution: |
  The intensity falls by the factor $e^{-2(\delta/\theta)^2}$. Taking $10\log_{10}$ brings the exponent down, and $10\log_{10}e = 4.343$, so the square of the ratio gets multiplied by $2 \times 4.343 = 8.686$:

  $$
  \begin{aligned}
  \frac{I}{I_0} &= e^{-2({{dl}}/{{th}})^2} \\
  10\log_{10}\frac{I_0}{I} &= 8.686 \times \left(\frac{ {{dl}} }{ {{th}} }\right)^2 \\
  &= {{loss:3}}\,\text{dB}
  \end{aligned}
  $$
```

So how do you get a 10 µrad beam onto a partner when you only know which way you're facing to 100 µrad? Not in one go. It's done in three stages, which together are called [[pointing-acquisition-tracking]], or PAT.

The first stage is plain pointing. The terminal uses what it already knows, its own attitude from its sensors and where its partner ought to be from orbit determination, and turns toward it. That gets it within a few hundred microradians, which is far wider than the beam, so a beam sent now would almost certainly miss.

Acquisition is how the two terminals find each other anyway, and the trick is to make one beam wide on purpose. One terminal sends a *beacon*, a deliberately broadened beam big enough to cover the uncertainty, while the other scans a small patch of sky in a spiral until the beacon falls on its detector. Now that terminal knows where its partner is far better than its attitude sensors could have told it, and it can answer along the direction the light came from. Once each side sees the other's light, both know where to look.

Then comes tracking, which goes on for as long as the link does. The spacecraft is still vibrating, and the beam has to stay within a few microradians of its partner through all of it. So the light passes over a fast steering mirror, a small mirror that can be tilted very quickly, and a quadrant detector (four light sensors in a square, which read the same when a spot is centered on them) or a small camera watches where the partner's incoming beam lands. When the spot starts to drift off center, the mirror tilts to bring it back. The loop runs at hundreds of hertz to a few kilohertz, fast enough to hold the line of sight steady against the vibration, and it's a feedback control loop of the kind in the [control part](lesson:pid-control) of the course, with a very small error budget. Because the outgoing beam leaves by the same mirror and the same telescope, holding the incoming light steady also keeps the outgoing beam pointed straight back along the line the light came in on.

Here's such a terminal with its cover off. Change the telescope's aperture and the link, and watch the size of the spot on the card at the far end; then raise the pointing error, and switch on tracking to watch the steering mirror take it out.

::widget{name="laser-terminal"}

## Aiming ahead

Holding the incoming beam steady keeps the outgoing beam aimed straight back at the partner, or rather, at where the partner appears to be. Light takes time to cross the gap, though, and in that time the partner moves.

:::think
A ground station tracks a satellite crossing the sky at transverse speed $v$ and distance $R$. The light arriving now left the satellite a time $R/c$ ago, and a photon the station sends now will take another $R/c$ to get there. Where should the station aim, compared with where it sees the satellite?

---

Follow the satellite through the two light-times. The station sees it where it was when the arriving light left it, a time $R/c$ ago. Since then it has moved on by $vR/c$, so right now it's that far ahead of where it appears. A photon sent now takes another $R/c$ to arrive, and during that time the satellite moves another $vR/c$. So the beam has to go to a point $2vR/c$ ahead of the apparent position. Seen from a distance $R$, an offset of $2vR/c$ is an angle of $2vR/c$ divided by $R$, and the range cancels:

$$\boxed{\theta_{pa} \approx \frac{2v_\perp}{c}}$$

That's the [[point-ahead-angle]], and it doesn't depend on the distance at all, only on the speed across the line of sight. For a LEO satellite with $v_\perp \approx 7.6\,\text{km/s}$,

$$\theta_{pa} = \frac{2\times 7.6\times10^3\,\text{m/s}}{3\times10^8\,\text{m/s}} \approx 51\,\mu\text{rad}$$

which is five times the 10 µrad divergence. A transmitter aimed at the apparent position misses by five beam radii, and by the pointing rule, $8.7\,(\delta/\theta)^2$ dB, that's a loss of about $8.7 \times 5^2 \approx 220\,\text{dB}$. The link is lost entirely. (When both ends move, use their relative transverse velocity; a rigorous treatment follows the motion of each end.)
:::

The drawing puts the three positions on one picture: where the station sees the satellite, where the satellite is now, and where it will be when the light gets there.

::figure[Point-ahead. The receive path looks at where the satellite was; the transmit path aims at where it will be when the light arrives. The two differ by $2v/c$ whatever the range.]{src="figures/optical-comms-point-ahead.svg" alt="Point-ahead geometry. A satellite moves along its track at transverse speed v. The ground station sees it where it was a light-time R over c ago; it is now a distance vR over c farther on, and a photon sent now arrives after another R over c, when the satellite has moved another vR over c. The receive path points at the apparent position and the transmit path at the future position, an angle of 2v over c ahead."}

So each terminal carries two optical paths. The receive path looks at the partner's apparent position, and the transmit path is offset from it by the point-ahead angle, which is worked out from the two orbits and set by a small mirror. Working out the angle is routine. Setting it, and keeping it set, to a fraction of a microradian is where the effort goes.

```problem
id: point-ahead
level: 2
quick: true
params:
  v: {range: [1, 12], step: 0.5}
  th: {range: [8, 25], step: 1}
derived:
  pa: 2 * v * 1000 / 299792458 * 1e6
  n: pa / th
prompt: |
  Two terminals have a relative transverse velocity of ${{v}}\,\text{km/s}$, and each beam has a divergence of $\theta = {{th}}\,\mu\text{rad}$. What point-ahead angle, in $\mu\text{rad}$, must the transmitter apply?
answer: pa
unit: µrad
hints:
  - The point-ahead angle is $2v_\perp/c$, whatever the range.
solution: |
  The point-ahead angle depends only on the speed across the line of sight, not on the distance, so all we need is

  $$\theta_{pa} = \frac{2v_\perp}{c} = \frac{2 \times {{v}}\times10^{3}}{2.998\times10^{8}} = {{pa:3}}\,\mu\text{rad}$$

  That's ${{n:2}}$ times the beam's divergence. Left uncorrected, a miss of that size would cost $8.7\,(\theta_{pa}/\theta)^2$ dB by the pointing rule, which is why the transmitter aims ahead of where the partner appears to be.
```

## Counting photons

Go back to the lunar link for a moment. Five billion photons a second sounds like plenty (at the distance of Mars, even with the bigger telescopes of a deep-space link, it drops to tens or hundreds of millions, depending on where Mars is). But what matters is how many come in each bit. At 622 Mbit/s a bit lasts 1.6 ns, and in that time the lunar receiver gets about nine photons. Nine photons isn't a smooth wave with a little noise on it. It's nine separate arrivals, and the detector registers them one at a time, a mode of detection called [[photon-counting]]. The arrivals are random and independent of one another, so the number that turns up in any interval follows Poisson statistics: if the mean is $n$, the chance of getting exactly $k$ is

$$P(k) = \frac{n^k\,e^{-n}}{k!}$$

:::think
A laser pulse delivers on average $n_s = 5$ detected photons to the receiver, and the number that arrives is Poisson-distributed. What is the probability that the pulse produces no count at all?

---

Put $k = 0$ into the Poisson formula. $n^0$ and $0!$ are both 1, so $P(0) = e^{-n_s}$, and here that's $e^{-5} = 0.0067$, or 0.67%. About one pulse in 150 simply vanishes. That's a *dropout*: the pulse was sent and has been erased, which is worse than a noisy pulse, since a noisy one can often still be read and an erased one can't. No amplifier can recover a signal that never arrived, and the only remedies are more photons per pulse or an error-correcting code. It's the quantum counterpart of thermal noise, and it's a hard floor set by the physics.
:::

```problem
id: poisson-dropout
level: 1
params:
  ns: {range: [2, 12], step: 1}
derived:
  p: 100 * exp(-ns)
prompt: |
  A received laser pulse contains on average ${{ns}}$ detected photons. What is the probability, in percent, that none is detected?
answer: p
unit: "%"
hint: For a Poisson count with mean $n$, $P(0) = e^{-n}$.
solution: |
  The chance of zero counts from a Poisson process with mean $n$ is $e^{-n}$, so

  $$P(0) = e^{-{{ns}}} = {{p:3}}\,\%$$
```

The detectors that do this report each photon as a click. Two common kinds are avalanche photodiodes, in which a strong electric field multiplies the one electron a photon frees into a pulse big enough to see, and superconducting nanowire single-photon detectors. (The superconducting kind is publicly described at the large ground telescopes used for deep-space laser demonstrations.)

If all the receiver gets is clicks, how should the data be put on the light? On photon-starved links the answer is usually [[pulse-position-modulation|pulse-position modulation]] (PPM). Time is cut into frames of $M$ slots, and in each frame the transmitter puts one short, bright pulse in exactly one slot. Which slot it chose is the message. There are $M$ possible choices, so the position carries $\log_2 M$ bits: with 8 slots, numbered from 0, a pulse in slot 5 means 101, which is 5 written in binary. This suits a photon counter, because the whole frame's light is packed into one slot, so even a few photons there stand out against slots that should hold none. The receiver counts photons in every slot of the frame and picks the one with the most, as in the drawing.

::figure[Pulse-position modulation with eight slots per frame. The slot that holds the pulse carries three bits; the receiver picks the slot with the most photon counts, so a stray dark count in an empty slot does no harm unless it outnumbers the pulse.]{src="figures/optical-comms-ppm.svg" alt="Pulse-position modulation with 8 slots per frame. Time runs to the right. In the first frame the single pulse sits in slot 5, which encodes the bits 101; in the second it sits in slot 2, encoding 010. Each pulse delivers a few detected photons, shown as dots; a stray dark count appears in an empty slot. The receiver picks the slot with the most counts, so each pulse carries log2 8 = 3 bits."}

How fast does it go? With slot width $T_s$ a frame lasts $MT_s$, and each frame delivers one pulse carrying $\log_2 M$ bits, so the bit rate is the bits per frame over the time per frame. And the $n_s$ detected photons of that one pulse are shared among its $\log_2 M$ bits:

$$R_b = \frac{\log_2 M}{M\,T_s}, \qquad n_b = \frac{n_s}{\log_2 M},$$

where $n_s$ is the mean number of detected photons per pulse.

Look at the second one first. Going from 4-PPM to 64-PPM raises the bits per pulse from 2 to 6, so the same photons per pulse now carry three times as many bits, and the photons per bit fall to a third. On a link that's starved of photons, that's exactly what we want. The first one says what it costs. For a given bit rate the slots have to tick $M/\log_2 M$ times as fast as the bits go out, which is twice as fast for 4-PPM and nearly eleven times as fast for 64-PPM, and if the electronics can't keep up, the data rate falls.

So we're spending bandwidth to save energy, the trade we met in the [power-limited regime of the Shannon capacity](lesson:channel-capacity). There the capacity was $C = B\log_2(1 + S/N)$, with a noise power $N = N_0B$ that grows with the bandwidth, and a link short of signal could get by on less energy per bit by spreading over more bandwidth, down to the [[shannon-limit]]. Combined with a strong [error-correcting code](lesson:error-correction), PPM lets a deep-space link work at roughly one to a few photons per bit.

```problem
id: ppm-rate
level: 2
params:
  M: {choice: [4, 16, 64, 256]}
  Ts: {choice: [0.5, 1, 2, 5]}
derived:
  bits: log2(M)
  rate: bits / (M * Ts * 1e-9) / 1e6
prompt: |
  A laser link uses ${{M}}$-ary pulse-position modulation with a slot width of ${{Ts}}\,\text{ns}$, one pulse per frame, and no guard time. What is the raw bit rate in Mbit/s?
answer: rate
unit: Mbit/s
hints:
  - A frame lasts $M$ slots. How many bits does one pulse position carry?
solution: |
  One pulse can sit in any of ${{M}}$ slots, so it carries $\log_2 {{M}} = {{bits}}$ bits per frame.

  The frame is ${{M}}$ slots long, so it lasts ${{M}}\times{{Ts}}\,\text{ns}$.

  The bit rate is the bits per frame over the time per frame:

  $$R_b = \frac{ {{bits}} }{ {{M}}\times{{Ts}}\times10^{-9}\,\text{s}} = {{rate:3}}\,\text{Mbit/s}$$

  A bigger $M$ with the same slot width lowers the rate, but each bit then costs fewer photons.
```

## Weather, diversity and where it flies

Between a satellite and the ground the light has to get through the air. In clear air at 1,550 nm it loses only a little. Turbulence makes some trouble: pockets of air at slightly different temperatures bend the light by slightly different amounts, so the received power flickers (scintillation) and the beam wanders about, and adaptive optics and fast receivers deal with that. Clouds are another matter. A cloud blocks the beam completely, and nothing deals with an overcast sky.

So instead of fighting the cloud we go around it, with several [[optical-ground-station]] sites spaced far enough apart that their weather is largely independent. If each site is clear with probability $p$, it's clouded out with probability $1 - p$, and if the $N$ sites really are independent, the chance that all of them are clouded out at once is the product, $(1-p)^N$. The link is available unless that happens, so the probability that at least one site is clear is

$$A = 1 - (1-p)^N.$$

With sites that are each clear 60% of the time, one site gives 60%, and three give $1 - 0.4^3 = 93.6\%$. NASA's Laser Communications Relay Demonstration (LCRD), a relay in geostationary orbit, is publicly described as working with ground stations in two different states, California and Hawaii, for just this reason. The independence is optimistic, though. Weather systems span hundreds of kilometers, so two sites in the same region tend to cloud over together, and real planners choose sites in different weather regimes.

```problem
id: site-diversity
level: 2
params:
  p: {range: [0.5, 0.75], step: 0.05}
  N: {int: [2, 6]}
derived:
  A: 100 * (1 - (1 - p) ^ N)
prompt: |
  A single optical ground station has a clear sky ${{p}}$ of the time. Assuming independent weather at each of ${{N}}$ such stations, what is the probability, in percent, that at least one is clear?
answer: A
unit: "%"
tolerance: 0.01
hints:
  - Find the probability that every station is clouded out, then subtract it from 1.
solution: |
  One station is blocked with probability $1 - {{p}}$. The weather at each is independent, so the chance that all ${{N}}$ are blocked at once is the product of ${{N}}$ such factors, $(1-{{p}})^{ {{N}} }$, and the link is up whenever that doesn't happen:

  $$A = 1 - (1-{{p}})^{ {{N}} } = {{A}}\,\%$$

  The first few extra stations give most of the availability. Reaching "five nines" takes many more, and real correlation in the weather makes it harder still.
```

Above the atmosphere none of this applies. An [[inter-satellite-link]] has no clouds and no turbulence in the way, only vacuum and geometry, and that's where lasers have become routine. As publicly described, the satellites of Starlink, the largest low-orbit broadband constellation, carry optical terminals linking each one to its neighbors, at rates of the order of 100 Gbit/s per link in the newer designs and over distances of a few thousand kilometers. Take its first [[orbital-shell|shell]], 72 orbital planes with 22 satellites in each, at 550 km. Each orbit has a circumference of $2\pi \times (6{,}371 + 550)\,\text{km} \approx 43{,}500\,\text{km}$, and shared among 22 satellites that puts neighbors in the same plane about 1,980 km apart along the orbit, or 1,970 km in the straight line the laser crosses. Run the budget from the start of the lesson for 0.5 W and 10 cm telescopes at that range, and the spot is only about 40 m across when it arrives, and the receiver gets about 500 photons per bit at 100 Gbit/s before other losses. That's many times what a receiver needs, so margin isn't the difficulty here. Pointing is: thousands of terminals, holding on to partners that, in neighboring planes, move at hundreds of meters per second relative to them, for years on end.

In deep space the photons are scarce again. NASA's Deep Space Optical Communications experiment (DSOC), flown on the Psyche spacecraft, publicly reported laser downlinks of hundreds of Mbit/s from tens of millions of kilometers, with a flight telescope of roughly 20 cm and the 5 m Palomar telescope as the receiver, and lower rates at greater distances. The scaling that matters comes straight out of our budget: the received power goes as $1/w^2 = 1/(\theta R)^2$, and at a fixed number of photons per bit the rate follows the power, so $R_b \propto 1/R^2$. NASA described the goal as roughly ten to a hundred times the data rate of radio for comparable mass and power.

```problem
id: optical-vs-radio-self
type: self
level: 2
prompt: |
  List two advantages and two difficulties of an optical link compared with a radio link of the same terminal size, and say which of them the beam divergence $\theta \approx \lambda/\pi w_0$ explains.
rubric:
  - Advantages follow from the short wavelength, such as far higher antenna gain for the same aperture, smaller or lighter terminals, and more bandwidth
  - Difficulties include pointing a beam of microradians, point-ahead, and clouds and turbulence in the atmosphere
  - The narrow beam explains both the gain advantage and the pointing difficulty, which are consequences of the same fact
solution: |
  The advantages are gain and bandwidth. Because $\theta \propto \lambda$, an aperture of the same size makes a beam tens of thousands of times narrower, and the gain goes as $1/\theta^2$, so it's larger by the square of that: about 90 dB at X-band, nearly a factor of a billion. Optical carriers also have an enormous usable bandwidth, and the extra gain lets the terminals be smaller and lighter for a given rate.

  The difficulties are pointing, point-ahead and weather. A beam a few microradians wide has to be held on a moving partner and aimed ahead of where that partner appears to be, and the atmosphere can block it entirely.

  The narrow divergence accounts for both the gain and the pointing problem. The beam is bright because it's narrow, and for the same reason it's hard to aim.
```

:::recap
- An optical link is an ordinary link budget with $G_t \approx 8/\theta^2$. The received power is $\eta P_t\,2A_r/(\pi\theta^2R^2)$, best counted in photons per bit, $n_b = P_r/(h\nu R_b)$.
- The beam is a few kilometers wide at the Moon's distance, and a pointing error costs $8.7(\delta/\theta)^2$ dB. Pointing, acquisition and tracking close the loop with a beacon and a fast steering mirror.
- The transmitter must aim ahead of the partner's apparent position by $2v_\perp/c$, about 50 µrad in LEO, several beam widths.
- At a few photons per bit, detection is photon counting. PPM puts $\log_2 M$ bits on the position of a pulse and trades bandwidth for photon efficiency.
- Clouds are handled with ground-station diversity, $A = 1-(1-p)^N$. Between satellites there is no atmosphere, which is why laser crosslinks are already routine in broadband constellations. From deep space, optical links are at the stage of demonstrations.
:::
