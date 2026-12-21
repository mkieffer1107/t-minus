---
id: diodes
title: Diodes and LEDs
summary: The PN junction as a one-way valve for current, why its current is exponential in voltage, and what it does in rectifiers, Zener regulators, LEDs and the protection of a flight board.
minutes: 38
prereqs:
  - kirchhoff-dividers
exercises:
  - kirchhoff-dividers
  - charge-voltage-current
objectives:
  - Explain how a PN junction conducts in one direction, and why its current is exponential in voltage
  - Use the constant-voltage-drop model to analyze diode circuits, and say when it fails
  - Size an LED's current-limiting resistor
  - Design a Zener regulator and estimate rectifier ripple
  - Explain flyback, reverse-polarity protection and diode OR-ing on a flight board
terms:
  - semiconductor
  - pn-junction
  - diode
  - forward-voltage
  - light-emitting-diode
  - zener-diode
  - flyback-diode
  - doping
  - rectifier
notes: "Semiconductor physics at the band-gap/depletion-region picture level (physics background, keep it
  honest but short). Exponential I-V curve then the 0.7 V model. circuit-lab presets: led-resistor,
  half-wave-rectifier, zener-regulator, rl-kick, reverse-polarity, diode-or (the last four protective jobs).
  All quoted circuit numbers come from scratch simulations of the presets."
---

A rocket's avionics bay holds a few dozen diodes, and most of them spend the flight doing nothing. One sits across each valve coil and stays idle until the valve closes. At that moment it stops a spike of a kilovolt or so from destroying the transistor that drove the coil. Another sits in the battery lead, passing current the right way and attracting no notice, until somebody connects the battery backward on the pad at two in the morning. Then it saves the flight computer.

A diode is a one-way valve for current. It's also the first circuit element in this course that isn't linear, and that changes how we analyze a circuit. We can't just write down Kirchhoff's laws and solve them anymore. We guess what each diode is doing, solve the circuit that the guess produces, and then check the guess.

## A one-way valve made of silicon

How do you build something that lets current through one way and not the other? You start with silicon, which on its own hardly conducts at all.

Silicon is a [[semiconductor]]. Its band gap, about $1.12\,\text{eV}$, is small enough that at room temperature heat lifts a few electrons into the conduction band, about $10^{10}\,\text{cm}^{-3}$ of them, and that's far too few for it to conduct well. So we add the carriers ourselves, which is called [[doping|doping]]. A few parts per million of phosphorus donate electrons to the crystal and make it n-type silicon. Boron does the opposite: it accepts electrons and leaves mobile holes behind, which makes p-type. Either way it's now the dopant, and not the temperature, that sets how many carriers there are.

Now put p-type silicon against n-type. That's a [[pn-junction]], and something happens at the boundary right away. The n side is crowded with free electrons and the p side has almost none, so electrons diffuse across into the p side, and holes diffuse the other way into the n side. But the dopant atoms can't move, and each one was neutral only because of the carrier that came with it. When the carriers leave, they leave behind fixed dopant ions with nothing to neutralize them. These ions fill a thin layer on either side of the boundary, called the depletion region, and they set up a built-in field across it and a potential barrier of roughly $0.7\,\text{V}$ in silicon.

You might expect the diffusion to carry on until the two sides are thoroughly mixed. It doesn't, and nothing outside has to stop it. Each carrier that crosses adds to the charge of the ions, and so to the field that pushes the next one back.

## Why the current is exponential

We want the current through the junction as a function of the voltage across it, and the place to look is the energy of an electron as it moves along the device.

::figure[The junction at rest. Fixed ions in the depletion region set up a field and an energy step for electrons. The few electrons that climb the step are balanced by the minority electrons that fall down it, and holes do the mirror image.]{src="figures/diodes-junction.svg" alt="A p-n junction at rest. Top: p-type silicon with mobile holes on the left, n-type silicon with mobile electrons on the right, and between them a depletion region holding only fixed negative and positive ions, whose field points from n to p. Bottom: an electron's energy along the same line, high on the p side and low on the n side, a step of about 0.7 eV. A few energetic electrons from the n side climb the step; minority electrons made by heat on the p side fall down it, the current I s."}

The upper half of the figure is the junction we just built, and the lower half is the energy an electron has at each point along it. The electrons on the n side sit at the bottom of a step about 0.7 eV high. Even with nothing connected to the device, two streams of electrons are crossing that step all the time, in opposite directions.

The first stream climbs. The electrons on the n side have thermal energy, a few of them happen to have a lot of it, and those few are carried up and over the step.

The second stream falls. Heat keeps generating a few free electrons on the p side too (minority carriers, since holes far outnumber them there), and any of them that wanders to the edge of the depletion region is swept down the step by its field. Now, an electron falling down a step doesn't care how high the step is. So this second current depends only on how fast heat makes minority carriers, and we call it $I_s$.

With no voltage applied, nothing flows on average, so the two streams have to cancel, and that tells us the climbing current is equal to $I_s$ as well. Holes do the same thing in mirror image, and their two streams behave in the same way, so I'll talk only about the electrons.

Now apply a voltage $V$, positive on the p side. Almost all of it appears across the depletion region, because that's the only part of the silicon with few carriers and so a high resistance, and there it lowers the step by $qV$.

What does a lower step do to the two streams? The falling current doesn't notice, as we said, and stays at $I_s$. The climbing current notices a great deal. The electrons on the n side share their energy according to the Boltzmann distribution, so the fraction with enough energy to climb a step of height $E$ is proportional to $e^{-E/k_BT}$. Lower the step from $E$ to $E - qV$ and that fraction becomes

$$e^{-(E - qV)/k_BT} = e^{-E/k_BT}\;e^{qV/k_BT}$$

which is the old fraction multiplied by $e^{qV/k_BT}$. So the climbing current goes from $I_s$ to $I_s e^{qV/k_BT}$. The net current is the difference of the two streams, $I = I_s e^{qV/k_BT} - I_s$.

::figure[Forward bias lowers the step and lets an exponentially growing number of electrons over it. Reverse bias raises it until none climb, and only the small current $I_s$ is left, flowing back.]{src="figures/diodes-bias.svg" alt="The junction under forward and reverse bias. Forward bias (p side positive) narrows the depletion region and lowers the energy step by qV, so many electrons from the n side climb it and the current grows exponentially with the voltage. Reverse bias (p side negative) widens the depletion region and raises the step by qV, so no electron climbs it and only the small current I s of minority electrons falls back the other way."}

Take out the common factor $I_s$, give the combination $k_BT/q$ the name $V_T$, and that difference is the [[diode]] equation, due to Shockley:

$$I = I_s\left(e^{V/(nV_T)} - 1\right), \qquad V_T = \frac{k_BT}{q}$$

There's an $n$ in there that our argument didn't produce. What we derived is the case $n = 1$. Real diodes follow the same law with an ideality factor $n$ between 1 and 2, and the values above 1 come from electrons and holes that recombine inside the depletion region. That's a refinement this course doesn't develop.

Let's read the equation back. The thermal voltage $V_T$ is the thermal energy $k_BT$ written as a voltage, about $25.9\,\text{mV}$ at $300\,\text{K}$, so the exponent is an energy divided by an energy, as it has to be, and every $nV_T$ of forward voltage multiplies the current by another factor of $e$. At $V = 0$ the two terms cancel and no current flows, which is where we started. For a reverse voltage of more than a few $V_T$ the exponential vanishes and $I \to -I_s$. The raised step has stopped all the climbing, and only the falling current is left.

How big is $I_s$? For a small silicon diode it's around $10^{-14}\,\text{A}$, which is why a reverse-biased diode counts as off. I should say that the reverse current you'd measure on a real part is larger than that, picoamps to nanoamps, because carriers are also generated inside the depletion region and leak across the surface of the chip.

One practical matter before we use the thing. The arrow in the schematic symbol points in the direction of conventional current. The bar is the cathode, and on the real part it's marked by a stripe.

:::think
For $n = 1$, how much does the voltage have to rise to multiply the current by ten? What does that tell us about a diode's voltage over the range from $1\,\text{mA}$ to $100\,\text{mA}$?

---

Well into forward bias the exponential is enormous, so we can ignore the $-1$. A factor of ten in current needs $e^{\Delta V/V_T} = 10$. Take the logarithm of both sides and $\Delta V = V_T \ln 10 \approx 59.5\,\text{mV}$. That's about 60 mV for each decade of current.

From $1\,\text{mA}$ to $100\,\text{mA}$ is two decades, so the voltage rises by only $0.12\,\text{V}$. The simulator's diode ($I_s = 10\,\text{fA}$, $n = 1$) sits at $0.655\,\text{V}$ at $1\,\text{mA}$ and at $0.774\,\text{V}$ at $100\,\text{mA}$. A hundredfold change in current moves the voltage by about 20%, so a conducting diode behaves almost like a fixed voltage.
:::

```problem
id: decade-current
level: 2
params:
  i1: {range: [0.5, 5], step: 0.5}
  dv: {range: [20, 150], step: 10}
derived:
  vt: 0.02585
  ratio: exp(dv / 1000 / vt)
  i2: i1 * ratio
prompts:
  - |
    A silicon diode ($n = 1$, $T = 300\,\text{K}$) carries ${{i1}}\,\text{mA}$. Its forward voltage is raised by ${{dv}}\,\text{mV}$. What current does it carry now, in mA?
  - |
    A conducting diode was passing ${{i1}}\,\text{mA}$, and the voltage across it is raised by ${{dv}}\,\text{mV}$. Take $n = 1$ and $V_T = 25.85\,\text{mV}$. What is the new current, in mA?
answer: i2
unit: mA
tolerance: 0.04
hints:
  - Well into forward bias the $-1$ doesn't matter, so $I \propto e^{V/V_T}$.
  - The ratio of the two currents is $e^{\Delta V / V_T}$.
solution: |
  The diode is conducting, so we can drop the $-1$ and the current goes as $e^{V/V_T}$. Divide the new current by the old one and everything cancels except the change in voltage, $I_2/I_1 = e^{\Delta V/V_T}$:

  $$\frac{I_2}{I_1} = e^{ {{dv}}\,\text{mV} / 25.85\,\text{mV} } = {{ratio:4}}$$

  so $I_2 = {{ratio:4}} \times {{i1}}\,\text{mA} \approx {{i2:3}}\,\text{mA}$.

  A small change of voltage makes a large change of current. That's why you never connect a diode or an LED directly across a voltage source.
```

## The constant-drop model

Nobody designs circuits with the exponential, because they rarely need to. We just saw that a conducting diode's voltage hardly moves while its current changes a hundredfold, and that suggests a much simpler picture. The **constant-drop model** treats the diode as an open circuit below its [[forward-voltage]], $V_F$, and once it conducts, as a fixed $0.7\,\text{V}$ (for silicon) whatever the current.

That gives us back linear circuits, with one catch. The diode is now one of two things, a gap or a 0.7 V source, and we don't know which until we've solved the circuit. So we guess whether each diode is on or off, solve the linear circuit that results with [Kirchhoff's laws](lesson:kirchhoff-dividers), and then check the guess. A diode we took as on has to be carrying forward current, and one we took as off has to have less than $V_F$ across it. If a check fails, that guess was wrong and we change it and solve again.

It's a crude model, and you should know where it lets you down. The first place is a circuit where 0.7 V isn't small next to the other voltages, such as one running from a 1.5 V cell. The second is a circuit whose currents span several decades, since each decade moves the voltage by 60 mV. The third is high current: a rectifier diode such as the 1N4007 drops roughly 0.9 to 1 V at 1 A (the datasheet gives the curve). Two more things are worth carrying around. The drop changes with temperature, by about $-2\,\text{mV/°C}$, and Schottky diodes, a different kind of junction, drop only 0.2 to 0.4 V.

## Driving an LED

A [[light-emitting-diode]] is a diode made of a compound semiconductor with a direct band gap, in which electrons and holes recombine by emitting a photon with roughly the band-gap energy. A bigger gap means a bluer photon, and it also means a higher forward voltage. In the simulator, at 10 mA, the drops are these:

| LED color | $V_F$ at 10 mA |
|:--|:--:|
| red | 1.9 V |
| green | 2.2 V |
| blue and white | 3.0 V |

Real parts vary by a few tenths of a volt, so take $V_F$ from the datasheet.

Suppose we want to light one from a 5 V rail. The natural first idea is to connect it straight across the supply, and that's the one thing you never do. The current is exponential in the voltage, so a few tenths of a volt too much would multiply the current many times over. An LED is normally driven through a current-limiting resistor in series, and the constant-drop model sizes that resistor in one step.

The LED and the resistor are in series, so they carry the same current. Go around the loop: the LED takes its $V_F$, so the resistor has to take the rest of the supply, $V_S - V_F$. We know the voltage across the resistor and the current we want through it, and [[ohms-law|Ohm's law]], $R = V/I$, gives the resistance:

:::key[Sizing an LED resistor]
$$R = \frac{V_S - V_F}{I_\text{LED}}$$

Round to a standard value, then recompute the current. Small indicator LEDs run at 2 to 20 mA, and 30 mA is a typical absolute maximum.
:::

:::example[An indicator LED on a 5 V rail]
A red LED ($V_F \approx 1.9\,\text{V}$) is driven from 5 V through 330 Ω. Predict the current with the constant-drop model, then check the prediction against the exponential law. What is the LED's voltage really?

---

Start with the constant-drop model. The LED takes 1.9 V, which leaves $5 - 1.9 = 3.1\,\text{V}$ across the resistor, so

$$I = \frac{3.1\,\text{V}}{330\,\Omega} = 9.39\,\text{mA}$$

Now let's see how far wrong that could be. The 1.9 V was the LED's drop at 10 mA, and we've found 9.4 mA, slightly less current, so the true voltage is slightly lower. How much lower? The exponential law says the voltage moves by $nV_T$ times the logarithm of the current ratio, and for an LED with $n = 2$ that's $\Delta V = 2V_T\ln(9.4/10) \approx -3\,\text{mV}$. So $V_F = 1.897\,\text{V}$. Those 3 mV go to the resistor instead, and they change the current by $3\,\text{mV}/330\,\Omega$, about 10 µA.

Ten microamps out of nine milliamps. The constant-drop answer stands, and this is how it usually goes: an error of tens of millivolts in $V_F$ matters only when the resistor's share of the voltage is about that small too.
:::

::widget{name="circuit-lab" circuit="led-resistor"}

Set R1 to 330 Ω and check the example. You should see about 9.4 mA, with 1.90 V across the red LED. Now switch the color to blue. The blue LED takes 3.0 V, which leaves 2 V for the resistor instead of 3.1 V, and the current drops to about 6.1 mA. Then drag R1 over its whole range and keep an eye on the LED voltage. From 10 kΩ down to 47 Ω the current grows nearly two-hundredfold, and the LED voltage rises by only 0.27 V. That's about 0.12 V for each tenfold change in current, which is the 60 mV per decade again, doubled by the LED's $n$.

:::think
Suppose we want a blue LED ($V_F \approx 3.0\,\text{V}$) at 10 mA on a 3.3 V board. What resistor does the formula give, and why is the design fragile?

---

The formula gives $R = 0.3\,\text{V} / 10\,\text{mA} = 30\,\Omega$, and there's nothing wrong with the arithmetic. The trouble is that the resistor drops only 0.3 V. A spread of 0.1 V in $V_F$ from one part to the next is normal, and here it changes the resistor's voltage, and so the current, by a third. A resistor can regulate the current only if it carries a reasonable share of the voltage. The remedies are a 5 V rail, a color with a lower $V_F$, or a constant-current driver.
:::

```problem
id: led-resistor
level: 1
quick: true
cases:
  - {colour: red, vf: 1.9}
  - {colour: green, vf: 2.2}
  - {colour: yellow, vf: 2.1}
  - {colour: blue, vf: 3.0}
params:
  vs: {choice: [5, 9, 12]}
  i: {range: [5, 20], step: 1}
derived:
  r: (vs - vf) / (i / 1000)
prompts:
  - |
    A {{colour}} LED with $V_F = {{vf}}\,\text{V}$ is to run at ${{i}}\,\text{mA}$ from a ${{vs}}\,\text{V}$ supply. What series resistance does it need?
  - |
    Size the current-limiting resistor for a {{colour}} indicator LED ($V_F = {{vf}}\,\text{V}$) on a ${{vs}}\,\text{V}$ rail, for ${{i}}\,\text{mA}$.
answer: r
unit: Ω
hint: The resistor carries the LED current and takes whatever voltage the LED doesn't.
solution: |
  The LED takes ${{vf}}\,\text{V}$ of the supply, so the resistor has $V_S - V_F = {{vs}} - {{vf}}$ volts across it, and it has to pass ${{i}}\,\text{mA}$:

  $$R = \frac{ {{vs}} - {{vf}} }{ {{i}}\times10^{-3} } = {{r:3}}\,\Omega$$

  In practice we'd pick the nearest standard value above that and recompute the current.
```

```problem
id: led-supply-sag
level: 3
params:
  vs: {range: [4.5, 5.5], step: 0.1}
  r: {choice: [100, 150, 220]}
  sag: {range: [0.3, 0.8], step: 0.1}
derived:
  vf: 3.0
  i1: (vs - vf) / r * 1000
  i2: (vs - sag - vf) / r * 1000
  drop: 100 * (1 - i2 / i1)
prompt: |
  A white LED ($V_F \approx 3.0\,\text{V}$, constant-drop model) runs from a ${{vs}}\,\text{V}$ rail through ${{r}}\,\Omega$. During a burst of actuator current the rail sags by ${{sag}}\,\text{V}$. By what percentage does the LED current fall?
answer: drop
unit: "%"
hints:
  - Find the current before the sag and the current during it.
  - In this model the LED voltage stays at 3.0 V, so the whole sag comes out of the resistor's voltage.
solution: |
  Before the sag the resistor has the rail less the LED's 3.0 V across it, so $I_1 = ({{vs}} - 3.0)\,\text{V}/{{r}}\,\Omega = {{i1:3}}\,\text{mA}$.

  During the sag the LED still takes its 3.0 V, so the resistor loses the whole ${{sag}}\,\text{V}$, and $I_2 = ({{vs}} - {{sag}} - 3.0)\,\text{V}/{{r}}\,\Omega = {{i2:3}}\,\text{mA}$.

  The resistance is the same both times and cancels, so the current falls by $1 - I_2/I_1 = {{sag}}/({{vs}} - 3.0) = {{drop:3}}\,\%$. That's a much larger fraction than the ${{sag}}\,\text{V}$ sag is of the rail, because the resistor's share of the voltage was small to begin with.
```

## Rectifiers

A [[rectifier]] turns alternating current into current that flows one way. The simplest one is a single diode in series with the load, which passes the positive half-cycles and blocks the negative ones. Put a capacitor across the load and it charges up to the peak, then supplies the load in the gaps between peaks. Rockets run on batteries, so you'll meet this circuit mostly in ground equipment and chargers, but the same diode and capacitor form the peak detector inside a lot of sensor circuits.

::widget{name="circuit-lab" circuit="half-wave-rectifier"}

Look at it first with the capacitor out. Vout is a train of humps that peak at 9.3 V, which is the 10 V input less one diode drop, and they average 2.8 V. Switch the smoothing capacitor in and the average rises to 8.5 V, with about 1.5 V of ripple riding on it.

Can we predict that ripple? Between peaks the diode is off and the capacitor alone supplies the load, so the question is how far its voltage falls before the next peak tops it up. If the ripple is small, the load current $I$ is nearly constant. The capacitor is on its own for roughly one period, $\Delta t \approx 1/f$, and in that time it loses a charge

$$\Delta Q = I\,\Delta t \approx \frac{I}{f}$$

A capacitor's charge and voltage are tied together by $Q = CV$ (from [the capacitors lesson](lesson:capacitors-rc)), so losing $\Delta Q$ of charge costs it $\Delta Q / C$ of voltage:

$$\Delta V \approx \frac{I_\text{load}}{f\,C}$$

That's all the formula says: more current drains the capacitor faster, and a larger capacitor or a higher frequency makes the same drain cost less voltage. Try it on the circuit in front of you. The load draws 8.5 mA, so we get $8.5\,\text{mA}/(50\,\text{Hz} \times 100\,\mu\text{F}) = 1.7\,\text{V}$, against the 1.5 V the simulator shows. We've overestimated slightly, and I can tell you where: the capacitor begins to recharge before a full period has passed, so it's never on its own for quite as long as $1/f$. With C = 1,000 µF the ripple is about 0.17 V.

```problem
id: ripple-estimate
level: 2
params:
  vpk: {range: [8, 16], step: 1}
  f: {choice: [50, 60]}
  rl: {choice: [470, 1000, 2200]}
  c: {choice: [100, 220, 470, 1000]}
derived:
  vdc: vpk - 0.7
  il: vdc / rl
  dv: il / (f * c * 1e-6)
require: dv < 0.25 * vdc
prompt: |
  A half-wave rectifier with a ${{c}}\,\mu\text{F}$ smoothing capacitor has an input that peaks at ${{vpk}}\,\text{V}$, at ${{f}}\,\text{Hz}$. The load is ${{rl}}\,\Omega$. Use a 0.7 V diode drop, take the load current as constant at its peak value, and estimate the peak-to-peak ripple.
answer: dv
unit: V
tolerance: 0.03
hints:
  - The capacitor charges to the input peak less one diode drop, and that voltage sets the load current.
  - Between peaks the capacitor supplies that current for about one period, $1/f$.
solution: |
  First we need the load current. The capacitor charges to about ${{vpk}} - 0.7 = {{vdc}}\,\text{V}$, so the load draws $I \approx {{vdc}}/{{rl}} = {{il:4}}\,\text{A}$.

  Over one period the capacitor supplies that current alone and loses a charge $\Delta Q = I/f$. Divide by $C$ to turn the lost charge into lost voltage:

  $$\Delta V \approx \frac{I}{fC} = \frac{ {{il:4}} }{ {{f}} \times {{c}}\times10^{-6} } \approx {{dv:3}}\,\text{V}$$

  This overestimates the ripple slightly, because the capacitor starts recharging before a full period has passed.
```

## Zener regulators

So far, reverse bias has meant no current. Push the reverse voltage high enough, though, and any junction breaks down and conducts. A [[zener-diode]] is built to do that sharply at a chosen reverse voltage, say 5.1 V, and to survive it. Above that voltage it conducts whatever current it takes to hold its voltage there.

Add a series resistor and you have a simple regulator. The resistor drops the excess voltage, and the Zener absorbs whatever current the load doesn't take.

::widget{name="circuit-lab" circuit="zener-regulator"}

Follow the current through it. With 9 V in, R1 = 220 Ω and a 1 kΩ load, R1 carries 17.6 mA. Of that, 5.1 mA goes to the load and 12.4 mA goes through DZ, which dissipates 64 mW. Drag the input from 7 to 15 V and Vout moves by only about 0.1 V, so it's doing its job.

Now lower the load resistance and watch it stop. The most that R1 can deliver while Vout stays at 5.1 V is $(9 - 5.1)\,\text{V}/220\,\Omega = 17.7\,\text{mA}$. Below about 290 Ω the load wants more than that, so there's nothing left over for the Zener. It stops conducting, and Vout sags.

That failure tells us how to design one.

:::rule[Designing a Zener regulator]
Choose R so that at the **lowest** input and the **heaviest** load it still supplies the load plus a few milliamps for the Zener: $R \le (V_{in,\min} - V_Z)/(I_{L,\max} + I_{Z,\min})$. Then check the Zener's power at the **highest** input with the load **disconnected**, when all of the resistor's current goes through it: $P_Z = V_Z (V_{in,\max} - V_Z)/R$. A Zener regulator wastes current all the time, so it suits references and clamps. Power rails need a proper [regulator](lesson:actuators-power).
:::

```problem
id: zener-design
level: 2
params:
  vz: {choice: [3.3, 5.1, 6.2]}
  vmin: {range: [9, 11], step: 0.5}
  vmax: {range: [12, 16], step: 0.5}
  il: {range: [5, 20], step: 1}
  izmin: {choice: [2, 5]}
derived:
  r: (vmin - vz) / ((il + izmin) / 1000)
  pz: vz * (vmax - vz) / r * 1000
prompt: |
  A ${{vz}}\,\text{V}$ Zener regulator has to supply up to ${{il}}\,\text{mA}$ from a battery whose voltage varies between ${{vmin}}$ and ${{vmax}}\,\text{V}$, while keeping at least ${{izmin}}\,\text{mA}$ in the Zener. What is the largest series resistance that can be used?
answer: r
unit: Ω
hints:
  - The resistor is hardest pressed to supply enough current at the lowest input voltage with the heaviest load.
solution: |
  The hardest case for the resistor is ${{vmin}}\,\text{V}$ in and ${{il}}\,\text{mA}$ out. It still has to carry ${{il}} + {{izmin}}\,\text{mA}$ then, with only ${{vmin}} - {{vz}}\,\text{V}$ across it:

  $$R_{\max} = \frac{ {{vmin}} - {{vz}} }{ ({{il}} + {{izmin}})\times10^{-3} } = {{r:3}}\,\Omega$$

  The Zener has its own worst case, at ${{vmax}}\,\text{V}$ with the load removed, when all the current goes through it: $P_Z = {{vz}} \times ({{vmax}} - {{vz}})/R = {{pz:3}}\,\text{mW}$. Check that against the Zener's rating (500 mW is common for small parts).
```

## Diodes that protect a flight board

Now back to the idle diodes we started with. They have three jobs on a flight board.

The first is flyback. As the [inductors lesson](lesson:inductors-rlc) showed, a coil doesn't allow its current to stop suddenly, because its voltage is $v = L\,di/dt$ and a sudden stop is a very large $di/dt$. When the switch opens, the voltage climbs until the current finds a path somewhere. This is the [[inductive-kick]]. A [[flyback-diode]] across the coil, with its cathode to the supply, provides that path on purpose.

::widget{name="circuit-lab" circuit="rl-kick"}

Open S1 and see what the coil does unprotected. The switch node leaps to 1.2 kV (watch the **Peak voltage** readout), because the coil's 120 mA is forced through the 10 kΩ leakage path across the open switch, and the current dies within a few tens of microseconds ($\tau = L/R \approx 0.1\,\text{H}/10\,\text{k}\Omega = 10\,\mu\text{s}$). Now close S2 to connect the diode, close S1 so that the current builds up again, and open it once more. This time the node stops at 12.8 V, and the current circulates through D1 and the coil's own 100 Ω, dying away over a couple of milliseconds.

That slower decay is what the diode costs us: the valve closes later. If you need a faster release, a Zener in series with the diode lets the node rise to a chosen, safe voltage, and the current dies sooner.

The second job is protection against reverse polarity, and it's the simplest circuit in the lesson. A diode in series with the battery lead conducts only if the battery is connected the right way around.

::widget{name="circuit-lab" circuit="reverse-polarity"}

Flip S1 to reverse the battery, and the board sees essentially 0 V. Leave the battery reversed and close S2, which bypasses D1, and now the board sees −9 V. The protection isn't free, though. It costs 0.77 V at 82 mA, for as long as the board runs. A Schottky diode halves that, and a MOSFET, which we'll meet two lessons from now, can do the same job with a drop of only millivolts.

The third job is OR-ing two supplies, with one diode from each to a single load. Whichever source is at the higher voltage conducts. The other diode then has the higher voltage on its cathode, so it's reverse biased, and the battery can't feed current back into a USB port or a bench supply.

::widget{name="circuit-lab" circuit="diode-or"}

With both supplies connected, only D1 conducts (141 mA), and the load sits at 6.62 V. Open S1 to remove the battery. D2 takes over at once, and the load drops to 4.23 V.

```problem
id: reverse-diode-loss
level: 1
params:
  vb: {choice: [7.4, 11.1, 12]}
  i: {range: [0.2, 2], step: 0.1}
  vf: {choice: [0.4, 0.8, 1.0]}
derived:
  p: vf * i
  pct: 100 * vf / vb
prompts:
  - |
    A flight computer draws ${{i}}\,\text{A}$ from a ${{vb}}\,\text{V}$ battery through a reverse-polarity diode that drops ${{vf}}\,\text{V}$ at that current. How much power does the diode dissipate?
  - |
    A series protection diode with $V_F = {{vf}}\,\text{V}$ carries the ${{i}}\,\text{A}$ that an avionics bay draws from its ${{vb}}\,\text{V}$ battery. How much power is turned into heat in the diode?
answer: p
unit: W
hint: The diode carries the full load current with its forward voltage across it.
solution: |
  The diode has $V_F$ across it and the whole load current through it, so the power it turns into heat is their product:

  $$P = V_F I = {{vf}} \times {{i}} = {{p:3}}\,\text{W}$$

  That's ${{pct:2}}\,\%$ of the battery voltage lost before the electronics see it, for the whole flight, which is why high-current boards use a MOSFET for this job instead.
```

```problem
id: why-flyback
type: self
level: 1
prompts:
  - |
    A solenoid valve is switched off by a transistor at the low side of the coil. Explain in two or three sentences what happens at the transistor if there's no flyback diode, and what the diode changes.
  - |
    A colleague says that the diode across a valve coil never conducts, so it can be left off the board to save space. Reply in two or three sentences.
rubric:
  - The coil's current cannot stop instantly ($v = L\,di/dt$), so interrupting it drives the switch node to a very high voltage
  - That spike exceeds the transistor's voltage rating and destroys it, or causes an arc
  - The diode, cathode to the supply, gives the current a path around the coil, clamping the node about one diode drop above the supply; the current then decays through the coil's resistance
solution: |
  The coil's current can't change instantly, since $v = L\,di/dt$. When the transistor that switches the coil tries to stop it, the voltage at the transistor rises until the current finds a path, to hundreds of volts or more, and that's enough to break the transistor down. The diode is idle while the valve is on. At switch-off it lets the current circulate around the coil, which clamps the transistor's voltage to about $0.7\,\text{V}$ above the supply while the current decays through the coil's resistance. It conducts for only a few milliseconds at each switching event, and those are the milliseconds that matter.
```

:::recap
- The current through a PN junction is exponential in voltage, $I = I_s(e^{V/nV_T} - 1)$: about 60 mV per decade of current forward, and a very small leakage in reverse.
- For design, a conducting silicon diode is a drop of 0.6 to 0.8 V. We guess whether each diode is on or off, solve, and then check the guess.
- An LED needs a series resistor, $R = (V_S - V_F)/I$, and the resistor needs a fair share of the voltage if it's to regulate the current.
- Rectifier ripple is about $I/(fC)$. A Zener and a resistor hold a fixed voltage, and are sized for the worst case of low input and heavy load.
- On a flight board, diodes clamp inductive kicks, block reversed batteries and OR supplies together. Each costs one diode drop while it conducts.
:::
