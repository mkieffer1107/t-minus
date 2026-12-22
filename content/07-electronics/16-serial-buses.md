---
id: serial-buses
title: "Serial Buses: UART, I²C, SPI and CAN"
summary: Four ways for chips to pass bytes to each other, what each one costs in wires and in time, and how to pick one.
minutes: 36
prereqs:
  - microcontrollers
objectives:
  - Describe a UART frame, work out bytes per second from the baud rate, and say how closely the two clocks have to agree
  - Explain I²C addressing, acknowledgment, open-drain lines and pull-ups, and size a pull-up from the bus capacitance
  - Explain SPI's clock and chip select, and compare its speed and wire count with I²C's
  - Explain differential signaling and why vehicle harnesses use CAN or RS-485
  - Pick a bus for a given sensor, data rate and distance
terms:
  - uart
  - i2c-bus
  - spi-bus
  - can-bus
  - baud-rate
  - differential-signaling
  - open-drain
  - chip-select
notes: "Widget serial-waveforms (UART / I²C / SPI for a typed byte, slot stepper, I²C edges as RC rise with a
  pull-up slider and 200 pF bus). Throughput problems: bytes/s at a baud rate; I²C pull-up sizing (rise time
  0.847 RC, 30→70 %). Which bus for an IMU at 1 kHz? for a 20 m harness? The MPU-6050 at 0x68 used in the
  I²C frame is the part in lab-imu."
---

A flight computer that steers by its [[inertial-measurement-unit|IMU]] wants a fresh reading every millisecond. One reading from a typical six-axis IMU is 14 bytes: three accelerations, a temperature and three rotation rates, at two bytes each. So that one chip has 14,000 bytes a second to hand over, and the barometer, the GPS, the radio and the SD card haven't said anything yet.

How do the bytes get across? Inside the [[microcontroller]] they move along parallel buses dozens of wires wide, a wire for every bit. Between chips we can't afford that. There are usually only two, three or four wires, so the bits have to go one after another down the same wire, which is what *serial* means. And once the bits are in single file, somebody has to settle how the receiver knows where a byte begins, when to look at each bit, and which chip is being spoken to. Those choices decide how fast the bits can go, how far, and how many chips can share the wires.

Four schemes cover nearly everything we'll meet: UART, I²C, SPI and CAN. We'll take them in that order, and I'd like you to keep the IMU's 14,000 bytes a second in mind as we go, because the first can't carry it at its everyday speeds, and the second only by giving up a large part of its time. The drawing shows how each one is wired, and it's worth coming back to as each is described.

::figure[The wiring of the four buses. A UART joins two chips; I²C and SPI share lines among the chips on one board, I²C by address and SPI by a select line per chip; CAN joins boxes across a vehicle on one twisted pair.]{src="figures/serial-buses-wiring.svg" alt="UART: two chips with crossed TX and RX wires. I²C: several addressed chips on two shared lines with pull-ups. SPI: shared clock and data lines plus one chip-select per chip. CAN: nodes on a twisted pair with 120-ohm terminators."}

## UART: two clocks that agree

The oldest and simplest is the [[uart]] (universal asynchronous receiver-transmitter). One wire carries data from the TX pin of one chip to the RX pin of the other, a second wire carries the reply the other way, and the grounds are joined. That's all. There's no clock wire, which is the "asynchronous" in the name, so nothing on the wire tells the receiver when one bit ends and the next begins. Each end times the bits with its own clock, and the two have to be set beforehand to the same [[baud-rate]], the number of bits per second.

That leaves the receiver one problem. It knows how long a bit lasts, but how does it know when a byte starts? The answer is in how a byte is framed. The line idles high. To send a byte, the transmitter first pulls the line low for one bit time, and that low bit carries no data: it's the *start bit*, and its falling edge is the signal the receiver has been waiting for. Then come the eight data bits, least significant first. Then the transmitter holds the line high for at least one more bit time, the *stop bit*, which puts the line back where a new start edge can be seen.

The receiver does its half like this. When it sees the falling edge, it starts its own clock. It waits one and a half bit times, which carries it past the start bit and into the middle of the first data bit, and reads the line there. Then it reads again every bit time after that, so each sample lands in the middle of a bit, as far as it can be from the edges where the line is changing. This common format is called 8N1: eight data bits, no [[parity-bit]], one stop bit. The drawing shows one such frame and the instants at which the receiver samples it.

::figure[One 8N1 frame. The receiver starts its own clock at the falling edge of the start bit and samples every later bit in its middle (dots in color); the last sample, in the stop bit, comes 9.5 bit times after that edge.]{src="figures/serial-buses-uart-frame.svg" alt="A UART frame: idle high, a low start bit, eight data bits D0 to D7, a high stop bit; sample points in the middle of each bit, the first 1.5 bit times and the last 9.5 bit times after the start edge."}

In the figure below you can type any byte, a letter or a number, and step through its frame one bit at a time to see what each bit is for.

::widget{name="serial-waveforms"}

Now count what a byte costs. It takes up ten bit times on the wire: the start bit, eight data bits and the stop bit. Only eight of those carry data, but all ten have to go by before the next byte can start. The baud rate is the number of bit times in a second, so

$$\text{bytes per second} = \frac{\text{baud rate}}{10}$$

At 9,600 baud that's 960 bytes/s, and at 115,200 baud, about the fastest setting in everyday use, it's 11,520. Neither is enough for the 14,000 bytes/s of the IMU we began with. A UART is for modest streams: the text sentences of a GPS receiver, a radio modem, a debug console.

:::warning[Which UART?]
A microcontroller's UART pins swing between 0 and its supply voltage, 3.3 V or 5 V. The "serial port" on old equipment is RS-232, which uses about ±5 to ±12 V with the polarity inverted, and wiring it straight to a microcontroller pin can destroy the pin. And remember that TX goes to RX. Two TX pins wired together is the most common UART fault there is.
:::

```problem
id: uart-bytes-per-second
level: 1
quick: true
params:
  baud: {choice: [9600, 19200, 38400, 57600, 115200, 230400, 460800]}
derived:
  bps: baud / 10
prompts:
  - |
    A UART runs at ${{baud}}$ baud in the usual 8N1 format. What's the most data it can carry, in bytes per second?
  - |
    At most how many bytes per second can an 8N1 serial link at ${{baud}}$ baud deliver?
answer: bps
unit: bytes/s
hint: Count the bits that go down the wire for each byte, with the start and stop bits included.
solution: |
  Each byte takes 1 start bit + 8 data bits + 1 stop bit = 10 bit times on the wire, and the baud rate is the number of bit times in a second. So

  $$\frac{ {{baud}} }{10} = {{bps}}\ \text{bytes/s}$$
```

```problem
id: gps-uart-load
level: 2
params:
  n: {int: [3, 6]}
  len: {range: [60, 80], step: 5}
  rate: {choice: [1, 5, 10]}
  baud: {choice: [9600, 38400, 115200]}
derived:
  chars: n * len * rate
  cap: baud / 10
  util: 100 * chars / cap
prompt: |
  At every update a GPS module sends ${{n}}$ text sentences of about ${{len}}$ characters each, over a ${{baud}}$-baud 8N1 UART. If it updates at ${{rate}}\,\text{Hz}$, what percentage of the link's capacity does this use? (An answer above 100% means the module can't keep up.)
answer: util
unit: "%"
hints:
  - One character is one byte.
  - The link carries at most baud/10 bytes per second.
solution: |
  First, what the module wants to send. A character is a byte, so it produces ${{n}} \times {{len}} \times {{rate}} = {{chars}}$ bytes every second. Then what the link can take: at 10 bit times per byte, at most ${{baud}}/10 = {{cap}}$ bytes per second. The load is the first as a fraction of the second,

  $$\frac{ {{chars}} }{ {{cap}} } \times 100\,\% = {{util:3}}\,\%$$

  Many GPS modules ship set to 9,600 baud, and turning up the update rate without turning up the baud rate is a common cause of garbled or stale fixes.
```

## How well the clocks have to agree

I said the two ends just agree on a baud rate, and you might wonder how good that agreement has to be, since no two clocks run at exactly the same rate. The receiver lines its clock up with the transmitter's only once per frame, at the start edge. After that it's on its own, and any difference in rate piles up. If the two clocks differ by a fraction $\epsilon$, a sample that was meant to come $n$ bit times after the edge comes $n\epsilon$ bit times early or late.

:::think
The last sample of the frame is the one in the stop bit, $9.5$ bit times after the start edge. How large can $\epsilon$ be before that sample lands in the wrong bit? Guess first: a part in a thousand, a percent, ten percent?

---

By then the sample point has drifted $9.5\,\epsilon$ bit times. It was aimed at the middle of its bit, half a bit from either boundary, so it stays in the right bit as long as $9.5\,\epsilon < 0.5$:

$$\epsilon < \frac{0.5}{9.5} \approx 5.3\,\%$$

About 5%, which is a lot more forgiving than I'd have guessed for a link with no clock wire. The earlier samples are safer still, because they've had less time to drift, so the stop bit is the one that sets the limit.
:::

Two things about that 5%. It's the *combined* mismatch of both ends, and it leaves nothing for edges that take time to rise or for the receiver's own sampling, which only looks at the line at discrete instants. So in practice each end should be within about 2%. And it's as generous as it is only because the frame is short: the start edge of every new byte sets the error back to zero, and the clocks never get more than ten bits to drift apart. A longer frame would be less tolerant.

This has real consequences. A 16 MHz Arduino can't divide its clock down to exactly 115,200 baud. The nearest it can get is 117,647 baud, about 2% fast. It works with a partner whose clock is good, and it fails now and then with one whose clock is off the other way.

```problem
id: uart-clock-tolerance
level: 2
params:
  nd: {choice: [7, 8, 9]}
derived:
  stop: nd + 1.5
  eps: 100 * 0.5 / stop
prompt: |
  A UART frame has a start bit, ${{nd}}$ data bits and a stop bit. The receiver samples each bit in its middle, timing everything from the start edge. What's the largest combined clock mismatch between transmitter and receiver, in percent, for which the last sample still lands inside the stop bit?
answer: eps
unit: "%"
hints:
  - Number the bits from the start bit (bit 0). At what time, in bit periods, is the stop bit sampled?
  - The sample can drift by at most half a bit.
solution: |
  We need to know when the stop bit is sampled. Count the start bit as bit 0. The ${{nd}}$ data bits are then bits 1 to ${{nd}}$, and the stop bit is bit number ${{nd}} + 1$. Its middle comes half a bit later, so it's sampled ${{nd}} + 1 + 0.5 = {{stop}}$ bit times after the start edge. A fractional clock error $\epsilon$ moves that instant by ${{stop}}\,\epsilon$ bit times, and the move has to stay under half a bit:

  $$\epsilon < \frac{0.5}{ {{stop}} } = {{eps:3}}\,\%$$

  Longer frames are less tolerant, because the two clocks have more time to drift apart before the next start edge lines them up again.
```

## I²C: many chips, two wires

A UART joins two chips, and a board with six sensors would need six of them. The [[i2c-bus|I²C bus]] (pronounced "I-squared-C") lets one controller talk to dozens of chips over the same two wires: a clock line, SCL, and a data line, SDA. Since everybody hears everything, each message has to begin by saying who it's for. Every chip has a 7-bit address, fixed by the manufacturer, usually with one or two pins that change it so that two of the same part can share a bus. The IMU in [the IMU lab](lesson:lab-imu) answers at 0x68, or at 0x69 if its AD0 pin is tied high.

Here's how the controller writes a byte to one chip. This time there is a clock wire, and the controller drives it, so nobody has to guess when to sample. While the clock is running, SDA only ever changes when SCL is low. That leaves a change of SDA while SCL is *high* free to mean something special, and I²C uses it to mark the two ends of a message. The controller opens with START, letting SDA fall while SCL is high, and every chip on the bus starts listening. It clocks out seven address bits and then an eighth bit that says whether it wants to read or write.

Now the controller does something a UART never does. It lets go of SDA and gives one more clock, a ninth, and during that clock the chip that recognized its own address pulls SDA low. That's the *acknowledge* (ACK), and it tells the controller that somebody is really there. If no chip has that address, nobody pulls the line down and the controller knows at once. Data bytes follow, most significant bit first, each with its own ninth clock and its own ACK, and at the end a STOP (SDA rising while SCL is high) frees the bus. A read goes the same way, except that after the address the chip drives the data bits and the controller does the acknowledging.

Here's the figure from the UART section again, switched to I²C and writing one byte to a chip at address 0x68: step through it and count the clocks each byte takes.

::widget{name="serial-waveforms" bus="i2c"}

So every byte on an I²C bus, whether it's an address or data, costs nine clocks.

:::think
Both lines are shared, and the ACK means that a chip sometimes has to drive SDA just after the controller has stopped driving it. Suppose every chip had an ordinary output, the kind that actively drives the wire either high or low. What goes wrong?

---

Sooner or later one chip drives a line high while another drives it low. That's a short circuit from the supply to ground through two output transistors, which gives wrong data at best and damaged pins at worst. I²C gets out of this by never driving a line high at all.
:::

Every I²C pin is [[open-drain|open-drain]]: it has a transistor that can pull the line down to ground, and nothing at all that can push it up. What makes the line high, then? A resistor from the line to the supply, the [[pull-up-resistor]], which holds it high whenever no chip is pulling it low. Now any chip can pull low and nothing is harmed, because the worst that happens is that two of them pull low together. And the line reads high only when *all* of them have let go, which is just what the ACK and START need.

```problem
id: i2c-imu-burst
level: 3
params:
  nb: {choice: [6, 12, 14]}
  f: {choice: [100, 400]}
  rate: {choice: [250, 500, 1000]}
derived:
  clocks: 9 * (3 + nb) + 3
  tms: clocks / f
  tus: clocks / f * 1000
  pct: 100 * tus * 1e-6 * rate
prompt: |
  To read ${{nb}}$ bytes from an IMU over I²C, the controller sends START, the address with W, the register number, a repeated START and the address with R, then reads the ${{nb}}$ bytes and sends STOP. Every byte (address, register or data) costs 9 clocks; count about 3 clocks in all for the two STARTs and the STOP. At ${{f}}\,\text{kHz}$, what percentage of each control-loop period does this read take up if the loop runs at ${{rate}}\,\text{Hz}$?
answer: pct
unit: "%"
hints:
  - The bytes on the bus are the address twice, the register number and the data.
  - The time on the bus is the number of clocks divided by the clock rate. Compare it with the loop period $1/f_{\text{loop}}$.
solution: |
  Start by counting bytes. The address goes out twice, once to write the register number and once to read, and then there's the register number itself and the data: $2$ addresses $+ 1$ register $+ {{nb}}$ data $= 3 + {{nb}}$ bytes. Each costs 9 clocks, and START, repeated START and STOP add about 3 more:

  $$9 \times (3 + {{nb}}) + 3 = {{clocks}}\ \text{clocks}$$

  At ${{f}}\,\text{kHz}$ that takes ${{clocks}} / {{f}}\,\text{kHz} = {{tms:3}}\,\text{ms}$, or ${{tus:3}}\,\mu\text{s}$. The loop comes around every $1/{{rate}}\,\text{s}$, so the read uses

  $${{tus:3}}\times10^{-6}\,\text{s} \times {{rate}}\,\text{Hz} = {{pct:3}}\,\%$$

  of every period. Above 100% the loop can't run at that rate at all. Well below it, the rest of the bus time is free for other sensors. Reading all 14 bytes of an IMU a thousand times a second takes over a third of the time on a 400 kHz bus, which is why fast IMUs are usually read over SPI.
```

## What the pull-up costs

The pull-up makes sharing safe, and we pay for it in speed. Pulling the line low is quick, because a transistor does it. But when a chip lets go, only the resistor $R$ is there to bring the line back up, and before the voltage can rise the resistor has to charge the capacitance of all the wires and pins hanging on the line, $C_{\text{bus}}$. That's the RC charge from [the lesson on capacitors and RC circuits](lesson:capacitors-rc), with [[rc-time-constant|time constant]] $RC$. Starting from 0 V, the line climbs toward the supply $V_{DD}$ as

$$V(t) = V_{DD}\left(1 - e^{-t/RC}\right)$$

quickly at first and then more and more slowly.

How long does the rise take? Strictly, forever, so we have to say between which two levels. The I²C specification measures the rise time between 30% and 70% of the supply, the band in which a logic input changes its mind from low to high. So we want the time at which the line crosses each of those levels. Let's find the time to reach any fraction $x$ of the supply. Set the bracket equal to $x$ and move things around until $t$ is alone:

$$1 - e^{-t/RC} = x \quad\Longrightarrow\quad e^{-t/RC} = 1 - x$$

Take the logarithm of both sides, $-t/RC = \ln(1-x)$, and multiply by $-RC$:

$$t = -RC\ln(1-x)$$

Put in the two levels. For $x = 0.3$ that's $-RC\ln 0.7 = 0.357\,RC$, and for $x = 0.7$ it's $-RC\ln 0.3 = 1.204\,RC$. The rise time is the difference between them,

$$t_r = RC\ln\frac{1-0.3}{1-0.7} = RC\ln\frac{7}{3} \approx 0.85\,RC$$

where I've used $\ln a - \ln b = \ln(a/b)$ to put the two logarithms together. (To three figures it's $0.847\,RC$, and that's the number we'll calculate with.)

So the rise time is a fixed fraction of the time constant, and it grows in proportion to the resistor and to the capacitance. Double the number of chips on the bus, and so roughly its capacitance, and the rise takes twice as long.

### Sizing the pull-up

The specification says how long the rise may take:

| Mode | Clock | Longest rise time |
|---|---|---|
| Standard | 100 kHz | $1{,}000\,\text{ns}$ |
| Fast | 400 kHz | $300\,\text{ns}$ |

We can't do much about $C_{\text{bus}}$ once the board is laid out, so the resistor is what we choose. Setting the rise time $0.85\,RC_{\text{bus}}$ equal to its limit gives the largest resistor that's fast enough, a ceiling on $R$.

Then why not make $R$ tiny and have a very fast bus? Because a pin that pulls the line low has to win against the pull-up. While the line is held low, current runs from the supply through the resistor and down through the pin's transistor to ground, and the smaller the resistor the more current that is. I²C pins are only specified to sink $3\,\text{mA}$ while keeping the line below $0.4\,\text{V}$. With the line held at $0.4\,\text{V}$, the pull-up has $V_{DD} - 0.4\,\text{V}$ across it, so by Ohm's law it carries $(V_{DD} - 0.4\,\text{V})/R$. Keeping that under $3\,\text{mA}$ puts a floor under $R$. The resistor has to sit between the floor and the ceiling:

:::rule[Sizing an I²C pull-up]
$$R_{\min} = \frac{V_{DD} - 0.4\,\text{V}}{3\,\text{mA}}, \qquad R_{\max} = \frac{t_{r,\max}}{0.85\,C_{\text{bus}}}$$

A short bus on one board has perhaps 50–100 pF; every chip adds roughly 10 pF, and every 10 cm of wire adds more. The specification's limit is 400 pF. Many breakout boards already carry pull-ups (often 4.7 kΩ or 10 kΩ), and when several such boards share a bus their pull-ups are in parallel.
:::

:::example[Can 4.7 kΩ do 400 kHz?]
A 3.3 V bus with four sensors has about $150\,\text{pF}$ of capacitance. Which pull-ups work at 400 kHz, and is the common 4.7 kΩ one of them?

---

Start with the ceiling, which comes from the rise time. At 400 kHz the line has $300\,\text{ns}$, so $R_{\max} = 300\,\text{ns} / (0.847 \times 150\,\text{pF}) = 2.36\,\text{k}\Omega$.

The floor comes from the sink current: $R_{\min} = (3.3 - 0.4)\,\text{V} / 3\,\text{mA} = 967\,\Omega$.

So anything from about 1 kΩ to 2.2 kΩ works, and 4.7 kΩ is well above the ceiling. How bad is it? With 4.7 kΩ the rise time is $0.847 \times 4.7\,\text{k}\Omega \times 150\,\text{pF} = 597\,\text{ns}$, twice the limit. The bus may still work on the bench, since chips often do better than the specification promises. But it's out of specification, and it'll be the first thing to fail when the wires get longer or one more sensor joins the bus. At 100 kHz, where the line has $1{,}000\,\text{ns}$ to rise, 4.7 kΩ is comfortable.
:::

```problem
id: i2c-pullup-min
level: 1
params:
  vdd: {choice: [1.8, 3.3, 5]}
derived:
  rmin: (vdd - 0.4) / 0.003
prompt: |
  An I²C bus runs from ${{vdd}}\,\text{V}$. The pins have to hold a low of at most $0.4\,\text{V}$ while sinking up to $3\,\text{mA}$. What's the smallest pull-up resistor that may be used, in ohms?
answer: rmin
unit: Ω
hint: When a pin holds the line low, the whole supply minus 0.4 V sits across the pull-up.
solution: |
  With the line held at $0.4\,\text{V}$, the pull-up has $V_{DD} - 0.4\,\text{V}$ across it and carries $(V_{DD} - 0.4)/R$. The pin can't be asked to sink more than $3\,\text{mA}$, so the smallest resistor is the one that carries exactly that:

  $$R_{\min} = \frac{ {{vdd}} - 0.4}{0.003} = {{rmin:3}}\,\Omega$$
```

```problem
id: i2c-pullup-max
level: 2
params:
  cbus: {range: [50, 400], step: 10}
cases:
  - {mode: standard mode (100 kHz), tr: 1000}
  - {mode: fast mode (400 kHz), tr: 300}
derived:
  rmax: tr * 1e-9 / (log(7 / 3) * cbus * 1e-12) / 1000
prompt: |
  An I²C bus in {{mode}} has about ${{cbus}}\,\text{pF}$ of capacitance. The rise time from 30% to 70% of the supply may be at most ${{tr}}\,\text{ns}$. What's the largest pull-up resistor that meets this limit, in kΩ?
answer: rmax
unit: kΩ
hints:
  - The line rises as $1 - e^{-t/RC}$. Find the times at which it reaches 0.3 and 0.7 of the supply.
  - The difference is $RC\ln(7/3) \approx 0.847\,RC$.
solution: |
  The line takes $t_r = RC\ln(7/3) = 0.8473\,RC$ to get from 30% to 70%. The largest resistor is the one that uses up the whole allowance, so set $t_r$ equal to the limit and solve for $R$:

  $$R_{\max} = \frac{ {{tr}}\,\text{ns} }{0.8473 \times {{cbus}}\,\text{pF} } = {{rmax:3}}\,\text{k}\Omega$$

  Nanoseconds over picofarads come out in kilohms, since $10^{-9}/10^{-12} = 10^3$.
```

```problem
id: i2c-rise-formula
type: expression
level: 2
vars: {R: [1000, 10000], C: [50, 400]}
prompt: |
  A released I²C line, starting from 0 V, rises toward the supply as a pull-up `R` charges a bus capacitance `C`. Write the time it takes to go from 30% to 70% of the supply.
answer: R * C * ln(7 / 3)
answerTex: RC\ln\tfrac{7}{3}
hints:
  - The voltage is $V(1 - e^{-t/RC})$. Solve for the time at which it equals $0.3V$, then $0.7V$.
solution: |
  Find the time to reach any fraction $x$ first. Setting $1 - e^{-t/RC} = x$ gives $e^{-t/RC} = 1 - x$, and taking the logarithm, $t = -RC\ln(1 - x)$. Now subtract the time for $x = 0.3$ from the time for $x = 0.7$:

  $$t_{70} - t_{30} = -RC\ln 0.3 + RC\ln 0.7 = RC\ln\frac{0.7}{0.3} = RC\ln\frac{7}{3} \approx 0.847\,RC$$
```

## SPI: a clock, two data lines and a select

I²C's speed is held down by two things, the pull-up's slow rise and the clocks spent on addresses and acknowledgments. The [[spi-bus|SPI bus]] (serial peripheral interface) gets rid of both, and pays in wires. The controller drives a clock, SCLK, and every clock cycle moves one bit *in each direction*: out on MOSI (controller out, peripheral in) and back on MISO (controller in, peripheral out). There are no addresses. Each chip has its own [[chip-select]] line, CS, and the controller pulls that line low to talk to that chip alone. A chip whose CS is high ignores the clock and lets go of MISO, and that's what lets several chips share SCLK, MOSI and MISO without fighting over them.

Because only one chip is ever selected, every line can be driven hard both up and down, with no pull-ups and no slow RC rise. So SPI runs at several megahertz, and often at tens of megahertz on a single board. That settles the IMU we started with. A read is one byte to name the register and then the 14 data bytes, 15 bytes of 8 clocks each, and at 8 MHz those 120 clocks take 15 µs out of each millisecond.

What did we give up? There's no ACK, so the controller can't tell whether anybody is listening. It would clock in a row of meaningless bits from an empty socket and never know. Firmware gets around this by reading a known "who am I" register at start-up and checking that the right answer comes back. The two ends also have to agree on the *mode*: whether the clock idles low or high, and on which edge the data are sampled. Switch the figure above to SPI and you'll see mode 0, in which the clock idles low and the data are sampled on the rising edge. The most significant bit goes first.

And there are the wires. The first chip needs four, each further chip needs one more chip select, and the controller has to find a free pin for every one of them.

```problem
id: spi-burst-time
level: 1
params:
  nb: {choice: [6, 12, 14, 20]}
  fm: {choice: [1, 2, 4, 8, 10]}
derived:
  bytes: nb + 1
  tus: 8 * bytes / fm
prompt: |
  An IMU read over SPI sends one byte (the register address) and then clocks in ${{nb}}$ data bytes, all at ${{fm}}\,\text{MHz}$. Ignoring the time it takes to toggle chip select, how long does the read take, in microseconds?
answer: tus
unit: µs
hint: Each byte is 8 clocks, and every clock moves a bit. There's no acknowledge bit.
solution: |
  The transfer is the address byte and the data, ${{nb}} + 1 = {{bytes}}$ bytes. With no acknowledge, each one is just 8 clocks, and the time is the number of clocks divided by the clock rate:

  $$t = \frac{8 \times {{bytes}}}{ {{fm}}\times10^6\,\text{Hz} } = {{tus:3}}\times10^{-6}\,\text{s} = {{tus:3}}\,\mu\text{s}$$
```

## Long wires and choosing a bus

UART, I²C and SPI are all single-ended, meaning each signal is a voltage on one wire, measured against ground. Across a circuit board that works well. Across a vehicle it doesn't. Put 20 m of harness past pumps, igniters and motor drivers, and two things go wrong. The ground at one end isn't quite at the same voltage as the ground at the other, so the receiver is measuring against the wrong reference. And every wire picks up noise induced by the currents switching around it.

:::think
Suppose we send the signal on a twisted pair of wires instead. One wire carries $+v_s/2$, the other $-v_s/2$, and the receiver measures the difference between them. Interference induces a voltage $v_n$ in each wire, and because the two are twisted tightly together, $v_n$ is nearly the same in both. What does the receiver see?

---

It sees $(v_s/2 + v_n) - (-v_s/2 + v_n) = v_s$. The interference is the same on both wires, so it drops out of the difference and only the signal is left, because the signal was sent with opposite signs on the two. A ground offset between the two ends cancels the same way: the receiver never compares either wire with its own ground, only one wire with the other. The twisting matters too. Each twist swaps which wire is nearer the source of the noise, and that keeps the induced voltages equal all along the run.
:::

This is [[differential-signaling]], and it's how a signal survives a long wire near a pump motor. RS-422 and RS-485 carry UART-style data this way over hundreds of meters, and RS-485 lets many devices share one pair.

The [[can-bus]] (controller area network) was developed for cars and is now common in rockets and small satellites. It puts a whole protocol on top of the differential pair. Any node may transmit, and messages carry identifiers that say what they are instead of addresses that say who they're for. When two nodes start at the same moment, the bus settles bit by bit which one carries on, and the winner's message isn't corrupted. Every frame also carries a checksum and gets an acknowledgment. Classic CAN runs at up to 1 Mbit/s over a few tens of meters, with a $120\,\Omega$ terminating resistor at each end of the pair.

Here are the four side by side.

| Bus | Wires | Typical speed | Devices | Use it for |
|---|---|---|---|---|
| UART | 2 + ground | 9.6–1,000 kbit/s | 2 | GPS, radio modem, debug console |
| I²C | 2 + ground | 100–400 kbit/s | many | slow sensors on one board: barometer, magnetometer, temperature |
| SPI | 3 + 1 per chip + ground | 1–50 Mbit/s | a few | fast sensors and memory: IMU, ADC, SD card |
| CAN, RS-485 | 2 (twisted) + ground | up to ~1 Mbit/s | many | between boxes across a vehicle |

:::rule[Choosing]
For short, slow links use I²C, and for short, fast ones SPI. A single device that talks in text goes on a UART. Anything long, noisy or between boxes needs a differential bus, usually CAN. [Flight computer architecture](lesson:flight-computers) puts these together in one vehicle.
:::

```problem
id: bus-choice
type: self
level: 2
prompts:
  - |
    Choose a bus for each of these and give one reason: (a) an IMU read 1,000 times a second, on the same board as the flight computer; (b) a pressure transducer interface board in the engine bay, 20 m of harness from the flight computer; (c) a barometer and a magnetometer, read 50 times a second, on the flight computer board.
  - |
    A hobby rocket's flight computer has to read an IMU at 1 kHz on its own board, a barometer and a magnetometer at 50 Hz on the same board, and a servo controller in the tail 1.5 m away beside a motor. Which bus would you use for each, and why?
rubric:
  - Fast on-board IMU → SPI (I²C at 400 kHz spends a large fraction of each millisecond on one read)
  - Slow on-board sensors → I²C, sharing two wires with addresses
  - A long or noisy run → differential (CAN or RS-485); single-ended I²C/SPI are not made for meters of harness
solution: |
  The 1 kHz on-board IMU goes on SPI. A 14-byte read takes about 15 µs at 8 MHz, against roughly 390 µs on a 400 kHz I²C bus, and at 1 kHz the I²C read would eat nearly 40% of every period.

  The slow on-board sensors (barometer, magnetometer) go on I²C. Two wires serve both chips by address, and a few bytes each at 50 Hz is a tiny fraction of even a 100 kHz bus.

  Anything at the far end of a harness, whether it's 20 m away in the engine bay or 1.5 m away in the tail beside a motor, needs a differential bus, usually CAN (or RS-485). Interference and ground offsets are the same on both wires of the pair and cancel, and CAN adds checksums and acknowledgments on top. Single-ended I²C and SPI are made for centimeters of circuit board, not for meters of wire.
```

:::recap
- A UART has no clock wire, so both ends must agree on the baud rate. 8N1 costs 10 bits per byte, so bytes/s = baud/10, and the two clocks must agree to within a few percent.
- I²C uses two shared open-drain lines with pull-ups, 7-bit addresses, and an ACK after every byte. The rise time $\approx 0.85\,RC_{\text{bus}}$ limits the speed; the pull-up lies between $R_{\min}$ (set by the sink current) and $R_{\max}$ (set by the rise time).
- SPI uses a clock, MOSI, MISO and one chip select per device. Its actively driven lines and the absence of acknowledgments make it fast.
- Differential pairs (RS-485, CAN) cancel noise and ground offsets that are common to both wires, and are used between boxes.
:::
