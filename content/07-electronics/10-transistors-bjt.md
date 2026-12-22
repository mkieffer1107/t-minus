---
id: transistors-bjt
title: "Transistors I: the BJT"
summary: How a small base current controls a large collector current inside a bipolar transistor, and how to use one as a switch and as a buffer.
minutes: 40
prereqs:
  - diodes
exercises:
  - diodes
  - kirchhoff-dividers
objectives:
  - Explain how base current controls collector current, from carrier injection across a thin base
  - Identify cutoff, active and saturation on the output characteristics and the load line
  - Design a saturated NPN switch, sizing the base resistor with overdrive, and estimate its power dissipation
  - Analyze an emitter follower and explain why it is a buffer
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

Divide the first by the second. The emitter current cancels, and what's left is a fixed ratio between the collector current and the base current:

$$\frac{I_C}{I_B} = \frac{\alpha}{1-\alpha}$$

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

Now watch the power readout, $P = V_{CE} I_C$, which is the heat the collector current leaves in the transistor. (The base current leaves some too, $V_{BE} I_B$, but in the active region $I_B$ is a hundredth of $I_C$ and that adds a few percent at most. In saturation it's another matter, and we'll come back to it.) The readout is near zero at both ends of the load line, since in cutoff there's no current and in saturation almost no voltage. In between it rises to a peak, and we can say exactly where. Along the load line $I_C = (V_{CC} - V_{CE})/R_C$, so the power is

$$P = V_{CE}\,\frac{V_{CC} - V_{CE}}{R_C}$$

That's a parabola in $V_{CE}$, zero at $V_{CE} = 0$ and at $V_{CE} = V_{CC}$. A parabola peaks halfway between its zeros, at $V_{CE} = V_{CC}/2$, and there the current is also half its largest value, $V_{CC}/2R_C$. So

$$P_\text{max} = \frac{V_{CC}}{2}\cdot\frac{V_{CC}}{2R_C} = \frac{V_{CC}^2}{4R_C}$$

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

The load first. Of the 5 V, the LED takes 2.2 V and the saturated transistor about 0.1 V, and the rest is across the 330 Ω resistor, so the collector current is $I_C = (5 - 2.2 - 0.1)\,\text{V}/330\,\Omega = 8.2\,\text{mA}$.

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
Treat the transistor as a 0.7 V drop together with the rule $I_E = (\beta+1) I_B$. Find $V_{\text{out}}$ when a source $V_{\text{in}}$ with resistance $R_S$ drives the base and the load is $R_L$.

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
prompt: |
  An emitter follower is driven from a source `vin` with resistance `rs`. Its load is `rl` and its current gain is `b`. Taking $V_{BE} = 0.7\,\text{V}$, write the output voltage.
answer: (vin - 0.7) * (b + 1) * rl / (rs + (b + 1) * rl)
answerTex: (V_{\text{in}} - 0.7)\,\dfrac{(\beta+1)R_L}{R_S + (\beta+1)R_L}
solution: |
  Go around the base loop with Kirchhoff's voltage law. The source voltage is used up in the source resistance, the junction and the load, so $V_{\text{in}} = I_B R_S + 0.7 + V_{\text{out}}$, and the load carries the emitter current, so $V_{\text{out}} = (\beta + 1) I_B R_L$. Substitute $I_B = V_{\text{out}}/((\beta+1)R_L)$ into the first and solve for $V_{\text{out}}$:

  $$V_{\text{out}} = (V_{\text{in}} - 0.7)\,\frac{(\beta+1)R_L}{R_S + (\beta+1)R_L}$$

  The load looks $(\beta + 1)$ times larger to the source. You can say the same thing from the other side: the source resistance looks $(\beta+1)$ times smaller to the load.
```

:::recap
- In a BJT the forward-biased base–emitter junction injects minority carriers into a thin base. Almost all of them reach the collector, and the small base current replaces the fraction lost on the way, so $I_C = \beta I_B$.
- The load line shows the three regions: cutoff (off), active ($I_C = \beta I_B$, used by amplifiers) and saturation ($V_{CE} \approx 0.1\,\text{V}$, with $I_C$ set by the load).
- A switch must sit at an end of the load line. In between, it dissipates up to $V_{CC}^2/4R_C$.
- A switch is sized for a forced β of about 10: $I_B = I_C/10$ and $R_B = (V_\text{drive} - 0.7)/I_B$.
- An emitter follower gives $V_{\text{out}} \approx V_{\text{in}} - 0.65\,\text{V}$ while the source supplies only $1/(\beta+1)$ of the load current, which makes it a buffer.
:::
