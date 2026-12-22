---
id: lab-imu
title: "Lab: Read an IMU"
summary: Wire up an inertial sensor, turn its raw counts into g and degrees per second, watch gravity move from one axis to another as you tilt it, and time the gyro's drift yourself.
kind: lab
minutes: 65
prereqs:
  - sensors
  - serial-buses
exercises:
  - sensors
  - serial-buses
objectives:
  - Connect an I²C IMU, wake it and read its raw accelerometer and gyro registers
  - Convert raw counts to g and °/s using the scale factor for the selected range
  - Compute tilt from the accelerometer with atan2, and by integrating the gyro
  - Measure gyro bias and noise, and explain the observed drift and how subtracting the bias changes it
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
