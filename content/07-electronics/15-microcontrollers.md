---
id: microcontrollers
title: Microcontrollers
summary: A computer on a single chip, the GPIO, ADC, timers and interrupts that make it fit to fly a rocket, and the
  fixed-rate loop that every flight computer runs on it.
minutes: 40
prereqs:
  - digital-logic
  - lab-bench-basics
objectives:
  - Describe the peripherals of a typical microcontroller and what each does on a flight computer
  - Compute ADC resolution and quantization error, and convert counts to volts and then to physical units
  - Explain timers, PWM generation (frequency against resolution), and interrupts against polling
  - Structure firmware as a fixed-rate sense, compute and actuate loop, and explain jitter, overflow, and fixed versus floating point
terms:
  - microcontroller
  - gpio
  - analog-to-digital-converter
  - quantization
  - interrupt
  - hardware-timer
  - control-loop-rate
  - firmware
notes: "Board-agnostic (Arduino/ESP32/STM32/Teensy mentioned). ADC: LSB = V_ref / 2^N. Loop timing jitter
  matters for control (callback later). Short illustrative snippets in Arduino-style C++. Problems on ADC
  counts ↔ volts ↔ physical units. Widget: adc-sampler (bit depth, sample rate, aliasing)."
---

The flight computer of a model rocket can be a board smaller than a stick of gum that costs a few dollars. Hundreds of times a second it reads a gyro, works out which way the vehicle is pointing, decides how far to move a servo and moves it. In the time left over it logs data, keeps an eye on the battery and waits for the moment to fire a parachute charge. And it can't be late, not even once in a while, because a cycle that arrives late hands the attitude loop a delay it wasn't designed for.

The chip that does all this is a [[microcontroller]]. You might guess it needs a fast processor for that, but its processor is modest. What suits it to the job is the hardware packed around the processor, which can measure a voltage, keep time and switch a pin without the program having to attend to any of it.

## What is on the chip

A microcontroller is the gates of the [last lesson](lesson:digital-logic), a great many of them, organized into a small computer. Here's what you'll find around the processor core on nearly any of them:

| Block | What it does | On a flight computer |
|---|---|---|
| CPU core | runs instructions, typically 16–600 MHz | estimation, control law, [state machine](term:state-machine) |
| Flash | holds the program (the [[firmware]]); kept without power | the flight software, sometimes logs |
| RAM | working memory, lost at power-off; kilobytes to a megabyte | sensor buffers, filter state |
| [[gpio]] | pins read or driven as logic levels | arming switch, LEDs, pyro MOSFET gates |
| [ADC](term:analog-to-digital-converter) | measures a voltage as an integer | battery voltage, pyro continuity, analog sensors |
| [Timers](term:hardware-timer) | count clock ticks independently of the CPU | the loop clock, PWM for servos, timestamps |
| Serial ports | UART, I²C, SPI, CAN | IMU, barometer, GPS, radio (see [serial buses](lesson:serial-buses)) |
| Interrupt controller | stops the CPU to handle an event | data-ready from the IMU, timer tick |

::figure[Inside a microcontroller. The core, flash and RAM make a small computer. The peripherals below the bus (in color) each own some pins, and once they're configured they run on their own.]{src="figures/microcontrollers-blocks.svg" alt="Flash, CPU core and RAM above an internal bus; below it GPIO, ADC, timers, serial ports and interrupt controller, each wired through pins to flight-computer hardware."}

The drawing shows how the blocks share one piece of silicon. The top row is the computer proper. Everything below the bus is a peripheral, and the core talks to each one over that internal bus by reading and writing its registers, exactly as if they were locations in memory. Each peripheral also has pins of its own that lead to the outside.

The part I'd like you to notice is what happens after the core has written to those registers. Once it has set a timer running or told the ADC to start a conversion, the peripheral carries on by itself, and the core goes off and does other work. That's how a slow processor keeps a thousand appointments a second: most of the timekeeping and measuring isn't done by the program at all.

The boards you can buy span a wide range. The ATmega328P on a classic Arduino Uno runs at 16 MHz with 32 KB of flash and 2 KB of RAM. ESP32 and STM32 chips, and the ones on Teensy boards, run at tens to hundreds of megahertz with tens to hundreds of kilobytes of RAM or more, and many of them have hardware floating point. The ideas in this lesson apply to all of them. The register names and the exact numbers don't, so keep your part's reference manual open while you work.

One warning about the [[gpio]] pins before we go on. A pin can source or sink only a few milliamps to a few tens of milliamps, and on a 3.3 V part it may not tolerate 5 V at all. So a pin is a signal and never a power supply. It switches the gate of a MOSFET, and the MOSFET carries the current. It never powers a servo, a motor or an igniter directly.

## Turning volts into numbers

A pressure sensor or a battery hands the chip a voltage, and the program can only work with numbers. The block that gets from one to the other is the [[analog-to-digital-converter]], and the first thing to ask about one is how fine an answer it can give.

It measures against a reference voltage $V_\text{ref}$, which is the largest input it's built to read. Let's start with the crudest converter there could be, one with a single bit. All it can tell us is which half of the range the input is in, 0 to $V_\text{ref}/2$ or $V_\text{ref}/2$ to $V_\text{ref}$. Give it a second bit and it can split each of those halves again, so two bits name one of four bands, each $V_\text{ref}/4$ wide. And so it goes on: every bit we add doubles the number of bands and halves their width. An $N$-bit converter divides the range into $2^N$ equal steps and reports which step the input falls in.

One of those steps is called one LSB, for least significant bit, because it's what a change of 1 in the lowest bit of the reported number is worth in volts.

So what number comes out? It's called the code, and it's how many whole steps fit below the input, which is the input divided by the step and rounded down. To go back the other way, the firmware multiplies the code by the step and gets a voltage. It doesn't get the voltage that went in, though. It gets the bottom of the step that voltage fell in, and whatever the input was, the answer can only ever be a multiple of the step.

:::key[ADC resolution]
$$\text{LSB} = \frac{V_\text{ref}}{2^N}, \qquad \text{code} = \left\lfloor \frac{V_\text{in}}{\text{LSB}} \right\rfloor, \qquad V \approx \text{code} \times \text{LSB}$$
:::

Put numbers in. A 12-bit ADC with $V_\text{ref} = 3.3\,\text{V}$ has $2^{12} = 4{,}096$ steps, so one LSB is $3.3\,\text{V}/4{,}096 = 0.806\,\text{mV}$.

Rounding to a step is called [[quantization]], and it throws something away. The true voltage is somewhere inside the step and we no longer know where, so if we report the bottom of the step we can be wrong by up to one LSB, and if we report the middle we're wrong by at most ±½ LSB. When the signal is busy, moving across many steps from one reading to the next, this error behaves like a little added noise with an RMS value of $\text{LSB}/\sqrt{12}$, a bit under a third of a step. For our converter that's $0.806/\sqrt{12} = 0.23\,\text{mV}$.

:::derivation[Where the $\sqrt{12}$ comes from]
When the input moves around by many steps, where it lands inside a step is as good as random, and no position is more likely than another. So take the error $e$, the true value minus the middle of the step, to be spread uniformly between $-q/2$ and $+q/2$, where $q$ is one LSB. Its mean is zero, and its mean square is the average of $e^2$ over that interval:

$$\overline{e^2} = \frac{1}{q}\int_{-q/2}^{q/2} e^2\,de = \frac{1}{q}\cdot\frac{2}{3}\left(\frac{q}{2}\right)^3 = \frac{q^2}{12}$$

The integral of $e^2$ is $e^3/3$, and the two limits each give $\tfrac{1}{3}(q/2)^3$. The RMS error is the square root, $q/\sqrt{12} \approx 0.29\,q$. So the 12 is the 3 from integrating $e^2$ times the 4 from squaring half a step.

The argument breaks down for a signal that sits still. Then the error is a fixed offset somewhere inside the step, and averaging many readings doesn't shrink it, unless there's some noise present to push the input back and forth across a step boundary.
:::

```problem
id: adc-code-to-volts
level: 1
quick: true
params:
  n: {choice: [10, 12, 16]}
  vref: {choice: [3.3, 5, 2.5]}
  f: {range: [0.05, 0.95], step: 0.01}
derived:
  full: 2^n
  code: floor(f * full)
  lsb: vref / full
  v: code * lsb
prompts:
  - |
    A ${{n}}$-bit ADC with $V_\text{ref} = {{vref}}\,\text{V}$ returns the code ${{code}}$. What input voltage does that code correspond to?
  - |
    The firmware reads ${{code}}$ from a ${{n}}$-bit ADC whose reference is ${{vref}}\,\text{V}$. Convert the reading to volts.
answer: v
unit: V
hint: One count is worth $V_\text{ref}/2^N$ volts.
solution: |
  First find what one count is worth. A ${{n}}$-bit converter splits its range into $2^{ {{n}} } = {{full}}$ steps, so

  $$\text{LSB} = \frac{ {{vref}} }{2^{ {{n}} }} = \frac{ {{vref}} }{ {{full}} } = {{lsb:4}}\,\text{V}$$

  The code says how many of those steps fit below the input, so multiply, keeping the step as a fraction so that nothing is rounded early:

  $$V = {{code}} \times \frac{ {{vref}} }{ {{full}} } = {{v:4}}\,\text{V}$$
```

## Resolution isn't accuracy

The LSB tells you how finely the converter divides its range, which is its resolution, and it's tempting to read that as how close the number is to the truth. It isn't. A microcontroller's ADC typically has offset and gain errors of a few LSB. A noisy supply adds more. And $V_\text{ref}$ is often just the 3.3 V supply rail itself, which is only good to a percent or so, and a percent of 3.3 V is forty steps of our 12-bit converter. Noise and an offset have different cures, too. Averaging several readings beats down the noise, but it does nothing for an offset. To improve the accuracy you have to calibrate against a voltage you know.

:::example[What one count is worth on the thrust stand]
In the [op-amp lesson](lesson:opamps) we sized the load-cell amplifier so that 490 N gives 3.0 V. Let's read it with a 12-bit ADC, $V_\text{ref} = 3.3\,\text{V}$. What force does one count stand for, and what code does a thrust of 200 N produce?

---

We know what a count is worth in volts, so we need the link between volts and newtons. The amplifier gives 3.0 V for 490 N, so its sensitivity is $3.0\,\text{V} / 490\,\text{N} = 6.12\,\text{mV/N}$.

One count is $0.806\,\text{mV}$, and each newton moves the voltage by 6.12 mV, so a count is worth $0.806 / 6.12 = 0.132\,\text{N}$.

For the code, go forward through the chain. At 200 N the amplifier gives $200 \times 3.0/490 = 1.2245\,\text{V}$. Dividing by the step, $1.2245 / 0.00080566 = 1{,}519.9$, and the converter rounds down, so the code is 1,519. (Carry the extra digits here. With the rounded 6.12 mV and 0.806 mV you'd get 1,518.)

Would a cheaper converter do? With a 10-bit ADC there are a quarter as many steps, so each count is worth four times as much, 0.53 N. That's adequate for a 400 N motor, but it's coarse for the tail-off of a small one.
:::

```problem
id: pressure-from-counts
level: 2
params:
  pmax: {choice: [10, 20, 50, 100]}
  frac: {range: [0.1, 0.9], step: 0.05}
derived:
  vs: 0.5 + 4 * frac
  code: floor(vs / 5 * 1024)
  v: code * 5 / 1024
  p: (v - 0.5) / 4 * pmax
prompt: |
  A tank pressure transducer outputs 0.5 V at 0 bar and 4.5 V at ${{pmax}}\,\text{bar}$, linearly. It is read by a 10-bit ADC with $V_\text{ref} = 5\,\text{V}$, which returns ${{code}}$. What pressure, in bar, does the firmware compute?
answer: p
unit: bar
hints:
  - Turn the code into volts first. One LSB is $5/1{,}024$ V.
  - The sensor's 4 V span covers the whole pressure range, and it starts from 0.5 V, not from zero.
solution: |
  Go from counts to volts, then from volts to pressure. A 10-bit converter has 1,024 steps, so the voltage is $V = {{code}} \times 5/1{,}024 = {{v:5}}\,\text{V}$.

  The sensor reads 0.5 V at zero pressure, so take that off first. What's left is how far we are up a 4 V span that stands for ${{pmax}}$ bar:

  $$p = \frac{ {{v:5}} - 0.5 }{4} \times {{pmax}} = {{p:3}}\,\text{bar}$$

  The 0.5 V offset is there on purpose. With it, a reading near 0 V can't be an empty tank, so it must be a broken wire.
```

```problem
id: adc-bits-needed
level: 2
params:
  range: {choice: [100, 200, 500, 1000]}
  res: {choice: [0.05, 0.1, 0.2, 0.5]}
derived:
  steps: range / res
  lg: log2(steps)
  bits: ceil(lg)
prompt: |
  A sensor chain maps 0 to ${{range}}\,\text{N}$ onto the ADC's full input range. Each count should be worth no more than ${{res}}\,\text{N}$. What is the smallest number of ADC bits that achieves this?
answer: bits
abs: 0.1
hint: You need at least range / resolution steps, and $N$ bits give you $2^N$ of them.
solution: |
  Count the steps we need. To cover ${{range}}$ N in pieces no bigger than ${{res}}$ N takes ${{range}} / {{res}} = {{steps}}$ of them. $N$ bits give $2^N$ steps, so we need $2^N \ge {{steps}}$, and $\log_2 {{steps}} = {{lg:4}}$. Bits only come in whole numbers, so we round up:

  $$N = \lceil {{lg:4}} \rceil = {{bits}}\ \text{bits}$$

  In practice you'd add a bit or two to that, because the last one or two bits of a microcontroller's ADC are usually noise.
```

## Sampling in time

So far we've only chopped up the voltage. The ADC chops up time as well, because it looks at its input at separate instants and sees nothing in between, and that brings in the [sampling theorem](lesson:signals-bandwidth). Sampling at a rate $f_s$ can only represent frequencies below $f_s/2$. Anything above that doesn't just go missing. It gets folded down to a false lower frequency, an [[aliasing|alias]], and the alias sits at the distance between the true frequency and the nearest whole multiple of the sample rate.

Here's a case. An engine vibrates at 180 Hz and we sample at 100 Hz. The nearest multiple of 100 is 200, and $200 - 180 = 20$, so the log shows a 20 Hz wobble. Nothing in the samples says it isn't a real 20 Hz motion of the vehicle, so no filter after the ADC can remove it. The cure has to come before the samples are taken. Either put an analog low-pass filter in front of the ADC (an RC filter like the one in [the filters lesson](lesson:ac-impedance-filters)) so the 180 Hz never reaches it, or sample much faster than you need to and do the filtering digitally.

::widget{name="adc-sampler"}

Set **Bits** to 3 and the held output can only sit on levels 0.41 V apart. The figure reports the middle of each step, not the bottom, so it's never off by more than half an LSB. At 12 bits the levels are too close together to see, and the stairs that are left come from chopping up time: each value is held until the next sample. Then, with the sample rate at 40 Hz, raise **Signal frequency** past 20 Hz and watch the apparent frequency come back down: at 38 Hz the samples trace out a 2 Hz sine.

```problem
id: alias-vibration
level: 2
params:
  fs: {choice: [100, 200, 250, 400, 500]}
  mult: {range: [0.55, 2.4], step: 0.05}
derived:
  f: round(fs * mult)
  k: round(f / fs)
  fa: abs(f - k * fs)
require: abs(f - round(f / fs) * fs) > 3
prompt: |
  A flight computer samples an accelerometer at ${{fs}}\,\text{Hz}$ with no anti-aliasing filter. The airframe vibrates at ${{f}}\,\text{Hz}$. At what frequency does that vibration appear in the logged data?
answer: fa
unit: Hz
abs: 0.6
hint: The alias is the distance from the vibration frequency to the nearest whole multiple of the sample rate.
solution: |
  The vibration is above half the sample rate, so it can't show up at its own frequency. It shows up at its distance from the nearest multiple of ${{fs}}\,\text{Hz}$, and the nearest multiple to ${{f}}\,\text{Hz}$ is ${{k}} \times {{fs}}$. So

  $$f_\text{alias} = \left| {{f}} - {{k}} \times {{fs}} \right| = {{fa}}\,\text{Hz}$$

  The fix is an analog (or in-sensor) low-pass filter below ${{fs}}/2$, and it has to come before sampling, because no processing afterward can tell this alias from real motion.
```

## Timers and PWM

A [[hardware-timer]] is a counter. The system clock drives it, sometimes through a prescaler that divides the clock by 8, or 64, or some other fixed number, so that the counter ticks more slowly. It counts up to a value we choose, called *top*, and then wraps to zero and starts again. Because it's hardware, it goes on counting whatever the program happens to be doing.

We get three things out of it. Read the count and we have a timestamp. Ask for an interrupt on each wrap and we have a regular tick. And the third is [[pulse-width-modulation|PWM]]: the hardware compares the count with a second register, and holds a pin high while the count is below that value and low once it's reached it.

::figure[A timer making PWM. The count rises one tick at a time and wraps after top. The pin (in color) is high while the count is below the compare value, here for 4 of every 12 ticks.]{src="figures/microcontrollers-timer-pwm.svg" alt="A timer counting from 0 to 11 and wrapping; the PWM pin below is high while the count is under the compare value 4, so it is high for 4 of every 12 ticks."}

The drawing shows a timer with a very small top value, 11, so that you can see every tick. The count climbs one step per tick, wraps, and climbs again, and the pin is high while the count is below the compare value of 4.

There are two numbers we want from this picture: how often the pattern repeats, and how finely we can set the fraction of each period the pin spends high. We can get both just by counting ticks. The count takes every value from 0 to top before it wraps, and that's $\text{top} + 1$ values, not top, so one period lasts $\text{top} + 1$ ticks. In the drawing that's twelve. One tick lasts $\text{prescaler}/f_\text{clk}$ seconds, so a period lasts $\text{prescaler}\times(\text{top}+1)/f_\text{clk}$, and the PWM frequency is one over that. As for the fineness, the compare value can be any whole number of ticks, so the high time can be any of $\text{top} + 1$ fractions of the period.

$$f_\text{PWM} = \frac{f_\text{clk}}{\text{prescaler} \times (\text{top} + 1)}, \qquad \text{duty steps} = \text{top} + 1$$

Now multiply the two together and look at what happens to top. It cancels:

$$f_\text{PWM} \times \text{duty steps} = \frac{f_\text{clk}}{\text{prescaler}}$$

The right-hand side is just the tick rate. So the timer has a fixed number of ticks per second to spend, and we choose how to split them between repeating the pattern often and resolving it finely. At a fixed clock, a faster PWM has fewer [[duty-cycle]] steps. With a 16 MHz clock and no prescaler, a 20 kHz PWM (fast enough that you can't hear it in a motor drive) leaves $16{,}000{,}000/20{,}000 = 800$ steps, while 1 kHz gives 16,000.

:::think
A hobby servo expects a pulse every 20 ms (50 Hz), 1.0 ms wide for one end of its travel and 2.0 ms for the other. With a 16 MHz clock and a prescaler of 8, what top value gives 50 Hz, and how many distinct positions can we command between 1.0 and 2.0 ms?

---

Start with the tick. The timer ticks at $16\,\text{MHz}/8 = 2\,\text{MHz}$, so a tick lasts 0.5 µs. A 20 ms period is $20\,\text{ms}/0.5\,\mu\text{s} = 40{,}000$ ticks, and since a period is $\text{top} + 1$ ticks, top = 39,999.

A 1.0 ms pulse is 2,000 ticks and a 2.0 ms pulse is 4,000. That leaves 2,000 steps across the servo's travel, far finer than the servo itself can resolve. Servo control comes back in [actuators and power](lesson:actuators-power).
:::

```problem
id: pwm-resolution
level: 2
params:
  fclk: {choice: [16, 48, 72, 168, 240]}
  fpwm: {choice: [1, 4, 20, 25, 50]}
derived:
  steps: fclk * 1000 / fpwm
  bits: log2(steps)
prompt: |
  A 32-bit timer is clocked at ${{fclk}}\,\text{MHz}$ with no prescaler and set up for ${{fpwm}}\,\text{kHz}$ PWM. How many distinct duty-cycle steps are there per period?
answer: steps
tolerance: 0.01
hint: One PWM period lasts $f_\text{clk}/f_\text{PWM}$ timer ticks.
solution: |
  The number of duty steps is the number of timer ticks in one PWM period. With no prescaler the timer ticks at the clock rate, so that's the clock frequency over the PWM frequency:

  $$\text{steps} = \frac{f_\text{clk}}{f_\text{PWM}} = \frac{ {{fclk}}\,\text{MHz} }{ {{fpwm}}\,\text{kHz} } = {{steps}}$$

  That's about as good as ${{bits:3}}$ bits of duty-cycle resolution. Double the PWM frequency and you halve the steps, which costs exactly one bit each time.
```

## Interrupts against polling

Suppose something happens outside the chip. The IMU has a new reading ready, say, or a breakwire (a thin wire between the rocket and the pad) snaps at liftoff. How does the program find out?

The obvious way is to look. Every time around the main loop, the program checks a pin or a flag to see whether anything has changed. That's called *polling*, and it's simple and predictable. Its trouble is that the program only looks once per loop. If the event comes just after a look, it waits a whole loop period to be noticed, and if it's a pulse shorter than the loop period it can come and go between two looks and never be seen at all.

The other way is to have the hardware tap the processor on the shoulder. The pin is wired to the interrupt controller, and when it changes the controller raises an [[interrupt]]: the CPU finishes the instruction it's on, saves its place, runs a short function called an interrupt service routine (ISR), and then picks up where it left off. The response comes within microseconds, however long the main loop is.

You pay for that speed with concurrency. The ISR can run between any two instructions of the main program, so anything the two of them share can change underneath the main program when it isn't looking. Here's about the smallest useful ISR there is:

```cpp
// Illustrative Arduino-style C++: an IMU data-ready pin triggers an interrupt.
const int IMU_INT_PIN = 2;              // on the Uno it has to be pin 2 or 3
volatile bool imuReady = false;         // volatile: the ISR can change it

void onImuReady() { imuReady = true; }  // the ISR: tiny, no Serial, no delay()

void setup() {
  pinMode(IMU_INT_PIN, INPUT);
  attachInterrupt(digitalPinToInterrupt(IMU_INT_PIN), onImuReady, RISING);
}
```

:::rule[Interrupt hygiene]
Do as little as you can in an ISR: set a flag, copy a value, or timestamp an event, and let the main loop do the real work. Mark the variables the two share as `volatile`, so the compiler knows they can change behind its back. And watch out for a shared value that's wider than the CPU can read in one operation, like a 32-bit count on the Uno's 8-bit processor. The main program has to read it a byte at a time, and if the ISR fires partway through, the copy ends up with half of the old value and half of the new. Disable interrupts briefly while you copy it.
:::

```problem
id: poll-or-interrupt
type: self
level: 1
prompts:
  - |
    A breakwire snaps at liftoff, and the flight computer must timestamp the moment to within 0.1 ms. Its main loop runs at 200 Hz. Should it poll the wire or use an interrupt? Explain in two or three sentences, and say what the ISR should do.
  - |
    A flight computer polls the IMU's data-ready pin once per 500 Hz loop, and the IMU produces data at 1 kHz. What goes wrong, and what would you change? Answer in two or three sentences.
rubric:
  - Polling responds at best once per loop period, too slow or too infrequent for the event
  - A fix that catches every event in time, such as an interrupt on the pin's edge (it responds within microseconds), hardware that collects a stream of samples by itself (a FIFO in the sensor, or DMA), or running the sensor at the loop rate with its filter set to match
  - If there's an ISR, it only records the timestamp, sets a flag or copies data, and the main loop does the processing
solution: |
  For a breakwire that has to be timestamped to within 0.1 ms, a 200 Hz loop looks at the wire once every 5 ms, so the recorded time could be up to 5 ms late. That's fifty times worse than the 0.1 ms we need. An interrupt on the wire's edge runs within microseconds. The ISR should do nothing but read the hardware timer into a `volatile` variable and set a flag, and the main loop handles the rest.

  For an IMU that produces data at 1 kHz, polled once per 500 Hz loop, the loop looks once every 2 ms and a new sample arrives every 1 ms, so half the samples are overwritten before anyone reads them. Either collect every sample, with a data-ready interrupt or with hardware that does it alone (many IMUs queue their samples in a buffer called a FIFO, and many microcontrollers have DMA, which copies data into memory without the CPU), or run the IMU at the loop rate with its internal low-pass filter set to match.
```

## The fixed-rate loop

Every flight computer, from a hobby board to the one in a launch vehicle, has the same skeleton. It senses, computes, actuates and waits, over and over, and it does so at a fixed [[control-loop-rate]]. Here it is at 500 Hz:

```cpp
// Illustrative Arduino-style C++: a 500 Hz loop paced by the microsecond timer.
const uint32_t PERIOD_US = 2000;
uint32_t next;

void setup() {
  // start the sensors and servos, and then, last of all:
  next = micros();                             // the first tick is now
}

void loop() {
  while ((int32_t)(micros() - next) < 0) { }   // wait for the tick (wrap-safe)
  next += PERIOD_US;                           // from the ideal time: no drift
  readImu();                                   // sense
  updateEstimateAndControl(PERIOD_US * 1e-6f); // compute
  writeServos();                               // actuate
  // log, telemetry and housekeeping only if time remains
}
```

:::think
The loop schedules the next tick with `next += PERIOD_US`. A version that looks simpler writes `next = micros() + PERIOD_US` after the wait. What goes wrong with the simpler version over a long flight?

---

Think about when `micros()` actually gets read. It's a little *after* the tick, late by however coarse the wait loop is, plus any interrupt that happened to fire just then. The simpler version measures the next period from that late moment, so every period comes out slightly longer than planned, and the errors pile up. The loop runs consistently slow, and how slow drifts with whatever else the chip is doing.

If we add the period to the *ideal* time instead, a late tick is followed by a slightly shorter wait. The lateness doesn't carry forward, and the average rate stays exactly right.
:::

Why take so much care over a few microseconds? Because the control law was designed for one particular sample period $T$, and $T$ comes into it in two places. The [digital control lesson](lesson:digital-control) shows that sampling adds a delay of roughly $T/2$, and that delay eats into the [[phase-margin|phase margin]]. If the period wanders, which is called *jitter*, the delay wanders with it. And every integral and derivative the controller computes has the assumed $T$ in it, so when the real period is off by some fraction, they're all wrong by that same fraction.

The usual culprit is slow work done inside the loop. A log write that now and then takes 8 ms inside a 2 ms loop spoils the response, and it does so at exactly the moments the computer is busiest. Work like that belongs in a lower-priority task, or spread across many loops a little at a time.

:::warning[The loop that runs late]
If one iteration overruns, the next one starts late and `next` falls behind real time. The loop then runs its iterations back to back, with no wait, until it has caught up. Count the overruns and log them. A [watchdog timer](lesson:flight-computers) resets the chip if the loop stops entirely.
:::

```problem
id: wrong-dt-drift
level: 3
params:
  fnom: {choice: [100, 200, 500, 1000]}
  late: {range: [1, 8], step: 0.5}
  w: {range: [5, 40], step: 5}
  t: {range: [5, 30], step: 5}
derived:
  tnom: 1000 / fnom
  tact: tnom * (1 + late / 100)
  fact: 1000 / tact
  ratio: fact / fnom
  err: w * t * (ratio - 1)
prompt: |
  A gyro integration assumes a fixed $dt$ for a ${{fnom}}\,\text{Hz}$ loop, but every iteration actually takes ${{late}}\%$ longer than planned. The vehicle rotates steadily at ${{w}}\,\text{°/s}$ for ${{t}}\,\text{s}$. By how many degrees is the integrated angle wrong (negative if it reads too low)?
answer: err
unit: °
hints:
  - Count the iterations that really happen in ${{t}}$ s, at the actual period.
  - Each iteration adds $\omega\,dt_\text{assumed}$ to the angle.
solution: |
  The loop is running slow, so fewer iterations happen than the code believes, and we should expect the angle to read low. The planned period is ${{tnom:4}}\,\text{ms}$ and the actual one is ${{tact:4}}\,\text{ms}$, so the loop really runs at ${{fact:5}}\,\text{Hz}$.

  In ${{t}}\,\text{s}$ there are ${{fact:5}} \times {{t}}$ iterations. Each one adds $\omega$ times the assumed $dt$, which is $\omega/{{fnom}}$, so the integrated angle is

  $$\omega t \times \frac{ {{fact:5}} }{ {{fnom}} } \quad\text{instead of}\quad \omega t = {{w}} \times {{t}}\,\text{°}$$

  The error is the difference between the two:

  $$\text{error} = {{w}} \times {{t}} \times ({{ratio:5}} - 1) = {{err:3}}\,\text{°}$$

  The remedy is to measure $dt$ from a hardware timer on each iteration or, better, to keep the loop on time.
```

## Two traps in the arithmetic

The loop above has a strange-looking comparison in it, `(int32_t)(micros() - next) < 0`, where you'd have expected `micros() < next`. It's there because of the first of two numerical traps, and both of them bite time variables first.

The first is integer overflow. An $N$-bit unsigned counter doesn't go on forever. It wraps from $2^N - 1$ to 0. Arduino's `micros()` is a 32-bit count of microseconds, so it wraps every $2^{32}\,\mu\text{s} \approx 71.6\,\text{min}$, and `millis()`, a 32-bit count of milliseconds, wraps every 49.7 days. Now think about a test written as `now > deadline`. Just before the wrap the deadline is a small number, because it's already past the wrap, and `now` is a huge one, so the test says the deadline has passed when it hasn't. Subtract first, as the loop does, and the wrap cancels out of the difference, so the comparison keeps working. The same trap is waiting in sums of sensor readings. A signed 16-bit sum overflows past 32,767, so we sum into a 32-bit variable.

The second comes with the choice between fixed and floating point. Integers are exact and fast, but we have to keep track of the scale ourselves. We might store millivolts where we'd have said volts, or use *fixed point*, in which an integer is understood to mean its value times a fixed power of two, often $2^{-15}$. A 32-bit `float` looks after the scale for us, and the price is that it carries only 24 bits of precision. Once a time variable in microseconds passes $2^{24}$, which is about 16.8 s, neighboring floats are 2 µs apart, so adding 1 µs to it either does nothing or adds 2, and the gaps go on doubling from there. So keep time as an integer count, and use floats for the physics over short intervals. And on a chip without a floating-point unit, floats are emulated in software, many times more slowly.

:::recap
- A microcontroller is a CPU together with the peripherals that make real-time control possible: GPIO, an ADC, timers and PWM, serial ports and interrupts.
- For an ADC, $\text{LSB} = V_\text{ref}/2^N$ and the quantization error is up to one step. Resolution isn't accuracy. Signals above half the sample rate alias unless they're filtered before sampling.
- Timers count independently of the program. PWM frequency times the number of duty steps equals the timer's tick rate, so a faster PWM has a coarser duty cycle.
- Interrupts respond within microseconds. ISRs should be tiny and shared data `volatile`. Polling is simpler but slower.
- The sense, compute and actuate loop runs at a fixed rate with little jitter. Time arithmetic must be wrap-safe, and integer overflow and float precision both need watching.
:::
