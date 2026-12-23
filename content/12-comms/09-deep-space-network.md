---
id: deep-space-network
title: The Deep Space Network
summary: How three ground stations, with dishes up to 70 m across and receivers cooled to within about 15 kelvin of absolute zero, talk to and track spacecraft across the solar system.
minutes: 95
prereqs:
  - link-budget
  - error-correction
exercises:
  - link-budget
  - vectors-kinematics
objectives:
  - Work out a receiving station's sensitivity from its dishes and its noise, and say which part of the chain sets it
  - Compute how the data rate falls with distance, and how much data that leaves you with
  - Turn a two-way Doppler shift, a round-trip time or a delta-DOR delay into a speed, a distance or a position, and say which motion each one misses
  - Compute the light-time delay and decide what a spacecraft has to do without the ground
practice:
  - spare-amplifier
  - which-station
  - last-years
  - empty-the-recorder
  - short-burn
  - delta-dor-error
  - watch-the-burn
terms:
  - deep-space-network
  - low-noise-amplifier
  - doppler-tracking
  - two-way-ranging
  - light-time
  - antenna-arraying
  - delta-dor
notes: "Rate ∝ 1/r². System noise temperature ~20 K at X-band. Doppler: v = c Δf/(2f) to mm/s. Mars light-time
  3-22 min → autonomy for landing (\"seven minutes of terror\"). Widget: pick a spacecraft distance → light-time
  and achievable data rate (the link-budget-calculator widget with the Voyager preset)."
---

In July 2023 a routine command left Voyager 2's antenna pointing about 2 degrees away from the Earth. Two degrees doesn't sound like much. But we saw in [the antenna lesson](lesson:antennas) that a dish's beam is about $70^\circ\,\lambda/D$ wide, and for Voyager's 3.7 m dish at X-band, where the wavelength is 3.6 cm, that comes to only about 0.7 degrees. So the Earth was now three beamwidths off to one side, and the spacecraft, some 20 billion kilometers away, fell silent. What brought it back was the ground shouting. Commands went up with far more power than usual, in the hope that the spacecraft would hear them anyway. It heard them, and contact returned.

The ground in that story is the [[deep-space-network|Deep Space Network]], or DSN, which the Jet Propulsion Laboratory runs for NASA. It's the largest and most sensitive radio system there is for talking to spacecraft beyond Earth orbit, and it needs to be. In [the link budget](lesson:link-budget) we followed Voyager 1's 23 watts out to 160 AU and found about $2\times10^{-19}$ watts arriving at the ground. In that budget the receiving station came in through just two numbers, the gain of its antenna, $G_r$, and its system noise temperature, $T_{\text{sys}}$, and the DSN is what you get when you push both of them as far as they'll go. A very large dish raises $G_r$. A receiver cold enough to make $T_{\text{sys}}$ small does the rest, and for the farthest probes, where even that isn't enough, several dishes are added together.

## Three sites, so the Earth never turns away

A dish fixed to the ground sees a distant spacecraft only while the Earth's rotation keeps the spacecraft above the local horizon. That's about half a day, and then the Earth turns the dish away. To stay in touch around the clock you need stations spread around the planet. Two on opposite sides would each see the spacecraft for about half the day, with nothing to spare for handing it over, so the DSN has three, spaced roughly a third of the way around the Earth from one another: Goldstone in California's Mojave Desert, one near Madrid in Spain, and one near Canberra in Australia.

Their longitudes aren't exactly $120^\circ$ apart (the gaps are more like $95^\circ$ to $155^\circ$), but the coverage overlaps enough that a distant spacecraft is almost always above the horizon of at least one of them. The Earth turns $15^\circ$ an hour, so a third of a turn, $120^\circ$, takes 8 hours, and that's the share of the day each site has before it hands over to the next. Mission teams book time on the antennas in blocks called passes, and the network hands each spacecraft from site to site as the planet turns.

Each complex has several dishes. The 70 m antennas, one at each complex and built decades ago, are the most sensitive, and they're the reason Voyager can still be heard. Most of the day-to-day work falls to 34 m antennas, a newer design that guides the signal along a beam waveguide, a series of mirrors, down to a receiver room underground. So the receivers sit in a room that doesn't move, instead of riding up at the focus of the dish.

The moving structure of a 70 m antenna weighs thousands of metric tons and turns on a circular track, and yet it has to point to within a small fraction of its beam. At X-band that beam is about $70^\circ \times 3.6\,\text{cm}/70\,\text{m}$, which is 0.04 degrees.

How much does the bigger dish buy? From the antenna lesson, a dish's gain is

$$G = \eta\left(\frac{\pi D}{\lambda}\right)^2$$

so at the same frequency and efficiency the gain goes as the square of the diameter, which is to say as the collecting area. The 70 m dish has $(70/34)^2 = 4.24$ times the area of a 34 m dish, and $10\log_{10}4.24 = 6.3\,\text{dB}$ more gain: about 74 dBi against 68 dBi at X-band. Its beam is half as wide, because beamwidth goes as $\lambda/D$. The drawing puts the two side by side at the same scale.

::figure[A 70 m and a 34 m antenna drawn to the same scale. A little more than doubling the diameter gives 4.2 times the area, which is 6.3 dB of gain and a beam about half as wide.]{src="figures/deep-space-network-dish-scale.svg" alt="A 70 m dish and a 34 m dish drawn side by side to the same scale, both pointing straight up. The 70 m dish has 4.2 times the collecting area, which is 6.3 dB more gain: about 74 dBi against 68 dBi at X-band, with a beam about 0.04 degrees wide against 0.07 degrees."}

## A receiver at 20 kelvin

Here's the line of the ledger from [the link budget](lesson:link-budget) that compares the carrier with the noise, everything in decibels:

$$\frac{C}{N_0} = \text{EIRP} - L_{fs} - L_{\text{other}} + \frac{G_r}{T_{\text{sys}}} + 228.6$$

The spacecraft supplies the EIRP, the distance sets the path loss $L_{fs}$, and the ground station shows up exactly once, in the ratio of its gain to its system noise temperature. That ratio is the station's figure of merit, [[g-over-t|G/T]], and it's how we'll measure sensitivity. In decibels it's a subtraction, the gain in dBi minus $10\log_{10}T_{\text{sys}}$.

A 70 m dish at X-band has $G \approx 74.3\,\text{dBi}$. Put an ordinary receiver at room temperature behind it, with $T_{\text{sys}} \approx 290\,\text{K}$ or more, and we'd get

$$\frac{G}{T} = 74.3 - 10\log_{10}290 = 74.3 - 24.6 = 49.7\,\text{dB/K}$$

The DSN gets its system temperature down to about 20 K, and then

$$\frac{G}{T} = 74.3 - 10\log_{10}20 = 74.3 - 13.0 = 61.3\,\text{dB/K}$$

So the cooling alone is worth 11.6 dB, a factor of 14.5, which is just $290/20$. Getting that from the dish instead would take 14.5 times the area, a dish nearly four times as wide, about 270 m across, and nobody is going to build that. For comparison, the home satellite-TV dish in the last lesson had $G/T = 14.6\,\text{dB/K}$. A DSN antenna beats it by about 47 dB, which is nearly 50,000 times.

How can a whole receiving system be as cold as 20 K, when the dish stands out in air at nearly 300? The answer is that [[noise-temperature|noise temperature]], the $T_{\text{sys}}$ in $N_0 = kT_{\text{sys}}$, isn't the temperature of any one thing. It's a way of adding up every source of noise power that reaches the receiver, each one written as the temperature of a resistor that would produce that much noise. Here's a rough breakdown at X-band, for a dish looking straight up in clear weather (illustrative values, not a measurement):

| Source | Contribution |
|---|:--:|
| Cosmic microwave background | 2.7 K |
| Atmosphere, clear sky | a few K |
| Dish spill-over onto the warm ground | a few K |
| Feed, waveguide losses | a few K |
| First amplifier | several K |
| **Total, approximately** | **≈ 20 K** |

Most of those lines are set by nature or by the shape of the dish. The one an engineer can go after directly is the amplifier, and it decides the matter. The [[low-noise-amplifier|low-noise amplifier]] (LNA) sits at the very front of the receiving chain. Why should the first stage matter so much more than the ones after it?

Suppose the LNA has gain $G_1$ and adds noise equivalent to a temperature $T_1$ at its input, and the stage after it adds $T_2$ at *its* input. We'd like one temperature for the pair, so that it can go into the table next to the sky and the feed. That means asking what a single source of noise at the antenna would have to be, with two noiseless stages behind it, to leave the same noise at the far end.

:::think
Find that temperature $T$. It helps to stand at the input of the second stage and add up the noise that's there.

```formula
lhs: T
answer: T1 + T2 / G1
vars: [T1, T2, G1]
symbols: {T1: T_1, T2: T_2, G1: G_1}
catch:
  - answer: T1 + T2
    say: The second stage's noise comes in behind the amplifier, and a source at the antenna sits in front of it. What does the amplifier do to one and not to the other?
  - answer: G1 * T1 + T2
    say: That's the noise at the input of the second stage. Now carry it back to the antenna.
  - answer: T1 + G1 * T2
    say: This says that a stronger amplifier makes the second stage's noise matter more. Which way should it go?
```

---

At the input of the second stage there's the LNA's noise, amplified, which is $G_1T_1$, and the second stage's own, $T_2$, which hasn't been amplified at all. A source $T$ at the antenna would arrive there as $G_1T$, so to do the same job it needs

$$G_1T = G_1T_1 + T_2 \qquad\Longrightarrow\qquad T = T_1 + \frac{T_2}{G_1}$$

The second stage's noise counts $G_1$ times less than it would if that stage sat right at the antenna, because by the time it comes in, the signal is already $G_1$ times bigger.
:::

Put numbers in. An LNA gain of a thousand or so is ordinary, and a later stage at several hundred kelvin, say $T_2 = 300\,\text{K}$, then adds $300/1{,}000 = 0.3\,\text{K}$, well under a kelvin. So the LNA sets the noise of the whole receiver, and it's the part worth cooling. DSN receivers use transistor amplifiers cooled to roughly 10 to 20 K by closed-cycle helium refrigerators; in the past they used masers, cooled to a few kelvin. The noise from the sky is a floor that no receiver can get below, and the cooled amplifier brings everything else down to about the same size.

Bad weather pushes the other way. Rain absorbs some of the signal, and anything that absorbs radiation also emits it, so a rainstorm in the beam both weakens the carrier and radiates thermal noise into the dish, raising $T_{\text{sys}}$. At Ka-band especially, the sensitivity of a DSN station depends on the weather over it.

:::think
Rain raises a station's system temperature from $20\,\text{K}$ to $50\,\text{K}$ at X-band. Leave aside the weakening of the signal. By how many decibels does the achievable data rate fall, and how does that compare with doubling the area of the receiving dish?

---

The data rate is proportional to $C/N_0$, which goes as $G/T$, so with the gain unchanged it goes as $1/T_{\text{sys}}$. The loss is $10\log_{10}(50/20) = 10\log_{10}2.5 = 4.0\,\text{dB}$, and the rate falls to $20/50 = 40\%$ of what it was. Doubling the dish area would add only 3 dB. So one rainstorm over the antenna costs more than a dish of twice the area would gain, and that's why DSN planners schedule around the weather at the higher frequencies, and why some missions plan for data rates that adapt to conditions.
:::

```problem
id: noise-weather
level: 2
params:
  t1: {choice: [20, 22, 25]}
  t2: {range: [30, 80], step: 5}
derived:
  loss: 10 * log10(t2 / t1)
  keep: 100 * t1 / t2
prompt: |
  Rain raises a station's system noise temperature from ${{t1}}\,\text{K}$ to ${{t2}}\,\text{K}$, and nothing else changes (ignore the rain's attenuation of the signal as well). If the data rate is set by $G/T$, by how many dB does the maximum data rate fall?
answer: loss
unit: dB
abs: 0.1
hints:
  - The data rate is proportional to $C/N_0$, and with the gain unchanged that goes as $1/T_{\text{sys}}$.
solution: |
  The rate goes as $1/T_{\text{sys}}$, so it falls by the ratio of the two temperatures. In decibels, $\Delta = 10\log_{10}(T_{\text{rain}}/T_{\text{clear}}) = 10\log_{10}({{t2}}/{{t1}}) = {{loss:3}}\,\text{dB}$. That leaves the link ${{keep:3}}\%$ of its clear-sky rate.
```

```problem
id: spare-amplifier
level: 1
params:
  R: {choice: [60, 80, 120, 150, 200]}
  Ta: {range: [10, 14], step: 1}
  T1: {range: [5, 9], step: 1}
  T2: {range: [400, 900], step: 50}
  gb: {range: [14, 19], step: 1}
derived:
  a1: T2 / 10 ^ 3.5
  told: Ta + T1 + a1
  k: 10 ^ (gb / 10)
  a2: T2 / k
  tnew: Ta + T1 + a2
  rate: R * told / tnew
prompt: |
  This one is half done, and you finish it.

  A 34 m station is taking ${{R}}\,\text{kbit/s}$ from a Mars orbiter, and that's as fast as the link will go. The sky and the dish send ${{Ta}}\,\text{K}$ of noise into the receiver. The cooled amplifier at the front adds ${{T1}}\,\text{K}$ and has a gain of $35\,\text{dB}$, and behind it stands an ordinary receiver that adds ${{T2}}\,\text{K}$ at its own input.

  Then the amplifier fails. The spare is just as quiet, but it has a gain of only ${{gb}}\,\text{dB}$. How fast can the orbiter send until the good one is repaired?

  **First,** a gain of $35\,\text{dB}$ is a factor of $10^{3.5} \approx 3{,}160$. Seen from the antenna, the ordinary receiver used to add ${{T2}}/3{,}160 \approx {{a1:2}}\,\text{K}$, and the whole system stood at ${{told:.1f}}\,\text{K}$.

  **Second,** the spare's ${{gb}}\,\text{dB}$ is a factor of ${{k}}$.

  **Third,** find where the system temperature stands now, and what that does to the rate.
answer: rate
unit: kbit/s
hints:
  - Three things add up in the system temperature, and the spare has changed only one of them.
  - The rate goes as $G/T_{\text{sys}}$, and the dish hasn't changed.
solution: |
  With the spare in place the ordinary receiver adds ${{T2}}/{{k}} \approx {{a2}}\,\text{K}$ at the antenna, so

  $$T_{\text{sys}} = {{Ta}} + {{T1}} + {{a2}} \approx {{tnew}}\,\text{K}$$

  The dish and the spacecraft are the same as before, so the rate goes as $1/T_{\text{sys}}$:

  $$ {{R}} \times \frac{ {{told:.1f}} }{ {{tnew}} } \approx {{rate:3}}\,\text{kbit/s}$$

  The spare is as quiet as the amplifier it replaces, and the station still got worse. A front amplifier has two jobs. It mustn't add much noise of its own, and it has to lift the signal clear of the noise behind it.
```

## When one dish is not enough: arraying

For the farthest spacecraft even a 70 m dish doesn't collect enough. Rather than build a bigger one, the DSN can listen with several at once and add what they hear, which is called [[antenna-arraying|arraying]]. Every dish receives the same waveform from the spacecraft, arriving at slightly different times because the dishes are in different places. Delay each signal to make up the difference, line up the phases, and the spacecraft's waveform from every dish can be added *coherently*, with the voltages in step. The noise is another matter. Each dish's noise is independent of the others', so no delay lines it up, and it adds only in power.

:::think
Take $N$ equal dishes, each delivering a signal voltage $V$ and a noise power $P_n$. Add their outputs with the signals in step. How many times better is the ratio of signal power to noise power than one dish gives?

```formula
lhs: \frac{(S/N)_{\text{array}}}{(S/N)_{\text{one}}}
answer: N
vars: [N]
catch:
  - answer: N ^ 2
    say: That's what happens to the signal's power. The noise has grown too.
  - answer: sqrt(N)
    say: That's the ratio of the voltages. You want the ratio of the powers.
```

---

The signal voltages add, to $NV$, and power goes as the square of the voltage, so the signal power is $N^2$ times that of one dish. The noise voltages don't add in step. Write the sum of two of them as $n_1 + n_2$; its mean square is $\overline{n_1^2} + \overline{n_2^2} + 2\,\overline{n_1 n_2}$, and because the two are independent the cross term averages to zero. So the noise powers simply add, to $NP_n$. The ratio of signal to noise is $N^2/N = N$ times better. Four dishes give sixteen times the signal power of one, but four times the noise, so the array is four times as sensitive, not sixteen.
:::

That factor of $N$ is exactly what one antenna with $N$ times the area would give. So an array behaves like a single antenna whose area is the sum of the areas, and $N$ equal dishes gain $10\log_{10}N$ dB.

:::example[A 70 m dish plus three 34 m dishes]
How much sensitivity does arraying add over the 70 m dish alone? Assume that all the dishes have the same efficiency and noise temperature, and that the combining is lossless.

---

With the same efficiency and noise temperature everywhere, sensitivity goes with total collecting area, and area goes as $D^2$. So all we need is the ratio of areas:

$$\frac{A_{\text{array}}}{A_{70}} = \frac{70^2 + 3\times34^2}{70^2} = \frac{4{,}900 + 3{,}468}{4{,}900} = 1.71$$

and in decibels,

$$10\log_{10}1.71 = 2.3\,\text{dB}$$

That's about 70% more data than the 70 m dish gets alone at the same range. Real arrays lose a little of that to the combining and to dishes whose noise doesn't quite match, and the actual figure depends on the efficiency and temperature of each dish. The same technique lets the DSN combine its dishes with radio telescopes outside the network; Voyager 2's Neptune encounter in 1989 used arrays like that.
:::

```problem
id: array-gain-dsn
level: 2
params:
  n: {int: [1, 4]}
derived:
  ratio: (70 ^ 2 + n * 34 ^ 2) / 70 ^ 2
  G: 10 * log10(ratio)
prompt: |
  A 70 m dish is arrayed with ${{n}}$ dish(es) 34 m across, all with the same efficiency and noise temperature, combined without loss. By how many dB does the array's sensitivity exceed that of the 70 m dish alone?
answer: G
unit: dB
abs: 0.1
solution: |
  Sensitivity goes with collecting area, and area with $D^2$, so compare the total area with the 70 m dish's: $(70^2 + {{n}}\times34^2)/70^2 = {{ratio:4}}$.

  In decibels that's $10\log_{10}({{ratio:4}}) = {{G:3}}\,\text{dB}$.
```

```problem
id: which-station
level: 3
params:
  R: {range: [800, 1600], step: 100}
  n: {choice: [2, 3]}
  A: {range: [0.1, 0.5], step: 0.05}
  h1: {range: [6, 8], step: 0.5}
  h2: {range: [5, 8], step: 0.5}
derived:
  Tr: round(20 + 275 * (1 - 10 ^ (-A / 10)))
  att: 10 ^ (-A / 10)
  fa: att * 20 / Tr
  fb: n * 34 ^ 2 / 70 ^ 2
  ra: R * fa
  rb: R * fb
  da: ra * h1 * 3600 / 1e6
  db: rb * h2 * 3600 / 1e6
  gain: db - da
require: abs(gain) > 1.2
prompt: |
  A Mars orbiter has a full recorder, and you're booking tonight's pass. In clear weather, with the system at $20\,\text{K}$, a 70 m dish can take ${{R}}\,\text{kbit/s}$ from it. Two bookings are open.

  | | Canberra | Goldstone |
  |:--|:--:|:--:|
  | Antennas | one 70 m | ${{n}}$ × 34 m, arrayed |
  | Time on the spacecraft | ${{h1}}\,\text{h}$ | ${{h2}}\,\text{h}$ |
  | Weather | rain | clear |
  | Signal lost in the rain | ${{A}}\,\text{dB}$ | none |
  | System temperature | ${{Tr}}\,\text{K}$ | $20\,\text{K}$ |

  The dishes are all equally efficient, the array combines without loss, and the orbiter will send as fast as the station can take it.

  Which do you book? Answer with the extra data you'd get, in gigabits, by choosing Goldstone, and make it negative if Canberra brings down more.
answer: gain
unit: Gbit
abs: 0.3
hints:
  - Turn each booking into a data rate first. You know one rate already, and what it was for.
  - The rain does two separate things to the rate at Canberra.
solution: |
  What we want is data, a rate times a time, so we need the rate at each station. The one we're given is for a dry 70 m dish at $20\,\text{K}$, and everything can be compared with that.

  At Canberra the dish is right but the rain weakens the signal by ${{A}}\,\text{dB}$, a factor of ${{att:4}}$, and raises the noise from 20 to ${{Tr}}\,\text{K}$:

  $$ {{R}} \times {{att:4}} \times \frac{20}{ {{Tr}} } \approx {{ra}}\,\text{kbit/s}$$

  Over ${{h1}}$ hours that's ${{da:.2f}}\,\text{Gbit}$.

  At Goldstone the noise is right but the area is smaller:

  $$ {{R}} \times \frac{ {{n}} \times 34^2}{70^2} \approx {{rb}}\,\text{kbit/s}$$

  Over ${{h2}}$ hours that's ${{db:.2f}}\,\text{Gbit}$.

  So choosing Goldstone changes the night's data by about ${{gain:.2f}}\,\text{Gbit}$. Most of the damage at Canberra comes from the noise. A loss of ${{A}}\,\text{dB}$ sounds like nothing, and a receiver at room temperature would hardly notice, but this one is so cold that the glow of the rain swamps it.
```

## Rate falls as 1/r²

Take one spacecraft, one antenna and one ground station, and change nothing but the distance. What happens to the data rate? The [[friis-equation|Friis equation]] from the link budget gives the received power,

$$P_r = P_t\,G_t\,G_r\left(\frac{\lambda}{4\pi d}\right)^2$$

and the distance $d$ appears in only one place, squared in the denominator. So the received carrier power, $C = P_r$, falls as $1/d^2$. The noise density $N_0 = kT_{\text{sys}}$ doesn't care where the spacecraft is, so $C/N_0$ falls as $1/d^2$ too.

Now follow that into the rate. Each bit gets energy $E_b = C/R_b$, so $E_b/N_0 = (C/N_0)/R_b$, and the decoder needs a fixed $E_b/N_0$ to reach its error rate. The fastest rate the link can carry is the one that just meets that requirement,

$$R_{\max} = \frac{C/N_0}{(E_b/N_0)_{\text{req}}}$$

divided by whatever margin we choose to keep. Nothing in the denominator depends on distance, so the rate inherits the $1/d^2$.

:::key[Data rate against distance]
$$R_{\max} \propto \frac{1}{d^2}$$

At twice the distance we receive a quarter of the data. A factor of 10 in distance costs 20 dB in rate.
:::

The Voyager 1 budget from the last lesson makes a good yardstick. It came to about 144 bit/s at 160 AU with a 3 dB margin, from a 23 W transmitter and a 3.7 m dish into a 70 m dish. Now take that *same hypothetical spacecraft*, keep its X-band link exactly as it is, and bring it in closer. At distance $d$ its rate is $144\,\text{bit/s} \times (160\,\text{AU}/d)^2$. At Mars, 1.5 AU away, that's $144 \times (160/1.5)^2 = 144 \times 11{,}400$, about 1.6 Mbit/s. The light time is for the trip one way, the distance times 8.3 minutes per AU, which we'll work out at the end of the lesson.

| Distance | Example | Light time | Data rate |
|:--:|---|:--:|:--:|
| 1.5 AU | Mars, typical | 12.5 min | ≈ 1.6 Mbit/s |
| 5.2 AU | Jupiter | 43 min | ≈ 140 kbit/s |
| 9.5 AU | Saturn | 79 min | ≈ 41 kbit/s |
| 33 AU | Pluto | 4.6 h | ≈ 3.4 kbit/s |
| 160 AU | Voyager 1, as budgeted | 22 h | ≈ 144 bit/s |

Real missions depart widely from these figures, because each one picks its own transmitter power, dish size, frequency and coding. New Horizons, the mission to Pluto, sent data at rates of the order of a kilobit per second and needed more than a year to return everything from its flyby, which is in line with the scaling. What the table does show is how steeply the rate falls. From Mars out to Voyager is a factor of about 100 in distance and about 10,000 in data rate.

::widget{name="link-budget-calculator" preset="voyager"}

Move the distance slider in the calculator above and watch two readouts together, the "rate at 0 dB margin" for what the link can carry and the light time for how long each signal takes. Then set the receive gain to 68 dBi, which is a 34 m dish, and see how much rate you lose. It should be the 6.3 dB we found between the two dish sizes, a rate about a quarter as big.

```problem
id: rate-scaling
level: 2
params:
  r1: {choice: [1.5, 2, 5.2, 9.5]}
  rate1: {choice: [200, 500, 1000, 2000]}
  r2: {choice: [3, 10, 20, 40, 100]}
derived:
  rate2: rate1 * (r1 / r2) ^ 2
  db: 20 * log10(r1 / r2)
prompt: |
  A deep-space link delivers ${{rate1}}\,\text{kbit/s}$ at a range of ${{r1}}\,\text{AU}$. If nothing else changes, what rate can it deliver at ${{r2}}\,\text{AU}$, in kbit/s?
answer: rate2
unit: kbit/s
tolerance: 0.03
hints:
  - With everything else fixed, the rate is proportional to $1/d^2$.
solution: |
  The rate goes as $1/d^2$, so the new rate is the old one times the square of the ratio of the distances, the old distance on top:

  $$R_2 = R_1\left(\frac{d_1}{d_2}\right)^2 = {{rate1}} \times \left(\frac{ {{r1}} }{ {{r2}} }\right)^2 = {{rate2:3}}\,\text{kbit/s}$$

  In decibels, the signal changes by $20\log_{10}({{r1}}/{{r2}}) = {{db:3}}\,\text{dB}$: negative when the spacecraft is farther away, positive when it's closer.
```

```problem
id: last-years
level: 2
params:
  d: {range: [120, 175], step: 5}
  v: {range: [3, 3.6], step: 0.1}
  M: {range: [1, 2.6], step: 0.1}
  P: {range: [220, 260], step: 5}
  f: {range: [3.5, 4.5], step: 0.5}
derived:
  grow: 10 ^ (M / 20)
  dmax: d * grow
  yl: (dmax - d) / v
  yp: (P - 200) / f
  years: min(yl, yp)
require: abs(yl - yp) > 1
prompt: |
  An old probe on its way out of the solar system is ${{d}}\,\text{AU}$ away and gets ${{v}}\,\text{AU}$ farther every year. It sends its data at $160\,\text{bit/s}$, the slowest rate its computer has, to a 70 m dish. The latest link budget for that rate closed with a margin of ${{M}}\,\text{dB}$.

  Its radioisotope generator gives ${{P}}\,\text{W}$ today and loses ${{f}}\,\text{W}$ a year. With every instrument that can be spared switched off, the transmitter, the computer and the heaters still need $200\,\text{W}$.

  The station's other dishes are busy with other missions, and nothing bigger is going to be built. For how many more years can we count on getting data from it?
answer: years
unit: years
tolerance: 0.03
hints:
  - Two separate things are running out.
  - A margin in decibels is a factor in received power. How much farther away can the probe be before that factor is used up?
solution: |
  Two things are running out, the signal and the electricity, and whichever goes first decides.

  Take the signal. The margin is what [the link budget](lesson:link-budget) has left over, and the received power falls as $1/d^2$, so the distance can grow until $20\log_{10}(d_{\max}/d) = {{M}}$:

  $$d_{\max} = {{d}} \times 10^{ {{M}}/20} \approx {{dmax}}\,\text{AU}$$

  At ${{v}}\,\text{AU}$ a year that takes ${{yl:3}}$ years.

  Now the electricity. There are ${{P}} - 200$ watts to lose, at ${{f}}\,\text{W}$ a year, so it lasts ${{yp:3}}$ years.

  The smaller of the two is the answer, about ${{years:3}}$ years. If it's the signal that goes first, freeing another dish to array with the 70 m would buy more time. If it's the power, nothing on the ground will.
```

```problem
id: empty-the-recorder
level: 3
params:
  d0: {range: [30, 38], step: 1}
  v: {range: [2.6, 3.2], step: 0.1}
  R0: {range: [1.6, 3], step: 0.2}
  M: {range: [40, 70], step: 5}
  h: {choice: [10, 12]}
  h2: {choice: [5, 6, 7]}
  Y: {range: [2.5, 4], step: 0.5}
derived:
  r1: R0 * 1000 * h * 3600 * 365.25 / 1e9
  r2: R0 * 1000 * h2 * 3600 * 365.25 / 1e9
  top: M * d0
  bot: r1 * d0 - M * v
  T: top / bot
  naive: M / r1
  sent: r2 * d0 * Y / (d0 + v * Y)
  left: max(M - sent, 0)
  gap: M - sent
require: [T < 4, abs(gap) > 2]
prompt: |
  A probe has just flown past a small body at the edge of the solar system, much as New Horizons did at Pluto in 2015. Its recorder is full, and it's still flying outward, so every day that you spend listening the link gets a little slower. We'll find out how long it takes to get the data home.
steps:
  - ask: |
      Today the probe is at a distance $d_0$ and can send at a rate $R_0$. It moves away at a steady speed $v$. Suppose for the moment that it sends without a break. How much data $D$ has reached us after a time $T$?
    lhs: D
    answer: R0 * d0 * T / (d0 + v * T)
    vars: {R0: [1, 10], d0: [10, 40], v: [1, 5], T: [1, 8]}
    symbols: {R0: R_0, d0: d_0}
    catch:
      - {answer: R0 * T, say: "That would be right if the rate stayed where it is today."}
      - {answer: R0 * T * (d0 / (d0 + v * T)) ^ 2, say: "That's the rate at the very end, used for the whole time. The rate was higher before that, so you'll have to add it up."}
      - {answer: R0 * (d0 / (d0 + v * T)) ^ 2, say: "That's the rate at the time T. How much has come in up to then?"}
    hints:
      - Write the rate at a time $t$ first. The distance is then $d_0 + vt$.
      - The integral of $1/(d_0 + vt)^2$ is $-\dfrac{1}{v\,(d_0 + vt)}$.
    solution: |
      At a time $t$ the distance is $d_0 + vt$, and the rate goes as one over its square, so it's $R_0\,d_0^2/(d_0 + vt)^2$. Add it up from 0 to $T$:

      $$D = R_0 d_0^2\int_0^T\frac{dt}{(d_0 + vt)^2} = \frac{R_0d_0^2}{v}\left(\frac{1}{d_0} - \frac{1}{d_0 + vT}\right)$$

      Put the bracket over one denominator and it's $vT/[d_0(d_0 + vT)]$, so the $v$ in front and one $d_0$ cancel:

      $$D = \frac{R_0\,d_0\,T}{d_0 + vT}$$

      For a short time that's just $R_0T$, as it should be. For a very long one it levels off at $R_0d_0/v$, so there's a limit to what this probe could ever send home.
  - ask: |
      The recorder holds ${{M}}\,\text{Gbit}$. The probe is at ${{d0}}\,\text{AU}$, receding at ${{v}}\,\text{AU}$ a year, and it can send ${{R0}}\,\text{kbit/s}$ today. The network can listen to it for ${{h}}$ hours a day. How many years until the recorder is empty?
    answer: T
    unit: years
    tolerance: 0.03
    hints:
      - Use the average over a whole day for $R_0$, and turn it into gigabits a year.
      - Then set $D$ equal to what the recorder holds and solve for $T$.
    solution: |
      Averaged over the day, ${{h}}$ hours at ${{R0}}\,\text{kbit/s}$ comes to ${{r1}}\,\text{Gbit}$ in a year of 365.25 days, at today's distance. Now turn the formula around. From $D\,(d_0 + vT) = R_0d_0T$,

      $$T = \frac{D\,d_0}{R_0d_0 - D\,v} = \frac{ {{M}} \times {{d0}} }{ {{r1}} \times {{d0}} - {{M}} \times {{v}} } \approx {{T:3}}\,\text{years}$$

      Had the probe stood still it would have been ${{naive:3}}$ years.
  - ask: |
      Before the plan is signed, the network says that other missions need the antennas, and you can have only ${{h2}}$ hours a day. The mission is paid for until ${{Y}}$ years after the flyby. How much data, in gigabits, will still be on the recorder when the money runs out? Answer 0 if everything gets home.
    answer: left
    unit: Gbit
    abs: 0.7
    hints:
      - This time you know $T$ and want $D$.
    solution: |
      At ${{h2}}$ hours a day today's rate comes to ${{r2}}\,\text{Gbit}$ a year, so by the end

      $$D = \frac{ {{r2}} \times {{d0}} \times {{Y}} }{ {{d0}} + {{v}} \times {{Y}} } \approx {{sent:3}}\,\text{Gbit}$$

      could have been sent. The recorder holds ${{M}}\,\text{Gbit}$, so ${{left:3}}\,\text{Gbit}$ would be left on it. It's worth knowing that number before the first bit is sent, because then you can choose what goes first.
```

## Doppler and ranging: the same signal is a ruler

The link that carries the data also tells us where the spacecraft is. From the radio signal alone the DSN makes two measurements, one of how far away a probe is and one of how fast that distance is changing. Start with the second, which comes from the Doppler shift.

Picture a source moving straight away from us at speed $v$, sending out wave crests at frequency $f$. Each crest sets off from a little farther away than the one before, so it has a little farther to come and arrives a little later. The crests reach us spread out, and the frequency we receive is lower, by

$$\Delta f \approx f\,\frac{v}{c}$$

That's only the first-order term in $v/c$, but for a spacecraft $v/c$ is about $10^{-4}$ or less, so first order is all we need.

To use that shift we'd have to know exactly what frequency the spacecraft sent, which is a lot to ask of the oscillator on board. [[doppler-tracking|Two-way tracking]] gets around this. The ground station transmits a carrier at frequency $f$, and the spacecraft's transponder locks onto it and sends back whatever frequency it hears (at a fixed turn-around ratio, which we'll ignore).

:::think
The spacecraft is moving away at $v$. The station compares the carrier that comes back with the $f$ it sent. How far below $f$ is it, to first order in $v/c$?

```formula
lhs: \Delta f
answer: 2 * f * v / c
vars: [f, v, c]
catch:
  - answer: f * v / c
    say: That's how much lower the spacecraft hears it. The signal still has to come home.
  - answer: f * (1 - 2 * v / c)
    say: That's the frequency that comes back. How far below f is it?
  - answer: f * (1 - (1 - v / c) ^ 2)
    say: That's right, and you've kept more than you need. Drop the square of v/c, which is a part in a hundred million.
```

---

The spacecraft is receding, so it hears the uplink already lowered, at $f(1 - v/c)$. It retransmits exactly that frequency, and because it's still receding, the station hears the downlink lowered once more:

$$f\left(1 - \frac{v}{c}\right)^2 = f\left(1 - \frac{2v}{c} + \frac{v^2}{c^2}\right) \approx f\left(1 - \frac{2v}{c}\right)$$

The square of $v/c$ is a part in $10^8$, and we drop it. So the shift is applied twice, once on the uplink and once on the downlink, and it comes to $\Delta f \approx 2fv/c$.
:::

Turn that around and the shift gives us the speed:

$$\Delta f \approx \frac{2 f\,v}{c} \qquad\Longrightarrow\qquad v = \frac{c\,\Delta f}{2 f}$$

Here $v$ is the range rate, the rate at which the distance is growing, positive for a receding spacecraft. And notice what came back down: the station's own frequency, shifted twice. The station measures the shift against its own reference clock, a hydrogen maser, so nothing depends on the stability of the spacecraft's oscillator.

:::example[How fine is a hertz?]
An X-band uplink runs at $f = 7.2\,\text{GHz}$. What velocity does a Doppler shift of $1\,\text{Hz}$ correspond to?

---

Put the numbers in:

$$v = \frac{c\,\Delta f}{2f} = \frac{2.998\times10^{8} \times 1}{2\times7.2\times10^{9}} = 0.0208\,\text{m/s} = 20.8\,\text{mm/s}$$

So one hertz is about 2 centimeters per second of line-of-sight speed. Frequency can be measured to a small fraction of a hertz, so the line-of-sight velocity is measurable to tenths of a millimeter per second, or better in good conditions (published precision figures are of order $0.01$ to $0.1\,\text{mm/s}$).

Why would a navigator care about a millimeter per second? Let an error that size run for a day. It's $10^{-3}\,\text{m/s} \times 86{,}400\,\text{s}$, which is $86\,\text{m}$ off in where we think the spacecraft is, and it keeps growing until somebody corrects it.
:::

Doppler tells us how fast the distance is changing. For the distance itself there's [[two-way-ranging|two-way ranging]], which is timing an echo. The station modulates a coded signal (a sequence of tones or a pseudo-random code, a pattern it can recognize when it comes back) onto the uplink, the spacecraft returns it, and the station measures the round-trip time $\tau$. In that time the signal has crossed the distance twice, out and back, at speed $c$, so

$$d = \frac{c\,\tau}{2}$$

Each nanosecond of round trip is $(3\times10^8\,\text{m/s})(10^{-9}\,\text{s})/2$, which is 15 cm of range. The measured time also includes the delays inside the electronics, which are calibrated and subtracted. And I've cheated a little: the spacecraft moves while the signal is in flight, so in practice the ranging and Doppler data are processed together with a model of its motion, rather than putting each measurement through $d = c\tau/2$ on its own. The idea is the same. The figure puts the two measurements side by side.

::figure[The two radio measurements. The returned carrier is lowered in frequency in proportion to the speed of recession along the line of sight, and the round-trip time of a coded signal gives the distance; motion across the line of sight shows in neither.]{src="figures/deep-space-network-doppler-ranging.svg" alt="A ground station on the Earth sends an uplink carrier at frequency f to a receding spacecraft, whose transponder sends it back; the returned wave crests are stretched, arriving at about f times one minus 2v over c. Only the component of the spacecraft's velocity along the line of sight, v, is measured; the component across it is not seen. A coded signal sent out and returned after a round-trip time tau has covered the distance d twice, so d equals c tau over 2."}

```problem
id: doppler-v
level: 1
quick: true
params:
  fg: {choice: [2.1, 7.2, 34.5]}
  df: {range: [50, 5000], step: 50}
  clight: 299792458
derived:
  v: clight * df / (2 * fg * 1e9)
prompt: |
  A station transmits a carrier at ${{fg}}\,\text{GHz}$ and receives it back from a transponding spacecraft shifted by ${{df}}\,\text{Hz}$. What range rate does that two-way Doppler shift correspond to, in m/s?
answer: v
unit: m/s
tolerance: 0.02
hints:
  - $v = c\,\Delta f / (2f)$. The 2 is there because the shift happens twice, once on the way up and again on the way back.
solution: |
  The shift is applied on the uplink and again on the downlink, so divide by twice the carrier frequency:

  $$v = \frac{c\,\Delta f}{2f} = \frac{2.998\times10^{8} \times {{df}}}{2 \times {{fg}}\times10^{9}} \approx {{v:4}}\,\text{m/s}$$
```

```problem
id: short-burn
level: 2
params:
  dvp: {range: [8, 20], step: 0.5}
  ang: {range: [30, 60], step: 5}
  k: {choice: [0.92, 0.94, 0.96, 1.03, 1.05]}
  au: {choice: [0.8, 1.2, 1.6]}
derived:
  df: round(2 * 7.2e9 * dvp * k * cosd(ang) / 299792458, 1)
  vl: df * 299792458 / (2 * 7.2e9)
  cs: cosd(ang)
  dva: vl / cs
  short: dvp - dva
prompt: |
  A probe ${{au}}\,\text{AU}$ from the Earth has fired its engine to correct its course. The plan was a velocity change of ${{dvp}}\,\text{m/s}$, in a direction ${{ang}}^\circ$ away from the line that runs from the Earth out through the probe. The probe can hold its direction well. Whether the engine gave its full push is another matter, and it carries no instrument that would tell you.

  A station was tracking it the whole time, with a $7.2\,\text{GHz}$ carrier that the probe sends straight back. Allowing for the motion the probe had anyway, the returning carrier is ${{df:.1f}}\,\text{Hz}$ lower after the burn than it was before.

  How much velocity still has to be added by a second burn in the same direction? Make it negative if the first one gave too much.
answer: short
unit: m/s
abs: 0.06
hints:
  - What speed does the shift stand for, and in which direction?
  - The station sees only the part of the velocity change that lies along its line of sight.
solution: |
  The only witness is the Doppler shift, so turn it into a speed. The carrier went out and back, so it was shifted twice:

  $$v = \frac{c\,\Delta f}{2f} = \frac{2.998\times10^{8} \times {{df:.1f}} }{2 \times 7.2\times10^{9}} \approx {{vl}}\,\text{m/s}$$

  That's only the component along our line of sight. The burn made an angle of ${{ang}}^\circ$ with that line, so its full size is the component [divided by the cosine](lesson:vectors-kinematics):

  $$\Delta v = \frac{ {{vl}} }{\cos {{ang}}^\circ} \approx {{dva}}\,\text{m/s}$$

  The plan was ${{dvp}}\,\text{m/s}$, so ${{short:.2f}}\,\text{m/s}$ is still to come. The distance didn't matter, except that the news was some minutes old when it reached us.

  All of this leans on the probe having pointed the right way. A burn at right angles to our line of sight would hardly have moved the carrier at all.
```

## Where on the sky: delta-DOR

Doppler and ranging both measure *along the line of sight*: how far away the spacecraft is, and how fast that distance is changing. Neither one says where the spacecraft lies on the sky. Over several days the changing geometry, as the Earth rotates and the spacecraft moves, fills in the rest. For a sharper answer the DSN uses [[delta-dor|delta differential one-way ranging]] (delta-DOR). Two stations on different continents record the spacecraft's signal at the same time, and then both observe a quasar, an extragalactic radio source whose direction is known extremely well. The *difference* in the arrival time of the spacecraft's signal at the two stations gives the angle between the baseline and the spacecraft.

Why does a time difference give an angle? The source is so far away that its wavefronts arrive as flat planes. A plane wave traveling at angle $\theta$ to a baseline of length $B$ reaches one station first and has to travel an extra path $B\cos\theta$ to reach the other, so the delay between the two stations is

$$\tau = \frac{B\cos\theta}{c}$$

::figure[Delta-DOR geometry. A flat wavefront from a distant source reaches one station before the other; the extra path $B\cos\theta$, divided by $c$, is the delay the stations measure.]{src="figures/deep-space-network-delta-dor.svg" alt="Two stations a baseline B apart receive the same plane wavefront from a distant source arriving at angle theta to the baseline. The wavefront reaches station 2 first; to reach station 1 it must travel an extra path B cos theta, so the delay between the stations measures the angle."}

:::think
The timing is uncertain by a small amount $\delta\tau$. How large an uncertainty $\delta\theta$ does that leave in the angle? Give its size, without worrying about the sign.

```formula
lhs: \delta\theta
answer: c * dt / (B * sin(theta))
vars: [c, dt, B, theta]
symbols: {dt: \delta\tau, theta: \theta}
catch:
  - answer: c * dt / (B * cos(theta))
    say: You've divided by the cosine. What do you get when you differentiate it?
  - answer: c * dt / B
    say: That's right for a source square to the baseline. What if it isn't?
  - answer: B * sin(theta) * dt / c
    say: You have the derivative right. It gives the change in delay for a change in angle, and here you want it the other way around.
```

---

Differentiate $\tau = B\cos\theta/c$: a small change $\delta\theta$ changes the delay by $\delta\tau = -B\sin\theta\,\delta\theta/c$. The minus sign only says which way the delay moves, so take the sizes and solve for the angle:

$$\delta\theta = \frac{c\,\delta\tau}{B\sin\theta}$$
:::

Unless the source is close to the direction of the baseline, that's roughly

$$\delta\theta \approx \frac{c\,\delta\tau}{B}$$

which drops the geometric factor $\sin\theta$. What it says is that the angle error is the timing error turned into a distance, $c\,\delta\tau$, divided by the baseline. A longer baseline gives a finer angle, and that's why the two stations are on different continents. With $B \approx 10^4\,\text{km}$, a tenth of a nanosecond of timing gives

$$\delta\theta \approx \frac{(3\times10^{8}\,\text{m/s})(10^{-10}\,\text{s})}{10^{7}\,\text{m}} = 3\times10^{-9}\,\text{rad}$$

which is 3 nanoradians.

Timing two stations a continent apart to a tenth of a nanosecond is hard, because their clocks aren't perfectly matched and the signal comes down through a different stretch of atmosphere above each one. That's what the quasar is for. Its signal suffers from much the same errors, and its direction is known, so subtracting the quasar's measurement from the spacecraft's cancels the errors that the two share, from clocks and the atmosphere. What's left is a position on the sky accurate to a few nanoradians, and at interplanetary distances that's hundreds of meters. At 1 AU, for instance, 3 nanoradians is $3\times10^{-9} \times 1.496\times10^{11}\,\text{m}$, about 450 m.

```problem
id: delta-dor-error
level: 3
params:
  B: {choice: [8000, 10000, 11000]}
  dt: {choice: [0.05, 0.1, 0.2, 0.5]}
  r: {choice: [0.5, 1, 1.5, 5]}
  clight: 299792458
derived:
  dth: clight * dt * 1e-9 / (B * 1e3)
  nrad: dth * 1e9
  pos: dth * r * AU
prompt: |
  Two stations ${{B}}\,\text{km}$ apart have both listened to a spacecraft ${{r}}\,\text{AU}$ away and then to a quasar beside it on the sky. With the shared errors taken out, the difference in arrival time at the two stations is known to ${{dt}}\,\text{ns}$, and the spacecraft lies nearly square to the line between them. The navigators want to know how far off, in meters, their idea of where the spacecraft is could be.
answer: pos
unit: m
tolerance: 0.03
hints:
  - What does a pair of stations measure, a distance or a direction?
  - Find the angular error in radians first, then multiply by the distance.
solution: |
  Two stations measure a direction, so what we get first is an angle. The timing error times $c$ is a distance, and dividing by the baseline turns it into radians: $\delta\theta = \dfrac{c\,\delta\tau}{B} = \dfrac{2.998\times10^{8}\times {{dt}}\times10^{-9}}{ {{B}}\times10^{3}} \approx {{dth:4}}\,\text{rad}$, which is ${{nrad:3}}\,\text{nrad}$.

  Then the angle becomes a distance across the line of sight when we multiply it by the range: $r\,\delta\theta = {{r}} \times 1.496\times10^{11} \times {{dth:4}} \approx {{pos:3}}\,\text{m}$.

  Each nanoradian of angle is only about 150 m for every AU of distance, which is why delta-DOR is used for the most precise orbit determination.
```

## Light time: the delay no one can engineer away

There's one thing about the link that no dish or receiver can improve. Radio travels at $c$, and one astronomical unit is $1.496\times10^{11}\,\text{m}$, so

$$t_{\text{light}} = \frac{d}{c} = \frac{1.496\times10^{11}\,\text{m}}{2.998\times10^{8}\,\text{m/s}} \approx 499\,\text{s per AU} \approx 8.3\,\text{min per AU}$$

That's the [[light-time]], and 8.3 minutes per AU is the number I'd remember. To Mars it varies with the positions of the two planets in their orbits, and the round trip is twice the one-way figure:

| Destination | One-way light time |
|---|:--:|
| The Moon | 1.3 s |
| Mars at closest approach (about 0.37 AU) | about 3 min |
| Mars near the far side of the Sun (about 2.7 AU) | about 22 min |
| Jupiter | 35 to 52 min |
| Voyager 1 (about 173 AU at the end of 2026) | 24 h |

That delay shapes how every deep-space mission is operated. The plainest consequence is that nobody can steer a spacecraft live. A command from Earth takes minutes to arrive and its result takes minutes more to come back, so Mars rovers are driven by plans. The team studies the previous day's pictures, writes a day's sequence of commands and uploads it, and the rover carries it out on its own.

The dangerous phases have to be autonomous. Curiosity's entry, descent and landing took about seven minutes, the "seven minutes of terror", and the signal confirming the landing took about 14 minutes to reach the Earth. Put those two numbers next to each other. When the team first heard that the rover was entering the atmosphere, it had already been on the ground, or lost, for about seven minutes. Every event in the sequence (parachute, rocket descent, sky crane) had to work with no human in the loop.

For the same reason a spacecraft has to look after itself when something goes wrong, and so spacecraft carry fault protection. One that detects a fault puts itself into a safe state and waits for the ground, because the ground can't respond for an hour, or a day.

Time needs careful bookkeeping, too. Every telemetry value is stamped on board with the *time it was measured*. The DSN receives it at least one light time after that, and the engineers react to it later still, so what's on the screen in the control room is always some minutes old.

And every so often the Sun gets in the way. About every 26 months it lies nearly between the Earth and Mars, which is called solar conjunction, and the solar corona scrambles the signal. Missions commonly stop commanding for a couple of weeks and wait it out.

```problem
id: light-time
level: 1
quick: true
params:
  d: {choice: [0.4, 0.7, 1.5, 2.5, 5.2, 9.5, 30, 160]}
  clight: 299792458
derived:
  s: d * AU / clight
  mn: s / 60
prompt: |
  How long, in minutes, does a radio signal take to travel one way from Earth to an object ${{d}}\,\text{AU}$ away? (Take 1 AU $= 1.496\times10^{11}\,\text{m}$.)
answer: mn
unit: min
tolerance: 0.02
solution: |
  The signal travels at $c$, so the time is the distance divided by $c$:

  $$t = \frac{d}{c} = \frac{ {{d}} \times 1.496\times10^{11} }{2.998\times10^{8}} \approx {{s:4}}\,\text{s}$$

  which is about ${{mn:3}}\,\text{min}$.
```

```problem
id: lander-autonomy
type: self
level: 2
prompts:
  - |
    A Mars lander will arrive when the planet is $1.3\,\text{AU}$ from Earth. Its entry, descent and landing sequence takes 7 minutes. Calculate the one-way light time, then explain what it means for how the landing has to be designed, and what the ground team can and cannot do during the event.
  - |
    A rover on Mars at $2.0\,\text{AU}$ meets an unexpected obstacle and stops. Estimate how long it takes before the team on Earth even *knows* it has stopped, and how long before a new command could take effect. What design choices does this force on the rover?
rubric:
  - Computes the light time correctly ($\approx 499\,\text{s}$ per AU, so about 10.8 min at 1.3 AU and 16.6 min at 2.0 AU)
  - (For the lander) Notes that the whole landing is over before news of its start arrives, so it must be fully autonomous and pre-programmed
  - (For the lander) Describes what the ground can do (monitor, prepare, log, react afterward) and why it cannot intervene
  - (For the rover) The rover needs onboard hazard detection and a safe-stop behavior, and operations are planned in advance in daily sequences
solution: |
  One AU is about 499 s of light time, so for the lander at 1.3 AU the delay is about $649\,\text{s}$, or $10.8\,\text{min}$. That's longer than the whole 7-minute landing. By the time the first sign of atmospheric entry reaches Earth, the lander is already down or lost. So the landing has to be fully pre-programmed and autonomous: the spacecraft senses its own state, deploys the parachute and fires the descent engines on its own timetable. All the ground team can do is watch the telemetry as it arrives, late.

  For the rover at 2.0 AU the one-way delay is $998\,\text{s}$, about $16.6\,\text{min}$. The team learns that it has stopped 16.6 min after the event, and a new command sent at once takes effect another 16.6 min later, more than half an hour in all (longer if the response has to be planned). So the rover has to detect hazards itself, stop safely and wait, and routine operations become a daily cycle of planning, uploading, executing and downloading.
```

```problem
id: watch-the-burn
type: self
level: 2
prompt: |
  A spacecraft is about to go into orbit around Mars. It has to brake with a single burn of 26 minutes, and if it doesn't lose enough speed it will fly on past the planet. The last ranging signal before the burn came back to the station $1{,}500\,\text{s}$ after it was sent.

  The flight director writes: "I'll have our best engine specialist at the console. If the thrust comes out low, say three minutes into the burn, we'll see it on the screen, and we'll send a command to burn longer."

  Write the reply you'd send. Say when the fault would appear on the screen and when the earliest command could take effect, and say what you'd have on the spacecraft instead.
rubric:
  - Halves the round trip to get a one-way light time of 750 s, or 12.5 min
  - The fault shows 15.5 min after the burn began, and a command sent that instant arrives at 28 min, after the planned burn is over
  - The spacecraft has to do it alone, for example by ending the burn on the speed it has measured with its accelerometers and not on the clock
  - (Bonus) Says what the ground can usefully do, such as rehearse the faults beforehand and have the next commands ready
solution: |
  The $1{,}500\,\text{s}$ is there and back, so the light time is $750\,\text{s}$, or 12.5 minutes (which puts Mars about $1.5\,\text{AU}$ away). A fault three minutes into the burn reaches the screen at 15.5 minutes. If somebody had a command ready and sent it that very second, it would get there at 28 minutes, and the planned burn ended at 26. Nobody would send it that quickly, either. So the person at the console would be watching something that nobody can change anymore.

  What I'd have on board is a burn that ends when the job is done. The spacecraft carries accelerometers. Let it add up the speed it has lost and shut the engine down when that reaches the planned figure, with a longest time as a backstop, so that a weak engine simply burns longer. I'd also want it to go over to a backup by itself if the thrust stops altogether, and to restart the burn if its computer resets in the middle.

  The engine specialist is still worth having, a few months earlier. That's when the faults can be tried out in simulation and the responses loaded.
```

:::recap
- The DSN has three complexes spaced roughly a third of the way around the Earth (California, Spain, Australia), so that a distant spacecraft is almost always in view of one of them. Each has 70 m and 34 m dishes.
- Sensitivity is measured by $G/T$. A 70 m dish ($\approx$ 74 dBi) with a cooled receiver ($T_{\text{sys}} \approx 20\,\text{K}$ at X-band) reaches about 61 dB/K, 14.5 times better than a room-temperature receiver on the same dish. Arraying adds the areas of the dishes, $10\log_{10}N$ dB for $N$ equal dishes.
- The maximum data rate falls as $1/d^2$, by 6 dB for each doubling of distance.
- Two-way Doppler gives the range rate, $v = c\,\Delta f/(2f)$ (about 21 mm/s per hertz at 7.2 GHz); two-way ranging gives the distance, $d = c\tau/2$; delta-DOR measures the angle on the sky to nanoradians.
- The light time is $\approx 8.3\,\text{min}$ per AU, 3 to 22 minutes for Mars. It's the reason landings are autonomous, spacecraft carry fault protection and operations are planned in advance. Next we move from radio to lasers: first [how a laser works](lesson:laser-physics), then [optical communication](lesson:optical-comms).
:::
