---
id: digital-logic
title: From Transistors to Logic
summary: How two kinds of transistor switch make a logic gate, how gates make adders and memory, and what you have to check before you wire one real chip to another.
minutes: 38
prereqs:
  - transistors-mosfet
objectives:
  - Explain how a CMOS inverter and NAND gate work, and why CMOS draws almost no static power
  - Use truth tables and basic Boolean algebra
  - Convert between binary, hexadecimal and decimal, including two's complement
  - Explain what flip-flops, registers and clocks do
  - Apply logic levels, noise margins and pull-up resistors when connecting real chips
terms:
  - logic-gate
  - cmos
  - boolean-algebra
  - binary-number
  - flip-flop
  - logic-level
  - pull-up-resistor
  - clock-signal
notes: "Half-adder from gates. 3.3 V vs 5 V logic and level shifting; floating inputs and pull-ups
  (practical). Widget: logic-playground (half adder, NOR SR latch with gate-delay trace). circuit-lab presets:
  cmos-inverter, cmos-nand, pullup-button."
---

A hobby rocket's flight computer fires its ejection charge through a pyrotechnic channel, and you'd like that channel to fire only when three things are true at once: the arming switch is closed, the computer has commanded deployment, and the vehicle is *not* sitting on the pad. Written as a rule that's $\text{FIRE} = \text{ARM} \cdot \text{CMD} \cdot \overline{\text{PAD}}$, where the dot is read "and" and the bar is read "not". A rule like this is called a logic function. You can build it from a handful of transistors, or write it in software, or both, and on a vehicle that matters it's built at least twice.

I want to look at the transistor version. Everything a flight computer does, whether it's adding, comparing, remembering or keeping time, is made the same way: out of transistor switches arranged so that the output of one works the inputs of others. The [MOSFET lesson](lesson:transistors-mosfet) gave us the switch, so let's start with two of them and see what they can do.

## Two switches make an inverter

We have two kinds of switch, and they're opposites. An N-MOSFET conducts when its gate is *above* its source by more than the threshold voltage. A P-MOSFET conducts when its gate is *below* its source by more than the threshold. So let's stack them. Put a P-MOSFET between the 5 V supply and the output, with its source on the supply. Put an N-MOSFET between the output and ground, with its source on ground. Then join the two gates together and call that the input. This is a [[cmos]] inverter, and it's the simplest [[logic-gate]] there is.

:::think
The input is at 0 V. Which transistor is on, and where does the output sit? Now put the input at 5 V. And in either state, how much current flows from the supply to ground?

---

Take 0 V first. The N-MOSFET's $V_{GS}$ is 0, which is below its [[threshold-voltage]], so it's off. The P-MOSFET's source is on the 5 V supply and its gate is at 0 V, so its gate is 5 V below its source, and it's on. That connects the output to 5 V.

With 5 V at the input the two swap roles. Now the N-MOSFET's gate is 5 V above its source and it conducts, while the P-MOSFET's gate is at the same voltage as its source and it's off. The output is pulled down to ground. High in gives low out and low in gives high out, so it's called an inverter.

Now the current. The only route from supply to ground runs through both transistors in series, and in each state one of them is off. So **no current flows from supply to ground** in either state, and the output just holds its voltage.
:::

So a gate that's sitting still, with its input at a proper 0 or 1, costs almost nothing to keep powered, and that's why nearly every digital chip is CMOS. What happens between 0 and 1 is another matter.

::widget{name="circuit-lab" circuit="cmos-inverter"}

Drag **Input voltage Vin** slowly from 0 to 5 V and keep an eye on the supply current. In the simulation it's zero all the way up to 1.5 V, which is the N-MOSFET's threshold. Then it rises to a peak of 1.0 mA at 2.5 V, where both transistors are partly on, and it's zero again above 3.5 V, where the P-MOSFET has shut off.

Near 2.5 V you may see something odd, and I should say that it's partly the model: the Vout readout stops near 4 V if you came up to 2.5 V from below, and near 1 V if you came down to it from above. With the input in the middle, both transistors are in saturation, the region where a MOSFET's current has leveled off, and each carries the same current whatever the output voltage happens to be. So the idealized model has nothing that pins the output down, and the capacitor C1 holds it wherever it was. In a real inverter this is the steep middle of the curve of output against input, where one or two tenths of a volt at the input swing the output across most of the supply.

A real gate doesn't linger there. It passes through that region in a nanosecond or so each time it switches, so whatever energy it uses, it uses in those brief moments and in charging the input capacitance of the next gate, which is what C1 stands for here.

## What a transition costs

How much does it cost to switch the output once? The two-switch picture is enough to work it out. Start with the output low and let it rise. The P-MOSFET closes and connects the capacitance $C$ on the output node (C1 in the simulation) to the supply. The node charges up to the supply voltage $V$, which takes a charge $Q = CV$ ([the capacitor lesson](lesson:capacitors-rc) has this). Every bit of that charge left the supply at the full voltage $V$, so the supply gave up an energy

$$E_\text{supply} = QV = CV^2$$

But a capacitor charged to $V$ stores only $\tfrac12 CV^2$. You can see why if you follow the charge in: the first of it arrives when the capacitor is at 0 V, the last when it's nearly at $V$, so on average it's delivered against $V/2$, and the stored energy is $Q \cdot V/2 = \tfrac12 CV^2$. The other half became heat in the P-MOSFET's channel while the charge flowed through it. What I wouldn't have guessed is that the split is exactly half whatever the channel's resistance is. Nothing in the bookkeeping mentioned the resistance, and a larger one only makes the charging slower.

Now let the output fall. The P-MOSFET opens, the N-MOSFET closes, and the stored $\tfrac12 CV^2$ drains to ground through the N-MOSFET's channel, where it turns into heat as well. The supply isn't connected during this half and gives nothing. The figure shows the two halves of the cycle.

::figure[A CMOS inverter drawn as two switches. With the input low, the P-MOSFET connects the output to the supply and charges the next gate's input capacitance. With the input high, the N-MOSFET discharges it to ground. In neither state is there a path from supply to ground.]{src="figures/digital-logic-inverter.svg" alt="Two copies of a CMOS inverter, each drawn as a P-MOSFET switch above an N-MOSFET switch, both controlled by the input, with the output between them driving a capacitance C to ground. Input low: the upper switch is closed and the lower open, the output is at 5 V, and current flows from the supply through the P-MOSFET into C, which stores half of the energy CV squared drawn from the supply while the other half heats the P-MOSFET. Input high: the upper switch is open and the lower closed, the output is at 0 V, and C discharges through the N-MOSFET, whose channel turns the stored half into heat."}

Add the two halves up. Each full cycle, up and down again, draws $CV^2$ from the supply, and all of it ends as heat. If the node goes through $f$ of those cycles every second, the power is

$$P = C V^2 f$$

Check the units: farads times volts squared is joules, and joules per second is watts. And try a number. A 10 pF node at 3.3 V toggling at 10 MHz costs $10\times10^{-12} \times 3.3^2 \times 10\times10^{6}$ watts, which is 1.1 mW.

The formula also tells you where to look for savings. The voltage comes in squared, so chips save power by lowering the supply voltage, and $f$ is the rate at which a node actually toggles, so they also stop the clocks to the parts that are idle.

```problem
id: cmos-dynamic-power
level: 2
params:
  cp: {choice: [5, 10, 15, 20, 30, 50]}
  v: {choice: [1.8, 3.3, 5]}
  f: {choice: [1, 2, 8, 10, 25, 50]}
derived:
  p: cp * 1e-12 * v^2 * f * 1e6 * 1000
prompts:
  - |
    A microcontroller pin drives a square-wave clock at ${{f}}\,\text{MHz}$ into a trace and an input whose capacitance adds up to ${{cp}}\,\text{pF}$. The logic supply is ${{v}}\,\text{V}$. How much power (mW) does charging and discharging that capacitance draw from the supply?
  - |
    A ${{cp}}\,\text{pF}$ node is driven up to ${{v}}\,\text{V}$ and back down to 0 once per cycle, at ${{f}}\,\text{MHz}$. How many milliwatts does that cost?
answer: p
unit: mW
hint: Each full cycle, up and back down, draws $CV^2$ from the supply.
solution: |
  Each cycle takes $CV^2$ from the supply and there are $f$ cycles a second, so with $C$ in farads and $f$ in hertz

  $$P = C V^2 f = {{cp}}\times10^{-12} \times {{v}}^2 \times {{f}}\times10^{6} = {{p:3}}\times10^{-3}\,\text{W} = {{p:3}}\,\text{mW}$$

  Because of the $V^2$, the same node at 1.8 V costs a little under a third of what it costs at 3.3 V.
```

## Four switches make a NAND

An inverter has one input. To make a gate with two, use two transistors of each kind. Put two N-MOSFETs **in series** between the output and ground, one worked by input A and one by input B. Put two P-MOSFETs **in parallel** between the supply and the output, again one for each input.

When is the output low? The path to ground runs through both N-MOSFETs, so it's complete only if both are on, which means A and B both high. If either input is low, that input's P-MOSFET is on and pulls the output high. So the output is low only when A *and* B are high, and high the rest of the time. That's "not and", NAND for short. The figure shows two of the four cases.

::figure[A CMOS NAND gate drawn as switches. With both inputs high, the two N-MOSFETs in series connect the output to ground and both P-MOSFETs are off. With one input low, its P-MOSFET connects the output to the supply and the series path to ground is broken.]{src="figures/digital-logic-nand.svg" alt="Two copies of a CMOS NAND gate drawn as switches: two P-MOSFETs in parallel between the supply and the output, and two N-MOSFETs in series between the output and ground. A = 1 and B = 1: both P switches open, both N switches closed, output 0. A = 1 and B = 0: the P switch for B is closed, connecting the output to the supply; the N switch for B is open, breaking the path to ground; output 1."}

There's a general pattern in this. Switches in series make AND, because all of them have to be closed, and switches in parallel make OR, because any one will do. And because each P-MOSFET conducts when its input is *low*, the two networks always disagree: whenever the path to ground is complete, the path to the supply is broken, and the other way around. So the NAND keeps the inverter's best property, that there's never a path straight through from supply to ground.

::widget{name="circuit-lab" circuit="cmos-nand"}

Toggle **Input A high** and **Input B high** through all four combinations. The output reads 5 V in three of them and 0 V only with both inputs high, and in every one of the four the supply current is zero. (A real gate leaks a little, picoamps to nanoamps.)

## Truth tables and Boolean algebra

What we just did with the NAND, trying every combination of inputs and noting the output, describes a gate completely. Written down, it's called a truth table. Each input can be 0 or 1, so with $n$ inputs there are $2^n$ rows. Here are NOT and the common two-input gates side by side (XOR is "exclusive or", one or the other but not both):

| A | B | NOT A | A AND B | A OR B | A NAND B | A XOR B |
|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| 0 | 0 | 1 | 0 | 0 | 1 | 0 |
| 0 | 1 | 1 | 0 | 1 | 1 | 1 |
| 1 | 0 | 0 | 0 | 1 | 1 | 1 |
| 1 | 1 | 0 | 1 | 1 | 0 | 0 |

Tables get long, so there's an algebra for the same thing. [[boolean-algebra]] writes AND as a product, $A \cdot B$, OR as a sum, $A + B$, and NOT as a bar, $\overline{A}$, which is how the firing rule at the top was written. Most of its identities look like ordinary algebra and you can guess them. Two that don't, and that you do have to learn, are De Morgan's laws:

$$\overline{A \cdot B} = \overline{A} + \overline{B}, \qquad \overline{A + B} = \overline{A} \cdot \overline{B}$$

You don't have to take either on trust, because a truth table settles any identity in at most $2^n$ rows. Take the first. The left side, $\overline{A \cdot B}$, is 0 in one row only, the one where $A$ and $B$ are both 1. The right side, $\overline{A} + \overline{B}$, is an OR, so it's 0 only when $\overline{A}$ and $\overline{B}$ are both 0, and that's the same row. So the two sides agree in every row.

The second law doesn't need a table of its own. Apply the first law to $\overline{A}$ and $\overline{B}$ in place of $A$ and $B$, and it says $\overline{\overline{A} \cdot \overline{B}} = A + B$, since two bars cancel. Put a bar over both sides and you have the second law. In words, "not both" means "at least one isn't", and "neither" means "not this and not that".

:::think
You could build a whole chip out of NAND gates and nothing else, because NAND is *universal*: any logic function can be made from it. Using only two-input NAND gates, make a NOT, then an AND, then an OR.

---

For NOT, tie the two inputs together so the gate sees $A$ twice: $\overline{A \cdot A} = \overline{A}$.

For AND, follow a NAND with that NOT (a second NAND with its inputs tied). The second bar undoes the first: $\overline{\overline{A \cdot B}} = A \cdot B$.

OR is the one that needs De Morgan. Invert each input first, then NAND the results. That gives $\overline{\overline{A} \cdot \overline{B}}$, which we just saw is $A + B$, at a cost of three gates.
:::

Gates can do arithmetic too. Add two one-bit numbers, and since $1 + 1 = 10_2$, two in binary, the result needs two bits. Look at each as a logic function of the inputs. The low bit, the sum, is 1 when exactly one input is 1, and that's the XOR column of the table. The high bit, the carry, is 1 only when both inputs are 1, and that's AND. So an XOR gate and an AND gate sharing the same two inputs add two bits, and the pair is called a **half adder**.

It's a "half" because it can't take a carry coming in from the column to its right. A slightly larger circuit, the full adder, accepts one, and 32 of them chained together form the adder at the center of a 32-bit processor.

::widget{name="logic-playground"}

Click **A** and **B** through all four combinations and check the sum and carry against $A + B$ in binary (the plus is ordinary addition here, not OR).

```problem
id: truth-table-count
level: 2
cases:
  - {fx: 'A·B + C', n: 5}
  - {fx: 'A ⊕ B ⊕ C', n: 4}
  - {fx: 'NOT(A·B) · C', n: 3}
  - {fx: 'A + NOT B', n: 6}
  - {fx: 'A·B + B·C + A·C', n: 4}
  - {fx: 'A · B · NOT C', n: 1}
prompt: |
  A logic function of three inputs $A$, $B$, $C$ is **F = {{fx}}** (· is AND, + is OR, ⊕ is XOR). Its truth table has 8 rows. In how many of them is $F = 1$?
answer: n
abs: 0.1
hints:
  - Write out all 8 combinations of $A$, $B$, $C$, from 000 to 111, and work out $F$ for each one.
  - $\oplus$ is XOR. A chain of XORs is 1 when an odd number of its inputs are 1.
solution: |
  Working out F = {{fx}} for each of the eight inputs 000, 001, …, 111 gives a 1 in **{{n}}** rows.

  Counting rows is a quick check on a design. The arming rule $\text{ARM}\cdot\text{CMD}\cdot\overline{\text{PAD}}$ has exactly one firing row out of eight, and that's what you want from an interlock.
```

## Binary, hexadecimal and negative numbers

One wire carries one bit, and a group of $N$ wires carries an $N$-bit [[binary-number]], in which each place is worth a power of two where a decimal place is worth a power of ten. To read one, add up the places that hold a 1:

$$1011\,0110_2 = 128 + 32 + 16 + 4 + 2 = 182$$

An unsigned $N$-bit number runs from 0, all zeros, to $2^N - 1$, all ones. That's 255 for a byte of 8 bits and 65,535 for 16 bits.

Long strings of ones and zeros are hard to read, so engineers group them four bits at a time. Four bits have 16 values, and each gets one **hexadecimal** digit: 0 to 9, then A to F for ten to fifteen. In our number, 1011 is eleven, which is B, and 0110 is 6. So $1011\,0110_2 = \text{B6}_{16}$, and in code you'd write it `0xB6`. Datasheets give register contents and addresses this way (a register is a small store inside a chip that holds one number), so you'll be reading a lot of it.

What about negative numbers? There's no wire for a minus sign. They're stored in **two's complement**, which looks strange at first: in $N$ bits, $-x$ is stored as the pattern for $2^N - x$. In 8 bits, where $2^N$ is 256, that makes $-1$ the pattern for $255$, which is $\text{0xFF}$, and $-128$ the pattern for $128$, which is $\text{0x80}$. The patterns with the top bit set are the negative ones, so the top bit acts as a sign bit, and the range is $-2^{N-1}$ to $2^{N-1} - 1$.

Why store them that way? Because of something the adder already does. An $N$-bit adder has nowhere to put a carry out of its top bit, so that carry, which is worth $2^N$, is dropped, and the adder counts modulo $2^N$. Adding $2^N - x$ then has exactly the effect of subtracting $x$. Try 5 and $-1$ in 8 bits. The patterns are 5 and 255, they add to 260, the dropped carry takes away 256, and what's left is 4.

So the adder doesn't need to know whether its numbers are signed, and that's why the scheme is used everywhere.

:::example[Reading an accelerometer register]
An [[inertial-measurement-unit|IMU]]'s accelerometer is set to a range of ±16 g and returns a 16-bit two's-complement value. Its datasheet sensitivity at this range is 2,048 counts per g (other parts differ). The two bytes you read are `0xFC` and `0x18`. What acceleration is that axis reporting?

---

First put the two bytes together, high byte first, to get 0xFC18. The four hexadecimal places are worth 4,096, 256, 16 and 1, and F is 15 and C is 12, so read as an unsigned number it's $\text{0xFC18} = 15\cdot4{,}096 + 12\cdot256 + 1\cdot16 + 8 = 64{,}536$.

Now the sign. The top bit is set, as it is for anything from 0x8000 up, so the value is negative, and we get it by taking away $2^{16}$: $64{,}536 - 65{,}536 = -1{,}000$.

Last, scale it. At 2,048 counts per g, that's $-1{,}000 / 2{,}048 = -0.488\,\text{g}$.

If we'd forgotten the sign step we'd have gotten $64{,}536/2{,}048$, which is +31.5 g, and that can't be right on a ±16 g range. It's a handy check to have in mind when you write the driver in the [IMU lab](lesson:lab-imu).
:::

```problem
id: binary-to-decimal
level: 1
quick: true
params:
  n: {int: [17, 254]}
derived:
  b7: mod(floor(n / 128), 2)
  b6: mod(floor(n / 64), 2)
  b5: mod(floor(n / 32), 2)
  b4: mod(floor(n / 16), 2)
  b3: mod(floor(n / 8), 2)
  b2: mod(floor(n / 4), 2)
  b1: mod(floor(n / 2), 2)
  b0: mod(n, 2)
prompts:
  - |
    What is the unsigned 8-bit binary number **{{b7}}{{b6}}{{b5}}{{b4}} {{b3}}{{b2}}{{b1}}{{b0}}** in decimal?
  - |
    A register reads **{{b7}}{{b6}}{{b5}}{{b4}} {{b3}}{{b2}}{{b1}}{{b0}}** (binary, unsigned). What is that value in decimal?
answer: n
abs: 0.1
hint: From the left, the bits are worth 128, 64, 32, 16, 8, 4, 2 and 1. Add up the ones that are set.
solution: |
  Multiply each bit by what its place is worth and add them up.

  $${{b7}}\cdot128 + {{b6}}\cdot64 + {{b5}}\cdot32 + {{b4}}\cdot16 + {{b3}}\cdot8 + {{b2}}\cdot4 + {{b1}}\cdot2 + {{b0}}\cdot1 = {{n}}$$
```

```problem
id: twos-complement-accel
level: 2
cases:
  - {hex: FC18, raw: 64536}
  - {hex: F830, raw: 63536}
  - {hex: 07D0, raw: 2000}
  - {hex: FF00, raw: 65280}
  - {hex: E000, raw: 57344}
  - {hex: F060, raw: 61536}
  - {hex: '0C00', raw: 3072}
params:
  sens: {choice: [2048, 4096, 8192]}
derived:
  signed: if(raw >= 32768, raw - 65536, raw)
  acc: signed / sens
prompt: |
  An accelerometer axis returns the 16-bit two's-complement value **0x{{hex}}**. The datasheet sensitivity at the selected range is ${{sens}}$ counts per g. What acceleration is it reporting, in g (with its sign)?
answer: acc
unit: g
tolerance: 0.01
hints:
  - Convert the hexadecimal to an unsigned number first. It's ${{raw}}$.
  - If that's 32,768 (0x8000) or more, subtract 65,536 to get the signed value.
solution: |
  Read as an unsigned number, 0x{{hex}} is ${{raw}}$. Values from 32,768 up are negative in two's complement, and you get them by subtracting 65,536, while values below that stand as they are. So the signed value here is ${{signed}}$. Divide by the sensitivity to turn counts into g:

  $$a = \frac{ {{signed}} }{ {{sens}} } = {{acc:4}}\,\text{g}$$
```

## Memory and the clock

Nothing we've built so far has a past. A network of gates computes a function of its inputs as they are *now*, and when the inputs change the old answer is gone. So where could memory come from, if all we have is gates?

The one thing we haven't tried is feeding an output back around to an input. Take two NOR gates (a NOR's output is 1 only when both its inputs are 0) and let each one's output drive one input of the other. That leaves one spare input on each gate. Call them S, for set, and R, for reset, and call the output of R's gate Q. This is an **SR latch**.

Pulse S to 1 for a moment and Q goes to 1, and it stays at 1 after S has gone back to 0. Pulse R and Q goes to 0, and stays there. With both inputs at 0 the loop just holds whichever state it was last put in, each gate's output keeping the other gate where it is. That's one bit of memory.

::widget{name="logic-playground" mode="latch"}

Pulse **S** and **R** and watch Q hold its value. The trace shows the outputs after each gate delay, and you can see a change ripple around the loop in one or two delays and then stop.

Now set both S and R to 1, which you're not supposed to do. Both outputs are forced to 0, which isn't a valid pair of "Q and not-Q". Then press **Release S and R together**. In this model, where every gate has exactly the same delay, the loop oscillates indefinitely. A real latch has gates that aren't perfectly matched, so it eventually falls one way or the other, and you can't predict which. That's why S = R = 1 is the forbidden input.

A bare latch responds the moment its inputs change, and in a big circuit that's awkward, because different signals arrive at different times. So real systems use the edge-triggered **D** [[flip-flop]]. It has a data input D and a second input for a [[clock-signal]], a steady square wave. On the rising edge of the clock it copies D to Q, and the rest of the time it ignores D completely. A row of 8, 16 or 32 flip-flops sharing one clock is called a *register*, and it holds a whole binary number.

The clock is what makes a chip move in step. Between one edge and the next, the gates between the registers work on the registers' outputs and settle to an answer. At the edge, every register takes its settled result at once, and the next round begins. That also sets the speed limit: the clock period has to be longer than the delay of the slowest path through the logic, plus a short *setup time* just before the edge during which D mustn't change.

:::think
A 16-bit counter is a register whose input is its own output plus one, clocked at 16 MHz. How long does it take to count all the way around, from 0 up to 65,535 and back to 0?

---

It goes through $2^{16} = 65{,}536$ states, and each takes one clock period, which is $1/(16\,\text{MHz}) = 62.5\,\text{ns}$. So it wraps every $65{,}536 \times 62.5\,\text{ns} = 4.1\,\text{ms}$.

This is a microcontroller's hardware timer, and the [next lesson](lesson:microcontrollers) uses it to keep a control loop on time.
:::

## Logic levels: 3.3 V against 5 V

We've been saying 0 and 1, but a digital input doesn't see a 0 or a 1. It sees a voltage, and it has to decide. The datasheet says how, by giving four [[logic-level]] thresholds, two for inputs and two for outputs.

| Threshold | What it promises |
|---|---|
| $V_{IH}$ | an input at or above this reads high |
| $V_{IL}$ | an input at or below this reads low |
| $V_{OH}$ | an output driving high is at least this |
| $V_{OL}$ | an output driving low is at most this |

Between $V_{IL}$ and $V_{IH}$ an input may read either way. A CMOS input in that range may also sit with both of its transistors partly on and draw current, like our inverter at 2.5 V.

For a link to work, the driver's worst high has to be above what the receiver needs, and its worst low below. The gaps are the **noise margins**:

$$NM_H = V_{OH} - V_{IH}, \qquad NM_L = V_{IL} - V_{OL}$$

They say how much noise the wire can pick up before a 1 gets read as a 0, or a 0 as a 1.

Now connect a 3.3 V chip's output to a 5 V CMOS input whose $V_{IH}$ is $0.7 \times 5 = 3.5\,\text{V}$. The output can't get above 3.3 V, so the high margin is *negative*. The trouble is that a link like this may well work on the bench and then fail when it's warm.

The other direction is worse. Drive 5 V into a 3.3 V pin that isn't marked "5 V tolerant" and you force current through the diode inside the chip that joins the pin to its 3.3 V supply, which can destroy it. So between the two families you put a level shifter. For a slow signal going from 5 V down to 3.3 V, a resistor divider will do. For fast signals, or ones that go up or both ways, use a dedicated chip or a MOSFET circuit.

:::rule[Check before you connect two boards]
Look up $V_{OH}$ of the driver and $V_{IH}$ of the receiver, and whether the receiver tolerates the driver's supply voltage. Many 5 V microcontroller inputs do accept 3.3 V signals (some specify $V_{IH} = 0.6\,V_{CC} = 3.0\,\text{V}$), and many 3.3 V parts don't accept 5 V. The datasheet of the actual part decides, so don't assume.
:::

```problem
id: noise-margin
level: 2
params:
  voh: {range: [2.4, 3.2], step: 0.1}
  vih: {choice: [2.0, 2.31, 3.0, 3.5]}
derived:
  nm: voh - vih
prompt: |
  A 3.3 V sensor's output is guaranteed to be at least $V_{OH} = {{voh}}\,\text{V}$ when high. It drives an input whose datasheet gives $V_{IH} = {{vih}}\,\text{V}$. What is the high-level noise margin, in volts (negative if the link is out of specification)?
answer: nm
unit: V
abs: 0.02
solution: |
  The margin is the gap between the lowest high the driver sends and the lowest high the receiver accepts.

  $$NM_H = V_{OH} - V_{IH} = {{voh}} - {{vih}} = {{nm:2}}\,\text{V}$$

  If it's positive, that's how much noise the line can pick up before a 1 might be misread. If it's zero, there's no room for noise at all. If it's negative, the receiver isn't guaranteed to see a 1, and you need a level shifter.
```

## Floating inputs and pull-ups

An input connected to nothing is said to *float*. It happens with a switch that's open, a sensor that hasn't been powered yet, or a microcontroller pin during reset.

What does a floating input read? A CMOS input draws almost no current, which is usually a virtue. Here it means nothing holds the pin anywhere, so it picks up whatever is nearby and may read anything, or sit at mid-supply and draw current the way the inverter did.

The cure is a resistor. A [[pull-up-resistor]] from the input to the supply, or a pull-down to ground, gives the input a definite level whenever nothing else is driving it.

::widget{name="circuit-lab" circuit="pullup-button"}

Click **Press the button**. The pin drops from 3.27 V to practically 0 V, and R1 carries 0.33 mA, which is what a 10 kΩ pull-up costs for as long as the button is held down.

So why not use a much larger resistor and save the current? Let go of the button, raise **Pull-up R1** and see. RLEAK is a 1 MΩ resistor that stands in for the pin's leakage and noise, and as R1 grows it starts to compete.

| Pull-up R1 | Pin voltage, button open |
|---|---|
| 10 kΩ | 3.27 V |
| 100 kΩ | 3.0 V |
| 1 MΩ | 1.65 V |

At 1 MΩ the pin idles squarely between the thresholds, and we're back to a floating input. So a pull-up has to be stiff enough to overcome leakage and noise and weak enough not to waste current. Values from 4.7 to 47 kΩ suit most buttons.

:::warning[Pyro and valve drivers]
A floating MOSFET gate is the same problem with a worse outcome. During reset the microcontroller pin floats, and the valve or pyrotechnic channel it controls can turn on. Every such gate gets a pull-down, so that the safe state is the one you get by default.
:::

```problem
id: pullup-max
level: 3
params:
  vdd: {choice: [3.3, 5]}
  frac: {choice: [0.6, 0.7]}
  ileak: {choice: [0.5, 1, 2, 5]}
  margin: {choice: [0.2, 0.3, 0.5]}
derived:
  vih: frac * vdd
  drop: vdd - vih - margin
  rmax: drop / ileak * 1000
require: drop > 0.2
prompt: |
  A button pulls a ${{vdd}}\,\text{V}$ microcontroller's input to ground when pressed, and a pull-up resistor holds it high the rest of the time. The input's $V_{IH}$ is ${{frac}}\,V_{DD}$, where $V_{DD}$ is the supply voltage, and its leakage current can be as much as ${{ileak}}\,\mu\text{A}$ (into the pin, and through the chip to ground). The idle level must stay at least ${{margin}}\,\text{V}$ above $V_{IH}$. What is the largest pull-up you can use, in kΩ?
answer: rmax
unit: kΩ
hints:
  - The leakage current has to come through the pull-up, and it drops $I_\text{leak} R$ across it.
  - So the pin sits at $V_{DD} - I_\text{leak} R$, and that has to be at least $V_{IH}$ plus the margin.
solution: |
  With the button open, the leakage through the pull-up holds the pin below the supply by $I_\text{leak} R$, so first find how far the pin is allowed to fall. $V_{IH} = {{frac}} \times {{vdd}} = {{vih:3}}\,\text{V}$, and the pin has to stay the margin above that, so it may fall at most

  $$V_{DD} - V_{IH} - \text{margin} = {{vdd}} - {{vih:3}} - {{margin}} = {{drop:3}}\,\text{V}$$

  below the supply. The largest resistor is the one that drops exactly that much with ${{ileak}}\,\mu\text{A}$ through it:

  $$R_\text{max} = \frac{ {{drop:3}}\,\text{V} }{ {{ileak}}\,\mu\text{A} } = {{rmax:3}}\,\text{k}\Omega$$

  Real designs stay well below this, because noise pickup and slow edges also get worse as $R$ grows.
```

```problem
id: why-cmos-cool
type: self
level: 1
prompts:
  - |
    In two or three sentences, explain why a CMOS gate with its inputs at valid logic levels draws almost no current from the supply, what it does spend power on, and why a floating input can make it draw current.
  - |
    A friend says that a chip with a billion transistors must draw a billion times the current of one transistor. Using the CMOS inverter, explain in two or three sentences why idle CMOS logic draws almost nothing, what the power is actually spent on, and what a floating input does to this.
rubric:
  - In each CMOS gate a P-network and an N-network are in series between supply and ground, and at valid input levels one of them is off
  - There is therefore no static path; power goes into charging and discharging capacitance on transitions ($CV^2f$), plus brief shoot-through
  - A floating input can sit near mid-supply, turning both networks partly on and drawing continuous current (and reading as either level)
solution: |
  Every CMOS gate has a pull-up network of P-MOSFETs and a pull-down network of N-MOSFETs, in series between the supply and ground. With the inputs at valid 0 or 1 levels one of the two networks is always fully off, so apart from leakage no current flows. Power is spent only when an output switches. It goes into charging and discharging the capacitance the output drives, $CV^2$ per cycle, plus a brief shoot-through while both networks are partly on. A floating input can drift to mid-supply and hold both networks partly on, and then the gate draws current continuously and may read as either 0 or 1.
```

:::recap
- A CMOS inverter is a P-MOSFET above an N-MOSFET. At valid input levels one of them is always off, so idle logic draws only leakage, while switching costs $CV^2f$.
- NAND (series N-MOSFETs, parallel P-MOSFETs) is universal. A truth table has $2^n$ rows, and De Morgan's laws turn ANDs into ORs under a bar.
- XOR and AND together add two bits. $N$ bits hold $0$ to $2^N - 1$ unsigned, or $-2^{N-1}$ to $2^{N-1} - 1$ in two's complement. Hexadecimal groups the bits in fours.
- Feedback makes memory (the latch). A clocked D flip-flop updates on the clock edge, and registers move in step with the clock.
- Between logic families, check that $V_{OH} \ge V_{IH}$ with margin and that each part tolerates the other's voltage. Never leave an input or a MOSFET gate floating.
:::
