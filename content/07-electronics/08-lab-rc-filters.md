---
id: lab-rc-filters
title: "Lab: RC Transients and Filters"
summary: We time a capacitor charging, find a filter's corner frequency by sweeping it, then smooth a PWM signal into a steady voltage and measure how much of the switching is left.
kind: lab
minutes: 55
prereqs:
  - ac-impedance-filters
  - lab-bench-basics
exercises:
  - capacitors-rc
  - ac-impedance-filters
objectives:
  - Measure an RC time constant and compare it with what you predicted
  - Build a low-pass filter and find its corner frequency by measurement
  - Use a filter to turn PWM into a steady voltage, and put a number on the ripple
  - Decide whether a gap between prediction and measurement is explained by the parts' tolerances
terms:
  - pwm-ripple
  - component-tolerance
notes: "Simulate + Build tracks. Sim: rc-charge (goal rc-one-tau), rc-lowpass (rc-corner), pwm-rc-filter (batch e2,
  goal pwm-ripple-low). Bench: one illustrative Arduino sketch with three modes on D9/A0/A1: step response with a
  printed 63 % time, a one-bin DFT gain measurement (checked offline: within 0.5 % of |H| at N = 20), and PWM
  min/max/mean. Numbers from scratch simulation: τ 0.82/1.00/1.20 s for 82/100/120 µF; PWM 490 Hz 50 % ripple 255 mV
  (10k/1µ), 25.5 mV (10k/10µ), 54 mV (4.7k/10µ); 90 % settling 0.23 s at τ = 0.1 s."
---

Somewhere in every flight computer a number has to become a voltage. It might be a throttle command on its way to an engine controller, or a reference for a sensor, or the setpoint of a heater. A microcontroller pin can't do that on its own, because a pin is either fully on or fully off. The cheapest way around this is to switch the pin on and off very fast, which is [[pulse-width-modulation]], and let a resistor and a capacitor average the result. What comes out is a steady voltage with a small sawtooth riding on top of it. How small can we make that sawtooth, and what does it cost us to make it small? That's where this lab ends up.

On the way there we'll measure the two numbers that describe any RC circuit. One is its time constant, which is how it looks when you watch it against time. The other is its corner frequency, which is how the same circuit looks when you feed it sine waves. We'll predict each one before we measure it, and the measurement won't quite agree with the prediction. It never does. So the last step is to work out whether the gap means something is wrong.

Each step has two cards. The one marked **In the simulator** needs nothing but this page, and you can complete every step there. The one marked **On the bench** does the same thing on real hardware.

## The bench

For the bench cards you'll need:

- a breadboard and jumper wires, and the digital multimeter from [the bench basics lab](lesson:lab-bench-basics);
- an Arduino Uno or Nano (or another 5 V Arduino-class board) and its USB cable;
- a $10\,\text{k}\Omega$ resistor;
- capacitors of $100\,\mu\text{F}$ and $10\,\mu\text{F}$ ([[electrolytic-capacitor|electrolytic]], rated 10 V or more) and $1\,\mu\text{F}$ (ceramic or electrolytic);
- optionally, an oscilloscope and a function generator, which make steps 2 and 3 quicker.

One circuit does for the whole lab, and it's short enough to say in a line: **D9 → 10 kΩ → a node → capacitor → GND**. Pin **A0** is wired to the node so the board can read the capacitor's voltage, and for step 2 pin **A1** is wired straight to D9 so it can read what's going in as well. Build it on the breadboard with the USB cable unplugged:

1. Run a jumper from the Arduino's **GND** pin to the top **−** rail. This is the only supply connection you need. The board gets its power from USB, and its 5V pin isn't used at all.
2. Run a jumper from pin **D9** to **a10**.
3. Put the 10 kΩ resistor from **b10** to **b20**. It doesn't matter which way around it goes.
4. Put the capacitor's **+** leg (the longer one) in **c20** and its **−** leg (the side with the stripe) in the top **−** rail. A ceramic capacitor has no polarity, so it can go in either way.
5. Run a jumper from **d20** to pin **A0**.
6. For step 2 of the lab only, run a jumper from **c10** to pin **A1**, so that A1 reads D9 itself.

D9 swings between 0 V and the board's 5 V and there's no other source anywhere, so nothing in this circuit ever sees more than 5 V.

:::warning[Before you plug in]
- **Electrolytic polarity.** The striped (−) leg goes to GND and the + leg goes to the resistor. Put one in backward and it can heat up and vent.
- **Always keep the resistor in series.** An empty capacitor wired straight to a pin looks like a short circuit at the instant the pin goes high, and that can overload the pin. Through 10 kΩ the current can't be more than 0.5 mA.
- **Empty the 100 µF capacitor before you pull the USB cable.** If it's still charged when the board loses its power, it discharges into the board through pin A0, with more current than the pin is meant to take. In step 1 the sketch empties it every ten seconds, so unplug when $V_C$ is near zero.
- **Analog inputs accept only 0 V to the board's supply.** Everything here stays between 0 and 5 V, but don't connect anything else to A0 or A1.
:::

The sketch below drives D9 and samples A0 and A1. I should be straight about it: it's **illustrative Arduino C++** and it hasn't been run on hardware, so read it through before you upload it and check the pins against your board. On a 3.3 V board set `VREF` to 3.3. If your board's `analogRead` returns 12-bit numbers, change `1023.0` to `4095.0`. (Most boards return 10 bits unless you tell them otherwise, even the ones with a finer ADC.) To use it, set `MODE` at the top, upload, and open the Serial Monitor or the Serial Plotter at 115200 baud.

```cpp
// RC transients & filters: illustrative Arduino C++ for a 5 V Uno or Nano.
const byte  DRIVE = 9;     // D9 drives the network through R (D9 can do PWM)
const byte  VOUT  = A0;    // A0 reads the capacitor: the filter output
const byte  VIN   = A1;    // A1 reads D9 itself: the filter input (mode 2)
const float VREF  = 5.0;   // your board's 5V pin: measure it and type it in

const int   MODE = 1;      // 1 = step response, 2 = gain at FREQ, 3 = PWM ripple
const float FREQ = 16.0;   // mode 2 drive frequency in Hz (at most 100)
const int   DUTY = 128;    // mode 3 PWM setting, 0-255 (128 is about 50%)

const int N = 20;          // mode 2: samples per period
float cs[N], sn[N];

float volts(byte pin) { return analogRead(pin) * VREF / 1023.0; }

void setup() {
  pinMode(DRIVE, OUTPUT);
  Serial.begin(115200);
  for (int p = 0; p < N; p++) {
    cs[p] = cos(2 * PI * p / N);
    sn[p] = sin(2 * PI * p / N);
  }
  if (MODE == 3) analogWrite(DRIVE, DUTY);
}

// 5 s high, 5 s low; prints V_C, and the 63% time after each rise.
void stepResponse() {
  static unsigned long edge = 0;
  static bool high = false, found = true;
  static float vfinal = VREF;
  static byte count = 0;
  unsigned long now = millis();
  if (now - edge >= 5000) {
    if (high) vfinal = volts(VOUT);            // where the last charge ended up
    high = !high; edge = now; found = !high;
    digitalWrite(DRIVE, high ? HIGH : LOW);
  }
  float v = volts(VOUT);
  // "tau_ms=" and not "tau_ms:", so that the Serial Plotter
  // doesn't draw this number too.
  if (!found && v >= 0.632 * vfinal) {
    found = true;
    Serial.print("tau_ms="); Serial.println(now - edge);
  }
  // Arduino IDE 2's plotter shows only the last 50 points.
  // Printing every 20th reading makes that 10 s.
  if (++count == 20) { count = 0; Serial.print("V_C:"); Serial.println(v, 3); }
  delay(10);
}

// Square wave at FREQ; one-bin Fourier transform of input and output.
void gainAtFreq() {
  const unsigned long dt = 1e6 / (FREQ * N);   // microseconds per sample
  float ic = 0, is = 0, oc = 0, os = 0;
  unsigned long next = micros();
  for (int k = 0; k < 40 * N; k++) {
    while ((long)(micros() - next) < 0) {}     // wait for the next sample time
    next += dt;
    int p = k % N;
    digitalWrite(DRIVE, p < N / 2 ? HIGH : LOW);
    float vi = volts(VIN), vo = volts(VOUT);
    if (k >= 10 * N) {                         // let it settle for 10 periods
      ic += vi * cs[p]; is += vi * sn[p];
      oc += vo * cs[p]; os += vo * sn[p];
    }
  }
  float h = sqrt(oc * oc + os * os) / sqrt(ic * ic + is * is);
  Serial.print("f = "); Serial.print(FREQ);
  Serial.print(" Hz   |H| = "); Serial.print(h, 3);
  Serial.print("   gain = "); Serial.print(20 * log10(h), 1);
  Serial.println(" dB");
  delay(500);
}

// 2000 samples (about 0.2 s): mean and peak-to-peak of the output.
void pwmRipple() {
  float lo = 99, hi = -99, sum = 0;
  for (int k = 0; k < 2000; k++) {
    float v = volts(VOUT);
    if (v < lo) lo = v;
    if (v > hi) hi = v;
    sum += v;
  }
  Serial.print("mean_V:"); Serial.print(sum / 2000, 3);
  Serial.print("\tripple_mV:"); Serial.println(1000 * (hi - lo), 0);
}

void loop() {
  if (MODE == 1) stepResponse();
  else if (MODE == 2) gainAtFreq();
  else pwmRipple();
}
```

## The time constant

Start with the simplest thing the circuit does. The pin goes from 0 V to 5 V and stays there, and the capacitor fills up through the resistor. The [capacitors lesson](lesson:capacitors-rc) worked out the curve it follows when it's charged through $R$ from a source $V_B$:

$$v = V_B\left(1 - e^{-t/RC}\right)$$

Put $t = RC$ into that and the bracket is $1 - e^{-1} = 0.632$. So at the moment $t = \tau = RC$ the capacitor has reached 63.2% of $V_B$, and that hands us a way to measure $\tau$ with nothing more than a clock: we time the climb to 63.2%.

```problem
id: predict-tau
level: 1
quick: true
params:
  R: {choice: [4.7, 10, 22, 47]}
  C: {choice: [10, 22, 47, 100, 220]}
derived:
  tau: R * C
prompts:
  - |
    What time constant, in milliseconds, do you predict for ${{R}}\,\text{k}\Omega$ in series with ${{C}}\,\mu\text{F}$?
  - |
    An RC circuit is built from a ${{R}}\,\text{k}\Omega$ resistor and a ${{C}}\,\mu\text{F}$ capacitor. How many milliseconds should the capacitor take to reach 63% of its final voltage?
answer: tau
unit: ms
hint: Kilohms times microfarads comes out in milliseconds, so you can multiply the two numbers as they stand.
solution: |
  The capacitor reaches 63% of its final voltage after one time constant, and the time constant is the product $RC$. A kilohm is $10^3\,\Omega$ and a microfarad is $10^{-6}\,\text{F}$, so their product is $10^{-3}\,\text{s}$, a millisecond, and the numbers can be multiplied as they stand:

  $$\tau = RC = {{R}}\,\text{k}\Omega \times {{C}}\,\mu\text{F} = {{tau}}\,\text{ms}$$
```

::::step[Measure a time constant]{auto="rc-one-tau"}
Predict $\tau$ for 10 kΩ and 100 µF first, and then measure it.

:::sim[Simulate it]
C1 starts out connected to ground, so it's empty. Click S1 (or switch off "Switch to ground (discharge)") and it's connected to the 5 V battery through R1. Now watch $V_C$ on the scope and note the moment it passes $0.632 \times 5 = 3.16\,\text{V}$. With R1 = 10 kΩ and C1 = 100 µF that happens 1.00 s after you threw the switch, and the step checks itself off when $V_C$ crosses 63%.

::widget{name="circuit-lab" circuit="rc-charge"}
:::

:::bench[Build it]
Use the **100 µF** capacitor, with its + leg to the resistor, and leave A1 unconnected for now. Upload the sketch with `MODE = 1` and open the Serial Plotter. You should see the `V_C` trace rise for 5 s, fall for 5 s, and do it again. (The sketch takes a reading every 10 ms but plots only every 20th one, so that a whole cycle fits in the plotter's window.)

The number we're after is in the Serial Monitor. After every rising edge a line that starts `tau_ms=` appears, and it gives the time the capacitor took to reach 63.2% of the level at which the previous charge ended. Ignore the first one, because it has no previous charge to go by and has to guess the final level. Expect about 1,000 ms. Don't worry if you don't get it exactly: anything from about 760 to 1,260 ms is within the tolerances of typical parts, and step 4 explains why.

If you have a scope, you can do without the sketch's timing. Probe the node, trigger on the rising edge, and use the cursors to read the time to 63% of the final level.

::measure{id="tau-measured" label="Measured time constant (10 kΩ, 100 µF)" unit="ms"}
:::
::::

:::think
The sketch times the climb to 63.2% of the final level it *measured*, not to 63.2% of 5 V. Why is that the better choice, especially on a board powered from USB?

---

Because the "5 V" of a USB-powered board is often anywhere from 4.7 to 5.0 V, and the pins swing to whatever the supply really is. The 63.2% point is a fraction of the actual step. Time the climb to a nominal 3.16 V and you're timing it to the wrong voltage.

How wrong? Say the supply is 4.8 V, and you've measured that and typed it in as `VREF`, so the sketch reads true volts. Then 3.16 V is 65.8% of the way up, which leaves 34.2% of the gap still to close, and getting there takes $\tau\ln(1/0.342) = 1.07\,\tau$. That's a 7% error that comes from bookkeeping alone, before any part has been off by anything.

A ratio of two things you measured is more trustworthy than an absolute number, and here it's better still. The ADC uses the same supply as its reference, so if `VREF` isn't what the supply really is, every reading is off by the same factor, and the ratio doesn't notice.
:::

## The corner frequency

Now take the same resistor and capacitor and ask a different question of them. Instead of one step, feed in a sine wave, and look at how big the sine wave on the capacitor is compared with the one going in. The [AC and filters lesson](lesson:ac-impedance-filters) found that the fraction that gets through depends on the frequency $f$:

$$|H| = \frac{1}{\sqrt{1 + (f/f_c)^2}}, \qquad f_c = \frac{1}{2\pi RC}$$

Slow sine waves pass almost untouched, and fast ones are cut down. The frequency $f_c$ marks the corner between the two. Put $f = f_c$ into the formula and you get $1/\sqrt{2}$, so at the corner the output amplitude is 0.707 of the input. That's what we'll look for: we'll change the frequency until the ratio reads 0.707.

```problem
id: predict-corner
level: 1
params:
  R: {choice: [1, 1.6, 4.7, 10]}
  C: {choice: [0.1, 0.47, 1, 4.7]}
derived:
  fc: 1000 / (2 * pi * R * C)
prompt: |
  What corner frequency, in Hz, do you predict for an RC low-pass filter with $R = {{R}}\,\text{k}\Omega$ and $C = {{C}}\,\mu\text{F}$?
answer: fc
unit: Hz
hint: $RC$ in kΩ·µF comes out in milliseconds, and the corner is at $f_c = 1/(2\pi RC)$.
solution: |
  Kilohms times microfarads gives milliseconds, so $RC = {{R}} \times {{C}}\,\text{ms}$. The corner is at $1/(2\pi RC)$, and with $RC$ in milliseconds the 1 on top becomes 1,000 to give an answer in hertz:

  $$f_c = \frac{1}{2\pi RC} = \frac{1{,}000}{2\pi \times {{R}} \times {{C}}}\,\text{Hz} = {{fc:4}}\,\text{Hz}$$
```

::::step[Find the corner of a low-pass filter]{auto="rc-corner"}
Predict $f_c$, then sweep the frequency and find where the output is 0.707 of the input.

:::sim[Simulate it]
Here R1 = 1.6 kΩ and C1 = 100 nF, so the prediction is $f_c \approx 995\,\text{Hz}$. Drag the frequency slider and keep an eye on the two amplitude readouts. At 300 Hz the output is 0.96 of the input, so nearly all of it gets through, and at 3 kHz only 0.31 does. Somewhere in between the ratio is 0.707. Settle on that frequency and leave it there for about six seconds (the amplitude readouts take four of them to catch up), and the step checks itself off.

::widget{name="circuit-lab" circuit="rc-lowpass"}
:::

:::bench[Build it]
There's a difficulty on the bench, which is that an Arduino can't make a clean sine wave. So the sketch drives a square wave, which it can make, and works out how much of the square wave's *fundamental* gets through. That isn't a fudge. The filter is linear, so it treats each sine wave in the square wave separately, and the fundamental comes out multiplied by exactly $|H|$ at the drive frequency.

Wait for $V_C$ to fall to near zero, unplug the USB cable, replace the 100 µF capacitor in c20 with the **1 µF** one (mind the polarity if it's electrolytic), and add the jumper from **c10 to A1**. With these parts the prediction is $f_c = 1/(2\pi \times 10\,\text{k}\Omega \times 1\,\mu\text{F}) = 15.9\,\text{Hz}$.

Upload with `MODE = 2` and `FREQ = 5`, and read $|H|$ from the Serial Monitor. Then do it again for 10, 16, 20, 50 and 100 Hz. Each one means editing `FREQ`, uploading and reading the monitor, which is slow, but you only need six points. Expect $|H| \approx 0.95$ at 5 Hz, about 0.71 at 16 Hz and about 0.16 at 100 Hz. Once you have those, narrow in on the frequency where $|H| = 0.707$ (−3.0 dB).

If you have a function generator and a scope, you can skip the uploads. Take the jumpers out of pins **A0** and **A1** first, because with the board unplugged its supply is 0 V, and a pin should never be driven above its supply. Then unplug the jumper from pin **D9** and drive its free end from the generator, with the generator's ground and both probes' ground clips on the − rail. Set the generator to a sine that swings from 0 to 2 V (a 1 V amplitude on a 1 V offset, so nothing goes below 0 V), and compare the amplitudes at the two ends of the resistor on the scope's two channels. Put the jumpers back in D9 and A0 afterward.

::measure{id="fc-measured" label="Measured corner frequency (10 kΩ, 1 µF)" unit="Hz"}

::measure{id="h-100hz" label="Measured |H| at 100 Hz" unit=""}
:::
::::

:::think
You measured $|H|$ at 100 Hz and got about 0.16. Without putting numbers into the formula, what would you expect at 1 kHz? And why can't the sketch measure it?

---

Look at $|H| = 1/\sqrt{1 + (f/f_c)^2}$ when $f$ is well above the corner. The $(f/f_c)^2$ is much bigger than the 1 beside it, so the 1 hardly matters and $|H| \approx f_c/f$. Ten times the frequency therefore gives a tenth of the output: about 0.016 at 1 kHz, or −36 dB.

The sketch can't get there because it takes 20 samples per period. At 1 kHz that's 20,000 samples a second, on each of two channels, and an Uno's ADC manages roughly 9,000 conversions a second. It's the same limit that makes microcontrollers need anti-alias filters in the first place.
:::

## Smoothing PWM

Now the thing we came for. A PWM pin is only ever at 0 V or at 5 V. If it spends a fraction $D$ of each cycle high (that's the duty cycle), its average is $D \times 5\,\text{V}$. A low-pass filter whose corner is far below the PWM frequency passes that average, which is as slow as a signal gets, and removes most of the switching. Most of it, not all. What's left over is the [[pwm-ripple]], and we can estimate how big it is before we build anything.

:::think
Assume $RC$ is much longer than the PWM period $T$, so the output sits near its average $\bar v = DV$ (with $V$ the pin's 5 V) and only moves a little to either side. The pin is high for a time $DT$ in each cycle. During that time, what current flows into the capacitor, and how far does its voltage rise?

---

While the pin is high the resistor has the pin's voltage $V$ on one end and the output, about $\bar v$, on the other. So the voltage across it is $V - \bar v = V - DV = V(1 - D)$, and by Ohm's law the current through it is about $V(1-D)/R$. Since the output barely moves, that current is nearly constant for the whole on-time.

A constant current flowing for a time $DT$ delivers a charge of current times time:

$$\Delta Q = \frac{V(1-D)}{R}\,DT$$

And a capacitor that gains a charge $\Delta Q$ rises by $\Delta Q/C$ volts, because $Q = CV$. So the output climbs by

$$\Delta V_{pp} \approx \frac{V\,D(1-D)\,T}{RC}$$

during each on-time (pp is short for peak-to-peak). During the off-time it has to fall by the same amount, or it wouldn't be steady, and we can check that it does. With the pin at 0 V the resistor has $\bar v$ across it, so a current $\bar v/R = VD/R$ flows out for a time $(1-D)T$. Multiply those and you get the same product.
:::

Look at what the formula says. The ripple is inversely proportional to $RC$, and also to the PWM frequency $f_{\text{PWM}} = 1/T$, so a bigger capacitor and faster switching both help. The factor $D(1-D)$ is there because a longer on-time charges for longer but with a smaller current, since the output is then sitting closer to $V$. The two effects pull against each other, and the ripple is largest at $D = 0.5$, where $D(1-D) = 0.25$.

Try it on the parts we have. An Uno's pin 9 switches at 490 Hz, so $T = 2.04\,\text{ms}$, and 10 kΩ with 1 µF gives $RC = 10\,\text{ms}$. At 50% duty,

$$\Delta V_{pp} \approx \frac{5\,\text{V} \times 0.25 \times 2.04\,\text{ms}}{10\,\text{ms}} = 255\,\text{mV}$$

which is the value the simulator card below quotes. A capacitor ten times larger gives a tenth of it.

I've leaned on $RC \gg T$ the whole way, and the estimate is only as good as that assumption. With 1 kΩ and 1 µF, $RC$ is 1 ms, only half the period. The output then swings so far during each on-time that the current is nowhere near constant, and the formula no longer applies.

::::step[Smooth PWM into a steady voltage]{auto="pwm-ripple-low"}
Bring the ripple below 50 mV peak-to-peak at around 50% duty, and then see what that cost you.

:::sim[Simulate it]
V1 is a 0 to 5 V square wave at 490 Hz and 50% duty, which is what an Arduino Uno's `analogWrite` produces on pin 9. With R1 = 1 kΩ and C1 = 1 µF the output is hardly smoothed at all: it's a large sawtooth, about 2.35 V peak-to-peak around a 2.5 V average. Now raise R1 and C1 and watch it shrink.

| R1 | C1 | Ripple |
|:--:|:--:|:--:|
| 10 kΩ | 1 µF | about 255 mV |
| 4.7 kΩ | 10 µF | 54 mV, which is close |
| 10 kΩ | 10 µF | about 25 mV |

Give the ripple readout a moment to settle after each change (about ten seconds with the values in the last row), and once it's under 50 mV the step checks itself off.

Now for the cost. Drag the duty slider from 50% to 25% and watch the output follow. It doesn't jump. With $\tau = 0.1\,\text{s}$ it takes about 0.23 s of simulated time, which is $\tau\ln 10$, to cover 90% of the change. The big $RC$ that flattened the ripple is the same $RC$ that makes the output slow to respond to a new command.

::widget{name="circuit-lab" circuit="pwm-rc-filter"}
:::

:::bench[Build it]
Keep **10 kΩ and 1 µF** in place. A1 can stay connected, since all it does is read. Upload with `MODE = 3` and `DUTY = 128`, and the Serial Monitor shows the mean and the peak-to-peak ripple. Expect a ripple near 255 mV and a mean near 2.5 V, or more exactly 2.5 V multiplied by your measured supply voltage over 5. Check the mean with the multimeter on DC volts across the capacitor. The two should agree within a few percent.

Then unplug, put in the **10 µF** capacitor (striped leg to the − rail), plug in and repeat. Expect about 25 mV, and be a little skeptical of what you read, because we're now near the limit of what the board can see. One step of the Uno's 10-bit ADC is 4.9 mV, so 25 mV is only about five steps, and the ADC's own noise adds a step or two. Read the result as "about 20 to 40 mV". If you have a scope, put it on AC coupling and you'll see the sawtooth itself.

One thing to check if your numbers are off by a factor of two: the PWM frequency differs between pins and between boards. On an Uno, pins 5 and 6 run at about 980 Hz.

::measure{id="ripple-1u" label="Ripple with 10 kΩ, 1 µF" unit="mV"}

::measure{id="ripple-10u" label="Ripple with 10 kΩ, 10 µF" unit="mV"}

::measure{id="mean-pwm" label="Mean output voltage at DUTY = 128" unit="V"}
:::
::::

```problem
id: predict-ripple
level: 2
params:
  f: {choice: [490, 980]}
  D: {choice: [0.25, 0.5, 0.75]}
  R: {choice: [4.7, 10, 22]}
  C: {choice: [1, 4.7, 10]}
derived:
  T: 1000 / f
  Dp: 100 * D
  tau: R * C
  dv: 1000 * 5 * D * (1 - D) * T / tau
require: tau > 4 * T
prompt: |
  A 0 to 5 V PWM signal at ${{f}}\,\text{Hz}$ and ${{Dp}}\%$ duty drives an RC low-pass filter with $R = {{R}}\,\text{k}\Omega$ and $C = {{C}}\,\mu\text{F}$. Estimate the peak-to-peak ripple at the output, in millivolts.
answer: dv
unit: mV
tolerance: 0.03
hints:
  - The period is $T = 1/f$, and $RC$ in kΩ·µF comes out in milliseconds.
  - The ripple is $\Delta V_{pp} \approx V D(1-D) T/RC$.
solution: |
  We need the period and the time constant, both in the same units. The period is $T = 1/({{f}}\,\text{Hz}) = {{T:4}}\,\text{ms}$, and kilohms times microfarads gives $RC = {{tau}}\,\text{ms}$. That's several periods long, so the estimate applies. Put them into the ripple formula with $V = 5\,\text{V}$:

  $$\Delta V_{pp} \approx \frac{V D(1-D) T}{RC} = \frac{5 \times {{D}} \times (1 - {{D}}) \times {{T:4}}}{ {{tau}} }\,\text{V} \approx {{dv:3}}\,\text{mV}$$
```

```problem
id: ripple-vs-speed
level: 3
params:
  target: {choice: [5, 10, 20, 50]}
  f: {choice: [490, 980]}
derived:
  T: 1 / f
  rc: 5 * 0.25 * T / (target / 1000)
  rcms: 1000 * rc
  ts: 1000 * rc * ln(100)
prompt: |
  A 0 to 5 V, ${{f}}\,\text{Hz}$ PWM signal is filtered by a single RC stage, and the ripple must stay below ${{target}}\,\text{mV}$ peak-to-peak at every duty cycle. With the smallest $RC$ that achieves this, how long, in milliseconds, does the output take to get 99% of the way to its new value after a step change of duty?
answer: ts
unit: ms
tolerance: 0.03
hints:
  - The ripple is worst at 50% duty, where $D(1-D) = 0.25$. Solve the ripple formula for $RC$.
  - Going 99% of the way leaves a gap of 1%, and that takes $t = RC\ln(100)$.
solution: |
  The ripple has to stay under the limit at every duty cycle, so we design for the worst one, which is $D = 0.5$, where $D(1-D) = 0.25$. Solve $\Delta V_{pp} = V D(1-D)T/RC$ for $RC$, and write $T$ as $1/f$:

  $$RC = \frac{V \times 0.25 \times T}{\Delta V_{pp}} = \frac{5 \times 0.25}{ {{f}} \times {{target}}\times10^{-3} }\,\text{s} = {{rcms:4}}\,\text{ms}$$

  Now the settling. After a step the gap to the new value shrinks as $e^{-t/RC}$, so the output has gone 99% of the way once $e^{-t/RC} = 0.01$. Take the logarithm of both sides and that's

  $$t = RC\ln 100 = 4.605 \times {{rcms:4}}\,\text{ms} \approx {{ts:3}}\,\text{ms}$$

  So in a single RC stage the ripple and the speed are tied together, and you can't buy one without paying in the other. There are two ways out. Doubling the PWM frequency halves both the $RC$ you need and the settling time. And a second RC stage cuts the ripple far more for the same delay. That's why practical PWM-to-analog converters run the PWM at tens of kilohertz and use two or more poles.
```

## Why the numbers disagree

Your measured $\tau$ and $f_c$ won't have matched the predictions exactly. It's tempting to blame the measurement, but there's something to ask first: how well did we know $R$ and $C$ to begin with? The value printed on a part is a promise with a margin on it, the part's [[component-tolerance]].

| Part | Typical tolerance |
|:--|:--:|
| Carbon-film resistor | ±5% |
| Electrolytic capacitor | ±20% |
| Ceramic capacitor | about ±10% |

Those are typical figures, and the part's markings or its datasheet give the real one. Since $\tau = RC$ and $f_c = 1/(2\pi RC)$ are both built from the two values, neither prediction can be any better than the parts are.

::::step[Explain the discrepancy]
Compare each measurement with its prediction, and decide whether the tolerances explain the difference.

:::sim[Simulate it]
Go back to the RC-charge simulator above, click C1 and set it to 82 µF, and then to 120 µF. Those are the standard values nearest to 100 µF ±20%. Re-run the charge each time (flip S1 to ground, give C1 time to empty, and flip it back) and time the climb to 3.16 V. It takes 0.82 s and 1.20 s. A capacitor straight out of the bag can land anywhere in that range without anything being wrong with it.
:::

:::bench[Check it]
Unplug the board. Take the 10 kΩ resistor out of the circuit and measure it with the meter. If your meter has a capacitance range, measure the 100 µF and 1 µF capacitors too, but discharge them first, by holding the 10 kΩ resistor across their legs for about five seconds (that's $5\tau$ for the 100 µF one).

Now work out $\tau$ and $f_c$ again from the values you measured, and compare them with what you saw. The agreement should be a good deal better. What's left comes from smaller things: the ADC's timing and quantization, the pin's own output resistance (tens of ohms, which is small next to 10 kΩ), and leakage in the electrolytic.

::measure{id="r-measured" label="Measured resistor" unit="kΩ"}

::measure{id="c-measured" label="Measured 100 µF capacitor (if your meter can)" unit="µF"}
:::
::::

```problem
id: tau-tolerance-band
level: 2
params:
  R: {choice: [4.7, 10, 22]}
  C: {choice: [47, 100, 220]}
  tr: {choice: [1, 5]}
  tc: {choice: [10, 20]}
derived:
  tnom: R * C
  tmax: tnom * (1 + tr / 100) * (1 + tc / 100)
  tmin: tnom * (1 - tr / 100) * (1 - tc / 100)
prompt: |
  An RC circuit is built from a ${{R}}\,\text{k}\Omega$ resistor with ±${{tr}}\%$ tolerance and a ${{C}}\,\mu\text{F}$ capacitor with ±${{tc}}\%$ tolerance. What is the largest time constant, in milliseconds, that parts within tolerance could give?
answer: tmax
unit: ms
tolerance: 0.01
hint: You get the largest $\tau$ when both parts are at the top of their bands.
solution: |
  Start from the nominal value, $\tau = {{R}} \times {{C}} = {{tnom}}\,\text{ms}$. Since $\tau$ is the product $RC$, it's largest when the resistor and the capacitor are both as large as their tolerances allow:

  $$\tau_{\max} = {{tnom}} \times (1 + {{tr}}\%) \times (1 + {{tc}}\%) = {{tmax:4}}\,\text{ms}$$

  The same argument with both parts at the bottom of their bands gives the smallest, ${{tmin:4}}\,\text{ms}$. Notice that for a product the percentage tolerances roughly add, and that it's the capacitor's that dominates.
```

```problem
id: explain-discrepancy
type: self
level: 2
prompt: |
  You predicted $\tau = 1.00\,\text{s}$ for 10 kΩ and 100 µF, and you measured $1.14\,\text{s}$. Your meter reads the resistor as 9.93 kΩ. In two or three sentences, say whether something is wrong and what the most likely explanation is. How would you confirm it?
rubric:
  - The resistor is within its ±5% band and slightly low, so it cannot explain a 14% increase
  - The capacitance must be about 1.14 s / 9.93 kΩ ≈ 115 µF, which is inside an electrolytic's typical ±20% band
  - Nothing is wrong; confirm by measuring the capacitor directly (capacitance meter) or by swapping in another capacitor
solution: |
  Nothing is wrong. Take the resistor first: it's 0.7% low, and a low resistor makes $\tau$ shorter, so it can't be behind a 14% increase. That leaves the capacitor. Since $\tau = RC$, it must be about $1.14\,\text{s} / 9.93\,\text{k}\Omega \approx 115\,\mu\text{F}$, which is 15% high and well inside the ±20% that's typical of electrolytics.

  To confirm it, measure the capacitor on a meter's capacitance range, or swap in another 100 µF part and see whether $\tau$ changes. And if a circuit's timing has to be right to better than 20%, don't trust an electrolytic with it: use a film or C0G ceramic capacitor, or calibrate.
```

:::recap
- The time constant is the time to reach 63.2% of the *actual* step, so measure it against the final level you measured.
- The corner frequency is where the output amplitude is 0.707 of the input. A linear filter multiplies each harmonic of a square wave by $|H|$ at that harmonic's frequency, which is why a square wave can stand in for a sine.
- PWM through an RC low-pass filter gives the average, $DV$, plus a ripple of about $V D(1-D)T/RC$. Lower ripple means a slower response, unless you raise the PWM frequency or add a second stage.
- A measurement that differs from its prediction by less than the parts' tolerances agrees with it. The electrolytic capacitor (±20%) usually dominates.
:::
