---
id: laser-physics
title: How Lasers Work
summary: Stimulated emission, population inversion and a pair of mirrors, and why together they produce an extraordinarily narrow beam.
minutes: 95
prereqs:
  - em-waves
  - antennas
exercises:
  - em-waves
  - antennas
objectives:
  - Distinguish absorption, spontaneous emission and stimulated emission, and say from Einstein's relations why no lamp amplifies light
  - Explain why population inversion needs at least three levels, and work out what it takes to reach it
  - Work out a cavity's threshold and the frequencies it allows, and read both from a laser's behavior
  - Compute the divergence and spot size of a Gaussian beam near and far, and choose a telescope for a distance
practice:
  - fill-the-upper-level
  - pump-readings
  - one-mode
  - suppliers-spot
  - best-telescope
  - radio-vs-laser-gain
  - just-use-a-lamp
terms:
  - laser
  - stimulated-emission
  - population-inversion
  - optical-cavity
  - coherence
  - gaussian-beam
  - diffraction-limit
  - beam-divergence
  - gain-medium
notes: "Physics background, so go a level deeper than the radio lessons: Einstein A/B in a :::derivation, the three/four-level argument, threshold from round-trip gain. Key engineering number: a 10 cm telescope at 1550 nm gives about 10 microradians, against degrees for radio. Widget laser-pump-threshold. No Gaussian-beam widget (figure budget); the beam is handled by the worked example and problems."
---

Say a spacecraft at the Moon's distance wants to put 0.5 W of light onto a receiver on the Earth, 384,000 km away. With a flashlight and a lens, the best it could do is smear that half watt over a disk many thousands of kilometers across, and a receiver anywhere inside the disk would catch almost none of it. Send the same half watt from a laser, out through a telescope about the size of a coffee mug, and most of it lands inside a circle about 8 km wide.

Both are light, in the same band of wavelengths, and the laser doesn't have to put out any more power. What it has is *order*. A [[laser]] makes enormous numbers of photons that are exact copies of one another, and a beam made of copies spreads only as much as diffraction forces it to, which from a mug-sized telescope is about ten millionths of a radian. We'll check that number at the end, and the [next lesson](lesson:optical-comms) builds a communications link on it.

## Three things an atom can do with a photon

Take an atom with two energy levels, $E_1$ below and $E_2$ above, separated by $E_2 - E_1 = h\nu$. (Or a molecule, or the electrons in a semiconductor: anything with two levels and a gap.) A photon of frequency $\nu$ (the $f$ of the radio lessons; optics writes it $\nu$) has exactly the energy to bridge that gap, and there are three things that can happen between it and the atom.

Two of them you know. An atom in the lower level can swallow the photon and jump up, which is *absorption*. An atom in the upper level will, sooner or later, drop down on its own and throw out a photon, at a random moment, in a random direction and with a random phase. That's *spontaneous emission*. It goes on at a rate $A_{21}$ per atom whether there's any light around or not, and it's how a candle, a light bulb and the Sun make their light.

The third is the odd one. A photon of frequency $\nu$ going past an atom in the upper level can make it drop, and the photon the atom gives off is a copy of the one going past: the same frequency, the same phase, the same direction and the same polarization. One photon goes in and two identical photons come out. This is [[stimulated-emission|stimulated emission]], and a laser depends on it entirely, because it amplifies light by copying it.

Einstein predicted it in 1917, by thinking about atoms sitting in a hot box. His argument is worth following, because it fixes how all three rates are related to one another without any quantum mechanics.

:::derivation[Einstein's A and B coefficients]
Let $N_1$ and $N_2$ be the numbers of atoms in the two levels, and $\rho(\nu)$ the energy density of the light around them, per unit frequency. I'll also need the degeneracies $g_1$ and $g_2$, the number of distinct quantum states that share each energy, because in the end it's the population per state that matters. Now count what fills and empties the upper level. Spontaneous emission empties it in proportion to the atoms up there, stimulated emission in proportion to those atoms *and* to the light, and absorption fills it in proportion to the atoms down below and the light:

$$\frac{dN_2}{dt} = -A_{21}N_2 \;-\; B_{21}\,\rho\,N_2 \;+\; B_{12}\,\rho\,N_1$$

where the $A$ and the two $B$s are properties of the atom alone. What we want to know is how they're related.

Einstein's idea was to put the atoms in a closed box at temperature $T$ and wait. Once everything has settled, the populations stop changing and $dN_2/dt = 0$. Move the spontaneous term to the other side and collect the two terms that have $\rho$ in them:

$$A_{21}N_2 = \rho\,(B_{12}N_1 - B_{21}N_2)$$

Divide by the bracket, then divide top and bottom by $B_{21}N_2$, and we have the field that's in balance with the atoms:

$$\rho = \frac{A_{21}/B_{21}}{(B_{12}/B_{21})(N_1/N_2) - 1}.$$

But in equilibrium we know two more things. Boltzmann's law says how the atoms share themselves between the levels, $N_1/N_2 = (g_1/g_2)\,e^{h\nu/kT}$, with more of them in the lower one. And Planck's law says what light fills a box at temperature $T$:

$$\rho = \frac{8\pi h\nu^3}{c^3}\,\frac{1}{e^{h\nu/kT}-1}.$$

Put Boltzmann's ratio into our expression and it becomes

$$\rho = \frac{A_{21}/B_{21}}{(g_1B_{12}/g_2B_{21})\,e^{h\nu/kT} - 1}$$

which already has Planck's shape, a constant over an exponential minus one. The two have to agree at *every* temperature, and the only thing in either of them that knows the temperature is the exponential. So the number multiplying the exponential must be exactly 1, or the two would come apart as $T$ changed, and once it is, the numerators have to be equal as well. That's possible only if

$$g_1 B_{12} = g_2 B_{21}, \qquad \frac{A_{21}}{B_{21}} = \frac{8\pi h \nu^3}{c^3}.$$

The first says that absorption and stimulated emission are the same process run in opposite directions, equally strong per state: an excited atom is exactly as easy to knock down as an unexcited one is to lift up. The second says that spontaneous emission gains on stimulated emission as the frequency rises, as $\nu^3$. At short wavelengths the excited atoms empty themselves before any light can stimulate them, and that's a large part of why X-ray lasers are so hard to build. Finally, divide Planck's $\rho$ by $A_{21}/B_{21}$. The $8\pi h\nu^3/c^3$ cancels, and what's left is the ratio of the stimulated rate to the spontaneous rate in thermal light,

$$\frac{B_{21}\rho}{A_{21}} = \frac{1}{e^{h\nu/kT}-1}.$$
:::

So in thermal light, stimulated emission goes on at $1/(e^{h\nu/kT}-1)$ times the rate of spontaneous emission, and that ratio deserves a number. A photon at 1,550 nm, the wavelength of telecom lasers, carries $h\nu = 0.80\,\text{eV}$, and at room temperature $kT = 0.026\,\text{eV}$. So $h\nu/kT \approx 31$, and the ratio is about $e^{-31} \approx 3\times10^{-14}$. Turn that over: at room temperature an excited atom is some $10^{13}$ times more likely to emit on its own than to be stimulated. Heat the source up to a lamp filament's 3,000 K or so and the ratio at this wavelength climbs, but only to a few percent, because $h\nu$ is still three times $kT$. So the light of a hot filament is almost all spontaneous, random in phase and going every which way, with the stimulated part swamped.

```problem
id: photon-energy
level: 1
params:
  lam: {choice: [532, 808, 850, 1064, 1550]}
  cl: 299792458
derived:
  E: h_planck * cl / (lam * 1e-9) / q_e
prompts:
  - |
    What is the energy, in electron-volts, of a photon of wavelength ${{lam}}\,\text{nm}$?
  - |
    A laser emits at ${{lam}}\,\text{nm}$. Find the energy of one of its photons in eV.
answer: E
unit: eV
hint: Use $E = hc/\lambda$, or the handy shortcut $E\,[\text{eV}] \approx 1{,}240 / \lambda\,[\text{nm}]$.
solution: |
  A photon's energy is $h\nu$, and its frequency is $c/\lambda$, so with the wavelength in meters

  $$E = \frac{hc}{\lambda} = \frac{6.626\times10^{-34} \times 2.998\times10^{8}}{ {{lam}}\times10^{-9}}\,\text{J}$$

  That's in joules. One electron-volt is $1.602\times10^{-19}\,\text{J}$, so dividing by that gives $E = {{E:3}}\,\text{eV}$. The shortcut gets there in one line: $1{,}240/{{lam}} = {{E:3}}$.
```

```problem
id: thermal-stimulated-fraction
level: 2
params:
  lam: {range: [1000, 3000], step: 250}
  T: {range: [3000, 6000], step: 500}
  cl: 299792458
derived:
  x: h_planck * cl / (lam * 1e-9 * kB * T)
  pct: 100 / (exp(x) - 1)
prompt: |
  A hot body at ${{T}}\,\text{K}$ is glowing. For radiation at ${{lam}}\,\text{nm}$, what is the rate of stimulated emission as a percentage of the rate of spontaneous emission, $B_{21}\rho/A_{21}$, in the thermal field at that temperature?
answer: pct
unit: "%"
hints:
  - Use $B_{21}\rho/A_{21} = 1/(e^{h\nu/kT}-1)$, with $h\nu = hc/\lambda$.
solution: |
  Everything depends on how the photon energy compares with $kT$, so work that out first:

  $$\frac{h\nu}{kT} = \frac{hc}{\lambda k T} = \frac{6.626\times10^{-34} \times 2.998\times10^{8}}{ {{lam}}\times10^{-9} \times 1.3806\times10^{-23} \times {{T}} } \approx {{x:4}}$$

  Then Einstein's ratio for thermal light is

  $$\frac{B_{21}\rho}{A_{21}} = \frac{1}{e^{ {{x:4}} } - 1} \approx {{pct:3}}\,\%$$

  That's a long way from the $3\times10^{-14}$ we found at room temperature: hot enough, and at long enough wavelengths, $h\nu/kT$ drops to a few or even below 1, and the stimulated rate stops being negligible. It still can't make a laser. In thermal equilibrium the lower level is always the fuller one per state, so absorption always outruns stimulated emission and the light is never amplified.
```

## Getting more atoms up than down

Send a beam of light at frequency $\nu$ through a slab of these atoms, with $N_2$ of them in the upper level and $N_1$ in the lower. Atoms in the upper level copy its photons, at a rate proportional to $B_{21}N_2$, and atoms in the lower level swallow them, at a rate proportional to $B_{12}N_1$, where the two $B$s are Einstein's coefficients for stimulated emission and for absorption. (Spontaneous emission adds a little too, but in every direction, so hardly any of it joins the beam.) Whether the beam grows depends on the difference. Use Einstein's first relation, $g_1B_{12} = g_2B_{21}$ (the $g$s count the quantum states in each level), to swap $B_{12}$ for $(g_2/g_1)B_{21}$, and $B_{21}g_2$ comes out as a common factor:

$$
\begin{aligned}
B_{21}N_2 - B_{12}N_1 &= B_{21}N_2 - \frac{g_2}{g_1}B_{21}N_1 \\
&= B_{21}\,g_2\left(\frac{N_2}{g_2} - \frac{N_1}{g_1}\right)
\end{aligned}
$$

So the net gain is proportional to

$$\frac{N_2}{g_2} - \frac{N_1}{g_1}.$$

To amplify light we need more atoms up than down, counted per state. That's a [[population-inversion]], and it's the opposite of what matter does when it's left alone. In thermal equilibrium the Boltzmann factor always keeps the lower level fuller, which is why light going through ordinary matter is absorbed rather than amplified.

How do we get the atoms up there, then? The obvious thing is to shine light on them.

:::think
Take a two-level system with equal degeneracies, so that the two $B$s are equal, and pump it with light at the transition frequency. The light lifts each atom in the lower level at a rate $W = B_{12}\rho$ per second, so a brighter pump has a bigger $W$. Leave it on until the two populations settle. What's their ratio?

```formula
lhs: \frac{N_2}{N_1}
answer: W / (W + A)
vars: [W, A]
symbols: {A: "A_{21}"}
catch:
  - answer: W / A
    say: You've let the excited atoms come down by themselves. What else is the pump light doing to them?
  - answer: (W + A) / W
    say: That's the lower level over the upper one.
  - answer: "1"
    say: That's where it's heading when the pump is enormous. What is it for an ordinary one?
```

---

The light that lifts atoms also drives stimulated emission, and with equal $B$s it knocks each excited atom down at the same rate $W$. Spontaneous emission takes them down at $A_{21}$ besides. Once things have settled, as many go up each second as come down:

$$W N_1 = (W + A_{21})\,N_2 \qquad\Longrightarrow\qquad \frac{N_2}{N_1} = \frac{W}{W + A_{21}}$$

Now turn the pump up as hard as you like. $W$ swamps $A_{21}$ and the ratio creeps up toward one, and it never gets past it. Near one the rates up and down balance, and the medium is transparent, letting the light through without absorbing it, but it never amplifies. However good the pump, a two-level system can't lase.
:::

The way out is to pump on one transition and lase on another, so that the light doing the lifting isn't also the light knocking atoms back down. That takes at least a third level, and two arrangements matter.

In a *three-level* laser the pump lifts atoms from the ground state $E_0$ up to a broad band of levels $E_3$. From there the atoms fall quickly, without giving off light, into a level $E_2$ that holds on to them for a long time, microseconds to milliseconds (a *metastable* level). The laser transition is $E_2 \to E_0$, all the way back down to the ground state, and that's the trouble with this design. The ground state is where nearly every atom starts, so before there's any inversion at all, more than half of all the atoms have to be lifted out of it, and that takes a great deal of pump power. It works, though. The first laser, Maiman's ruby laser of 1960, was built this way.

A *four-level* laser adds one more level, $E_1$, a little above the ground state. The laser transition is now $E_2 \to E_1$, and an atom that lands in $E_1$ drops on into $E_0$ almost at once. So the lower laser level is essentially always *empty*, any atoms at all in $E_2$ make an inversion, and the pump has far less to do before the laser starts. Neodymium lasers, at 1,064 nm, work this way. The drawing sets the two schemes side by side, with dots for the atoms in each level.

Semiconductor lasers, which include the diodes near 1,550 nm that carry telecom traffic, reach inversion differently, with a current that drives electrons and holes into a junction. The principle is the same, though: the pump fills a state, and the light drains it.

::figure[Three-level and four-level lasers. Orange is the laser transition, blue the pump, and the dashed arrows are fast decays that give off no light. Ending the laser transition on an empty level $E_1$ instead of the full ground level is what lowers the threshold.]{src="figures/laser-physics-levels.svg" alt="Energy-level diagrams of a three-level and a four-level laser. In both, a pump lifts atoms from the ground level E0 to a broad band E3, from which they drop quickly without emitting light to a long-lived level E2. In the three-level laser the laser transition ends on the ground level, so more than half the atoms must be lifted before E2 holds more than E0. In the four-level laser it ends on E1, which drains at once to the ground and stays empty, so a few atoms in E2 already make an inversion."}

Here's a four-level laser you can pump yourself. As you turn the pump up, the upper laser level fills in step with it, and all that comes out is a faint glow. Then, at one particular pump rate, it stops filling, and every extra bit of pumping goes into laser light instead. That pump rate is the threshold, and the mirrors, which come next, are what set it.

::widget{name="laser-pump-threshold"}

```problem
id: two-level-self
type: self
level: 2
quick: true
prompt: |
  In two or three sentences, explain why a two-level atomic system can never act as a laser medium when it is pumped by light at the transition frequency, and what a four-level scheme changes.
rubric:
  - Absorption and stimulated emission are equally strong, so pumping can at best equalize the two populations
  - Without a population inversion there is no net gain, only transparency
  - A four-level scheme empties the lower laser level quickly, so any population in the upper level is an inversion
solution: |
  Light at frequency $\nu$ drives absorption and stimulated emission equally hard; that's Einstein's result, $g_1B_{12} = g_2B_{21}$. So pumping that way can at best bring the populations per state level with each other, $N_2/g_2 = N_1/g_1$, and there it stops. The medium is transparent, but it has no gain.

  A third level lets the pump work on a *different* transition from the laser transition. In a four-level system the lower laser level drains almost at once into the ground state and stays empty, so even a small population in the upper level is an inversion, and the threshold is low to match.
```

```problem
id: fill-the-upper-level
level: 1
params:
  dia: {choice: [6, 8, 10]}
  len: {range: [40, 80], step: 10}
  x: {choice: [10, 15, 20, 25, 30]}
  lam: {choice: [410, 550]}
derived:
  V: pi * (dia / 2000) ^ 2 * len / 1000
  Nt: 1.6e25 * V
  up: (1 + x / 100) / 2
  uppct: 100 * up
  N2: up * Nt
  Eph: h_planck * 299792458 / (lam * 1e-9)
  E: N2 * Eph
  four: x / 100 * Nt * Eph
  fold: E / four
prompt: |
  This one is half done, and you finish it.

  The first laser was a rod of ruby inside a coiled flash lamp. Its light comes from chromium atoms, about $1.6\times10^{25}$ of them in each cubic meter, and it's a three-level laser, so the light ends on the ground state. Take a rod ${{dia}}\,\text{mm}$ across and ${{len}}\,\text{mm}$ long. With its mirrors, it starts to lase once the upper level holds more atoms than the ground state by ${{x}}\%$ of all the atoms in the rod. (Take the two levels to have equal degeneracies.)

  The flash is over so quickly that no excited atom has time to fall back. Every photon the rod absorbs, at ${{lam}}\,\text{nm}$, puts one atom in the upper level. How many joules of light does the rod have to absorb?

  **First,** the rod's volume is ${{V:3}}\,\text{m}^3$, so there are ${{Nt:4}}$ chromium atoms in it.

  **Second,** nothing stays in the pump band for long, so every atom is either in the ground state or in the upper level: $N_1 + N_2 = {{Nt:4}}$.

  **Third,** write down what the laser needs of $N_2 - N_1$, find $N_2$, and turn it into energy.
answer: E
unit: J
tolerance: 0.03
hints:
  - You have the sum of the two populations, and their difference. Add the two equations.
  - It takes one pump photon for each atom in the upper level, and a photon carries $hc/\lambda$.
solution: |
  The laser needs $N_2 - N_1$ to be ${{x}}\%$ of the total. Add that to $N_1 + N_2$, which is all of it, and $N_1$ drops out:

  $$2N_2 = (1 + {{x}}/100) \times {{Nt:4}} \qquad\Longrightarrow\qquad N_2 \approx {{N2:4}}$$

  That's ${{uppct}}\%$ of the atoms. Each one took a photon of energy $hc/\lambda = {{Eph:4}}\,\text{J}$, so the rod has to absorb

  $$ {{N2:4}} \times {{Eph:4}} \approx {{E:3}}\,\text{J}$$

  Most of that is spent before there's any inversion, just on getting half of the atoms out of the ground state. If the laser light ended on an empty level instead, the same inversion would take ${{x}}\%$ of the atoms and ${{four:3}}\,\text{J}$, which is ${{fold:2}}$ times less.
```

## The cavity and the threshold

An inverted medium is an amplifier: light goes in and more light comes out. But we want a source, something that makes light by itself, and the way to turn an amplifier into a source is to feed some of its output back into its input. It's what makes a microphone howl when it's held too near its own loudspeaker. For light, the feedback is a pair of mirrors facing each other with the gain medium between them, the [[optical-cavity]].

Light running exactly along the axis bounces back and forth, through the [[gain-medium]] again and again, and gets multiplied on every pass. Light going even slightly off the axis walks sideways a little on each bounce and soon leaves through the side. So the cavity keeps one direction and throws the rest away.

It keeps only certain frequencies, too. After a round trip a wave is back where it started, and it adds to itself only if it comes back in step, which needs a whole number of half-wavelengths to fit between the mirrors, $L = q\lambda/2$ with $q$ a whole number. A wave that doesn't fit comes back out of step and, over many trips, cancels itself. Put $\lambda = c/\nu$ and solve for the frequency, $\nu_q = qc/2L$. Neighboring values of $q$ differ by one, so these allowed frequencies, the *longitudinal modes*, are evenly spaced by

$$\nu_{q+1} - \nu_q = \frac{c}{2L}$$

for an empty cavity of length $L$. For a 10 cm cavity that's $3\times10^8/0.2$, or 1.5 GHz between modes. Depending on the medium, its band of gain covers a few of them or a great many.

::figure[A laser cavity. The light inside is a standing wave with a whole number of half-wavelengths between the mirrors. It goes through the pumped gain medium twice on each round trip, and the small fraction that leaks out through the right-hand mirror is the beam.]{src="figures/laser-physics-cavity.svg" alt="A laser cavity: a fully reflecting mirror R1 on the left and a slightly leaky mirror R2 on the right, a distance L apart, with a gain medium between them that a pump excites from below. The light inside is a standing wave with a whole number of half-wavelengths between the mirrors. One round trip multiplies its intensity by R1 R2 e to the 2 gamma L; the light that leaks through R2 is the output beam."}

How much gain is enough? Follow some light once around the cavity in the drawing, starting at one of the mirrors.

:::think
The mirrors have reflectivities $R_1$ and $R_2$, and the gain medium fills the whole length $L$ between them. On one pass its gain multiplies the intensity by $e^{\gamma L}$, where $\gamma$ is the gain coefficient per meter. The medium also scatters and absorbs a little, and that multiplies the intensity by $e^{-\alpha L}$. At what $\gamma$ does the light come back from one round trip exactly as strong as it left? And what happens above and below that value?

```formula
lhs: \gamma_{th}
answer: alpha + ln(1 / (R1 * R2)) / (2 * L)
vars: [alpha, L, R1, R2]
symbols: {alpha: \alpha, R1: R_1, R2: R_2}
catch:
  - answer: ln(1 / (R1 * R2)) / (2 * L)
    say: That pays for the mirrors. The medium takes some of the light too.
  - answer: alpha + ln(1 / (R1 * R2)) / L
    say: How many times does the light go through the medium on its way around?
  - answer: alpha + ln(R1 * R2) / (2 * L)
    say: Check the sign. A mirror that reflects less than all of the light should make the threshold higher.
```

---

On one round trip the light goes through the medium twice, picking up a factor $e^{(\gamma - \alpha)L}$ each way, and meets each mirror once, keeping a fraction $R_1$ at one and $R_2$ at the other. So the round trip multiplies its intensity by $R_1R_2\,e^{2(\gamma - \alpha)L}$, and the light just sustains itself when that's exactly 1. Take the logarithm of both sides, $\ln(R_1R_2) + 2(\gamma - \alpha)L = 0$, and solve for $\gamma$:

$$\gamma_{th} = \alpha + \frac{1}{2L}\ln\frac{1}{R_1R_2}$$

The gain has to cover what the medium loses in each meter, plus the mirrors' loss spread over the $2L$ of a round trip. In a clear medium $\alpha$ is small and the second term is nearly all of it.

Below $\gamma_{th}$ every round trip loses a little, and any light dies away. Above it every round trip gains, and the light would grow without limit, except that it can't. Strong light stimulates atoms down faster than the pump can lift them back up, so it eats into the inversion, and the gain, which is proportional to the inversion, falls. It falls until it's back at exactly $\gamma_{th}$, where the light neither grows nor shrinks. So a laser running steadily sits right at threshold gain, however hard it's pumped. That's the clamping you saw when you pumped the laser in the figure, where the upper level stopped filling.
:::

Look at what's in that threshold. The logarithm is there because the gain compounds along the path, multiplying as it goes, while each mirror takes away a fixed fraction. Mirrors that hold on to more of the light, with $R_1R_2$ closer to 1, need less gain, and a longer medium spreads the same mirror loss over more meters. With good mirrors it isn't much: for $R_1 = 0.999$, $R_2 = 0.95$, $L = 0.1\,\text{m}$ and no loss in the medium, $\gamma_{th} = \ln(1/0.949)/0.2\,\text{m} = 0.26\,\text{m}^{-1}$, so the light only has to grow by about 2.6% on each pass through the 10 cm of medium.

The gain is proportional to the inversion, so a threshold gain means a threshold inversion, and since it's the pump that holds the inversion up, it means a threshold pump power. Below it the laser only glows faintly with spontaneous emission. Above it the inversion can't rise any further, so each extra watt of pump goes into laser light instead, with an efficiency that depends on the design. The light gets out through one of the mirrors, which is made a little leaky on purpose ($R_2 < 1$), and that leak is the beam.

```problem
id: threshold-gain
level: 2
params:
  R1: 0.999
  R2: {range: [0.90, 0.99], step: 0.01}
  Lcm: {range: [5, 50], step: 5}
derived:
  Lm: Lcm / 100
  g: ln(1 / (R1 * R2)) / (2 * Lm)
prompt: |
  A laser cavity of length ${{Lcm}}\,\text{cm}$ has mirror reflectivities $R_1 = {{R1}}$ and $R_2 = {{R2}}$, and no other losses. What gain coefficient $\gamma$ (per meter, for intensity) does it need to reach threshold?
answer: g
unit: 1/m
hints:
  - Set the round-trip factor $R_1R_2e^{2\gamma L}$ equal to 1.
solution: |
  On one round trip the light passes through the medium twice and meets each mirror once, so at threshold the round-trip factor is exactly 1. Take the logarithm and solve for $\gamma$:

  $$e^{2\gamma L} = \frac{1}{R_1R_2} \quad\Longrightarrow\quad \gamma_{th} = \frac{1}{2L}\ln\frac{1}{R_1R_2}$$

  With the cavity length in meters,

  $$\gamma_{th} = \frac{1}{2\times{{Lm}}}\ln\frac{1}{ {{R1}}\times{{R2}} } = {{g:3}}\,\text{m}^{-1}$$

  A shorter cavity or a leakier output mirror would raise this. The shorter cavity has less gain medium to make up the same mirror loss, and the leakier mirror loses more on every round trip.
```

```problem
id: pump-readings
level: 2
params:
  Pt: {range: [3, 7], step: 0.5}
  s: {range: [0.3, 0.5], step: 0.02}
  a: {range: [1, 2], step: 0.5}
  b: {range: [3, 4], step: 0.5}
  k: {choice: [-3, -2, -1.2, 1.2, 2, 3]}
derived:
  p1: Pt + a
  p2: p1 + b
  o1: round(s * a, 2)
  o2: round(s * (a + b), 2)
  dp: p2 - p1
  dO: o2 - o1
  slope: dO / dp
  more: (4 - o2) / slope
  need: p2 + more
  Pm: round(need + k, 1)
  spare: Pm - need
  thr: p1 - o1 / slope
prompt: |
  The laser for a deep-space terminal is on the bench. It's pumped by the light of a set of diodes, and so far it has been run at two settings.

  | Pump light | Laser light out |
  |:--:|:--:|
  | ${{p1}}\,\text{W}$ | ${{o1:.2f}}\,\text{W}$ |
  | ${{p2}}\,\text{W}$ | ${{o2:.2f}}\,\text{W}$ |

  The mission needs $4.00\,\text{W}$ out, and the diodes that will fly can give at most ${{Pm}}\,\text{W}$ of pump light. How much pump light would you have in hand? Make it negative if the diodes fall short.
answer: spare
unit: W
abs: 0.25
hints:
  - Divide output by pump for each row. Why don't the two rows agree?
  - Past the threshold, each extra watt of pump gives the same amount of extra laser light.
solution: |
  The output isn't proportional to the pump, and the table says so: the second row gives much more light for each watt than the first. A laser gives next to nothing until the pump reaches its threshold, and after that every extra watt adds the same amount. So it's the differences that matter. Between the two rows,

  $$\frac{ {{o2:.2f}} - {{o1:.2f}} }{ {{p2}} - {{p1}} } = \frac{ {{dO:.2f}} }{ {{dp}} } \approx {{slope:3}}\ \text{watts out for each extra watt of pump}$$

  From the second row we still need $4.00 - {{o2:.2f}}$ watts of light, and they cost $(4.00 - {{o2:.2f}})/{{slope:3}} \approx {{more:.2f}}\,\text{W}$ of pump. So the laser wants ${{p2}} + {{more:.2f}} = {{need:.2f}}\,\text{W}$, and the diodes give ${{Pm}}\,\text{W}$. That leaves about ${{spare:.1f}}\,\text{W}$.

  Run the line back down to no output and it crosses at ${{thr:.1f}}\,\text{W}$, which is the threshold. I'd have it measured again every so often through the ground tests. A mirror that gets dirty raises it, and you'd see that before you'd see anything on the mirror.
```

```problem
id: one-mode
level: 3
cases:
  - {crystal: "Nd:YAG", band: 120, n: 1.82, glo: 60, ghi: 160}
  - {crystal: "Nd:YAG", band: 160, n: 1.82, glo: 60, ghi: 160}
  - {crystal: "Nd:YVO₄", band: 250, n: 2.17, glo: 200, ghi: 500}
params:
  u: {range: [0, 1], step: 0.1}
  al: {choice: [0.2, 0.3, 0.4, 0.5]}
derived:
  g: round(glo + u * (ghi - glo), -1)
  Lm: 299792458 / (2 * n * band * 1e9)
  Lmm: Lm * 1000
  net: g - al
  arg: 2 * net * Lm
  rt: exp(arg)
  R2: 1 / (0.998 * rt)
  T: 100 * (1 - R2)
prompt: |
  You're designing the reference laser for a receiver, and it has to run at a single frequency. The plan is a tiny one: a chip of {{crystal}} with the two mirrors coated straight onto its faces, so the crystal is the whole cavity.

  - By the supplier's sheet, the crystal has gain over a band of frequencies ${{band}}\,\text{GHz}$ wide, light travels through it at $c/{{n}}$, and its loss coefficient is ${{al}}\,\text{m}^{-1}$.
  - Pumped as hard as it will stand, this one has a gain coefficient of ${{g}}\,\text{m}^{-1}$.
  - The back mirror reflects 99.8%.

  The light you can use is what gets out through the front mirror, so you'd like that mirror to let a good share of it through. But the laser has to start, and there must never be room in the band for two of the cavity's allowed frequencies. What's the most the front mirror may let through, in percent?
answer: T
unit: "%"
tolerance: 0.03
hints:
  - The length of the chip isn't given. What does each of the two requirements want of it?
  - The allowed frequencies are $c/2L$ apart in an empty cavity. The light here goes at $c/{{n}}$.
  - Once you have the length, one round trip has to bring the light back at least as strong as it left.
solution: |
  The length is missing, and the two requirements pull it opposite ways. A longer chip has more gain on each pass, so it can afford a leakier mirror. A shorter one has its allowed frequencies farther apart. So take the longest chip that still allows only one.

  In a crystal the light goes at $c/{{n}}$, so neighboring frequencies are $c/(2 \times {{n}}\,L)$ apart. That has to be at least as wide as the band:

  $$L = \frac{c}{2 \times {{n}} \times {{band}}\times10^{9}\,\text{Hz}} \approx {{Lmm}}\times10^{-3}\,\text{m}$$

  A chip ${{Lmm:2}}\,\text{mm}$ thick. Now the threshold. The crystal's own loss hardly counts in a chip this thin. It leaves a gain of ${{g}} - {{al}} = {{net}}\,\text{m}^{-1}$, and a round trip goes through the chip twice, so the light grows by

  $$e^{2 \times {{net}} \times {{Lmm}}\times10^{-3} } \approx {{rt:5}}$$

  The two mirrors may take all of that and no more, so $0.998 \times R_2 \times {{rt:5}} = 1$, which gives $R_2 \approx {{R2}}$. The front mirror may let through ${{T:3}}\%$.

  At exactly that figure the laser only just reaches threshold with the pump flat out. I'd order a mirror that lets through perhaps half as much, so that there's pump to spare for making light.
```

## Light that remembers its phase

What does all this copying buy a communications engineer? The photons in the beam are copies of one another, and so the light has [[coherence]]: it keeps a definite phase relation with itself over a long time, and across the whole width of the beam.

Take the time part first. How long the phase stays predictable depends on how pure the frequency is. No real light has exactly one frequency; it's spread over some small range, the linewidth $\Delta\nu$. Two parts of the light whose frequencies differ by $\Delta\nu$ may start out in step, but they slip one whole cycle against each other in a time $1/\Delta\nu$, and after that their phases have nothing to do with each other. So the light remembers its phase for roughly $1/\Delta\nu$, and in that time it travels a coherence length

$$\ell_c \approx \frac{c}{\Delta\nu}.$$

An LED, whose light is spread over tens of terahertz, has a coherence length of ten micrometers or so. A good telecom laser has a linewidth of 100 kHz, and $3\times10^8/10^5$ gives $\ell_c \approx 3\,\text{km}$.

Three kilometers of phase memory is what lets us treat light the way we treat radio. A receiver can beat the incoming light against a reference laser of its own and read off its phase, which is the optical counterpart of the [QPSK and QAM](lesson:modulation) of the radio lessons. The other half, coherence across the width of the beam, is what lets a laser beam be focused tightly and stay narrow.

## Why the beam is so narrow

So far the cavity has picked out one direction and a few frequencies. It picks out a shape as well. Give the cavity curved mirrors, which keep refocusing the light so it can't wander off the axis (a cavity that does this is called *stable*), and the simplest pattern of light it will hold, its lowest mode, has an intensity that falls off from the axis as a Gaussian. That shape comes from solving the wave equation for a beam that stays close to its axis, which I'm not going to do here, so we'll take the result and build on it. What comes out of the laser is a [[gaussian-beam]], with intensity

$$I(r) = I_0\,e^{-2r^2/w^2}$$

at a distance $r$ from the axis. A Gaussian has no edge, so the radius needs a convention, and the usual one is the radius $w$ at which the intensity has fallen to $1/e^2$, about 13.5%, of its value at the center. (Put $r = w$ and the exponent is $-2$.) Along its length the beam is narrowest at one place, its *waist*, where the radius is $w_0$.

How fast does it spread? We can guess. Light squeezed through an opening of width $a$ fans out into an angle of about $\lambda/a$; that's what a single slit does. A beam with a waist $w_0$ is light squeezed into a width of about $w_0$, so it ought to spread at an angle of order $\lambda/w_0$. That's right, and the Gaussian profile fixes the number in front. For the $1/e^2$ radius, the half-angle of the spread far from the waist, the [[beam-divergence]], is

$$\boxed{\theta = \frac{\lambda}{\pi w_0}}$$

and the factor our guess couldn't supply is the $1/\pi$.

That's the angle far away. Near the waist it can't be the whole story, because a beam fanning out along straight lines from the waist would have no width there at all, and this one has $w_0$. So there are two regimes. Close in, the width is the waist, $w_0$. Far out it's set by diffraction, $\theta z$, growing with the distance $z$ from the waist. The exact result for a Gaussian beam joins the two by adding their squares,

$$w^2 = w_0^2 + (\theta z)^2,$$

so the waist wins close in and diffraction wins far out.

:::think
At some distance $z_R$ the two terms are equal. Find it, from the waist and the wavelength.

```formula
lhs: z_R
answer: pi * w0 ^ 2 / lam
vars: [w0, lam]
symbols: {w0: w_0, lam: \lambda}
catch:
  - answer: lam / (pi * w0 ^ 2)
    say: Check the units. This is one over a length.
  - answer: w0 ^ 2 / lam
    say: Nearly. Put the whole divergence in, with its number.
  - answer: pi * w0 / lam
    say: That's one over the angle, so it has no units. You want a distance.
```

---

They're equal where $\theta z = w_0$, at a distance $z_R = w_0/\theta$. Put in $\theta = \lambda/\pi w_0$ and the $w_0$ on the bottom of the fraction comes up to the top:

$$z_R = \frac{\pi w_0^2}{\lambda}$$

It goes as the square of the waist, so a beam twice as wide stays together four times as far.
:::

Now write $\theta z$ as $w_0 z/z_R$ (since $\theta = w_0/z_R$), take $w_0^2$ out of both terms, and take the square root:

$$w(z) = w_0\sqrt{1 + (z/z_R)^2}, \qquad z_R = \frac{\pi w_0^2}{\lambda}.$$

The distance $z_R$ is called the *Rayleigh range*, and it's how far the beam stays about as narrow as its waist. At $z = z_R$ the square root is $\sqrt2$, so the radius has grown by 41% and the area has doubled. Far beyond it, for $z \gg z_R$, the 1 under the root hardly matters and the radius grows in a straight line, $w \approx \theta z$. The drawing shows the outline and its two straight asymptotes.

::figure[The outline of a Gaussian beam. Within a Rayleigh range of the waist it is nearly parallel; far away it spreads along straight lines through the waist at the half-angle $\theta = \lambda/\pi w_0$.]{src="figures/laser-physics-gaussian-beam.svg" alt="The outline of a Gaussian beam along its axis. At the waist its radius is w0. Within a Rayleigh range of the waist it stays nearly parallel, and one Rayleigh range away its radius has grown to the square root of 2 times w0. Far away the outline follows two straight lines through the waist, at the half-angle theta equal to lambda over pi w0, so the radius grows as theta z."}

That angle is the [[diffraction-limit]]. No beam of that wavelength and waist can spread less, and a real one, from imperfect optics, spreads more. If it puts you in mind of the uncertainty principle, it should, because the spread of directions in a beam is the Fourier transform of its field across the waist. The field (the square root of the intensity) goes as $e^{-x^2/w_0^2}$, so its transform goes as $e^{-k_x^2w_0^2/4}$, and the intensity at each angle, its square, as $e^{-k_x^2w_0^2/2}$. That falls to $1/e^2$ at $k_x = 2/w_0$, and a sideways wavenumber out of a total $k = 2\pi/\lambda$ is an angle $k_x/k = (2/w_0)(\lambda/2\pi) = \lambda/\pi w_0$, exactly the divergence. So a beam squeezed into a smaller space spreads over more directions, and turned around, that's the rule an engineer uses: to make a beam spread less, make it wider where it leaves, which means a bigger telescope.

```problem
id: rayleigh-range
type: expression
level: 1
vars: {w0: [0.005, 0.1], lam: [5.0e-7, 2.0e-6]}
prompt: |
  Write the Rayleigh range $z_R$ of a Gaussian beam in terms of its waist radius $w_0$ and its wavelength $\lambda$.
lhs: z_R
symbols: {w0: w_0, lam: \lambda}
catch:
  - {answer: w0^2 / lam, say: "Nearly. The divergence has a number in it as well."}
  - {answer: lam / (pi * w0), say: "That's the angle at which the beam spreads. You want the distance at which the spreading catches up with the waist."}
answer: pi * w0^2 / lam
answerTex: \frac{\pi w_0^2}{\lambda}
solution: |
  The Rayleigh range is where the diffraction spread $\theta z$ catches up with the waist, $z_R = w_0/\theta$, and it's the distance over which the area of the beam doubles. Put in $\theta = \lambda/\pi w_0$:

  $$z_R = \frac{\pi w_0^2}{\lambda}$$

  It goes as the *square* of the waist, so a beam 10 cm wide stays collimated 100 times farther than one 1 cm wide.
```

```problem
id: suppliers-spot
level: 3
params:
  w0: {range: [10, 14], step: 1}
  z: {range: [300, 600], step: 50}
  m: {choice: [1, 1, 1.2, 1.35, 1.5, 1.7]}
derived:
  tl: 1.55e-6 / (pi * w0 / 1000)
  tlu: tl * 1e6
  far: tlu * z / 1000
  w: round(sqrt(w0 ^ 2 + (m * far) ^ 2), 1)
  want: sqrt(w0 ^ 2 + far ^ 2)
  spread: sqrt(w ^ 2 - w0 ^ 2)
  tr: spread / z * 1000
  ratio: tr / tlu
  raw: 20 * log10(ratio)
  dB: if(m == 1, 0, raw)
prompt: |
  A supplier offers a small laser terminal for a satellite and says that its $1{,}550\,\text{nm}$ beam is as narrow as diffraction allows. You set it up at one end of a long tunnel. The beam is narrowest where it leaves the telescope, and you measure its radius there as ${{w0:.1f}}\,\text{mm}$. On a card ${{z}}\,\text{m}$ down the tunnel the radius is ${{w:.1f}}\,\text{mm}$. (Both are radii to $1/e^2$. An imperfect beam widens by the same law as a perfect one, only with a larger angle.)

  In use the partner will be thousands of kilometers away. How many decibels dimmer will the middle of the spot be there than the supplier promises? Answer 0 if the beam is as good as claimed.
answer: dB
unit: dB
abs: 0.2
hints:
  - Out there only the angle matters. What angle did the supplier promise, and what angle does the card show?
  - The card is only a Rayleigh range or two away, so the waist still counts for a good part of the width there.
solution: |
  Far away the spot's radius is $\theta z$, so the claim comes down to an angle. For a waist of ${{w0:.1f}}\,\text{mm}$ the smallest possible is

  $$\frac{\lambda}{\pi w_0} = \frac{1.55\times10^{-6} }{\pi \times {{w0}}\times10^{-3} } \approx {{tlu}}\,\mu\text{rad}$$

  What angle did we measure? We can't just divide the radius on the card by the distance, because ${{z}}\,\text{m}$ isn't far for this beam and some of that width is still the waist. The two add in squares, $w^2 = w_0^2 + (\theta z)^2$, so the part that comes from spreading is

  $$\theta z = \sqrt{ {{w:.1f}}^2 - {{w0:.1f}}^2} \approx {{spread:4}}\,\text{mm}$$

  and over ${{z}}\,\text{m}$ that's an angle of ${{tr:3}}\,\mu\text{rad}$, or ${{ratio:3}}$ times the smallest possible.

  The spot far away is wider by that factor and its area by the square of it, so the light in the middle is dimmer by $20\log_{10}({{ratio:3}}) \approx {{raw:.1f}}\,\text{dB}$. The readings are good to a tenth of a millimeter, so anything within a tenth of a decibel or so of nothing means that the claim stands, and the answer is 0.
```

## The size-angle trade

Two things set that angle, the aperture and the wavelength, and the wavelength is where light wins.

:::key[The size-angle trade]
$\theta \approx \lambda/(\pi w_0)$. The divergence shrinks as the transmitting aperture grows and as the wavelength gets shorter. Light at 1,550 nm has a wavelength about 20,000 times shorter than X-band radio (3.6 cm), so the same aperture gives a beam about 20,000 times narrower.
:::

:::example[A 10 cm telescope at 1,550 nm]
A laser terminal sends its light out through a 10 cm telescope. Take the beam waist to be about the telescope's radius, $w_0 \approx 5\,\text{cm}$. What are the divergence, the Rayleigh range, and the size of the spot at the Moon's distance, $3.84\times10^{5}\,\text{km}$?

---

A rough guess first. A wavelength of about $1.5\,\mu\text{m}$ over a waist of $5\,\text{cm}$ is $3\times10^{-5}$, and dividing by $\pi$ brings it down to $10^{-5}$, so we expect about ten microradians. Properly,

$$\theta = \frac{\lambda}{\pi w_0} = \frac{1.55\times10^{-6}}{\pi \times 0.05} = 9.9\times10^{-6}\,\text{rad} \approx 10\,\mu\text{rad}$$

which is $0.00057°$ as a half-angle, or about $0.0011°$ across the whole beam.

How far out do we have to be before that angle is the whole story? That's the Rayleigh range,

$$z_R = \frac{\pi w_0^2}{\lambda} = \frac{\pi\times 0.05^2}{1.55\times10^{-6}} \approx 5{,}100\,\text{m} = 5.1\,\text{km}$$

so beyond a few tens of kilometers the far-field formula $w = \theta z$ is accurate, and the Moon is a very long way beyond that. There the beam radius is

$$w = \theta R = 9.9\times10^{-6} \times 3.84\times10^{5}\,\text{km} \approx 3.8\,\text{km}$$

and the light covers a circle about 7.6 km across, the spot from the start of the lesson.

Now compare radio. Take a dish ten times bigger, 1 m across, at X-band (8.4 GHz, $\lambda = 3.6\,\text{cm}$). In [the antenna lesson](lesson:antennas) a dish's half-power [[beamwidth]] came out as roughly $\theta_{3\text{ dB}} \approx 70^\circ\,\lambda/D$, which here is $2.5°$. Its spot at the Moon would be roughly 17,000 km across, wider than the Earth. So the radio beam is 2,200 times wider in angle than the laser's, and some five million times larger in area, even though it comes from a dish with ten times the diameter. That ratio is why optical links are worth all their difficulties.

I've been generous to the laser, though. These figures assume perfect optics and a Gaussian that fits neatly inside the aperture. A real telescope cuts off the Gaussian's tails at its rim and has small errors in its wavefront, and both of those widen the beam. Engineers also make the transmitted beam a little wider than the minimum on purpose, so that jitter in the pointing doesn't lose the target. The [next lesson](lesson:optical-comms) comes back to that trade.
:::

```problem
id: divergence
level: 1
quick: true
params:
  w0: {range: [1, 10], step: 0.5}
  lam: {choice: [850, 1064, 1550]}
derived:
  th: lam * 1e-9 / (pi * w0 * 1e-2) * 1e6
prompts:
  - |
    A diffraction-limited Gaussian beam at ${{lam}}\,\text{nm}$ leaves a transmitter with a waist radius of ${{w0}}\,\text{cm}$. What is its half-angle divergence in microradians?
  - |
    Find the far-field divergence angle $\theta = \lambda/\pi w_0$, in $\mu\text{rad}$, for a beam at ${{lam}}\,\text{nm}$ with $w_0 = {{w0}}\,\text{cm}$.
answer: th
unit: µrad
hint: Put both lengths in meters first; the wavelength is in nanometers and $w_0$ in centimeters.
solution: |
  With the wavelength and the waist both in meters,

  $$\theta = \frac{\lambda}{\pi w_0} = \frac{ {{lam}}\times10^{-9} }{\pi \times {{w0}}\times10^{-2}} = {{th:3}}\times10^{-6}\,\text{rad} = {{th:3}}\,\mu\text{rad}$$

  Double the aperture and the divergence halves.
```

```problem
id: spot-at-range
level: 2
cases:
  - {where: the Moon, R: 384400}
  - {where: a geostationary relay seen from a LEO satellite, R: 40000}
  - {where: Mars at closest approach, R: 5.6e7}
params:
  D: {range: [10, 30], step: 5}
derived:
  w0: D / 200
  th: 1.55e-6 / (pi * w0)
  w: th * R
prompt: |
  A terminal at 1,550 nm transmits through a telescope of diameter ${{D}}\,\text{cm}$, giving a diffraction-limited Gaussian beam with a waist radius equal to half the diameter. What is the beam's radius, in km, when it reaches {{where}}, ${{R}}\,\text{km}$ away?
answer: w
unit: km
hints:
  - The waist radius is $D/2$ and the divergence is $\theta = \lambda/\pi w_0$.
  - These ranges are far beyond the Rayleigh range, so $w \approx \theta R$.
solution: |
  The waist radius is half the diameter, $w_0 = {{D}}\,\text{cm}/2 = {{w0}}\,\text{m}$, so the divergence is

  $$\theta = \frac{1.55\times10^{-6}}{\pi \times {{w0}}} = {{th:3}}\,\text{rad}$$

  The Rayleigh range of a telescope this size is tens of kilometers at most, and this distance is far beyond it, so the beam has long since settled into spreading along straight lines. Its radius is the angle times the distance:

  $$w = \theta R = {{th:3}} \times {{R}}\,\text{km} = {{w:3}}\,\text{km}$$
```

```problem
id: radio-vs-laser-gain
level: 3
params:
  f: {choice: [2.2, 8.4, 32]}
  cl: 299792458
derived:
  lr: cl / (f * 1e9)
  ratio: lr / 1.55e-6
  dB: 20 * log10(ratio)
prompt: |
  A spacecraft has room for one round opening in its side. You could fill it with a radio dish working at ${{f}}\,\text{GHz}$ or with a telescope and a laser at $1{,}550\,\text{nm}$, each as efficient as the other. How many decibels more gain would the telescope have?
answer: dB
unit: dB
tolerance: 0.01
hints:
  - What does an antenna's gain depend on, besides its size? It's in [the antenna lesson](lesson:antennas).
  - With the same $D$, the ratio of the gains is $(\lambda_\text{radio}/\lambda_\text{opt})^2$.
  - Convert a power ratio to decibels with $10\log_{10}$.
solution: |
  An opening of diameter $D$ has a gain that goes as $(D/\lambda)^2$, whatever the wave is. With the same diameter, $D$ cancels from the ratio of the gains and only the wavelengths are left. The radio wavelength is $\lambda = c/f = {{lr:4}}\,\text{m}$, so

  $$\frac{G_\text{opt}}{G_\text{radio}} = \left(\frac{ {{lr:4}} }{1.55\times10^{-6}}\right)^2 \approx ({{ratio:3}})^2$$

  and in decibels

  $$10\log_{10}\!\left(({{ratio:3}})^2\right) = {{dB:3}}\,\text{dB}$$

  Depending on the radio band, the advantage is roughly 75 to 100 dB, the largest single improvement in this part of the course. The optical link doesn't get to keep all of it. Some is spent again on pointing, some on the atmosphere, and some on the fact that light is detected by counting photons, and that accounting is the subject of the [next lesson](lesson:optical-comms).
```

```problem
id: best-telescope
level: 3
params:
  lam: {choice: [1064, 1550]}
  z: {range: [2, 8], step: 0.5}
  k1: {range: [0.45, 0.75], step: 0.05}
  k2: {range: [1.4, 2.1], step: 0.1}
derived:
  best: sqrt(lam * 1e-9 * z * 1000 / pi) * 1000
  spot: best * sqrt(2)
  wa: round(k1 * best)
  wb: round(k2 * best)
  sa: lam * 1e-9 * z * 1000 / (pi * wa / 1000) * 1000
  sb: lam * 1e-9 * z * 1000 / (pi * wb / 1000) * 1000
  ra: sqrt(wa ^ 2 + sa ^ 2)
  rb: sqrt(wb ^ 2 + sb ^ 2)
  diff: rb - ra
require: abs(diff) > 4
prompt: |
  A spacecraft closing in on a space station measures the distance with a laser. The more tightly the light is gathered where it lands, the stronger the echo. The beam has its waist at the telescope. A bigger telescope makes it spread less, but it also makes it wider to begin with, so let's see how big to go.
steps:
  - ask: |
      The waist $w_0$ is yours to choose. Which waist gives the smallest spot at a distance $z$?
    lhs: w_0
    answer: sqrt(lam * z / pi)
    vars: {lam: [0.5, 2], z: [1, 10]}
    symbols: {lam: \lambda}
    catch:
      - {answer: lam * z / pi, say: "Check the units. That's an area, so you're one step from the end."}
      - {answer: sqrt(lam * z), say: "Close. The divergence has a number in it."}
      - {answer: pi * z / lam, say: "That has no units, and you want a length. Which way does a longer wavelength push the best waist?"}
    hints:
      - Write $w^2$ with $\theta = \lambda/\pi w_0$ put in, so that $w_0$ is the only thing you can change.
      - It's easier to differentiate with respect to $w_0^2$.
    solution: |
      Put the divergence into $w^2 = w_0^2 + (\theta z)^2$, and write $u$ for $w_0^2$:

      $$w^2 = u + \left(\frac{\lambda z}{\pi}\right)^2\frac{1}{u}$$

      The first term grows with $u$ and the second shrinks, so there's a best place in between. The derivative is $1 - (\lambda z/\pi)^2/u^2$, which is zero at $u = \lambda z/\pi$:

      $$w_0 = \sqrt{\frac{\lambda z}{\pi}}$$

      Turn it around and it says $z = \pi w_0^2/\lambda$. The best telescope is the one whose Rayleigh range just reaches the target.
  - ask: |
      The laser works at ${{lam}}\,\text{nm}$ and the echo is weakest at the start of the approach, ${{z}}\,\text{km}$ out. What's the smallest radius the spot can have there, in millimeters?
    answer: spot
    unit: mm
    hints:
      - The waist you've found is the radius at the telescope. The question is about the other end.
    solution: |
      The best waist is

      $$w_0 = \sqrt{\frac{ {{lam}}\times10^{-9} \times {{z}}\times10^{3} }{\pi} } \approx {{best}}\times10^{-3}\,\text{m}$$

      At that waist the two terms in $w^2$ are equal, so the spot is $\sqrt2$ times as wide as the waist: $1.414 \times {{best}} \approx {{spot:3}}\,\text{mm}$.
  - ask: |
      Nobody makes a telescope of exactly that size. One that's been flown before gives a waist of ${{wa}}\,\text{mm}$, and a larger one gives ${{wb}}\,\text{mm}$. By how many millimeters does the radius of the spot at ${{z}}\,\text{km}$ change if you take the larger one instead of the smaller? Make it negative if the larger one gives the smaller spot.
    answer: diff
    unit: mm
    abs: 1.2
    hints:
      - One is below the best size and one above. You'll have to work out both spots.
    solution: |
      For the smaller telescope the spreading comes to $\lambda z/\pi w_0 = {{sa:3}}\,\text{mm}$, and with the waist added in squares the spot is $\sqrt{ {{wa}}^2 + {{sa:3}}^2} \approx {{ra:3}}\,\text{mm}$.

      For the larger one it's ${{sb:3}}\,\text{mm}$, and the spot is $\sqrt{ {{wb}}^2 + {{sb:3}}^2} \approx {{rb:3}}\,\text{mm}$.

      So taking the larger one changes the spot by about ${{diff:.1f}}\,\text{mm}$. When it's the larger one that wins, I'd still ask what it weighs. As the spacecraft closes in, the best size shrinks with the distance, so the larger telescope's advantage doesn't last.
```

```problem
id: just-use-a-lamp
type: self
level: 3
prompt: |
  Somebody on the team wants to save the cost of a laser. They write: "A laser is only a lamp with one color. Let's take a small lamp with a filament at $3{,}000\,\text{K}$, put a filter in front that passes $1{,}550\,\text{nm}$, and place it at the focus of our 10 cm telescope. If the beam comes out too weak, we'll turn up the lamp."

  Write the reply you'd send. Say, with a number, how much of the lamp's light is made by copying, and why a hotter filament still wouldn't make it a laser. Then estimate how narrow the beam from the telescope would be next to a laser's, and state any size you had to assume.
rubric:
  - At 3,000 K and 1,550 nm the stimulated rate is about 5% of the spontaneous rate
  - In a hot body the lower level always holds more atoms per state than the upper one, so absorption wins at any temperature and there's no gain
  - The lamp's beam spreads by the size of the filament over the focal length, some hundreds of microradians or more, against about 10 µrad for the laser
  - (Bonus) Making the source small enough to match the laser's beam throws away nearly all of the lamp's light
solution: |
  Very little of a lamp's light is made by copying. At $1{,}550\,\text{nm}$ and $3{,}000\,\text{K}$, $h\nu/kT = hc/(\lambda kT) \approx 3.09$, so for every hundred photons that come out on their own, $100/(e^{3.09} - 1) \approx 5$ are stimulated. The other light starts at random moments and goes in random directions.

  Turning the lamp up raises that percentage, but it can't make a laser. However hot the filament is, the lower level holds more atoms per state than the upper one, so a passing photon is more likely to be swallowed than copied. An inversion isn't something you can reach by heating.

  The telescope can't put things right either. Each point of the filament makes its own nearly parallel beam, and light from the edge of the filament leaves at a different angle from light from the middle. I'll assume a filament $1\,\text{mm}$ across and a telescope with a focal length of $1\,\text{m}$. The beam then spreads by half a millimeter in a meter to each side, which is $500\,\mu\text{rad}$, where the laser through the same telescope spreads by about 10. That's 50 times wider, so the light is spread over 2,500 times the area.

  You could put a pinhole in front of the filament, but to get down to 10 µrad it would have to be about $0.02\,\text{mm}$ across, and it would throw away nearly all of the light.
```

:::recap
- Absorption, spontaneous emission and stimulated emission are linked by the Einstein coefficients: $g_1B_{12} = g_2B_{21}$ and $A_{21}/B_{21} = 8\pi h\nu^3/c^3$. Stimulated emission copies the photon that triggers it.
- Net gain needs a population inversion. A two-level system saturates at $N_2 = N_1$, so a laser needs three or four levels, and four-level schemes have the lowest threshold.
- Two mirrors turn the amplifier into an oscillator. The threshold is where round-trip gain equals round-trip loss, $\gamma_{th} = \alpha + \tfrac{1}{2L}\ln\tfrac{1}{R_1R_2}$, and above threshold the gain clamps at that value.
- The cavity selects one direction and a few frequencies, so the output is coherent, a Gaussian beam with divergence $\theta = \lambda/(\pi w_0)$.
- A 10 cm aperture at 1,550 nm diverges by about 10 µrad, tens of thousands of times less than a radio beam from a similar aperture.
:::
