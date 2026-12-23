---
id: lab-bench-basics
title: "Lab: Breadboard and Multimeter"
summary: Setting up a bench, measuring resistance, voltage and current with the meter connected the right way for each, and lighting an LED without destroying it.
kind: lab
minutes: 115
prereqs:
  - charge-voltage-current
exercises:
  - charge-voltage-current
objectives:
  - Explain how a breadboard's columns and rails are connected, and confirm it with a meter
  - Measure resistance (unpowered), voltage (in parallel) and current (in series) correctly
  - Size a current-limiting resistor for an LED, check the prediction on the bench, and find the fault when the two disagree
  - "Follow basic bench safety: polarity, shorts, current limits and the ammeter trap"
practice:
  - finish-the-indicator
  - trace-the-holes
  - take-the-meter-out
  - dim-led
  - beacon-till-morning
  - zero-milliamps
terms:
  - breadboard
  - multimeter
  - short-circuit
  - current-limiting-resistor
  - power-rail
notes: "Two tracks per step: sim (circuit-lab presets ohmmeter, battery-resistor, ammeter-placement, led-resistor;
  breadboard-map widget built for step 1, goal breadboard-explored) and bench (5 V from an Arduino-class board or USB
  supply). Numbers from scratch simulation: LED 220 Ω red → 14.0 mA, 1.92 V; ammeter mistake 5.0 A, 25 W in a 1 Ω
  shunt. The bench LED layout matches the breadboard-map 'LED circuit' overlay hole for hole."
---

Ask electronics engineers about the first thing they destroyed and most of them can tell you. Usually it's a multimeter fuse, blown by putting the meter's current range straight across a power supply. Sometimes it's an LED that was connected without a resistor, flashed once and went dark. Now and then it's the USB port of a laptop.

I'd like you to make all of those mistakes in this lab, and to make them in the simulator, where they cost nothing. Along the way you'll find out how a breadboard is wired inside, and why a meter has to be connected one way to measure a voltage and a quite different way to measure a current. Then you'll light an LED through a resistor whose value you worked out yourself, and check every number you predicted against a reading.

Each step has two cards. The one marked **In the simulator** needs nothing but this page, and the one marked **On the bench** does the same thing on real hardware. If you don't have a kit yet, do the simulator cards now and come back to the bench cards when you do, because every step can be checked off from the simulator alone.

## The bench

For the bench cards you'll need:

- a solderless [[breadboard]] (I'll assume a half-size, 30-column board below) and jumper wires,
- resistors of $220\,\Omega$, $1\,\text{k}\Omega$ and $10\,\text{k}\Omega$, and a red 5 mm LED,
- a 5 V supply: the **5V** and **GND** pins of an Arduino-class board powered from USB, or a USB breadboard power module,
- a digital [[multimeter]].

There's one small annoyance to deal with before we start. Multimeter probe tips are usually too thick for breadboard holes, and if you force them in they spread the clips underneath, so those holes grip badly from then on. So we never probe a hole directly. To measure at a hole, push a short jumper wire into another hole of the same connected group and touch the probe to the jumper's free end, or touch the probe to the exposed leg of a part that's already there.

:::warning[Before applying power]
- **Power off while wiring.** Unplug the USB cable, wire the circuit, check it, and only then plug in.
- **Never connect + to − directly.** A jumper straight across the rails is a [[short-circuit]]. A USB port or the board's fuse should hold the current to around half an amp, but that protection is a last resort, and it can still leave you with a damaged port or board.
- **Check polarity twice.** Red goes to +, black to −. A reversed LED just stays dark, but a reversed chip can die.
- **If you smell, feel or see anything hot, unplug first and think afterward.** Nothing on this bench should get warm.
:::

Now the board itself. Its holes sit on a 0.1-inch (2.54 mm) grid, the standard spacing for the pins of chips and headers, and under the plastic the holes are joined in groups, each group by one metal spring clip. Push a component's leg into a hole and it's connected to every other hole of that group, and to nothing else. So the board does the job of wires for us, as long as we know which holes belong together. That's the first thing to find out, before we trust it with a circuit.

::::step[Map the breadboard]{auto="breadboard-explored"}
Find out which holes are connected to one another.

:::sim[Explore it]
Hover over or tap holes in the middle of the board, and then holes in the [[power-rail|rails]] along the top and bottom edges. Tap at least one of each. You'll see that each numbered column is cut into two groups of five (a–e and f–j) by the channel down the center, and that each rail is one long conductor.

::widget{name="breadboard-map"}
:::

:::bench[Probe it]
Set the meter to its **continuity** range (the symbol looks like a sound wave). On this range the meter beeps whenever its leads see a few tens of ohms or less between them, so a beep means "these two points are joined". Touch the leads together first and it should beep, which tells you the range and the leads are working.

Now push a short jumper into **a1** and another into **e1**, and touch the meter leads to the two jumpers' free ends. It beeps, so those two holes share a clip. Do the same for **a1** and **f1** and you get silence, because the channel separates them. Then try the two ends of the top **+** rail. On some full-size boards the rails are split in the middle (the red line printed along the rail has a gap there). If yours doesn't beep from end to end, bridge the gap with a jumper and remember that it's there.
:::
::::

```problem
id: trace-the-holes
level: 2
cases:
  - {hole: f, ok: 1, why: "The blue wire goes from the upper half of column 14 to the lower half, across the channel, so the path carries on to $R_4$ and home."}
  - {hole: a, ok: 0, why: "The blue wire starts in the upper half of column 14 and ends there too. Nothing crosses the channel, $R_4$ hangs from a clip with nothing else on it, and the path is broken. So no current flows at all, and the ammeter reads 0."}
params:
  Ra: {choice: [220, 330, 470]}
  Rb: {choice: [1000, 1500, 2200]}
  Rc: {choice: [330, 470, 680]}
  Rd: {choice: [100, 150, 220]}
  Vs: {choice: [4.8, 4.9, 5]}
derived:
  sum: Ra + Rc + Rd
  I: 1000 * Vs / sum
  ans: ok * I
prompt: |
  A friend sends you the wiring list for a circuit on a breadboard, and asks you to look it over before the power goes on. The rails are at ${{Vs}}\,\text{V}$.

  | Part | From | To |
  |:--|:--:|:--:|
  | Red wire | + rail | a3 |
  | $R_1$, ${{Ra}}\,\Omega$ | c3 | c8 |
  | $R_2$, ${{Rb}}\,\Omega$ | b8 | e8 |
  | $R_3$, ${{Rc}}\,\Omega$ | d8 | d14 |
  | Blue wire | e14 | {{hole}}14 |
  | $R_4$, ${{Rd}}\,\Omega$ | g14 | g20 |
  | Black wire | h20 | − rail |

  What would an ammeter read, in milliamps, if you put it in the place of the red wire? (Leave out the resistance of the meter.)
answer: ans
unit: mA
hints:
  - Follow the path one clip at a time. A clip joins the five holes a to e of a column, or the five holes f to j, and nothing else.
  - Does every part on the list really join two different clips?
solution: |
  Walk along it from the + rail, one clip at a time. The red wire reaches column 3, and $R_1$ goes from there to column 8.

  $R_2$ goes from b8 to e8, and those two holes are in the same clip. Both of its legs are joined by metal, so it has no voltage across it, no current goes through it, and it might as well not be there.

  $R_3$ goes on to column 14, still in the upper half of the board. {{why}}

  With an unbroken path the three resistors would be in one loop, carrying one current:

  $$\frac{ {{Vs}} }{ {{Ra}} + {{Rc}} + {{Rd}} } \times 1{,}000 \approx {{I:3}}\,\text{mA}$$

  For the list as your friend sent it, the answer is ${{ans:3}}\,\text{mA}$.
```

## Three ways to connect a meter

A multimeter is really three instruments sharing a box and a display, and they don't connect to a circuit the same way. If you know what the meter is doing inside on each setting, you won't have to memorize the rules, so let's take them one at a time.

Start with resistance. A resistor doesn't produce anything the meter could read, so the ohmmeter has to do something to it: it pushes a small test current of its own through the part, a current whose size it knows, and measures the voltage that appears across the part. Then it divides. That's [[ohms-law|Ohm's law]], $V = IR$, turned around to $R = V/I$ ([the last lesson](lesson:charge-voltage-current) has it). And you can see at once what would spoil this. The division only gives the resistance if the meter's own current is the only current in the part. If a supply is also driving current through it, the voltage the meter sees is partly the supply's doing and the arithmetic is wrong. So resistance is measured on a part with no power on it.

Voltage is easier. A voltage is a difference between two points, so the voltmeter's two leads just touch those two points, and nothing in the circuit has to be disconnected. The meter is then sitting in parallel with whatever is between the points. We'd like it to do that without the circuit noticing, so inside it has a very high resistance, typically $10\,\text{M}\Omega$, and it draws almost no current.

Current is the awkward one. A current is charge flowing through a wire, and the only way for the meter to count it is for all of that charge to flow *through the meter*. So we have to break the circuit open and put the ammeter into the gap, in series, as a piece of the path. Now the requirement is the other way around. A meter in the path mustn't hold the current back, so inside it is a small resistance called a shunt, around an ohm on a milliamp range, and the meter reads the small voltage the current makes across it.

Look at what that last fact means. On its current range a multimeter is, electrically, almost a piece of wire. That's the dangerous thing about it.

:::warning[The ammeter trap]
Never touch an ammeter's leads across a voltage source, or across anything whose *voltage* you meant to measure. Across a 5 V supply a $1\,\Omega$ shunt draws $5\,\text{V}/1\,\Omega = 5\,\text{A}$ and dissipates $5\,\text{V} \times 5\,\text{A} = 25\,\text{W}$. If you're lucky the meter's fuse blows. Otherwise the supply's protection trips, or a trace burns. It usually happens just after a current measurement: the red lead is still in the **mA** jack, and the meter gets picked up to measure a voltage. **After every current measurement, move the red lead back to the V/Ω jack.**
:::

::::step[Measure a resistor]
Read three resistors with the ohmmeter, and see why the part has to be unpowered.

:::sim[Simulate it]
This circuit is what an ohmmeter has inside it. The current source I1 pushes 1 mA through RX and the meter reads the voltage that results, so 1 V on the readout means $1\,\text{k}\Omega$, and with RX at 4.7 kΩ it reads 4.70 V. Drag the **RX** slider and check that the reading follows it.

Now set RX back to 4.7 kΩ and spoil the measurement. Switch on **Power the circuit**, which closes S1. The 5 V battery B2 now drives a current of its own through RX, against the meter's 1 mA, and the readout shows −3.30 V, which the meter would report as a "resistance" of −3.3 kΩ. That's nonsense, and the meter has no way to know it, because a voltage is all it ever sees.

::widget{name="circuit-lab" circuit="ohmmeter"}
:::

:::bench[Measure it]
Set the meter to Ω (auto-ranging, or the 2 kΩ range for the first two and the 20 kΩ range for the third). Measure the $220\,\Omega$, $1\,\text{k}\Omega$ and $10\,\text{k}\Omega$ resistors on their own, not in a circuit.

Watch your fingers while you do it. Hold each resistor by one leg only, or lay it on the bench, because if you pinch both legs you've put your body in parallel with the part. A body's resistance is very roughly 100 kΩ to a few MΩ, which doesn't matter next to 220 Ω but visibly spoils the 10 kΩ reading. You should find each value within its tolerance band, which is usually ±5% (a gold band on the resistor) or ±1% (a brown band).

::measure{id="r220" label="Measured 220 Ω resistor" unit="Ω"}

::measure{id="r1k" label="Measured 1 kΩ resistor" unit="Ω"}

::measure{id="r10k" label="Measured 10 kΩ resistor" unit="Ω"}
:::
::::

```problem
id: tolerance-check
level: 1
quick: true
params:
  Rn: {choice: [220, 470, 1000, 2200, 4700, 10000]}
  err: {range: [-7, 7], step: 0.5}
derived:
  Rm: Rn * (1 + err / 100)
  pct: 100 * (Rm - Rn) / Rn
require: abs(err) > 0.4
prompt: |
  A resistor marked ${{Rn}}\,\Omega$, 5% tolerance, measures ${{Rm:4}}\,\Omega$. By what percentage does it differ from its marked value? (Negative if it's low.) Is it within tolerance?
answer: pct
unit: "%"
abs: 0.1
solution: |
  Take the difference between the measured and the marked value, and divide by the marked value:

  $$\frac{R_m - R_n}{R_n} = \frac{ {{Rm:4}} - {{Rn}} }{ {{Rn}} } = {{pct:.1f}}\%$$

  Within tolerance means anywhere between $-5\%$ and $+5\%$, so set your ${{pct:.1f}}\%$ against that band: inside it the part is good, and outside it the part is out of tolerance. If a reading comes out just outside the band, don't blame the resistor first. A meter or contact problem (or a warm resistor) is the more common cause, so re-seat the leads and measure again.
```

## Voltage across, current through

The next two steps use the same small circuit, a 1 kΩ resistor across the 5 V supply, and measure it twice. Before you build it, work out what the meter ought to say. With 5 V across 1 kΩ, [[ohms-law|Ohm's law]] gives a current of

$$I = \frac{V}{R} = \frac{5\,\text{V}}{1\,\text{k}\Omega} = 5\,\text{mA}$$

and the resistor turns $P = VI = 5\,\text{V} \times 5\,\text{mA} = 25\,\text{mW}$ into heat, which is a tenth of what an ordinary ¼ W resistor can stand. So nothing here should get warm, and we know both readings in advance.

::::step[Measure a voltage]
Put a resistor across the supply and measure the voltage across it, with the meter in parallel.

:::sim[Simulate it]
Set the battery B1 to 5 V and leave R1 at 1 kΩ. In the simulator the hover readout does the voltmeter's job for you, so hover over R1 (on a phone, tap it), then over B1, and compare. The two voltages are equal, and they have to be, because the two ends of R1 are wired straight to the two ends of B1. Then check off this step.

::widget{name="circuit-lab" circuit="battery-resistor"}
:::

:::bench[Build it]
With the supply unplugged, run a red jumper from the supply's **5V** pin to the top **+** rail and a black jumper from **GND** to the top **−** rail, so that the two rails now carry the supply along the whole board. Then push one leg of the 1 kΩ resistor into the **+** rail and the other into the **−** rail. (This is the circuit we just worked out: it draws $5\,\text{mA}$ and dissipates $25\,\text{mW}$, far inside a ¼ W rating.)

Set the meter to DC volts (V⎓) and make sure the red lead is in the **V/Ω** jack. Plug in the supply. Touch the black probe to the resistor's leg in the − rail and the red probe to its leg in the + rail, and notice that you didn't have to disturb anything to do it. You should read close to 5 V. A USB-powered Arduino often shows a little less, around 4.7–5.0 V, because there's a protection diode or a fuse in its USB path that takes a little of the voltage. Now swap the probes. The reading turns negative, because what a meter shows is always the red probe's voltage minus the black one's.

::measure{id="vsupply" label="Supply voltage across the 1 kΩ resistor" unit="V"}
:::
::::

::::step[Measure a current]{auto="ammeter-short-seen"}
Measure the current in the 1 kΩ resistor with the meter in series, and meet the ammeter trap in the simulator and not on the bench.

:::sim[Simulate it]
RA is a multimeter on its current range, which is to say a 1 Ω shunt. As the circuit is wired, RA sits in series with R1 and reads 5.00 mA, and the power going into the meter is a harmless 25 µW. That's the right way to do it.

Now do it the wrong way. Switch on **Ammeter across the battery**. The meter reads 5.0 A and dissipates 25 W, a million times what it took a moment ago. That's the trap, and this step ticks once you've seen it.

::widget{name="circuit-lab" circuit="ammeter-placement"}
:::

:::bench[Build it]
This time the circuit has to be opened so the meter can go into it. Unplug the supply. Pull the resistor's leg out of the **+** rail and put it into an empty column, say **a25**, leaving its other leg in the **−** rail. The resistor now hangs from the − rail with its free leg connected to nothing, and the meter is going to fill that gap.

Move the meter's red lead to the **mA** jack and set the dial to DC mA (A⎓). (On a meter without auto-ranging, pick the 200 mA range.) Push a short jumper into **b25**, which is the same column as the resistor's free leg. Touch the red probe to a jumper in the **+** rail and the black probe to the free end of the jumper in b25, so that the current flows from the rail, through the meter, and into the resistor. Plug in. You should read about $V_{\text{supply}}/R_{\text{1k}}$, close to 5 mA (4.7–5.0 mA on a USB supply that measured 4.7–5.0 V).

Then unplug, **move the red lead back to the V/Ω jack**, and put the resistor back.

::measure{id="i1k" label="Current through the 1 kΩ resistor" unit="mA"}
:::
::::

:::warning[Meter fuses]
The **mA** jack is usually fused at a few hundred milliamps. The **10 A** (or 20 A) jack may be fused at a high current, or not fused at all, and the meter's manual says which. Use the 10 A jack only when you expect more than a few hundred milliamps, and only for a few seconds at a time.
:::

I said the ammeter's shunt was small enough not to hold the current back. That was true for the 1 kΩ circuit, but it isn't true for every circuit, and it's worth working out how much the meter changes what it measures.

:::think
A supply drives a current $I_0$ through a resistor $R$. You open the loop and put in a meter with a shunt $R_A$, and the current drops to $I$. What fraction of the current has the meter taken away?

```formula
lhs: \frac{I_0 - I}{I_0}
answer: RA / (R + RA)
vars: [R, RA]
symbols: {RA: R_A}
catch:
  - answer: RA / R
    say: That's close when the shunt is small. But with the meter in, the loop has more in it than R.
  - answer: R / (R + RA)
    say: That's the fraction that's left. How much is gone?
```

---

Before, the current is $I_0 = V/R$. With the meter in the loop its shunt adds to the resistance, so $I = V/(R + R_A)$, and what's left of the current is $I/I_0 = R/(R + R_A)$. The rest is gone:

$$\frac{I_0 - I}{I_0} = 1 - \frac{R}{R + R_A} = \frac{R_A}{R + R_A}$$
:::

The supply voltage has dropped out, so only the two resistances matter. A 1 Ω shunt in a 1 kΩ circuit takes a tenth of a percent, and you'd never see it. The same shunt in a 10 Ω circuit takes 9%.

```problem
id: ammeter-burden
level: 2
params:
  V: {choice: [3.3, 5, 9]}
  R: {choice: [10, 22, 47, 100, 220, 1000]}
  RA: {choice: [0.5, 1, 2, 5]}
derived:
  I0: 1000 * V / R
  I1: 1000 * V / (R + RA)
  drop: 100 * (I0 - I1) / I0
prompt: |
  A ${{V}}\,\text{V}$ supply drives a ${{R}}\,\Omega$ resistor. To measure the current you put an ammeter in series, and its shunt resistance is ${{RA}}\,\Omega$. By what percentage does the meter itself reduce the current it's trying to measure?
answer: drop
unit: "%"
tolerance: 0.03
hints:
  - Find the current without the meter, $V/R$, and then with it, $V/(R + R_A)$.
  - The ratio simplifies to $R_A/(R + R_A)$.
solution: |
  Without the meter the current is $I_0 = {{V}}\,\text{V}/{{R}}\,\Omega = {{I0:4}}\,\text{mA}$. With the meter in series its shunt adds to the resistance, so $I_1 = {{V}}\,\text{V}/({{R}} + {{RA}})\,\Omega = {{I1:4}}\,\text{mA}$.

  The fraction lost is the difference over the original. Put in $I_0 = V/R$ and $I_1 = V/(R + R_A)$ and the $V$ cancels:

  $$\frac{I_0 - I_1}{I_0} = \frac{R_A}{R + R_A} = {{drop:3}}\,\%$$

  This is called the meter's *burden*. In a kilohm circuit you can forget it, and in a low-resistance circuit it's serious. That's why high-current measurements use the 10 A range (which has a smaller shunt) or a clamp meter.
```

:::think
On the 1 kΩ circuit of the last two steps, the voltmeter had about 10 MΩ inside it and the ammeter about 1 Ω. Why would the opposite, a 1 Ω voltmeter or a 10 MΩ ammeter, be useless?

---

A voltmeter connects in parallel, so whatever current it draws comes out of the circuit it's measuring. A 10 MΩ meter across 1 kΩ takes one ten-thousandth of the current, and nobody notices. A 1 Ω "voltmeter" would try to take a thousand times the resistor's current. It would also be sitting straight across the supply, as the resistor is, so it's the ammeter trap again: an ideal 5 V source would drive 5 A through it and heat it with 25 W, and a real USB supply's protection would cut in and drag the reading down to nearly zero.

An ammeter sits in series, so its resistance adds to the circuit's. Adding 1 Ω to 1 kΩ changes the current by 0.1%. Adding 10 MΩ would cut it ten-thousandfold, and the meter would be reporting a current that it had itself almost stopped.

So the rule for any meter is that it should look like nothing to the circuit. What "nothing" means depends on how it's connected: in parallel it means an open circuit, and in series it means a wire.
:::

```problem
id: take-the-meter-out
level: 3
params:
  Rn: {choice: [15, 22, 33, 47]}
  err: {range: [-8, 8], step: 0.5}
  RA: {choice: [1, 1.5, 2]}
  V: {range: [1.45, 1.58], step: 0.01}
derived:
  I: round(1000 * V / (Rn * (1 + err / 100) + RA), 1)
  tot: 1000 * V / I
  R: tot - RA
  pct: 100 * (R - Rn) / Rn
  naive: 100 * (tot - Rn) / Rn
  RAmax: R / 99
require: [abs(err) > 0.9, abs(abs(err) - 5) > 0.4]
prompt: |
  You're checking a low-value resistor on the bench. A single alkaline cell drives a current through it. One meter, on its mA range, sits in the loop and reads the current, and a second meter reads the voltage across the cell's terminals at the same time.
steps:
  - ask: |
      The cell is at $V$ while the first meter, whose shunt is $R_A$, reads a current $I$. What's the resistance of the resistor?
    lhs: R
    answer: V / I - RA
    vars: {V: [1.4, 1.6], I: [0.02, 0.1], RA: [0.5, 2]}
    symbols: {RA: R_A}
    catch:
      - {answer: V / I, say: "That's everything the cell is driving. What else is in the loop?"}
      - {answer: V / I + RA, say: "Which is bigger, the resistor by itself or the whole loop?"}
    hints:
      - The cell drives the resistor and the shunt, one after the other, with the same current.
    solution: |
      The same current goes through the shunt and the resistor, one after the other, so between them they take the whole of $V$: $V = IR_A + IR$. Take away the shunt's share and divide by $I$:

      $$R = \frac{V}{I} - R_A$$
  - ask: |
      The resistor is marked ${{Rn}}\,\Omega$, 5%. The cell reads ${{V}}\,\text{V}$, the current reads ${{I:.1f}}\,\text{mA}$, and the manual gives the shunt as ${{RA}}\,\Omega$. By what percentage does the resistor differ from its marking? (Negative if it's low.) Is it within tolerance?
    answer: pct
    unit: "%"
    abs: 0.5
    solution: |
      The whole loop is ${{V}}/{{I:.1f}}\times10^{3} \approx {{tot}}\,\Omega$, and ${{RA}}\,\Omega$ of that is the meter, so the resistor is ${{R}}\,\Omega$. Against its marking that's

      $$\frac{ {{R}} - {{Rn}} }{ {{Rn}} } \approx {{pct:.1f}}\,\%$$

      Within 5% either way, the part is good. If you'd forgotten the meter you'd have got ${{naive:.1f}}\,\%$, and an error of that size can make you throw a good part away, or keep a bad one.
  - ask: |
      Next you want to know the current this resistor draws from the cell in normal use, with no meter in the way, and you'd like to read it straight off the display, within 1% of the true value. What's the largest shunt the meter may have?
    answer: RAmax
    unit: Ω
    tolerance: 0.03
    hints:
      - What fraction of the current does a shunt take away?
    solution: |
      The meter takes away a fraction $R_A/(R + R_A)$ of the current, and we want that to be at most 0.01. So $R_A = 0.01\,(R + R_A)$, or $0.99\,R_A = 0.01\,R$:

      $$R_A = \frac{R}{99} = \frac{ {{R}} }{99} \approx {{RAmax:3}}\,\Omega$$

      The milliamp range can't do that. The 10 A range can, because its shunt is around a hundredth of an ohm, but it shows fewer digits. That's the choice you have with small resistances: a meter that disturbs the circuit, or one that hardly sees it.
```

```problem
id: zero-milliamps
type: self
level: 2
prompt: |
  Your LED circuit works. You open it at the red jumper, put the meter into the gap on its mA range, and the LED goes out. The display says 0.00 mA. You take the meter away, join the circuit up again, and the LED lights. Then you remember that somebody borrowed the meter this morning "just to check a battery".

  Say what has happened to the meter, and how. Describe how you'd prove it with nothing but the meter and its own leads, and what you'd read if you were right and if you were wrong. And say how you can still get the LED's current today, before you've mended anything.
rubric:
  - The fuse on the mA jack is blown, so the meter is a gap in the loop where it should be nearly a wire
  - It was put across a battery with the red lead still in the mA jack, so the current was limited by almost nothing and went far over what the fuse can carry
  - "Test: resistance or continuity range, a lead from the V/Ω jack touched to the mA jack. A good fuse gives a low reading (a few ohms on most meters), a blown one reads open"
  - For the current today, measure the voltage across the series resistor and divide by its resistance
solution: |
  The mA range is supposed to be almost a piece of wire, and here it's behaving like a cut one. The fuse behind the mA jack has blown. Whoever borrowed the meter left the red lead in the mA jack (or found it there) and touched the probes to the battery. That put a shunt of about an ohm straight across a voltage source, and an amp or more went through a fuse meant for a few hundred milliamps.

  To prove it, disconnect the meter from everything, put the red lead in the V/Ω jack, turn to the resistance range, and touch the red probe to the contact inside the mA jack. The meter then sends its small test current through its own fuse and shunt. If the fuse is good it reads a few ohms on most meters, and more on some, so look in the manual. If it's blown the display shows an open circuit. (That works on most hand-held meters. A few hide the contacts, and then you open the case, with the leads out, and test the fuse by itself.) Replace it with the same type and rating, because a fuse also has to be able to break the current it's meant to stop.

  Meanwhile, the voltage range doesn't go through that fuse. Measure the voltage across the 220 Ω resistor and divide. If it reads 3.0 V the current is $3.0/220 = 13.6\,\text{mA}$, and the same current goes through the LED. I'd often measure it that way with a healthy meter, since you don't have to open the circuit.
```

## Lighting an LED

An LED is a diode that gives off light, and what makes it easy to destroy is the way its current depends on its voltage. A resistor's current goes up in proportion to the voltage across it. An LED's goes up steeply, almost exponentially. Below a threshold called the **forward voltage** $V_f$ hardly any current flows, and above it a fraction of a volt more makes the current shoot up. The threshold is about 1.8–2.2 V for a red LED and closer to 3 V for blue and white ones, and the part's datasheet gives the value. ([The diodes lesson](lesson:diodes) explains where this behavior comes from. Here we only need the shape of it.)

Now think about what happens if you connect an LED straight across 5 V. That's two or three volts beyond the threshold, on a curve where a fraction of a volt is already a lot. Nothing limits the current except the LED's own small internal resistance and the supply's, so the LED is very bright for a moment and then it's dead.

What we need is something in the circuit that sets the current, and a resistor in series will do it. It's called a [[current-limiting-resistor]]. To size it, follow one coulomb of charge around the loop, from the + rail through the resistor and the LED to the − rail. The supply gives each coulomb $V_s$ joules, and all of it has to be given up along the way. (That each coulomb gives up exactly what it was given is one of the two laws the next lesson opens with.) The LED takes $V_f$ of it, and takes very nearly the same $V_f$ whatever the current is, because of that steep curve. The resistor has to take whatever is left.

:::think
Write that down as a balance of joules per coulomb, using [[ohms-law|Ohm's law]], $V = IR$, for the resistor's share. Then find the resistance that lets through the current we want in the LED, $I_{\text{LED}}$.

```formula
lhs: R
answer: (Vs - Vf) / I
vars: [Vs, Vf, I]
symbols: {Vs: V_s, Vf: V_f, I: 'I_{\text{LED}}'}
catch:
  - answer: Vs / I
    say: That's a resistor alone across the supply. The LED keeps some of the joules for itself.
  - answer: Vf / I
    say: V_f is the LED's share. How much does the resistor get?
```

---

With a current $I$ in the loop the resistor takes $IR$ and the LED takes $V_f$, and between them they use up the supply:

$$V_s = V_f + IR$$

Subtract $V_f$ from both sides, which leaves $V_s - V_f = IR$, and divide by the current, which is to be $I_{\text{LED}}$:

$$R = \frac{V_s - V_f}{I_{\text{LED}}}$$
:::

So this is the resistor to fit:

:::key[LED resistor]
$$R = \frac{V_s - V_f}{I_{\text{LED}}}$$
:::

Try it on our parts. The supply is 5 V and a red LED sits at about 2 V, so the resistor has 3 V across it. For the current, 10–15 mA is bright enough for an indicator (a 5 mm LED is typically rated around 20 mA continuous). Take 13.6 mA, which I've picked so that the answer lands on a resistor you can buy: $R = 3\,\text{V}/13.6\,\text{mA} \approx 220\,\Omega$.

Look at the top of that fraction, because it says something you might not have guessed. The resistor doesn't control the current through the whole supply voltage. It controls it through the *excess* $V_s - V_f$, the part of the supply the LED leaves over. With a few volts of excess, not knowing $V_f$ to a tenth of a volt hardly matters. But take a blue LED on a 3.3 V supply. Now the excess is only a few tenths of a volt, a tenth of a volt of uncertainty in $V_f$ changes the current by a large fraction, and the current is poorly controlled.

```problem
id: led-resistor-size
level: 1
params:
  Vs: {choice: [3.3, 5, 9, 12]}
  ImA: {choice: [5, 8, 10, 12, 15]}
cases:
  - {colour: red, Vf: 2.0}
  - {colour: blue, Vf: 3.0}
derived:
  R: (Vs - Vf) / (ImA / 1000)
require: Vs - Vf > 0.8
prompts:
  - |
    You want ${{ImA}}\,\text{mA}$ through a {{colour}} LED with a forward voltage of ${{Vf:2}}\,\text{V}$, powered from ${{Vs}}\,\text{V}$. What series resistance do you need, in ohms?
  - |
    A {{colour}} indicator LED ($V_f \approx {{Vf:2}}\,\text{V}$) is to run at ${{ImA}}\,\text{mA}$ from a ${{Vs}}\,\text{V}$ rail. What should its current-limiting resistor be, in ohms?
answer: R
unit: Ω
hint: The voltage across the resistor is the supply voltage minus the LED's forward voltage.
solution: |
  The resistor takes the voltage the LED doesn't, and Ohm's law on the resistor alone then gives its value. Remember to put the current in amps:

  $$R = \frac{V_s - V_f}{I} = \frac{ {{Vs}} - {{Vf:2}} }{ {{ImA}} \times 10^{-3} } = {{R:3}}\,\Omega$$

  You won't usually find exactly that value in the drawer. Pick the next standard value up, so that the current comes out a little below the target and not above it.
```

```problem
id: finish-the-indicator
level: 1
cases:
  - {col: red, Vf: 2}
  - {col: green, Vf: 2.2}
  - {col: blue, Vf: 3}
params:
  Vs: {choice: [5, 9, 12]}
  Im: {choice: [6, 8, 10, 12, 15, 18]}
derived:
  VR: Vs - Vf
  Rmin: 1000 * VR / Im
  fit: if(Rmin <= 150, 150, if(Rmin <= 220, 220, if(Rmin <= 330, 330, if(Rmin <= 470, 470, if(Rmin <= 680, 680, if(Rmin <= 1000, 1000, if(Rmin <= 1500, 1500, 2200)))))))
  I: 1000 * VR / fit
require: [Rmin <= 2200, abs(Rmin / 150 - 1) > 0.02, abs(Rmin / 220 - 1) > 0.02, abs(Rmin / 330 - 1) > 0.02, abs(Rmin / 470 - 1) > 0.02, abs(Rmin / 680 - 1) > 0.02, abs(Rmin / 1000 - 1) > 0.02, abs(Rmin / 1500 - 1) > 0.02]
prompt: |
  This one is half done, and you finish it.

  A {{col}} indicator LED, with a forward voltage of about ${{Vf:.1f}}\,\text{V}$, is to run from a ${{Vs}}\,\text{V}$ supply. It should be as bright as it can be without the current going over ${{Im}}\,\text{mA}$.

  **First,** the LED takes its ${{Vf:.1f}}\,\text{V}$ and leaves the rest to the resistor: ${{Vs}} - {{Vf:.1f}} = {{VR}}\,\text{V}$.

  **Second,** the resistance that would give exactly the limit:

  $$R = \frac{ {{VR}}\,\text{V} }{ {{Im}}\,\text{mA} } \approx {{Rmin}}\,\Omega$$

  **Third,** the drawer has 150, 220, 330, 470, 680, 1,000, 1,500 and 2,200 Ω. Pick one, and say what current you expect the ammeter to show, in milliamps, before you switch on.
answer: I
unit: mA
hints:
  - If you can't have the exact value, does the current stay under the limit with the next one up or the next one down?
solution: |
  The drawer doesn't have ${{Rmin}}\,\Omega$. A smaller resistor would let more than ${{Im}}\,\text{mA}$ through, so take the next one up, ${{fit}}\,\Omega$. It has the same ${{VR}}\,\text{V}$ across it, because the LED still takes its ${{Vf:.1f}}\,\text{V}$, so

  $$I = \frac{ {{VR}}\,\text{V} }{ {{fit}}\,\Omega } \times 1{,}000 \approx {{I:3}}\,\text{mA}$$

  On the bench it'll be a little off that. The LED's forward voltage isn't exactly ${{Vf:.1f}}\,\text{V}$, and the resistor is only good to its tolerance.
```

```problem
id: beacon-till-morning
level: 3
params:
  Q: {range: [50, 150], step: 5}
  T: {range: [10, 15], step: 1}
  i0: {choice: [0.8, 1, 1.2]}
  duty: {choice: [0.25, 0.5]}
derived:
  dp: 100 * duty
  avg: Q / T
  led: avg - i0
  Ib: led / duty
  Ion: min(Ib, 20)
  R: 5400 / Ion
require: Ib > 3
prompt: |
  After landing, a rocket shows the search party where it is with a flashing red LED. The LED has a forward voltage of $2.0\,\text{V}$, it mustn't carry more than $20\,\text{mA}$, and it's lit for ${{dp}}\,\%$ of the time. The circuit that does the flashing draws ${{i0}}\,\text{mA}$ of its own, all the time.

  By then the $7.4\,\text{V}$ pack has only ${{Q}}\,\text{mAh}$ left that you may use, and the beacon has to go on flashing for ${{T}}\,\text{h}$, until it's light enough to search. You want it to be seen from as far away as possible. What series resistor do you give the LED, in ohms? (Take the pack to be steady at 7.4 V, and give the calculated value, not the nearest one in the drawer.)
answer: R
unit: Ω
tolerance: 0.03
hints:
  - A milliamp-hour is a charge, as in [the last lesson](lesson:charge-voltage-current). What average current can the pack keep up until morning?
  - The LED is dark for part of the time, so while it's lit it may draw more than its average.
  - You now have two limits on the LED's current. Which one bites first?
solution: |
  Brighter means more current in the LED, and two things limit that: what the pack can keep up all night, and what the LED can stand.

  Take the pack first. ${{Q}}\,\text{mAh}$ spread over ${{T}}\,\text{h}$ is an average of ${{Q}}/{{T}} \approx {{avg:3}}\,\text{mA}$. The flashing circuit takes ${{i0}}\,\text{mA}$ of it, which leaves about ${{led:3}}\,\text{mA}$ for the LED on average. It's lit only ${{dp}}\,\%$ of the time, so while it's lit it can have

  $$\frac{ {{led:4}} }{ {{duty}} } \approx {{Ib:3}}\,\text{mA}$$

  The LED itself allows 20 mA. The smaller of the two decides, so the current is ${{Ion:3}}\,\text{mA}$. The resistor has $7.4 - 2.0 = 5.4\,\text{V}$ across it while the LED is lit:

  $$R = \frac{5.4\,\text{V} }{ {{Ion:4}}\,\text{mA} } \approx {{R:3}}\,\Omega$$

  From the drawer you'd take the next value up, which errs on the side of lasting until morning.
```

## Building the LED circuit

Now we build it and see whether the numbers come out. With the 220 Ω resistor we expect about 2 V across the LED, about 3 V across the resistor, and 13 or 14 mA through both.

::::step[Light the LED safely]{auto="led-current"}
Size the resistor, predict the current, then check it.

:::sim[Simulate it]
B1 is 5 V, R1 starts at 1 kΩ, and the red LED D1 glows dimly at about 3 mA. Drag **Resistor** down until the LED current is between 5 and 20 mA. At 220 Ω the simulator gives 14.0 mA, with 1.92 V across the LED and 3.08 V across R1, close to what we predicted. Click S1 to switch the circuit off and on.

Then find out what the resistor was protecting the LED from. Drag R1 down to its lowest values and watch for the warning when the current passes 30 mA, the most this LED is rated to survive. Last, switch D1 to blue and see its forward voltage jump to about 3 V.

::widget{name="circuit-lab" circuit="led-resistor"}
:::

:::bench[Build it]
Unplug the supply and take the 1 kΩ resistor out. Keep the rail jumpers from the voltage step. Build this layout (switch the breadboard map above to **LED circuit** to see it):

1. Red jumper from the top **+** rail to **a10**.
2. The 220 Ω resistor from **b10** to **b14** (either way around).
3. The LED's **anode** (the longer leg) in **c14**, its **cathode** (shorter leg, flat side of the rim) in **c16**.
4. Black jumper from **a16** to the top **−** rail.

Follow the path once before you plug in: + rail, column 10, through the resistor to column 14, through the LED to column 16, and back to the − rail. Plug in, and the LED lights.

Take the two voltages first, since they don't need the circuit opened. With the meter on DC volts, measure across the LED (red probe on its anode leg in column 14, black on its cathode leg in column 16), and then across the resistor (red on its leg in column 10, black on its leg in column 14). You should find 1.8–2.2 V across a red LED (the LED's datasheet gives its forward voltage) and the rest of the supply, about 3 V, across the resistor.

For the current the meter has to go into the path, and the easiest place to open it is at the red jumper. Unplug, pull the red jumper's end out of **a10**, and put the meter on mA in its place: the red probe on that jumper's free end (its other end is still in the **+** rail) and the black probe on a short jumper pushed into **a10**. Plug in and read the current, which should be roughly 13–14 mA. Then unplug, put the red jumper back in a10, and move the meter's red lead back to the V/Ω jack.

::measure{id="vled" label="Voltage across the LED" unit="V"}

::measure{id="vr" label="Voltage across the 220 Ω resistor" unit="V"}

::measure{id="iled" label="LED current" unit="mA"}
:::
::::

```problem
id: led-current-predict
level: 2
params:
  Vs: {range: [4.7, 5.1], step: 0.05}
  Vf: {range: [1.8, 2.1], step: 0.05}
  R: {choice: [150, 220, 330, 470]}
derived:
  VR: Vs - Vf
  I: 1000 * VR / R
  P: VR * I
prompt: |
  Predict the reading before you take it. Your supply measures ${{Vs}}\,\text{V}$, the red LED will sit at about ${{Vf}}\,\text{V}$, and its series resistor is ${{R}}\,\Omega$. What current, in milliamps, will your ammeter show?
answer: I
unit: mA
hint: The resistor's voltage is $V_s - V_f$. Ohm's law on the resistor alone gives its current, and the same current flows through the LED.
solution: |
  The resistor gets what the LED leaves of the supply, ${{Vs}} - {{Vf}} = {{VR:3}}\,\text{V}$. Ohm's law on the resistor gives the current, and since the LED is in series with it, that's the LED's current too:

  $$I = \frac{V_s - V_f}{R} = \frac{ ({{Vs}} - {{Vf}})\,\text{V} }{ {{R}}\,\Omega } = {{I:3}}\,\text{mA}$$

  The resistor dissipates about ${{P:2}}\,\text{mW}$, well inside a ¼ W rating. On the bench, your measured current should agree with this to within the resistor's tolerance plus the uncertainty in $V_f$, which together come to a few percent.
```

:::think
Look at your three LED measurements. What should $V_{\text{LED}} + V_R$ add up to, and why? And why did dragging R1 in the simulator change the LED's *current* a lot but its *voltage* only a little?

---

The two should add up to the supply voltage, to within the meter's accuracy. Going from the + rail through the resistor and the LED back to the − rail, the voltage drops have to account for the whole supply, which is the $V_s = V_f + IR$ we used to size the resistor. It has a name, [Kirchhoff's voltage law](lesson:kirchhoff-dividers), and it's one of the two laws the next lesson opens with.

As for the second question, the LED's current depends roughly exponentially on its voltage, so a big change in current needs only a small change in voltage. In the simulator, going from 3 mA to 14 mA moved $V_{\text{LED}}$ only from 1.84 V to 1.92 V. And that's the same reason the LED needs a resistor at all. Without one, nothing in the circuit sets the current. With one, the resistor's straight-line $V = IR$ sets it.
:::

:::note[Spot the mistake]
Switch the breadboard map to **Spot the mistake** and tap the LED's legs. Both of them are in column 14, so the board joins them together. The LED is short-circuited, the black jumper in column 16 connects to nothing, and so the LED stays dark and no current flows. Putting both legs of a part into the same column is the most common breadboard mistake there is.
:::

```problem
id: led-troubleshoot
type: self
level: 2
prompt: |
  You build the LED circuit and plug it in, and the LED stays dark. Your meter reads 4.9 V between the rails. List three things you'd check, in order, and the reading that would confirm each.
rubric:
  - LED polarity. Reversed, the LED blocks; the voltage across it reads nearly the full supply and no current flows
  - Both legs of one part in the same column (shorted), or a part not bridging the right columns. The voltage across the LED reads 0 V
  - A broken path (a jumper in the wrong column, or a split rail), found by measuring each node's voltage from the − rail and seeing where it changes unexpectedly
solution: |
  Start with the quick checks and work toward the slow ones, measuring node voltages with the black probe on the − rail.

  1. Polarity. A reversed LED blocks, so the current is zero and the voltage across the LED reads almost the whole supply, about 4.9 V. Turn it around.
  2. Placement. If both LED legs are in one column the LED is shorted and there's 0 V across it. No current flows, so the resistor drops nothing and that column reads the full supply. Move one leg.
  3. Continuity of the path. Measure the voltage at each column along the path (the + rail, column 10, column 14, column 16). It should step down at the resistor and again at the LED. If two columns on either side of a part read the same, that part is carrying no current. A column that reads nothing sensible isn't connected at all (a jumper in the wrong column, or a split rail). Unplug and fix it.
```

```problem
id: dim-led
level: 3
cases:
  - {contact: 1, verdict: "So the resistor is the right one, and there's a bad contact in the path. I'd put the voltmeter across each joint in turn until I found the missing volts."}
  - {contact: 0, verdict: "So every contact is good, and somebody has fitted the wrong resistor. Look at its bands."}
params:
  Vs: {range: [4.8, 5.05], step: 0.05}
  VL: {range: [1.82, 1.88], step: 0.01}
  Rc: {range: [250, 800], step: 25}
  Rw: {choice: [680, 1000, 1500]}
derived:
  Rin: if(contact == 1, 220, Rw)
  Rx: if(contact == 1, Rc, 0)
  I: round(1000 * (Vs - VL) / (Rin + Rx), 2)
  VR: round((Vs - VL) * Rin / (Rin + Rx), 2)
  gap: max(0, round(Vs - VL - VR, 2))
  Rm: 1000 * VR / I
  ans: contact * 1000 * gap / I
prompt: |
  You've built the LED circuit with a 220 Ω resistor, as the drawing says, and you expect 13 or 14 mA. The LED does light, but it's dim. You take four readings.

  | | Reading |
  |:--|:--:|
  | Between the rails | ${{Vs:.2f}}\,\text{V}$ |
  | Across the LED's legs | ${{VL:.2f}}\,\text{V}$ |
  | Across the resistor's legs | ${{VR:.2f}}\,\text{V}$ |
  | Current | ${{I:.2f}}\,\text{mA}$ |

  A loose clip or a dirty jumper can act like a resistor that nobody drew. Is that the trouble here? Answer with the resistance of the bad contact, in ohms, or with 0 if the contacts are sound and the fault is something else. (The readings are good to a unit or so in the last figure.)
answer: ans
unit: Ω
abs: 15
hints:
  - Each coulomb gets so many joules from the supply. Can you account for all of them?
  - Check the resistor too. You know its voltage and its current.
solution: |
  Two different faults would make the LED dim, and the current alone can't tell them apart. So check where the volts go. The supply gives ${{Vs:.2f}}\,\text{V}$, and the two parts take

  $${{VL:.2f}} + {{VR:.2f}} \text{ V}, \quad\text{which leaves}\quad {{Vs:.2f}} - {{VL:.2f}} - {{VR:.2f}} = {{gap:.2f}}\,\text{V}$$

  Then check the resistor, from its own voltage and current:

  $$\frac{ {{VR:.2f}}\,\text{V} }{ {{I:.2f}}\,\text{mA} } \times 1{,}000 \approx {{Rm:3}}\,\Omega$$

  If volts are missing, they're across something you didn't measure, and the current there is the same ${{I:.2f}}\,\text{mA}$. If none are missing and the resistor isn't 220 Ω, it's the resistor. {{verdict}}

  The bad contact comes to ${{gap:.2f}}\,\text{V}/{{I:.2f}}\,\text{mA} \times 1{,}000 \approx {{ans:3}}\,\Omega$.
```

:::recap
- A breadboard joins the holes of each column in two groups, a–e and f–j, and the rails run the length of the board (some are split in the middle). Check with the continuity beeper.
- Resistance is measured on an unpowered part, voltage in parallel, and current in series by breaking the circuit.
- An ammeter is almost a wire. It must never be put across a source, and the red lead goes back to V/Ω after every current measurement.
- An LED needs a series resistor $R = (V_s - V_f)/I$: about 220 Ω for a red LED at 13–14 mA from 5 V.
- Predict every reading before you take it. A measurement you couldn't have predicted is a question you still have to answer.
:::
