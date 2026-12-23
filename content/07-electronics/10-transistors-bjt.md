---
id: transistors-bjt
title: "Transistors I: the BJT"
summary: How a small base current controls a large collector current inside a bipolar transistor, and how to use one as a switch and as a buffer.
minutes: 105
prereqs:
  - diodes
  - circuit-analysis
exercises:
  - kirchhoff-dividers
  - circuit-analysis
  - diodes
objectives:
  - Explain how base current controls collector current, from carrier injection across a thin base
  - Tell cutoff, active and saturation apart, on the load line and from a few voltmeter readings
  - Design a saturated NPN switch, sizing the base resistor with overdrive, and estimate its power dissipation
  - Analyze an emitter follower, and use one to hold a voltage steady while the load changes
practice:
  - finish-the-base-resistor
  - active-operating-point
  - how-cold-can-it-get
  - heater-or-transistor
  - low-gain-part
  - steady-under-load
  - asleep-on-the-battery
terms:
  - transistor
  - bipolar-junction-transistor
  - current-gain
  - active-region
  - saturation-region
  - emitter-follower
  - cutoff-region
notes: 'Readers often ask "how does a transistor actually work?", so spend real effort on the mechanism
  (minority carrier injection across a thin base) before the circuit rules. Design rule: force β ≈ 10 for
  saturation. Figures: bjt-load-line (new, same Ebers–Moll model as the simulator), circuit-lab npn-switch
  and emitter-follower (new preset). Numbers quoted are from scratch simulations.'
---

A microcontroller pin can safely source about 20 mA, and often less, and it does that at the 3.3 or 5 V the chip runs on. A solenoid valve wants half an ampere at 12 V, and even a small motor wants a few hundred milliamps. So the computer that decides when the valve opens can't open it. Between the pin and the load we need a part that takes a small, low-voltage command and turns it into a large current drawn from a different supply.

That part is the [[transistor]]. Nearly every electronic circuit is built from transistors, and a discrete one costs a few cents. A flight board uses it in two ways, as a switch that's either fully off or fully on and as a buffer that lets a weak signal drive a heavy load, and we'll design both. But I want to look inside one first, because there's something odd in there. The large current we're after flows straight through a junction that is reverse biased, and the last lesson taught us that a reverse-biased junction blocks.

## How a transistor works

A [[bipolar-junction-transistor]] (BJT) is a sandwich of three doped regions of silicon. An **NPN** transistor has a heavily doped n-type **emitter**, a thin, lightly doped p-type **base**, and an n-type **collector**. Wherever n-type meets p-type there's a PN junction, so the sandwich has two of them, base–emitter and base–collector.

In normal use the two junctions are biased in opposite ways. The base–emitter junction is forward biased, with the base about 0.65 V above the emitter. The base–collector junction is reverse biased, with the collector well above the base.

Let's follow one electron through. The forward-biased base–emitter junction is a diode of the kind in the [last lesson](lesson:diodes). The forward voltage has lowered its barrier, so the emitter injects electrons into the base, exponentially more of them as $V_{BE}$ rises. Once our electron is in the p-type base it's a *minority* carrier, one electron among a great many holes. Nothing in the base pushes it in any particular direction, so it wanders by diffusion, and if it wandered for long enough it would meet a hole and recombine.

It doesn't get the time, because the base is thin. It's about a micron across or less, which is much shorter than the distance an electron diffuses before it recombines. So almost every injected electron crosses the base without recombining and arrives at the base–collector junction.

::figure[Inside an NPN transistor. The emitter injects electrons into the thin base, nearly all of them diffuse across it, and the collector sweeps them up. The base current pays only for the few that recombine in the base and the few holes that leak back into the emitter.]{src="figures/transistors-bjt-carriers.svg" alt="A bar of silicon in three layers: a heavily doped n-type emitter on the left, a thin p-type base in the middle, and an n-type collector on the right. The base-emitter junction is forward biased and its depletion region narrow; the base-collector junction is reverse biased and its depletion region wide. Streams of electrons run from the emitter through the base into the collector. One electron recombines with a hole in the base, and a few holes leak from the base back into the emitter; these two small leaks are the base current. Out of every hundred electrons that leave the emitter, about ninety-nine reach the collector."}

Don't trust the proportions of the figure, which isn't to scale. In a real transistor that micron of base is a small fraction of the thickness of the collector region beneath it.

:::think
The base–collector junction is reverse biased, and a reverse-biased diode blocks current. So why do these electrons get through to the collector?

---

What a reverse-biased junction blocks is *majority* carriers. The electrons in the n-type collector can't climb into the p-type base, and that's the blocking we saw in the diode. But our electron isn't in the collector trying to get out. It's already *in* the base, and for an electron there the junction's field pushes it downhill, toward the collector. The depletion region sweeps every minority carrier that reaches its edge straight across. So the same junction that blocks traffic in one direction carries it readily in the other.
:::

You can see the whole trip at once by plotting the energy of an electron along the device. Going from emitter to collector, the electron first meets a low step up at the base–emitter junction. The forward bias has lowered that step, and $V_{BE}$ controls its height exactly as it does in a diode, so $V_{BE}$ decides how many electrons get over it. Then comes the flat, thin base, which the electron crosses by diffusion. And at the base–collector junction it meets a long drop, which the reverse bias has made deeper.

Nothing stops an electron from falling down a drop, however deep it is. Raising the collector voltage makes the drop longer, but it doesn't bring any more electrons to the edge, so all the collector voltage sets is how far each one falls. That's why, once the collector is well above the base, the collector current hardly depends on the collector voltage at all.

::figure[The energy of an electron from emitter to collector. The forward-biased base–emitter junction is a low step that sets how many electrons enter the base, and the reverse-biased base–collector junction is a long drop that takes every electron reaching it.]{src="figures/transistors-bjt-energy.svg" alt="The energy of an electron plotted along an NPN transistor. In the emitter the level is low and crowded with electrons. At the base-emitter junction there is a low step up, set by the base-emitter voltage, which a fraction of the electrons climb. Across the thin base the level is flat and the electrons cross it by diffusion. At the base-collector junction the level drops a long way, and the electrons fall down it into the collector."}

## Base current and current gain

So a large electron current flows from emitter to collector, and its size is set by $V_{BE}$. We haven't yet said what flows in the base lead, and since the base is where the command comes in, that's the current the microcontroller pin will have to supply.

It's made of two small leaks, and together they are the **base current**. The first is the few electrons that do recombine in the base. Each one uses up a hole, which the base lead has to replace. The second is holes going the wrong way, injected from the base back into the emitter across the forward-biased junction. That flow is kept small by doping the emitter far more heavily than the base.

Both leaks are proportional to the main current. The more electrons cross the base, the more of them recombine on the way. And the holes injected back into the emitter grow with $V_{BE}$ by the same exponential law as the electrons, so the two stay in step. The ratio of the leaks to the main current is then fixed by the geometry and the doping, and not by the voltages we apply.

Let's put numbers on that. Say a fraction $\alpha$ of the current leaving the emitter arrives at the collector,

$$I_C = \alpha\, I_E$$

The rest of it, $(1 - \alpha) I_E$, is the two leaks, and it leaves through the base:

$$I_B = (1 - \alpha)\, I_E$$

:::think
What a designer wants to know is how much collector current comes with each milliamp in the base. Find that ratio from $\alpha$ alone.

```formula
lhs: \frac{I_C}{I_B}
answer: alpha / (1 - alpha)
vars: [alpha]
symbols: {alpha: '\alpha'}
catch:
  - answer: alpha
    say: That's the collector current as a share of the emitter current. The question is about the base current.
  - answer: (1 - alpha) / alpha
    say: That one is upside down. It comes out much less than 1, and a transistor would be no use to us.
  - answer: 1 / (1 - alpha)
    say: That's the emitter current for each unit of base current. A little of it never reaches the collector.
```

---

Both currents are fixed shares of the emitter current, so when you divide one by the other it cancels. What's left is a fixed ratio between the collector current and the base current:

$$\frac{I_C}{I_B} = \frac{\alpha\, I_E}{(1-\alpha)\, I_E} = \frac{\alpha}{1-\alpha}$$
:::

For a transistor that loses one electron in a hundred, $\alpha = 0.99$ and the ratio is $0.99/0.01 = 99$. For one that loses one in two hundred, $\alpha = 0.995$ and it's $0.995/0.005 = 199$. Look at how touchy that is. The difference between the two transistors is half a percent of the electrons, and it doubles the ratio. That's why the ratio varies so much from one part to the next, and we'll have to design around it. It's called $\beta$:

:::key[The transistor in one line]
$$I_C = \beta I_B, \;\; I_E = I_C + I_B = (\beta + 1) I_B$$

The [[current-gain]] $\beta$ (on datasheets, $h_{FE}$) is typically 50 to 300. It varies from part to part, with current and with temperature. The simulator uses $\beta = 100$.
:::

I should be honest about which way the control runs. Strictly speaking it's $V_{BE}$ that controls $I_C$, exponentially, and the base current is a small toll collected on the way. The injection follows the [[diode]] law of the [last lesson](lesson:diodes), $I = I_s(e^{V/V_T} - 1)$ with the thermal voltage $V_T \approx 26\,\text{mV}$ and the $-1$ negligible in forward bias, so

$$I_C \approx I_s\, e^{V_{BE}/V_T}$$

and 60 mV more on the base multiplies the collector current by ten, just as it did for the diode. But the toll is a fixed fraction of the main current, so if you set the toll you've set the main current too, and in a circuit it's much easier to set a current through a resistor than to hold a voltage to a few millivolts. So we say that *base current controls collector current*, and for design that's the picture to use.

The inside view also settles a question people often ask, which is why two discrete diodes wired back to back don't make a transistor. Their "base" would be millimeters of wire and silicon, and every injected carrier would recombine long before it reached the collector.

A **PNP** transistor is the same device with every polarity reversed. The carriers crossing the base are holes, the emitter sits at the most positive point, and the base is pulled about 0.65 V *below* the emitter to turn it on.

```problem
id: beta-from-currents
level: 1
quick: true
params:
  ib: {range: [20, 400], step: 10}
  beta: {range: [60, 250], step: 5}
derived:
  ic: beta * ib / 1000
  ie: ic + ib / 1000
prompts:
  - |
    A transistor in its active region has a base current of ${{ib}}\,\mu\text{A}$ and an emitter current of ${{ie:4}}\,\text{mA}$. What is its current gain $\beta$?
  - |
    A measurement shows ${{ie:4}}\,\text{mA}$ leaving an NPN transistor's emitter and ${{ib}}\,\mu\text{A}$ entering its base. Find $\beta$.
answer: beta
tolerance: 0.01
hint: The emitter carries both the collector current and the base current.
solution: |
  We need the collector current, and we've been given the other two. Whatever goes in at the collector and the base comes out at the emitter (Kirchhoff's current law applied to the transistor), so $I_C = I_E - I_B = {{ie:4}} - {{ib}}\times10^{-3} = {{ic:4}}\,\text{mA}$. The gain is that divided by the base current:

  $$\beta = \frac{I_C}{I_B} = \frac{ {{ic:4}}\,\text{mA} }{ {{ib}}\,\mu\text{A} } = {{beta}}$$
```

## Cutoff, active, saturation

Now let's put the transistor in a circuit. The input $V_{\text{in}}$ drives the base through a resistor $R_B$, a load resistor $R_C$ runs from a supply $V_{CC}$ down to the collector, and the emitter is grounded. The voltage we'll watch is $V_{CE}$, from collector to emitter.

The load resistor has a say in what happens that has nothing to do with the transistor. Whatever $V_{CE}$ is, the rest of the supply voltage, $V_{CC} - V_{CE}$, sits across $R_C$, and Ohm's law then fixes the current through it. That current is the collector current, so

$$I_C = \frac{V_{CC} - V_{CE}}{R_C}$$

Plotted as $I_C$ against $V_{CE}$ this is a straight line called the **load line**, and it holds every combination of $V_{CE}$ and $I_C$ that the outside circuit allows. The transistor's own characteristic then picks one point on it.

::widget{name="bjt-load-line"}

Begin at the default, $V_{\text{in}} = 1.5\,\text{V}$ and $R_B = 47\,\text{k}\Omega$, with a 5 V supply and $R_C = 470\,\Omega$. The base sits one junction drop above ground, about 0.67 V here, so the rest of $V_{\text{in}}$ is across $R_B$ and the base current is

$$I_B = \frac{V_{\text{in}} - V_{BE}}{R_B} \approx \frac{(1.5 - 0.67)\,\text{V}}{47\,\text{k}\Omega} = 17.7\,\mu\text{A}$$

The figure shows $I_C = 1.77\,\text{mA}$, exactly $100\,I_B$. Now move $V_{\text{in}}$ and watch the operating point slide along the line, through three regions.

With $V_{\text{in}}$ below about 0.5 V the base–emitter junction isn't conducting, so there's no base current and no collector current. No current in $R_C$ means no voltage across it, and $V_{CE} = V_{CC}$. This is [[cutoff-region|cutoff]], and the switch is off.

In the middle is the [[active-region|active region]]. Here $I_C = \beta I_B$, and the curves are flat, which is the fact from the energy picture: $I_C$ hardly depends on $V_{CE}$. The transistor acts as a current source controlled by $I_B$, and this is the region amplifiers use.

To find the third region, raise $V_{\text{in}}$ to 5 V and then lower $R_B$ to 4.7 kΩ. The base current is now $(5 - 0.7)\,\text{V}/4.7\,\text{k}\Omega \approx 0.91\,\text{mA}$, and $\beta I_B$ would be 91 mA. But the load line doesn't go that high. Even with the whole supply across the load, it passes at most $5\,\text{V}/470\,\Omega = 10.6\,\text{mA}$. The transistor can't pass more current than the load allows, so $V_{CE}$ collapses to 0.07 V and both junctions end up forward biased. This is [[saturation-region|saturation]], and the switch is fully on. Notice that $I_C = \beta I_B$ has stopped being true. In saturation the load sets the collector current, and the base is supplying more than the transistor can use.

Now watch the power readout, $P = V_{CE} I_C$, which is the heat the collector current leaves in the transistor. (The base current leaves some too, $V_{BE} I_B$, but in the active region $I_B$ is a hundredth of $I_C$ and that adds a few percent at most. In saturation it's another matter, and we'll come back to it.) The readout is near zero at both ends of the load line, since in cutoff there's no current and in saturation almost no voltage. In between it rises to a peak, and we'd like to know how high, because that's the worst the transistor can be made to suffer in this circuit.

:::think
Along the load line $I_C = (V_{CC} - V_{CE})/R_C$. Write the power $P = V_{CE} I_C$ with that in it, find the $V_{CE}$ where it's largest, and give the largest power.

```formula
lhs: P_{\max}
answer: Vcc^2 / (4 * Rc)
vars: [Vcc, Rc]
symbols: {Vcc: 'V_{CC}', Rc: R_C}
catch:
  - answer: Vcc^2 / Rc
    say: That's what the load takes with the switch fully on. The transistor never has the whole supply across it and the whole current through it at once.
  - answer: Vcc^2 / (2 * Rc)
    say: One of the two factors has been halved. What has happened to the other one at the same point?
  - answer: Vcc / 2
    say: That's the voltage where the peak comes. How much current goes with it?
```

---

With the load line put in, the power is

$$P = V_{CE}\,\frac{V_{CC} - V_{CE}}{R_C}$$

That's a parabola in $V_{CE}$, zero at $V_{CE} = 0$ and at $V_{CE} = V_{CC}$. A parabola peaks halfway between its zeros, at $V_{CE} = V_{CC}/2$ (setting the derivative to zero gives the same thing), and there the current is also half its largest value, $V_{CC}/2R_C$. So

$$P_{\max} = \frac{V_{CC}}{2}\cdot\frac{V_{CC}}{2R_C} = \frac{V_{CC}^2}{4R_C}$$
:::

That's a quarter of the power the load itself would take with the switch fully on, and 13 mW here.

:::rule[A switch belongs at the ends of the load line]
A transistor used as a switch must be fully off or fully on. Left in the active region it dissipates up to $V_{CC}^2/4R_C$. For a 12 V valve coil of 24 Ω that's 1.5 W, enough to overheat a small TO-92 package, whose rating is typically around 0.6 W in still air.
:::

```problem
id: active-operating-point
level: 2
params:
  vin: {range: [1.5, 3], step: 0.1}
  rb: {choice: [100, 150, 220]}
  rc: {choice: [470, 680, 1000]}
  beta: {choice: [80, 100, 150]}
  vcc: 12
derived:
  ib: (vin - 0.7) / (rb * 1000)
  ic: beta * ib
  vce: vcc - ic * rc
  ibu: ib * 1e6
  icm: ic * 1000
require: vce > 1
prompt: |
  An NPN transistor with $\beta = {{beta}}$ has its emitter grounded, ${{vin}}\,\text{V}$ applied to its base through ${{rb}}\,\text{k}\Omega$, and a ${{rc}}\,\Omega$ load from its collector to ${{vcc}}\,\text{V}$. Taking $V_{BE} = 0.7\,\text{V}$, what is $V_{CE}$?
answer: vce
unit: V
tolerance: 0.03
hints:
  - Find the base current from the base loop, then assume the transistor is in its active region.
  - Check the assumption at the end. $V_{CE}$ has to come out well above about 0.2 V.
solution: |
  Start at the base. The base sits 0.7 V above ground, so the rest of the input voltage is across the base resistor: $I_B = ({{vin}} - 0.7)\,\text{V}/{{rb}}\,\text{k}\Omega = {{ibu:4}}\,\mu\text{A}$.

  We don't know yet which region the transistor is in, so let's assume it's active and check afterward. Then $I_C = \beta I_B = {{beta}} \times {{ibu:4}}\,\mu\text{A} \approx {{icm:3}}\,\text{mA}$.

  That current flows through the load, and what the load doesn't drop is left across the transistor: $V_{CE} = V_{CC} - I_C R_C = {{vcc}}\,\text{V} - {{icm:3}}\,\text{mA} \times {{rc}}\,\Omega = {{vce:3}}\,\text{V}$.

  That's well above the saturation voltage, so the assumption was right and the transistor is in its active region.
```

## Designing a saturated switch

In design the problem runs the other way. We know the load, and we want the transistor saturated, so the question is how hard to drive the base.

Start with the collector current, and remember that in saturation the load sets it and the transistor doesn't. The supply voltage is shared between the load resistance, anything else in series with it that has a fixed drop (an LED, say), and the little that's left across the saturated transistor, so

$$I_C = \frac{V_{CC} - V_\text{load} - V_{CE(sat)}}{R_C}$$

with $V_{CE(sat)} \approx 0.1$ to $0.2\,\text{V}$.

Next comes the base current, and here's the trouble we were warned about. The natural thing is to supply $I_C/\beta$, which is just enough. But $\beta$ might be 50 in one part and 300 in the next, and it falls at high current and at low temperature, so a base current that's just enough for the transistor on your bench leaves another one stuck halfway up the load line and running hot. What we do about it is supply far more base current than any plausible part needs, which is called *overdrive*. The usual rule is to design for a **forced β** of about 10, meaning that we choose

$$I_B = \frac{I_C}{10}$$

and let the transistor waste the surplus.

The base resistor follows from that. The drive voltage less the 0.7 V of the junction is across it, so $R_B = (V_\text{drive} - 0.7\,\text{V})/I_B$. Resistors come in standard values, and you round *down* to the nearest one, because a smaller resistor gives more base current and errs toward saturation.

Then two checks before you're done. Can the pin source $I_B$? And is the dissipation comfortable for the package? In saturation that's $V_{CE(sat)} I_C$ from the collector current plus $V_{BE} I_B$ from the base current, and with a forced β of 10 the second, $0.7\,\text{V} \times I_C/10$, is comparable with the first.

:::example[Switching an LED from a 5 V pin]
The circuit below drives a green LED (2.2 V) and a 330 Ω resistor from 5 V. The base is driven from a 5 V logic pin. Size $R_B$.

---

It's a switch, so we want it saturated, and a saturated transistor leaves the current to the load. That's why we begin at the load and work back toward the base.

So, the load first. Of the 5 V, the LED takes 2.2 V and the saturated transistor about 0.1 V, and the rest is across the 330 Ω resistor, so the collector current is $I_C = (5 - 2.2 - 0.1)\,\text{V}/330\,\Omega = 8.2\,\text{mA}$.

With a forced β of 10, the base current is $I_B = 8.2\,\text{mA}/10 = 0.82\,\text{mA}$. A pin supplies that comfortably.

The base resistor has the 5 V of the pin less the 0.7 V of the junction across it, so $R_B = (5 - 0.7)\,\text{V}/0.82\,\text{mA} = 5.2\,\text{k}\Omega$, which we round down to 4.7 kΩ.

In the simulator, 4.7 kΩ gives $I_B = 0.91\,\text{mA}$, $I_C = 8.3\,\text{mA}$ and $V_{CE} = 0.065\,\text{V}$, so the transistor is saturated. It dissipates only $0.065\,\text{V} \times 8.3\,\text{mA} = 0.54\,\text{mW}$ between collector and emitter, but the base current adds $0.71\,\text{V} \times 0.91\,\text{mA} = 0.65\,\text{mW}$ (0.71 V is the simulator's $V_{BE}$ here), so the total is 1.2 mW.

A 3.3 V pin has less voltage to spare and needs a smaller resistor, $R_B = 2.6\,\text{V}/0.82\,\text{mA} = 3.2\,\text{k}\Omega$. This time the nearest standard value, 3.3 kΩ, is slightly above, and I'd take it anyway: it gives 0.79 mA, a forced β of 10.4, and the 10 was never an exact number.
:::

::widget{name="circuit-lab" circuit="npn-switch"}

Close the base switch, and try a base resistor that's much too big first. With $R_B = 100\,\text{k}\Omega$ the LED is dim. The simulator shows $I_C = 4.3\,\text{mA}$ and $V_{CE} = 1.4\,\text{V}$, so the transistor is in its active region and dissipates 6.2 mW, almost all of it $V_{CE} I_C$. That's about five times the 1.2 mW it dissipates once it's saturated at 4.7 kΩ.

Lower $R_B$ to 47 kΩ. Now $V_{CE} = 0.17\,\text{V}$, so it's just saturated, and the LED looks fine. But the forced β is 88, and this design would fail with a part whose β was 70. Keep going down to 4.7 kΩ and notice that $I_C$ barely rises past 8 mA however hard you drive the base.

:::think
A valve coil takes 500 mA. What base current does a design with a forced β of 10 need, and can a microcontroller pin supply it?

---

It needs $I_B = 500\,\text{mA}/10 = 50\,\text{mA}$, which is two or more times what a typical pin can source, and the transistor would need a larger package as well. One way out is a second transistor driving the first (the pair is called a Darlington), but then the saturation voltage of the pair is about 0.7 V or more, and at half an ampere that's a lot of heat. The better answer is a transistor controlled by voltage and not by current, the [MOSFET](lesson:transistors-mosfet).
:::

```problem
id: base-resistor
level: 2
params:
  vcc: {choice: [5, 9, 12]}
  rload: {choice: [47, 68, 100, 150, 220]}
  vdrive: {choice: [3.3, 5]}
derived:
  ic: (vcc - 0.1) / rload
  ib: ic / 10
  rb: (vdrive - 0.7) / ib
prompts:
  - |
    A ${{rload}}\,\Omega$ resistive load is switched to ground from a ${{vcc}}\,\text{V}$ supply by an NPN transistor. The base is driven from a ${{vdrive}}\,\text{V}$ logic pin. With $V_{CE(sat)} = 0.1\,\text{V}$, $V_{BE} = 0.7\,\text{V}$ and a forced β of 10, what base resistor is needed?
  - |
    Size the base resistor for an NPN low-side switch with a load of ${{rload}}\,\Omega$ on a ${{vcc}}\,\text{V}$ rail, a ${{vdrive}}\,\text{V}$ drive, forced β = 10, $V_{BE} = 0.7\,\text{V}$ and $V_{CE(sat)} = 0.1\,\text{V}$.
answer: rb
unit: Ω
hints:
  - The load sets the collector current. The transistor only has to allow it.
  - Divide by the forced β, not the datasheet β.
solution: |
  The load sets the collector current. It has the supply less the 0.1 V across the saturated transistor, so $I_C = ({{vcc}} - 0.1)/{{rload}} = {{ic:4}}\,\text{A}$.

  At a forced β of 10 the base current is a tenth of that, $I_B = {{ib:4}}\,\text{A}$. The base resistor has the drive voltage less the 0.7 V of the junction across it, so

  $$R_B = \frac{ {{vdrive}} - 0.7 }{ {{ib:4}} } \approx {{rb:3}}\,\Omega$$

  In a real design you'd round down to the next standard value. And if $I_B$ comes out above about 10 mA, many pins can't supply it, and a MOSFET is the better choice.
```

```problem
id: finish-the-base-resistor
level: 1
params:
  vcc: {choice: [5, 9, 12]}
  RL: {choice: [68, 82, 100, 120, 150, 180, 220]}
  vd: {choice: [3.3, 5]}
  Rbe: {choice: [1, 1.5, 2.2]}
derived:
  ic: 1000 * (vcc - 0.1) / RL
  ib: ic / 10
  vr: vd - 0.7
  ip: 0.7 / Rbe
  it: ib + ip
  rb: 1000 * vr / it
  rbw: 1000 * vr / ib
require: [ic > 35, ic < 85]
prompt: |
  This one is half done, and you finish it.

  An NPN transistor switches a relay coil of ${{RL}}\,\Omega$ on a ${{vcc}}\,\text{V}$ rail, and a ${{vd}}\,\text{V}$ pin drives its base through $R_B$. While the microcontroller is starting up, its pin is connected to nothing, so the board also has a resistor of ${{Rbe}}\,\text{k}\Omega$ from the base straight to the emitter, which keeps the transistor off until the pin takes charge. Design for a forced β of 10, with $V_{CE(sat)} = 0.1\,\text{V}$ and $V_{BE} = 0.7\,\text{V}$. What should $R_B$ be?

  **First,** the coil sets the collector current:

  $$I_C = \frac{ {{vcc}} - 0.1 }{ {{RL}} } \times 1{,}000 \approx {{ic}}\,\text{mA}$$

  **Second,** a forced β of 10 asks for a tenth of that in the base, $I_B \approx {{ib}}\,\text{mA}$.

  **Third,** find the current $R_B$ has to carry, and then $R_B$. Look at everything that's connected to the base before you do.
answer: rb
unit: Ω
tolerance: 0.015
hints:
  - Write Kirchhoff's current law at the base. Where does the current that comes through $R_B$ go?
  - The resistor from base to emitter has $V_{BE}$ across it.
solution: |
  Two things take current from the point where $R_B$ arrives. One is the base, with its ${{ib}}\,\text{mA}$. The other is the resistor to the emitter, which has the junction's 0.7 V across it and so takes $0.7\,\text{V}/{{Rbe}}\,\text{k}\Omega \approx {{ip}}\,\text{mA}$. The base resistor feeds both:

  $$I = {{ib}} + {{ip}} \approx {{it}}\,\text{mA}$$

  It has the drive less the junction across it, ${{vd}} - 0.7 = {{vr}}\,\text{V}$, so

  $$R_B = \frac{ {{vr}}\,\text{V} }{ {{it}}\,\text{mA} } \times 1{,}000 \approx {{rb:3}}\,\Omega$$

  Forget the extra resistor and you'd get ${{rbw:3}}\,\Omega$. With so much overdrive that would still have worked, which is another thing overdrive is good for.
```

```problem
id: how-cold-can-it-get
level: 3
params:
  vcc: {choice: [9, 12]}
  RL: {choice: [82, 100, 120, 150, 180, 220]}
  RB: {choice: [2.2, 2.7, 3.3, 3.9, 4.7, 5.6, 6.8]}
  b25: {range: [90, 220], step: 10}
derived:
  IL: 1000 * (vcc - 0.1) / RL
  IB: 4.3 / RB
  bmin: IL / IB
  f: bmin / b25
  dT: (1 - f) / 0.005
  T: 25 - dT
  bc: 0.675 * b25
  Ic: bc * IB
  vce: vcc - Ic * RL / 1000
  P: Ic * vce
  Ps: 0.1 * IL
  x: P / Ps
require: [f > 0.76, f < 0.9]
prompt: |
  An NPN switch works well on the bench. Its base resistor was chosen for the gain that somebody measured on that one transistor, with a little in hand, and now the board is going to fly on the outside of a tank where it gets cold. Current gain drops as a transistor cools. We'd like to know what happens to the switch.
steps:
  - ask: |
      Fully on, the load takes a current $I_L$. The pin puts $V_d$ on one end of the base resistor $R_B$, and the junction takes $V_{BE}$. What's the smallest β with which the transistor still saturates?
    lhs: \beta_{\min}
    answer: IL * RB / (Vd - Vbe)
    vars: {IL: [0.02, 0.2], RB: [500, 9000], Vd: [3, 5], Vbe: [0.6, 0.8]}
    symbols: {IL: I_L, RB: R_B, Vd: V_d, Vbe: 'V_{BE}'}
    catch:
      - {answer: IL * RB / Vd, say: "The base resistor doesn't have the whole of the drive across it. The junction takes a share."}
      - {answer: (Vd - Vbe) / (IL * RB), say: "That's the base current over the load current. You want it the other way up."}
      - {answer: (Vd - Vbe) / RB, say: "That's the base current. How much gain does it take to turn it into the load current?"}
    hints:
      - In saturation the transistor could carry $\beta I_B$ and the load takes less than that. Where's the edge?
    solution: |
      The base resistor sets the base current, $I_B = (V_d - V_{BE})/R_B$, and with it the transistor can carry up to $\beta I_B$. It's saturated as long as that's at least what the load wants. At the edge the two are equal:

      $$\beta_{\min} I_B = I_L \qquad\Longrightarrow\qquad \beta_{\min} = \frac{I_L R_B}{V_d - V_{BE}}$$
  - ask: |
      The load is ${{RL}}\,\Omega$ on ${{vcc}}\,\text{V}$, the pin gives $5\,\text{V}$ and $R_B = {{RB}}\,\text{k}\Omega$. Take $V_{BE} = 0.7\,\text{V}$ and $V_{CE(sat)} = 0.1\,\text{V}$, and leave out their own small drift with temperature. This transistor has $\beta = {{b25}}$ at $25\,^\circ\text{C}$ and loses $0.5\%$ of that figure for every degree it cools. At what temperature does it drop out of saturation?
    answer: T
    unit: °C
    abs: 2.5
    hints:
      - What does the load take when it's fully on, and what β does that need?
      - By what percentage may β fall before it gets there?
    solution: |
      Fully on, the load takes $({{vcc}} - 0.1)/{{RL}} \times 1{,}000 \approx {{IL}}\,\text{mA}$, and the base gets $4.3\,\text{V}/{{RB}}\,\text{k}\Omega \approx {{IB}}\,\text{mA}$. So the transistor needs

      $$\beta_{\min} = \frac{ {{IL}} }{ {{IB}} } \approx {{bmin}}$$

      At $25\,^\circ\text{C}$ it has ${{b25}}$, so β may fall to ${{f:3}}$ of what it was. At half a percent a degree that's ${{dT:3}}$ degrees of cooling, and the switch lets go at about ${{T:.0f}}\,^\circ\text{C}$. The side of a tank gets a good deal colder than that.
  - ask: |
      The tank's wall takes it down to $-40\,^\circ\text{C}$. How much power is then being turned into heat between the collector and the emitter?
    answer: P
    unit: mW
    tolerance: 0.05
    hints:
      - What's β at $-40\,^\circ\text{C}$? It isn't saturated anymore, so now β sets the collector current.
      - The load drops what that current makes it drop, and the transistor has the rest.
    solution: |
      At $-40\,^\circ\text{C}$ it has cooled by 65 degrees and lost $65 \times 0.5\% = 32.5\%$ of its gain, so $\beta = 0.675 \times {{b25}} = {{bc}}$. It's in its active region, so β sets the current:

      $$I_C = {{bc}} \times {{IB}} \approx {{Ic}}\,\text{mA}$$

      The load drops $I_C R_L$ and the transistor holds what's left, $V_{CE} = {{vcc}} - I_C R_L \approx {{vce:3}}\,\text{V}$. So

      $$P = V_{CE} I_C \approx {{P:3}}\,\text{mW}$$

      Saturated, it was turning about ${{Ps:3}}\,\text{mW}$ into heat there. So the load gets less than it needs, and the transistor takes about ${{x:2}}$ times as much heat as it did. With a forced β of 10 none of this would happen until the gain had fallen to 10.
```

```problem
id: heater-or-transistor
level: 3
cases:
  - {short: 0, verdict: "The heater is what its label says, so there's nothing wrong with it. The transistor is passing all it can with the base current it gets, and it isn't faulty either: a gain like that is at the low end of the ordinary. Whoever chose the base resistor was counting on more."}
  - {short: 1, verdict: "The heater has lost a good part of its resistance, as a wire element does when some of its turns touch. The transistor's gain is healthy. It's being asked for far more current than it was meant to carry, so the answer is 0: replace the heater. A smaller base resistor would only have let the damaged heater draw more."}
params:
  Rl: {choice: [120, 150, 180]}
  RB: {choice: [3.9, 4.7, 5.6]}
  bw: {range: [50, 75], step: 5}
  bh: {range: [120, 200], step: 10}
  Rs: {range: [40, 65], step: 5}
derived:
  b: if(short, bh, bw)
  R: if(short, Rs, Rl)
  IB: 4.3 / RB
  Ic: round(b * IB, 1)
  vce: round(12 - Ic * R / 1000, 1)
  vh: 12 - vce
  Rm: 1000 * vh / Ic
  bm: Ic / IB
  want: 1000 * 11.9 / Rl
  ib: want / 10
  fit: 4300 / ib
  rb: (1 - short) * fit
require: [vce > 2, vce < 8]
prompt: |
  A heater on a battery box is switched by an NPN transistor in the ground side, and the transistor runs hot. The heater is labeled ${{Rl}}\,\Omega$ and runs from $12.0\,\text{V}$. The base is driven from a $5.0\,\text{V}$ pin through ${{RB}}\,\text{k}\Omega$. With the switch on, you measure

  | | |
  |:--|:--:|
  | Collector to emitter | ${{vce:.1f}}\,\text{V}$ |
  | Base to emitter | $0.7\,\text{V}$ |
  | Current in the heater's wire | ${{Ic:.1f}}\,\text{mA}$ |

  One of your colleagues says the transistor isn't being driven hard enough. Another says the heater is damaged and has a short between some of its turns.

  If a different base resistor would put this right, answer with the one you'd fit, for a forced β of 10 with the heater as labeled. If it's the heater that has to be replaced, answer 0.
answer: rb
unit: Ω
tolerance: 0.04
hints:
  - Both stories leave volts across the transistor, so that reading can't decide it. What does each story say about the heater?
  - You know the voltage across the heater and the current through it.
solution: |
  Volts across a switch that's on mean it isn't saturated, and both stories agree about that. What they disagree about is the heater, so work out what the heater is. It has whatever the transistor doesn't, $12 - {{vce:.1f}} = {{vh:.1f}}\,\text{V}$, and it carries ${{Ic:.1f}}\,\text{mA}$:

  $$R = \frac{ {{vh:.1f}} }{ {{Ic:.1f}} } \times 1{,}000 \approx {{Rm:3}}\,\Omega, \qquad\text{against } {{Rl}}\,\Omega\text{ on the label}$$

  The transistor can be checked the same way. Its base gets $(5.0 - 0.7)\,\text{V}/{{RB}}\,\text{k}\Omega \approx {{IB}}\,\text{mA}$, so it's showing a gain of about ${{bm:3}}$.

  {{verdict}}

  For the record, a heater of ${{Rl}}\,\Omega$ takes $11.9/{{Rl}} \times 1{,}000 \approx {{want}}\,\text{mA}$ from a saturated switch, a forced β of 10 makes that ${{ib}}\,\text{mA}$ in the base, and $R_B = 4.3\,\text{V}/{{ib}}\,\text{mA}$ is about ${{fit:3}}\,\Omega$.
```

```problem
id: low-gain-part
type: self
level: 3
prompt: |
  The small transistor that switches a $120\,\Omega$ heater on a $12\,\text{V}$ rail has failed, and the launch is tomorrow. The base is driven from a $5\,\text{V}$ pin, good for $20\,\text{mA}$, through $1\,\text{k}\Omega$. The only other NPN in the box is a power transistor made to stand off $400\,\text{V}$, and to do that it has a much thicker base than the old one. Its datasheet promises a β of only 15.

  A colleague says: "It's good for 400 volts and several amps, so a tenth of an amp is nothing to it. Solder it in and leave the rest alone."

  Write your reply. Say why a thick base makes for a low β, by following the electrons. Say, with numbers, what the heater and the transistor would do if you left the rest alone. And say what you'd change.
rubric:
  - Electrons cross the base by diffusion, and in a thicker base they take longer, so more of them recombine; each one lost costs base current
  - "With $1\\,\\text{k}\\Omega$ the base gets 4.3 mA, so the collector can pass only about 65 mA of the 99 mA the heater wants, with about 4 V left across the transistor"
  - "Gives a new base resistor that forces a β well below 15 and stays within the pin's 20 mA, somewhere around 220 to 470 Ω"
solution: |
  An injected electron crosses the base by wandering. The thicker the base, the longer that takes, and the better its chance of meeting a hole before it gets to the collector junction. Every electron lost that way has to be paid for with base current, so a thick base means a low gain. That's the price of the 400 V, and we have no use for the 400 V.

  Leave the resistor alone and the base gets $4.3\,\text{V}/1\,\text{k}\Omega = 4.3\,\text{mA}$. The old transistor, with a β of 100 or more, was well saturated by that. This one passes at most $15 \times 4.3 \approx 65\,\text{mA}$, and the heater wants $11.9/120 \approx 99\,\text{mA}$. So it isn't saturated. The heater gets two thirds of its current and less than half of its heat, and the transistor sits there with $12 - 0.0645 \times 120 \approx 4.3\,\text{V}$ across it, turning about $280\,\text{mW}$ into heat.

  It can still be used, if the base is driven harder. A forced β of 10 leaves too little in hand against a promised 15 that will be lower still in the cold, so I'd go lower. With $330\,\Omega$ the base gets $4.3/330 \approx 13\,\text{mA}$, a forced β of about 7.6, and the pin can supply that. I'd fit it, switch it on, and read $V_{CE}$ before anybody closes the box.
```

```problem
id: switch-dissipation
level: 2
params:
  vcc: {choice: [9, 12]}
  rc: {choice: [47, 100, 150]}
  vsat: {choice: [0.1, 0.15, 0.2]}
derived:
  ic: (vcc - vsat) / rc
  psat: vsat * ic * 1000
  pmid: vcc ^ 2 / (4 * rc) * 1000
  ratio: pmid / psat
prompt: |
  An NPN switch drives a ${{rc}}\,\Omega$ load from ${{vcc}}\,\text{V}$. When saturated it has $V_{CE} = {{vsat}}\,\text{V}$. How much power, in mW, does the transistor dissipate between collector and emitter when saturated? (Then compare with the worst case, halfway along the load line.)
answer: psat
unit: mW
hints:
  - The load sets the current, and the power between collector and emitter is $V_{CE} I_C$.
solution: |
  The load has the supply less the saturation voltage across it, so $I_C = ({{vcc}} - {{vsat}})/{{rc}} = {{ic:3}}\,\text{A}$. The power dissipated between collector and emitter is the saturation voltage times that current:

  $$P_\text{sat} = V_{CE} I_C = {{vsat}}\,\text{V} \times {{ic:3}}\,\text{A} = {{psat:3}}\,\text{mW}$$

  Now the comparison. Halfway along the load line, $V_{CE} = V_{CC}/2$ and $P = V_{CC}^2/4R_C = {{pmid:3}}\,\text{mW}$, about ${{ratio:2}}$ times more. The base current adds its own $V_{BE} I_B$ to the saturated figure (about $0.07\,\text{V} \times I_C$ with a forced β of 10), which narrows the gap but doesn't close it. So a switch that isn't fully driven runs hot.
```

```problem
id: pin-or-transistor
type: self
level: 2
prompts:
  - |
    A teammate wants to light a 12 V, 100 mA indicator lamp on the launch pad box directly from a 3.3 V microcontroller pin. Explain in two or three sentences why that can't work and what an NPN transistor changes. Give rough numbers.
  - |
    Explain, with rough numbers, how a small NPN transistor lets a 3.3 V pin that can source 10 mA control a 100 mA load on a 12 V supply.
rubric:
  - The pin can supply neither 12 V nor 100 mA
  - In a low-side NPN switch the load current comes from the 12 V supply; the pin provides only the base current
  - With forced β ≈ 10 the base needs about 10 mA through roughly $(3.3 - 0.7)\,\text{V}/10\,\text{mA} = 260\,\Omega$, which is at the pin's limit and makes a MOSFET attractive
solution: |
  The pin can produce only 3.3 V and at most a few tens of milliamps, so it can neither reach the load's voltage nor supply its current. Put an NPN transistor in as a low-side switch and the load's 100 mA comes from the 12 V supply, through the load and the collector, while the pin supplies only the base current. Saturating the transistor with a forced β of 10 takes about 10 mA, through $R_B \approx (3.3 - 0.7)/0.01 \approx 260\,\Omega$. That's right at a pin's limit, which is why a logic-level MOSFET, which needs no steady gate current, is usually the better choice.
```

## The emitter follower

Now move the load from the collector to the emitter, and tie the collector straight to the supply. The base–emitter junction is still a forward-biased diode with about 0.65 V across it, so the emitter sits one $V_{BE}$ below the base, wherever the base is. If the base goes up a volt, the emitter goes up a volt:

$$V_{\text{out}} = V_{\text{in}} - V_{BE} \approx V_{\text{in}} - 0.65\,\text{V}$$

A voltage gain just under one looks useless. What we've gained is in the currents. The load current is the emitter current, $I_E = (\beta + 1) I_B$, and the input supplies only the $I_B$ part of it, about a hundredth. The rest comes down through the collector from the supply.

Look at it from the source's side. To put a voltage $V_{\text{out}} = (\beta+1) I_B R_L$ on the load, the source has to push only $I_B$. The ratio of voltage to current is what a source feels as its load, and here that ratio is $V_{\text{out}}/I_B = (\beta + 1) R_L$. That makes this circuit, the [[emitter-follower]], a **buffer**: it lets a weak signal that comes from a high resistance, such as a divider or a sensor, drive a heavy load with current drawn from a separate supply.

::widget{name="circuit-lab" circuit="emitter-follower"}

At the defaults (5 V through RS = 10 kΩ, and a 1 kΩ load) Vout is 3.92 V with 3.9 mA in the load, while IB is only 39 µA. Compare that with leaving the transistor out. Connected directly to the 10 kΩ source, the same 1 kΩ load would form a [[voltage-divider|voltage divider]] with it and get $5 \times 1/11 = 0.45\,\text{V}$.

The buffer has a limit, though. Lower the load to 100 Ω and Vout falls to 2.1 V, because $(\beta+1) \times 100\,\Omega \approx 10\,\text{k}\Omega$ is no longer large compared with RS.

:::think
Why just there? Treat the transistor as a 0.7 V drop together with the rule $I_E = (\beta+1) I_B$. Find $V_{\text{out}}$ when a source $V_{\text{in}}$ with resistance $R_S$ drives the base and the load is $R_L$.

```formula
lhs: V_{\text{out}}
answer: (vin - 0.7) * (beta + 1) * RL / (RS + (beta + 1) * RL)
vars: [vin, RS, RL, beta]
symbols: {vin: 'V_{\text{in}}', RS: R_S, RL: R_L, beta: '\beta'}
catch:
  - answer: (vin - 0.7) * RL / (RS + RL)
    say: That's the load hung straight on the source, less a junction. How much of the load current does the source really have to supply?
  - answer: (vin - 0.7) * beta * RL / (RS + beta * RL)
    say: Very nearly. The load carries the emitter current, which is the collector and base currents together.
  - answer: vin * (beta + 1) * RL / (RS + (beta + 1) * RL)
    say: The junction takes its 0.7 V on the way around the loop, and it isn't in here yet.
  - answer: vin - 0.7
    say: That's right when the base draws nothing. Here the base current flows through the source's own resistance first.
```

---

Go around the base loop, from the source through $R_S$, across the junction and down through the load, and [add up the voltages](lesson:kirchhoff-dividers):

$$
\begin{gathered}
V_{\text{in}} - I_B R_S - 0.7 - V_{\text{out}} = 0 \\
\text{with}\quad V_{\text{out}} = (\beta+1)\, I_B R_L
\end{gathered}
$$

We want $V_{\text{out}}$, so get rid of $I_B$. From the second equation $I_B = V_{\text{out}}/((\beta+1)R_L)$, and putting that into the first and collecting the two terms in $V_{\text{out}}$ gives

$$
\begin{aligned}
V_{\text{in}} - 0.7 &= V_{\text{out}}\left(\frac{R_S}{(\beta+1)R_L} + 1\right) \\
&= V_{\text{out}}\,\frac{R_S + (\beta+1)R_L}{(\beta+1)R_L}
\end{aligned}
$$

Turn the fraction over to solve:

$$V_{\text{out}} = (V_{\text{in}} - 0.7)\,\frac{(\beta+1) R_L}{R_S + (\beta+1) R_L}$$

For 5 V, 10 kΩ and 1 kΩ it gives $4.3 \times 101/111 = 3.91\,\text{V}$, and the simulator shows 3.92 V.
:::

We could have guessed that formula. A divider of $R_1$ over $R_2$ gives $V_{\text{out}} = V_{\text{in}}\,R_2/(R_1 + R_2)$, and this is the same thing with $R_S$ on top and a load *multiplied by* $\beta + 1$ underneath, after the 0.7 V of the base–emitter junction has come off the input. While $(\beta+1)R_L$ is large compared with $R_S$, the fraction is close to one and the output follows the input. With the 100 Ω load, $(\beta+1)R_L \approx 10\,\text{k}\Omega$ equals $R_S$, the divider roughly halves, and the formula gives $4.3 \times 10.1/20.1 = 2.16\,\text{V}$, close to the 2.1 V the simulator showed.

```problem
id: follower-output
type: expression
level: 3
vars: {vin: [2, 10], rs: [1000, 50000], rl: [50, 5000], b: [50, 300]}
symbols: {vin: 'V_{\text{in}}', rs: R_S, rl: R_L, b: '\beta'}
lhs: V_{\text{out}}
prompt: |
  An emitter follower is driven from a source `vin` with resistance `rs`. Its load is `rl` and its current gain is `b`. Taking $V_{BE} = 0.7\,\text{V}$, write the output voltage.
catch:
  - answer: (vin - 0.7) * rl / (rs + rl)
    say: That's the load hung straight on the source. The source only has to supply the base current.
  - answer: (vin - 0.7) * b * rl / (rs + b * rl)
    say: Very nearly. The load carries the emitter current, which is the collector and base currents together.
answer: (vin - 0.7) * (b + 1) * rl / (rs + (b + 1) * rl)
answerTex: (V_{\text{in}} - 0.7)\,\dfrac{(\beta+1)R_L}{R_S + (\beta+1)R_L}
solution: |
  Go around the base loop with Kirchhoff's voltage law. The source voltage is used up in the source resistance, the junction and the load, so $V_{\text{in}} = I_B R_S + 0.7 + V_{\text{out}}$, and the load carries the emitter current, so $V_{\text{out}} = (\beta + 1) I_B R_L$. Substitute $I_B = V_{\text{out}}/((\beta+1)R_L)$ into the first and solve for $V_{\text{out}}$:

  $$V_{\text{out}} = (V_{\text{in}} - 0.7)\,\frac{(\beta+1)R_L}{R_S + (\beta+1)R_L}$$

  The load looks $(\beta + 1)$ times larger to the source. You can say the same thing from the other side: the source resistance looks $(\beta+1)$ times smaller to the load.
```

```problem
id: steady-under-load
level: 3
params:
  R1: {choice: [4.7, 6.8, 10]}
  R2: {choice: [4.7, 6.8, 10]}
  b: {choice: [80, 100, 150]}
  i1: {choice: [2, 5]}
  i2: {range: [20, 40], step: 5}
  X: {choice: [50, 100, 150, 200]}
derived:
  vth: 12 * R2 / (R1 + R2)
  Rth: R1 * R2 / (R1 + R2)
  b1: b + 1
  di: i2 - i1
  drop: 1000 * Rth * di / b1
  v1: vth - 0.7 - Rth * i1 / b1
  k: X / drop
  Rnew: R1 * k
  Inew: 12 / ((R1 + R2) * k)
require: [drop < 1500, drop > 250, v1 > 2.5]
prompt: |
  A sensor board needs a steady supply, and somebody has made one from a divider and an NPN transistor. The divider sets the voltage of the base, the collector goes to the battery and the sensor board hangs on the emitter. It works, but its output drops whenever the sensors wake up and draw more current. We'll find out by how much, and what it takes to cure it.
steps:
  - ask: |
      Treat whatever drives the base as a source $V_{\text{in}}$ with a resistance $R_S$ in series, and give the junction a fixed $V_{BE}$. The sensor board draws a current $I$. Write the voltage it gets.
    lhs: V_{\text{out}}
    answer: vin - vbe - RS * I / (beta + 1)
    vars: {vin: [4, 10], vbe: [0.6, 0.8], RS: [1000, 5000], I: [0.001, 0.04], beta: [50, 300]}
    symbols: {vin: 'V_{\text{in}}', vbe: 'V_{BE}', RS: R_S, beta: '\beta'}
    catch:
      - {answer: vin - vbe - RS * I, say: "Does the whole load current come through the source's resistance? Most of it comes down through the collector."}
      - {answer: vin - vbe - RS * I / beta, say: "Very nearly. The load takes the emitter current, which is the collector and base currents together."}
      - {answer: vin - vbe, say: "That's with nothing drawn. The base current has to come through the source's resistance."}
    hints:
      - Go from the source to the emitter and take off each voltage that's lost on the way.
      - The load current is the emitter current. What part of it comes in at the base?
    solution: |
      The load takes the emitter current, so the base carries $I/(\beta+1)$. That current comes through $R_S$ and loses $R_S I/(\beta+1)$ there, and then the junction takes its share:

      $$V_{\text{out}} = V_{\text{in}} - V_{BE} - \frac{R_S}{\beta+1}\,I$$

      To the sensor board the whole thing looks like a source with a resistance of $R_S/(\beta+1)$. The transistor has made the divider look about a hundred times stiffer than it is.
  - ask: |
      The divider is ${{R1}}\,\text{k}\Omega$ from the $12\,\text{V}$ battery to the base and ${{R2}}\,\text{k}\Omega$ from the base to ground, and the transistor has $\beta = {{b}}$. The sensors draw ${{i1}}\,\text{mA}$ asleep and ${{i2}}\,\text{mA}$ awake. By how much does their supply drop when they wake up?
    answer: drop
    unit: mV
    tolerance: 0.03
    hints:
      - What's the resistance of the divider, as the base sees it?
      - "[Node Analysis, Thévenin and Superposition](lesson:circuit-analysis) replaces a divider by one source and one resistance."
    solution: |
      Seen from the base, the divider is its Thévenin equivalent, and the resistance of that is the two resistors in parallel:

      $$R_S = \frac{ {{R1}} \times {{R2}} }{ {{R1}} + {{R2}} } \approx {{Rth}}\,\text{k}\Omega$$

      Only the last term of the formula changes when the load does, so the drop is that resistance over $\beta+1$, times the change in current. Kilohms times milliamps is volts:

      $$\frac{ {{Rth}} }{ {{b1}} } \times ({{i2}} - {{i1}}) \times 1{,}000 \approx {{drop:3}}\,\text{mV}$$

      The junction adds a little of its own, about 60 mV for a tenfold change in current, which we've left out.
  - ask: |
      The sensors can stand a drop of ${{X}}\,\text{mV}$ (still leaving the junction's own share out). You keep the transistor and the voltage as they are. What's the largest top resistor you could use in the divider?
    answer: Rnew
    unit: kΩ
    tolerance: 0.03
    hints:
      - Keeping the voltage means keeping the ratio of the two resistors, so both change by the same factor. What does that do to $R_S$?
    solution: |
      To keep the voltage, both resistors have to change by the same factor, and then $R_S$ changes by that factor and so does the drop. It has to come down from ${{drop:3}}$ to ${{X}}\,\text{mV}$:

      $$R_1 = {{R1}} \times \frac{ {{X}} }{ {{drop:3}} } \approx {{Rnew:3}}\,\text{k}\Omega$$

      The stiffer divider isn't free. It draws about ${{Inew:2}}\,\text{mA}$ from the battery day and night, whether the sensors are awake or not. A transistor with more gain would cost less, and so would one of the op-amps we'll come to in a few lessons.
```

```problem
id: asleep-on-the-battery
level: 3
params:
  IL: {range: [30, 80], step: 5}
  Iz: {range: [2, 5], step: 1}
  b: {choice: [50, 60, 80, 100]}
  vmin: {choice: [9, 9.5, 10]}
derived:
  dmin: vmin - 5.6
  dmax: 12.6 - 5.6
  s1: IL + Iz
  R1: 1000 * dmin / s1
  ibase: IL / (b + 1)
  s2: ibase + Iz
  R2: 1000 * dmin / s2
  I1: 1000 * dmax / R1
  I2: 1000 * dmax / R2
  save: I1 - I2
  Pz: 5.6 * I1
prompt: |
  A GPS receiver takes any supply from 4.5 to 6 V. It draws up to ${{IL}}\,\text{mA}$ while it's tracking and so little while it sleeps that you can call it nothing, and it sleeps most of the time. The battery is $12.6\,\text{V}$ full and ${{vmin}}\,\text{V}$ when it's nearly empty.

  At present the receiver sits straight across a $5.6\,\text{V}$ Zener diode, fed from the battery through one resistor. The Zener has to keep ${{Iz}}\,\text{mA}$ to regulate. The battery goes flat overnight. Somebody suggests keeping the Zener and putting an NPN transistor between it and the receiver: base on the Zener, collector on the battery, emitter to the receiver. Its β is at least ${{b}}$.

  Suppose that in each version the resistor is chosen afresh, as large as the job allows. How much less current would the second version take from a full battery while the receiver is asleep?
answer: save
unit: mA
tolerance: 0.03
hints:
  - When is it hardest for the resistor to supply enough current? Size it for that moment, in each version.
  - In the second version, what does the Zener's resistor have to supply when the receiver is tracking?
  - "[Diodes](lesson:diodes) has the rule for a Zener's resistor. Asleep, everything that comes through it goes into the Zener."
solution: |
  The resistor's worst moment is an empty battery and a receiver that's tracking. Then it has only ${{vmin}} - 5.6 = {{dmin:.1f}}\,\text{V}$ across it, and it has to carry everything that's drawn at the Zener, plus the ${{Iz}}\,\text{mA}$ the Zener keeps. That sets its largest value.

  At present it has to carry the receiver's whole current:

  $$R = \frac{ {{dmin:.1f}} }{ {{IL}} + {{Iz}} } \times 1{,}000 \approx {{R1}}\,\Omega$$

  With the transistor in between, the receiver's current comes down through the collector, and the resistor supplies only the base's part of it, ${{IL}}/{{b}}$ or a little less, call it ${{ibase:3}}\,\text{mA}$:

  $$R = \frac{ {{dmin:.1f}} }{ {{ibase:3}} + {{Iz}} } \times 1{,}000 \approx {{R2}}\,\Omega$$

  Now the full battery and the sleeping receiver. All of the resistor's current goes into the Zener, with $12.6 - 5.6 = 7.0\,\text{V}$ to push it. That's $7{,}000/{{R1}} \approx {{I1}}\,\text{mA}$ at present, and $7{,}000/{{R2}} \approx {{I2}}\,\text{mA}$ with the transistor. The difference is about ${{save:3}}\,\text{mA}$, and the Zener no longer has to get rid of ${{Pz:3}}\,\text{mW}$.

  The receiver now gets one junction less than the Zener's voltage, about 4.9 V, which it can take. This circuit is where nearly every linear regulator starts.
```

:::recap
- In a BJT the forward-biased base–emitter junction injects minority carriers into a thin base. Almost all of them reach the collector, and the small base current replaces the fraction lost on the way, so $I_C = \beta I_B$.
- The load line shows the three regions: cutoff (off), active ($I_C = \beta I_B$, used by amplifiers) and saturation ($V_{CE} \approx 0.1\,\text{V}$, with $I_C$ set by the load).
- A switch must sit at an end of the load line. In between, it dissipates up to $V_{CC}^2/4R_C$.
- A switch is sized for a forced β of about 10: $I_B = I_C/10$ and $R_B = (V_\text{drive} - 0.7)/I_B$.
- An emitter follower gives $V_{\text{out}} \approx V_{\text{in}} - 0.65\,\text{V}$ while the source supplies only $1/(\beta+1)$ of the load current, which makes it a buffer.
:::
