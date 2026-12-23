---
id: lab-imu
title: "Lab: Read an IMU"
summary: Wire up an inertial sensor, turn its raw counts into g and degrees per second, watch gravity move from one axis to another as you tilt it, and time the gyro's drift yourself.
kind: lab
minutes: 130
prereqs:
  - sensors
  - serial-buses
exercises:
  - sensors
  - digital-logic
  - probability-noise
  - oscillations
objectives:
  - Connect an I²C IMU, wake it and read its raw accelerometer and gyro registers
  - Choose a range, and convert raw counts to g and °/s with the scale factor that goes with it
  - Compute tilt from the accelerometer with atan2 and by integrating the gyro, and say when each can be trusted
  - Measure gyro bias and noise, explain the drift they cause, and work out how long to average before a flight
practice:
  - bytes-to-tilt
  - flip-calibration
  - time-on-the-pad
  - which-range
  - turned-a-right-angle
  - near-the-pivot
  - two-estimates
terms:
  - raw-counts
  - tilt-angle
notes: "SIM + BENCH LAB. Widget imu-bench (drag/slider tilt, shake, re-zero, subtract-bias toggle; serial monitor of
  raw counts; autos imu-tilt-30, imu-bias (5 s still), imu-drift-10 (gyro vs accel ≥ 10° with bias in),
  imu-drift-fixed (bias subtracted, 20 s, within 1°)). Bias is random per visit, 0.8–2.5 °/s either sign.
  Bench: MPU-6050 on a GY-521-style breakout, Arduino Uno/Nano class, I²C at 0x68. Simulator's gy reads −dθ/dt
  like a real MPU-6050 with +x tilted up. Leads into the complementary filter (estimation-filters).
  lab-servo-gimbal (e6) builds on this lab's wiring and sketch."
---

A phone, a camera drone and a hobby rocket's flight computer all carry the same few square millimeters of silicon: an accelerometer and a gyro, three axes of each, read over a serial bus. In [Flight Sensors](lesson:sensors) we worked out on paper what these sensors measure and how they go wrong. Now we're going to read one, in the simulator or on the bench or both, and catch it going wrong.

What we're after is the board's tilt, and we'll get it twice, once from each sensor. The two answers won't agree. One of them jitters, and it gets thrown all over the place whenever the board moves, but it always comes back to the right value. The other is smooth and follows every movement, and it slowly wanders off and never comes back. We'll measure why each one does what it does, in numbers, and those numbers are what the [complementary filter](lesson:estimation-filters) needs when it comes to combine the two.

You can do every step in the simulator alone. If you'd like to do it for real, the bench cards use an MPU-6050 on a common breakout board (it's often sold as a "GY-521") and an Arduino-class board. Other IMUs work the same way, and what changes is the register numbers.

## First contact

The first thing to know is that the chip doesn't hand us an acceleration. It hands us [[raw-counts]]: signed 16-bit integers, anywhere from $-32{,}768$ to $+32{,}767$, and it's up to us to know what one count is worth.

That depends on the range the chip is set to, because the chip stretches whatever range we pick across the whole 16 bits. The MPU-6050 wakes up with its accelerometer on $\pm 2\,g$, so $2\,g$ lands on 32,768 counts and one $g$ is $32{,}768/2 = 16{,}384$ counts. Its gyro wakes up on $\pm 250\,^\circ/\text{s}$, and the same division gives $32{,}768/250 \approx 131$ counts for each $^\circ/\text{s}$. So we divide an accelerometer reading by 16,384 to get $g$, and a gyro reading by 131 to get degrees per second. Pick a wider range and the same 65,536 steps have more ground to cover, so each count is worth more and the divisor gets smaller.

::::step[Wire the breakout]
:::sim[In the simulator]
The virtual board below is already wired, so there's nothing to connect. The serial monitor beside it shows what a sketch would print ten times a second, which is the six raw readings $a_x, a_y, a_z, g_x, g_y, g_z$ in counts, and below that you'll find three of them, $a_x$, $a_z$ and $g_y$, converted to $g$ and $^\circ/\text{s}$. Leave the board level for now and just watch. The numbers won't hold still, even though the board does, and that flicker is the sensor's noise.

::widget{name="imu-bench"}
:::

:::bench[On the bench]
You'll need an MPU-6050 breakout (a GY-521 or something like it), an Arduino Uno or Nano (or any Arduino-compatible board), four jumper wires and a USB cable. Leave the USB cable unplugged while you wire it up like this.

| Breakout pin | Arduino Uno / Nano | Notes |
|---|---|---|
| VCC | 5V | only if your breakout has an on-board 3.3 V regulator (most GY-521 boards do); otherwise 3.3V |
| GND | GND | |
| SCL | A5 (or the pin marked SCL) | I²C clock |
| SDA | A4 (or the pin marked SDA) | I²C data |
| AD0 | leave unconnected | pulled low on most boards → address 0x68; tie to 3.3V, never 5V, for 0x69 |
| INT, XDA, XCL | leave unconnected | not used here |

If your board isn't an Uno or a Nano, use whichever pins its documentation calls SDA and SCL.
:::

:::warning[3.3 V and 5 V]
The MPU-6050 chip itself mustn't see more than about 3.5 V on its supply. A breakout *with* a regulator can take 5 V on VCC, because the regulator drops it to 3.3 V before it reaches the chip, but a bare chip or a breakout without a regulator can't. So before you plug anything in, look for the regulator on the board (a small black part with three or five legs), or check the seller's listing.

The two bus lines are less tidy. The breakout's I²C pull-ups go to 3.3 V, which is a little below the 3.5 V that the Uno's I²C pins are guaranteed to read as a high, and meanwhile the Arduino's own weak internal pull-ups are tugging the lines toward 5 V. A GY-521 on an Uno usually works anyway. If you want to do it properly, use a 3.3 V microcontroller or put an I²C level shifter in between.

And never wire anything while the board is powered.
:::
::::

::::step[Wake the chip and read raw counts]
:::sim[In the simulator]
With the board level, find $a_z$ in the serial monitor. We just worked out that one $g$ is 16,384 counts, and a board sitting still feels one $g$ pointing up, so $a_z$ should be hovering near $+16{,}384$. It won't be exactly that, because the sensor has a bias and some noise, and you're looking at both. Write down a typical value.
:::

:::bench[On the bench]
Upload the sketch below. It's illustrative Arduino C++ for an MPU-6050, and its register numbers come from that chip's register map, so if your part is a different one, check its numbers. Then open the Serial Monitor or the Serial Plotter at 115,200 baud and leave the board flat with the chip facing up.

```cpp
// Illustrative: read an MPU-6050 at I2C address 0x68, print raw counts.
#include <Wire.h>
const int MPU = 0x68;
int16_t ax, ay, az, gx, gy, gz;

int16_t read16() {                       // registers are high byte first
  uint8_t hi = Wire.read(), lo = Wire.read();
  return (int16_t)((hi << 8) | lo);      // two's complement
}

void readAll() {
  Wire.beginTransmission(MPU);
  Wire.write(0x3B);                      // ACCEL_XOUT_H: the first of
                                         // 14 data registers
  Wire.endTransmission(false);           // repeated START, keep the bus
  Wire.requestFrom(MPU, 14);
  ax = read16(); ay = read16(); az = read16();
  read16();                              // temperature, unused
  gx = read16(); gy = read16(); gz = read16();
}

void setup() {
  Serial.begin(115200);
  Wire.begin();
  Wire.beginTransmission(MPU);
  Wire.write(0x6B);                      // PWR_MGMT_1
  Wire.write(0x00);                      // clear SLEEP (set at power-up)
  Wire.endTransmission();
  Wire.beginTransmission(MPU);
  Wire.write(0x75);                      // WHO_AM_I
  Wire.endTransmission(false);
  Wire.requestFrom(MPU, 1);
  Serial.print("WHO_AM_I = 0x");
  Serial.println(Wire.read(), HEX);      // expect 68
}

void loop() {
  readAll();
  Serial.print(ax); Serial.print(',');
  Serial.print(ay); Serial.print(',');
  Serial.print(az); Serial.print(',');
  Serial.print(gx); Serial.print(',');
  Serial.print(gy); Serial.print(',');
  Serial.println(gz);
  delay(10);
}
```

The first line it prints should be `WHO_AM_I = 0x68`, which is the chip telling us its name. Some clone chips report a different value and otherwise work fine. If you get `0xFFFFFFFF` (that's −1, which is what `Wire.read()` returns when no byte arrived), or nothing at all, the chip didn't answer, and the first thing I'd check is whether SDA and SCL are swapped.

After that come the readings. With the board flat and still, $a_z$ should be near $+16{,}384$ and $a_x$ and $a_y$ near zero, each within a few hundred counts of where it ought to be (the datasheet allows an offset of about $\pm 50\,\text{m}g$ on $x$ and $y$, which is roughly $\pm 800$ counts, and $\pm 80\,\text{m}g$ on $z$). The gyro readings sit near zero too, but not at it. They're typically a few hundred counts off, and that offset is going to matter a great deal later on.

::measure{id="az-flat" label="az with the board flat and still" unit="counts"}
:::

One thing about how that sketch reads. It doesn't ask for the six values one at a time. It names register 0x3B once and then asks for 14 bytes in a single I²C transaction, and the chip steps through its registers by itself as the bytes go out: three accelerometer values, the temperature, three gyro values, two bytes each. That's the burst read we timed in [the serial buses lesson](lesson:serial-buses).
::::

```problem
id: counts-to-units
level: 1
quick: true
params:
  n: {range: [-30000, 30000], step: 100}
cases:
  - {rng: 2, lsb: 16384}
  - {rng: 4, lsb: 8192}
  - {rng: 8, lsb: 4096}
  - {rng: 16, lsb: 2048}
derived:
  val: n / lsb
prompts:
  - |
    An accelerometer is set to its $\pm{{rng}}\,g$ range, and its output is 16 bits. It reports a raw reading of ${{n}}$ counts. What's that reading in $g$?
  - |
    A 16-bit accelerometer register holds ${{n}}$, and the chip is on its $\pm{{rng}}\,g$ range. Convert the reading to $g$.
answer: val
unit: g
tolerance: 0.01
hint: The chip stretches $\pm{{rng}}\,g$ across the full 16-bit range, $\pm 32{,}768$ counts. How many counts does that make one $g$?
solution: |
  First we need to know what one $g$ is worth in counts. The range $\pm{{rng}}\,g$ is stretched across $\pm 32{,}768$ counts, so the scale factor is $32{,}768 / {{rng}} = {{lsb}}$ counts per $g$. Dividing the reading by that gives

  $$\frac{ {{n}} }{ {{lsb}} } = {{val:4}}\,g$$
```

## Tilt from gravity

Hold the board still and the accelerometer reads one $g$ pointing up. Up, not down, because what it measures is [[specific-force]]: it can't feel gravity itself, and what it does feel is the table pushing back.

Now tilt the board by an angle $\theta$ about its $y$ axis, so that the $+x$ end comes up. What does the chip report? Nothing about the push has changed. It's still one $g$ and still straight up. What has changed is that the board's own axes have turned underneath it, and the chip can only report the push as components along those axes.

::figure[The board tilted by θ about its y axis. At rest the accelerometer reads 1 g straight up (in color), and the board's own axes see that reading split into g sin θ along x and g cos θ along z. The circled cross is the y axis, pointing into the page.]{src="figures/lab-imu-tilt.svg" alt="A circuit board tilted up by angle θ from level, its x axis along the board and z axis normal to it, y into the page; a vertical 1 g arrow from the chip resolves into g sin θ along x and g cos θ along z."}

The drawing has the geometry. The vertical $1g$ arrow is the hypotenuse of a right triangle whose two sides lie along the board's $x$ and $z$ axes. We need one angle of that triangle. The board is tipped $\theta$ away from level, and the $z$ axis sticks straight out of the board, so $z$ is tipped the same $\theta$ away from vertical. That makes $\theta$ the angle between the $1g$ arrow and the $z$ axis, and so the side along $z$ gets the cosine and the side along $x$ gets the sine:

$$a_x = g\sin\theta, \qquad a_z = g\cos\theta$$

Try it on the two cases we know. Level, $\theta = 0$, and all of the push is along $z$, which is what the last step showed. Stood on its edge, $\theta = 90^\circ$, and all of it is along $x$. In between, gravity moves gradually out of one axis and into the other.

We have two readings and we want one angle. Divide the first by the second, and $g$ cancels:

$$\frac{a_x}{a_z} = \frac{g\sin\theta}{g\cos\theta} = \tan\theta$$

So the [[tilt-angle]] is the angle whose tangent is $a_x/a_z$. In code we don't write $\arctan(a_x/a_z)$, though. We write

$$\theta_{\text{acc}} = \operatorname{atan2}(a_x, a_z)$$

because `atan2` takes the two numbers separately, and that lets it get the quadrant right from their signs and saves it from dividing by zero at $90^\circ$, where $a_z = 0$.

There's something neat in that division. When $g$ canceled, the scale factor went with it, since both readings carry the same 16,384 counts per $g$. So we can hand the raw counts straight to `atan2` and never convert them at all.

```problem
id: predict-counts-at-tilt
level: 2
quick: true
params:
  th: {range: [10, 80], step: 5}
derived:
  axc: round(16384 * sind(th), 0)
  azc: 16384 * cosd(th)
prompt: |
  Work this out before you tilt the board. An ideal MPU-6050 on its $\pm 2\,g$ range (16,384 counts per $g$) is held still, tilted ${{th}}^\circ$ about its $y$ axis with $+x$ raised. What raw $a_x$ should it report, in counts? (Ignore bias and noise.)
answer: axc
unit: counts
tolerance: 0.01
hint: The one $g$ splits between the two axes, $a_x = g\sin\theta$ and $a_z = g\cos\theta$, and one $g$ is 16,384 counts.
solution: |
  The $x$ axis gets the sine share of the one $g$, and one $g$ is 16,384 counts, so

  $$a_x = 16{,}384 \times \sin {{th}}^\circ = {{axc:int}}\ \text{counts}$$

  The $z$ axis gets the cosine share, $a_z = 16{,}384 \times \cos {{th}}^\circ = {{azc:int}}$ counts. We can check the pair by running them back through the tilt formula: $\operatorname{atan2}({{axc:int}}, {{azc:int}}) = {{th}}^\circ$, the angle we started with.
```

::::step[Tilt to 30°]{auto="imu-tilt-30"}
:::sim[In the simulator]
Drag either end of the board, or use the slider, until it's tilted to about $30^\circ$, then let go and keep it still for a second. The step checks itself off when the *accelerometer's* tilt reads $30 \pm 1.5^\circ$ (in either direction). Now look at the serial monitor and see how close the counts come to what $a_x = g\sin\theta$ and $a_z = g\cos\theta$ predict at $30^\circ$: $8{,}192$ and about $14{,}190$.

Then compare the accelerometer's tilt with the true tilt, which is printed under the board. The jitter averages away over a second or so, and if a steady difference is left after that, it's the accelerometer's own bias showing up as an angle. How big it is depends on where the board is pointing. With this board level it's about $0.7^\circ$, and at $30^\circ$ it's almost nothing, because there the offsets on $x$ and $z$ happen to cancel.
:::

:::bench[On the bench]
We need the breakout propped at $30^\circ$, and the easy way is to tape it to a book, lean the book, and set the angle with a protractor or with a phone's level app laid on the book. Then change the sketch so it prints the tilt. In `loop()`, take out the `Serial.print` statements after `readAll()` and put these two lines in their place, so that the angle isn't buried among the raw counts:

```cpp
float thetaA = atan2((float)ax, (float)az) * 180.0 / PI;  // degrees
Serial.println(thetaA);
```

You should see a value within a degree or two of $30^\circ$, jittering by a few tenths of a degree. If it reads about $-30^\circ$, you've raised the $-x$ end. The arrow printed on the breakout shows which way $+x$ points.

::measure{id="tilt-acc-30" label="Accelerometer tilt with the board propped at 30°" unit="°"}
:::
::::

:::think
So far the board has been sitting still. Now shake it (press the **Shake for 2 s** button, or tap the table under the breakout), and then tilt it quickly back and forth, and keep your eye on the accelerometer tilt while you do. What is the accelerometer measuring during the shake? And why does a fast turn throw it off even when nothing is shaking?

---

It's measuring what it always measures, the specific force. But the push that holds the board up against gravity is no longer the only thing in it. The board is now accelerating, and the push that accelerates it goes into the reading too. Shake it sideways at 0.5 $g$ and 0.5 $g$ gets added to $a_x$, which swings the computed "tilt" by tens of degrees while the board has hardly tilted at all.

Turning does the same thing more quietly. The chip isn't sitting on the pivot. It's some distance $r$ out from it, so when the board turns the chip is carried around an arc, and it feels a tangential acceleration $r\ddot\theta$ whenever the turn speeds up or slows down and a centripetal acceleration $r\dot\theta^2$ for as long as it's turning.

The tilt formula, $\theta_{\text{acc}} = \operatorname{atan2}(a_x, a_z)$, has an assumption built into it, which is that the only specific force on the board is the one holding it up against gravity. That's true while the board isn't accelerating, and only then.
:::

There's one more way for the accelerometer tilt to be wrong, and this one is there even when the board is perfectly still. You met it at $30^\circ$: each axis has a small constant offset, and the offsets turn up as an angle whose size depends on where the board is pointing. Let's see how. Say the $x$ axis always reads too high by $b_x$ and the $z$ axis by $b_z$, both as fractions of a $g$, so that a still board reports $a_x = g(\sin\theta + b_x)$ and $a_z = g(\cos\theta + b_z)$.

:::think
How far off is $\theta_{\text{acc}} = \operatorname{atan2}(a_x, a_z)$, in radians? The offsets are a few hundredths at most, so keep only what's proportional to $b_x$ or $b_z$ and drop anything smaller.

```formula
lhs: \theta_{\text{acc}} - \theta
answer: bx * cos(theta) - bz * sin(theta)
vars: [bx, bz, theta]
symbols: {bx: b_x, bz: b_z, theta: \theta}
catch:
  - answer: bx * cos(theta) + bz * sin(theta)
    say: Check one sign. If z reads too high, does the board look more tilted or less?
  - answer: bx * sin(theta) + bz * cos(theta)
    say: That's how much longer the arrow gets. You want how far it turns.
  - answer: bx
    say: That's right for a level board. What happens to it as the board tips?
```

---

You can differentiate the arctangent, but a picture is quicker. The true reading is an arrow one $g$ long, making an angle $\theta$ with the $z$ axis. The offsets move its tip by a small step, $b_x$ along $x$ and $b_z$ along $z$. The part of that step that lies along the arrow only makes it longer. The part at right angles to it turns it, and since the arrow has length 1, that part is the angle in radians.

The direction at right angles to the arrow, on the side where $\theta$ increases, has components $\cos\theta$ along $x$ and $-\sin\theta$ along $z$. So

$$\theta_{\text{acc}} - \theta \approx b_x\cos\theta - b_z\sin\theta$$

Level, only $b_x$ matters, and stood on edge, only $b_z$ does. In between the two can work against each other. The simulated board has $b_x = 0.012$ and $b_z = 0.020$. That's $0.012\,\text{rad} \approx 0.7^\circ$ when it's level, and at $30^\circ$ it's $0.0104 - 0.0100$, which is next to nothing.
:::

So a single check at one angle can make a poor accelerometer look perfect. To calibrate it we need the offset of each axis separately.

```problem
id: flip-calibration
level: 3
params:
  bmg: {range: [-60, 60], step: 2}
  sf: {range: [-3, 3], step: 0.1}
derived:
  rp: round(16384 * (1 + sf / 100) + 16.384 * bmg, 0)
  rm: round(-16384 * (1 + sf / 100) + 16.384 * bmg, 0)
  half: (rp - rm) / 2
  sfe: 100 * (half / 16384 - 1)
  bias: 1000 * (rp + rm) / 2 / 16384
prompt: |
  To calibrate one axis of an accelerometer, we hold it still pointing straight up and then straight down. On the $\pm 2\,g$ range (nominally 16,384 counts per $g$) it reads ${{rp}}$ counts pointing up and ${{rm}}$ counts pointing down. What's its scale-factor error, in percent? (Positive means it reads too high.)
answer: sfe
unit: "%"
abs: 0.05
hints:
  - We know the true inputs exactly. They're $+1g$ and $-1g$. Write each reading as gain times input plus bias.
  - Subtract the two readings and the bias drops out, so half the difference is the gain. Add them and the gain drops out, so half the sum is the bias.
solution: |
  The axis has a gain $k$, in counts per $g$, and a bias $b$, in counts, and each reading is $k \cdot (\pm 1\,g) + b$. So pointing up it reads $r_+ = k + b$ and pointing down it reads $r_- = -k + b$. Subtract the second from the first and the bias cancels, leaving $2k$:

  $$k = \frac{r_+ - r_-}{2} = \frac{ {{rp}} - ({{rm}}) }{2} = {{half:.1f}}\ \text{counts per } g$$

  The nominal figure is 16,384, so the scale-factor error is $({{half:.1f}}/16{,}384 - 1) \times 100\% = {{sfe:2}}\%$.

  If we add the two readings instead, it's the gain that cancels, and the bias is $(r_+ + r_-)/2$ counts, which comes to ${{bias:3}}\,\text{m}g$. That's why the flip is worth the trouble. Two orientations give us two equations for the two unknowns, so we get both of them, and a sensor sitting still in one orientation can't tell a bias from a gain error.
```

```problem
id: bytes-to-tilt
level: 2
params:
  th: {range: [100, 165], step: 1}
  ox: {range: [-300, 300], step: 7}
  oy: {range: [-400, 400], step: 9}
  oz: {range: [-300, 300], step: 11}
derived:
  nx: round(16384 * sind(th) + ox)
  nz: round(16384 * cosd(th) + oz)
  uy: if(oy < 0, 65536 + oy, oy)
  uz: 65536 + nz
  xh: floor(nx / 256)
  xl: nx - 256 * xh
  yh: floor(uy / 256)
  yl: uy - 256 * yh
  zh: floor(uz / 256)
  zl: uz - 256 * zh
  tilt: deg(atan2(nx, nz))
  wrong: deg(atan(nx / nz))
  naive: deg(atan(nx / uz))
prompt: |
  This one is half done, and you finish it.

  You've written your own code to read the MPU-6050, and the tilt it prints makes no sense. So you put a logic analyzer on SDA and catch the start of a burst that begins at `ACCEL_XOUT_H`. The board is propped up and still. These are the first six data bytes, in decimal and in the order they arrived:

  | 1st | 2nd | 3rd | 4th | 5th | 6th |
  |:--:|:--:|:--:|:--:|:--:|:--:|
  | {{xh}} | {{xl}} | {{yh}} | {{yl}} | {{zh}} | {{zl}} |

  **First,** each reading is two bytes, the high one first, and $a_x$ comes first. A high byte counts in steps of 256, so

  $$a_x = 256 \times {{xh}} + {{xl}} = {{nx}}\ \text{counts}$$

  **Second,** the last pair is $a_z$. Put it together the same way, and then ask what kind of number the register holds.

  **Third,** find the tilt your code should have printed, in degrees.
answer: tilt
unit: °
abs: 0.6
hints:
  - The register is a signed 16-bit number, and the largest it can hold is 32,767.
  - With both readings in hand, look at their signs. Which quadrant is the board in?
solution: |
  The last pair makes $256 \times {{zh}} + {{zl}} = {{uz}}$. That's more than 32,767, which a signed 16-bit register can't hold, so it's a negative number in [two's complement](lesson:digital-logic) and we take off 65,536:

  $$a_z = {{uz}} - 65{,}536 = {{nz}}\ \text{counts}$$

  The scale factor cancels, so the counts can go straight into the tilt formula:

  $$\theta_{\text{acc}} = \operatorname{atan2}({{nx}},\ {{nz}}) \approx {{tilt:4}}^\circ$$

  A negative $a_z$ says the chip is facing partly downward, so an angle past $90^\circ$ is what we should get. There are two easy ways for the code to go wrong here. Leave out the conversion to a signed number and it prints ${{naive:3}}^\circ$. Use a plain arctangent of $a_x/a_z$ and it prints ${{wrong:3}}^\circ$, because dividing throws away the signs of the two readings.
```

```problem
id: which-range
level: 2
cases:
  - {q: 2.4, vib: 1}
  - {q: 2.7, vib: 0.5}
  - {q: 3.1, vib: 1.5}
  - {q: 3.4, vib: 1}
  - {q: 3.6, vib: 1}
  - {q: 5.9, vib: 1}
  - {q: 7.1, vib: 1.5}
  - {q: 7.8, vib: 1}
  - {q: 7.2, vib: 1.5}
  - {q: 10, vib: 1}
params:
  mb: {range: [2, 9], step: 0.5}
  mp: {range: [0.5, 2.5], step: 0.25}
derived:
  m0: mb + mp
  F: round(q * 9.81 * mb, -1)
  fg: F / mb / 9.81
  peak: fg + vib
  rng: if(peak < 4, 4, if(peak < 8, 8, 16))
  smaller: rng / 2
  lsb: 32768 / rng
  n: lsb * sind(1)
require:
  - abs(peak - 4) > 0.3
  - abs(peak - 8) > 0.5
  - F / m0 / 9.81 > 1.6
prompt: |
  An MPU-6050 is going to fly in a small rocket, with its $z$ axis along the body. The motor gives a steady ${{F}}\,\text{N}$ until it burns out. The rocket has a mass of ${{m0}}\,\text{kg}$ at liftoff and ${{mb}}\,\text{kg}$ at burnout, and in earlier flights the motor's vibration has added up to ${{vib}}\,g$ either way along the body. Neglect drag, which only makes the reading smaller.

  The chip can be set to $\pm 2$, $\pm 4$, $\pm 8$ or $\pm 16\,g$, and the setting is the same for all three axes. The flight record mustn't be clipped. Before launch, the same chip at the same setting will be used to check that the rocket is standing upright on its rail, and for that you'd like the finest reading you can get.

  Choose the range. By how many counts will $a_x$ change when the rocket leans over by $1^\circ$ from upright?
answer: n
unit: counts
tolerance: 0.03
hints:
  - What does an accelerometer on a climbing rocket feel, and when in the burn is it largest?
  - The range that holds the largest reading fixes how many counts make one $g$. How much of the one $g$ moves onto the $x$ axis at $1^\circ$?
solution: |
  Two jobs pull against each other. The flight wants a wide range so that nothing clips, and the check on the rail wants a narrow one so that each count is small. The flight has to win, so find its largest reading and take the narrowest range that holds it.

  An accelerometer reads [specific force](lesson:sensors), which here is thrust over mass. Gravity doesn't get subtracted. The thrust is steady and the mass falls, so the peak comes at burnout:

  $$\frac{F}{m} = \frac{ {{F}} }{ {{mb}} \times 9.81} \approx {{fg:3}}\,g$$

  and the vibration can take it to about ${{peak:3}}\,g$. The $\pm{{smaller}}\,g$ setting would clip that, so it has to be $\pm{{rng}}\,g$, which gives $32{,}768/{{rng}} = {{lsb}}$ counts per $g$.

  On the rail the chip feels one $g$ along the body, and a lean of $1^\circ$ puts $\sin 1^\circ$ of it on the $x$ axis:

  $${{lsb}} \times \sin 1^\circ \approx {{n:3}}\ \text{counts}$$

  That's plenty to see, so the coarser range costs the rail check nothing that matters. What would spoil it is the offset on $x$. The data sheet allows $50\,\text{m}g$, which looks like a lean of about $3^\circ$, so I'd calibrate that out first by flipping the chip.
```

```problem
id: near-the-pivot
level: 3
params:
  A: {range: [3, 8], step: 1}
  f: {range: [0.4, 1.2], step: 0.1}
  d: {choice: [0.5, 1, 1.5, 2]}
derived:
  w: 2 * pi * f
  al: w^2 * rad(A)
  room: cosd(A) * tand(A + d) - sind(A)
  r: 100 * 9.81 * room / al
  ex: rad(d)
  rm: 9.81 * rad(d) / al
require: [r > 3, r < 60]
prompt: |
  Before its first flight a rocket is hung on a horizontal pivot through its center of mass, and an actuator rocks it to and fro to try out the controls. The tilt follows a sine wave, reaching ${{A}}^\circ$ either side of upright, at ${{f}}\,\text{Hz}$. For this test the tilt is taken from an accelerometer alone. The IMU sits on the rocket's long axis, somewhere above the pivot, with $x$ across the body and $z$ along it.

  Leave out bias and noise. What's the farthest above the pivot the IMU can be, in centimeters, if its tilt must never be wrong by more than ${{d}}^\circ$? Take $g = 9.81\,\text{m/s}^2$.
answer: r
unit: cm
tolerance: 0.05
hints:
  - The IMU is being carried to and fro along an arc. In which direction is it accelerated, and at which point of the swing is that largest?
  - At the end of the swing the angular acceleration has size $(2\pi f)^2$ times the amplitude in radians.
  - A sideways acceleration $a$ turns up on the $x$ axis on top of the reading that gives the tilt. How much of a $g$ makes an error of ${{d}}^\circ$?
solution: |
  Without the rocking the tilt would be right, so what spoils it has to be the IMU's own acceleration. It's carried along an arc of radius $r$ around the pivot, and at the end of each swing it's stopped and sent back. That's where the angular acceleration is largest. For a [sine wave](lesson:oscillations) it's $\omega^2$ times the amplitude:

  $$\ddot\theta = (2\pi \times {{f}})^2 \times {{A}} \times \frac{\pi}{180} \approx {{al:3}}\,\text{rad/s}^2$$

  The push that does this, $r\ddot\theta$ on each kilogram, points along $x$, back toward upright, and so does the $x$ axis's share of the push that holds the rocket up. So the accelerometer reads too much tilt. (There's no centripetal part at that moment, because the rocket has stopped turning.) Near upright an extra $a$ on the $x$ axis turns the tilt by about $a/g$ radians, so

  $$\frac{r\,\ddot\theta}{g} \le {{d}}^\circ = {{ex:3}}\,\text{rad} \qquad\Longrightarrow\qquad r \le \frac{9.81 \times {{ex:3}} }{ {{al:3}} } \approx {{rm:3}}\,\text{m}$$

  Working it through the arctangent without the small-angle step gives ${{r:3}}\,\text{cm}$, near enough the same. That isn't much room on a rocket meters long, and the limit shrinks with the square of the frequency. It's one reason a flight computer wants its IMU close to the center of mass, and one more reason not to steer by the accelerometer alone.
```

## The gyro and its bias

The gyro can't tell us the angle. All it knows is how fast the angle is changing, in degrees per second, and to get a tilt out of that we have to add it up.

Here's how. The sketch takes a reading every hundredth of a second or so, and over a time that short the rate hardly changes, so we pretend it doesn't change at all. Then during that interval the angle moves by the rate times the interval: at $20\,^\circ/\text{s}$ for $0.01\,\text{s}$, that's $0.2^\circ$. We add that small step to the angle we had, take the next reading, and do it again:

$$\theta_{\text{gyro}} \leftarrow \theta_{\text{gyro}} - g_y\,\Delta t$$

Here $g_y$ is the $y$ gyro's reading in $^\circ/\text{s}$ and $\Delta t$ is the time since the last sample, in seconds. Adding up a lot of small rate-times-time steps is an integral, the integral of the rate, done by the rectangle rule. Notice that it needs something the accelerometer's formula didn't, an angle to start from, because the gyro only ever tells us about changes.

And there's a minus sign in there, where you'd expect a plus.

:::think
Where does the minus sign come from? When the board's $+x$ end is raised toward $+z$, which axis is that a rotation about, by the right-hand rule?

---

Curl the fingers of your right hand from $+z$ toward $+x$ and your thumb points along $+y$. So a positive rotation about $y$ carries $+z$ toward $+x$. In the drawing of the tilted board, where the $y$ axis points into the page, that's clockwise.

Raising the $+x$ end goes the other way. It carries $+x$ toward $+z$, counterclockwise as drawn, which is a rotation about $-y$. We chose to call $\theta$ positive when $+x$ is up, so while $\theta$ is increasing the $y$ gyro reads a negative rate, $g_y = -\dot\theta$, and the update has to subtract it to make the angle go up.

That's the algebra, and on a real board I wouldn't trust it over a test. Tilt the board slowly and see whether the two estimates move the same way. If they don't, flip the sign in the code.
:::

::::step[Measure the gyro bias]{auto="imu-bias"}
:::sim[In the simulator]
A board that isn't turning should give a gyro reading of zero, and you've already seen that it doesn't. Let's find out how far off it is. Set the board level (or at any angle, since it makes no difference to a gyro) and keep it perfectly still for 5 s. The readout **Measured gyro bias** fills in with the average of $g_y$ over that still period. The panel under the serial monitor shows something else, the standard deviation of the gyro and accelerometer readings, which is how much they scatter about their averages. That's their noise, and you can predict its size from the datasheet with the rule from [Flight Sensors](lesson:sensors): the rms noise is the noise density times the square root of the bandwidth. The board is given a new bias every time you visit, so these numbers are your own.

::measure{id="gyro-bias" label="Measured gyro bias (gy, still)" unit="°/s"}

::measure{id="gyro-noise" label="Gyro noise σ (still)" unit="°/s"}
:::

:::bench[On the bench]
We'll have the sketch measure its own bias each time it starts. Add `float biasGy = 0;` near the top, beside the other globals, so that `loop()` can use it later, and put the following at the end of `setup()`. It takes 500 readings of the still gyro, averages them and converts the average to degrees per second. Upload it, and don't touch the table while it runs:

```cpp
long sum = 0;
for (int i = 0; i < 500; i++) { readAll(); sum += gy; delay(5); }
biasGy = sum / 500.0 / 131.0;            // °/s, on the ±250 °/s range
Serial.print("gyro y bias = "); Serial.println(biasGy, 3);
```

On a consumer part the bias comes out somewhere from about $0.1$ to a few $^\circ/\text{s}$ (the MPU-6050 datasheet allows up to $\pm 20\,^\circ/\text{s}$). It's different on each axis, and it's slightly different each time you power the chip up, which is why we measure it at every start and don't just type a number into the code. For the noise, have `loop()` print `az` instead of the tilt for a moment, copy a few hundred still $a_z$ readings from the Serial Monitor into a spreadsheet and take their standard deviation.

::measure{id="gyro-bias-bench" label="Bench: gyro y bias" unit="°/s"}

::measure{id="accel-noise-bench" label="Bench: σ of az, still" unit="counts"}
:::
::::

```problem
id: predict-accel-noise
level: 2
params:
  bw: {choice: [260, 184, 94, 44, 21]}
derived:
  sug: 400 * sqrt(bw)
  smg: 0.4 * sqrt(bw)
  scounts: 0.0004 * sqrt(bw) * 16384
prompt: |
  The MPU-6050 datasheet gives the accelerometer a noise density of $400\,\mu g/\sqrt{\text{Hz}}$. Suppose its digital low-pass filter is set to a bandwidth of ${{bw}}\,\text{Hz}$. What standard deviation should we expect in a still $a_z$ reading on the $\pm 2\,g$ range, in counts?
answer: scounts
unit: counts
hints:
  - The rms noise is the noise density times the square root of the bandwidth, $\sigma = (\text{noise density}) \times \sqrt{\text{bandwidth}}$.
  - That gives you the noise in $g$. Turn it into counts at 16,384 counts per $g$.
solution: |
  The noise is spread evenly over frequency, so how much of it we see depends on how wide a band the filter lets through. The rms noise is the density times the square root of the bandwidth:

  $$\sigma = 400\,\mu g/\sqrt{\text{Hz}} \times \sqrt{ {{bw}}\,\text{Hz} } = {{sug:4}}\,\mu g = {{smg:4}}\,\text{m}g$$

  In counts that's ${{smg:4}}\times10^{-3} \times 16{,}384 = {{scounts:3}}$ counts. On the MPU-6050 the filter is off by default, which leaves about 260 Hz of bandwidth. Setting it lower quiets the output, and what you pay for the quiet is lag. Don't be surprised if your own board is a little noisier than this, because the datasheet's figure is a typical one and real boards often do worse.
```

::::step[Watch the gyro drift]{auto="imu-drift-10"}
:::sim[In the simulator]
Now let's see what that bias does when we integrate it. Leave **Subtract measured bias** off. Press **Re-zero gyro angle**, which gives the gyro its starting angle by setting it equal to the accelerometer's, and then keep the board still. The board isn't moving, and the gyro angle moves anyway. Time how long it takes to wander $10^\circ$ away from the accelerometer angle. The step checks itself off when it gets there.

Then tilt the board around a little. The gyro angle follows every movement smoothly, with none of the accelerometer's jitter, and it's wrong the whole time by an offset that keeps growing.

::measure{id="drift-time" label="Time for the gyro angle to drift 10°" unit="s"}
:::

:::bench[On the bench]
Replace `loop()` with the version below, which computes both tilts and prints them side by side. In this step we want to see the bias at work, so it has to stay in the readings. Add the line `biasGy = 0;` at the very end of `setup()`, after the averaging, to throw the measured value away for now:

```cpp
float thetaG = 0;                        // gyro tilt, degrees
unsigned long last = 0;

void loop() {
  readAll();
  unsigned long now = micros();
  float dt = (last == 0) ? 0 : (now - last) * 1e-6;
  last = now;
  float thetaA = atan2((float)ax, (float)az) * 180.0 / PI;
  float rate = gy / 131.0 - biasGy;      // °/s
  thetaG -= rate * dt;                   // minus: +x up turns about -y
  Serial.print(thetaA); Serial.print(','); Serial.println(thetaG);
  delay(10);
}
```

The sketch starts the gyro angle at zero, so start with the board flat and still and the two angles will begin together. Plot both in the Serial Plotter and time how long $\theta_{\text{gyro}}$ takes to drift $10^\circ$. You can predict the answer from the last step. A constant bias $b$ integrates to an angle error $\delta\theta = b\,t$, as we found in [Flight Sensors](lesson:sensors), so the time should be roughly $10^\circ$ divided by the bias you measured.

::measure{id="drift-time-bench" label="Bench: time to drift 10°" unit="s"}
:::
::::

```problem
id: drift-time
level: 1
params:
  counts: {range: [60, 400], step: 5}
  lim: {choice: [5, 10, 20]}
derived:
  b: counts / 131
  t: lim / b
prompt: |
  An MPU-6050 on its $\pm 250\,^\circ/\text{s}$ range is sitting still, and it reads $g_y = {{counts}}$ counts on average. If we integrate that reading without subtracting the bias, how long does the angle take to drift ${{lim}}^\circ$, in seconds?
answer: t
unit: s
hint: The chip is still, so the whole reading is bias. First convert it to $^\circ/\text{s}$ at 131 counts per $^\circ/\text{s}$.
solution: |
  The chip isn't turning, so everything it reads is bias, and in real units that's ${{counts}}/131 = {{b:3}}\,^\circ/\text{s}$. A rate error that stays constant integrates to an angle error that grows in a straight line, $\delta\theta = b\,t$. We want the time at which that reaches ${{lim}}^\circ$, so we divide the angle by the rate:

  $$t = \frac{ {{lim}}^\circ }{ ({{counts}}/131)\,^\circ/\text{s} } = {{t:3}}\,\text{s}$$
```

::::step[Subtract the bias]{auto="imu-drift-fixed"}
:::sim[In the simulator]
We know the bias, so let's take it out. Switch on **Subtract measured bias** (you need to have measured it first). This re-zeroes the gyro angle, and from then on what gets integrated is $g_y - b$, the reading with the measured bias $b$ removed. Keep the board still for 20 s. The step checks itself off if the gyro angle is still within $1^\circ$ of the accelerometer angle at the end.

Don't stop there, though. Keep watching for a minute or two and you'll see the gyro angle start to creep away again, by half a degree or so. The simulated bias wanders slowly, as a real one does with temperature and time. The simulator goes on measuring it for as long as the board is still, but an average over the last half minute is always a little out of date.

::measure{id="residual-drift" label="Gyro − accelerometer angle after 60 s with the bias subtracted" unit="°"}
:::

:::bench[On the bench]
Delete the `biasGy = 0;` line from the end of `setup()`, so that the averaging above it gets to set the bias after all. Upload with the board flat and still, and leave it still for a minute. The drift should fall by one or two orders of magnitude, to a degree or less per minute where before it was tens of degrees.

Then warm the breakout with your fingers for half a minute. The bias shifts with temperature, the value we measured at startup no longer fits, and you can watch the drift come back.

::measure{id="residual-drift-bench" label="Bench: drift in 60 s with the bias subtracted" unit="°"}
:::
::::

The bias isn't the only thing in those readings, though. There's the noise as well, and we've been integrating that too. Does it matter?

:::think
Suppose the bias had been removed perfectly. Each reading still carries a random error with standard deviation $\sigma$, in $^\circ/\text{s}$, independent of the last one, and the sketch adds up a reading every $\Delta t$ seconds. What's the standard deviation of the gyro angle after a time $t$?

```formula
lhs: \sigma_\theta
answer: sigma * sqrt(t * dt)
vars: [sigma, t, dt]
symbols: {sigma: \sigma, dt: \Delta t}
catch:
  - answer: sigma * t
    say: That's what it would be if every error had the same sign, as a bias does. These are independent.
  - answer: sigma * sqrt(t / dt)
    say: That adds up the readings themselves. How much angle does one reading contribute?
  - answer: sigma * sqrt(t)
    say: The units don't come out in degrees. How many readings are there in a time t, and what does each one add to the angle?
```

---

One reading moves the angle by its rate times $\Delta t$, so its error moves the angle by something with a standard deviation $\sigma\,\Delta t$. In a time $t$ there are $N = t/\Delta t$ of these steps, and [independent errors add in quadrature](lesson:probability-noise), so the sum scatters $\sqrt N$ times as much as one of them:

$$\sigma_\theta = \sigma\,\Delta t\,\sqrt{\frac{t}{\Delta t}} = \sigma\sqrt{t\,\Delta t}$$

Put this board's numbers in. The gyro's noise is about $0.08\,^\circ/\text{s}$ and the sketch reads it every $0.01\,\text{s}$, so after a minute $\sigma_\theta = 0.08 \times \sqrt{60 \times 0.01} \approx 0.06^\circ$. A leftover bias of only $0.01\,^\circ/\text{s}$ would give ten times that in the same minute.
:::

So when a gyro angle creeps away on your bench, look for a bias. The noise can't do it in that time.

```problem
id: time-on-the-pad
level: 2
params:
  s: {range: [0.05, 0.12], step: 0.01}
  fr: {choice: [100, 200]}
  T: {range: [60, 120], step: 10}
  lim: {choice: [0.1, 0.15, 0.2]}
  k: {choice: [0.01, 0.02, 0.03]}
derived:
  N: (s * T / lim)^2
  wait: N / fr
  dT: lim / (k * T)
  warm: k * T
prompt: |
  A flight computer sits still on the pad, averages its gyro, and from then on subtracts that average from every reading. The average isn't quite the bias, because each reading has noise in it. Call the standard deviation of the noise in one reading $\sigma$, and take the readings as independent.
steps:
  - ask: |
      The computer averages $N$ readings, and then flies for a time $T$. Take the true bias as constant, and leave out the noise of the readings made during the flight. What's the standard deviation of the tilt error at the end?
    lhs: \sigma_\theta
    answer: sigma * T / sqrt(N)
    vars: [sigma, T, N]
    symbols: {sigma: \sigma}
    catch:
      - {answer: sigma / sqrt(N), say: "That's how far off the average is, as a rate. What does the integrator do with it for a time T?"}
      - {answer: sigma * T / N, say: "Averaging helps less than that. The errors of independent readings add in quadrature."}
      - {answer: sigma * sqrt(T / N), say: "The error in the average is the same at every moment of the flight. Does it add up like noise, or like a bias?"}
    hints:
      - How far is an average of $N$ independent readings likely to be from the truth?
      - Whatever is wrong with the average is subtracted from every reading of the flight.
    solution: |
      The average of $N$ independent readings scatters by $\sigma/\sqrt N$ about the true bias. Whatever its error is, it's now fixed, and it gets subtracted from every reading of the flight. So it acts as a small bias of its own and grows in proportion to the time:

      $$\sigma_\theta = \frac{\sigma}{\sqrt N}\,T$$
  - ask: |
      One gyro reading has $\sigma = {{s}}\,^\circ/\text{s}$, and the computer takes ${{fr}}$ readings a second. The flight lasts ${{T}}\,\text{s}$. How long must the rocket stand still if this error is to have a standard deviation of ${{lim}}^\circ$ at the end?
    answer: wait
    unit: s
    tolerance: 0.04
    hints:
      - Solve your formula for the number of readings first.
    solution: |
      Solve for the number of readings, then turn it into time:

      $$N = \left(\frac{\sigma T}{\sigma_\theta}\right)^2 = \left(\frac{ {{s}} \times {{T}} }{ {{lim}} }\right)^2 \approx {{N:4}}, \qquad \frac{ {{N:4}} }{ {{fr}} } \approx {{wait:3}}\,\text{s}$$
  - ask: |
      Somebody suggests averaging for four times as long, to halve the error. Before you agree, look at the data sheet: the bias of this gyro moves by ${{k}}\,^\circ/\text{s}$ for each $^\circ\text{C}$. Suppose the chip warms up a little between the averaging and liftoff, and stays at that temperature for the flight. How much warming is enough to cause a tilt error of ${{lim}}^\circ$ by itself?
    answer: dT
    unit: °C
    tolerance: 0.03
    hints:
      - The warming leaves a constant bias behind. How big may it be?
    solution: |
      Warming by $\Delta T$ leaves a bias of ${{k}}\,\Delta T$ that nobody has subtracted, and over the flight it grows to ${{k}} \times {{T}} \times \Delta T$ degrees. That reaches ${{lim}}^\circ$ when

      $$\Delta T = \frac{ {{lim}} }{ {{k}} \times {{T}} } \approx {{dT:2}}\,^\circ\text{C}$$

      A chip warms by many times that in the first minutes after it's switched on. So I wouldn't spend the time on a longer average. I'd switch the computer on early, let its temperature settle, and do the averaging as close to liftoff as possible.
```

```problem
id: turned-a-right-angle
level: 3
cases:
  - {k: 1, verdict: "That's the range the sketch assumes, so the setup code is fine, and all that's wrong with this log is a bias that nobody subtracted."}
  - {k: 2, verdict: "Each count is worth twice what the sketch thinks, and it should be dividing by 65.5."}
  - {k: 4, verdict: "Each count is worth four times what the sketch thinks, and it should be dividing by 32.8."}
  - {k: 8, verdict: "Each count is worth eight times what the sketch thinks, and it should be dividing by 16.4."}
params:
  b: {range: [0.3, 0.7], step: 0.05}
  sgn: {choice: [-1, 1]}
  e: {range: [-2, 2], step: 0.5}
derived:
  r0: sgn * b
  a1: round(40 * sgn * b, 1)
  a2: round(43 * sgn * b + 90 / k * (1 + e / 100), 1)
  a3: round(83 * sgn * b + 90 / k * (1 + e / 100), 1)
  rate: a1 / 40
  in3: 3 * rate
  turn: a2 - a1 - in3
  ratio: 90 / turn
  range: 250 * k
prompt: |
  You're testing a sketch that integrates an MPU-6050's gyro to get a tilt. It divides the counts by 131, and it doesn't subtract a bias. You left the board flat and still, then turned it steadily through a right angle, checked against a carpenter's square, and left it still again. The log says:

  | Time (s) | The board | Gyro angle |
  |:--:|:--|:--:|
  | 0 | flat, still | $0.0^\circ$ |
  | 40 | flat, still until now | ${{a1:.1f}}^\circ$ |
  | 43 | just reached $90^\circ$ | ${{a2:.1f}}^\circ$ |
  | 83 | still at $90^\circ$ | ${{a3:.1f}}^\circ$ |

  The gyro's scale factor is good to 3%. Somebody else has been editing the setup code, and you wonder what range the chip was really on. It offers $\pm 250$, $\pm 500$, $\pm 1{,}000$ and $\pm 2{,}000\,^\circ/\text{s}$. Which was it? (Answer 250 if nothing had been changed.)
answer: range
unit: °/s
tolerance: 0.06
hints:
  - Part of what's in the log is there whether or not the board turns. How fast does that part grow?
  - Take that out, and compare the turn the sketch recorded with the turn the board really made.
solution: |
  Two faults could be mixed together in this log, so separate them. While the board was still, the angle moved by ${{a1:.1f}}^\circ$ in $40\,\text{s}$, so the bias adds ${{rate:.3f}}^\circ$ every second. It went on doing that during the turn, and the $3\,\text{s}$ of turning include ${{in3:.2f}}^\circ$ of it. What the sketch made of the turn itself is

  $$ {{a2:.1f}} - ({{a1:.1f}}) - ({{in3:.2f}}) = {{turn:.1f}}^\circ$$

  The board really turned through $90^\circ$, so the sketch has to be multiplied by $90/{{turn:.1f}} \approx {{ratio:.2f}}$. The sketch's 131 counts per $^\circ/\text{s}$ belongs to the $\pm 250\,^\circ/\text{s}$ range, so the chip was on $\pm{{range}}\,^\circ/\text{s}$. {{verdict}}

  The turn averaged $30\,^\circ/\text{s}$, far inside every range, so clipping can't be the cause. And no amount of sitting still would have shown a wrong scale factor. It takes a turn you know.
```

## Two bad answers

We wanted one tilt angle and we've got two, and you've now put both of them through tilting, shaking and waiting. Here's how they did.

| | Accelerometer tilt | Gyro tilt |
|---|---|---|
| Still | right on average, jitters by a few tenths of a degree | smooth, drifts at the leftover bias |
| Turning quickly | thrown off by $r\ddot\theta$ and $r\dot\theta^2$ | follows faithfully |
| Shaken | nonsense | unaffected by vibration that does not rotate it |
| After a minute | still right on average | off by bias × 60 s |

Neither sensor is any good by itself, but look across the rows: wherever one of them fails, the other is fine. The accelerometer is right in the long run and the gyro is right in the short run.

So we trust each one where it's good. We integrate the gyro to follow the fast changes, and we let the accelerometer pull the result gently back toward its long-run average, so the drift never gets the time to build up. That's the [complementary filter](lesson:estimation-filters), and it's three lines added to the loop we've just written. The same wiring and the same sketch come back in the [desktop thrust-vector lab](lesson:lab-servo-gimbal), where the tilt steers a servo.

```problem
id: two-estimates
type: self
level: 2
prompt: |
  Someone builds a flight computer that gets its tilt from the accelerometer alone, "because the gyro drifts", and on the desk it works. Explain what it'll do during a rocket's powered ascent, and why an estimate from the gyro alone isn't the answer either.
rubric:
  - During powered flight the accelerometer measures thrust and drag (specific force), not gravity, so atan2 gives the direction of the thrust, not the tilt relative to the ground
  - Vibration and fast turning add further errors to the accelerometer tilt
  - The gyro follows rotations smoothly but integrates its bias into a growing angle error, so it needs a long-term reference
  - The answer is to fuse them (complementary or Kalman filter)
solution: |
  On the desk the only specific force is the table pushing up, so `atan2` of the accelerometer readings really does give the tilt. In powered flight that's no longer what the accelerometer feels. It reads thrust divided by mass (with drag taken off), and that's several $g$ pointing along the rocket's long axis, whichever way the rocket happens to be pointing. Feed that to `atan2` and it says the long axis points straight up, and it goes on saying so however far the rocket has actually pitched over. Engine vibration then adds noise on top.

  A gyro by itself does better at first, because it follows the real rotation through all of this. But whatever bias we failed to remove gets integrated into an angle error, and that error grows for the whole flight with nothing to stop it. So we need both: the gyro for the fast motion, and something with a long-run reference to cancel the drift. That can be the accelerometer on the pad and in the gentle phases of flight, or GPS, or a star tracker. Combining them is the job of the complementary and Kalman filters.
```

:::recap
- The chip reports raw 16-bit counts. Divide them by the scale factor for the selected range (by default 16,384 counts per $g$ and 131 per $^\circ/\text{s}$ on an MPU-6050, but confirm the values in your own part's datasheet).
- While the board is still, the accelerometer gives the tilt as $\operatorname{atan2}(a_x, a_z)$. Any acceleration, vibration or fast turn corrupts it.
- Integrating the gyro gives a smooth tilt that drifts at the rate of the bias, tens of degrees a minute if it's uncalibrated.
- Averaging a few seconds of still readings measures the bias. Subtracting it cuts the drift by orders of magnitude, but the bias wanders, so the drift comes back.
- Check signs on the real hardware. With $\theta$ defined as "$+x$ up", the $y$ gyro reads $-\dot\theta$.
:::
