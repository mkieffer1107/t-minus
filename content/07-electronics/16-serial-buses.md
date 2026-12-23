---
id: serial-buses
title: "Serial Buses: UART, I²C, SPI and CAN"
summary: Four ways for chips to pass bytes to each other, what each one costs in wires and in time, and how to pick one.
minutes: 100
prereqs:
  - microcontrollers
exercises:
  - microcontrollers
  - digital-logic
  - kirchhoff-dividers
objectives:
  - Describe a UART frame, work out bytes per second from the baud rate, and say how closely the two clocks have to agree
  - Explain I²C addressing, acknowledgment, open-drain lines and pull-ups, find a fault in an address byte, and size a pull-up from the bus capacitance
  - Explain SPI's clock and chip select, and compare its speed and wire count with I²C's
  - Explain differential signaling and why vehicle harnesses use CAN or RS-485
  - Pick a bus for a given sensor, data rate and distance, and say with numbers why another won't do
practice:
  - finish-the-pull-up
  - gps-uart-load
  - before-dawn
  - nobody-answers
  - magnetometer-on-a-boom
  - second-imu
  - spi-down-the-harness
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

I said the two ends just agree on a baud rate, and you might wonder how good that agreement has to be, since no two clocks run at exactly the same rate. The receiver lines its clock up with the transmitter's only once per frame, at the start edge. After that it's on its own, and any difference in rate piles up. If the two clocks differ by a fraction $\epsilon$, a sample that was meant to come $k$ bit times after the edge comes $k\epsilon$ bit times early or late.

:::think
Take a frame with $n$ data bits, plus its start bit and one stop bit. The receiver aims every sample at the middle of a bit. How large can $\epsilon$ be before the last sample of the frame lands in the wrong bit? And guess, before you put $n = 8$ in: will it be a part in a thousand, a percent, ten percent?

```formula
lhs: \epsilon_{\max}
answer: 0.5 / (n + 1.5)
vars: [n]
catch:
  - answer: 1 / (n + 1.5)
    say: You have the right instant. But the sample starts out in the middle of its bit, so how far is it to the edge?
  - answer: 0.5 / n
    say: The start bit and the stop bit take time as well.
  - answer: 0.5 / (n + 2)
    say: That's the time to the end of the stop bit. Where in the bit is it sampled?
  - answer: 0.5 / (n + 0.5)
    say: That's the middle of the last data bit. There's one more sample after it.
```

---

The last sample is the one in the stop bit. The start bit and the $n$ data bits go by first, and then half of the stop bit, so it comes $n + 1.5$ bit times after the start edge. By then it has drifted $(n + 1.5)\,\epsilon$ bit times. It was aimed at the middle of its bit, half a bit from either boundary, so it stays in the right bit as long as $(n + 1.5)\,\epsilon < 0.5$:

$$\epsilon < \frac{0.5}{n + 1.5}$$

With 8 data bits that's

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

```problem
id: before-dawn
level: 3
params:
  d: {choice: [0.05, 0.06, 0.07, 0.08, 0.1]}
  k: {choice: [8, 16]}
derived:
  fast: 100 * (117647 / 115200 - 1)
  late: 1 / k
  room: 0.5 - late
  eps: 100 * room / 9.5
  slow: eps - fast
  dT: slow / d
  T: 25 - dT
prompt: |
  A flight computer sends telemetry to a radio modem over an 8N1 UART that's meant to run at 115,200 baud. It can't divide its clock down to exactly that, so it really sends at 117,647 baud.

  The modem times the bits with a cheap oscillator of its own. That one is exactly right at $25\,^\circ\text{C}$, and it runs slow by ${{d}}\,\%$ for every degree below that. The modem looks at the line {{k}} times in each bit time, so it can be up to 1/{{k}} of a bit late in noticing the start edge, and then every sample of that byte is late by as much.

  On the bench the link never drops a byte. The launch is from a high desert in winter, before dawn. How cold can the modem get, in °C, before it may start to drop bytes?
answer: T
unit: °C
abs: 3
hints:
  - Which sample goes wrong first, and how far can it move before it's in the wrong bit?
  - Three things push that sample in the same direction. One of them is there however well the clocks agree.
solution: |
  The two clocks may only differ by so much, so we need to know how much is allowed and how much is already used up.

  The sample that goes wrong first is the last one, in the stop bit, 9.5 bit times after the start edge. It has half a bit of room, and noticing the edge late can take 1/{{k}} of a bit out of that. What's left for the clocks is ${{room}}$ of a bit, so together they may be off by

  $$\epsilon = \frac{ {{room}} }{9.5} = {{eps:3}}\,\%$$

  The flight computer uses up part of it. It sends $117{,}647/115{,}200$ times as fast as it should, which is ${{fast:3}}\,\%$ too fast. The modem's clock runs slow in the cold, so its samples come later still, and the two errors add. The modem may be slow by ${{eps:3}} - {{fast:3}} \approx {{slow:3}}\,\%$, which at ${{d}}\,\%$ a degree is about ${{dT:3}}$ degrees below 25, or ${{T:.0f}}\,^\circ\text{C}$.

  A lower baud rate that the flight computer can divide down to exactly would give back its {{fast:2}}%, and that's the cheapest cure.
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

```problem
id: nobody-answers
level: 2
cases:
  - {part: barometer, hex: '76', a: 118, hi: '0111', lo: '0110', sh: '3B', w: 'EC'}
  - {part: barometer, hex: '77', a: 119, hi: '0111', lo: '0111', sh: '3B', w: 'EE'}
  - {part: IMU, hex: '68', a: 104, hi: '0110', lo: '1000', sh: '34', w: 'D0'}
  - {part: IMU, hex: '6A', a: 106, hi: '0110', lo: '1010', sh: '35', w: 'D4'}
  - {part: magnetometer, hex: '1E', a: 30, hi: '0001', lo: '1110', sh: '0F', w: '3C'}
  - {part: temperature sensor, hex: '48', a: 72, hi: '0100', lo: '1000', sh: '24', w: '90'}
derived:
  ans: 2 * a
  got: floor(a / 2)
prompt: |
  A new {{part}} won't talk. Its data sheet gives its I²C address as 0x{{hex}}, the wiring is right, the pull-ups are right, and the chip has power. The driver is supposed to begin by writing a register number to it. You put a logic analyzer on the bus and see this after the START:

  | SDA, one bit for each clock | Ninth clock |
  |:--:|:--:|
  | {{hi}} {{lo}} | SDA stays high |

  The controller gives up there. What should those eight bits have been? Answer with their value as an ordinary decimal number. (In the bit that says which way the data will go, 0 means write.)
answer: ans
abs: 0.1
hints:
  - What does a high on the ninth clock tell you?
  - Work out from the eight bits which address the controller was calling. The address is only seven of them.
solution: |
  A high on the ninth clock means that nobody pulled SDA low, so no chip on the bus recognized the address. With good wiring and a live chip, look at which address was called.

  The first seven bits on the wire are the address and the eighth is the direction. Here the eight bits, {{hi}} {{lo}}, are 0x{{hex}}, so somebody put the address straight into the byte. Read the way a chip reads it, that calls the seven-bit address 0x{{sh}}, which is {{got}}, and there's no such chip.

  The address has to be moved up by one place, which doubles it, to make room for the direction bit, and that's a 0 for a write. $2 \times {{a}} = {{ans}}$, which is 0x{{w}}.

  Some data sheets and libraries quote the seven-bit address and others the byte with the direction bit in it. When a chip won't answer, that's the first thing I'd check.
```

## What the pull-up costs

The pull-up makes sharing safe, and we pay for it in speed. Pulling the line low is quick, because a transistor does it. But when a chip lets go, only the resistor $R$ is there to bring the line back up, and before the voltage can rise the resistor has to charge the capacitance of all the wires and pins hanging on the line, $C_{\text{bus}}$. That's the RC charge from [the lesson on capacitors and RC circuits](lesson:capacitors-rc), with [[rc-time-constant|time constant]] $RC$. Starting from 0 V, the line climbs toward the supply $V_{DD}$ as

$$V(t) = V_{DD}\left(1 - e^{-t/RC}\right)$$

quickly at first and then more and more slowly.

How long does the rise take? Strictly, forever, so we have to say between which two levels. The I²C specification measures the rise time between 30% and 70% of the supply, the band in which a logic input changes its mind from low to high.

:::think
The figure in the last section gave this time as about $0.85\,RC$. Where does that number come from? Work out how long the line takes to get from 30% to 70% of the supply, and leave the logarithm in the answer.

```formula
lhs: t_r
answer: R * C * ln(7 / 3)
vars: [R, C]
catch:
  - answer: R * C * ln(3 / 7)
    say: That's negative. Which of the two levels does the line reach later?
  - answer: -R * C * ln(0.3)
    say: That's the whole climb from zero up to 70%. The clock starts at 30%.
  - answer: 0.4 * R * C
    say: That would be right for a line that went on climbing as fast as it started. This one slows down as it goes.
```

---

We want the time at which the line crosses each of the two levels, so let's find the time to reach any fraction $x$ of the supply. Set the bracket equal to $x$ and move things around until $t$ is alone:

$$1 - e^{-t/RC} = x \quad\Longrightarrow\quad e^{-t/RC} = 1 - x$$

Take the logarithm of both sides, $-t/RC = \ln(1-x)$, and multiply by $-RC$:

$$t = -RC\ln(1-x)$$

Put in the two levels. For $x = 0.3$ that's $-RC\ln 0.7 = 0.357\,RC$, and for $x = 0.7$ it's $-RC\ln 0.3 = 1.204\,RC$. The rise time is the difference between them,

$$t_r = RC\ln\frac{1-0.3}{1-0.7} = RC\ln\frac{7}{3} \approx 0.85\,RC$$

where I've used $\ln a - \ln b = \ln(a/b)$ to put the two logarithms together. (To three figures it's $0.847\,RC$, and that's the number we'll calculate with.)
:::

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

Two things limit the resistor, so we'll find both limits and see what lies between them. Start with the ceiling, which comes from the rise time. At 400 kHz the line has $300\,\text{ns}$, so $R_{\max} = 300\,\text{ns} / (0.847 \times 150\,\text{pF}) = 2.36\,\text{k}\Omega$.

The floor comes from the sink current: $R_{\min} = (3.3 - 0.4)\,\text{V} / 3\,\text{mA} = 967\,\Omega$.

So anything from about 1 kΩ to 2.2 kΩ works, and 4.7 kΩ is well above the ceiling. How bad is it? With 4.7 kΩ the rise time is $0.847 \times 4.7\,\text{k}\Omega \times 150\,\text{pF} = 597\,\text{ns}$, twice the limit. The bus may still work on the bench, since chips often do better than the specification promises. But it's out of specification, and it'll be the first thing to fail when the wires get longer or one more sensor joins the bus. At 100 kHz, where the line has $1{,}000\,\text{ns}$ to rise, 4.7 kΩ is comfortable.
:::

```problem
id: finish-the-pull-up
level: 2
params:
  k: {choice: [2, 3, 4]}
  rb: {choice: [4.7, 10]}
  cb: {range: [120, 320], step: 20}
derived:
  rmax: 300 / (0.847 * cb)
  rpar: rb / k
  radd: 1 / (1 / rmax - 1 / rpar)
require: [rpar > 1.3 * rmax]
prompt: |
  This one is half done, and you finish it.

  You've plugged {{k}} sensor boards into one $3.3\,\text{V}$ I²C bus. Each board has its own ${{rb}}\,\text{k}\Omega$ pull-up on SDA, and the line's capacitance is about ${{cb}}\,\text{pF}$. You want to run it at 400 kHz, where the rise may take $300\,\text{ns}$.

  **First,** the rise time puts a ceiling on the resistance between the line and the supply:

  $$R_{\max} = \frac{300\,\text{ns}}{0.847 \times {{cb}}\,\text{pF}} = {{rmax}}\,\text{k}\Omega$$

  **Second,** the boards' pull-ups all go from the same line to the same supply, so they're in parallel, and together they make ${{rb}}/{{k}} = {{rpar}}\,\text{k}\Omega$. That's above the ceiling, so the bus is too slow as it stands.

  **Third,** you can solder one more resistor from SDA to the supply. What's the largest that will do?
answer: radd
unit: kΩ
tolerance: 0.03
hints:
  - The new one is in parallel with the ones that are already there.
  - For resistors in parallel it's the reciprocals that add.
solution: |
  All of them together have to come to ${{rmax}}\,\text{k}\Omega$, and in parallel the [reciprocals add](lesson:kirchhoff-dividers). So the new resistor has to supply the difference:

  $$\frac{1}{R} = \frac{1}{ {{rmax}} } - \frac{1}{ {{rpar}} } \qquad\Longrightarrow\qquad R \approx {{radd:3}}\,\text{k}\Omega$$

  Take the next standard value below that. The floor isn't in the way: $(3.3 - 0.4)\,\text{V}/3\,\text{mA}$ is just under $1\,\text{k}\Omega$, and the total is still above it. SCL needs the same treatment.
```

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
  A released I²C line, starting from 0 V, rises toward the supply as a pull-up $R$ charges a bus capacitance $C$. Write the time it takes to go from 30% to 70% of the supply.
lhs: t_r
catch:
  - {answer: R * C * ln(3 / 7), say: "That's negative. Which level is reached later?"}
  - {answer: -R * C * ln(0.3), say: "That's the time from zero to 70%. The clock starts at 30%."}
answer: R * C * ln(7 / 3)
answerTex: RC\ln\tfrac{7}{3}
hints:
  - The voltage is $V(1 - e^{-t/RC})$. Solve for the time at which it equals $0.3V$, then $0.7V$.
solution: |
  Find the time to reach any fraction $x$ first. Setting $1 - e^{-t/RC} = x$ gives $e^{-t/RC} = 1 - x$, and taking the logarithm, $t = -RC\ln(1 - x)$. Now subtract the time for $x = 0.3$ from the time for $x = 0.7$:

  $$t_{70} - t_{30} = -RC\ln 0.3 + RC\ln 0.7 = RC\ln\frac{0.7}{0.3} = RC\ln\frac{7}{3} \approx 0.847\,RC$$
```

```problem
id: magnetometer-on-a-boom
level: 3
params:
  vdd: {choice: [3.3, 5]}
  c0: {range: [60, 120], step: 10}
  cm: {choice: [50, 60, 80, 100]}
derived:
  vr: vdd - 0.4
  cmax: 300e-9 * 0.003 / (log(7 / 3) * vr) * 1e12
  left: cmax - c0
  L: left / cm
prompt: |
  A magnetometer has to sit well away from the rocket's motors and batteries, whose currents make magnetic fields of their own, and somebody would like to run the flight computer's I²C bus out to it. We'll find out how far that can go. You're free to change the pull-up.
steps:
  - ask: |
      A pin can sink a current $I$ while it holds the line at $V_{OL}$. The supply is $V_{DD}$, and the rise from 30% to 70% may take a time $t_r$. What's the largest bus capacitance for which there's any pull-up at all that satisfies both?
    lhs: C_{\max}
    answer: tr * I / (ln(7 / 3) * (VDD - VOL))
    vars: {tr: [1, 5], I: [1, 5], VDD: [3, 5], VOL: [0.2, 0.8]}
    symbols: {tr: t_r, VDD: "V_{DD}", VOL: "V_{OL}"}
    catch:
      - {answer: tr * I / (ln(7 / 3) * VDD), say: "Close. When the pin holds the line low, how much of the supply is across the resistor?"}
      - {answer: tr * I / (VDD - VOL), say: "That takes the rise time to be a full RC. What is it between 30% and 70%?"}
    hints:
      - One limit is a floor on $R$ and the other is a ceiling. What happens to the ceiling as the capacitance grows?
      - At the largest capacitance the floor and the ceiling are the same resistor.
    solution: |
      The sink current gives the floor, $R_{\min} = (V_{DD} - V_{OL})/I$. The rise time gives the ceiling, $R_{\max} = t_r/(C\ln\tfrac73)$. As $C$ grows the ceiling comes down, and when it reaches the floor there's just one resistor left that will do. Set them equal and solve for $C$:

      $$\frac{t_r}{C\ln\frac73} = \frac{V_{DD} - V_{OL}}{I} \qquad\Longrightarrow\qquad C_{\max} = \frac{t_r\,I}{\ln\frac73\,(V_{DD} - V_{OL})}$$
  - ask: |
      The bus runs from ${{vdd}}\,\text{V}$ at 400 kHz, so $t_r$ is $300\,\text{ns}$. The pins sink $3\,\text{mA}$ at $0.4\,\text{V}$. How much capacitance is that, in picofarads?
    answer: cmax
    unit: pF
    tolerance: 0.02
    solution: |
      $$C_{\max} = \frac{300\times10^{-9} \times 3\times10^{-3}}{0.8473 \times ({{vdd}} - 0.4)} \approx {{cmax:3}}\times10^{-12}\,\text{F}$$

      or ${{cmax:3}}\,\text{pF}$. The current that can charge the line is limited by what a pin can pull down, and that's all there is to charge the capacitance with.
  - ask: |
      The bus already has ${{c0}}\,\text{pF}$ on it, with the magnetometer counted in. The cable you'd use adds ${{cm}}\,\text{pF}$ for every meter. At 400 kHz, what's the longest cable that could possibly work?
    answer: L
    unit: m
    tolerance: 0.04
    hints:
      - How much of the allowance is left once the board has had its share?
    solution: |
      The board has used ${{c0}}\,\text{pF}$, which leaves ${{cmax:4}} - {{c0}} \approx {{left:4}}\,\text{pF}$ for the cable:

      $$\frac{ {{left:4}} }{ {{cm}} } \approx {{L:3}}\,\text{m}$$

      And that's with a pull-up sitting exactly on both of its limits, so nobody would build it. I'd want at most half of that at 400 kHz. A magnetometer is a slow sensor, though, and at 100 kHz the line may take more than three times as long to rise.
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

```problem
id: second-imu
level: 3
params:
  nb: {choice: [12, 14]}
  comp: {choice: [100, 130, 180, 240, 300, 350, 400]}
derived:
  bytes: 3 + nb
  clocks: 9 * bytes + 3
  one: clocks * 2.5
  both: 2 * one
  left: 1000 - both - comp
  sb: nb + 1
  spi: 2 * sb
  lspi: 1000 - spi - comp
require: abs(left) > 25
prompt: |
  A flight computer's loop runs 1,000 times a second. In each pass it reads ${{nb}}$ bytes from its IMU over a 400 kHz I²C bus, and then it runs the control code, which takes ${{comp}}\,\mu\text{s}$ and can't start until the readings are in.

  After a scare with a bad IMU, the team wants a second one, read in every pass as well. The cheapest way is to hang it on the same bus at the chip's other address. To read an IMU the controller calls it and writes one register number, sends a second START, calls it again and reads the data. Each START and each STOP takes about one clock.

  Will it do? Answer with the time left over in each pass, in microseconds, and make it negative if the work doesn't fit.
answer: left
unit: µs
abs: 16
hints:
  - List every byte that goes over the bus in one reading, the ones that aren't data as well.
  - How many clocks does a byte take on I²C, and how long is a clock at 400 kHz?
solution: |
  We have a millisecond to spend, and we need to know what each job takes. Count what goes over the bus for one IMU: the address and the register number, then the address again, then ${{nb}}$ bytes of data. That's ${{bytes}}$ bytes at 9 clocks each, and two STARTs and a STOP besides:

  $$9 \times {{bytes}} + 3 = {{clocks}}\ \text{clocks}, \qquad {{clocks}} \times 2.5\,\mu\text{s} = {{one}}\,\mu\text{s}$$

  Two IMUs take ${{both}}\,\mu\text{s}$, and then comes the control code:

  $$1{,}000 - {{both}} - {{comp}} = {{left}}\,\mu\text{s}$$

  A negative answer means the loop can't keep its rate. A small positive one isn't much comfort either, since nothing is left for the other sensors or for a pass that runs long.

  Over SPI at 8 MHz each reading would be ${{sb}}$ bytes of 8 clocks, or ${{sb}}\,\mu\text{s}$. The two would take ${{spi}}\,\mu\text{s}$ and leave ${{lspi}}$. It costs one more chip select, and on one board I'd pay that gladly.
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

```problem
id: spi-down-the-harness
type: self
level: 3
prompt: |
  The engine controller sits at the bottom of a stage, at the far end of $12\,\text{m}$ of harness from the flight computer. The harness runs past two pump motors. The flight computer has to send it a throttle setting, and get back eight measurements of two bytes each, 200 times a second.

  A colleague writes: "SPI is the fastest thing we've got and we already use it for the IMU at 8 MHz. Let's just make the cable longer."

  Write the reply you'd send. A signal takes about $5\,\text{ns}$ to travel a meter of cable. Work out what that does to a bit that the engine controller sends back, give two other reasons, and say what you'd use, with a number to show that it's fast enough.
rubric:
  - The clock takes 60 ns to get there and the data 60 ns to come back, 120 ns in all, while the controller samples MISO only half a clock (about 62 ns) after the edge that sent for it
  - SPI is single-ended, so ground offsets and motor noise go straight into the signal
  - SPI has no acknowledgment or checksum, so a broken or corrupted link looks like data
  - Uses CAN or RS-485, and compares the need (a few thousand bytes a second, some tens of kbit/s) with what it carries
solution: |
  SPI at 8 MHz won't work down that cable, even with no noise at all. The flight computer sends a clock edge, which takes $12 \times 5 = 60\,\text{ns}$ to arrive. The engine controller puts out its bit, which takes another 60 ns to come back. But the flight computer reads the line half a clock after the edge that asked for the bit, and at 8 MHz that's $62.5\,\text{ns}$. The bit isn't there yet, so it reads the one before. The clock would have to come down below about 4 MHz for the timing alone.

  Then there are the pump motors. SPI's signals are voltages measured against ground, and with motor currents about, the ground at the engine isn't the ground at the flight computer. The long wires pick up noise from the same currents. And SPI has no acknowledgment and no checksum. If the connector comes loose, we'd go on reading numbers, and we'd steer an engine by them.

  We don't need the speed. Eight measurements of two bytes, 200 times a second, is 3,200 bytes a second, and the throttle setting adds a few hundred more. That's about 30 kbit/s of data. Even if the addresses, checksums and so on triple it, it's around a tenth of what CAN carries at 1 Mbit/s. CAN runs on a twisted pair, so the noise and the ground offset cancel, and every message is checked and acknowledged. I'd use that.
```

:::recap
- A UART has no clock wire, so both ends must agree on the baud rate. 8N1 costs 10 bits per byte, so bytes/s = baud/10, and the two clocks must agree to within a few percent.
- I²C uses two shared open-drain lines with pull-ups, 7-bit addresses, and an ACK after every byte. The rise time $\approx 0.85\,RC_{\text{bus}}$ limits the speed; the pull-up lies between $R_{\min}$ (set by the sink current) and $R_{\max}$ (set by the rise time).
- SPI uses a clock, MOSI, MISO and one chip select per device. Its actively driven lines and the absence of acknowledgments make it fast.
- Differential pairs (RS-485, CAN) cancel noise and ground offsets that are common to both wires, and are used between boxes.
:::
